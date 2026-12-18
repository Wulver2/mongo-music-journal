import { useContext } from "react";
import { Link } from "react-router";
import { UserContext } from "../../context/userContext";
import { Logout } from "./logout";
import { Favorites } from "../pages/favorites";


export function Navbar() {
    const { user } = useContext(UserContext)

    return (
        <>
            <div className="fixed top-0 h-screen w-16 m-0 flex flex-col bg-gray-800 shadow-lg text-white">
                <Link to="/"> Home </Link>
                <Link to="/songs"> Songs </Link>
                <Link to="/artists" > Artists</Link>
                <Link to="/albums"> Albums </Link>
                {!user ?
                <>
                <Link to="/login" data-cy="nav-login"> Login </Link>
                <Link to="/register" data-cy="nav-register"> Register </Link>
                </> 
                : 
                <>
                <Link data-cy="favorites" to="/favorites">Favorites</Link> 
                <Link data-cy="settings" to="/settings"> Settings </Link>
                <Logout></Logout>
                </>
                }
                <button className="bg-slate-900 hover:bg-slate-600">dark mode</button>
            </div>
        </>
    )
}