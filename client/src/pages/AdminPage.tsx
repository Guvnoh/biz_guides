import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'
import { BusinessGuide } from '../data/guides'
import { useAuth } from '../components/AuthContext'
import { ConfirmDialog } from '../components/ConfirmDialog'

export function AdminPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [guides, setGuides] = useState<BusinessGuide[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

  const loadGuides = async () => {
    setLoading(true)
    try {
      setGuides(await api.getGuides())
    } catch {
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadGuides() }, [])

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await api.deleteGuide(deleteTarget)
      setDeleteTarget(null)
      await loadGuides()
    } catch { }
  }

  if (user?.role !== 'admin') {
    return (
      <div className="page-container">
        <div className="access-denied">
          <h1>Access Denied</h1>
          <p>You need admin access to view this page.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="admin-page">
        <div className="admin-header">
          <h1>Manage Guides</h1>
          <button className="btn-add" onClick={() => navigate('/admin/guide/new')}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
            </svg>
            New Guide
          </button>
        </div>

        {loading ? (
          <div className="admin-loading">Loading guides...</div>
        ) : guides.length === 0 ? (
          <div className="admin-empty">
            <span className="admin-empty-icon">📂</span>
            <h3>No guides yet</h3>
            <p>Create your first business guide to get started.</p>
            <button className="btn-add" onClick={() => navigate('/admin/guide/new')}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
              </svg>
              Create Guide
            </button>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Capital</th>
                  <th>Price</th>
                  <th>Content</th>
                  <th style={{ width: 80 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {guides.map((g) => (
                  <tr key={g.id}>
                    <td>
                      <img
                        src={g.imageUrl}
                        alt={g.name}
                        className="admin-thumb"
                      />
                    </td>
                    <td className="admin-name">{g.name}</td>
                    <td>{g.minCapital}</td>
                    <td>₦{(g.price / 100).toLocaleString()}</td>
                    <td>
                      {g.freeContent?.length ? `${g.freeContent.length} free` : '—'}
                      {g.fullContent?.length ? ` + ${g.fullContent.length} paid` : ''}
                    </td>
                    <td>
                      <div className="actions">
                        <button className="btn-icon edit" onClick={() => navigate(`/admin/guide/${g.id}`)} title="Edit">
                          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                          </svg>
                        </button>
                        <button className="btn-icon delete" onClick={() => setDeleteTarget(g.id)} title="Delete">
                          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {deleteTarget && (
        <ConfirmDialog
          title="Delete Guide"
          message="Are you sure you want to delete this guide permanently? This action cannot be undone."
          confirmLabel="Delete"
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  )
}
