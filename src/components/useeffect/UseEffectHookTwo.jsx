import React, { useEffect, useState } from 'react'

const UseEffectHookTwo = () => {
    const [name, setName] = useState("anu")
    useEffect(() => {
        console.log(name);

    }, [name])

    return (
        <div>
            {name}
            <button onClick={() => setName("ammu")}>Click Me</button>

        </div>
    )
}

export default UseEffectHookTwo