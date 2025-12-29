import React from 'react'

const RemoveData = () => {
    const remove = () => {
        localStorage.removeItem('name')
        localStorage.removeItem('per')
    }
    const clear = () => {
        localStorage.clear()

    }
    return (
        <div>RemoveData
            <button onClick={remove}>Remove</button>
            <button onClick={clear}>Clear</button>

        </div>
    )
}

export default RemoveData