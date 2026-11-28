import os
import io
import json
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image as RLImage, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

def generate_pdf_report(analysis, user_name: str, base_upload_dir: str) -> io.BytesIO:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=letter,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40
    )

    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontSize=24,
        leading=28,
        textColor=colors.HexColor('#065f46'),
        fontName='Helvetica-Bold'
    )
    
    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#64748b')
    )
    
    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Heading2'],
        fontSize=14,
        leading=18,
        textColor=colors.HexColor('#047857'),
        fontName='Helvetica-Bold',
        spaceBefore=12,
        spaceAfter=6
    )

    body_style = ParagraphStyle(
        'BodyDark',
        parent=styles['Normal'],
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#1e293b')
    )
    
    card_title = ParagraphStyle(
        'CardTitle',
        parent=styles['Normal'],
        fontSize=11,
        leading=14,
        textColor=colors.HexColor('#065f46'),
        fontName='Helvetica-Bold'
    )

    story = []

    # Header Banner
    header_data = [
        [
            Paragraph("?? <b>FruitGuard AI</b>", title_style),
            Paragraph(f"<b>Diagnostic Report</b><br/>ID: #{analysis.id:05d}<br/>Date: {analysis.created_at.strftime('%Y-%m-%d %H:%M')}", ParagraphStyle('RightMeta', parent=subtitle_style, alignment=2))
        ]
    ]
    header_table = Table(header_data, colWidths=[300, 230])
    header_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(header_table)
    story.append(Spacer(1, 10))
    story.append(HRFlowable(width="100%", thickness=2, color=colors.HexColor('#10b981'), spaceBefore=5, spaceAfter=15))

    # User & Overview Table
    user_info = [
        [Paragraph(f"<b>Tested By:</b> {user_name}", body_style), Paragraph(f"<b>Fruit Category:</b> {analysis.fruit}", body_style)],
        [Paragraph(f"<b>Identified Condition:</b> <font color='#b91c1c' size=11><b>{analysis.disease}</b></font>" if analysis.disease.lower() != "healthy" else f"<b>Identified Condition:</b> <font color='#047857' size=11><b>Healthy</b></font>", body_style),
         Paragraph(f"<b>Model Confidence:</b> {analysis.confidence:.1f}%", body_style)],
        [Paragraph(f"<b>Disease Severity Level:</b> <b>{analysis.severity.upper()}</b> ({analysis.severity_percentage:.1f}%)", body_style),
         Paragraph(f"<b>Status:</b> {'Disease Detected' if analysis.disease.lower() != 'healthy' else 'Clean & Optimal'}", body_style)]
    ]
    user_table = Table(user_info, colWidths=[265, 265])
    user_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#f0fdf4')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#bbf7d0')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#dcfce7')),
        ('TOPPADDING', (0,0), (-1,-1), 8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 8),
        ('LEFTPADDING', (0,0), (-1,-1), 12),
        ('RIGHTPADDING', (0,0), (-1,-1), 12),
    ]))
    story.append(user_table)
    story.append(Spacer(1, 15))

    # Image section if exists
    img_full_path = os.path.join(base_upload_dir, os.path.basename(analysis.image_path))
    if os.path.exists(img_full_path):
        try:
            story.append(Paragraph("<b>Analyzed Sample Image:</b>", section_heading))
            img_flow = RLImage(img_full_path, width=160, height=160)
            story.append(img_flow)
            story.append(Spacer(1, 10))
        except Exception:
            pass

    # Treatment Advisory Section
    story.append(Paragraph("?? Recommended Agricultural Advisory & Treatment Protocol", section_heading))
    
    treatment_dict = {}
    try:
        if isinstance(analysis.treatment, str):
            treatment_dict = json.loads(analysis.treatment)
        elif isinstance(analysis.treatment, dict):
            treatment_dict = analysis.treatment
    except Exception:
        treatment_dict = {}

    imm = treatment_dict.get("immediate_action", "No immediate actions specified.")
    trt = treatment_dict.get("treatment", "No specific treatments specified.")
    prv = treatment_dict.get("prevention", "Maintain general orchard hygiene.")
    mnt = treatment_dict.get("monitoring", "Regular visual scouting recommended.")

    treatment_cards = [
        [Paragraph("?? Immediate Action", card_title)],
        [Paragraph(imm, body_style)],
        [Paragraph("?? Treatment Protocol", card_title)],
        [Paragraph(trt, body_style)],
        [Paragraph("??? Prevention & Prophylaxis", card_title)],
        [Paragraph(prv, body_style)],
        [Paragraph("?? Routine Monitoring", card_title)],
        [Paragraph(mnt, body_style)]
    ]

    t_table = Table(treatment_cards, colWidths=[530])
    t_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#fef2f2') if analysis.disease.lower() != 'healthy' else colors.HexColor('#f0fdf4')),
        ('BACKGROUND', (0,2), (-1,2), colors.HexColor('#ecfdf5')),
        ('BACKGROUND', (0,4), (-1,4), colors.HexColor('#eff6ff')),
        ('BACKGROUND', (0,6), (-1,6), colors.HexColor('#fffbeb')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#cbd5e1')),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 10),
        ('RIGHTPADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(t_table)
    story.append(Spacer(1, 20))

    # Disclaimer Footer
    footer_text = "<font color='#94a3b8' size=8>This report is generated automatically by FruitGuard AI using computer vision neural networks. For large-scale orchard management, consult certified agricultural extension officers.</font>"
    story.append(Paragraph(footer_text, styles['Normal']))

    doc.build(story)
    buffer.seek(0)
    return buffer
