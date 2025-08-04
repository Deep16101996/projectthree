'use client'

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Home() {

  // function getData(name){
  //   alert(name)
  // }

  // function getData(){
  //   name="Tushar"
  // }

   const[name,setName]=useState("Deepak Chougule");

   function changeState()
   {
    setName("Tushar Kumbhar")
   }


  
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
     <h1>Hello NodeJs</h1>
     <h3>This is my First Lecture on NodeJs</h3>
     {/* <User name="Deepak"/>
     <User name="Anuja"/> */}
     {/* <h1>My Name is{name}</h1> */}

     {/* <button onClick={()=>getData("Deepak")}>Submit</button>
 */}

     {/* <button onClick={()=>getData()}>Submit</button> */}


     {/* <h1>My Name is{name}</h1>

     <button onClick={()=>changeState()}>printData</button> */}



     <Link href="/about">This is The About Page</Link>
     {/* <Link onClick="/login">Go to Login Page</Link> */}
     <Link href="/login">This is Login Page</Link>
     
 
 </main>
    </div>
  );
}


//  const User = (props)=>{
//   return(
//     <div>
//      <h1>Hello,Good Morning{props.name} Sir/Madam...</h1>

//     </div>
//   )
//  }
