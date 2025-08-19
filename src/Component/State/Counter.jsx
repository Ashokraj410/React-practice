import React, { useState } from 'react'



/*count task method-1 */

export default function Counter() {
    const [Count, setCount]=useState(0)
  return (
    <>
    <h1>Counter : {Count}</h1>
    <button onClick={()=>{setCount(Count+1)}}>Increment</button>
    <button onClick={()=>setCount(Count-1)}>Decrement</button>
    <button onClick={()=>setCount(0)}>Reset</button>
    </>
  )
}


/* method --2
export default function Counter() {
    const [Count, setCount]=useState(0)
  return (
    <>
    <h1>Counter:{Count}</h1>
    <button onClick={()=>{setCount((prevState)=>{return prevState +1})}}> Increment</button>
    <button onClick={()=>{setCount((prevState)=>{return prevState-1})}}>Decrement</button>
    <button onClick={()=>setCount(0)}>Reset</button>
    </>
  )
}*/




/* counting   method -3
export default function Counter() {
    const [Count, setCount]=useState(0)

    const handleIncrement=()=>{
  setCount((prevState)=>{
    return prevState + 1;
  })
}

const handleDecrement=()=>{
  setCount((prevState)=>{
    return prevState - 1;
  })
}
const handleReset=()=>{
  setCount(0)
}
  return (
    <>
    <h1>Counter:{Count}</h1>
    <button onClick={handleIncrement}> Increment</button>
    <button onClick={handleDecrement}>Decrement</button>
    <button onClick={handleReset}>Reset</button>
    </>
  )
}
*/

