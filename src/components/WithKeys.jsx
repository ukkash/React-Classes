import React from 'react'

const WithKeys = () => {
    const users = ["aromal", "sennan", "sarang"]
    return (
        <div>
            {users.map((user, index) => (
                <li key={index}>{user}</li>

            ))}
        </div>
    )
}

export default WithKeys