import classNames from 'classnames';
import dedent from 'dedent';
import { NextSeo } from 'next-seo';
import Container from '../../components/sections/container';
import Layout from '../../components/page-layout/layout';
import EvenlySpacedSections from '../../components/sections/evenly-spaced-sections';
import SectionSeparator from '../../components/dividers/section-separator';
import RelatedContentSection from '../../components/related-content/related-content';
import ReviewsSection from '../../components/reviews/reviews-section';
import { TALK_PAGE_MAPPING } from '../../data/talks';
import { getImageLink } from '../../lib/images';
import TalkHeader from '../../components/talks/talk-header';
import TalkMap from '../../components/talks/talk-map';
import TalkSummary from '../../components/talks/talk-summary';

export default function TalkPage({ talkKey }: { talkKey: string }) {
  const { talk, reviews, relatedContent } = TALK_PAGE_MAPPING[talkKey];
  const talkCoverImage = talk.coverImage;

  const sectionHeaderClassName = 'text-2xl sm:text-3xl md:text-4xl mb-5 text-center sm:text-left';
  const separatorClassName = '-mx-2 sm:mx-auto';

  return (
    <Layout>
      <Container>
        <NextSeo
          title={talk.title}
          description={dedent`${talk.description[0]}`
            .replaceAll('\n', ' ')
            .replaceAll('&ndash;', '-')}
          openGraph={{
            images: [
              {
                url: getImageLink(talkCoverImage.src),
                width: talkCoverImage.width,
                height: talkCoverImage.height,
                alt: talk.title,
              },
            ],
          }}
        />
        <div className="mb-20 max-w-5xl mx-auto">
          <TalkHeader talk={talk} />
          <SectionSeparator className={classNames('my-3', separatorClassName)} />
          <TalkSummary talk={talk} />
          <SectionSeparator className={classNames('my-5', separatorClassName)} />
          <EvenlySpacedSections className={classNames('my-10', separatorClassName)}>
            <TalkMap talk={talk} />
            {reviews != null ? (
              <ReviewsSection
                reviews={reviews}
                cardSize={reviews.map(({ text }) => text.length).some((x) => x > 120) ? 'sm' : 'xs'}
                titleClassName={sectionHeaderClassName}
              />
            ) : null}
            <RelatedContentSection
              relatedContent={relatedContent}
              titleClassName={sectionHeaderClassName}
            />
          </EvenlySpacedSections>
        </div>
      </Container>
    </Layout>
  );
}
type Params = {
  params: {
    talk: string;
  };
};

export const getStaticProps = async ({ params }: Params) => {
  return { props: { talkKey: params.talk } };
};

export async function getStaticPaths() {
  return {
    paths: Object.keys(TALK_PAGE_MAPPING).map((talk) => ({ params: { talk } })),
    fallback: false,
  };
}
