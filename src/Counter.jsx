import { useState } from "react"

export default function Counter(){
  const [count,setCount]=useState(0)

  const handle =()=>{
    const newCount=count+1;
    setCount(newCount)
    alert('Run the count')
   
  }
    const styleMakes={
    border :'2px solid tomato',
    padding:'10px'
}
    return(

        <div style={styleMakes}>
            <h2>Count :{count} </h2>
            <button onClick={handle}>Add</button>
        </div>
    )
}