import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await api.post('/login', form)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))

      // Redirect berdasarkan role
      const role = res.data.user?.role
      switch (role) {
        case 'admin': navigate('/dashboard'); break
        case 'pegawai': navigate('/pemilik-hewan'); break
        case 'dokter': navigate('/pemeriksaan'); break
        default: navigate('/')
      }
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.email?.[0] || 'Login gagal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page d-flex align-items-center">
      <div className="login-bg-shape shape-a"></div>
      <div className="login-bg-shape shape-b"></div>
      <div className="container">
        <div className="row justify-content-center align-items-center g-4 g-lg-5">
          <div className="col-lg-5 d-none d-lg-block">
            <div className="login-intro">
              <p className="login-intro-kicker mb-2">Sistem Klinik Hewan</p>
              <h1 className="mb-3">Kelola pendaftaran, pemeriksaan, dan pembayaran dalam satu panel.</h1>
              <p className="mb-4">
                Antarmuka ini dirancang untuk admin, pegawai, dan dokter agar alur operasional klinik tetap cepat dan rapi.
              </p>
              <ul className="login-feature-list">
                <li><i className="bi bi-check2-circle"></i> Kontrol akses berbasis role</li>
                <li><i className="bi bi-check2-circle"></i> Monitoring data pasien hewan real-time</li>
                <li><i className="bi bi-check2-circle"></i> Integrasi pembayaran dengan detail obat</li>
              </ul>
            </div>
          </div>

          <div className="col-lg-5 col-md-8">
            <div className="card login-card">
              <div className="card-body p-4 p-lg-5">
                <div className="text-center mb-4">
                  <div className="login-logo mb-3">
                    <i className="bi bi-heart-pulse"></i>
                  </div>
                  <h3 className="mt-2 mb-1">Klinik Hewan</h3>
                  <p className="text-muted mb-0">Masuk untuk melanjutkan ke dashboard</p>
                </div>

                {error && (
                  <div className="alert alert-danger alert-dismissible fade show">
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError('')}></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-envelope"></i></span>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="nama@email.com"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        required
                        autoFocus
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-lock"></i></span>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className="form-control"
                        placeholder="Password"
                        value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })}
                        required
                      />
                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={() => setShowPassword(prev => !prev)}
                        aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                      >
                        <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                      </button>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
                    {loading ? (
                      <><span className="spinner-border spinner-border-sm me-2"></span>Loading...</>
                    ) : (
                      <><i className="bi bi-box-arrow-in-right"></i> Login</>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
