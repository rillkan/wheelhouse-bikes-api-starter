import { HashRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import Rent from './pages/Rent.jsx'
import Receipt from './pages/Receipt.jsx'

function App() {
  return (
    <HashRouter>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rent" element={<Rent />} />
          <Route path="/receipt" element={<Receipt />} />
        </Routes>
      </main>
    </HashRouter>
  )
}

export default App
