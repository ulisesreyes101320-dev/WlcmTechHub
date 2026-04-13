'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Product } from '../../lib/types'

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

export default function Comparator() {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([])

  const toggleProduct = (product: Product) => {
    if (selectedProducts.find(p => p.id === product.id)) {
      setSelectedProducts(selectedProducts.filter(p => p.id !== product.id))
    } else if (selectedProducts.length < 3) {
      setSelectedProducts([...selectedProducts, product])
    }
  }

  const allFeatures = Array.from(
    new Set(selectedProducts.flatMap(p => p.caracteristicas))
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-8 neon-glow"
      >
        B2B Comparator
      </motion.h1>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Select Products to Compare (Max 3)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockProducts.map((product) => (
            <motion.div
              key={product.id}
              className={`glass p-4 cursor-pointer transition-all ${
                selectedProducts.find(p => p.id === product.id)
                  ? 'ring-2 ring-accent'
                  : 'hover:neon-glow'
              }`}
              onClick={() => toggleProduct(product)}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="font-semibold">{product.nombre}</h3>
              <p className="text-sm text-gray-400">{product.categoria}</p>
              <p className="text-accent">${product.pricing.precioBase}/month</p>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedProducts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-6"
        >
          <h2 className="text-2xl font-semibold mb-6">Comparison Table</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-600">
                  <th className="text-left p-4">Feature</th>
                  {selectedProducts.map((product) => (
                    <th key={product.id} className="text-left p-4 min-w-48">
                      {product.nombre}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-700">
                  <td className="p-4 font-semibold">Category</td>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className="p-4">{product.categoria}</td>
                  ))}
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="p-4 font-semibold">Base Price</td>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className="p-4">${product.pricing.precioBase}/month</td>
                  ))}
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="p-4 font-semibold">Per User</td>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className="p-4">${product.pricing.porUsuario}</td>
                  ))}
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="p-4 font-semibold">Setup Cost</td>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className="p-4">${product.pricing.setup}</td>
                  ))}
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="p-4 font-semibold">Rating</td>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className="p-4">{product.rating} ★</td>
                  ))}
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="p-4 font-semibold">RAM Required</td>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className="p-4">{product.requerimientos.ram}</td>
                  ))}
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="p-4 font-semibold">OS Support</td>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className="p-4">{product.requerimientos.sistemaOperativo}</td>
                  ))}
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="p-4 font-semibold">Deployment</td>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className="p-4">{product.requerimientos.despliegue}</td>
                  ))}
                </tr>
                {allFeatures.map((feature) => (
                  <tr key={feature} className="border-b border-gray-700">
                    <td className="p-4">{feature}</td>
                    {selectedProducts.map((product) => (
                      <td key={product.id} className="p-4">
                        {product.caracteristicas.includes(feature) ? '✓' : '✗'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {selectedProducts.length === 0 && (
        <p className="text-center text-gray-400 mt-8">
          Select products above to start comparing
        </p>
      )}
    </div>
  )
}