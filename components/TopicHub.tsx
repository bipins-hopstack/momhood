import Link from 'next/link';

const topicChips = [
  { id: 'pregnancy', label: 'Pregnancy', icon: '🤰' },
  { id: 'newborn', label: 'Newborn Care', icon: '👶' },
  { id: 'toddler', label: 'Toddler Tips', icon: '🚶' },
  { id: 'working-mom', label: 'Working Mom', icon: '💼' },
  { id: 'self-care', label: 'Self-Care', icon: '🧘' },
  { id: 'nutrition', label: 'Nutrition', icon: '🥗' },
  { id: 'mental-health', label: 'Mental Health', icon: '🧠' },
  { id: 'baby-gear', label: 'Baby Gear Reviews', icon: '🛏️' },
];

export function TopicHub() {
  const getCategoryUrl = (id: string) => {
    const categoryMap: Record<string, string> = {
      pregnancy: '/category/pregnancy',
      newborn: '/category/new-mom',
      toddler: '/category/toddler',
      'working-mom': '/category/working-mom',
      'self-care': '/category/self-care',
      nutrition: '/category/nutrition',
      'mental-health': '/category/mental-health',
      'baby-gear': '/category/baby-gear',
    };
    return categoryMap[id] || '/blog';
  };

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-container mx-auto px-4 md:px-6">
        <h2 className="font-display font-bold text-h2 text-text-dark mb-8 text-center">
          Explore by Topic
        </h2>

        {/* Mobile: Horizontal Scroll */}
        <div className="md:hidden overflow-x-auto pb-2 -mx-4 px-4">
          <div className="flex gap-3 min-w-full">
            {topicChips.map((chip) => (
              <Link
                key={chip.id}
                href={getCategoryUrl(chip.id)}
                className="flex-shrink-0 px-4 py-2 bg-bg-soft rounded-full text-center whitespace-nowrap hover:bg-secondary transition"
              >
                <span className="mr-2">{chip.icon}</span>
                <span className="text-sm font-semibold text-text-dark">{chip.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid grid-cols-4 gap-6">
          {topicChips.map((chip) => (
            <Link
              key={chip.id}
              href={getCategoryUrl(chip.id)}
              className="p-6 bg-bg-soft rounded-card text-center hover:shadow-card hover:bg-secondary transition group"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition">{chip.icon}</div>
              <h3 className="font-semibold text-text-dark group-hover:text-primary transition">
                {chip.label}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
