import React, { useEffect, useState } from 'react'

const UseaEffectLayout = () => {
    const [text, setText] = useState("Before Layout")

    useEffect(() => {
        setText("After Layout")
    }, [])
    return (<h1>{text}</h1>

    )
}

export default UseaEffectLayout