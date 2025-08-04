'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const RootLayout = ({children}) => {
  const pathname = usePathname()
  return (
    <div>
      {
        pathname!=='/login/teacherlogin'?
      <ul>
        <li><Link href='/login'>Main</Link></li>
        <li><Link href='/login/studentlogin'>Go to Student Login</Link></li>
        <li><Link href='/login/teacherlogin'>Go to Teacher Login</Link></li>
      </ul>
      :null
      }
      
      
      
      {children}
    </div>
  )
}

export default RootLayout



