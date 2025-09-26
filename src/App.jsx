import Counter from './Counter'
import './App.css'
import Batters from './Batters'
import Users from './Users'
import { Suspense } from 'react'
import Friends from './Friends' 

const userFetch =fetch("https://jsonplaceholder.typicode.com/users/")
.then(res=>res.json())

const fetchFriend=async()=>{
  const res =await fetch('https://jsonplaceholder.typicode.com/users/')
  return res.json();
}
function App() {
  const friendsPromise=fetchFriend();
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
    <Suspense fallback={<h2>Friend is comming soon....</h2>}>
      <Friends friendsPromise={friendsPromise}></Friends>
    </Suspense>
  {/* <Suspense fallback={<h3>Loading...</h3> }>
      <Users fetchUser={userFetch}></Users>
  </Suspense> */}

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
  // http://localhost:5173/