import axios from 'axios'
import React, { useState } from 'react'

const UpdateData = () => {
    const [userId, setUserId] = useState('')
    const [newName, setNewName] = useState('')
    const [newEmail, setNewEmail] = useState('')
    const [message, setMessage] = useState('')


    const handleupdate = async (e) => {
        e.preventDefault()

        const updateData = {
            name: newName,
            email: newEmail
        }
        try {
            const response = await axios.put(`https://jsonplaceholder.typicode.com/users/${userId}`,updateData)
            console.log(response.data);
            setMessage("user updated successfully")



        } catch (err) {
            console.log(err);
            setMessage("error updating message")

        }
    }

    return (
        <div>
            <div style={{ textAlign: "center", marginTop: "50px",background:"teal",color:"gold", width:"50%",height:"100vh" }}>
                <h1>Update Data</h1> <br /><br />
                <form onSubmit={handleupdate}>
                    <input type="text" placeholder='enter your id' onChange={(e) => setUserId(e.target.value)}
                        value={userId} /> <br /><br />
                    <input type="text" placeholder='enter your name' onChange={(e) => setNewName(e.target.value)}
                        value={newName} /> <br /><br />
                    <input type="email" placeholder='enter your email' onChange={(e) => setNewEmail(e.target.value)}
                        value={newEmail} /><br /><br />
                    <button type='submit'> Submit</button>
                    <p>{message}</p>
                </form>
            </div>
        </div>
    )
}

export default UpdateData