import { useState } from "react";

function Contact(){

    const[username,setUsername]=useState("");
    const onSubmitHandler = (event)=>{
        event.preventDefault();
        console.log(username);
    }
    const onChangeHandler = (event)=>{
        setUsername(event.target.value);
    }
    return(
        <><center>
            <b>Contactme</b>
              <form onSubmit={onSubmitHandler}>
                <input type="text"
                value={username}
                onChange={onChangeHandler}

                /><br/>
                <button className="btn btn-danger">Submit</button>
            </form></center>
        </>
    )
}
export default Contact;