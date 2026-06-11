export default function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
  return (
    <div className="mb-12 animate-fadeIn">
      <div className="flex flex-wrap gap-4 justify-center">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-110 flex items-center gap-2 ${
              selectedCategory === category.id
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-600'
            } animate-scaleIn`}
          >
            <span className="text-xl">{category.icon}</span>
            {category.name}
          </button>
        ))}
      </div>
    </div>
  )
}
