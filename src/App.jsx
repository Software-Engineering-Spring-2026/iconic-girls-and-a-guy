import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import colors from './colors'

function App() {
  return (
    <BrowserRouter>
      <div style={{ backgroundColor: colors.background, minHeight: '100vh' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<h1 style={{ padding: '40px', color: colors.text }}>Welcome to GUCHub</h1>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App