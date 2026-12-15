/**
 * Customer order history
 */

import { useEffect, useState } from 'react'
import { getMyOrders } from '../../services/api'
import { Order } from '../../types'

export default function AccountOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMyOrders()
      .then((res) => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-8 text-center text-gray-500">Loading orders...</div>

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">You have no orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-gray-900">Order {order.orderNumber}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className="text-sm font-medium text-primary-700">{order.status}</span>
              </div>
              <p className="mt-2 text-sm">
                Total: ₦{Number(order.totalAmount).toLocaleString()}
              </p>
              {order.trackingNumber && (
                <p className="text-sm text-gray-600">Tracking: {order.trackingNumber}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
