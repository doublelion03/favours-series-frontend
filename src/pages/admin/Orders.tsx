/**
 * Admin Orders page
 */

import { useEffect, useState } from 'react'
import { getAllOrders, updateOrderStatus } from '../../services/api'
import { Order } from '../../types'

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    getAllOrders()
      .then((res) => setOrders(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await updateOrderStatus(id, { status })
      load()
    } catch {
      alert('Failed to update status')
    }
  }

  if (loading) return <p className="text-gray-500">Loading...</p>

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Orders</h1>

      <div className="space-y-4">
        {orders.length === 0 && <p className="text-gray-500">No orders yet.</p>}

        {orders.map((order) => (
          <div key={order.id} className="bg-white border rounded-lg p-4">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <p className="font-medium">{order.orderNumber}</p>
                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold">₦{Number(order.totalAmount).toLocaleString()}</p>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  className="mt-1 border rounded text-sm px-2 py-1"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="PROCESSING">PROCESSING</option>
                  <option value="SHIPPED">SHIPPED</option>
                  <option value="DELIVERED">DELIVERED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>
            </div>
            <div className="mt-3 text-sm text-gray-600">
              {order.items.map((item) => (
                <p key={item.id}>
                  {item.quantity}× {item.name}
                  {item.size || item.color ? ` (${[item.size, item.color].filter(Boolean).join('/')})` : ''}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
