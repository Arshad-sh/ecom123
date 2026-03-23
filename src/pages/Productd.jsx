import { useNavigate, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { Link } from "react-router-dom";
function Productd(){
    const navigate = useNavigate();          //to nevigate programatically to product

    const param = useParams();
    console.log(param);                     //it return object

    const {product} = useApi(`http://localhost:3000/products/${param.pid}`);
    return(
        <>
 <div className="card" style={{width:400}}>
  <img className="card-img-top" src={product.img} alt="Card image"/>
  <div className="card-body">
    <h4 className="card-title">{product.name}</h4>
     <h4 className="card-title">{product.id}</h4>
    <h4 className="card-text">{product.category}</h4>
     <h5 className="card-text">{product.price}</h5>
     <p className="card-text">{product.description}</p>
    <Link to="" className="btn btn-primary">AddtoCart</Link>
    <button className="btn btn-danger" onClick={()=>{
        setTimeout(()=>{
            navigate("/product")
        },3000)
    }}>GoBack</button>
  </div>
</div>
        </>
    )
}
export default Productd;