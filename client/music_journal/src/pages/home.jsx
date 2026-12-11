import { useContext } from "react"
import { UserContext } from "../../context/userContext"

export function Home() {
    const {user} = useContext(UserContext);
    return(
        <h1>Welcome back, {user.username}</h1>
    )
}