import { useAuthContext } from "./AuthProvider";
import { Navigate, Outlet, useLocation } from 'react-router-dom';

type Permission = 'order:view' | 'order:refund' | 'users:manage' | '*' | string;

interface PermissionGuardProps {
    required: Permission | Permission[],
    requiredAll: boolean,
    redirectTo: string
}

export const PermissionGuard = ({
    required,
    requiredAll = true,
    redirectTo = '/unAuthorized'
}: PermissionGuardProps) => {
    const {hasPermission, isAuthenticated, isLoading} = useAuthContext()  
    // const location = useLocation()

    // if(!isAuthenticated) return <Navigate to='/login' state={{from: location}} replace/>

    if(isLoading) return <div>Loading...</div>

    if(!hasPermission(required, requiredAll)) {
        return <Navigate to={redirectTo} replace />
    }

    return <Outlet/>
}