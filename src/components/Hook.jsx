import React from 'react'
import { useNavigate } from 'react-router-dom'

const Hook = () => {
    const navigate = useNavigate()
    const GoToHome =()=>{
        navigate('/Function')
    }
  return (
    <div>
        <button onClick={GoToHome}>Go to page</button>
    </div>
  )
}

export default Hook


