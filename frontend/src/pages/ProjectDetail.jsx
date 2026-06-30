import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject } from '../api/projectApi'
import { getTasks, createTask, updateTask, deleteTask } from '../api/taskApi'

const STATUS_OPTIONS = ['TODO', 'IN_PROGRESS', 'DONE']

export default function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ title: '', description: '', status: 'TODO', dueDate: '' })
  const [error, setError] = useState('')

  const loadAll = async () => {
    setLoading(true)
    try {
      const [projRes, taskRes] = await Promise.all([getProject(id), getTasks(id)])
      setProject(projRes.data)
      setTasks(taskRes.data)
    } catch (err) {
      setError('Failed to load project.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAll()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const resetForm = () => {
    setForm({ title: '', description: '', status: 'TODO', dueDate: '' })
    setEditingId(null)
    setShowForm(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const payload = { ...form, dueDate: form.dueDate || null }
      if (editingId) {
        await updateTask(id, editingId, payload)
      } else {
        await createTask(id, payload)
      }
      resetForm()
      loadAll()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save task.')
    }
  }

  const handleEdit = (task) => {
    setForm({
      title: task.title,
      description: task.description || '',
      status: task.status,
      dueDate: task.dueDate || '',
    })
    setEditingId(task.id)
    setShowForm(true)
  }

  const handleDelete = async (taskId) => {
    if (!confirm('Delete this task?')) return
    await deleteTask(id, taskId)
    loadAll()
  }

  const quickStatusChange = async (task, newStatus) => {
    await updateTask(id, task.id, { ...task, status: newStatus })
    loadAll()
  }

  if (loading) return <div className="container"><p className="muted">Loading...</p></div>

  return (
    <div className="container">
      <Link className="link" to="/">← Back to projects</Link>
      <div className="flex-between" style={{ margin: '14px 0 18px' }}>
        <div>
          <h2 style={{ margin: 0 }}>{project?.name}</h2>
          <p className="muted">{project?.description}</p>
        </div>
        <button className="btn" onClick={() => { setShowForm(!showForm); resetForm(); setShowForm(!showForm) }}>
          {showForm ? 'Cancel' : '+ New Task'}
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}

      {showForm && (
        <div className="card">
          <form onSubmit={handleSubmit}>
            <label>Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <label>Description</label>
            <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <label>Status</label>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
            </select>
            <label>Due date</label>
            <input type="date" value={form.dueDate || ''} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
            <button className="btn">{editingId ? 'Update Task' : 'Create Task'}</button>
          </form>
        </div>
      )}

      <div className="card">
        {tasks.length === 0 ? (
          <p className="muted">No tasks yet. Add one above.</p>
        ) : (
          tasks.map((t) => (
            <div className="task-row" key={t.id}>
              <div>
                <strong>{t.title}</strong>
                {t.description && <p className="muted" style={{ margin: '2px 0' }}>{t.description}</p>}
                {t.dueDate && <span className="muted">Due: {t.dueDate}</span>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <select
                  value={t.status}
                  onChange={(e) => quickStatusChange(t, e.target.value)}
                  style={{ width: 'auto', marginBottom: 0, padding: '4px 8px', fontSize: 12 }}
                >
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                </select>
                <span className={`badge badge-${t.status}`}>{t.status.replace('_', ' ')}</span>
                <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(t)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
