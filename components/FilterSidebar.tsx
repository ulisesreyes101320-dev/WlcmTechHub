import { motion } from 'framer-motion'

interface FilterSidebarProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  categories: string[]
}

export default function FilterSidebar({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categories
}: FilterSidebarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full lg:w-80 glass p-6 h-fit"
    >
      <h2 className="text-2xl font-semibold mb-6">Filters</h2>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Search</label>
        <input
          type="text"
          placeholder="Search products or features..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 glass rounded-lg text-white placeholder-gray-400 focus:neon-glow"
        />
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Category</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full p-3 glass rounded-lg text-white focus:neon-glow"
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Price Range</label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            className="flex-1 p-3 glass rounded-lg text-white placeholder-gray-400"
          />
          <input
            type="number"
            placeholder="Max"
            className="flex-1 p-3 glass rounded-lg text-white placeholder-gray-400"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Rating</label>
        <select className="w-full p-3 glass rounded-lg text-white">
          <option value="">Any Rating</option>
          <option value="4">4+ Stars</option>
          <option value="3">3+ Stars</option>
          <option value="2">2+ Stars</option>
        </select>
      </div>

      <button
        onClick={() => {
          setSearchTerm('')
          setSelectedCategory('')
        }}
        className="w-full bg-accent text-black px-4 py-2 rounded-lg hover:bg-accent-secondary transition-colors"
      >
        Clear Filters
      </button>
    </motion.div>
  )
}