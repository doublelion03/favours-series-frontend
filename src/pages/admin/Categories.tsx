/**
 * Admin Categories page
 */

import { useEffect, useState } from 'react'
import { getCategories, createCategory, deleteCategory } from '../../services/api'
import { Category } from '../../types'

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')
  const [parentId, setParentId] = useState('')

  const load = () => {
    getCategories()
      .then((res) => setCategories(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await createCategory({ name, parentId: parentId || undefined })
      setName('')
      setParentId('')
      load()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to create')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this category?')) return
    try {
      await deleteCategory(id)
      load()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Categories</h1>

      <form onSubmit={handleCreate} className="bg-white border rounded-lg p-4 mb-6 flex flex-wrap gap-3 items-end">
        <div>
          <label className="block text-xs text-gray-500 mb-1">Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-gray-500 mb-1">Parent (optional)</label>
          <select
            value={parentId}
            onChange={(e) => setParentId(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          >
            <option value="">None (top-level)</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded text-sm">
          Add
        </button>
      </form>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="bg-white border rounded-lg p-4 space-y-3">
          {categories.map((cat) => (
            <div key={cat.id}>
              <div className="flex justify-between items-center">
                <span className="font-medium">{cat.name}</span>
                <button
                  onClick={() => handleDelete(cat.id)}
                  className="text-xs text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
              {cat.children && cat.children.length > 0 && (
                <ul className="ml-4 mt-1 space-y-1 text-sm text-gray-600">
                  {cat.children.map((child) => (
                    <li key={child.id} className="flex justify-between">
                      <span>↳ {child.name}</span>
                      <button
                        onClick={() => handleDelete(child.id)}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
