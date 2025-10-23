import { useState } from 'react'
import photos from './photos.js';
import Carousel from './components/Carousel.jsx';
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  // In real life, this data would probably come from an AJAX call.
  // For our purposes, we're just importing from another file.
  const carouselPhotos = photos;
  const carouselTitle = "Shells from far-away beaches";
  return (
    <div className="App">
      <Carousel photos={carouselPhotos} title={carouselTitle} />
    </div>
  )
}

export default App
