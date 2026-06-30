import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProjects, createProject, updateProject, deleteProject } from '../api/projectApi'

export default function Dashboard() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ name: '', description: '' })
  const [error, setError] = useState('')

  const loadProjects = async () => {
    setLoading(true)
    try {
      const res = await getProjects()
      setProjects(res.data)
    } catch (err) {
      setError('Failed to load projects.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProjects()
  }, [])

  const resetForm = () => {
    setForm({ name: '', description: '' })
    setEditingId(null)
    setShowForm(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      if (editingId) {
        await updateProject(editingId, form)
      } else {
        await createProject(form)
      }
      resetForm()
      loadProjects()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save project.')
    }
  }

  const handleEdit = (project) => {
    setForm({ name: project.name, description: project.description || '' })
    setEditingId(project.id)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this project and all its tasks?')) return
    await deleteProject(id)
    loadProjects()
  }

  return (
    <div className="container">
      <div className="flex-between" style={{ marginBottom: 18 }}>
        <h2 style={{ margin: 0 }}>Your Projects</h2>
        <button className="btn" onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ name: '', description: '' }) }}>
          {showForm ? 'Cancel' : '+ New Project'}
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}

      {showForm && (
        <div className="card">
          <form onSubmit={handleSubmit}>
            <label>Project name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <label>Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <button className="btn">{editingId ? 'Update Project' : 'Create Project'}</button>
          </form>
        </div>
      )}

      {loading ? (
        <p className="muted">Loading...</p>
      ) : projects.length === 0 ? (
        <div className="empty-state">
          <p>No projects yet. Create your first one above 👆</p>
        </div>
      ) : (
        <div className="grid">
          {projects.map((p) => (
            <div className="card" key={p.id}>
              <h3>{p.name}</h3>
              <p className="desc">{p.description || 'No description'}</p>
              <p className="muted">{p.taskCount} task(s)</p>
              <div className="flex-between" style={{ marginTop: 10 }}>
                <Link className="link" to={`/projects/${p.id}`}>Open →</Link>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(p)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
