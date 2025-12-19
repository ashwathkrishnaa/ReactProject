import './App.css'
import { useState,useEffect} from 'react'
function App() {
const [products,setproducts]=useState([])

useEffect(() => {
  
 fetch('http://localhost:3000/products')
  .then(response => response.json())
  .then(data => setproducts(data.products));

  
}, [])


  return (
   <>
    <h1>ecommerce</h1>
    {
      products.map((p)=>{
         return  <div key={p.id} >
               <img height={200}  width={200} src={p.image} alt="" />
               <p>{p.id}</p>
               <p>{p.title}</p>
         </div>
      })
    }
   </>
  )
}

export default App