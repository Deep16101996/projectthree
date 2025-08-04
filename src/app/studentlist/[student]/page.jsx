'use client'
import React from 'react'

const StudentData = ({params}) => {
    console.log(params)
  return (
    <div>
      <h1>Student This is Deepak Data</h1>
      <h2>{params.student}</h2>
    </div>
  )
}

export default StudentData
