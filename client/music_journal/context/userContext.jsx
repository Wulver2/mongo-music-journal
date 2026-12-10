import axios from "axios";
import { createContext, useState, useEffect } from "react";

export const UserContext = createContext({})

export function UserContextProvider({ children }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        if (!user) {
            //create route in backend to get user data
            
            axios.get(`${import.meta.env.VITE_API_URL}/auth/me`).then(({ data }) => {
                if (data != { message: "Not a valid token" }) {
                    setUser(data);
                }
            }); 
        }
    }, [])
    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    )
}