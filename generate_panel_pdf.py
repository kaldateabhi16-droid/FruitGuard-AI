import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch

pdf_path = r"C:\Users\Lenovo\OneDrive\Desktop\FruitGuard\FruitGuard_AI_Panel_Presentation_Document.pdf"
pdf_path_alt = r"C:\Users\Lenovo\Desktop\FruitGuard\FruitGuard_AI_Panel_Presentation_Document.pdf"

doc = SimpleDocTemplate(
    pdf_path,
    pagesize=letter,
    rightMargin=40,
    leftMargin=40,
    topMargin=40,
    bottomMargin=40
)

styles = getSampleStyleSheet()

# Custom styles
primary_color = colors.HexColor("#0f172a")    # Slate 900
accent_emerald = colors.HexColor("#059669")   # Emerald 600
accent_lime = colors.HexColor("#65a30d")      # Lime 600
bg_light = colors.HexColor("#f8fafc")         # Slate 50
text_dark = colors.HexColor("#1e293b")        # Slate 800

title_style = ParagraphStyle(
    "DocTitle",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=22,
    leading=26,
    textColor=colors.HexColor("#064e3b"),
    spaceAfter=6
)

subtitle_style = ParagraphStyle(
    "DocSubTitle",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=13,
    leading=17,
    textColor=accent_emerald,
    spaceAfter=15
)

h1_style = ParagraphStyle(
    "Heading1Custom",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=15,
    leading=19,
    textColor=primary_color,
    spaceBefore=14,
    spaceAfter=8,
    keepWithNext=True
)

h2_style = ParagraphStyle(
    "Heading2Custom",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=11,
    leading=15,
    textColor=accent_emerald,
    spaceBefore=10,
    spaceAfter=4,
    keepWithNext=True
)

body_style = ParagraphStyle(
    "BodyCustom",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=9.5,
    leading=14,
    textColor=text_dark,
    spaceAfter=6
)

bullet_style = ParagraphStyle(
    "BulletCustom",
    parent=body_style,
    leftIndent=15,
    firstLineIndent=-10,
    spaceAfter=4
)

code_style = ParagraphStyle(
    "CodeCustom",
    parent=styles["Normal"],
    fontName="Courier",
    fontSize=8.5,
    leading=11,
    textColor=colors.HexColor("#0f172a"),
    backColor=colors.HexColor("#e2e8f0"),
    borderColor=colors.HexColor("#cbd5e1"),
    borderWidth=0.5,
    borderPadding=5,
    spaceAfter=6
)

qa_question = ParagraphStyle(
    "QAQuestion",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=10,
    leading=14,
    textColor=colors.HexColor("#0369a1"),  # Sky 700
    spaceBefore=8,
    spaceAfter=3,
    keepWithNext=True
)

qa_answer = ParagraphStyle(
    "QAAnswer",
    parent=body_style,
    leftIndent=10,
    spaceAfter=8
)

story = []

# ----------------------------------------------------
# TITLE BANNER
# ----------------------------------------------------
story.append(Paragraph("🍃 FRUITGUARD AI — OFFICIAL PANEL PRESENTATION DOCUMENT", title_style))
story.append(Paragraph("Complete Technical Documentation, Model Specifications, Architecture, CV Methodology & Viva Guide", subtitle_style))
story.append(HRFlowable(width="100%", thickness=2, color=accent_emerald, spaceBefore=0, spaceAfter=15))

# ----------------------------------------------------
# SECTION 1: VS CODE LIVE DEMONSTRATION GUIDE
# ----------------------------------------------------
story.append(Paragraph("1. VS Code Live Panel Demonstration Instructions", h1_style))
story.append(Paragraph(
    "Follow these exact steps during your presentation to launch and demonstrate the live application directly from Visual Studio Code:", body_style
))

story.append(Paragraph("• <b>Step 1: Open VS Code Project Folder</b>", bullet_style))
story.append(Paragraph("Launch VS Code, press <b>Ctrl + K, Ctrl + O</b> (or <i>File &rarr; Open Folder...</i>), navigate to <code>C:\\Users\\Lenovo\\OneDrive\\Desktop\\FruitGuard</code> and click <b>Select Folder</b>.", body_style))

