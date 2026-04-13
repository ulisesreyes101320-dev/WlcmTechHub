export interface Product {
  id: string
  nombre: string
  categoria: string
  pricing: {
    precioBase: number
    porUsuario: number
    setup: number
  }
  caracteristicas: string[]
  requerimientos: {
    ram: string
    sistemaOperativo: string
    despliegue: string
  }
  rating: number
}

export interface Lead {
  id: string
  nombre: string
  email: string
  empresa: string
  productosSeleccionados: string[]
  pdfCotizacion?: string
}

export interface QuoteData {
  productos: Product[]
  usuarios: number
  modulosOpcionales: string[]
  descuento: number
  total: number
}

export interface User {
  id: string
  email: string
  name: string
  company: string
  role: 'admin' | 'user'
  createdAt: string
}

export interface Quote {
  id: string
  userId: string
  products: Product[]
  totalPrice: number
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
}

export interface ChatMessage {
  id: string
  userId: string
  message: string
  response: string
  createdAt: string
}