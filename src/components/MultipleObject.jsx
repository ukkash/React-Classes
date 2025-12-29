import React from 'react'

const MultipleObject = () => {
    const data = [{ id: 1, name: "aju" },
    { id: 2, name: "senan" },
    { id: 3, name: "Hafeexd" }

    ]
    return (
        <div>
            {data.map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </div>
    )
}

export default MultipleObject