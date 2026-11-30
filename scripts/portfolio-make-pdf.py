#!/usr/bin/env python3
"""Generate public/marcus-hale-portfolio.pdf (fictional demo content)."""
import json, os
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(os.path.join(root, "src/data/portfolio.json")))
out = os.path.join(root, "public/marcus-hale-portfolio.pdf")
W, H = letter
INK, ACC, MUT = HexColor("#1C1C1C"), HexColor("#B45309"), HexColor("#5F5F5F")
c = canvas.Canvas(out, pagesize=letter)
c.setTitle("Marcus Hale Portfolio (fictional demo)")
page = [0]

def chrome():
    page[0] += 1
    c.setFillColor(HexColor("#FAFAF7")); c.rect(0, 0, W, H, fill=1, stroke=0)
    c.setFillColor(ACC); c.rect(54, H - 60, 36, 3, fill=1, stroke=0)
    c.setFillColor(MUT); c.setFont("Helvetica", 8)
    c.drawString(54, 30, "FICTIONAL DEMO DOCUMENT. All names, licences and projects are sample content.")
    c.drawRightString(W - 54, 30, f"Page {page[0]}")

def wrap(text, font, size, width):
    c.setFont(font, size); lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if c.stringWidth(t, font, size) > width: lines.append(cur); cur = w
        else: cur = t
    return lines + [cur]

def para(text, x, y, width=W - 108, size=11, font="Helvetica", color=INK, lead=16):
    c.setFillColor(color)
    for ln in wrap(text, font, size, width):
        c.setFont(font, size); c.drawString(x, y, ln); y -= lead
    return y

# Page 1 cover
chrome()
c.setFillColor(INK); c.setFont("Times-Bold", 40); c.drawString(54, H - 200, d["brand"])
c.setFillColor(ACC); c.setFont("Helvetica-Bold", 13); c.drawString(54, H - 228, d["tagline"].upper())
c.setFillColor(MUT); c.setFont("Helvetica", 11); c.drawString(54, H - 250, d["license"])
para(d["about"][0], 54, H - 320, width=420, size=12, lead=18)
y = H - 440
for f in d["facts"]:
    c.setFillColor(INK); c.setFont("Times-Bold", 30); c.drawString(54, y, f["value"])
    c.setFillColor(MUT); c.setFont("Helvetica", 10); c.drawString(54, y - 16, f["label"]); y -= 70
c.showPage()

# Page 2 career + credentials
chrome()
c.setFillColor(INK); c.setFont("Times-Bold", 24); c.drawString(54, H - 100, "Career")
y = H - 135
for t in d["timeline"]:
    c.setFillColor(ACC); c.setFont("Helvetica-Bold", 10); c.drawString(54, y, t["year"])
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 12); c.drawString(110, y, t["title"])
    y = para(t["text"], 110, y - 16, width=W - 164, size=10, color=MUT, lead=14) - 12
y -= 10
c.setFillColor(INK); c.setFont("Times-Bold", 24); c.drawString(54, y, "Qualifications"); y -= 30
for q in d["credentials"]:
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 12); c.drawString(54, y, q["title"])
    y = para(q["detail"] + " " + q["year"], 54, y - 15, size=10, color=MUT, lead=14) - 12
c.showPage()

# Page 3 projects
chrome()
c.setFillColor(INK); c.setFont("Times-Bold", 24); c.drawString(54, H - 100, "Selected projects")
y = H - 130
for p in d["projects"][:4]:
    img = os.path.join(root, "public" + p["image"])
    c.drawImage(img, 54, y - 110, width=147, height=110, preserveAspectRatio=True, mask="auto")
    c.setFillColor(ACC); c.setFont("Helvetica-Bold", 9); c.drawString(220, y - 22, p["category"].upper())
    c.setFillColor(INK); c.setFont("Times-Bold", 17); c.drawString(220, y - 44, p["title"])
    c.setFillColor(MUT); c.setFont("Helvetica", 10); c.drawString(220, y - 62, f'{p["location"]}, {p["year"]}')
    y -= 150
c.showPage()

# Page 4 references + contact
chrome()
c.setFillColor(INK); c.setFont("Times-Bold", 24); c.drawString(54, H - 100, "References")
y = H - 135
for r in d["references"]:
    y = para("“" + r["quote"] + "”", 54, y, size=11, font="Helvetica-Oblique", lead=16)
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 10); c.drawString(54, y - 4, f'{r["name"]}, {r["role"]}')
    c.setFillColor(MUT); c.setFont("Helvetica", 9); c.drawString(54, y - 18, r["extra"]); y -= 52
c.setFillColor(INK); c.setFont("Times-Bold", 24); c.drawString(54, y - 10, "Get in touch")
para("Book a consultation on the demo site at /portfolio#booking. This is a fictional document: no real contact details exist.", 54, y - 40, size=11, color=MUT)
c.showPage()
c.save()
print("wrote", out)
