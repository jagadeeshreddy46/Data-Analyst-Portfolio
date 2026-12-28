"""Generates all sample images for the portfolio (dashboards, certificates,
profile/hero photos are downloaded from Pexels, logo, resume PDF placeholder).
Every generated sample is watermarked so it is clear it must be replaced."""

import os
import random
import urllib.request
import math
import zlib
import struct

from PIL import Image, ImageDraw, ImageFilter, ImageFont

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # project root
IMG = os.path.join(BASE, "assets", "images")
PROJ = os.path.join(BASE, "assets", "projects")
CERT = os.path.join(BASE, "assets", "certificates")
ICO = os.path.join(BASE, "assets", "icons")
DOC = os.path.join(BASE, "assets", "documents")
for d in (IMG, PROJ, CERT, ICO, DOC):
    os.makedirs(d, exist_ok=True)

ACCENTS = [(59, 130, 246), (34, 211, 238), (245, 158, 11), (16, 185, 129), (139, 92, 246)]
ACCENT_HEX = ["#3b82f6", "#22d3ee", "#f59e0b", "#10b981", "#8b5cf6"]

SAMPLE_NOTE = "SAMPLE IMAGE - REPLACE WITH YOUR OWN"


def font(size):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for c in candidates:
        if os.path.exists(c):
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def boldfont(size):
    for c in [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ]:
        if os.path.exists(c):
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def rounded(draw, xy, r, fill=None, outline=None, width=1):
    draw.rounded_rectangle(xy, radius=r, fill=fill, outline=outline, width=width)


def background(w, h, top=(11, 17, 32), bottom=(6, 10, 22)):
    img = Image.new("RGB", (w, h), top)
    px = img.load()
    if px is None:
        return img
    for y in range(h):
        t = y / h
        r = int(top[0] + (bottom[0] - top[0]) * t)
        g = int(top[1] + (bottom[1] - top[1]) * t)
        b = int(top[2] + (bottom[2] - top[2]) * t)
        for x in range(w):
            px[x, y] = (r, g, b)
    return img


def grid(img, spacing=48, color=(255, 255, 255)):
    d = ImageDraw.Draw(img, "RGBA")
    w, h = img.size
    for x in range(0, w, spacing):
        d.line([(x, 0), (x, h)], fill=color + (10,), width=1)
    for y in range(0, h, spacing):
        d.line([(0, y), (w, y)], fill=color + (10,), width=1)


def watermark(img):
    d = ImageDraw.Draw(img, "RGBA")
    text = SAMPLE_NOTE
    f = font(28)
    bbox = d.textbbox((0, 0), text, font=f)
    tw = bbox[2] - bbox[0]
    w, h = img.size
    x, y = w - tw - 24, h - 46
    rounded(d, (x - 14, y - 8, w - 10, y + 34), 8, fill=(0, 0, 0, 150))
    d.text((x, y), text, font=f, fill=(255, 255, 255, 200))
    return img


