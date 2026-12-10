import React, { useEffect } from 'react'
import { useAuthContext } from './AuthProvider'
import { PermissionGuard } from './PermissionGuard'

const HomePageRBAC = () => {
    const {user, ret, setRet} = useAuthContext()

    useEffect(() => {
        setRet("testingvalue")
    }, [ret])

  return (
    <div>
        <p>{JSON.stringify(user)}</p>
        <p>value: {ret}</p>
        <input />
        {/* <PermissionGuard required={user?.permissions} requiredAll={false}> */}
        <button>review</button>
        {/* </PermissionGuard> */}
        <button>Order</button>
        <button>Edit</button>
    </div>
  )
}

export default HomePageRBAC