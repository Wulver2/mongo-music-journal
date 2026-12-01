import { useState, useEffect, useContext } from "react"
import axios from "axios"
import { useNavigate } from "react-router"
import { UserContext } from "../../context/userContext"

export function Albums() {
    const [albums, setAlbums] = useState([])
    const { user } = useContext(UserContext);
    const navigate = useNavigate();

    const getAlbums = async () => {
        try {
            const albumsInfo = await axios.get(`${import.meta.env.VITE_API_URL}/albums`);
            setAlbums(albumsInfo.data);
        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(() => {
        getAlbums();
    }, []);

    const goToAlbum = (e, id) => {
        e.preventDefault();
        navigate(`/album/${id}`);
    }

    const favoriteAlbum = async(e, id) => {
        e.preventDefault()
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/favorites/album`, {albumId: id, id: user.id})
        } catch (error) {
            console.error(error.message)
        }
    }

    return (
        <>
            <h1 className="text-center">Albums</h1>
            <div className="flex justify-items-center gap-3 ml-24">
                {albums ?
                    albums.map((album, index) => (
                        <div className="text-center flex flex-col">
                            {user ? <button className="hover:bg-gray-500" data-cy={`star${index}`} onClick={(e) => {favoriteAlbum(e, album._id)}}>
                                ★
                            </button> : null}
                            <h2 onClick={(e) => { goToAlbum(e, album._id) }}>{album.title} by {album.artist.name}</h2>
                        </div>
                    ))
                    :
                    <p> no Albums loaded</p>}
            </div>
        </>
    )
}