story.append(Paragraph("• <b>Step 2: Open Integrated Terminals</b>", bullet_style))
story.append(Paragraph("Press <b>Ctrl + `</b> (tilde key) to open the built-in VS Code Terminal.", body_style))

story.append(Paragraph("• <b>Step 3: Launch FastAPI Backend Server (Terminal 1)</b>", bullet_style))
story.append(Paragraph("In the first terminal window, enter:", body_style))
story.append(Paragraph("cd backend<br/>python -m uvicorn main:app --reload --port 8000", code_style))
story.append(Paragraph("<i>The backend will log: <code>[ML Model Manager] All 8 models loaded successfully</code> and start at <code>http://localhost:8000</code>.</i>", body_style))

story.append(Paragraph("• <b>Step 4: Launch React Frontend Dev Server (Terminal 2)</b>", bullet_style))
story.append(Paragraph("Click the <b>+</b> icon in the terminal window to split or add a second terminal, then enter:", body_style))
story.append(Paragraph("cd frontend<br/>npm run dev", code_style))
story.append(Paragraph("<i>Vite will launch the web application at <code>http://localhost:5173</code>.</i>", body_style))

story.append(Paragraph("• <b>Step 5: Live Panel Walkthrough Routine</b>", bullet_style))
story.append(Paragraph("1. Open <code>http://localhost:5173</code> in your browser.<br/>"
                       "2. Show the Panel the <b>Landing Page & Supported Crops Grid</b>.<br/>"
                       "3. Log in or create a user account (JWT Auth + SQLite).<br/>"
                       "4. Go to <b>New Analysis</b>, drag & drop a fruit image (e.g. Pomegranate with black spot).<br/>"
                       "5. Demonstrate the <b>4 Diagnostic Image Cards</b>: Original Image, Fruit Mask, Disease Spot Mask, and Annotated Image with bright red highlights ON SPOTS ONLY.<br/>"
                       "6. Point out the <b>Surface Severity Index Gauge & Area Ratio Formula Box</b>.<br/>"
                       "7. Click <b>Download PDF Report</b> to generate the official agronomic report.", body_style))

story.append(Spacer(1, 10))

# ----------------------------------------------------
# SECTION 2: SOFTWARE ARCHITECTURE & SYSTEM FLOW
# ----------------------------------------------------
story.append(Paragraph("2. Software Architecture & System Flow", h1_style))
story.append(Paragraph(
    "FruitGuard AI is engineered with a modular, decoupled full-stack architecture separating the client interface, REST API server, database layer, machine learning inference service, and computer vision lesion segmentation engine.", body_style
))

arch_data = [
    [Paragraph("<b>Layer</b>", body_style), Paragraph("<b>Technology Stack</b>", body_style), Paragraph("<b>Function & Role</b>", body_style)],
    [Paragraph("<b>Frontend Client</b>", body_style), Paragraph("React.js, Vite, Tailwind CSS, Lucide Icons, Recharts", body_style), Paragraph("Responsive SPA user interface, drag-and-drop image scanner, animated multi-step progress, dashboard charts.", body_style)],
    [Paragraph("<b>API Gateway / Backend</b>", body_style), Paragraph("Python 3.11, FastAPI, Uvicorn ASGI Server", body_style), Paragraph("RESTful API routes, JWT authentication middleware, multi-part image upload handling, CORS security.", body_style)],
    [Paragraph("<b>Machine Learning Engine</b>", body_style), Paragraph("TensorFlow 2.15, Keras Sequential API", body_style), Paragraph("Sequential 3-stage inference: Gatekeeper Filter, 6-class Fruit Classifier, 6 Fruit Pathology Models.", body_style)],
    [Paragraph("<b>Computer Vision Service</b>", body_style), Paragraph("OpenCV (cv2), NumPy, PIL", body_style), Paragraph("Otsu fruit cropping, LAB/HSV color space healthy baseline extraction, lesion segmentation, area ratio formula.", body_style)],
    [Paragraph("<b>Database Layer</b>", body_style), Paragraph("SQLite 3, SQLAlchemy 2.0 ORM, Bcrypt", body_style), Paragraph("Relational data storage for user credentials, hashed passwords, analysis telemetry history, treatment JSON.", body_style)],
    [Paragraph("<b>Reporting Engine</b>", body_style), Paragraph("ReportLab PDF Library", body_style), Paragraph("Dynamic generation of official PDF certificates with severity gauges, diagnostic telemetry, and IPM advisories.", body_style)]
]

