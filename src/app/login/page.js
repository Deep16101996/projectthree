'use client'
import Link from "next/link";

import{useRouter} from "next/navigation"
import React from "react";
export default function Login(){
    const router =useRouter();
   
    return(
        <div>
            <h1>Login</h1>
            <p>Welcome to Login Page</p>

            <button onClick={()=>router.push("/")}>Go to Home Page</button>
            <br></br><br></br>
            <Link href="/login/studentlogin">Go to Student Login</Link>
            <br></br><br></br>
            <button onClick={()=>router.push("/login/teacherlogin")}>Go to Teacher Login</button>
        </div>
    )
}

