export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CategoryObject extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
  };
}

export interface AuthorObject extends CosmicObject {
  type: 'authors';
  metadata: {
    name?: string;
    bio?: string;
    avatar?: {
      url: string;
      imgix_url: string;
    };
    twitter_handle?: string;
  };
}

export interface ArticleObject extends CosmicObject {
  type: 'articles';
  metadata: {
    headline?: string;
    excerpt?: string;
    content?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    author?: AuthorObject;
    category?: CategoryObject;
    status_tag?: string | { key: string; value: string };
  };
}

export type StatusTag = 'published' | 'draft' | 'archived';

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}