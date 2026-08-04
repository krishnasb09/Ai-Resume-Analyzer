import fitz
import os


def extract_text_from_pdf(pdf_path):
    document = fitz.open(pdf_path)
    text = ''
    for page in document:
        text += page.get_text()
    document.close()
    return text


def extract_text_from_docx(docx_path):
    try:
        import docx
    except ImportError as error:
        raise RuntimeError('python-docx is required to parse DOCX files. Install it in your backend environment.') from error

    document = docx.Document(docx_path)
    return '\n'.join(paragraph.text for paragraph in document.paragraphs)


def extract_text_from_resume(file_path):
    extension = os.path.splitext(file_path)[1].lower()
    if extension == '.pdf':
        return extract_text_from_pdf(file_path)
    if extension == '.docx':
        return extract_text_from_docx(file_path)

    raise ValueError(f'Unsupported resume format: {extension}')


