import React, { useEffect, useState } from 'react'

const UseState = () => {
  const [count,setCount]=useState(0)
  const [name, setName]=useState('')
    //function displayCount(){
      //  setCount(count+1)
    //}
    useEffect(()=>(
        console.log("Button clicked")
    ),[count])
  return (
    <div>
        <p>Count clicked:{count}times</p>
        <button onClick={()=>setCount(count+1)}>Click the button</button><br />
        <h6>{name}</h6><br />

    <input type="text" placeholder='Enter your Name' onChange={(e)=>setName(e.target.value)}/>
    </div>
  )
}

export default UseState