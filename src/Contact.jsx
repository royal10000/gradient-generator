import { useNavigate } from "react-router-dom"


const Contact=()=>{
   const navigate= useNavigate()
   function gotohome(){
    navigate("/")
   }
    return <>
        <h1>Contact Page</h1>
        <button onClick={gotohome}>Go to Home</button>
    </>
}

export default Contact