'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl font-bold mb-4 neon-glow">
          Welcome to The Tech Hub
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Your premier B2B SaaS marketplace for intelligent tech solutions.
          Discover, compare, quote, and consult with AI-powered tools.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            title: 'Intelligent Catalog',
            description: 'Browse our curated selection of tech products with smart filtering and recommendations.',
            href: '/catalog',
            icon: '📚'
          },
          {
            title: 'B2B Comparator',
            description: 'Compare products side-by-side to find the perfect solution for your business needs.',
            href: '/comparator',
            icon: '⚖️'
          },
          {
            title: 'Dynamic Quoter',
            description: 'Get instant, customized quotes based on your requirements and volume.',
            href: '/quoter',
            icon: '💰'
          },
          {
            title: 'AI Consultant Chatbot',
            description: 'Chat with our AI assistant for personalized recommendations and support.',
            href: '/chatbot',
            icon: '🤖'
          },
          {
            title: 'Administration Panel',
            description: 'Manage your account, orders, and access advanced features.',
            href: '/admin',
            icon: '⚙️'
          }
        ].map((module, index) => (
          <motion.div
            key={module.title}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="glass p-6 hover:neon-glow transition-all"
          >
            <div className="text-4xl mb-4">{module.icon}</div>
            <h3 className="text-2xl font-semibold mb-2">{module.title}</h3>
            <p className="text-gray-300 mb-4">{module.description}</p>
            <Link
              href={module.href}
              className="inline-block bg-accent text-black px-4 py-2 rounded-lg hover:bg-accent-secondary transition-colors"
            >
              Explore
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
