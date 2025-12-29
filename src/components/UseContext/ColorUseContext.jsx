import React, { useContext } from 'react'
import userContext from './UserContext'

const ColorUseContext = () => {
    const{color,setColor}=useContext(userContext)
    const changeClr = () => {
        setColor(
            color === "green" ? "gray"
                : color === "gray" ? "red"
                    : color === "red" ? "blue"
                        : "green"
        )
    }

  return (
    <div style={{background: color, padding: '1rem'}}>
      <h2>Context Color: {color}</h2>
      <button onClick={changeClr}>Change Context Color</button>
    </div>
  )
}

export default ColorUseContext