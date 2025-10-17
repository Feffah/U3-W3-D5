import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function SongCard({ artist }) {
    const [songs, setSongs] = useState([])
    const [isLoading, setLoading] = useState(false)
    const fetchArtist = async () => {
        setLoading(true)
        try {
            const response = await fetch(`https://striveschool-api.herokuapp.com/api/deezer/search?q=${artist}`)
            if (!response.ok) {
                throw new Error('Artista non trovato')
            }
            const data = await response.json()

            setSongs(data.data)
            setLoading(false)
        } catch (err) {
            console.error(err)
        }
    }
    useEffect(() => {
        fetchArtist()
    }, [])
    return (
        <>
            {
                songs.map((song, index) => (
                    <Card key={index}>
                        <Card.Img variant="top" src={song.artist.picture_medium} className='cover' />
                        <Card.Body>
                            <Card.Title>{song.title}</Card.Title>
                            <Card.Text>{song.artist.name}</Card.Text>
                        </Card.Body>
                    </Card>
                ))}
        </>
    );
}

export default SongCard;