import Link from 'next/link'
import React from 'react'

 const Studentlist =()=> {
    return(
        <div>
            <h1>This is Student List</h1>
            <ul>
                <li><Link href="/studentlist/Deepak">Deepak</Link></li>
                <li><Link href="/studentlist/Tushar">Tushar</Link></li>
                <li><Link href="/studentlist/Chetan">Chetan</Link></li>
                <li><Link href="/studentlist/Vaibhav">Vaibhav</Link></li>
            </ul>
        </div>
    )
 }

 export default Studentlist