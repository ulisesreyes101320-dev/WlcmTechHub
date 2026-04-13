'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Product } from '../../lib/types'

const mockProducts: Product[] = [
  {
    id: '1',
    nombre: 'AI Analytics Platform',
    categoria: 'Analytics',
    pricing: { precioBase: 999, porUsuario: 50, setup: 5000 },
    caracteristicas: ['Real-time processing', 'Predictive modeling'],
    requerimientos: { ram: '8GB', sistemaOperativo: 'Linux', despliegue: 'Cloud' },
    rating: 4.5
  },
  {
    id: '2',
    nombre: 'Cloud Storage Solution',
    categoria: 'Storage',
    pricing: { precioBase: 499, porUsuario: 10, setup: 1000 },
    caracteristicas: ['99.9% uptime', 'Encryption'],
    requerimientos: { ram: '4GB', sistemaOperativo: 'Any', despliegue: 'Cloud' },
    rating: 4.2
  }
]

export default function Quoter() {
  const [selectedProducts, setSelectedProducts] = useState<(Product & { quantity: number })[]>([])

  const addToQuote = (product: Product) => {
    const existing = selectedProducts.find(p => p.id === product.id)
    if (existing) {
      setSelectedProducts(selectedProducts.map(p => 
        p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
      ))
    } else {
      setSelectedProducts([...selectedProducts, { ...product, quantity: 1 }])
    }
  }

  const updateQuantity = (id: string, delta: number) => {
    setSelectedProducts(selectedProducts.map(p => {
      if (p.id === id) {
        const newQty = Math.max(0, p.quantity + delta)
        return { ...p, quantity: newQty }
      }
      return p
    }).filter(p => p.quantity > 0))
  }

  const totalPrice = selectedProducts.reduce((sum, p) => 
    sum + p.pricing.precioBase + (p.pricing.porUsuario * p.quantity), 0
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-8 neon-glow"
      >
        Dynamic Quoter
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-accent">Available Products</h2>
          <div className="space-y-4">
            {mockProducts.map((product) => (
              <div key={product.id} className="glass p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{product.nombre}</h3>
                  <p className="text-sm text-gray-400">${product.pricing.precioBase} base</p>
                </div>
                <button 
                  onClick={() => addToQuote(product)}
                  className="px-4 py-2 bg-accent text-black font-bold rounded hover:opacity-80 transition-all"
                >
                  Add to Quote
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-6 h-fit">
          <h2 className="text-2xl font-semibold mb-4 text-accent">Your Estimate</h2>
          {selectedProducts.length === 0 ? (
            <p className="text-gray-400">No products added yet.</p>
          ) : (
            <>
              <div className="space-y-4 mb-6">
                {selectedProducts.map((p) => (
                  <div key={p.id} className="flex justify-between items-center border-b border-gray-700 pb-2">
                    <div>
                      <p className="font-medium">{p.nombre}</p>
                      <p className="text-xs text-gray-400">Users: {p.quantity}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => updateQuantity(p.id, -1)} className="text-xl">-</button>
                      <span className="font-mono">{p.quantity}</span>
                      <button onClick={() => updateQuantity(p.id, 1)} className="text-xl">+</button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">Total Estimated Cost</p>
                <p className="text-3xl font-bold text-accent">${totalPrice.toLocaleString()}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}