import React from 'react'

function Card(props) {
  return (
    <>
    <div style={{border:"1px solid black"}}>
       <img src={props.image} alt={props.altname} style={{height:400,width:300}}/>
       <p>Name:{props.movie}</p>
       <p>rating:{props.rating}</p>

    </div>
    </>
  )
}

export default Card