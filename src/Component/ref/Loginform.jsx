import React,{useState,useEffect,useRef} from 'react'
import'./Log.css'


export default function Loginform() {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const refContainer=useRef(null);




    useEffect(()=>{
        console.log(email);
        console.log(password);

    })


    const handleLogin=(e)=>{
        e.preventDefault();
        console.log({email:email,password:password});
        setEmail('');
        setPassword('');

    }
  return (
    <div className='container'>

        <form className='form' onSubmit={handleLogin}> 

            <label htmlFor="email">Email</label>

            {/*UnControlled input*/} 
            <input type="email"  ref={refContainer} placeholder='Eenter your Email' />


            <label htmlFor="password">Password</label>
            {/*Controlled input*/} 
            <input type="password" name='password' value={password} onChange={(e)=>{setPassword(e.target.value)}} placeholder='Enter your Password' />
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}
