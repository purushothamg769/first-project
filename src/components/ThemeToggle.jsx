import React from "react";
function ThemeToggle({

darkMode,

setDarkMode

}){

return(

<div style={{

display:"flex",

justifyContent:"flex-end",

marginBottom:"20px"

}}>

<button

onClick={()=>setDarkMode(!darkMode)}

>

{

darkMode

?

"☀ Light Mode"

:

"🌙 Dark Mode"

}

</button>

</div>

)

}

export default ThemeToggle