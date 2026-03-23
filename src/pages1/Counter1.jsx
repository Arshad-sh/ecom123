// It will stop unnecessary rendering 

import { useState } from "react";
import Child1 from "./Child1";

function Counter1(){
    const[cnt,setCnt]=useState(0);

    return(
        <>
        <Child1/>
        <button 
        onClick={()=>setCnt(cnt+1)}>ParentCounter{cnt}
        </button>
        </>
    )
}

export default Counter1;