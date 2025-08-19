import React, { useEffect, useState } from 'react'
import'./Api.css'

export default function Apimethod() {
    const [Users,setUsers]=useState([]);
    const[Loading,setLoading]=useState(true);


    async function fetchUsers() {

        try{
            const response= await fetch('https://687de135c07d1a878c304fa7.mockapi.io/users');
            //console.log(response);

           /** to users data show in console  */
            const result=await response.json();
            //console.log(result);

            /* users data show in UI page(screen) */
            setUsers(result);
            setLoading(false)

        }catch(error){
            setLoading(false)
        }
        
    }

/*  only for first time API loading process*/
    useEffect(()=>{
        setTimeout(()=>{
            fetchUsers();
        },2000)
    },[]);





    if(Loading){
        return(<p>Loading......</p>)
    }
    if(!Loading){

    
    return(
        <div className='Users'>
        <h1>List of Users</h1>
        <ul>
        {Users.map((user)=>{
            const{id,name,gender,phonenumber,city,country,image,photo}=Users;
            return( <li className='user-card' key={id}>
                <p className='user-name'>{user.name}</p>
                <p>gender: {user.gender}</p>
                <p>PhoneNumber: {user.phonenumber}</p>
                <p>City:{user.city}</p>
                <p>Country: {user.country}</p>
                <div className='user-images'>
                    <img src={user.image} alt="{name}" />
                    <img src={user.photo} alt="{name}" />

                </div>
                
            </li> )
        })}
        </ul>
        </div>
    )
}
}