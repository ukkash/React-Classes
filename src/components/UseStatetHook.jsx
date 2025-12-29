import React, { useState } from 'react'

const UseStatetHook = () => {
  const [count, setCount] = useState(0)

  const Add = () => {
    setCount(count + 1)
  }

  const sub = () => {
    setCount(count - 1)
  }

  const res = () => {
    setCount(0)
  }
  return (
    <div>Count : {count}  <br />
      <button onClick={Add}>Add</button>
      <button onClick={sub}>Sub</button>
      <button onClick={res}>Reset</button>
    </div>
  )
}

export default UseStatetHook