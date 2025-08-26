import React from "react";

const Square =(props) =>{
   return(
    <div 
    onClick={props.onClick}
    className="bg-red-500 flex items-center justify-center border border-solid w-1/3 h-full onClick={props.onClick}">
     <h5>{props.value}</h5>
    </div>
   )
}
export default Square;