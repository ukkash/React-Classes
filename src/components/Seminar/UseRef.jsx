import React, { useRef, useState } from 'react'

const UseRef = () => {

    const [count, setCount] = useState(0)
    const prevCountRef = useRef(0)

    const Increase = () => {
        prevCountRef.current = count
        setCount(count + 1)
    }
    return (
        <div>
            <h2>Current:{count}</h2>
            <h3>Previous:{prevCountRef.current}</h3>

            <button onClick={Increase}>Increase</button>
        </div>
    )
}

export default UseRef