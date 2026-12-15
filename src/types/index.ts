export interface User {
  id: string
  email: string
  firstName?: string
  lastName?: string
  role: 'CUSTOMER' | 'ADMIN'
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  parentId?: string | null
  children?: Category[]
}

export interface ProductImage {
  id: string
  url: string
  altText?: string
  isPrimary: boolean
}

export interface ProductVariant {
  id: string
  size?: string | null
  color?: string | null
  stock: number
  sku?: string | null
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number | string
  compareAtPrice?: number | string | null
  categoryId: string
  category?: Category
  images: ProductImage[]
  variants: ProductVariant[]
  isActive: boolean
  isFeatured?: boolean
}

export interface CartItem {
  productId: string
  variantId?: string | null
  name: string
  price: number
  quantity: number
  size?: string | null
  color?: string | null
  image?: string
}

export interface OrderItem {
  id: string
  name: string
  price: number | string
  quantity: number
  size?: string | null
  color?: string | null
}

export interface Order {
  id: string
  orderNumber: string
  status: string
  paymentStatus: string
  totalAmount: number | string
  shippingAddress: {
    fullName: string
    phone: string
    address: string
    city?: string
    state?: string
  }
  trackingNumber?: string | null
  items: OrderItem[]
  createdAt: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  phone?: string | null
  subject: string
  message: string
  isRead: boolean
  createdAt: string
}
