import React, { useContext } from 'react'
import userContext from './UserContext'

const UserContextComp = () => {
    const username = useContext(userContext)
    return (
        <div>Name is :
            {username}
        </div>
    )
}

export default UserContextComp