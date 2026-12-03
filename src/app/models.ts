export interface Article {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  content: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTime: number;
  featured: boolean;
  tags: string[];
}

export interface Category {
  slug: string;
  name: string;
  description: string;
}
