import React, { useState } from 'react'
import './Background.css'

const BackgroundColor = () => {
    const [color, setColor] = useState('green')
    console.log(color);
    const changeClr = () => {
        setColor(
            color === "green" ? "gray"
                : color === "gray" ? "red"
                    : color === "red" ? "blue"
                        : "green"

        )
    }

    return (
        <div className='main' style={{background:color}}>
            <h2 >Background Color:{color}</h2>
            <button onClick={changeClr}>ChangeColor</button>

        </div>
    )
}


export default BackgroundColor