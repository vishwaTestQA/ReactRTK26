import React, { useCallback, useMemo, useRef, useState } from 'react'


const PreviousComponent = () => {
    const [text, setText] = useState('')
    const previousRef = useRef('')
    const [displayText, setDisplayText] = useState('')

    const handleAdd = (e) => {
      previousRef.current = displayText
      setDisplayText(text)
    }

  return (
    <>
     <p>{displayText}</p>
     <p>previous: {previousRef.current}</p>
     <input  onChange={(e) => setText(e.target.value)}/>
     <button onClick={handleAdd}>add</button>    
     <button>prevValue</button>
    </>

  )
}

export default PreviousComponent