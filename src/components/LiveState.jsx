import React, { useState } from 'react'

const LiveState = () => {
    const [name, setName] = useState('')
    return (
        <div>
            Live State <br />
            <input type="text" value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <p>{name}</p>

        </div>
    )
}

export default LiveState