def dashboard(title, subtitle, filename, seed, out_w=1280, out_h=720, charts="all"):
    random.seed(seed)
    img = background(out_w, out_h)
    d = ImageDraw.Draw(img, "RGBA")
    grid(img)

    # header
    rounded(d, (32, 24, out_w - 32, 100), 14, fill=(20, 30, 55, 230))
    d.ellipse((54, 52, 70, 68), fill=ACCENTS[0])
    d.text((86, 44), title, font=boldfont(30), fill=(240, 245, 255))
    d.text((86, 76), subtitle, font=font(17), fill=(150, 170, 210))

    # KPI cards
    kpis = ["Total Sales", "Growth", "Orders", "Avg. Value"]
    cw = (out_w - 64 - 3 * 20) // 4
    for i, k in enumerate(kpis):
        x = 32 + i * (cw + 20)
        accent = ACCENTS[i % len(ACCENTS)]
        rounded(d, (x, 124, x + cw, 214), 14, fill=(20, 30, 55, 220))
        accent = ACCENTS[i % len(ACCENTS)]
        d.rounded_rectangle((x, 124, x + 5, 214), radius=2, fill=ACCENTS[i % len(ACCENTS)])
        d.text((x + 22, 140), k, font=font(16), fill=(150, 170, 210))
        val = f"{random.randint(12, 96)}{'K' if i % 2 == 0 else '%'}.{random.randint(1, 9)}"
        d.text((x + 22, 166), val, font=boldfont(26), fill=(235, 240, 255))

    # main area: line chart left, bars/donut right
    lx0, ly0, lx1, ly1 = 32, 238, int(out_w * 0.62), out_h - 60
    rounded(d, (lx0, ly0, lx1, ly1), 14, fill=(20, 30, 55, 200))
    d.text((lx0 + 22, ly0 + 16), "Sales Trend", font=boldfont(20), fill=(230, 238, 255))

    pts = []
    n = 14
    base_y = ly1 - 46
    for i in range(n):
        vx = lx0 + 40 + i * ((lx1 - lx0 - 80) / (n - 1))
        vy = base_y - random.randint(20, 170)
        pts.append((vx, vy))
    # area fill
    poly = [(lx0 + 40, base_y)] + pts + [(lx1 - 40, base_y)]
    d.polygon(poly, fill=ACCENTS[0] + (60,))
    d.line(pts, fill=ACCENTS[0], width=4, joint="curve")
    for p in pts:
        d.ellipse((p[0] - 4, p[1] - 4, p[0] + 4, p[1] + 4), fill=(140, 220, 255))

    # right panel
    rx0 = int(out_w * 0.62) + 20
    rx1 = out_w - 32
    if charts in ("all", "bars"):
        bh0, bh1 = ly0, (ly0 + ly1) // 2 - 14
        rounded(d, (rx0, bh0, rx1, bh1), 14, fill=(20, 30, 55, 200))
        d.text((rx0 + 22, bh0 + 14), "Category Sales", font=boldfont(18), fill=(230, 238, 255))
        cats = ["A", "B", "C", "D", "E"]
        bx = rx0 + 30
        for i, c in enumerate(cats):
            bh = random.randint(28, 90)
            x0 = bx + i * ((rx1 - rx0 - 70) / 5)
            y1 = bh1 - 24
            d.rounded_rectangle((x0, y1 - bh, x0 + 34, y1), radius=6, fill=ACCENTS[i % len(ACCENTS)] + (230,))
            d.text((x0 + 8, y1 + 4), c, font=font(15), fill=(150, 170, 210))
    if charts in ("all", "donut"):
        dh0 = (ly0 + ly1) // 2
        dh1 = ly1
        rounded(d, (rx0, dh0, rx1, dh1), 14, fill=(20, 30, 55, 200))
        d.text((rx0 + 22, dh0 + 14), "Revenue Split", font=boldfont(18), fill=(230, 238, 255))
        cx, cy, r = rx0 + 90, (dh0 + dh1) // 2 + 14, 52
        segs = [40, 25, 20, 15]
        start = -90
        for i, s in enumerate(segs):
            extent = s * 3.6
            d.pieslice((cx - r, cy - r, cx + r, cy + r), start, start + extent, fill=ACCENTS[i % len(ACCENTS)])
            start += extent
        # hole
        rr = r - 22
        d.ellipse((cx - rr, cy - rr, cx + rr, cy + rr), fill=(20, 30, 55))
        for i, s in enumerate(segs):
            yy = dh0 + 48 + i * 26
            d.rounded_rectangle((rx0 + 170, yy, rx0 + 186, yy + 14), radius=4, fill=ACCENTS[i % len(ACCENTS)])
            d.text((rx0 + 196, yy - 2), f"Segment {i+1}: {s}%", font=font(15), fill=(190, 205, 235))

    watermark(img)
    img.save(os.path.join(PROJ, filename), quality=92)
    print("wrote", filename)


