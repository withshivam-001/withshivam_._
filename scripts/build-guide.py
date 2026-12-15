"""Generate the public business guide with Python and ReportLab."""
import os
from pathlib import Path
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas

root = Path(__file__).resolve().parents[1]
path = root / "public/documents/services-and-pricing.pdf"
url = os.getenv("SITE_URL", "https://www.withshivam.online").rstrip("/")
pdf = Canvas(str(path), pagesize=A4)
pdf.setTitle("Services & pricing | Shivam")
pdf.setAuthor("Shivam")
width, height = A4
ink, accent, muted = "#211C19", "#BA371B", "#5F534C"
bold = "Helvetica-Bold"


def text(x, y, value, size=11, color=ink, font="Helvetica", limit=None):
    pdf.setFillColor(HexColor(color))
    pdf.setFont(font, size)
    lines = simpleSplit(value, font, size, limit) if limit else [value]
    for line in lines:
        assert x + pdf.stringWidth(line, font, size) <= width - 30
        pdf.drawString(x, height - y, line)
        y += size * 1.34
    return len(lines)


pdf.setFillColor(HexColor("#FAF6EF"))
pdf.rect(0, 0, width, height, stroke=0, fill=1)
text(36, 45, "Shivam.", 20, ink, bold)
text(419, 44, "BUSINESS GUIDE   /   01", 10, accent, "Courier-Bold")
text(34, 112, "Services & pricing", 51, ink, bold)
text(36, 145, "I design and build websites and apps that help customers request a quote, book a service or buy a product.", 14, muted, limit=500)
text(36, 212, "01   /   WHAT I DO", 11, accent, "Courier-Bold")
services = [
    ("Website design", "Plan the pages and design layouts for desktop and mobile."),
    ("UI/UX design", "Test a booking, sign-up or checkout flow in a Figma prototype."),
    ("Full-stack development", "Build forms, dashboards and APIs that connect your tools."),
    ("E-commerce", "Set up product pages, search, cart and checkout."),
    ("Website care", "Fix issues, update content and check performance after launch."),
]
for index, (title, copy) in enumerate(services):
    y = 245 + index * 39
    pdf.setStrokeColor(HexColor("#D9CFC5"))
    pdf.line(36, height - y + 20, width - 36, height - y + 20)
    text(36, y, title, 12, ink, bold)
    assert text(207, y, copy, 11.3, muted, limit=351) == 1

text(36, 461, "02   /   PLANNING YOUR BUDGET IN USD", 11, accent, "Courier-Bold")
text(36, 488, "These are example budgets from the enquiry form. I prepare a written quote once we agree on the pages, features, integrations and launch timeline.", 12, muted, limit=512)
bands = [
    ("$350 to under $800", "One landing page or a focused design update"),
    ("$800 to under $1,500", "A small business site with a contact form"),
    ("$1,500 to $3,000", "A site with editable content or a small store"),
    ("Over $3,000", "A custom web app or store with integrations"),
]
for index, (amount, scope) in enumerate(bands):
    y = 545 + index * 35
    text(36, y, amount, 13, ink, bold)
    text(207, y, scope, 12, muted)

pdf.setFillColor(HexColor(ink))
pdf.roundRect(34, 41, width - 68, 111, 16, stroke=0, fill=1)
text(54, 727, "Request a quote", 23, "#FFFFFF", bold)
text(54, 750, "Tell me what your customers need to do", 12, "#F6EDE3")
text(54, 767, "and when you want to launch.", 12, "#F6EDE3")
pdf.setFillColor(HexColor("#FB542A"))
pdf.roundRect(324, 74, 216, 45, 22, stroke=0, fill=1)
text(345, 750, "withshivam.online/contact", 13, ink, bold)
pdf.linkURL(url + "/contact", (324, 74, 540, 119), relative=0)
pdf.save()

