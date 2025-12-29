import React, { useCallback, useState } from 'react'


const name = new Set()
function UseCallBack() {
    const [count, setCount] = useState(0)

    //without use call back



    // const increase = () => {
    //     setCount(count + 1)
    // }
    // const decrease = () => {
    //     setCount(count - 1)
    // }


    //with Call back

    const increase = useCallback(() => {
        setCount(count + 1)
    }, [count])

    const decrease = useCallback(() => {
        setCount(count - 1)
    }, [count])

    name.add(increase)
    name.add(decrease)
    console.log(name);


    return (
        <div>
            <button onClick={increase}>increase</button>
            <button onClick={decrease}>decrease</button>
            <p>count:{count}</p>
        </div>
    )
}

export default UseCallBack