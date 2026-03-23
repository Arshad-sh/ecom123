import { useReducer } from "react";

function Counter2(){
    const reducer =(state,action)=>{
     if(action.type==="increment"){
        return state+1;
     }if(action.type==="decrement"){
        if(state===0){
            return 0;
        }else{
            return state-1;
        }
     }
    }

    const[state,dispatch] = useReducer(reducer,0);

    console.log(state);
    return(
        <>
        <h1>{state}</h1>
       <button onClick={() => dispatch({ type: "increment" })}>
        +
      </button>
      <button onClick={() => dispatch({ type: "decrement" })}>
        -
      </button>

        </>
    )
}

export default Counter2;