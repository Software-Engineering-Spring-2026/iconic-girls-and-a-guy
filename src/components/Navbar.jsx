import { Link } from 'react-router-dom'
import colors from '../colors'

function Navbar() {
  return (
    <nav style={{
      backgroundColor: colors.primary,
      padding: '0 40px',
      height: '65px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    }}>
      
      {/* Logo */}
      <Link to="/" style={{
        color: colors.accent,
        fontSize: '24px',
        fontWeight: 'bold',
        textDecoration: 'none',
        letterSpacing: '1px',
      }}>
        GUCHub
      </Link>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: '30px' }}>
        <Link to="/projects" style={{ color: colors.white, textDecoration: 'none', fontSize: '15px' }}>Projects</Link>
        <Link to="/portfolios" style={{ color: colors.white, textDecoration: 'none', fontSize: '15px' }}>Portfolios</Link>
        <Link to="/internships" style={{ color: colors.white, textDecoration: 'none', fontSize: '15px' }}>Internships</Link>
      </div>

      {/* Login Button */}
      <Link to="/login" style={{
        backgroundColor: colors.accent,
        color: colors.white,
        padding: '8px 20px',
        borderRadius: '6px',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: 'bold',
      }}>
        Login
      </Link>

    </nav>
  )
}

export default Navbar