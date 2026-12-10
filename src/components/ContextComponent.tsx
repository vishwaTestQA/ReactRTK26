import React from 'react'
import { useContextTest } from './ContextProvider'

const ContextComponent = () => {
    const {state, setState} = useContextTest()
  return (

    <div>
        <p>count: {state.count}</p>
        <button onClick = {() => setState({count: state.count + 1})}>Increment</button>
        <button onClick = {() => setState({count: state.count - 1})}>Decrement</button>
    </div>
  )
}

export default ContextComponent