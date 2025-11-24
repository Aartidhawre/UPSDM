import React from "react";
import {useState,  useEffect } from "react";


const  HeaderClock =() =>{
  
  const [time, setTime ]  =  useState('');

  useEffect(()=>{

    const timer = setInterval(()=>{

        let date = new Date();
        let currentTime =  date.toLocaleTimeString();
       
        setTime(currentTime)


    },1000)
   
    return () =>{
        clearInterval(timer)
    }

  }, [])

  return <span>{time}</span>


}


const HeaderDate =()=>{
  let date = new Date().toLocaleDateString("en-IN",{
    weekday : "long",
    day : "numeric",
    month : "long",
    year :'numeric'
  });

  return <p>{date}</p>
}

export { HeaderClock, HeaderDate};