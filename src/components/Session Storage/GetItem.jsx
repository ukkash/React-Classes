import React, { useState } from 'react'
import GetData from '../Axios/GetData';

const SessionGetItem = () => {

    const [user, setUser] = useState('')

    useState(() => {
        const GetData = sessionStorage.getItem('name')
        console.log(GetData);
        setUser(GetData)


    }
        , [])



    return (
        <div>
            {user ? (
                <p>User Name:{user}
                </p>
            ) : (
                <p>User name not found</p>
            )}
        </div>
    )
}

export default SessionGetItem