import axios from 'axios'
import React, { useState } from 'react'

const PostData = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')


    const handlesubmit = async (e) => {
        e.preventDefault()

        const userDtata = {
            name: name,
            email: email
        }
        try {
            const response = await axios.post("https://jsonplaceholder.typicode.com/users", userDtata)
            console.log(response.data);
            setMessage("user submitted succesfully")


        } catch(err) {
            console.log(err);
            setMessage("error submitting users")

        }

    }

    return (


        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Post Data</h1> <br /><br />
            <form onSubmit={handlesubmit}>
                <input type="text" placeholder='enter your name' onChange={(e) => setName(e.target.value)}
                    value={name} /> <br /><br />
                <input type="email" placeholder='enter your email' onChange={(e) => setEmail(e.target.value)}
                    value={email} /><br /><br />
                <button type='submit'> Submit</button>
                <p>{message}</p>
            </form>
        </div>
    )
}

export default PostData