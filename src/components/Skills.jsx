import { useState } from 'react';

export default function Skills({ categories }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? categories
      : categories.filter((category) => category.id === selectedCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header section-header-center">
          <span className="section-eyebrow">Technical Toolkit</span>
          <h2 className="section-title">Diverse Skills To Build Solutions</h2>
          <p className="section-subtitle">
            Languages, web technologies, databases, developer tools, and core computer science subjects.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter technical skills">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Categories
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="services-bento">
          {visibleCategories.map((category) => (
            <article key={category.id} className="card">
              <span className="subsection-label">{category.items.length} Skills</span>
              <h3 className="bento-card-title">{category.label}</h3>
              <div className="chip-list">
                {category.items.map((item) => (
                  <span key={item} className="chip chip-mint">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
