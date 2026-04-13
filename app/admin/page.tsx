'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Product } from '../../lib/types'

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState<Product[]>([])
  const [leads, setLeads] = useState([])

  const tabs = [
    { id: 'products', label: 'Gestión de Productos' },
    { id: 'leads', label: 'Leads Generados' }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-8 neon-glow"
      >
        Administration Panel
      </motion.h1>

      <div className="glass p-6">
        <div className="flex mb-6 border-b border-gray-700">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 mr-2 transition-colors ${
                activeTab === tab.id 
                  ? 'border-b-2 border-accent text-accent' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {activeTab === 'products' ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Inventario de Productos</h2>
                <button className="bg-accent text-black px-4 py-2 rounded font-bold hover:opacity-80">
                  + Nuevo Producto
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-gray-400 border-b border-gray-800">
                      <th className="p-3">Nombre</th>
                      <th className="p-3">Categoría</th>
                      <th className="p-3">Precio Base</th>
                      <th className="p-3">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-800 hover:bg-white/5">
                      <td className="p-3">Ejemplo de Software</td>
                      <td className="p-3 text-sm">SaaS</td>
                      <td className="p-3 font-mono">$999</td>
                      <td className="p-3">
                        <button className="text-blue-400 mr-2">Editar</button>
                        <button className="text-red-400">Eliminar</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-semibold mb-4">Leads de Ventas</h2>
              <div className="p-8 text-center text-gray-500">
                No hay nuevos leads registrados en la base de datos de Supabase.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}