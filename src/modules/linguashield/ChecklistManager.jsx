import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'

export default function ChecklistManager() {
  const [checklists, setChecklists] = useState([])
  const [name, setName] = useState('')
  const [items, setItems] = useState([])
  const [editingId, setEditingId] = useState(null)

  const token = localStorage.getItem('token')
  const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }

  const fetchChecklists = async () => {
    const res = await fetch('/api/v1/checklists', { headers })
    if (res.ok) setChecklists(await res.json())
  }

  useEffect(() => { fetchChecklists() }, [])

  const handleCreate = async () => {
    const res = await fetch('/api/v1/checklists', {
      method: 'POST',
      headers,
      body: JSON.stringify({ name, items })
    })
    if (res.ok) {
      toast.success('Checklist creada')
      setName('')
      setItems([])
      fetchChecklists()
    }
  }

  const handleUpdate = async (id, updates) => {
    const res = await fetch(`/api/v1/checklists/${id}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(updates)
    })
    if (res.ok) {
      toast.success('Actualizada')
      setEditingId(null)
      fetchChecklists()
    }
  }

  const handleDelete = async (id) => {
    await fetch(`/api/v1/checklists/${id}`, { method: 'DELETE', headers })
    toast.success('Eliminada')
    fetchChecklists()
  }

  const handleActivate = async (id) => {
    // desactivar otras y activar esta
    for (const cl of checklists) {
      await fetch(`/api/v1/checklists/${cl.id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ is_active: cl.id === id })
      })
    }
    fetchChecklists()
  }

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg">Listas de verificación personalizadas</h3>
      <div className="flex gap-2">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Nombre" className="border p-1" />
        <input
          value={items.join(', ')}
          onChange={e => setItems(e.target.value.split(',').map(i => i.trim()))}
          placeholder="Items (separados por coma)"
          className="border p-1 flex-1"
        />
        <button onClick={handleCreate} className="bg-blue-600 text-white px-4 py-1 rounded">Crear</button>
      </div>
      {checklists.map(cl => (
        <div key={cl.id} className="border p-3 rounded flex items-center justify-between">
          <div>
            <strong>{cl.name}</strong> {cl.is_active && '(activa)'}
            <ul className="list-disc ml-4 text-sm">
              {cl.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
          <div className="flex gap-2">
            <button onClick={() => handleActivate(cl.id)} className="text-green-600">Activar</button>
            <button onClick={() => handleDelete(cl.id)} className="text-red-600">Eliminar</button>
          </div>
        </div>
      ))}
    </div>
  )
}