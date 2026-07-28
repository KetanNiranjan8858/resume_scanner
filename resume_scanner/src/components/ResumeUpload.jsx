import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { FaFilePdf, FaTrash } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";


function ResumeUpload(){

  const [resumes,setResumes] = useState([]);



  const onDrop = (acceptedFiles)=>{


    const pdfFiles = acceptedFiles.filter(
      file => file.type === "application/pdf"
    );



    if(pdfFiles.length !== acceptedFiles.length){

      alert("Only PDF files are allowed");

    }



    setResumes(prev=>[
      ...prev,
      ...pdfFiles
    ]);

  };



  const removeResume=(index)=>{


    setResumes(
      resumes.filter(
        (_,i)=>i!==index
      )
    );


  };



  const {
    getRootProps,
    getInputProps,
    isDragActive

  } = useDropzone({

    onDrop,

    multiple:true,

    accept:{
      "application/pdf":[
        ".pdf"
      ]
    }

  });



  return(


    <motion.div

      initial={{
        opacity:0,
        x:50
      }}

      animate={{
        opacity:1,
        x:0
      }}

      transition={{
        duration:0.5
      }}


      className="
      bg-white
      rounded-xl
      shadow-lg
      p-6
      border
      "

    >



      <h2 className="text-2xl font-semibold mb-5">
        📑 Candidate Resumes
      </h2>




      <div

        {...getRootProps()}

        className={`
        border-2
        border-dashed
        rounded-lg
        h-48
        flex
        flex-col
        items-center
        justify-center
        cursor-pointer

        ${
          isDragActive
          ?
          "border-blue-600 bg-blue-50"
          :
          "border-gray-300"
        }

        `}

      >

        <input {...getInputProps()} />



        <FaFilePdf
          className="
          text-5xl
          text-blue-600
          mb-3
          "
        />



        {

        isDragActive ?

        <p>
          Drop Resume PDFs Here
        </p>

        :

        <>

        <p className="text-gray-600">
          Drag & Drop Multiple Resumes
        </p>


        <p className="text-sm text-gray-400 mt-2">
          Click to browse PDFs
        </p>


        </>

        }


      </div>





      {
        resumes.length > 0 &&

        <div className="mt-6">


          <h3 className="font-semibold mb-3">

            Uploaded Resumes ({resumes.length})

          </h3>



          <div className="space-y-3">


          <AnimatePresence>


          {

          resumes.map((resume,index)=>(


          <motion.div

            key={index}

            initial={{
              opacity:0,
              height:0
            }}

            animate={{
              opacity:1,
              height:"auto"
            }}

            exit={{
              opacity:0,
              height:0
            }}


            className="
            flex
            justify-between
            items-center
            bg-gray-50
            border
            rounded-lg
            px-4
            py-3
            "

          >


            <div>


              <p className="font-medium">
                {resume.name}
              </p>


              <p className="text-sm text-gray-500">

                {(resume.size/1024).toFixed(2)} KB

              </p>


            </div>




            <button

              onClick={()=>removeResume(index)}

              className="
              text-red-500
              hover:text-red-700
              "

            >

              <FaTrash />

            </button>



          </motion.div>


          ))

          }


          </AnimatePresence>


          </div>


        </div>

      }



    </motion.div>


  );

}


export default ResumeUpload;