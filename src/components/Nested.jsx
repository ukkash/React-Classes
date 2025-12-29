import React from 'react'
import { Outlet } from 'react-router-dom'

const Nested = () => {
  return (
    <div>Nested components
        <Outlet/>
    </div>
  )
}

export default Nested