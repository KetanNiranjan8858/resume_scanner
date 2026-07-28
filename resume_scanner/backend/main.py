from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import os
import shutil


app = FastAPI(
    title="AI Resume Screening API"
)


# Allow React frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



@app.get("/")
def home():

    return {
        "message": "AI Resume Screening Backend Running 🚀"
    }



@app.post("/upload/job-description")
async def upload_job_description(
    file: UploadFile = File(...)
):

    file_path = f"uploads/jd/{file.filename}"


    with open(file_path, "wb") as buffer:

        shutil.copyfileobj(
            file.file,
            buffer
        )


    return {

        "message": "Job Description uploaded successfully",

        "filename": file.filename

    }




@app.post("/upload/resumes")
async def upload_resumes(
    files: list[UploadFile] = File(...)
):

    uploaded_files = []

    print("Files received:", len(files))

    for file in files:

        print("Uploading:", file.filename)

        file_path = f"uploads/resumes/{file.filename}"

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(
                file.file,
                buffer
            )

        uploaded_files.append(file.filename)


    return {
        "message": "Resumes uploaded successfully",
        "files": uploaded_files
    }
    