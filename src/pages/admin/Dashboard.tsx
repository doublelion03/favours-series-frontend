/**
 * Admin Dashboard
 */

import { useEffect, useState } from 'react'
import { getAdminStats } from '../../services/api'

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAdminStats()
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-gray-500">Loading...</p>

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border p-4">
          <p className="text-sm text-gray-500">Total Orders</p>
          <p className="text-2xl font-semibold text-gray-900">{stats?.totalOrders ?? 0}</p>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <p className="text-sm text-gray-500">Pending Orders</p>
          <p className="text-2xl font-semibold text-gray-900">{stats?.pendingOrders ?? 0}</p>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <p className="text-sm text-gray-500">Active Products</p>
          <p className="text-2xl font-semibold text-gray-900">{stats?.totalProducts ?? 0}</p>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <p className="text-sm text-gray-500">Unread Messages</p>
          <p className="text-2xl font-semibold text-gray-900">{stats?.unreadMessages ?? 0}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border p-4">
        <h2 className="font-medium text-gray-900 mb-3">Recent Orders</h2>
        {stats?.recentOrders?.length > 0 ? (
          <ul className="space-y-2 text-sm">
            {stats.recentOrders.map((o: any) => (
              <li key={o.id} className="flex justify-between">
                <span>{o.orderNumber}</span>
                <span className="text-gray-500">{o.status}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-sm">No orders yet.</p>
        )}
      </div>
    </div>
  )
}
