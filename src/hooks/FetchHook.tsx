import { useEffect, useState } from "react"

export const useFetch = (url) => {
   const [state, setState] = useState({data:null, isLoading:true, error:null})

    useEffect(() => {
      setState((prev) => ({...prev, isLoading:true, error:null}))
      fetch(url)
        .then(r => r.json())
        .then(data => { setState({ data, isLoading: false, error: null }) })
        .catch(err => { setState({ data: null, isLoading: false, error: err }) })
    }, [url])

    return state
}


const FetchHook = () => {
  const {isLoading, data, error} = useFetch('https://dummyjson.com/products')
  // const {isLoading, error, data} = state
  if(isLoading) return <div>Loading...</div>
  return (
    <div>
      {data && <div>{JSON.stringify(data)}</div>}
    </div>
  )
}

export default FetchHook
