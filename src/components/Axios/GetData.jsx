import axios from 'axios'
import React, { useEffect, useState } from 'react'

const GetData = () => {
    const [state, setState] = useState([])
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axios.get("https://jsonplaceholder.typicode.com/users")
                console.log("ok", response.data);
                setState(response.data)


            } catch (err) {
                console.log(err);

            }
        }
        fetchUser()
    }, [])
    return (
        <div>
            {state.map(user => (
                <div key={user.id}>
                    <li>{user.name}</li>
                </div>
            ))}
        </div>
    )
}

export default GetData