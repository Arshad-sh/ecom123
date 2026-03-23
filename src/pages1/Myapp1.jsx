import { useMemo, useState } from "react"

export const Expen = ()=>{
    const res = ()=>{
        let sum = 1;
        for(let i = 1;i<=160000000;i++){
            sum = sum+i;
        }
        return sum;
    }
    const res1 =  useMemo(()=>{return res()},[])
    return(
        <>
            <h1>This is Expensive function result{res1}</h1>
        </>
    )
}

function Myapp1(){
    const[cnt,setCnt] = useState(0);
    return(
        <>
        <Expen /> <br/><br />
            <button className=" btn btn-success" onClick={()=>setCnt(cnt+1)}
            >{cnt}</button>
        </>
    )
}
export default Myapp1;