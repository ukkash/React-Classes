import axios from 'axios'
import React, { useState } from 'react'

const DeleteData = () => {
    const [userId, setUserid] = useState('')
    const [message, setMessage] = useState('')

    const handleDelete = async (e) => {
        e.preventDefault()

        // const DeleteData = {
        //     id: userId,
        //     message: message
        // }
        try {
            const response = await axios.delete(`https://jsonplaceholder.typicode.com/users/${userId}`)
            console.log(response.data);
            setMessage("user updated successfully")



        } catch (err) {
            console.log(err);
            setMessage("error updating message")

        }
    }

    return (
        <div style={{ textAlign: "center", marginTop: "50px", }}>
            <h2>Delete Data</h2> <br /><br />
            <form onSubmit={handleDelete} >

                <input type="text" placeholder='enter your id' onChange={(e) => setUserid(e.target.value)}
                    value={userId} /><br /><br />
                <button type='submit' id='btn' >Delete</button>
            </form>
        </div>
    )
}

export default DeleteData