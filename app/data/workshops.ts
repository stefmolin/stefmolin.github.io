import dedent from 'dedent';
import { type Presentation } from '../interfaces/event';
import { type WorkshopPage } from '../interfaces/workshop';
import CONTENT_LINKS from './content-links';

export const WORKSHOP_MAPPING: Record<string, WorkshopPage> = {
  PANDAS_WORKSHOP: {
    workshop: {
      contentClass: 'workshop',
      title: 'Introduction to Data Analysis Using Pandas',
      subtitle:
        'An introductory training designed to provide initial hands-on experience with the pandas library.',
      repo: 'pandas-workshop',
      coverImage: CONTENT_LINKS.PANDAS_WORKSHOP.image,
      link: CONTENT_LINKS.PANDAS_WORKSHOP.link,
      description: [
        `Working with data can be challenging: it often doesn't come in the best format for analysis,
      and understanding it well enough to extract insights requires both time and the skills to filter,
      aggregate, reshape, and visualize it. This session will equip you with the knowledge you need
      to effectively use pandas &ndash; a powerful library for data analysis in Python &ndash; to make
      this process easier.`,
        `Pandas makes it possible to work with tabular data and perform all parts of the analysis from
      collection and manipulation through aggregation and visualization. While most of this session
      focuses on pandas, during our discussion of visualization, we will also introduce at a high
      level Matplotlib (the library that pandas uses for its visualization features, which when used
      directly makes it possible to create custom layouts, add annotations, *etc.*) and Seaborn (another
      plotting library, which features additional plot types and the ability to visualize long-format data).`,
      ],
      duration: '3-4 hours',
      outline: {
        'Section 1: Getting Started With Pandas': `We will begin by introducing the \`Series\`, \`DataFrame\`,
      and \`Index\` classes, which are the basic building blocks of the pandas library, and showing how
      to work with them. By the end of this section, you will be able to create DataFrames and perform
      operations on them to inspect and filter the data.`,
        'Section 2: Data Wrangling': `To prepare our data for analysis, we need to perform data wrangling.
      In this section, we will learn how to clean and reformat data (*e.g.*, renaming columns and fixing
      data type mismatches), restructure/reshape it, and enrich it (*e.g.*, discretizing columns,
      calculating aggregations, and combining data sources).`,
        'Section 3: Data Visualization': `The human brain excels at finding patterns in visual
      representations of the data; so in this section, we will learn how to visualize data using
      pandas along with the Matplotlib and Seaborn libraries for additional features. We will create
      a variety of visualizations that will help us better understand our data.`,
      },
      level: 'beginner',
    },
    reviews: [
      {
        text: `I had the pleasure of attending this workshop at PyCon Portugal, and it was an
        excellent presentation! The hands-on approach and clear explanations made it easy to follow,
        even for those new to data analysis. Highly recommended to anyone looking to get started
        with Pandas! 👏`,
        author: 'João Sousa (via LinkedIn)',
        source:
          'https://www.linkedin.com/feed/update/urn:li:activity:7249380559787802624?commentUrn=urn%3Ali%3Acomment%3A%28activity%3A7249380559787802624%2C7253478263811923969%29&dashCommentUrn=urn%3Ali%3Afsd_comment%3A%287253478263811923969%2Curn%3Ali%3Aactivity%3A7249380559787802624%29',
        location: 'PyCon PT 2024',
      },
      {
        text: 'Perfect balance between theory and practice.',
        location: 'PyCon PT 2024',
        rating: 5,
      },
      {
        text: 'By far one of the best workshops at the conference.',
        location: 'PyCon PL 2024',
      },
      {
        text: `In the first tutorial days of #EuroSciPy2023, [@StefanieMolin](https://x.com/StefanieMolin)
        gave an outstanding introduction to data analysis using pandas.`,
        author: 'EuroSciPy (@EuroSciPy)',
        source: 'https://x.com/EuroSciPy/status/1691349804595523584?s=20',
      },
      {
        text: 'Thank you so much for your great workshop on Pandas in Cardiff!',
        location: 'PyCon UK 2022',
      },
      {
        text: 'Thank you again for my favorite workshop so far at ODSC West.',
        location: 'ODSC West 2021',
      },
      {
        text: dedent`10 Best pandas Courses to Take in 2024 (#8)

        Looking to learn through hands-on experience with Jupyter notebooks and exercises as you go?
        If so, Stefanie Molin's Pandas Workshop is the perfect fit for you! This course has been
        delivered at \[several\] different conferences and is completely **free**.`,
        author: 'Elham (Class Central)',
        source: 'https://www.classcentral.com/report/best-pandas-courses/#anchor-8',
      },
      {
        text: dedent`Two chapters in, and here's what made it click:

        → Real datasets — NYC taxi trips, flight records, meteorite landings. Not toy data.

        → Progressive structure — it doesn't dump everything on you. Series first, then DataFrames,
        then filtering.

        → You practice as you learn — not "watch first, try later."`,
        author: 'Devika Santhosh (via LinkedIn)',
        source:
          'https://www.linkedin.com/posts/devika-santhosh04_github-stefmolinpandas-workshop-an-introductory-activity-7441838881735430144-DWVa',
      },
    ],
    relatedContent: [
      CONTENT_LINKS.DATA_VIZ_WORKSHOP,
      CONTENT_LINKS.DATA_SCIENCE_ARTICLES,
      CONTENT_LINKS.PIVOT_AND_PLOT_WITH_PANDAS_ARTICLE,
      CONTENT_LINKS.PANDAS_BOOK,
      CONTENT_LINKS.EVENTS,
      CONTENT_LINKS.INTERVIEWS,
      CONTENT_LINKS.TRAVEL_BLOG,
    ],
  },
  PYTHON_DATA_VIZ_WORKSHOP: {
    workshop: {
      contentClass: 'workshop',
      title: 'Beyond the Basics: Data Visualization in Python',
      subtitle:
        'A workshop on creating static, animated, and interactive data visualizations in Python.',
      repo: 'python-data-viz-workshop',
      coverImage: CONTENT_LINKS.DATA_VIZ_WORKSHOP.image,
      link: CONTENT_LINKS.DATA_VIZ_WORKSHOP.link,
      description: [
        `The human brain excels at finding patterns in visual representations, which is why data
      visualizations are essential to any analysis. Done right, they bridge the gap between those
      analyzing the data and those consuming the analysis. However, learning to create impactful,
      aesthetically-pleasing visualizations can often be challenging. This session will equip you
      with the skills to make customized visualizations for your data using Python.`,
        `While there are many plotting libraries to choose from, the prolific Matplotlib library is
      always a great place to start. Since various Python data science libraries utilize Matplotlib
      under the hood, familiarity with Matplotlib itself gives you the flexibility to fine tune the
      resulting visualizations (*e.g.*, add annotations, animate, *etc.*). This session will also introduce
      interactive visualizations using HoloViz, which provides a higher-level plotting API capable of
      using Matplotlib and Bokeh (a Python library for generating interactive, JavaScript-powered
      visualizations) under the hood.`,
      ],
      duration: '4-6 hours',
      outline: {
        'Section 1: Getting Started With Matplotlib': `We will begin by familiarizing ourselves with
        Matplotlib. Moving beyond the default options, we will explore how to customize various aspects
        of our visualizations. By the end of this section, you will be able to generate plots using
        the Matplotlib API directly, as well as customize the plots that libraries like pandas and
        Seaborn create for you.`,
        'Section 2: Moving Beyond Static Visualizations': `Static visualizations are limited in how
        much information they can show. To move beyond these limitations, we can create animated
        and/or interactive visualizations. Animations make it possible for our visualizations to
        tell a story through movement of the plot components (*e.g.*, bars, points, lines).
        Interactivity makes it possible to explore the data visually by hiding and displaying
        information based on user interest. In this section, we will focus on creating animated
        visualizations using Matplotlib before moving on to create interactive visualizations in the
        next section.`,
        'Section 3: Building Interactive Visualizations for Data Exploration': `When exploring our
        data, interactive visualizations can provide the most value. Without having to create multiple
        iterations of the same plot, we can use mouse actions (*e.g.*, click, hover, zoom, *etc.*) to
        explore different aspects and subsets of the data. In this section, we will learn how to use
        a few of the libraries in the HoloViz ecosystem to create interactive visualizations for
        exploring our data utilizing the Bokeh backend.`,
      },
      level: 'intermediate',
    },
    reviews: [
      {
        text: `[@PyConPT](https://x.com/PyConPT) was lovely: thanks to all. My highlight?
        [@StefanieMolin](https://x.com/StefanieMolin)'s workshop on data viz: it unlocked my
        understanding of Matplotlib's fundamentals. If you have the chance, don't miss it!`,
        author: 'Tiago Montes (@setnomt)',
        source: 'https://x.com/setnomt/status/1700797943245078673?s=20',
        location: 'PyCon PT 2023',
      },
      {
        text: `Learning a lot about data visualization beyond the basics at #odsc. Thx to
        [@StefanieMolin](https://x.com/StefanieMolin) for this great workshop and the awesome examples.`,
        author: 'mobileLarson (@mobileLarson)',
        source: 'https://x.com/mobileLarson/status/1537052051259146241?s=20',
        location: 'ODSC Europe 2022',
      },
      {
        text: 'So well structured and planned. I learned new things. Well done 👏🏼👏🏼',
        author: 'Patrícia',
        location: 'Python Brasil 2025',
        rating: 5,
      },
      {
        text: `[H]uge thanks to [@StefanieMolin](https://x.com/StefanieMolin) for the great workshop
        on #dataviz w/ #pandas, #matplotlib, #pyplot and #holoviz and for the very kind gift 😍 to
        better code!`,
        author: 'Sho (@shoyip)',
        source: 'https://x.com/shoyip/status/1534060759516385281?s=20',
        location: 'PyCon IT 2022',
      },
      {
        text: `Great tutorial on matplotlib today by
        [@stefaniemolin.com](https://bsky.app/profile/did:plc:3yg2ptrzdcvj7gvnz53f7zyf) at
        [@euroscipy.bsky.social](https://bsky.app/profile/did:plc:rh7wc5osipikrzthvwwynoyn) 2025.`,
        author: 'Gert-Ludwig Ingold (@glingold.bsky.social)',
        source: 'https://bsky.app/profile/glingold.bsky.social/post/3lwowrcsjr223',
        location: 'EuroSciPy 2025',
      },
      {
        text: 'Thanks again for the comprehensive material and input/examples to explore!',
        location: 'PyCon IT 2023',
      },
      {
        text: `I liked how you used [functional programming] to create a partial function that
        updates a graph for every frame. [...] Thanks for making your slides open.`,
        location: 'PyCon Colombia 2024',
      },
      {
        text: `I've made contributions to matplotlib in the past, and I learned some things.`,
        location: 'EuroSciPy 2025',
      },
      {
        text: 'Thank you. It was amazing!',
        location: 'Python Brasil 2025',
      },
      {
        text: 'Me gustó mucho &ndash; estuvo muy chévere!',
        location: 'PyCon Colombia 2024',
      },
    ],
    relatedContent: [
      CONTENT_LINKS.PANDAS_WORKSHOP,
      CONTENT_LINKS.PANDAS_BOOK,
      CONTENT_LINKS.PIVOT_AND_PLOT_WITH_PANDAS_ARTICLE,
      CONTENT_LINKS.DATA_VIZ_ARTICLES,
      CONTENT_LINKS.EVENTS,
      CONTENT_LINKS.INTERVIEWS,
      CONTENT_LINKS.TRAVEL_BLOG,
    ],
  },
  PRE_COMMIT_WORKSHOP: {
    workshop: {
      contentClass: 'workshop',
      title: '(Pre-)Commit to Better Code',
      subtitle: 'A workshop on building and using pre-commit hooks to help maintain code quality.',
      repo: 'pre-commit-workshop',
      coverImage: CONTENT_LINKS.PRE_COMMIT_WORKSHOP.image,
      link: CONTENT_LINKS.PRE_COMMIT_WORKSHOP.link,
      description: [
        `Maintaining code quality can be challenging, no matter the size of your project or number of
        contributors. Different team members may have different opinions on code styling and
        preferences for code structure, while solo contributors might find themselves spending a
        considerable amount of time making sure the code conforms to accepted conventions. However,
        manually inspecting and fixing issues in files is both tedious and error-prone. As such,
        computers are much more suited to this task than humans. Pre-commit hooks are a great way to
        have a computer handle this for you.`,
        `Pre-commit hooks are code checks that run whenever you attempt to commit your changes with
        Git. They can detect and, in some cases, automatically correct code-quality issues
        *before* they make it to your codebase. In this tutorial, you will learn how to install and
        configure pre-commit hooks for your repository to ensure that only code that passes your
        checks makes it into your codebase. We will also explore how to build custom pre-commit
        hooks for novel use cases.`,
      ],
      duration: '2-3 hours',
      outline: {
        'Section 1: Setting Up Pre-Commit Hooks': `After laying the foundation with an overview of
        Git hooks, we will discuss the use cases for hooks at the pre-commit stage (called pre-commit
        hooks), as well as a high-level explanation of how to set them up without any external tools.
        We will then introduce the \`pre-commit\` tool and disambiguate it from pre-commit hooks, before
        commencing a detailed walkthrough of the pre-commit hooks setup process when using \`pre-commit\`.`,
        'Section 2: Creating a Pre-Commit Hook': `While there are a lot of pre-made hooks in existence,
        sometimes they aren't sufficient for the task at hand. In this section, we will walk
        step-by-step through the process of creating and distributing a custom hook. After wiring
        everything up, we will discuss best practices for sharing, documenting, testing, and maintaining
        the codebase.`,
      },
      level: 'intermediate',
    },
    reviews: [
      {
        text: `Stefanie has a gift for teaching. She explain[ed] very well the benefits of the tool.
        She did not leave anyone behind, answered the basic questions from rookie programmers like
        me but also went deep into more complex areas.`,
        author: 'Mauricio',
        location: 'EuroPython 2024',
        rating: 5,
      },
      {
        text: `This has been the most useful workshop for me[...] It may be the most useful thing I
        learn at the conference. This is going to really help me with my project.`,
        location: 'EuroPython 2024',
      },
      {
        text: `You could tell [Stefanie] knew what [she was] talking about and how to explain it.
        The slides are great &ndash; easy to follow even after coming in late.`,
        location: 'EuroPython 2024',
      },
      {
        text: `Just wanted to say a big thank you for the workshop! It was super practical and full
        of helpful takeaways. I especially enjoyed learning about the different options for
        pre-commit with Python and how to create a customized one. I'm definitely planning to add it
        to my workflow!`,
        location: 'PyCon US 2025',
        rating: 5,
      },
      {
        text: `Great explanation of pre[-]commit hooks and how to create your own. Really enjoyed
        how hands-on everything was.`,
        location: 'PyCon US 2025',
        rating: 5,
      },
      {
        text: 'Clear informative and with step by step slides',
        location: 'PyCon US 2025',
        rating: 5,
      },
      {
        text: `Well explained, good examples. Having local copy of the slides rather than relying on
        the projector is a huge bonus. Appreciate the opportunity to think of a novel application
        rather than just looking at examples.`,
        location: 'PyCon US 2025',
        rating: 5,
      },
      {
        text: `I feel I really learned something valuable. It's an easy-to-follow, step-by-step
        tutorial where I never felt overwhelmed by the sheer amount information I got on the topic!
        Thank you very much for what you've taught me today!`,
        location: 'PyCon PT 2025',
        rating: 5,
      },
      {
        text: `New concept for me and I found it useful. I liked the way [Stefanie was] helping us
        to keep up with [her] and run the codes`,
        author: 'Bobby',
        location: 'PyCon US 2025',
        rating: 5,
      },
      {
        text: `This was great. Now I just have to figure out how we can use it [at work].`,
        location: 'EuroPython 2024',
      },
      {
        text: 'I was able to get something working by the end and now I know how to [build my own hook].',
        location: 'EuroPython 2024',
      },
      {
        text: 'Amazing everything! This workshop was [my] favorite thing from the entire event ✨',
        author: 'Juan',
        location: 'PyCon PT 2025',
        rating: 5,
      },
      {
        text: 'Great, learnt a ton, good topic',
        author: 'Marc',
        location: 'PyCon US 2025',
        rating: 5,
      },
      {
        text: 'Amazing teacher!',
        author: 'Phebe',
        location: 'PyCon US 2025',
        rating: 5,
      },
      {
        text: 'I loved the workshop and how [Stefanie] actually did overall. [...] this was made for all levels.',
        author: 'Juan',
        location: 'PyConES 2025',
        rating: 5,
      },
      {
        text: `I was late, but really impressed with the materials and the approach to share the
        information. It was really helpful, thank you!`,
        author: 'Sergii',
        location: 'PyCon Austria 2026',
        rating: 5,
      },
    ],
    relatedContent: [
      CONTENT_LINKS.PRE_COMMIT_ARTICLES,
      CONTENT_LINKS.EVENTS,
      CONTENT_LINKS.INTERVIEWS,
      CONTENT_LINKS.TRAVEL_BLOG,
    ],
  },
  AST_WORKSHOP: {
    workshop: {
      contentClass: 'workshop',
      title: 'Process, Analyze, and Transform Python Code with ASTs',
      subtitle: 'A workshop on using abstract syntax trees (ASTs) in Python.',
      repo: 'ast-workshop',
      coverImage: CONTENT_LINKS.AST_WORKSHOP.image,
      link: CONTENT_LINKS.AST_WORKSHOP.link,
      description: [
        `You've likely used a tool like \`black\`, \`flake8\`, or \`ruff\` to lint or format your code,
        or a tool like \`sphinx\` to document it, but you probably do not know how they accomplish
        their tasks. These tools and many more use **Abstract Syntax Trees (ASTs)** to analyze and
        extract information from Python code. An AST is a representation of your code's structure
        that enables you to access and manipulate its different components, which is what makes it
        possible to automate tasks like code migrations, linting, and docstring extraction.`,
        `In this workshop, you'll learn how to use the Python standard library's \`ast\` module to
        parse and analyze code. Using just the standard library, we will implement a couple of
        common checks from scratch, which will give you an idea of how these tools work and help you
        build the skills and confidence to use ASTs in your own projects.`,
      ],
      duration: '2-3 hours',
      outline: {
        'Section 1: Introduction to ASTs': `This section will introduce attendees to abstract syntax
        trees (ASTs) and some of the ways they are used in the Python ecosystem. We will learn how
        to parse source code into an AST, what that structure looks like, and understand the
        situations in which we cannot generate an AST.`,
        'Section 2: Working with ASTs': `Due to the structure of the AST, we must traverse it to
        process, analyze, and transform it. In this section, we will learn how to perform the
        traversal using \`ast.walk()\`, \`ast.NodeVisitor\`, and \`ast.NodeTransformer\` to conduct
        some common linting tasks.`,
        'Section 3: Building an Import Linter': `Tracking context during the AST traversal makes it
        possible to use information about a node's ancestry (as well as its descendants) to make
        decisions about how to process it. In this final section, we will build an import linter
        capable of flagging unused imports, along with masked and missing names, by tracking context
        (*e.g.*, scope, times accessed, *etc.*) during traversal.`,
      },
      level: 'advanced',
    },
    relatedContent: [
      CONTENT_LINKS.AST_KEYNOTE,
      CONTENT_LINKS.EVENTS,
      CONTENT_LINKS.INTERVIEWS,
      CONTENT_LINKS.TRAVEL_BLOG,
    ],
    reviews: [
      {
        text: `Great insights into the ast-library. Makes it very easy to start with good
        fundament[als] to build [your] own linter or any other code checker/transformer.`,
        location: 'PyCon DE & PyData 2026',
        rating: 5,
      },
      {
        text: 'amazingly well prepared, ... [Stefanie] really know[s] [her] stuff, was inspiring',
        author: 'Moritz',
        location: 'PyCon DE & PyData 2026',
      },
      {
        text: 'minimalistic slides, clear exercises',
        author: 'Niklas',
        location: 'PyCon DE & PyData 2026',
        rating: 5,
      },
      {
        text: 'It was really easy to follow',
        author: 'Ferran',
        location: 'EuroPython 2026',
        rating: 5,
      },
      {
        text: 'Very clear presentation and fun exercises!',
        location: 'PyCon Portugal 2026',
        rating: 5,
      },
      {
        text: 'Very clear and interesting presentation, examples, and exercises.',
        author: 'Luca',
        location: 'PyConES 2026',
        rating: 5,
      },
      {
        text: 'I learned a lot about AST. I liked how the code was presented with explanations',
        location: 'PyConES 2026',
        rating: 5,
      },
      {
        text: 'Great work, interactive, fun exercises good pace',
        author: 'Chris',
        location: 'PyConES 2026',
        rating: 5,
      },
    ],
  },
};

const WORKSHOP_PAGES: WorkshopPage[] = Object.values(WORKSHOP_MAPPING);
export default WORKSHOP_PAGES;

export const WORKSHOPS: Record<string, Presentation> = Object.entries(WORKSHOP_MAPPING).reduce(
  (accum, [key, workshopPage]) => ({
    ...accum,
    [key]: {
      contentClass: workshopPage.workshop.contentClass,
      title: workshopPage.workshop.title,
      link: workshopPage.workshop.link,
    },
  }),
  {},
);

export const WORKSHOP_PAGE_MAPPING: Record<string, WorkshopPage> = WORKSHOP_PAGES.reduce(
  (accum, page) => ({ ...accum, [page.workshop.repo]: page }),
  {},
);
