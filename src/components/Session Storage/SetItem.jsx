import React from 'react'

const SessionSetItem = () => {
    const addItem = () => {
        sessionStorage.setItem('name', "sinan")
        sessionStorage.setItem('email', 'sinan@gmail.com')
        sessionStorage.setItem('age', 20)
        sessionStorage.setItem('phone',9778199304)
    }
    return (
        <div>
            SetItem
            <button onClick={addItem}> Add item</button>
        </div>
    )
}

export default SessionSetItem