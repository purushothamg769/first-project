import React from "react";
function ExportCSV({transactions}){

const exportCSV=()=>{

if(transactions.length===0){

alert("No Transactions");

return;

}

const headers=[

"Title",

"Amount",

"Type",

"Category",

"Date"

];

const rows=transactions.map((t)=>[

t.title,

t.amount,

t.type,

t.category,

t.date

]);

const csv=[headers,...rows]

.map(e=>e.join(","))

.join("\n");

const blob=new Blob([csv],{

type:"text/csv"

});

const url=URL.createObjectURL(blob);

const a=document.createElement("a");

a.href=url;

a.download="transactions.csv";

a.click();

URL.revokeObjectURL(url);

};

return(

<button

style={{

marginBottom:"20px"

}}

onClick={exportCSV}

>

📤 Export CSV

</button>

)

}

export default ExportCSV