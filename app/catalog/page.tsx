'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Product } from '@/lib/types' // Usando el alias @ o ajusta según tu config
import ProductCard from '@/components/ProductCard' // Ruta corregida
import FilterSidebar from '@/components/FilterSidebar' // Ruta corregida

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

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  useEffect(() => {
    const filterProducts = () => {
      let filtered = products

      if (searchTerm) {
        filtered = filtered.filter(product =>
          product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.caracteristicas.some(char => char.toLowerCase().includes(searchTerm.toLowerCase()))
        )
      }

      if (selectedCategory) {
        filtered = filtered.filter(product => product.categoria === selectedCategory)
      }

      setFilteredProducts(filtered)
    }

    filterProducts()
  }, [products, searchTerm, selectedCategory])

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-8 neon-glow"
      >
        Intelligent Catalog
      </motion.h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <FilterSidebar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={Array.from(new Set(products.map(p => p.categoria)))}
        />

        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <p className="text-center text-gray-400 mt-8">No products found matching your criteria.</p>
          )}
        </div>
      </div>
    </div>
  )
}