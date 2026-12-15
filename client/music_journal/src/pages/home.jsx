import { useContext } from "react"
import { UserContext } from "../../context/userContext"

export function Home() {
    const {user} = useContext(UserContext);
    return(
        <div>
            {user ? <h1>Welcome back, {user.username}</h1> : <h1>Welcome</h1>}
        </div>
    )
}