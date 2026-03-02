import Link from 'next/link';
import type { CategoryObject } from '@/types';

interface CategoryBadgeProps {
  category: CategoryObject;
  size?: 'sm' | 'md' | 'lg';
}

export default function CategoryBadge({
  category,
  size = 'md',
}: CategoryBadgeProps) {
  const sizeClasses = {
    sm: 'px-2.5 py-0.5 text-[10px]',
    md: 'px-3 py-1 text-xs',
    lg: 'px-4 py-1.5 text-sm',
  };

  return (
    <Link
      href={`/categories/${category.slug}`}
      className={`inline-block ${sizeClasses[size]} font-bold uppercase tracking-wider bg-accent/10 text-accent-700 hover:bg-accent hover:text-dark-700 rounded-full transition-all duration-200`}
    >
      {category.metadata?.name || category.title}
    </Link>
  );
}