def certificate(title, org, filename, seed):
    random.seed(seed)
    w, h = 1400, 990
    img = Image.new("RGB", (w, h), (247, 250, 253))
    d = ImageDraw.Draw(img, "RGBA")
    # border
    d.rounded_rectangle((30, 30, w - 30, h - 30), radius=18, outline=(59, 130, 246), width=6)
    d.rounded_rectangle((48, 48, w - 48, h - 48), radius=14, outline=(34, 211, 238), width=2)
    d.text((w // 2, 150), "CERTIFICATE OF COMPLETION", anchor="mm", font=boldfont(44), fill=(20, 35, 70))
    d.text((w // 2, 230), "This certifies that", anchor="mm", font=font(26), fill=(70, 90, 120))
    d.text((w // 2, 320), "SAMPLE NAME", anchor="mm", font=boldfont(56), fill=(15, 30, 60))
    d.text((w // 2, 400), "has successfully completed", anchor="mm", font=font(26), fill=(70, 90, 120))
    d.text((w // 2, 470), title, anchor="mm", font=boldfont(40), fill=(37, 99, 235))
    d.text((w // 2, 530), org, anchor="mm", font=font(24), fill=(70, 90, 120))

    # seal
    cx, cy = w // 2, 700
    for r, c in [(86, (37, 99, 235, 40)), (70, (37, 99, 235, 90)), (56, (37, 99, 235))]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=c)
    d.text((cx, cy), "SEAL", anchor="mm", font=boldfont(24), fill=(255, 255, 255))

    d.text((170, 830), "Date: ____________", font=font(22), fill=(70, 90, 120))
    d.text((w - 470, 830), "Signature: ____________", font=font(22), fill=(70, 90, 120))
    watermark(img)
    img.save(os.path.join(CERT, filename), quality=92)
    print("wrote", filename)


def logo():
    img = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    rounded(d, (16, 16, 496, 496), 110, fill=(15, 25, 48), outline=(59, 130, 246), width=10)
    d.text((256, 244), "MJ", anchor="mm", font=boldfont(200), fill=(240, 248, 255))
    d.rounded_rectangle((96, 386, 416, 404), radius=9, fill=(34, 211, 238))
    img.save(os.path.join(ICO, "logo.png"))
    print("wrote logo.png")


def resume_pdf(path):
    # minimal valid one-page placeholder PDF
    lines = [
        "M JAGADEESWARREDDY",
        "Data Analyst | Business Intelligence Enthusiast",
        "Andhra Pradesh, India  |  mekalajagadeeswarreddy@gmail.com  |  +91 7416901046",
        "LinkedIn: https://www.linkedin.com/in/jagadeeswar-reddy-mekala",
        "GitHub: https://github.com/jagadeeshreddy46",
        "",
        "PLACEHOLDER DOCUMENT",
        "Replace this file with your real resume PDF at assets/documents/resume.pdf",
        "",
        "CAREER OBJECTIVE",
        "Aspiring Data Analyst with practical experience in data analysis, data",
        "visualization, dashboard development, and business intelligence.",
        "",
        "SKILLS",
        "Python, SQL, MySQL, Pandas, NumPy, Excel, Power BI, DAX, Power Query",
        "",
        "EDUCATION",
        "B.Tech CSE (AI & ML) - SVCET, JNTUA (2024-2027), CGPA 8.71/10",
        "Diploma ECE - Brindavan Institute of Technology and Science (2021-2024)",
    ]
    content = "BT /F1 14 Tf 60 770 Td 18 TL (" + ") Tj\n"
    stream = "BT /F1 12 Tf 60 780 Td 17 TL\n"
    for ln in lines:
        safe = ln.replace("\\", r"\\").replace("(", r"\(").replace(")", r"\)")
        stream += f"({safe}) Tj T*\n"
    stream += "ET"
    objects = [
        "<< /Type /Catalog /Pages 2 0 R >>",
        "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
        "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        f"<< /Length {len(stream)} >>\nstream\n{stream}\nendstream",
    ]
    out = b"%PDF-1.4\n"
    offsets = []
    for i, o in enumerate(objects, start=1):
        offsets.append(len(out))
        out += f"{i} 0 obj\n{o}\nendobj\n".encode()
    xref_pos = len(out)
    out += f"xref\n0 {len(objects)+1}\n0000000000 65535 f \n".encode()
    for off in offsets:
        out += f"{off:010d} 00000 n \n".encode()
    out += (
        f"trailer\n<< /Size {len(objects)+1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF"
    ).encode()
    with open(path, "wb") as f:
        f.write(out)
    print("wrote resume.pdf")


def download(url, dest):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as r, open(dest, "wb") as f:
        f.write(r.read())
    print("wrote", os.path.basename(dest))


def hero_background():
    w, h = 1920, 1080
    img = background(w, h, top=(10, 16, 34), bottom=(5, 8, 20))
    d = ImageDraw.Draw(img, "RGBA")
    random.seed(7)
    # soft glow blobs
    blob = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    bd = ImageDraw.Draw(blob)
    bd.ellipse((-200, -200, 700, 700), fill=(37, 99, 235, 60))
    bd.ellipse((1300, 500, 2100, 1300), fill=(34, 211, 238, 45))
    bd.ellipse((800, -300, 1600, 500), fill=(99, 102, 241, 35))
    blob = blob.filter(ImageFilter.GaussianBlur(160))
    img.paste(blob, (0, 0), blob)
    # data points and connecting lines
    pts = [(random.randint(0, w), random.randint(0, h)) for _ in range(60)]
    for i, p in enumerate(pts):
        for q in pts[i + 1 : i + 3]:
            dist = math.hypot(p[0] - q[0], p[1] - q[1])
            if dist < 240:
                d.line([p, q], fill=(120, 170, 255, 28), width=1)
    for p in pts:
        r = random.choice([2, 2, 3])
        d.ellipse((p[0] - r, p[1] - r, p[0] + r, p[1] + r), fill=(140, 200, 255, 120))
    # subtle ascending sparkline
    baseline = h - 180
    x = 120
    last = (x, baseline - 60)
    for i in range(16):
        x2 = x + (i + 1) * 105
        y2 = baseline - 60 - i * 26 - random.randint(0, 40)
        d.line([last, (x2, y2)], fill=(56, 189, 248, 90), width=3)
        d.ellipse((x2 - 5, y2 - 5, x2 + 5, y2 + 5), fill=(56, 189, 248, 130))
        last = (x2, y2)
    grid(img, spacing=96, color=(255, 255, 255))
    img.save(os.path.join(IMG, "hero-background.jpg"), quality=88)
    print("wrote hero-background.jpg")


def bar_image():
    img = background(1600, 900, top=(13, 20, 40), bottom=(7, 11, 24))
    d = ImageDraw.Draw(img, "RGBA")
    d.text((800, 420), "S A M P L E   I M A G E", anchor="mm", font=boldfont(64), fill=(60, 80, 120))
    d.text((800, 480), "replace with your own photo", anchor="mm", font=font(30), fill=(100, 120, 160))
    watermark(img)
    return img


if __name__ == "__main__":
    logo()
    hero_background()
    resume_pdf(os.path.join(DOC, "resume.pdf"))

    dashboards = [
        ("Amazon Sales Dashboard", "Sample Power BI dashboard preview - replace with your real screenshot", "amazon-dashboard.png", 11),
        ("HR Attrition Risk & Workforce Retention Analytics", "Sample Power BI dashboard preview - replace with your real screenshot", "hr-attrition.png", 22),
        ("Chocolate Sales Analysis Dashboard", "Sample Excel analysis preview - replace with your real screenshot", "chocolate-sales.png", 33),
        ("Exam Helper", "Sample web platform preview - replace with your real screenshot", "exam-helper.png", 44),
    ]
    for t, s, f, seed in dashboards:
        dashboard(t, s, f, seed)

    certificate("Power BI Certification", "Issuing organization not yet verified", "power-bi.png", 5)
    certificate("Python for Data Science", "Udemy (sample placeholder)", "python-data-science.png", 9)

    # profile + about photos from Pexels
    download(
        "https://images.pexels.com/photos/12903019/pexels-photo-12903019.jpeg?auto=compress&cs=tinysrgb&w=900",
        os.path.join(IMG, "profile.jpg"),
    )
    download(
        "https://images.pexels.com/photos/31409069/pexels-photo-31409069.jpeg?auto=compress&cs=tinysrgb&w=1000",
        os.path.join(IMG, "about.jpg"),
    )
