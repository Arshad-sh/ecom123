import {useRef } from "react";

function Login(){

     

    const username = useRef();            //returns complete field from input
    console.log(username);

    const handleSubmit = (event)=>{
        event.preventDefault();
        console.log(username);
        console.log(username.current.value);
    }
    return(
        <>
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <input type="text"
                 ref={username}

                />
                <button>Submit</button>
            </form>
        </>
    )
}
export default Login;