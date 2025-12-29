import React, { useEffect, useState } from 'react'

const CounterUseEffect = () => {
    const [count, setCount] = useState(0)

    const Add = () => {
        setCount(count + 1)
    }

    const Sub = () => {
        setCount(count - 1)
    }
    const res = () => {
        setCount(0)
    }
    useEffect(() => {
        console.log(count);

    },[count])
    return (
        <div>
            {count}
            <button onClick={Add}>Add</button>
            <button onClick={Sub}>Sub</button>
            <button onClick={res}>Res</button>
        </div>
    )
}

export default CounterUseEffect