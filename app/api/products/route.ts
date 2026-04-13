import { NextResponse } from 'next/server'
import { Product } from '../../../lib/types'

const mockProducts: Product[] = [
  {
    id: '1',
    nombre: 'AI Analytics Platform',
    categoria: 'Analytics',
    pricing: {
      precioBase: 999,
      porUsuario: 50,
      setup: 5000
    },
    caracteristicas: ['Real-time processing', 'Predictive modeling', 'Custom dashboards'],
    requerimientos: {
      ram: '8GB',
      sistemaOperativo: 'Linux/Windows',
      despliegue: 'Cloud'
    },
    rating: 4.5
  },
  {
    id: '2',
    nombre: 'Cloud Storage Solution',
    categoria: 'Storage',
    pricing: {
      precioBase: 499,
      porUsuario: 10,
      setup: 1000
    },
    caracteristicas: ['99.9% uptime', 'End-to-end encryption', 'Global CDN'],
    requerimientos: {
      ram: '4GB',
      sistemaOperativo: 'Any',
      despliegue: 'Cloud'
    },
    rating: 4.2
  },
  {
    id: '3',
    nombre: 'CRM Enterprise',
    categoria: 'CRM',
    pricing: {
      precioBase: 799,
      porUsuario: 30,
      setup: 3000
    },
    caracteristicas: ['Lead management', 'Sales automation', 'Customer insights'],
    requerimientos: {
      ram: '6GB',
      sistemaOperativo: 'Windows/Linux',
      despliegue: 'On-premise/Cloud'
    },
    rating: 4.7
  }
]

export async function GET() {
  return NextResponse.json(mockProducts)
}

export async function POST(request: Request) {
  const body = await request.json()
  // In real app, save to database
  const newProduct: Product = {
    id: Date.now().toString(),
    ...body
  }
  return NextResponse.json(newProduct, { status: 201 })
}