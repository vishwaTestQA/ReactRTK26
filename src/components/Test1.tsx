import React, { useEffect, useState } from 'react'

const Test1 = () => {
  const [count, setCount] = useState(0)
  const [countWithPrev, setCountWithPrev] = useState(0)

  const handleCount =() => {
    setCount(count + 1)
    setCount(count + 1)             //stale
    setCount(count + 1)
  }

    const handleCountWithCallback =() => {
    setCountWithPrev(prev => prev + 1)
    setCountWithPrev(prev => prev + 1)        // dynamic
    setCountWithPrev(prev => prev + 1)
  }


  //useeffect wuth cleanup
  useEffect(() => {

    return () => console.log('cleaunup')    //cleanup runs whenever the dependency changes as well as the unmount
  }, [countWithPrev])

    useEffect(() => {

    return () => console.log('cleaunup')    //here cleanup runs only when component unmounts
  }, [])

  return (
    <div>
        <button onClick={handleCount}>count</button>
          <p>{count}</p>
        <button onClick={handleCountWithCallback}>countWithPrev</button>
        <p>{countWithPrev}</p>
    </div>
  )
}

export default Test1