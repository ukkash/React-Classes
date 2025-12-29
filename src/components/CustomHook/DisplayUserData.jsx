import React from 'react'
import useUserData from './useUserData'

const DisplayUserData = () => {
    const users = useUserData()
    return (
        <div>
            <h1 className='headclass'>Users</h1>
            <div className='divclass'>
                {
                    users.map(user => (
                        <ul className='ulclass'>
                            <li className='liclass'><b>iD:</b>{user.id}</li>
                            <li className='liclass'><b>Name:</b>{user.name}</li>
                            <li className='liclass'><b>Email:</b>{user.email}</li>
                            <li className='liclass img'><img src={user.image} /></li>

                        </ul>
                    ))
                }

            </div>
        </div>
    )
}

export default DisplayUserData