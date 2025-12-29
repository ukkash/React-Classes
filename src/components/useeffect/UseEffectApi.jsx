import React, { useEffect, useState } from 'react'

const UseEffectApi = () => {

    const [state, setState] = useState([])
    console.log(state, "dataaa");


    useEffect(() => {
        const fetchUser = async () => {
            
            try {
                const response = await fetch("/data.json")
                console.log(response);
                const data = await response.json()
                console.log(data);
                setState(data)
                console.log(data);

            } catch (err) {
                console.log(err);

            }
        }

        fetchUser()

    }, [])
    return (
        <div>
       {state.map(user=>(
        <ul key={user.id}>
            <h2>Userss</h2>
            <p>{user.name}</p>
            <p>{user.email}</p>
            <img src={user.image} alt="" height={150} width={200} />
            
           
        </ul>
       
       
       ))}
        </div>
    )
}

export default UseEffectApi