from services.pdf_reader import extract_text_from_pdf



file_path = "uploads/jd/Ketan_Singh_Niranjan_Resume (2).pdf"


text = extract_text_from_pdf(file_path)



print(text)