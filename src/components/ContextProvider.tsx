import React, { createContext, useContext, useState } from 'react'

const ContextTest = createContext(undefined)

const initialState = {
    count: 0
}

const ContextProvider = ({children}) => {

    const [state, setState] = useState(initialState)
    
  return (
    <ContextTest.Provider value={{state, setState}}>
      {children}
    </ContextTest.Provider>
  )
}

export const useContextTest = () => {
  const ctx = useContext(ContextTest)
  if(!ctx) throw new Error("error in context")
  return ctx
}

export default ContextProvider