t_arch = Table(arch_data, colWidths=[1.3*inch, 2.3*inch, 3.4*inch])
t_arch.setStyle(TableStyle([
    ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#e2e8f0")),
    ('TEXTCOLOR', (0, 0), (-1, 0), primary_color),
    ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
    ('TOPPADDING', (0, 0), (-1, -1), 5),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
]))
story.append(t_arch)

story.append(Spacer(1, 15))
story.append(PageBreak())

# ----------------------------------------------------
# SECTION 3: DEEP LEARNING MODEL SPECIFICATIONS & ACCURACY
# ----------------------------------------------------
story.append(Paragraph("3. Deep Learning Models & Technical Specifications", h1_style))
story.append(Paragraph(
    "The core inference system integrates <b>8 specialized Keras Neural Networks</b> pre-loaded into memory via a Singleton Model Manager pattern (`ModelManager`) to guarantee sub-second prediction response times.", body_style
))

model_table_data = [
    [Paragraph("<b>Model Name</b>", body_style), Paragraph("<b>Input Shape</b>", body_style), Paragraph("<b>Classes / Output</b>", body_style), Paragraph("<b>Target Output & Activation</b>", body_style)],
    [Paragraph("<code>fruit_or_not.keras</code>", body_style), Paragraph("224 &times; 224 &times; 3", body_style), Paragraph("2 Classes (Fruit / Non-Fruit)", body_style), Paragraph("Sigmoid Binary Gatekeeper Filter (&gt;0.5 = Non-Fruit)", body_style)],
    [Paragraph("<code>fruit_classifier.keras</code>", body_style), Paragraph("224 &times; 224 &times; 3", body_style), Paragraph("6 Commercial Fruits", body_style), Paragraph("Softmax Output: Apple, Guava, Mango, Orange, Papaya, Pomegranate", body_style)],
    [Paragraph("<code>apple_disease.keras</code>", body_style), Paragraph("224 &times; 224 &times; 3", body_style), Paragraph("4 Classes", body_style), Paragraph("Softmax Output: Blotch, Healthy, Rot, Scab", body_style)],
    [Paragraph("<code>guava_disease.keras</code>", body_style), Paragraph("224 &times; 224 &times; 3", body_style), Paragraph("3 Classes", body_style), Paragraph("Softmax Output: Anthracnose, Fruitfly, Healthy", body_style)],
    [Paragraph("<code>mango_disease.keras</code>", body_style), Paragraph("224 &times; 224 &times; 3", body_style), Paragraph("5 Classes", body_style), Paragraph("Softmax Output: Alternaria, Anthracnose, Black Mould Rot, Healthy, Stem & Rot", body_style)],
    [Paragraph("<code>orange_disease.keras</code>", body_style), Paragraph("224 &times; 224 &times; 3", body_style), Paragraph("5 Classes", body_style), Paragraph("Softmax Output: Black Spot, Canker, Greening, Healthy, Scab", body_style)],
    [Paragraph("<code>papaya_disease.keras</code>", body_style), Paragraph("224 &times; 224 &times; 3", body_style), Paragraph("6 Classes", body_style), Paragraph("Softmax Output: Anthracnose, Black Spot, Healthy, Phytophthora, Mildew, Ring Spot", body_style)],
    [Paragraph("<code>pomegranate_disease.keras</code>", body_style), Paragraph("224 &times; 224 &times; 3", body_style), Paragraph("5 Classes", body_style), Paragraph("Softmax Output: Alternaria, Anthracnose, Bacterial Blight, Cercospora, Healthy", body_style)]
]

