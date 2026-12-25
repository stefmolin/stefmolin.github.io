import {
  faCompass,
  faFileAlt,
  faMapSigns,
  faMicrophoneLines,
  faRoute,
  faSliders,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { type IconDefinition } from '@fortawesome/fontawesome-svg-core';
import DurationIndicator from '../datetime/duration-indicator';
import type Talk from '../../interfaces/talk';
import ResourceLink from '../links/resource-link';

const TALK_FORMAT_ICONS: Record<Talk['format'], IconDefinition> = {
  'practical guide': faCompass,
  'story-driven': faMapSigns,
  walkthrough: faRoute,
};

export default function TalkHeader({ talk }: { talk: Talk }) {
  const isPreview = talk.coverImage.src.includes('coming-soon');
  return (
    <>
      <h1 className="text-3xl sm:text-4xl md:text-5xl mb-2 text-center sm:text-left">
        {talk.title}
      </h1>
      <div className="flex flex-col-reverse md:flex-row items-center sm:items-start justify-between md:gap-x-2">
        <div className="flex flex-row items-center justify-center gap-x-2">
          <span>
            <FontAwesomeIcon icon={faMicrophoneLines} className="pr-1" />
            {talk.subclass ?? talk.contentClass}
          </span>
          <span>
            <FontAwesomeIcon icon={TALK_FORMAT_ICONS[talk.format]} className="pr-1" />
            {talk.format}
          </span>
        </div>
        <div className="flex flex-row items-center justify-center gap-x-2">
          <span>
            <FontAwesomeIcon icon={faSliders} className="pr-1" />
            {talk.level}
          </span>
          {!isPreview && (
            <span>
              <FontAwesomeIcon icon={faFileAlt} className="pr-1" />
              {isPreview ? (
                'slides coming soon'
              ) : (
                <ResourceLink
                  className="hover:underline text-slate-600"
                  linkClass="external"
                  resourceLink={talk.slidesLink}
                >
                  slides
                </ResourceLink>
              )}
            </span>
          )}
          <DurationIndicator
            // duration={talk.subclass != null ? `${talk.duration} (${talk.subclass})` : talk.duration}
            duration={talk.duration}
          />
        </div>
      </div>
    </>
  );
}
