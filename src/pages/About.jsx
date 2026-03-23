import { useSearchParams } from "react-router-dom";

function About(){
    const [data,setData] = useSearchParams();     //fetch data from queery string
    console.log(data.get("name"));
      console.log(data.get("email"));    //useparamhook = to getdata
    return(
        <>
            <h1>This is About Component</h1>
            <button
            //  onClick={()=>setData({name:"vishal",email:"vishal@gmai0l.com"})}
             onClick={()=>setData({name:"vishal",email:data.get("email")})}
             >Change</button>
        </>
    )
}
export default About;