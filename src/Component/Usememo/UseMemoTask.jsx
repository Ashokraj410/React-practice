import React, { useMemo, useState } from 'react'
import'./memo.css'

export default function UseMemoTask() {

    const [number,setNumber]=useState(0)
    const[counter,setCounter]=useState(0)


    function cubeNum(number){
        console.log("calculation Done!")
        return(Math.pow(number,3))

    }
    /** TO Enter input value page is re-rendering (to click counter not re-rendering) */
    const result = useMemo (()=>cubeNum(number),[number]);


  return (
    <div className='container'>

        <input type="number"
        value={number} onChange={(e)=>{setNumber(e.target.value)}}
        placeholder='enter the value' />


        <label htmlFor="number">Cube of value:{result}</label>

        <h3>counter:{counter}</h3>
        <button onClick={()=>{setCounter(counter+1)}}>couter++</button>
    </div>
  )
}
