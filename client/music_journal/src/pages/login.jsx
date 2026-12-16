import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import { UserContext } from "../../context/userContext";

export function Login() {
    const navigate = useNavigate();
    const { setUser } = useContext(UserContext);
    const [form, setForm] = useState({
        email: "",
        password: ""
    });
    const [isLoginError, setisLoginError] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const userInfo = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, form);
            setUser(userInfo.data)
            navigate("/");
        } catch (error) {
            setisLoginError(true);
            console.error(error.message);
        }
    }

    return (
        <>
            <h1>login</h1>
            <form onSubmit={handleSubmit} className="
            fixed flex flex-col left-2/5 outline-solid outline-gray-900 rounded-sm shadow-2xl
            bg-gray-900 text-white p-8 gap-2
            ">
                <label htmlFor="email"> Email: </label>
                <input type="email" data-cy="email" placeholder="email"
                    className="outline-solid rounded-sm outline-gray-5"
                    onChange={
                        (e) => {
                            setForm({ ...form, email: e.target.value })
                        }} />
                <label htmlFor="password"> Password: </label>
                <input type="password" placeholder="password" data-cy="password"
                    className="outline-solid rounded-sm outline-gray-50"
                    onChange={
                        (e) => {
                            setForm({ ...form, password: e.target.value })
                        }} />
                {isLoginError && <p data-cy='error' className="text-red-600">Incorrect email or password</p>}
                <button type="submit" data-cy="submit"
                className="pl-28  pr-28 bg-green-600 self-center rounded-sm hover:bg-green-700">
                    Log in
                </button>
                <p>Don't have an account? <Link to="/register" className="underline text-blue-400">sign up now</Link></p>
            </form>
        </>
    )
}