t_models = Table(model_table_data, colWidths=[1.8*inch, 1.2*inch, 1.6*inch, 2.4*inch])
t_models.setStyle(TableStyle([
    ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#064e3b")),
    ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
    ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#a7f3d0")),
    ('TOPPADDING', (0, 0), (-1, -1), 5),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
]))
story.append(t_models)

story.append(Spacer(1, 10))

# ----------------------------------------------------
# SECTION 4: COMPUTER VISION & LESION SEGMENTATION METHODOLOGY
# ----------------------------------------------------
story.append(Paragraph("4. Computer Vision & Lesion Severity Methodology", h1_style))
story.append(Paragraph(
    "To eliminate false positives caused by natural fruit skin coloration (such as red pomegranate skin or yellow mango skin), shadows, and background clutter, FruitGuard AI utilizes a disease-aware computer vision pipeline (`services/image_segmentation.py`).", body_style
))

story.append(Paragraph("• <b>Step 1: Fruit Boundary Cropping (Fruit Mask)</b>", h2_style))
story.append(Paragraph(
    "The input RGB image is converted to HSV and grayscale space. Otsu adaptive thresholding and saturation channel masking isolate the fruit body from the background. The largest contour is identified, and the image is tightly cropped around the fruit bounding box. Total fruit surface area is recorded as <i>A<sub>fruit</sub></i> in pixels.", body_style
))

story.append(Paragraph("• <b>Step 2: Healthy Baseline Color Extraction</b>", h2_style))
story.append(Paragraph(
    "Pixels inside the fruit mask are analyzed in LAB color space (L* Lightness, a* Green-Red, b* Blue-Yellow) and HSV space to calculate the median healthy skin baseline (<i>L*<sub>med</sub>, a*<sub>med</sub>, b*<sub>med</sub></i>). Normal red skin on pomegranates or green skin on guavas is established as healthy baseline and excluded from disease detection.", body_style
))

story.append(Paragraph("• <b>Step 3: Disease-Aware Lesion Spot Masking</b>", h2_style))
story.append(Paragraph(
    "Lesions are detected by calculating pixel-wise lightness drop (&Delta;L = L*<sub>med</sub> - L*) and Sobel gradient magnitude (local edge contrast). Only pixels exhibiting significant necrotic dark contrast (&Delta;L &gt; 22, gradient &gt; 18) inside the inner fruit mask are segmented.", body_style
))

story.append(Paragraph("• <b>Step 4: Post-Processing & Connected Component Filtering</b>", h2_style))
story.append(Paragraph(
    "1. Morphological Opening (3&times;3 kernel) removes tiny isolated pixel noise.<br/>"
    "2. Morphological Closing (5&times;5 kernel) connects true spot clusters.<br/>"
    "3. Connected Component Analysis evaluates individual spot components, retaining only regions with area &ge; 15 px and detection confidence &ge; 65%.<br/>"
    "4. Fruit border erosion (12 px) eliminates edge shadow artifacts.", body_style
))

story.append(Paragraph("• <b>Step 5: Surface Area Ratio Severity Formula & Tiers</b>", h2_style))
story.append(Paragraph("The exact surface severity percentage is computed as:", body_style))
story.append(Paragraph("Severity % = (Total Disease Lesion Spot Area / Total Visible Fruit Area) &times; 100", code_style))

sev_tiers_data = [
    [Paragraph("<b>Severity Range</b>", body_style), Paragraph("<b>Severity Tier Level</b>", body_style), Paragraph("<b>Agronomic Interpretation</b>", body_style)],
    [Paragraph("0.0% &ndash; 5.0%", body_style), Paragraph("<b>Healthy / Minimal</b>", body_style), Paragraph("No significant disease lesions. Specimen suitable for retail sale.", body_style)],
    [Paragraph("5.1% &ndash; 20.0%", body_style), Paragraph("<b>Mild</b>", body_style), Paragraph("Early stage localized infection. Apply preventative organic/biological sprays.", body_style)],
    [Paragraph("20.1% &ndash; 40.0%", body_style), Paragraph("<b>Moderate</b>", body_style), Paragraph("Spreading disease spots. Targeted fungicide application & leaf pruning recommended.", body_style)],
    [Paragraph("41.0% &ndash; 60.0%", body_style), Paragraph("<b>Severe</b>", body_style), Paragraph("Extensive lesion coverage. Isolate infected plants; apply systemic treatments.", body_style)],
    [Paragraph("&gt; 60.0%", body_style), Paragraph("<b>Critical</b>", body_style), Paragraph("Severe tissue decay. Immediate destruction of infected crop debris to prevent orchard outbreak.", body_style)]
]

