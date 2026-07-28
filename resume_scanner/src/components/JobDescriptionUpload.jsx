import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { FaFilePdf, FaTrash } from "react-icons/fa";
import { motion } from "framer-motion";


function JobDescriptionUpload() {

  const [file, setFile] = useState(null);


  const onDrop = (acceptedFiles) => {

    const selectedFile = acceptedFiles[0];

    if (!selectedFile) return;


    const validTypes = [
      "application/pdf",
      "text/plain"
    ];


    if (!validTypes.includes(selectedFile.type)) {

      alert("Only PDF or TXT files are allowed");
      return;

    }


    setFile(selectedFile);

  };



  const removeFile = () => {

    setFile(null);

  };



  const {
    getRootProps,
    getInputProps,
    isDragActive
  } = useDropzone({

    onDrop,
    multiple:false,

    accept:{
      "application/pdf":[".pdf"],
      "text/plain":[".txt"]
    }

  });



  return (

    <motion.div

      initial={{
        opacity:0,
        y:30
      }}

      animate={{
        opacity:1,
        y:0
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
        📄 Job Description
      </h2>



      {
        !file ?

        (

          <div

            {...getRootProps()}

            className={`
              border-2
              border-dashed
              rounded-lg
              h-64
              flex
              flex-col
              items-center
              justify-center
              cursor-pointer
              transition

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
              mb-4
              "
            />



            {

            isDragActive ?

            <p>
              Drop Job Description Here
            </p>

            :

            <>

            <p className="text-gray-600">
              Drag & Drop JD File
            </p>


            <p className="text-sm text-gray-400 mt-2">
              Click to browse PDF/TXT
            </p>


            </>

            }


          </div>


        )

        :

        (

          <motion.div

            initial={{
              opacity:0,
              scale:0.8
            }}

            animate={{
              opacity:1,
              scale:1
            }}

            className="
            border
            rounded-lg
            p-5
            flex
            justify-between
            items-center
            bg-gray-50
            "

          >


            <div>

              <p className="font-medium">
                {file.name}
              </p>


              <p className="text-sm text-gray-500">
                {(file.size/1024).toFixed(2)} KB
              </p>


            </div>



            <button

              onClick={removeFile}

              className="
              text-red-500
              hover:text-red-700
              "

            >

              <FaTrash />

            </button>


          </motion.div>

        )

      }



    </motion.div>

  );

}


export default JobDescriptionUpload;