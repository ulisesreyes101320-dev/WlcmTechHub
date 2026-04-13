'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulación de roles
    if (email === 'admin@mitech.com') {
      alert('Bienvenido, Administrador')
      router.push('/admin')
    } else {
      alert('Bienvenido, Cliente')
      router.push('/catalog')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-accent mb-6 text-center">Iniciar Sesión</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="email" 
            placeholder="Correo electrónico" 
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded text-white outline-none focus:border-accent"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="Contraseña" 
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded text-white outline-none focus:border-accent"
            onChange={(e) => setPass(e.target.value)}
            required
          />
          <button className="w-full bg-accent text-black font-bold py-3 rounded hover:opacity-90 transition-all">
            ENTRAR
          </button>
        </form>
        <p className="mt-4 text-xs text-gray-500 text-center">
          Admin: admin@mitech.com | Usuario: cliente@gmail.com
        </p>
      </motion.div>
    </div>
  )
}