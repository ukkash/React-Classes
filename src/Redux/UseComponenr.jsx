import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addUser } from './UserSlice'

const UseComponenr = () => {
    const dispatch = useDispatch()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')


    const handlesubmit = (e) => {
        e.preventDefault()

        if (name && email) {
            const newUser = { name, email }
            dispatch(addUser(newUser))
            alert("success")
            setName('')
            setEmail('')
        }

    }

    return (
        <div style={{textAlign:"center",color:"red", fontFamily:"cursive",marginTop:"50px"}}>
            <h3>Add New User</h3>
            <form onSubmit={handlesubmit}>
                <input type="text"
                    placeholder='Name'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input type="email"
                    placeholder='Email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    
                />
                <button type='submit'>Add User</button>
            </form>
        </div>
    )
}

export default UseComponenr