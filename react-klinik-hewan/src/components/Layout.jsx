import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

function Layout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <div className="container py-4 py-lg-5">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Layout
