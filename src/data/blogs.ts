export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  coverBgColor: string;
  introParagraphs: string[];
  leadQuestion?: string;
  sections: BlogSection[];
  closingParagraph?: string;
  ctaHeading: string;
  nextBlogSlug: string;
  nextBlogTitle: string;
}

export const blogsData: BlogPost[] = [
  {
    slug: "how-to-choose-a-digital-marketing-agency",
    title: "How to Choose a Digital Marketing Agency: 10 Things Businesses Should Look For in 2026-27",
    excerpt:
      "Choosing the best digital marketing agency was once like a checklist exercise. You listed your requirements, compared services, checked pricing and picked a team that ticked the most boxes. But as we step into 2027, is that really enough?",
    coverImage: "/images/liden/blog-digital-companion.webp",
    coverAlt: "Client: We need a digital marketing agency. Liden: No, you need a digital marketing companion.",
    coverBgColor: "#1d1c21",
    introParagraphs: [
      "Choosing the best digital marketing agency was once like a checklist exercise. You listed your requirements, compared services, checked pricing and picked a team that ticked the most boxes. But as we step into 2027, is that really enough?",
      "For premium brands, meaningful growth is as much about finding a kindred spirit as it is about impressions, clicks, conversions or a perfectly optimised dashboard. And that calls for more than a service provider. It calls for a friend who understands your brand almost instinctively, anticipates your needs and sometimes finishes your sentences before you do.",
    ],
    leadQuestion: "So, how do you choose the right digital marketing agency?",
    sections: [
      {
        heading: "1. Someone Who Just Gets Your Brand",
        paragraphs: [
          "A creative marketing strategy looks beyond what you sell to understand why you exist and what you hope to leave behind. They get to know your audience beyond demographics and help shape a story that makes people feel seen and heard. Like a friend who just gets you, they know what you mean even before you’ve found the right words.",
        ],
      },
      {
        heading: "2. Someone Who Brings the Pieces Together",
        paragraphs: [
          "SEO services, PPC advertising, social media management, content marketing, website development and video marketing all have a role to play. But the magic lies in how they work together. Look for a team that sees the bigger picture, connects creativity with data and turns numbers into decisions that move your brand forward. Every touchpoint should feel like it belongs to “your” story.",
        ],
      },
      {
        heading: "3. Someone Who Thinks a Step Ahead",
        paragraphs: [
          "You shouldn't have to spell out every little thing. A good creative branding agency anticipates challenges, spots opportunities, brings fresh ideas to the table and tells you honestly when something isn't working. They stay curious about AI powered digital marketing solutions and evolving search behaviour, embracing new possibilities without losing the human voice that makes your brand distinctive. In other words, they are not waiting around for your next brief; they are already by your side helping you figure out your next move.",
        ],
      },
      {
        heading: "4. Someone Who Wants to Build Something That Lasts",
        paragraphs: [
          "Beyond the next campaign or quarterly report, look for a team that communicates openly, listens when you disagree, challenges you when it matters and makes the work feel lighter rather than adding to your plate. The best digital marketing agency is not tied up to a singular goal of delivering results today. They have their eyes fixed on the vision of building brand equity and a legacy; nurturing a community of audience who remain invested in where you're headed.",
        ],
      },
    ],
    closingParagraph:
      "The truth is, great digital marketing partnerships are seldom built on perfectly ticked checklists. They're built on a concrete mix of shared ideas, honest conversations, a little creative madness and the excitement of making big things happen together. Find your people and watch your growth assuming a whole different meaning!",
    ctaHeading: "Ready to find your brand's new favourite people? Let's connect!",
    nextBlogSlug: "if-your-brand-disappeared-tomorrow",
    nextBlogTitle: "If Your Brand Disappeared Tomorrow, Who Would Actually Miss It?",
  },
  {
    slug: "if-your-brand-disappeared-tomorrow",
    title: "If Your Brand Disappeared Tomorrow, Who Would Actually Miss It?",
    excerpt:
      "Imagine waking up tomorrow and your brand has been Thanos-snapped out of existence. No Instagram posts, no reels, no ads, no reminders. Would your audience even notice? Or would they just shrug, scroll and find another brand doing pretty much the same thing?",
    coverImage: "/images/liden/blog-thanos-snap.webp",
    coverAlt: "Thanos snapping and Your Brand disappearing",
    coverBgColor: "#675d55",
    introParagraphs: [
      "Imagine waking up tomorrow and your brand has been Thanos-snapped out of existence. No Instagram posts, no reels, no ads, no reminders. Would your audience even notice? Or would they just shrug, scroll and find another brand doing pretty much the same thing?",
      "A slightly uncomfortable thought, isn't it? And that is the difference between being visible and being memorable. Because somewhere along the way, we got so good at making people look at things that we forgot to ask whether those things were worth looking at.",
    ],
    sections: [
      {
        heading: "Everyone Can Make Content. Now What?",
        paragraphs: [
          "Remember those bizarre AI-generated videos of Will Smith eating spaghetti? The whole thing looked like a fever dream. Then AI got better and the videos became more realistic. And somehow, Will Smith eating spaghetti became an unofficial way of measuring technological progress.",
          "That very same AI has now given everyone the power to make content. But when everyone has access to tools that can create endless content in seconds, simply creating content stops being impressive. Everything starts looking polished, it all starts sounding familiar. And when everything looks the same, nothing really stands out.",
        ],
      },
      {
        heading: "Meanwhile, Duolingo Killed an Owl",
        paragraphs: [
          "The language-learning app announced that its beloved green mascot died on February 11, 2025. The internet mourned, memes exploded. People who hadn't practised Spanish in months were guilty, grieving, suddenly developing emotions for a fictional bird.",
          "And somehow, it all still made perfect sense. Because Duolingo had spent years giving that owl a personality. The death was bizarre and short-lived (for it came back alive in February 24, 2025), but unmistakably Duolingo. That's what made it memorable - an idea that could only have come from an absurd, creative, human mind. And that's something worth thinking about.",
          "Now your brand doesn't need to kill its mascot, but it does need something distinctly its own. A perspective, a personality, an idea that tugs at people's heartstrings or simply makes them stop scrolling.",
        ],
      },
      {
        heading: "What Survives the Snap?",
        paragraphs: [
          "AI can bring almost any idea to life. But dreaming up something wonderfully absurd or doing something that truly stays with people? That still takes a human mind. So, back to that Thanos snap. Here’s what we know; the real Infinity Stones of marketing aren't endless content. It’s something even Thanos can't snap away - the ability to care and evoke a genuine emotion from people’s subconscious.",
        ],
      },
    ],
    ctaHeading: "Ready to find your brand's new favourite people? Let's connect!",
    nextBlogSlug: "how-to-choose-a-digital-marketing-agency",
    nextBlogTitle: "How to Choose a Digital Marketing Agency: 10 Things Businesses Should Look For in 2026-27",
  },
];
