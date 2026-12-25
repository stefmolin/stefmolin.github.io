import type SEOImage from './seo-image';

export default interface EducationalContent {
  contentClass: 'talk' | 'workshop';
  level: 'all levels' | 'beginner' | 'intermediate' | 'advanced';
  title: string;
  subtitle?: string;
  coverImage: SEOImage;
  duration: string;
  description: string[];
  link: string;
  repo: string;
}
