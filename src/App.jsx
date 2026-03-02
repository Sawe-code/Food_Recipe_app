import Home from './pages/Home'
import Favorites from './pages/favorites'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Details from './pages/Details'

function App() {

  return (
    <main className='min-h-screen p-6 bg-white text-gray-600 text-lg'>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/recipe-item/:id" element={<Details />} />
      </Routes>
    </main>
  )
}

export default App
