import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react'
import './assets/style.css';
import "./App.css";
import Navbar from './components/NavbarComponent';
import SongCard from './components/SongCard';
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/SideBar';
function App() {
  const fetchArtist = async (artist) => {

    try {
      const response = await fetch(`https://striveschool-api.herokuapp.com/api/deezer/search?q=${artist}`)
      if (!response.ok) {
        throw new Error('Artista non trovato')
      }
      const data = await response.json()

      setSongs(data.data)

    } catch (err) {
      console.error(err)
    }
  }

  return (
    <>
      <Navbar />
      <SongCard artist={"queen"} />
      <Sidebar fetch={fetchArtist} />
    </>

  )
}

export default App
