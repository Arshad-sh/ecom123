import { useEffect, useState } from "react";
import Cardlist from "./Cardlist";
import { useApi } from "./hooks/useApi";

function App(){
      
    // const[product,setProduct]=useState([]);

    const[url,setUrl] = useState('http://localhost:3000/products')
     const{product,loading} = useApi(url);

    // const getData = ()=>{
    //     fetch("http://localhost:3000/products")
    //     .then(data=>data.json())
    //     .then(data1=>setProduct(data1))
      
    // }
    //   getData();
     const[cnt,setCnt]=useState(0);

    // useEffect(()=>{                                //to avoid rerendering useeffect
    //      fetch(url)
    //     .then(data=>data.json())
    //     .then(data1=>setProduct(data1))
    // },[url])

      console.log(product);
    return(
        <>
          <p>This is Parent Component</p>
          <h1>E-Products</h1>
          {
            loading && <h1 ><div class="spinner-border"></div></h1>
          }
          <button onClick={()=>setCnt(cnt+1)}>CallAPI</button>
          <br/>
          <br/>
          <div className="filter">
          <button onClick={()=>{
            setUrl('http://localhost:3000/products')
          }} className="btn btn-primary b1">All</button>
           <button onClick={()=>{
            setUrl('http://localhost:3000/products?category=mobile')
          }} className="btn btn-primary b1">Mobiles</button>
           <button onClick={()=>{
            setUrl('http://localhost:3000/products?category=watch')
          }} className="btn btn-primary b1">Watches</button>
           <button onClick={()=>{
            setUrl('http://localhost:3000/products?category=tv')
          }} className="btn btn-primary b1">Tv's</button>
          </div>
          <Cardlist product1 = {product}/>
        </>
    )
}
export default App;