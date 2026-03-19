// Utilities for Momhood blog

export const categories = {
  pregnancy: { label: 'Pregnancy', color: 'bg-pregnancy', textColor: 'text-pregnancy-text' },
  'new-mom': { label: 'New Mom', color: 'bg-new-mom', textColor: 'text-new-mom-text' },
  toddler: { label: 'Toddler', color: 'bg-toddler', textColor: 'text-toddler-text' },
  'working-mom': { label: 'Working Mom', color: 'bg-working-mom', textColor: 'text-working-mom-text' },
};

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function calculateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-');
}
