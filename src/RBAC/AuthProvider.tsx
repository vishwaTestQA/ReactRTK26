import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import testFile from './Test.json'
type Permission = 'order:view' | 'order:refund' | 'users:manage' | '*' | string;

interface User {
    id: number,
    name: string,
    roles: string[],
    permissions: Permission[];
}

interface AuthState {
    user: User | null,
    isAuthenticated: boolean,
    hasPermission: (permissions: Permission | Permission[] , requiredAll: boolean) => boolean
    isLoading: boolean,
          ret: string
        setRet: (v: string) => void
}

// const initialState: AuthState = {
//   user: null,
//   roles: [],
//   isAuthenticated: false
// }
const AuthContext = createContext<AuthState | undefined>(undefined)

export const AuthProvider = ({children}: {children:React.ReactNode}) => {
   const [user, setUser] = useState<AuthState | {}>()
   const [isLoading, setIsLoading] = useState<boolean>(true)

   const [ret, setRet] = useState<string>('')

   useEffect(() => {
      setUser({
        id: testFile.user.id,
        name: testFile.user.name,
        roles: testFile.user.roles,
        permission: testFile.user.permissions
      })
      setIsLoading(false)
   }, [])

   const permissionSet = useMemo(() => {
      return new Set(user?.permissions)
   }, [user?.permissions])

   const hasPermission = useCallback((required: Permission | Permission[], requiredAll = true): boolean => {
        if(!user) return false
        if(permissionSet.has('*')) return true

        //this checks 'order:view' or 'order:*'
        const checkSingle = (perm: Permission) => {
            if(permissionSet.has(perm)) return true;   // eg: it checks 'order:view'
            const [domain] = perm?.includes(':') ? perm.split(':')[0] : '';   
            return permissionSet.has(`${domain}:*`); //domain wild card support
        }

        //if requiredAll then the user must pass all the listed permission
        // if not then the user should atleast have one permission
         const perm = Array.isArray(required) ? required : [required]
         return requiredAll ? perm?.every(checkSingle) : perm?.some(checkSingle)
   }, [user, permissionSet])

   const value = useMemo(() => ({
        user,
        isAuthenticated: Boolean(user),
        hasPermission,
        isLoading,

        //test
        ret,
        setRet
   }), [user])

   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuthContext = () => {
    const context = useContext(AuthContext)
    if(!context) throw new Error("Context error")
    return context    
}



