import Navbar from "../components/Navbar";
import JobDescriptionUpload from "../components/JobDescriptionUpload";
import ResumeUpload from "../components/ResumeUpload";
import AnalyzeButton from "../components/AnalyzeButton";


function Home(){


return(


<div className="
min-h-screen
bg-gradient-to-br
from-slate-100
to-blue-100
">


<Navbar />



<div className="
max-w-7xl
mx-auto
px-6
py-10
">



<div className="
text-center
mb-12
">


<h1 className="
text-4xl
md:text-5xl
font-bold
text-slate-800
">

AI Resume Screening System

</h1>



<p className="
text-gray-500
mt-4
text-lg
">

Upload a Job Description and Candidate Resumes

</p>



</div>





<div className="
grid
md:grid-cols-2
gap-8
">


<JobDescriptionUpload />


<ResumeUpload />


</div>





<div className="
flex
justify-center
mt-12
">


<AnalyzeButton />


</div>




</div>


</div>


);


}


export default Home;