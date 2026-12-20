
export interface Product {
  id: number
  name: string
  price: number
  category: string
  image: string
}

export interface User {
  name: string
  email: string
  password: string
}

export interface Order {
  id: number
  userEmail: string
  items: Product[]
  total: number
  date: string
  status: string
}
