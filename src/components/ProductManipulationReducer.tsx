import React, { useReducer, useRef } from 'react'

const initialState = {
    items: []
}

const reducer = (state, action) => {
    switch(action.type){
        case 'ADD_ITEM': 
          return {...state, items: [...state.items, action.payload]}
        
          case 'REMOVE_ITEM': 
            return {...state, items: state.items.filter(item => item.id !== action.payload)}

          case 'INCREMENT_QUANTITY': 
            return {...state, items: state.items.map(item => {
                if(item.id === action.payload){
                    return {...item, quantity: item.quantity + 1}
                }
                return item
            })}   
    }
}

const ProductManipulationReducer = () => {
  
    const [state, dispatch] = useReducer(reducer, initialState)

    const nameRef = useRef(null)
    const quantityRef = useRef(null)

    const handleAddItem = () => {
        const newItem = {
            id: Date.now(),
            name: nameRef?.current?.value,
            quantity: Number(quantityRef?.current?.value)
        }
        dispatch({type: 'ADD_ITEM', payload: newItem})
    }

  return (
    <div>
        <input type='text' ref={nameRef}/>
        <input type='number' ref={quantityRef}/>
        <button onClick={handleAddItem}>Add Item</button>
         {
            state.items.map(itm => (
                <>
                <div>{itm.name}</div>
                <div>{itm.quantity}</div>
                <button onClick={() => dispatch({type: 'REMOVE_ITEM', payload: itm.id})}>Remove</button>
                <button onClick={() => dispatch({type: 'INCREMENT_QUANTITY', payload: itm.id})}>Increase Quantity</button>
                </>
            ))
         }
    </div>
  )
}

export default ProductManipulationReducer