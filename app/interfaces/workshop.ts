import type EducationalContent from './educational-content';
import type RelatedContentLink from './related-content';
import type Review from './review';

export default interface Workshop extends Required<EducationalContent> {
  contentClass: 'workshop';
  outline: Record<string, string>;
  repo: string;
}

export interface WorkshopPage {
  workshop: Workshop;
  reviews?: Review[];
  relatedContent: RelatedContentLink[];
}
