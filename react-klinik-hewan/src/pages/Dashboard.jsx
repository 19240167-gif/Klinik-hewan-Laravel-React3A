import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Loading from '../components/Loading'
import api from '../services/api'

function Dashboard() {
  const [stats, setStats] = useState({ pemilik: 0, hewan: 0, obat: 0, users: 0, pegawai: 0, dokter: 0, pendaftaran: 0, pemeriksaan: 0, pembayaran: 0 })
  const [loading, setLoading] = useState(true)
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    async function fetchStats() {
      try {
        const [pemilikRes, hewanRes, obatRes, usersRes, pegawaiRes, dokterRes, pendaftaranRes, pemeriksaanRes, pembayaranRes] = await Promise.allSettled([
          api.get('/pemilik-hewan'),
          api.get('/hewan'),
          api.get('/obat'),
          api.get('/users'),
          api.get('/pegawai'),
          api.get('/dokter-hewan'),
          api.get('/pendaftaran'),
          api.get('/pemeriksaan'),
          api.get('/pembayaran'),
        ])
        setStats({
          pemilik: pemilikRes.status === 'fulfilled' ? (pemilikRes.value.data.data?.length ?? 0) : 0,
          hewan: hewanRes.status === 'fulfilled' ? (hewanRes.value.data.data?.length ?? 0) : 0,
          obat: obatRes.status === 'fulfilled' ? (obatRes.value.data.data?.length ?? 0) : 0,
          users: usersRes.status === 'fulfilled' ? (usersRes.value.data.data?.length ?? 0) : 0,
          pegawai: pegawaiRes.status === 'fulfilled' ? (pegawaiRes.value.data.data?.length ?? 0) : 0,
          dokter: dokterRes.status === 'fulfilled' ? (dokterRes.value.data.data?.length ?? 0) : 0,
          pendaftaran: pendaftaranRes.status === 'fulfilled' ? (pendaftaranRes.value.data.data?.length ?? 0) : 0,
          pemeriksaan: pemeriksaanRes.status === 'fulfilled' ? (pemeriksaanRes.value.data.data?.length ?? 0) : 0,
          pembayaran: pembayaranRes.status === 'fulfilled' ? (pembayaranRes.value.data.data?.length ?? 0) : 0,
        })
      } catch (err) {
        console.error('Error fetching stats:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return <Loading />

  const cards = [
    { label: 'Pemilik Hewan', value: stats.pemilik, icon: 'bi-people', accent: 'teal', link: '/pemilik-hewan' },
    { label: 'Hewan', value: stats.hewan, icon: 'bi-award', accent: 'lime', link: '/hewan' },
    { label: 'Pegawai', value: stats.pegawai, icon: 'bi-person-badge', accent: 'ocean', link: '/pegawai' },
    { label: 'Dokter Hewan', value: stats.dokter, icon: 'bi-heart-pulse', accent: 'coral', link: '/dokter-hewan' },
    { label: 'Pendaftaran', value: stats.pendaftaran, icon: 'bi-clipboard-plus', accent: 'amber', link: '/pendaftaran' },
    { label: 'Pemeriksaan', value: stats.pemeriksaan, icon: 'bi-clipboard2-pulse', accent: 'violet', link: '/pemeriksaan' },
    { label: 'Pembayaran', value: stats.pembayaran, icon: 'bi-cash-stack', accent: 'indigo', link: '/pembayaran' },
    { label: 'Obat', value: stats.obat, icon: 'bi-capsule', accent: 'mint', link: '/obat' },
    { label: 'Users', value: stats.users, icon: 'bi-person-lines-fill', accent: 'steel', link: '/users' },
  ]

  return (
    <div className="dashboard-page">
      <div className="dashboard-hero mb-4 mb-lg-5">
        <p className="dashboard-hero-kicker mb-1">Panel Operasional</p>
        <h2 className="mb-2"><i className="bi bi-speedometer2 me-2"></i>Dashboard Admin</h2>
        <p className="mb-0">
          Selamat datang, <strong>{user.name || 'Admin'}</strong>. Ringkasan data klinik ditampilkan real-time dari sistem backend.
        </p>
      </div>

      <div className="row g-3 g-lg-4">
        {cards.map((card) => (
          <div className="col-sm-6 col-xl-4" key={card.label}>
            <div className={`dashboard-card accent-${card.accent}`}>
              <div className="dashboard-card-head">
                <p className="dashboard-card-label mb-1">{card.label}</p>
                <h3 className="dashboard-card-value mb-0">{card.value}</h3>
              </div>

              <div className="dashboard-card-icon">
                <i className={`bi ${card.icon}`}></i>
              </div>

              <Link to={card.link} className="dashboard-card-link">
                Buka Data <i className="bi bi-arrow-up-right"></i>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="row mt-4 mt-lg-5 g-3 g-lg-4">
        <div className="col-lg-8">
          <div className="dashboard-panel">
            <h5 className="mb-3"><i className="bi bi-info-circle me-2"></i>Informasi Sistem</h5>
            <p className="text-muted mb-0">
              Gunakan menu navigasi untuk mengelola data pemilik, hewan, pendaftaran, pemeriksaan, hingga pembayaran.
              Semua modul telah dikunci sesuai role agar proses kerja admin, pegawai, dan dokter tetap aman.
            </p>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="dashboard-panel">
            <h5 className="mb-3"><i className="bi bi-lightning-charge me-2"></i>Quick Actions</h5>
            <div className="d-grid gap-2">
              <Link to="/pendaftaran" className="btn btn-outline-dark">
                <i className="bi bi-plus-circle me-1"></i> Tambah Pendaftaran
              </Link>
              <Link to="/pemilik-hewan" className="btn btn-outline-primary">
                <i className="bi bi-plus-circle me-1"></i> Tambah Pemilik
              </Link>
              <Link to="/hewan" className="btn btn-outline-success">
                <i className="bi bi-plus-circle me-1"></i> Tambah Hewan
              </Link>
              <Link to="/obat" className="btn btn-outline-warning">
                <i className="bi bi-plus-circle me-1"></i> Tambah Obat
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
