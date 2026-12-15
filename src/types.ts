export interface Product {
  id: number
  name: string
  description: string | null
  imageUrl: string | null
  price: number
  stockQuantity: number
  isSoldOut: boolean
  isAvailable: boolean
  categoryId: number
  categoryName: string
}

export interface CartItem {
  id: number
  productId: number
  name: string
  imageUrl: string | null
  unitPrice: number
  quantity: number
  lineTotal: number
}

export interface Cart {
  items: CartItem[]
  itemCount: number
  total: number
}
