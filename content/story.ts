/**
 * The PDYN story page (/story). Owner: lead.
 * Source: "PDYN Technologies: website content" (Our story, 2026-12-19) for
 * the timeline, and Diane's own Instagram stories (Oct 28) for the quotes.
 */

export type StoryPhoto = { src: string; width: number; height: number; alt: string };

export type StoryChapter = {
  /** Short time label, only where the source gives one. */
  when?: string;
  title: string;
  body: string;
  /** Diane's own words, first person. */
  quotes?: string[];
  /** One photo, or two shown as a pair, beside the text. */
  photos?: StoryPhoto[];
  /** Give the photo the full width, under the text. */
  wide?: boolean;
  /** Show the current product lineup under this chapter. */
  lineup?: boolean;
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
      photos: [{ src: "/story/food-stall.jpg", width: 1200, height: 1198, alt: "Filling wraps by hand at the Padayon food stall, next to a box marked Padayon." }],
    },
    {
      title: "A small business of her own.",
      body: "After the stall, Padayon becomes her own small business, selling homemade carbonara.",
      quotes: [
        "I never expected people to fall in love with my cooking, messaging me long after the project ended, asking when I would sell again.",
        "I wanted to serve not just a meal, but a mindset. Carefully, I'd write \u201cPadayon\u201d and positive notes on every single order, infusing every package with a little bit of hope.",
      ],
      photos: [{ src: "/story/carbonara-boxes.jpg", width: 1200, height: 1531, alt: "Kraft takeout boxes with \u201cPadayon\u201d and a heart written on each in marker." }],
    },
    {
      when: "October 2025",
      title: "Beaded accessories, shipped nationwide.",
      body: "Padayon grows into a beaded accessories business that ships across the Philippines.",
      quotes: ["Still carrying the exact same name, the same intention, and the same quiet faith."],
      photos: [
        { src: "/story/charms.jpg", width: 900, height: 1125, alt: "Beaded charms in a clear pouch with a Padayon tag and a thank-you card." },
        { src: "/story/parcel.jpg", width: 900, height: 1125, alt: "A packed Padayon order ready to ship, its label blurred." },
      ],
    },
    {
      title: "An unexpected turn to tech.",
      body: "She enters college and jumps into IT without planning to. The same drive that ran the shop now goes into learning to build software.",
      quotes: ["I never pictured myself in tech. I've always worn many hats, but technology felt like uncharted territory."],
      photos: [{ src: "/story/pup-gate.jpg", width: 1200, height: 667, alt: "The main gate of the Polytechnic University of the Philippines." }],
    },
    {
      title: "A problem close to home.",
      body: "As an SK Secretary, she sees how public money \u201cgoes blind\u201d and how young people keep asking for transparency. That becomes Sinag, her first project: a digital bulletin board for SK councils.",
      quotes: [
        "When I built my first project, Sinag, a profound realization hit me: I had been unconsciously building tools to serve the community all along.",
      ],
      photos: [{ src: "/story/sk-talk.jpg", width: 1090, height: 818, alt: "Speaking at a barangay hall beside a slide on school supply distribution." }],
    },
    {
      title: "PDYN Technologies was born.",
      body: "Sinag goes live, reaches 10,000 people in a day, and moves toward pilot testing with the LGU of Gumaca. The business takes on a tech identity as PDYN Technologies (Padayon Tech), with the motto \u201cmaking bad situations into profitable solutions.\u201d",
      photos: [{ src: "/story/pdyn-screen.jpg", width: 2000, height: 1126, alt: "Standing in front of a large screen showing the PDYN Technologies logo." }],
      wide: true,
    },
    {
      when: "November 2026",
      title: "Growing the lineup.",
      body: "imy and Segue join Sinag for a November 2026 launch, and PDYN adds software services, professional writing, and e-books. The lineup keeps growing.",
      lineup: true,
    },
    {
      title: "What's next.",
      body: "PDYN is launching several apps on the App Store and Google Play. Diane heads to the Young Founders Summit in Singapore as a Filipino young founder, and PDYN puts its earnings toward growing the startup and yearly community service for kids, the elderly, and persons with disabilities.",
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
    image: { src: "/story/founder-clinic.jpg", width: 960, height: 1280, alt: "Diane in clinic whites and a face mask, making a heart with her arms." },
  },
} as const;
