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
        Base: ${product.pricing.precioBase}/month + ${product.pricing.porUsuario}/user
      </p>

      <div className="mb-4">
        <h4 className="font-semibold mb-2">Features:</h4>
        <ul className="text-sm text-gray-300">
          {product.caracteristicas.slice(0, 3).map((feature, i) => (
            <li key={i}>• {feature}</li>
          ))}
          {product.caracteristicas.length > 3 && (
            <li className="text-gray-500">• +{product.caracteristicas.length - 3} more</li>
          )}
        </ul>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold mb-2">Requirements:</h4>
        <p className="text-sm text-gray-400">
          RAM: {product.requerimientos.ram} | OS: {product.requerimientos.sistemaOperativo}
        </p>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 bg-accent text-black px-4 py-2 rounded-lg hover:bg-accent-secondary transition-colors">
          Compare
        </button>
        <button className="flex-1 bg-accent-secondary text-black px-4 py-2 rounded-lg hover:bg-accent transition-colors">
          Quote
        </button>
      </div>
    </motion.div>
  )
}