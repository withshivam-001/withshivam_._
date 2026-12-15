"""Regenerate the portfolio résumé with Python and ReportLab."""

import json
from pathlib import Path
from subprocess import check_output

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parent.parent
DATA_COMMAND = """
import {profile} from './src/data/profile.ts';
import {projects} from './src/data/projects.ts';
import {skills} from './src/data/services.ts';
console.log(JSON.stringify({profile, projects, skills}));
"""

DOCUMENT = ROOT / "public/documents/shivam-vishwakarma-resume.pdf"
INK = colors.HexColor("#241e19")
MUTED = colors.HexColor("#39485f")
BLUE = colors.HexColor("#9d321f")
RULE = colors.HexColor("#bfcee5")
MARGIN = 48


def paragraph(pdf, text, y, width, font_size=11, ink=MUTED, x=MARGIN):
    style = ParagraphStyle("copy", fontName="Helvetica", fontSize=font_size,
                           leading=font_size * 1.45, textColor=ink)
    block = Paragraph(text, style)
    _, height = block.wrap(width, 200)
    block.drawOn(pdf, x, y - height)
    return y - height


def section(pdf, title, y, width):
    pdf.setStrokeColor(RULE)
    pdf.line(MARGIN, y, MARGIN + width, y)
    pdf.setFillColor(BLUE)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(MARGIN, y - 20, title.upper())
    return y - 35


def build():
    raw = check_output(["node", "--disable-warning=ExperimentalWarning", "--experimental-strip-types",
                        "--input-type=module", "-e", DATA_COMMAND], cwd=ROOT, encoding="utf-8")
    data = json.loads(raw)
    profile = data["profile"]
    DOCUMENT.parent.mkdir(parents=True, exist_ok=True)
    pdf = Canvas(str(DOCUMENT), pagesize=A4, pageCompression=1)
    pdf.setTitle(profile["name"] + " — Résumé")
    pdf.setAuthor(profile["name"])
    page_width, page_height = A4
    width = page_width - MARGIN * 2

    pdf.setFillColor(colors.HexColor("#f5e8de"))
    pdf.rect(0, page_height - 178, page_width, 178, fill=1, stroke=0)
    pdf.setFillColor(BLUE)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(MARGIN, page_height - 46, "WITHSHIVAM")
    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 37)
    pdf.drawString(MARGIN, page_height - 96, profile["name"])
    y = paragraph(pdf, profile["role"], page_height - 111, width, 14, INK)
    email = profile["email"]
    y = paragraph(pdf, "Email · " + email + "     /     www.withshivam.online", y - 8, width, 10, BLUE)
    pdf.linkURL("mailto:" + email, (MARGIN, y - 1, MARGIN + 235, y + 13), relative=0)

    y = section(pdf, "Profile", page_height - 207, width)
    y = paragraph(pdf, "I design user flows in Figma and build them with React, Next.js and Node.js. My work spans interface states, APIs and data models.", y, width)
    y = section(pdf, "Selected concepts", y - 24, width)
    for project in data["projects"][:2]:
        pdf.setFillColor(INK)
        pdf.setFont("Helvetica-Bold", 14)
        pdf.drawString(MARGIN, y - 10, project["title"])
        y = paragraph(pdf, project["description"], y - 18, width)
        y = paragraph(pdf, " · ".join(project["technologies"]), y - 3, width, 10)
        y = paragraph(pdf, "View concept", y - 3, width, 10, BLUE)
        pdf.linkURL("https://www.withshivam.online/works/" + project["slug"], (MARGIN, y - 1, MARGIN + 95, y + 13), relative=0)
        y -= 15

    y = section(pdf, "Technical skills", y - 7, width)
    for group in data["skills"]:
        pdf.setFillColor(INK)
        pdf.setFont("Helvetica-Bold", 10)
        pdf.drawString(MARGIN, y - 9, group["title"])
        y = paragraph(pdf, " · ".join(group["items"]), y, width - 119, 10, MUTED, MARGIN + 119) - 4

    y = section(pdf, "Profiles", y - 12, width)
    x = MARGIN
    for site in profile["social"][:2]:
        pdf.setFillColor(BLUE)
        pdf.setFont("Helvetica-Bold", 10)
        pdf.drawString(x, y - 9, site["label"])
        pdf.linkURL(site["href"], (x, y - 13, x + 55, y + 2), relative=0)
        x += 72

    pdf.showPage()
    pdf.save()


if __name__ == "__main__":
    build()
