import { motion } from 'framer-motion'
import { Product } from '../lib/types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      className="glass p-6 hover:neon-glow transition-all cursor-pointer"
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-2xl font-semibold">{product.nombre}</h3>
        <div className="flex items-center">
          <span className="text-yellow-400 mr-1">★</span>
          <span className="text-sm">{product.rating}</span>
        </div>
      </div>

      <p className="text-accent font-bold mb-4">
        Base: ${product.pricing.precioBase}/mes + ${product.pricing.porUsuario}/usuario
      </p>

      <div className="mb-4">
        <h4 className="font-semibold mb-2">Características:</h4>
        <ul className="text-sm text-gray-300">
          {product.caracteristicas.slice(0, 3).map((feature, i) => (
            <li key={i}>• {feature}</li>
          ))}
          {product.caracteristicas.length > 3 && (
            <li className="text-gray-500">• +{product.caracteristicas.length - 3} más</li>
          )}
        </ul>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold mb-2">Requerimientos:</h4>
        <p className="text-sm text-gray-400">
          RAM: {product.requerimientos.ram} | SO: {product.requerimientos.sistemaOperativo}
        </p>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 bg-accent text-black px-4 py-2 rounded-lg hover:bg-accent-secondary transition-colors text-sm font-bold">
          Comparar
        </button>
        <button className="flex-1 bg-accent-secondary text-black px-4 py-2 rounded-lg hover:bg-accent transition-colors text-sm font-bold">
          Cotizar
        </button>
      </div>
    </motion.div>
  )
}