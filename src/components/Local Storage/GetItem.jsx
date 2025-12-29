import React, { useState } from 'react'
import GetData from '../Axios/GetData';

const GetItem = () => {

    const [user, setUser] = useState('')

    useState(() => {
        const GetData = localStorage.getItem('name')
        console.log(GetData);
        setUser(GetData)

    }, [])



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

export default GetItem