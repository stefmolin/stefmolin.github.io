import CONTENT_LINKS from '../../data/content-links';
import TALK_PAGES from '../../data/talks';
import PresentationListing from '../../components/presentations/presentation-listing';
import PresentationPreview from '../../components/presentations/presentation-preview';
import { type TalkPage } from '../../interfaces/talk';

export default function Talks() {
  return (
    <PresentationListing
      contentClass="talk"
      description={
        'A complete listing of conference talks developed by Stefanie Molin with links to all materials.'
      }
      generatePreview={({ talk, seeAlso }: TalkPage) => (
        <PresentationPreview
          key={talk.title}
          slug={talk.repo}
          contentClass={talk.contentClass}
          title={talk.title}
          coverImage={talk.coverImage}
          description={talk.description}
          duration={talk.subclass != null ? `${talk.duration} (${talk.subclass})` : talk.duration}
          seeAlso={seeAlso}
        />
      )}
      pages={TALK_PAGES}
      pageTitle="Talks"
      pageSubtitle="A listing of my conference talks."
      seoImage={CONTENT_LINKS.TALKS.image}
      seoImageAltTextFallback="Conference talks developed by Stefanie Molin."
    />
  );
}
