import { NextResponse } from 'next/server'

const responses = {
  greeting: [
    "Hello! I'm your AI consultant for The Tech Hub. How can I help you find the perfect SaaS solution today?",
    "Welcome to The Tech Hub! I'm here to assist you in discovering the best technology solutions for your business needs."
  ],
  crm: [
    "For CRM solutions, I recommend our Enterprise CRM which offers lead management, sales automation, and customer insights. Would you like to compare it with other options?",
    "Our CRM category includes powerful tools for customer relationship management. The Enterprise CRM has excellent ratings and comprehensive features."
  ],
  analytics: [
    "Our AI Analytics Platform provides real-time processing, predictive modeling, and custom dashboards. It's perfect for data-driven businesses.",
    "For analytics needs, the AI Analytics Platform stands out with its machine learning capabilities and advanced reporting features."
  ],
  storage: [
    "The Cloud Storage Solution offers 99.9% uptime, end-to-end encryption, and global CDN. It's ideal for secure data management.",
    "For storage requirements, our Cloud Storage Solution provides enterprise-grade security and scalability."
  ],
  default: [
    "I can help you with CRM, Analytics, Storage, and other SaaS solutions. What type of software are you looking for?",
    "Tell me more about your business needs, and I'll recommend the best SaaS products from our catalog.",
    "I'm specialized in business software recommendations. What specific challenges are you trying to solve?"
  ]
}

function getResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase()

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return responses.greeting[Math.floor(Math.random() * responses.greeting.length)]
  }

  if (lowerMessage.includes('crm') || lowerMessage.includes('customer') || lowerMessage.includes('sales')) {
    return responses.crm[Math.floor(Math.random() * responses.crm.length)]
  }

  if (lowerMessage.includes('analytics') || lowerMessage.includes('data') || lowerMessage.includes('reporting')) {
    return responses.analytics[Math.floor(Math.random() * responses.analytics.length)]
  }

  if (lowerMessage.includes('storage') || lowerMessage.includes('cloud') || lowerMessage.includes('backup')) {
    return responses.storage[Math.floor(Math.random() * responses.storage.length)]
  }

  return responses.default[Math.floor(Math.random() * responses.default.length)]
}

export async function POST(request: Request) {
  const { message }: { message: string } = await request.json()

  const response = getResponse(message)

  return NextResponse.json({ response })
}