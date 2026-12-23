import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MarketTicker from './Component/MarketTicker'
import Navbar from './Component/Navbar'
import Hero from './Component/Hero'
import Courses from './Pages/Courses'
import Research from './Pages/Research'

function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      {/* Home page ke baaki sections */}
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <MarketTicker />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/research" element={<Research/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App