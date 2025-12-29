import React, { useMemo, useState } from 'react'

const UseMemoHook = () => {
  const [counterone, setCounterOne] = useState(0)
  const [countertwo, setCountertwo] = useState(0)

  const incremCounterOne = () => {
    setCounterOne(counterone + 1)
  }
  const incremCounterTwo = () => {
    setCountertwo(countertwo + 1)
  }


  // without useMemo

  // const EvenorOdd = () => {
  //   let i = 0
  //   while (i < 20000000) i++
  //   return counterone % 2 === 0
  // }


  // with useMemo

  const EvenorOdd = useMemo(() => {
    let i = 0
    while (i < 30000000) i++
    return counterone % 2 === 0
    //  return countertwo % 2 === 0



  }, [counterone])


  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>
      <button onClick={incremCounterOne}>counterone:{counterone}</button>
      <span>{EvenorOdd ? "even" : "odd"}</span>
      <button onClick={incremCounterTwo}>countertwo:{countertwo}</button>

    </div>
  )
}

export default UseMemoHook