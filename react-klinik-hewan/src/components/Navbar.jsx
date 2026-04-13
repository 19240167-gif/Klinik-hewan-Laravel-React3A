import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import api from '../services/api'

const NAV_ITEMS = [
  { to: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard', roles: ['admin'] },
  { to: '/pemilik-hewan', icon: 'bi-people', label: 'Pemilik Hewan', roles: ['admin', 'pegawai'] },
  { to: '/hewan', icon: 'bi-award', label: 'Hewan', roles: ['admin', 'pegawai'] },
  { to: '/pendaftaran', icon: 'bi-clipboard-plus', label: 'Pendaftaran', roles: ['admin', 'pegawai'] },
  { to: '/pemeriksaan', icon: 'bi-clipboard2-pulse', label: 'Pemeriksaan', roles: ['admin', 'dokter'] },
  { to: '/pembayaran', icon: 'bi-cash-stack', label: 'Pembayaran', roles: ['admin', 'pegawai'] },
  { to: '/obat', icon: 'bi-capsule', label: 'Obat', roles: ['admin', 'pegawai', 'dokter'] },
]

function Navbar() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const role = user.role || ''

  // State for dropdowns
  const [openDropdown, setOpenDropdown] = useState(null)
  const [collapsed, setCollapsed] = useState(true)
  const navRef = useRef(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function toggleDropdown(name) {
    setOpenDropdown(prev => prev === name ? null : name)
  }

  function closeMenus() {
    setCollapsed(true)
    setOpenDropdown(null)
  }

  async function handleLogout() {
    try {
      await api.post('/logout')
    } catch {
      // Ignore network/token errors and continue client-side logout.
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      closeMenus()
      navigate('/login', { replace: true })
    }
  }

  return (
    <nav className="navbar navbar-expand-lg app-navbar" ref={navRef}>
      <div className="container">
        <Link className="navbar-brand app-brand" to="/" onClick={closeMenus}>
          <span className="app-brand-mark">
            <i className="bi bi-heart-pulse"></i>
          </span>
          <span>
            Klinik Hewan
          </span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setCollapsed(!collapsed)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${collapsed ? '' : 'show'} app-nav-collapse`}>
          <ul className="navbar-nav ms-auto">

            {/* Manajemen dropdown - Admin only */}
            {role === 'admin' && (
              <li className={`nav-item dropdown ${openDropdown === 'manajemen' ? 'show' : ''} app-nav-dropdown`}>
                <button
                  className="nav-link dropdown-toggle"
                  type="button"
                  onClick={() => toggleDropdown('manajemen')}
                >
                  <i className="bi bi-gear"></i> Manajemen
                </button>
                <ul className={`dropdown-menu ${openDropdown === 'manajemen' ? 'show' : ''}`}>
                  <li>
                    <Link className="dropdown-item" to="/users" onClick={closeMenus}>
                      <i className="bi bi-people"></i> Users
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/pegawai" onClick={closeMenus}>
                      <i className="bi bi-person-badge"></i> Pegawai
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/dokter-hewan" onClick={closeMenus}>
                      <i className="bi bi-heart-pulse"></i> Dokter Hewan
                    </Link>
                  </li>
                </ul>
              </li>
            )}

            {NAV_ITEMS.filter(item => item.roles.includes(role)).map((item) => (
              <li className="nav-item" key={item.to}>
                <NavLink className="nav-link" to={item.to} onClick={closeMenus}>
                  <i className={`bi ${item.icon}`}></i> {item.label}
                </NavLink>
              </li>
            ))}

            {/* User dropdown */}
            <li className={`nav-item dropdown ${openDropdown === 'user' ? 'show' : ''} app-nav-dropdown`}>
              <button
                className="nav-link dropdown-toggle"
                type="button"
                onClick={() => toggleDropdown('user')}
              >
                <i className="bi bi-person-circle"></i> {user.name || 'User'}
              </button>
              <ul className={`dropdown-menu dropdown-menu-end ${openDropdown === 'user' ? 'show' : ''}`}>
                <li>
                  <span className="dropdown-item-text small">
                    <strong>Role:</strong> {role ? role.charAt(0).toUpperCase() + role.slice(1) : '-'}
                  </span>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button className="dropdown-item text-danger" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right"></i> Logout
                  </button>
                </li>
              </ul>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
