import { type TalkPage } from '../interfaces/talk';
import { type TalkPresentation } from '../interfaces/event';
import { HOME_URL } from './constants';
import CONTENT_LINKS, { SEE_ALSO_LINKS } from './content-links';

export const TALK_MAPPING: Record<string, TalkPage> = {
  DATA_MORPH: {
    talk: {
      contentClass: 'talk',
      format: 'story-driven',
      level: 'intermediate',
      title: 'Data Morph: A Cautionary Tale of Summary Statistics',
      coverImage: CONTENT_LINKS.DATA_MORPH_ARTICLE.image,
      description: [
        `Statistics do not come intuitively to humans; they always try to find simple ways to
        describe complex things. Given a complex dataset, they may feel tempted to use simple
        summary statistics like the mean, median, or standard deviation to describe it. However,
        these numbers are not a replacement for visualizing the distribution.`,
        `To illustrate this fact, researchers have generated many datasets that are very different
        visually, but share the same summary statistics. In this talk, I will discuss
        [Data Morph](/data-morph/), an open source package that builds on
        previous research using simulated annealing to perturb an arbitrary input dataset into a
        variety of shapes, while preserving the mean, standard deviation, and correlation to
        multiple decimal points. I will showcase how it works, discuss the challenges faced during
        development, and explore the limitations of this approach.`,
      ],
      slidesLink: `${HOME_URL}/data-morph-talk/`,
      duration: '30 minutes',
      slug: 'data-morph-a-cautionary-tale-of-summary-statistics',
    },
    seeAlso: {
      title: 'Data Morph: Moving Beyond the Datasaurus Dozen',
      slug: CONTENT_LINKS.DATA_MORPH_ARTICLE.link,
      contentClass: CONTENT_LINKS.DATA_MORPH_ARTICLE.contentClass,
    },
    relatedContent: [
      CONTENT_LINKS.DATA_MORPH_ARTICLE,
      CONTENT_LINKS.EVENTS,
      CONTENT_LINKS.INTERVIEWS,
      CONTENT_LINKS.TRAVEL_BLOG,
    ],
    reviews: [
      {
        text: `[A] fun presentation about building a package for educational purposes and how
        difficult it can be to reuse research code. It really spoke to my statistician's heart.`,
        author: 'Magdalena',
        source:
          'https://www.linkedin.com/posts/magdalena-nowak-ds_pycon-pyconpl-python-activity-7237343895930458114-KyI_/',
        location: 'PyCon Poland 2024',
      },
      {
        text: `Best talk in PyCon 2025. Supercool demonstration, nice slides, clear speech and inspiring. Thank you!`,
        author: 'Brynjar Morka Mæhlum',
        location: 'PyCon Italia 2025',
        rating: 5,
      },
      {
        text: `Brava! I appreciated attending your presentation and the content.`,
        author: 'Robin',
        location: 'PyCon Italia 2025',
        rating: 5,
      },
      {
        text: `Important, useful, light, fun. What's not to like?`,
        author: 'Tiago',
        location: 'PyCon Portugal 2025',
        rating: 5,
      },
      {
        text: 'The examples showing how summary statistics can be misleading are amazing!',
        author: 'Anže',
        location: 'PyCon Portugal 2025',
        rating: 5,
      },
      {
        text: `It's a nice talk because it's “easy” to feel engaged because of the pictures and animations you're including.`,
        location: 'PyCon Portugal 2025',
        rating: 5,
      },
      {
        text: `[I liked] the storytelling, the rhythm and tone, and of course, the content.`,
        location: 'PyCon Portugal 2025',
        rating: 5,
      },
      {
        text: `I never heard about this tool before, so nice!`,
        author: 'Rui',
        location: 'PyCon Portugal 2025',
        rating: 5,
      },
      {
        text: `Good presentation structure and great visual aids in the slides. Also good speaking skills. A pleasure to listen to.`,
        location: 'PyCon Portugal 2025',
        rating: 5,
      },
      {
        text: `I loved the walkthrough and the concept of the talk.`,
        location: 'PyCon India 2025',
        rating: 5,
      },
      {
        text: `As someone who is a strong proponent of personal, fun projects, this was exactly in my alley! Great talk!`,
        location: 'PyCon India 2025',
        rating: 5,
      },
      {
        text: `Great and stylish project (Data Morph)`,
        author: 'P',
        location: 'PyCon Greece 2026',
        rating: 5,
      },
      {
        text: `The speaker's energy was super! And the speech was really interesting!`,
        location: 'PyCon Greece 2026',
        rating: 5,
      },
      {
        text: `Great rhythm while talking. Really enjoyed it!!!`,
        location: 'PyCon Greece 2026',
        rating: 5,
      },
      {
        text: `Totally new topic for me and something I hadn't considered at all. Really enjoyed it and can't think of anything to improve it.`,
        location: 'PyCon Greece 2026',
        rating: 5,
      },
      {
        text: `Amazing speech style, speech content and energy!`,
        location: 'PyCon Greece 2026',
        rating: 5,
      },
      {
        text: `Thank you for the talk it was fantastic; I'm a senior in stats at Harvard and I can definitely see using this and contributing to it (will show to my professor)`,
        location: 'ODSC West 2024',
      },
      {
        text: 'I enjoyed your talk. I thought it was the most creative and innovative talk of the conference',
        location: 'PyCon Poland 2024',
      },
      {
        text: `I used to teach and I can definitely see the value in [Data Morph] as a teaching tool`,
        location: 'PyCon Estonia 2024',
      },
    ],
  },
  GETTING_STARTED_IN_OPEN_SOURCE: {
    talk: {
      contentClass: 'talk',
      format: 'practical guide',
      level: 'all levels',
      title: 'Getting Started with Open Source Contributions',
      coverImage: {
        src: `${HOME_URL}/getting-started-with-open-source-talk/images/cover.jpeg`,
        width: 1200,
        height: 800,
        alt: 'A guide to getting started with open source contributions.',
      },
      description: [
        `The open source community is all about giving back and learning from one another. No matter
        how small, every contribution is valuable. And everyone can contribute something with a
        little bit of help. The hardest part is finding something to work on that fits your interests
        and skills.`,
        `In this talk, I will provide five ways that I used to get started contributing to different
        open source projects. I also share some guidance on selecting projects to contribute to and
        how to set yourself up for success. Get ready to start your open source journey!`,
      ],
      slidesLink: `${HOME_URL}/getting-started-with-open-source-talk/`,
      duration: '30 minutes',
      slug: 'getting-started-with-open-source-contributions',
    },
    seeAlso: SEE_ALSO_LINKS.GET_STARTED_IN_OPEN_SOURCE_ARTICLE,
    relatedContent: [
      CONTENT_LINKS.OPEN_SOURCE_ARTICLES,
      CONTENT_LINKS.EVENTS,
      CONTENT_LINKS.INTERVIEWS,
      CONTENT_LINKS.TRAVEL_BLOG,
    ],
    reviews: [
      {
        text: `It was one of the best talks I have attended in a long time 😎 Practical and insightful.`,
        author: 'Johnny',
        location: 'PyCon Italia 2024',
        source:
          'https://www.linkedin.com/posts/johnnybreen_pyconitalia-share-7200012412517761024-ykIo/',
      },
      {
        text: `Stefanie's talk was perfect for newcomers, and a good reminder for the rest of us.
        [...] There are really a lot of great tips from Stefanie in this talk. [...] I've been in the
        open source community for a long time, I forgot the beginner's mindset of how to get started
        contributing to open source. From now on, if anyone asked me how to get started, I would
        just tell them to watch Stefanie's talk.`,
        author: 'Mariatta',
        source: 'https://mariatta.ca/posts/pycascades-2026-recap/',
        location: 'PyCascades 2026',
      },
      {
        text: `Love the structure, 5 steps to evaluate a potential project, 5 steps for a task, etc[.] Also[,] the examples are very actionable. Can't wait to see if I can use your tips to find a way to start contributing to the projects I use daily. Also[,] the examples from your own work help to understand what you mean every step of the talk. Great talk!`,
        location: 'PyCon France 2024',
      },
      {
        text: `Thank you for your talk on Open Source Contributions at PyCon Japan! It was easy to
        follow and inspiring.`,
        author: 'Haruka',
        source:
          'https://www.linkedin.com/feed/update/urn:li:activity:7239241217782272001?commentUrn=urn%3Ali%3Acomment%3A%28activity%3A7239241217782272001%2C7247336564479942656%29&dashCommentUrn=urn%3Ali%3Afsd_comment%3A%287247336564479942656%2Curn%3Ali%3Aactivity%3A7239241217782272001%29',
        location: 'PyCon Japan 2024',
      },
    ],
    recording: {
      title: 'Recording from PyCon Australia 2024',
      link: 'https://www.youtube.com/watch?v=GSSJDvltHt8',
    },
  },
  AST_KEYNOTE: {
    talk: {
      contentClass: 'talk',
      subclass: 'keynote',
      format: 'walkthrough',
      level: 'advanced',
      title: 'Build Your Own (Simple) Static Code Analyzer',
      coverImage: {
        src: `${HOME_URL}/build-your-own-simple-static-code-analyzer-talk/media/traversal-animation.gif`,
        width: 1368,
        height: 1079,
        alt: 'Animation of AST traversal in Python on a simple module with a class and two methods.',
      },
      description: [
        `Code reviewers often face significant cognitive load. Depending on the project, they must
        scrutinize the implementation, check that the code adheres to conventions &ndash; such as
        using the latest syntax and language constructs &ndash; verify that the code is properly
        documented, and much more. When performed manually, these code-quality checks can easily
        monopolize the reviewer's time. As a result, it is a key priority to offload as many tasks
        as possible onto static code analysis tools &ndash; like linters and formatters &ndash; so
        the reviewer can focus on the implementation itself.`,
        `How do these tools work, and how could you build one of your own to enforce conventions
        specific to your codebase? In this keynote, I will walk you through the process of creating
        a simple static code analyzer in Python using a data structure called an abstract syntax
        tree, which represents your code's structure and allows you to access its components in
        order to perform checks.`,
      ],
      slidesLink: `${HOME_URL}/build-your-own-simple-static-code-analyzer-talk/`,
      duration: '55 minutes',
      slug: 'build-your-own-(simple)-static-code-analyzer',
    },
    seeAlso: {
      title: 'Process, Analyze, and Transform Python Code with ASTs',
      slug: CONTENT_LINKS.AST_WORKSHOP.link,
      contentClass: CONTENT_LINKS.AST_WORKSHOP.contentClass,
    },
    relatedContent: [
      CONTENT_LINKS.AST_WORKSHOP,
      CONTENT_LINKS.EVENTS,
      CONTENT_LINKS.INTERVIEWS,
      CONTENT_LINKS.TRAVEL_BLOG,
    ],
    reviews: [
      {
        text: `Clear, precise, good flow, good pace`,
        location: 'PyCon Italia 2026',
        rating: 5,
      },
      {
        text: `I've modified a flake8 plugins before but didn't really understand it. Now I have a much better understanding, thank you!`,
        location: 'PyCon Italia 2026',
        rating: 5,
      },
      {
        text: `I really enjoyed it and loved the session! You broke it down in a really clear way!`,
        location: 'PyCon Italia 2026',
      },
      {
        text: `Really cool talk! The topic was super interesting! It was interesting to discover out what you can do with AST.`,
        author: 'Ava',
        location: 'PyCon Italia 2026',
      },
    ],
  },
};

const TALK_PAGES: TalkPage[] = Object.values(TALK_MAPPING);
export default TALK_PAGES;

export const TALKS: Record<string, TalkPresentation> = Object.entries(TALK_MAPPING).reduce(
  (accum, [key, talkCard]) => ({
    ...accum,
    [key]: {
      contentClass: talkCard.talk.contentClass,
      title: talkCard.talk.title,
      link: `/talks/${talkCard.talk.slug}`,
      subclass: talkCard.talk.subclass,
    },
  }),
  {},
);

export const TALK_PAGE_MAPPING: Record<string, TalkPage> = TALK_PAGES.reduce(
  (accum, page) => ({ ...accum, [page.talk.slug]: page }),
  {},
);
