import { useRef } from "react";
import React from "react";

function Child1(){
let cnt =  useRef(0);
   return(
    <>
    <h1>Child counter {cnt.current++}</h1>
    </>
   )
}

export default React.memo(Child1);