import io
import fitz
import docx

KEY_SECTIONS = ['experience', 'education', 'skills', 'projects', 'certifications']

def parse_resume(filename: str, content: bytes) -> dict:
    text = ''
    if filename.lower().endswith('.pdf'):
        with fitz.open(stream=content, filetype='pdf') as doc:
            text = '\n'.join(page.get_text() for page in doc)
    else:
        doc = docx.Document(io.BytesIO(content))
        text = '\n'.join(paragraph.text for paragraph in doc.paragraphs)

    lines = [line.strip() for line in text.splitlines() if line.strip()]
    data = {'skills': [], 'projects': [], 'education': [], 'experience': [], 'certifications': []}
    current = None

    for line in lines:
        lower = line.lower()
        if any(section in lower for section in KEY_SECTIONS):
            current = next((section for section in KEY_SECTIONS if section in lower), None)
            continue
        if current:
            data[current].append(line)

    return {k: data[k][:10] for k in data}
