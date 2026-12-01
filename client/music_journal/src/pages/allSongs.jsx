import axios from "axios"
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/userContext";
import { useNavigate } from "react-router";

export function Song() {
    const [songs, setSongs] = useState([])
    const { user } = useContext(UserContext);
    const navigate = useNavigate();

    const getSongs = async () => {
        try {
            const songsInfo = await axios.get(`${import.meta.env.VITE_API_URL}/songs`);
            setSongs(songsInfo.data);
        } catch (error) {
            console.error(error.message);
        }
    }

    const favoriteASong = async (e, songId) => {
        e.preventDefault()
        try {
            //limited to logged in users
            await axios.post(`${import.meta.env.VITE_API_URL}/favorites/song`, {songId: songId, id: user.id})
        } catch (error) {
            console.log(error.message)
        }
    }
    useEffect(() => {
        getSongs();
    }, []);

    const goToSongProf = (e,id) => {
        e.preventDefault();

        navigate(`/song/${id}`);
    }
    return (
        <>
            <h1 className="text-center">Songs</h1>
            <div className="flex justify-items-center gap-3 ml-24">
                {songs ?
                    songs.map((song, index) => (
                        <div className="text-center flex flex-col">
                            {user ? <button className="hover:bg-gray-500" data-cy={`star${index}`} onClick={(e) => favoriteASong(e, song._id)}>
                                ★
                            </button> : null}
                            <h2 onClick={(e)=>{goToSongProf(e, song._id)}}>{song.title}</h2>
                            <p className=""> by {song.artist.name}</p>
                            {song.album ? <p className=""> On {song.album.title}</p> : null}
                        </div>
                    ))
                    : <h2 className="text-center">A problem has occured songs didn't load</h2>
                }
            </div>
        </>
    )
}