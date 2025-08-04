'use client'
import{userouter}from 'next/navigation'
import React from 'react'


const page = () => {
    const navigate = (path)=>{
        Router.push(path)
    }
  return (
    <div>
      <h1>This is a Teacher Login Page</h1>
      <br />
      <button onclick={()=>navigate("/login")}>Go to Login page</button>
      <br />
      <button onclick={()=>navigate("/login/teacherlogin")}>Go to Student Page</button>
    </div>
  )
}

export default page
