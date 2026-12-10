import React, { useEffect, useMemo, useRef, useState } from 'react'

const FilterWithMemo = () => {
    const [posts,setPosts] = useState([])
    const [counter,setCounter] = useState(1000)

    const fetchPost =async () => {
        const data =  await fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res => res.json())
        setPosts(data)
    }

    useEffect(() => {
         fetchPost()
         console.log('simple run')
    }, [])

    const [searchText, setSearchText] = useState<string | undefined>('')   // '' to show all behaviour

    const filteredUser = useMemo(() => posts.filter(u =>{
        console.log('filter')
        return u.title.includes(searchText)
    }), [searchText, posts]) 


  return (
    <div>
        <input value={searchText} onChange={(e) => setSearchText(e.target.value)} />
        {/* <p>{count}</p> */}

         <button onClick={() => setCounter(prev => prev + 1)}>count</button>
         <p>counter: {counter}</p>
         {
            filteredUser.map(u => (
                <div>{u.title}</div>
            ))
        }
    </div>
  )
}

export default FilterWithMemo