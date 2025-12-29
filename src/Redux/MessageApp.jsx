import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { resetMessage, updateMessage } from './MessageSlice'

const MessageApp = () => {
    const message = useSelector((state) => state.message.text)
    const dispatch = useDispatch()
    const [input, setInput] = useState('')
    return (
        <div style={{textAlign:"center", marginTop:"50px"}}>
            <h2 style={{color:"blue"}}>Message Example</h2> <br />
            <p style={{color:"red",fontFamily:"cursive"}}><strong>Current Message:</strong>{message}</p> <br />

            <input style={{marginRight:"10px"}}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Type new message'

            /> 

            <button style={{cursor:"pointer",marginRight:"10px"}} onClick={() => dispatch(updateMessage(input))}>Update Message </button>
            <button style={{cursor:"pointer"}} onClick={() => dispatch(resetMessage())}>Reset Message</button>
        </div>
    )
}

export default MessageApp