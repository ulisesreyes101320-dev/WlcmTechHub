'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Message {
  id: string
  text: string
  isUser: boolean
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: '¡Hola! Soy tu consultor de IA. ¿En qué puedo ayudarte hoy?', isUser: false }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = async () => {
    if (!input.trim()) return

    const userMsg: Message = { id: Date.now().toString(), text: input, isUser: true }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    // Simulación de respuesta de IA
    setTimeout(() => {
      const botMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        text: 'Estoy procesando tu consulta sobre soluciones B2B. ¿Te gustaría comparar algunos productos específicos?', 
        isUser: false 
      }
      setMessages(prev => [...prev, botMsg])
      setIsTyping(false)
    }, 1500)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-8 neon-glow"
      >
        AI Consultant Chatbot
      </motion.h1>

      <div className="max-w-2xl mx-auto glass p-6 flex flex-col h-[600px]">
        <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2 custom-scrollbar">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, x: message.isUser ? 50 : -50 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  message.isUser 
                    ? 'bg-accent text-black rounded-br-none' 
                    : 'bg-gray-800 text-white rounded-bl-none border border-gray-700'
                }`}>
                  {message.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-gray-500 italic">
              AI está escribiendo...
            </motion.div>
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escribe tu consulta aquí..."
            className="flex-1 bg-transparent border border-gray-700 rounded-lg px-4 py-2 focus:border-accent outline-none"
          />
          <button
            onClick={handleSend}
            className="bg-accent text-black px-6 py-2 rounded-lg font-bold hover:opacity-80 transition-all"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  )
}