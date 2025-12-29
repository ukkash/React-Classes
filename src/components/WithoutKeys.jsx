import React from 'react'

const WithoutKeys = () => {
    const users = ["anu", "aju", "abhi"]

    return (
        <div>
            {users.map(user => (
                <li>{user}</li>
            ))}
        </div>
    )
}

export default WithoutKeys