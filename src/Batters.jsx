import { useState } from "react"

export default function Batters(){
    const [run,setRun]= useState(0)
    const [sixes,setSixes]=useState(0)
    const singleRun=()=>{
        const updateRun=run+1;
        setRun(updateRun)
    }
    const four=()=>{
        const updateRun=run+4;
        setRun(updateRun)
    }
    const sixRun=()=>{
        const updateRun=run+6;
        const countSixes=sixes+1;
        setSixes(countSixes);
        setRun(updateRun)
    }
    const degin={
        border:'2px solid green',
        marginBottom:'20px'
    }
    return(
       <div style={degin}>
        <h3>Players: Bamladeshi batsman</h3>
        <p>Six :{sixes}</p>
        {
            run>50 && <p>Your score : {run}</p>   
        }
        <p>Runs :{run} </p>
        <button onClick={singleRun}>Single</button>
        <button onClick={four}>Four</button>
        <button onClick={sixRun}>Six</button>
       </div>
    )
}