import { motion } from "framer-motion";


function AnalyzeButton(){


return(

<motion.button


whileHover={{
  scale:1.05
}}


whileTap={{
  scale:0.95
}}



className="
bg-blue-600
hover:bg-blue-700
text-white
px-12
py-4
rounded-xl
font-semibold
text-lg
shadow-lg
transition
"


>


Analyze Candidates


</motion.button>


);


}


export default AnalyzeButton;