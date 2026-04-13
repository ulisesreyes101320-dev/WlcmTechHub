'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass fixed top-0 w-full z-50 p-4"
    >
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold neon-glow">
          The Tech Hub
        </Link>
        <ul className="flex space-x-6">
          <li><Link href="/catalog" className="hover:text-accent transition-colors">Catálogo</Link></li>
          <li><Link href="/comparator" className="hover:text-accent transition-colors">Comparador</Link></li>
          <li><Link href="/quoter" className="hover:text-accent transition-colors">Cotizador</Link></li>
          <li><Link href="/chatbot" className="hover:text-accent transition-colors">Chatbot</Link></li>
          <li><Link href="/admin" className="hover:text-accent transition-colors">Admin</Link></li>
        </ul>
      </nav>
    </motion.header>
  )
}