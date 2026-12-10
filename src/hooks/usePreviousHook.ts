import { useCallback, useRef, useState } from "react"

export const previous = () => {
   const previousRef = useRef('')
   const valueRef = useRef<HTMLInputElement | null>(null)
   const [currentValue, setCurrentValue] = useState('')

const addCurrentValue = () => {
  console.log(valueRef)
  previousRef.current = currentValue  
  setCurrentValue(valueRef?.current.value)
}

   return {previousRef, valueRef, currentValue, addCurrentValue}
}