import type { Cart, Product } from './types'

const API_URL = import.meta.env.VITE_API_URL as string

function cartId(): string {
  let id = localStorage.getItem('cartId')
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem('cartId', id)
  }
  return id
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'X-Cart-Id': cartId(),
      ...init.headers,
    },
  })

  if (!response.ok) {
    const text = await response.text()
    let message = text
    try {
      const body = JSON.parse(text)
      message = typeof body === 'string' ? body : body.title || body.message || text
    } catch {
      message = text
    }
    throw new Error(message || `${response.status} ${response.statusText}`)
  }

  return response.status === 204 ? (undefined as T) : ((await response.json()) as T)
}

export const getProducts = (categoryId?: number) =>
  request<Product[]>(categoryId ? `/api/products?categoryId=${categoryId}` : '/api/products')

export const getAlternatives = (productId: number) =>
  request<Product[]>(`/api/products/${productId}/alternatives?max=3`)

export const getCart = () => request<Cart>('/api/cart')

export const addToCart = (productId: number, quantity = 1) =>
  request<Cart>('/api/cart/items', {
    method: 'POST',
    body: JSON.stringify({ productId, quantity }),
  })

export const updateCartItem = (itemId: number, quantity: number) =>
  request<Cart>(`/api/cart/items/${itemId}`, {
    method: 'PUT',
    body: JSON.stringify({ quantity }),
  })

export const removeCartItem = (itemId: number) =>
  request<void>(`/api/cart/items/${itemId}`, { method: 'DELETE' })
