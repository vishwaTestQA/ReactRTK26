import React, { useReducer } from 'react'
import { useDispatch } from 'react-redux'

const reducer = (state, action) => {
    switch(action.type){
        case 'INCREMENT': 
         return { ...state, count: state.count + 1 }
        case 'DECREMENT':
         return { ...state, count: state.count - 1 }
    }
}

const initialState = {
    count: 0
}

const ReducerTest = () => {
    const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <div>
       <button onClick={() => dispatch({type: 'INCREMENT'})}>Increment</button>
       <button onClick={() => dispatch({type: 'DECREMENT'})}>Decrement</button>
       <p>{state.count}</p>
    </div>
  )
}

export default ReducerTest