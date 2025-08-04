'use client'
import { useRouter } from 'next/router'
import React from 'react'

const page = () => {
    const Router = useRouter()
    const navigate =(path)=>{
        Router.push(path)
    }
  return (
    <div>
       <h1>This is a Student Login Page</h1>
       <br />
       <button onClick={()=>navigate("/login")}>Go To Login Page</button>
       <button onClick={()=>navigate("/login/student login")}>Go To Student Login</button>
    </div>
  )
}

export default page
