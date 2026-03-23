import { useRouteError } from "react-router-dom";


function Error(){
    const err =useRouteError();
    console.log(err);
    return(
        <>
        <h1>{err.data}</h1>
        <h2>{err.status}</h2>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHIu9qKqs0_VMp5627wBcrrcE1Ks3vZilRmQ&s" alt="Error Image"/>
        </>
    )
}

export default Error;