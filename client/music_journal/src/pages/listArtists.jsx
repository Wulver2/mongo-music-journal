import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { UserContext } from "../../context/userContext";

export function Artists() {
    const [artist, setArtist] = useState([])
    const {user} = useContext(UserContext)
    const navigate = useNavigate();

    const getArtists = async () => {
        try {
            const artistInfo = await axios.get(`${import.meta.env.VITE_API_URL}/artists`);

            setArtist(artistInfo.data);
        } catch (error) {
            console.error(error.message);
        }

    }
    useEffect(() => {
        getArtists();
    }, []);

    const goToArtistsProf = (e, id) => {
        e.preventDefault();
        navigate(`/artist/${id}`);
    }

    const favriteArtist = async(e, id) => {
        e.preventDefault()
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/favorites/artist1`, {artistId: id, id: user.id});
        } catch (error) {
            console.error(error.message);
        }
    }

    return (
        <>
            <h1 className="text-center">Artists</h1>
            <div className="flex justify-items-center gap-3 ml-24">
                {artist ?
                    artist.map((artist, index) => (
                        <div className="text-center flex flex-col">
                            {user ? <button className="hover:bg-gray-500" data-cy={`star${index}`}  onClick={(e) => {favriteArtist(e, artist._id)}}>
                                ★
                            </button> : null}
                            <h2 onClick={(e) => { goToArtistsProf(e, artist._id) }}>{artist.name}</h2>
                        </div>
                    ))
                    :
                    <p>No artists loaded</p>
                }
            </div>
        </>
    )
}