import { BlogDataTypes } from "@/types/blog";

export const MOCK_BLOGS: BlogDataTypes[] = [
  {
    id: "1",
    created_at: new Date().toISOString(),
    title: "The Future of AI in Creative Writing",
    introduction:
      "Artificial intelligence is reshaping how we create and consume written content. From generating blog posts to assisting novelists, AI tools are becoming indispensable collaborators in the creative process. This exploration dives into how AI is transforming the landscape of creative writing and what it means for creators everywhere.",
    sections: [
      {
        heading: "How AI Understands Language",
        content:
          "Modern language models process text through transformer architectures that understand context, tone, and intent. Unlike earlier rule-based systems, these models learn patterns from vast corpora of text, enabling them to generate remarkably coherent and contextually appropriate content. The key breakthrough lies in attention mechanisms that allow the model to weigh the importance of different words relative to each other.",
      },
      {
        heading: "AI as a Creative Partner",
        content:
          "Rather than replacing human creativity, AI serves as a powerful amplifier. Writers use AI to overcome writer's block, explore alternative narrative directions, and rapidly prototype ideas. The most effective workflows combine human intuition and emotional depth with AI's ability to generate, iterate, and refine at scale. The result is a collaborative process that produces richer, more polished content.",
      },
    ],
    conclusion:
      "AI in creative writing is not about replacement — it's about augmentation. As these tools continue to evolve, the writers who learn to work alongside AI will find themselves with an unprecedented creative advantage.",
  },
  {
    id: "2",
    created_at: new Date(Date.now() - 86400000).toISOString(),
    title: "Building Modern Web Applications in 2026",
    introduction:
      "The web development landscape continues to evolve at breakneck speed. New frameworks, paradigms, and best practices emerge constantly, challenging developers to stay current while building robust, performant applications. Let's examine the trends shaping modern web development.",
    sections: [
      {
        heading: "The Rise of Server Components",
        content:
          "React Server Components have fundamentally changed how we think about rendering. By moving heavy computation to the server and streaming lightweight markup to clients, applications achieve dramatically faster initial loads. Combined with frameworks like Next.js 15, developers can now build full-stack applications with seamless server-client boundaries and improved SEO out of the box.",
      },
      {
        heading: "CSS Renaissance",
        content:
          "CSS has undergone a renaissance with features like container queries, cascade layers, and native nesting. Utility-first frameworks like Tailwind CSS v4 now leverage the CSS cascade more intelligently, reducing bundle sizes while maintaining developer ergonomics. The result is more expressive, maintainable stylesheets that rival the capabilities of pre-processors without the build complexity.",
      },
    ],
    conclusion:
      "Modern web development rewards those who embrace both innovation and fundamentals. By understanding the underlying web platform while leveraging modern tooling, developers can build applications that are fast, accessible, and delightful to use.",
  },
  {
    id: "3",
    created_at: new Date(Date.now() - 172800000).toISOString(),
    title: "Designing for Dark Mode: A Complete Guide",
    introduction:
      "Dark mode has evolved from a niche preference to a mainstream expectation. Users across platforms now expect applications to offer a polished dark experience that reduces eye strain, saves battery, and looks stunning. Here's everything you need to know about designing exceptional dark interfaces.",
    sections: [
      {
        heading: "Color Theory in Dark Spaces",
        content:
          "Dark mode isn't simply inverting colors. Effective dark design uses elevated surfaces rather than pure black backgrounds, creating depth through subtle variations in darkness. Primary colors need desaturation to avoid visual vibration against dark backgrounds, and semantic colors require careful adjustment to maintain accessibility contrast ratios.",
      },
      {
        heading: "Typography and Readability",
        content:
          "Light text on dark backgrounds requires different typographic treatment. Font weight should be slightly reduced to prevent text from appearing too bold, and letter-spacing may need subtle increases. Line height should be generous to improve readability, and text colors should use warm tints rather than pure white to reduce halation effects.",
      },
    ],
    conclusion:
      "A well-executed dark mode demonstrates attention to detail and respect for user preferences. By investing in proper dark mode design, you signal quality and enhance the overall user experience across lighting conditions.",
  },
];
