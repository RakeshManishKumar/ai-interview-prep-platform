import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";

const Protected = ({children}) =>
{
    const {loading,user} = useAuth();
    
    console.log("Protected - loading:", loading, "user:", user);
    
    if(loading)
    {
        return <div>Loading...</div>
    }
    
    if(!user)
    {
        console.log("No user found, redirecting to login");
        return <Navigate to="/login" />
    }
    
    console.log("User authenticated, rendering children");
    return children
}

export default Protected;