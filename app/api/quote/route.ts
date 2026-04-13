import { NextResponse } from 'next/server'
import { QuoteData } from '../../../lib/types'

export async function POST(request: Request) {
  const { productos, usuarios, modulosOpcionales, descuento }: QuoteData = await request.json()

  // Calculate total
  let baseTotal = 0
  let setupTotal = 0

  productos.forEach(product => {
    baseTotal += product.pricing.precioBase + (product.pricing.porUsuario * usuarios)
    setupTotal += product.pricing.setup
  })

  const modulosCost = modulosOpcionales.length * 200
  const subtotal = baseTotal + setupTotal + modulosCost
  const discountAmount = subtotal * (descuento / 100)
  const total = subtotal - discountAmount

  const quote = {
    productos,
    usuarios,
    modulosOpcionales,
    descuento,
    total,
    generatedAt: new Date().toISOString()
  }

  // In real app, save to database and generate PDF

  return NextResponse.json(quote)
}