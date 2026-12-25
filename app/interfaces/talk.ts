import type EducationalContent from './educational-content';
import type RelatedContentLink from './related-content';
import { type SeeAlso } from './related-content';
import type Review from './review';

export default interface Talk extends EducationalContent {
  contentClass: 'talk';
  subclass?: 'keynote' | 'lightning talk';
  format: 'practical guide' | 'story-driven' | 'walkthrough';
  slidesLink: string;
  slug: string;
}

export interface TalkPage {
  talk: Talk;
  relatedContent: RelatedContentLink[];
  seeAlso: SeeAlso;
  reviews?: Review[];
}
