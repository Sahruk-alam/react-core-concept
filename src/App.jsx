import Counter from './Counter'
import './App.css'
import Batters from './Batters'
function App() {
 function handleClick(){
  alert("I am click !")
 }
 const cclik=()=>{
  alert('yes say that')
 }
 const sum =(num)=>{
  const n=num+7;
  alert("NUmber is "+ n)
 }
  return (
    <>  
    <Batters></Batters>
    
    <Counter></Counter>
      <h1>Vite + React</h1>
      <button onClick={handleClick}>Click me</button>
      <button onClick={()=> {
        alert('click 1')
      }}>Click me 1</button> <br />
      <button onClick={cclik}>Log now</button><br />

      <button onClick={()=>sum(4)}>Click 33</button>
      
    </>
  )
}

export default App
//  http://localhost:5173/