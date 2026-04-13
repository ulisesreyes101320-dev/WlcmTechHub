import { NextResponse } from 'next/server'
import { Lead } from '../../../lib/types'

const mockLeads: Lead[] = [
  {
    id: '1',
    nombre: 'John Doe',
    email: 'john@company.com',
    empresa: 'Tech Corp',
    productosSeleccionados: ['1', '2'],
    pdfCotizacion: 'quote_001.pdf'
  }
]

export async function GET() {
  return NextResponse.json(mockLeads)
}

export async function POST(request: Request) {
  const body: Omit<Lead, 'id'> = await request.json()

  // In real app, save to database
  const newLead: Lead = {
    id: Date.now().toString(),
    ...body
  }

  return NextResponse.json(newLead, { status: 201 })
}