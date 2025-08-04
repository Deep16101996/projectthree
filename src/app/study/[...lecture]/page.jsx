import React from 'react'

const LectureData = ({params}) => {
    console.log(params)
  return (
    <div>
      <h1>Now you can Access the Video Data</h1>
      <h2>Class ={params.lecture[0]}</h2>
      <h2>Lecture ={ params.lecture[1]}</h2>
    </div>
  )
}

export default LectureData
