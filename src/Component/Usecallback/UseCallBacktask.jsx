import React, { useCallback, useState } from 'react'
import Header from '../Header/Header'
import'./call.css'


export default function UseCallBacktask() {
    const [count,setCount]=useState(0)

    const newFn = useCallback ((count)=>{},[count])
  return (
    <div className='container'>
        <Header newFn={newFn}/>
        <h2>{count}</h2>
        <button onClick={()=>setCount(count+1)}>click Here</button>
    </div>
  )
}
