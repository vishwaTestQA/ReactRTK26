import { useEffect, useState } from "react"

export const useLocalStorage = (key: string, initial: any) => {
    const [value, setValue] = useState(initial)
    
    try{
        const stored = localStorage.getItem(key)
        stored !== null ? JSON.parse(stored) : initial
    }catch {
        return initial;  
    }
    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value))
    }, [key, value])

    return [value, setValue]
}

const LocalStorageHook = () => {
   const [{user, userAge}, setValue] = useLocalStorage('userCred', {})
    
   const [username, setUserName] = useState('')
   const [age, setAge] = useState('')

   useEffect(() => {
      setValue((prev) => {
         return {...prev, user:username, userAge:age}
      })
   }, [username, age])


  return (
    <div>
        <form>
            <label htmlFor="username">username</label>
            <input id="username" value={user} name="username" onChange={e => setUserName(e.target.value)}/>

             <label htmlFor="age">Age</label>
            <input type='age' id="age" name="age" value={userAge} onChange={e => setAge(e.target.value)}/>
        </form>
    </div>
  )
}

export default LocalStorageHook