import { faGithub } from '@fortawesome/free-brands-svg-icons';
import {
  faHandHoldingHeart,
  faHeart,
  faPodcast,
  faUserPlus,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { NextSeo } from 'next-seo';
import Link from 'next/link';
import SectionSeparator from '../components/dividers/section-separator';
import ExternalLink from '../components/links/external-link';
import Layout from '../components/page-layout/layout';
import CollapsibleSection from '../components/sections/collapsible-section';
import Container from '../components/sections/container';
import {
  BLUESKY_PROFILE,
  GITHUB_PROFILE,
  LINKEDIN_PROFILE,
  TWITTER_PROFILE,
} from '../data/constants';
import { LIVE_EVENTS } from '../data/events';
import { type LivePresentation } from '../interfaces/event';
import {
  getYearCounts,
  getCountryCounts,
  getContentClassCounts,
  getConferenceCounts,
} from '../lib/events';
import { useCompletedSessions } from '../lib/hooks/date-filtered-sessions';

const SubHeader = ({ title }: { title: string }) => (
  <h2 className="text-2xl text-center md:text-left">{title}</h2>
);
interface LinkSectionProps {
  title: React.ReactNode;
  links: React.ReactNode[];
}

const LinkSection = ({ links, title }: LinkSectionProps) => (
  <div className="space-y-4">
    {title}
    <ul className="md:pl-5 space-y-5 sm:space-y-2">
      {links.map((link, index) => (
        <li
          key={index}
          className={classNames(
            'flex flex-col sm:flex-row w-full',
            'items-center justify-center sm:justify-start',
            'text-center sm:text-left',
            'gap-x-2',
          )}
        >
          {link}
        </li>
      ))}
    </ul>
  </div>
);

export default function SayThanks() {
  const pastSessions = useCompletedSessions(LIVE_EVENTS).filter(
    (x) => x.event.eventClass === 'conference',
  ) as LivePresentation[];
  const { talk: totalTalks, workshop: totalWorkshops } = getContentClassCounts(pastSessions);
  const totalPresentations = (totalTalks || 0) + (totalWorkshops || 0);

  const totalCountries = Object.keys(getCountryCounts(pastSessions)).length;

  const underlinedLinkClassName =
    'py-px underline font-bold decoration-yellow-400 hover:text-slate-700';
  return (
    <Layout>
      <NextSeo
        title="Say Thanks"
        description={
          "Has Stefanie Molin's content been helpful to you? Here are some ways to let her know."
        }
      />
      <Container>
        <div className="-mt-5 pb-20 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl text-center">Ways To Show Your Appreciation</h1>
          <div className="md:px-6 space-y-10 mt-7 text-lg">
            <p>
              All of my content is made during my free time outside of my full-time job. Knowing
              that the content is appreciated helps motivate me to continue making it. If my content
              has helped you in any way, please consider helping me out.
            </p>
            <div className="space-y-4">
              <SubHeader title="Nominate me as a PSF Fellow" />
              <p>
                The <b>Python Software Foundation (PSF) Fellowship</b> relies on community
                nominations. If my workshops, talks, articles, books, open source packages, or
                community work have made a positive impact on you or your team, I would be honored
                if you considered nominating me.
              </p>
              <p>
                Nominations can be submitted anytime following the{' '}
                <ExternalLink
                  className={underlinedLinkClassName}
                  href="https://www.python.org/psf/fellows/"
                >
                  PSF Fellow Membership guidelines
                </ExternalLink>{' '}
                by emailing{' '}
                <ExternalLink
                  className={underlinedLinkClassName}
                  href="mailto:psf-fellow@python.org"
                >
                  <em>psf-fellow@python.org</em>
                </ExternalLink>{' '}
                (please use <em>psf@stefaniemolin.com</em> as my contact email). If you are a PSF
                member, you can also confidentially propose me for a{' '}
                <ExternalLink
                  className={underlinedLinkClassName}
                  href="https://www.python.org/community/awards/psf-awards/"
                >
                  PSF Community Service Award
                </ExternalLink>{' '}
                by emailing{' '}
                <ExternalLink className={underlinedLinkClassName} href="mailto:psf@python.org">
                  <em>psf@python.org</em>
                </ExternalLink>
                .
              </p>
              <CollapsibleSection prompt="Quick summary you can copy or adapt for the nomination">
                <ul className="list-disc space-y-2 mt-2 ml-5">
                  <li>
                    <b>Teaching and writing:</b> Developing and delivering free hands-on workshops,
                    talks, keynotes, and technical articles since 2021, with {totalPresentations}{' '}
                    presentations ({totalWorkshops} hands-on workshops and {totalTalks}{' '}
                    talks/keynotes) across {totalCountries} countries at Python events worldwide.
                    Author of <em>Hands-On Data Analysis with Pandas</em> (1st and 2nd editions,
                    translated into Korean and Simplified Chinese).
                  </li>
                  <li>
                    <b>Organizing and volunteering:</b> Conference proposal reviewer, program
                    committee member (including 2024 PyCon Portugal team leader), and on-site
                    volunteer across 9 Python conferences (12 roles since 2024), as well as an open
                    source sprint mentor helping newcomers make their first contributions.
                  </li>
                  <li>
                    <b>Code and documentation:</b> Core developer of <code>numpydoc</code> (and
                    creator of its AST validator and pre-commit hook), creator/maintainer of
                    teaching and utility packages and pre-commit hooks (<code>data-morph</code>,{' '}
                    <code>docstringify</code>, <code>exif-stripper</code>, <code>ast-explore</code>
                    ), and contributor across the scientific Python ecosystem.
                  </li>
                </ul>
              </CollapsibleSection>
            </div>
            <SectionSeparator className="my-10 sm:hidden" />
            <LinkSection
              title={<SubHeader title="Show your support" />}
              links={[
                <>
                  <FontAwesomeIcon icon={faGithub} />
                  <span>
                    Sponsor my open source work on{' '}
                    <ExternalLink
                      className={underlinedLinkClassName}
                      href="https://github.com/sponsors/stefmolin"
                    >
                      GitHub Sponsors
                    </ExternalLink>
                    .
                  </span>
                </>,
                <>
                  <FontAwesomeIcon icon={faHandHoldingHeart} />
                  <span>
                    Send a one-time <b>tip</b> on{' '}
                    <ExternalLink
                      className={underlinedLinkClassName}
                      href="https://ko-fi.com/stefaniemolin"
                    >
                      Ko-fi
                    </ExternalLink>{' '}
                    or{' '}
                    <ExternalLink
                      className={underlinedLinkClassName}
                      href="https://www.buymeacoffee.com/stefanie.molin"
                    >
                      Buy me a coffee
                    </ExternalLink>
                    .
                  </span>
                </>,
              ]}
            />
            <SectionSeparator className="my-10 sm:hidden" />
            <LinkSection
              title={<SubHeader title="Help me grow my audience" />}
              links={[
                <>
                  <FontAwesomeIcon icon={faUserPlus} className="sm:pl-px sm:-pr-px" />
                  <span>
                    <b>Follow & share:</b> Connect with me on{' '}
                    <ExternalLink className={underlinedLinkClassName} href={BLUESKY_PROFILE}>
                      Bluesky
                    </ExternalLink>
                    ,{' '}
                    <ExternalLink className={underlinedLinkClassName} href={GITHUB_PROFILE}>
                      GitHub
                    </ExternalLink>
                    ,{' '}
                    <ExternalLink className={underlinedLinkClassName} href={LINKEDIN_PROFILE}>
                      LinkedIn
                    </ExternalLink>
                    ,{' '}
                    <ExternalLink className={underlinedLinkClassName} href={TWITTER_PROFILE}>
                      X/Twitter
                    </ExternalLink>
                    ; share my content with your friends, family, and colleagues; or{' '}
                    <Link className={underlinedLinkClassName} href="/newsletter">
                      sign up for my newsletter
                    </Link>
                    .
                  </span>
                </>,
                <>
                  <FontAwesomeIcon icon={faPodcast} />
                  <span>
                    <Link className={underlinedLinkClassName} href="/contact">
                      Invite me to speak
                    </Link>{' '}
                    at your event or be a guest on your podcast.
                  </span>
                </>,
              ]}
            />
          </div>
          <SectionSeparator className="my-10 sm:hidden" />
          <div className="text-2xl md:text-5xl sm:mt-20 flex flex-col items-center justify-center text-center tracking-tight">
            <h2 className="mb-2 sm:mb-4">Thank you for your support!</h2>
            <FontAwesomeIcon icon={faHeart} beat className="text-slate-500" />
          </div>
        </div>
      </Container>
    </Layout>
  );
}
