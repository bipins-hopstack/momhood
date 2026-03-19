interface CategoryBadgeProps {
  category: 'pregnancy' | 'new-mom' | 'toddler' | 'working-mom' | 'self-care';
}

const categoryConfig = {
  pregnancy: { bg: 'bg-pregnancy', text: 'text-pregnancy-text', label: 'Pregnancy' },
  'new-mom': { bg: 'bg-new-mom', text: 'text-new-mom-text', label: 'New Mom' },
  toddler: { bg: 'bg-toddler', text: 'text-toddler-text', label: 'Toddler' },
  'working-mom': { bg: 'bg-working-mom', text: 'text-working-mom-text', label: 'Working Mom' },
  'self-care': { bg: 'bg-self-care', text: 'text-self-care-text', label: 'Self-Care' },
};

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const config = categoryConfig[category];
  return (
    <span className={`inline-block ${config.bg} ${config.text} px-3 py-1 rounded-badge text-xs font-semibold label uppercase`}>
      {config.label}
    </span>
  );
}
