/** Public content contracts. A future CMS can supply these records unchanged. */
export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcSet?: string;
}

export type ProjectCategory = 'Residential' | 'Commercial' | 'Industrial';
export type Category = 'All work' | ProjectCategory;

export interface Project {
  id: string;
  category: ProjectCategory;
  title: string;
  description: string;
  cover: ImageAsset;
  images: ImageAsset[];
  published: boolean;
  order: number;
}

export interface Client {
  id: string;
  name: string;
  /** Verified company destination; omit when the business cannot be identified. */
  website?: string;
  /** Optional uploaded logo; names remain the accessible fallback. */
  logo?: ImageAsset;
  displayName: string;
  descriptor?: string;
  wordmark: 'serif' | 'italic' | 'sans' | 'boxed';
  published: boolean;
  order: number;
}
