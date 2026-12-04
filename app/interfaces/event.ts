import type MapLocation from './map-location';
import { type AnnotatedLocation } from './map-location';
import type Talk from './talk';
import type Workshop from './workshop';

export type ConferenceLocation = AnnotatedLocation<string[]>;

export interface Event {
  name: string;
  location: MapLocation;
  virtual: boolean;
  eventClass: 'conference' | 'meetup' | 'podcast';
}

interface BasePresentation {
  title: string;
  link: string;
}

export interface TalkPresentation extends BasePresentation {
  contentClass: Talk['contentClass'];
  subclass?: Talk['subclass'];
}

interface PanelPresentation extends BasePresentation {
  contentClass: 'panel';
  subclass: 'moderator' | 'panelist';
}

interface OtherPresentation extends BasePresentation {
  contentClass: 'book signing' | 'podcast' | 'sprint' | Workshop['contentClass'];
  subclass?: never;
}

export type Presentation = TalkPresentation | PanelPresentation | OtherPresentation;

export interface LivePresentation {
  presentation: Presentation;
  event: Event & { link?: string };
  date: string;
  time?: string;
}
export interface LivePodcast {
  presentation: Presentation;
  event: Omit<Event, 'location'> & { location?: MapLocation };
  date: string;
  time: string;
}

export type ConferencePresentation = AnnotatedLocation<LivePresentation[]>;
