
import pandas as pd
from reportlab.lib.pagesizes import A4
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    PageBreak
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib import colors
from reportlab.lib.units import mm
from xml.sax.saxutils import escape

# Read CSV
df = pd.read_csv("question.csv")

# PDF configuration
pdf = SimpleDocTemplate(
    "Question_Bank.pdf",
    pagesize=A4,
    rightMargin=20*mm,
    leftMargin=20*mm,
    topMargin=25*mm,
    bottomMargin=20*mm
)

styles = getSampleStyleSheet()

# Title style
title_style = ParagraphStyle(
    "TitleStyle",
    parent=styles["Title"],
    fontSize=20,
    alignment=TA_CENTER,
    textColor=colors.HexColor("#1F3A5F"),
    spaceAfter=20
)

# Question style
question_style = ParagraphStyle(
    "QuestionStyle",
    parent=styles["Normal"],
    fontSize=11,
    leading=16,
    spaceBefore=10,
    spaceAfter=8,
    textColor=colors.HexColor("#222222")
)

# Options style
option_style = ParagraphStyle(
    "OptionStyle",
    parent=styles["Normal"],
    fontSize=10,
    leading=15,
    leftIndent=20,
    spaceAfter=3
)

content = []

# PDF Title
content.append(Paragraph("QUESTION BANK", title_style))
content.append(Spacer(1, 10))

# Generate questions
for index, row in df.iterrows():

    question_number = index + 1

    question = escape(str(row["Question"]))

    content.append(
        Paragraph(
            f"<b>Q{question_number}.</b> {question}",
            question_style
        )
    )

    options = ["op1", "op2", "op3", "op4"]
    labels = ["A", "B", "C", "D"]

    for option, label in zip(options, labels):

        if pd.notna(row[option]):
            option_text = escape(str(row[option]))

            content.append(
                Paragraph(
                    f"<b>({label})</b> {option_text}",
                    option_style
                )
            )

    content.append(Spacer(1, 8))

# Header and footer
def add_header_footer(canvas, doc):

    canvas.saveState()

    page_width, page_height = A4

    canvas.setFont("Helvetica", 9)
    canvas.setFillColor(colors.grey)

    canvas.drawString(
        20*mm,
        page_height - 12*mm,
        "QUESTION BANK"
    )

    canvas.drawRightString(
        page_width - 20*mm,
        12*mm,
        f"Page {doc.page}"
    )

    canvas.restoreState()

# Build PDF
pdf.build(
    content,
    onFirstPage=add_header_footer,
    onLaterPages=add_header_footer
)

print("Question Bank PDF generated successfully!")
