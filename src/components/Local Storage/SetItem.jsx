import React from 'react'

const SetItem = () => {
    const addItem = () => {
        localStorage.setItem("name", "anu")
        localStorage.setItem("per", "uniikuttan")
        localStorage.setItem("naam", "kanji")
    }
    return (
        <div>SetItem
            <button onClick={addItem}>Add</button>
        </div>
    )
}

export default SetItem