t_sev = Table(sev_tiers_data, colWidths=[1.5*inch, 1.8*inch, 3.7*inch])
t_sev.setStyle(TableStyle([
    ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#fef3c7")),
    ('TEXTCOLOR', (0, 0), (-1, 0), colors.HexColor("#78350f")),
    ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#fde68a")),
    ('TOPPADDING', (0, 0), (-1, -1), 5),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
]))
story.append(t_sev)

story.append(Spacer(1, 15))
story.append(PageBreak())

# ----------------------------------------------------
# SECTION 5: PANEL VIVA-VOCE QUESTIONS & ANSWERS
# ----------------------------------------------------
story.append(Paragraph("5. Expected Panel Questions & Expert Technical Answers", h1_style))
story.append(Paragraph(
    "Use these authoritative, technical answers during your project viva/defense to answer any questions from the examination panel with complete confidence:", body_style
))

qa_list = [
    ("Q1: Why did you choose a multi-model architecture instead of a single model?",
     "Answer: A single model trained on all fruits and diseases simultaneously suffers from high class confusion and feature interference. By using a 3-tier pipeline (Gatekeeper &rarr; Fruit Classifier &rarr; Specific Fruit Model), each model is highly specialized on its domain, resulting in significantly higher accuracy and lower false-positive rates."),

    ("Q2: How does your system prevent false positives on naturally red pomegranates or yellow mangoes?",
     "Answer: Our computer vision engine extracts the median LAB color baseline of the isolated fruit body for each specific image. Natural skin color (high a* for red pomegranates) is established as healthy baseline. Lesions are detected only when there is a significant lightness drop (&Delta;L &gt; 22) and local edge gradient contrast, ensuring normal skin is never highlighted."),

    ("Q3: What happens if a user uploads a non-fruit image like a car or dog?",
     "Answer: The first stage of our pipeline is an automated Gatekeeper Model (fruit_or_not.keras). If the sigmoid probability exceeds 0.5 (indicating non-fruit), the system immediately rejects the image, returns an informative error message, and stops downstream disease classification."),

    ("Q4: How do you calculate the disease severity percentage?",
     "Answer: We use exact pixel surface area ratios. The fruit mask gives total fruit area (A_fruit), and the disease mask gives lesion spot area (A_lesion). Severity % = (A_lesion / A_fruit) * 100. This is an objective, mathematical metric matching visual agronomic field standards."),

    ("Q5: How is user authentication and data privacy secured?",
     "Answer: Passwords are encrypted using Bcrypt hashing before storage in the SQLite database. API routes are protected using OAuth2 JWT (JSON Web Tokens) with 24-hour expiration. Each user can access only their own diagnostic history."),

    ("Q6: How does the system handle image noise or lighting shadows?",
     "Answer: We apply Gaussian smoothing, morphological opening (to eliminate isolated noise pixels < 15 px), and erode the fruit boundary mask by 12 pixels. Connected component analysis filters out candidate regions with detection confidence below 65%."),

    ("Q7: How are the PDF reports generated?",
     "Answer: PDF reports are generated server-side using the Python ReportLab framework. They dynamically compile diagnostic telemetry, fruit metadata, disease breakdown percentages, severity gauges, and 4-part treatment advisories into printable certificates.")
]

for q, a in qa_list:
    story.append(Paragraph(q, qa_question))
    story.append(Paragraph(a, qa_answer))

doc.build(story)

# Copy to alternative desktop path if available
if os.path.exists(os.path.dirname(pdf_path_alt)):
    import shutil
    shutil.copy(pdf_path, pdf_path_alt)

print(f"SUCCESS: Panel Presentation Document generated at {pdf_path}")
