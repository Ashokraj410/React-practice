import React, { useEffect, useState } from 'react'

export const UseEffectExam = () => {
  const [count1,setCount1]=useState(0);
  const[count2,setCount2]=useState(0);


  useEffect(()=>{
    console.log('Component counted use Effect 1');
  },[])

  useEffect(()=>{
    console.log('Component Counted use Effect 2')

  },[count2])



  function handleIncrement1(){
    setCount1((prevState)=>{
    return prevState+1;
    })
  }
  function handleIncrement2(){
    setCount2((prevState)=>{
    return prevState+1;
    })
  }

  return (

    <div>
      <h2>Count:{count1}</h2>
      <button onClick={handleIncrement1}>increment</button>

      <h2>Count:{count2}</h2>
      <button onClick={handleIncrement2}>increment</button>
    </div>
    
  )
}
