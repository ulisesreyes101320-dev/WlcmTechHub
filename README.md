# The Tech Hub - B2B SaaS Marketplace

A fullstack web application for discovering, comparing, and quoting SaaS solutions with AI-powered recommendations.

## Features

- **Intelligent Catalog**: Browse and filter SaaS products with advanced search
- **B2B Comparator**: Compare up to 3 products side-by-side
- **Dynamic Quoter**: Real-time quote generation with customizable options
- **AI Consultant Chatbot**: Get personalized recommendations via chat
- **Admin Panel**: Manage products, leads, and analytics

## Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: JWT
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/the-tech-hub.git
cd the-tech-hub
```

2. Install dependencies:
```bash
npm install
```

3. Set up Supabase:
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your project URL and anon key
   - Create the following tables in your Supabase database:

```sql
-- Products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre TEXT NOT NULL,
  categoria TEXT NOT NULL,
  pricing JSONB NOT NULL,
  caracteristicas TEXT[] NOT NULL,
  requerimientos JSONB NOT NULL,
  rating DECIMAL(2,1) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leads table
CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre TEXT NOT NULL,
  email TEXT NOT NULL,
  empresa TEXT NOT NULL,
  productos_seleccionados TEXT[] NOT NULL,
  pdf_cotizacion TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

4. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
JWT_SECRET=your_jwt_secret_key
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure

```
the-tech-hub/
├── app/
│   ├── api/
│   │   ├── products/
│   │   ├── compare/
│   │   ├── quote/
│   │   ├── chat/
│   │   └── leads/
│   ├── admin/
│   ├── catalog/
│   ├── comparator/
│   ├── quoter/
│   ├── chatbot/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ProductCard.tsx
│   └── FilterSidebar.tsx
├── lib/
│   ├── types.ts
│   └── supabase.ts
└── ...
```

## Deployment to Vercel

### Step 1: Push to GitHub

1. Create a new repository on GitHub
2. Initialize git and push your code:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/the-tech-hub.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Configure the project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: npm run build
   - Output Directory: .next
5. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `JWT_SECRET`
6. Click "Deploy"

### Step 3: Access Your App

Once deployed, Vercel will provide you with a URL like `https://the-tech-hub.vercel.app`

## API Endpoints

- `GET /api/products` - Get all products
- `POST /api/products` - Create a new product
- `POST /api/compare` - Compare selected products
- `POST /api/quote` - Generate a quote
- `POST /api/chat` - Chat with AI assistant
- `GET /api/leads` - Get all leads
- `POST /api/leads` - Create a new lead

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
