/**
 * The PDYN story page (/story). Owner: lead.
 * Source: "PDYN Technologies: website content" (Our story, 2026-12-19) for
 * the timeline, and Diane's own Instagram stories (Oct 28) for the quotes.
 */

export type StoryChapter = {
  /** Short time label, only where the source gives one. */
  when?: string;
  title: string;
  body: string;
  /** Diane's own words, first person. */
  quotes?: string[];
  image?: { src: string; width: number; height: number; alt: string; caption?: string };
  /** Show the current product lineup under this chapter. */
  lineup?: boolean;
  /** Show the PDYN mark under this chapter. */
  mark?: boolean;
};

export const story = {
  eyebrow: "OUR STORY",
  headline: { lead: "From a food stall to", accent: "PDYN Tech." },
  sub: "How a school project called Padayon became a tech venture, in the words of its founder, Kristina Diane Aviles.",
  chapters: [
    {
      when: "October 2023",
      title: "Padayon begins.",
      body: "Diane opens the Padayon food stall at Holy Child Jesus College and documents it online as her #EntrepreneurshipJourney, posting daily menus and thanking customers for their trust. People wanted the food, and selling beat sitting still. She names it Padayon: keep going.",
      quotes: ["It started as an entrepreneurship project I led and named Padayon."],
    },
    {
      title: "A small business of her own.",
      body: "After the stall, Padayon becomes her own small business, selling homemade carbonara.",
      quotes: [
        "I never expected people to fall in love with my cooking, messaging me long after the project ended, asking when I would sell again.",
        "I wanted to serve not just a meal, but a mindset. Carefully, I'd write \u201cPadayon\u201d and positive notes on every single order, infusing every package with a little bit of hope.",
      ],
      image: {
        src: "/story/padayon-boxes.jpg",
        width: 1200,
        height: 480,
        alt: "Kraft takeout boxes with \u201cPadayon\u201d written on them in red marker.",
        caption: "Every order went out with \u201cPadayon\u201d on the box.",
      },
    },
    {
      when: "October 2025",
      title: "Beaded accessories, shipped nationwide.",
      body: "Padayon grows into a beaded accessories business that ships across the Philippines.",
      quotes: ["Still carrying the exact same name, the same intention, and the same quiet faith."],
    },
    {
      title: "An unexpected turn to tech.",
      body: "She enters college and jumps into IT without planning to. The same drive that ran the shop now goes into learning to build software.",
      quotes: ["I never pictured myself in tech. I've always worn many hats, but technology felt like uncharted territory."],
    },
    {
      title: "A problem close to home.",
      body: "As an SK Secretary, she sees how public money \u201cgoes blind\u201d and how young people keep asking for transparency. That becomes Sinag, her first project: a digital bulletin board for SK councils.",
      quotes: [
        "When I built my first project, Sinag, a profound realization hit me: I had been unconsciously building tools to serve the community all along.",
      ],
    },
    {
      title: "Proof in the field.",
      body: "Sinag goes live, reaches 10,000 people in a day, and moves toward pilot testing with the LGU of Gumaca.",
    },
    {
      title: "PDYN Technologies is born.",
      body: "The business takes on a tech identity as PDYN Technologies (Padayon Tech), with the motto \u201cmaking bad situations into profitable solutions.\u201d",
      mark: true,
    },
    {
      when: "November 2026",
      title: "Growing the lineup.",
      body: "imy and Segue join Sinag for a November 2026 launch, and PDYN adds software services, professional writing, and e-books. The lineup keeps growing.",
      lineup: true,
    },
    {
      title: "What's next.",
      body: "PDYN is building several apps and preparing them for launch. Diane heads to the Young Founders Summit in Singapore as a Filipino young founder, and PDYN puts its earnings toward growing the startup and yearly community service for kids, the elderly, and persons with disabilities.",
    },
  ] satisfies StoryChapter[],
  closing: {
    /** The question is set light so the answer stands out. */
    dream: {
      setup: "Once, someone asked me, \u201cWhat's your dream? What's your end-goal?\u201d Without missing a beat, I answered:",
      answer: "\u201cHelping as many people as I can.\u201d",
    },
    quotes: [
      "From the very beginning, my core has always been about serving people and being a small, steady reminder for them to keep going no matter how heavy life gets.",
    ],
    signoff: "Mula kay Diane, palagi\u2019t palagi, para sa bayan.",
    last: "Padayon!",
    image: { src: "/story/founder-heart.jpg", width: 491, height: 1000, alt: "Diane in clinic whites and a face mask, making a heart with her arms." },
  },
} as const;
