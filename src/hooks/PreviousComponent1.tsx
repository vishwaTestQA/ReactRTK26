import React from 'react'
import { previous } from './usePreviousHook'

const PreviousComponent1 = () => {
    const {previousRef, valueRef, currentValue, addCurrentValue} = previous()
    
  return (
    <div>
        <div>prvcomp1</div>
        <input type='text' ref={valueRef}/>
        <button onClick={addCurrentValue}>add</button>
        <p>current: {currentValue}</p>
        <p>previous: {previousRef.current}</p>
    </div>
  )
}

export default PreviousComponent1