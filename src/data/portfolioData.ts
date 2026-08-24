import { ProjectCaseStudy, SkillCategory, JourneyMilestone, InterestTile, CurrentlyItem } from '../types';

export const PERSONAL_INFO = {
  name: "Ronav Mehta",
  title: "Business Student, Curious Thinker & Problem Solver",
  headline: "HELLO / I'M RONAV.",
  subheadline: "Business student, curious thinker and problem solver interested in marketing, technology, strategy and culture.",
  location: "Mumbai, India",
  timezone: "Asia/Kolkata",
  email: "ronav.mehta@example.com",
  socials: {
    linkedin: "https://linkedin.com/in/ronavmehta",
    instagram: "https://instagram.com/ronavmehta",
    github: "https://github.com/ronavmehta",
    twitter: "https://x.com/ronavmehta"
  },
  status: "Available for select strategic projects, research & internships",
  coreQuote: "A portfolio of ideas, projects and curiosity.",
  aboutNarrative: [
    "I explore the intersection of human behavior, brand storytelling, and modern technological shifts. Rather than viewing business as a set of isolated balance sheets, I approach it as a cultural system governed by human psychology, incentives, and narrative momentum.",
    "My work spans conceptual case studies, market deconstructions, and digital experiments. I am fascinated by why people choose what they choose, how emerging technologies reshape consumer expectations, and how brands can build lasting resonance in an era of fractured attention."
  ]
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "nike-gen-z",
    number: "01",
    title: "Nike x Gen Z",
    subtitle: "Re-engineering Athletic Lore for Decentralized Subcultures",
    category: "Consumer Behaviour",
    label: "Concept Study",
    year: "2026",
    summary: "An exploration into how legacy heritage brands can shift from monoculture mega-campaigns to agile subcultural co-creation.",
    theQuestion: "How does legacy athletic storytelling resonate with a generation conditioned by niche micro-tribes, anti-hero branding, and digital cynicism?",
    context: "For decades, Nike conquered the sporting universe through top-down hero narratives ('Just Do It'). However, Gen Z consumption patterns reject polished corporate heroism in favor of raw vulnerability, creator-led communities, and grassroots aesthetics. This study investigates the friction points between traditional athletic marketing and contemporary youth culture.",
    approach: [
      "Deconstructed 12 recent global footwear and apparel campaigns across TikTok, Instagram, and Discord communities.",
      "Mapped consumer sentiment shifts from aspirational perfection toward hyper-local, community-validated micro-trends.",
      "Formulated a multi-tiered subculture co-creation framework replacing unilateral broadcast ads with localized creator grants."
    ],
    findings: [
      {
        type: "evidence",
        title: "Perfection Fatigue in Athletic Ads",
        description: "Observed a notable decline in engagement with high-gloss celebrity broadcast ads compared to grassroots, behind-the-scenes athlete and creator content."
      },
      {
        type: "conceptual",
        title: "The Subcultural Arbitrage Model",
        description: "Conceptual framework proposing that brand equity is preserved not by expanding the main narrative, but by incubating distinct, semi-autonomous sub-brands for specific sport and aesthetic niches."
      },
      {
        type: "evidence",
        title: "Re-commerce & Circular Value Alignment",
        description: "Gen Z values archival provenance and sustainability as active status symbols rather than passive corporate disclosures."
      }
    ],
    strategicTakeaway: "Legacy brands must stop trying to be everything to everyone in a single campaign. The future of athletic marketing lies in becoming a platform that sponsors, funds, and archives authentic subcultures rather than dictating them from top-down headquarters.",
    tags: ["Consumer Psychology", "Brand Strategy", "Youth Culture", "Retail Innovation"],
    frameworkTitle: "The Subculture Engagement Matrix",
    frameworkPoints: [
      { title: "Layer 1: Heritage Core", desc: "Preserve the iconic silhouette and performance integrity without hyper-commercialization." },
      { title: "Layer 2: Micro-Collabs", desc: "Partner with hyper-niche regional designers rather than global celebrity monoliths." },
      { title: "Layer 3: Community Commons", desc: "Provide real physical and digital spaces (run clubs, maker studios) without aggressive push sales." }
    ]
  },
  {
    id: "attention-economy",
    number: "02",
    title: "The Attention Economy",
    subtitle: "Cognitive Friction, Algorithmic Feeds & The Return to Depth",
    category: "Digital Culture",
    label: "Independent Analysis",
    year: "2026",
    summary: "An independent analysis examining the tension between algorithmic short-form dopamine loops and high-retention long-form editorial formats.",
    theQuestion: "In an environment dominated by sub-3-second scroll speeds, how can intellectual ideas retain depth and nuance without surrendering to sensationalist click-farming?",
    context: "As algorithmic recommendation engines optimize for immediate session retention, public discourse and brand communications have increasingly compressed into hyper-simplified soundbites. This analysis explores the counter-cultural emergence of high-trust, long-form sanctuaries.",
    approach: [
      "Analyzed the dual rise of ultra-short video (TikTok/Reels) alongside sustained surges in 3-hour longform podcasts and specialized Substack newsletters.",
      "Modeled cognitive retention curves across varying content depths and emotional stimuli.",
      "Synthesized insights from behavioral economics and media ecology on attention fragmentation."
    ],
    findings: [
      {
        type: "evidence",
        title: "The Content Barbell Phenomenon",
        description: "Audience attention has bifurcated: medium-length content is collapsing, while ultra-short (<15s) discovery and deep-dive (>60min) contemplation are both thriving."
      },
      {
        type: "conceptual",
        title: "Cognitive Friction as a Trust Moat",
        description: "Conceptual hypothesis: introducing deliberate friction (longform essays, tactile UI, deliberate pacing) filters for high-intent advocates and creates deeper brand affinity."
      },
      {
        type: "conceptual",
        title: "The Curation Premium",
        description: "As AI lowers the cost of generative content creation to near zero, human editorial taste and point-of-view become the scarcest, highest-value commodity."
      }
    ],
    strategicTakeaway: "Brands and creators should adopt the 'High-Low Barbell Strategy': use short-form content purely for rapid algorithmic surface-area discovery, but direct audiences toward deeply immersive, uncompromisingly intellectual flagship formats for genuine relationship building.",
    tags: ["Media Ecology", "Behavioral Economics", "Content Strategy", "Digital Psychology"],
    frameworkTitle: "The Content Barbell Architecture",
    frameworkPoints: [
      { title: "Surface Hook (0-5s)", desc: "Provocative, single-concept framing engineered for zero-friction distribution." },
      { title: "Middle Bridge (Filtered)", desc: "Avoid bloated mediocrity; eliminate filler that fails to provide either pure speed or pure depth." },
      { title: "Deep Vault (>30m)", desc: "Exhaustive, uncompromised masterclasses that build enduring institutional authority." }
    ]
  },
  {
    id: "spotify-gen-z",
    number: "03",
    title: "Spotify x Gen Z",
    subtitle: "Transforming Passive Streaming into Social Taste Currency",
    category: "Marketing",
    label: "Hypothetical Case Study",
    year: "2025",
    summary: "A marketing and product exploration on turning streaming metrics into participatory social identity badges.",
    theQuestion: "How can music streaming platforms evolve from utility-based audio players into active social networks driven by taste curation and sonic identity?",
    context: "Spotify Wrapped proved that personal listening data can be packaged into viral social currency. However, between annual Wrapped cycles, the platform's social interaction layer remains largely dormant. This case study maps potential year-round social mechanics for youth demographics.",
    approach: [
      "Dissected viral mechanics behind Spotify Wrapped, Instafest, and third-party listening receipt generators.",
      "Identified user behaviors around collaborative playlists, Discord listening sessions, and private moodboard creation.",
      "Designed a conceptual feature system dubbed 'Sonic Fingerprint' and micro-community 'Taste Clubs'."
    ],
    findings: [
      {
        type: "evidence",
        title: "Identity Signaling via Sonic Aesthetics",
        description: "Listeners across 16-24 demographics frequently use playlist titles and custom cover art as personal moodboards on external social platforms."
      },
      {
        type: "conceptual",
        title: "The Ephemeral Listening Room Concept",
        description: "Hypothetical product framework where users can broadcast low-latency live listening sessions with synchronized commentary without leaving the player interface."
      },
      {
        type: "evidence",
        title: "Algorithmic Monotony Fatigue",
        description: "Users expressed a recurring desire for human-curated randomness and friend-recommended underground tracks over automated algorithmic loops."
      }
    ],
    strategicTakeaway: "Streaming platforms must recognize that music is primarily a social signaling mechanism for young consumers. The highest ROI comes from empowering users to visibly curate, compare, and display their sonic tastes continuously rather than once every December.",
    tags: ["Product Strategy", "Viral Loops", "Social Dynamics", "UI/UX Thinking"],
    frameworkTitle: "Sonic Social Loop Mechanics",
    frameworkPoints: [
      { title: "Capture & Index", desc: "Log real-time listening habits with granular mood and contextual tagging." },
      { title: "Aesthetic Packaging", desc: "Generate visual, typography-forward assets ready for immediate social export." },
      { title: "Networked Interaction", desc: "Enable asynchronous taste battles and collaborative underground curation." }
    ]
  },
  {
    id: "ai-business",
    number: "04",
    title: "AI x Business",
    subtitle: "From Chatbot Gimmicks to Agentic Operational Leverage",
    category: "Technology",
    label: "Independent Exploration",
    year: "2026",
    summary: "An investigation into real-world agentic workflows, competitive moats, and operational leverage for modern lean businesses.",
    theQuestion: "Beyond superficial conversational assistants, where does AI create genuine, defensible economic moats for agile enterprises?",
    context: "The enterprise landscape is flooded with superficial AI wrapper tools. This research explores how agentic workflows, structured cognitive pipelines, and human-in-the-loop systems actually alter business unit economics, strategy formulation, and operational velocity.",
    approach: [
      "Built and benchmarked prototype agentic pipelines for automated market research, financial report synthesis, and competitive monitoring.",
      "Analyzed the shift in business cost structures from human labor hours to token compute and domain data curation.",
      "Evaluated defensibility moats in an era where foundation models are increasingly commoditized."
    ],
    findings: [
      {
        type: "conceptual",
        title: "Workflow Integration > Raw Model Power",
        description: "Conceptual insight: The strategic moat does not reside in the underlying LLM, but in the proprietary workflow orchestration, data pipelines, and human review ergonomics."
      },
      {
        type: "evidence",
        title: "The 10x Analyst Velocity Shift",
        description: "Observed that structuring multi-step evaluation prompts reduces preliminary synthesis time from 12 hours to under 30 minutes, freeing cognitive bandwidth for strategic decision-making."
      },
      {
        type: "conceptual",
        title: "The Commoditization of First Drafts",
        description: "Since baseline content generation is now free, competitive advantage belongs entirely to taste, verification rigor, and high-context editing."
      }
    ],
    strategicTakeaway: "Companies should stop looking for one-size-fits-all AI magic bullets. The winning formula is building custom, modular agent pipelines tailored to specific bottleneck workflows while investing heavily in the editorial judgment of human operators.",
    tags: ["Emerging Tech", "Business Operations", "Agentic Systems", "Strategic Moats"],
    frameworkTitle: "The Agentic Value Pyramid",
    frameworkPoints: [
      { title: "Base: Model Commodity", desc: "Off-the-shelf foundation models used for raw text processing and translation." },
      { title: "Middle: Context Engine", desc: "Proprietary internal knowledge graph, heuristics, and calibrated constraints." },
      { title: "Apex: Strategic Decision", desc: "Human leader executing judgment, ethical oversight, and strategic positioning." }
    ]
  },
  {
    id: "luxury-streetwear",
    number: "05",
    title: "Luxury Streetwear",
    subtitle: "Artificial Scarcity, Lore Architecture & The 'Invisible Brand'",
    category: "Brand Strategy",
    label: "Concept Study",
    year: "2025",
    summary: "A brand strategy study analyzing how high-end apparel constructs cult-like loyalty through narrative scarcity and gatekeeping.",
    theQuestion: "How do contemporary luxury and streetwear labels maintain aura, pricing power, and mystique in a hyper-accessible digital environment?",
    context: "Traditional luxury depended on physical high-street flagship palaces and heritage claims. Modern streetwear disrupted this by utilizing drop mechanics, cryptographic communities, and cryptic branding to build intense emotional demand. This study maps the architectural pillars of modern luxury lore.",
    approach: [
      "Studied release models of brands like Supreme, Aimé Leon Dore, Corteiz, and Chrome Hearts.",
      "Examined the psychology of exclusivity, insider signaling, and peer-to-peer secondary market dynamics.",
      "Synthesized the mechanics of 'The Invisible Brand'—where opacity and difficulty of access increase perceived consumer value."
    ],
    findings: [
      {
        type: "evidence",
        title: "Friction Drives Perceived Value",
        description: "Brands that deliberately enforce purchasing friction (secret passwords, geo-locked drops, obscure release times) generate exponentially higher social engagement per customer."
      },
      {
        type: "conceptual",
        title: "Lore as a Substitute for Advertising",
        description: "Conceptual model: By refusing to explain the brand or pay for standard performance marketing, the brand forces its customer community to obsessively study and narrate its mythology."
      },
      {
        type: "evidence",
        title: "The Secondary Market as Validation Engine",
        description: "Resale premiums act as real-time consumer votes on brand cultural heat, functioning as free high-credibility brand advertising."
      }
    ],
    strategicTakeaway: "In an attention-saturated world where everything is readily available, deliberate restraint and friction are the ultimate luxury. Brands that master the art of being selectively invisible command the highest devotion and margin.",
    tags: ["Luxury Positioning", "Drop Dynamics", "Brand Mythology", "Cultural Commerce"],
    frameworkTitle: "The Lore Architecture System",
    frameworkPoints: [
      { title: "1. The Enigma", desc: "Minimal public explanation; let the product and aesthetics invite speculation." },
      { title: "2. The Ritual", desc: "Specific drop mechanics that turn buying into a high-stakes cultural ceremony." },
      { title: "3. The Secret Handshake", desc: "Subtle visual codes recognizable only by those deep within the subculture." }
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "marketing",
    title: "Marketing & Growth",
    tagline: "Bridging human emotion with measurable commercial narrative.",
    items: [
      {
        name: "Brand Strategy",
        description: "Crafting distinct positioning architectures, narrative hooks, and brand moats that stand apart from generic corporate noise.",
        application: "Applied in concept studies analyzing Nike and streetwear lore positioning."
      },
      {
        name: "Consumer Behaviour",
        description: "Investigating why people make purchase and engagement decisions through cognitive bias analysis and ethnographic observation.",
        application: "Used to model Gen Z attention cycles and subcultural consumption shifts."
      },
      {
        name: "Digital Marketing & Campaign Thinking",
        description: "Designing end-to-end multi-channel campaigns with cohesive messaging across social, email, and interactive touchpoints.",
        application: "Developing full-funnel activation frameworks and viral social loop mechanics."
      },
      {
        name: "Audience Segmentation & Research",
        description: "Synthesizing market demographics and psychographic profiles to uncover high-affinity, underserved customer niches.",
        application: "Identifying micro-communities and cultural arbitrage opportunities."
      }
    ]
  },
  {
    id: "strategy",
    title: "Strategy & Analysis",
    tagline: "Dissecting complex systems to uncover structural opportunities.",
    items: [
      {
        name: "Research & Synthesis",
        description: "Synthesizing qualitative reports, market trends, and theoretical frameworks into clear, high-conviction strategic memos.",
        application: "Conducted independent explorations in digital attention and AI operational leverage."
      },
      {
        name: "Competitive Positioning",
        description: "Evaluating industry landscapes to locate uncontested market territories and formulate differentiated value propositions.",
        application: "Constructing matrix models for luxury and media platform defensibility."
      },
      {
        name: "Problem Solving & First-Principles",
        description: "Breaking ambiguous challenges down to fundamental truths and building upwards to avoid legacy assumptions.",
        application: "Applied to business unit cost breakdowns and operational workflow bottlenecks."
      },
      {
        name: "Business Model Dissection",
        description: "Analyzing unit economics, distribution leverage, customer acquisition dynamics, and retention mechanics.",
        application: "Studying marketplace dynamics, streaming economics, and SaaS pricing models."
      }
    ]
  },
  {
    id: "design",
    title: "Design & Creative",
    tagline: "Translating strategic intent into high-craft visual communication.",
    items: [
      {
        name: "Visual Communication",
        description: "Mastering hierarchy, balance, and restrained typography to articulate dense concepts with immediate clarity.",
        application: "Designed editorial case study frameworks and conceptual diagrams."
      },
      {
        name: "Presentation & Deck Design",
        description: "Building persuasive, high-impact executive decks that make strategic narratives intuitive and memorable.",
        application: "Created structured research presentation decks and portfolio layouts."
      },
      {
        name: "Branding & Identity Systems",
        description: "Defining typography pairing, color palettes, visual guidelines, and brand design tokens.",
        application: "Formulated the dark editorial aesthetic and typographic rules of this portfolio."
      },
      {
        name: "Digital Experiences & UI Layouts",
        description: "Crafting intuitive web interfaces focused on ergonomics, accessibility, and purposeful micro-interactions.",
        application: "Designed responsive portfolio components and modal case study readers."
      }
    ]
  },
  {
    id: "technology",
    title: "Technology & Tools",
    tagline: "Leveraging modern digital infrastructure and AI systems.",
    items: [
      {
        name: "Frontend Development",
        description: "Building responsive, component-driven web applications using modern React, TypeScript, and Tailwind CSS.",
        application: "Engineered this responsive single-page portfolio with custom interactions."
      },
      {
        name: "AI Tools & Prompt Engineering",
        description: "Harnessing LLMs and generative pipelines for rapid research synthesis, ideation, and workflow automation.",
        application: "Constructed automated research distillation workflows and analysis systems."
      },
      {
        name: "Digital Products & Prototyping",
        description: "Iterating rapidly from wireframe sketches to interactive functional prototypes.",
        application: "Prototyped hypothetical product features including Spotify Sonic Rooms."
      },
      {
        name: "Emerging Tech Evaluation",
        description: "Assessing new technologies with a skeptical, business-first lens to filter hype from genuine utility.",
        application: "Researched agentic frameworks and autonomous software systems."
      }
    ]
  }
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    period: "2024 — Present",
    title: "Business & Management Studies",
    subtitle: "University Foundation (Mumbai)",
    category: "Education",
    description: "Immersed in core business disciplines with deep curiosity for marketing management, organizational strategy, and behavioral economics.",
    highlights: [
      "Focusing on consumer decision-making and brand positioning frameworks.",
      "Conducting independent study into digital media ecosystems and consumer culture.",
      "Active participant in collegiate business forums and strategy competitions."
    ]
  },
  {
    period: "2025 — 2026",
    title: "Concept Studies & Research Sprints",
    subtitle: "Independent Intellectual Exploration",
    category: "Projects",
    description: "Published a series of in-depth conceptual studies dissecting global brand dilemmas, Gen Z consumer behavior, and media ecology.",
    highlights: [
      "Completed deep-dive investigations on Nike, Spotify, and Luxury Streetwear lore.",
      "Formulated structured frameworks for subculture marketing and content barbell distribution.",
      "Refined methodology for clearly distinguishing empirical observations from conceptual hypotheses."
    ]
  },
  {
    period: "2026 — Present",
    title: "Digital Craft & AI Workflows",
    subtitle: "Frontend Development & Applied Tech",
    category: "Exploration",
    description: "Expanded practical skills into modern web technologies, editorial digital design, and agentic AI pipelines.",
    highlights: [
      "Engineered bespoke interactive web experiences using React, TypeScript, and modern styling.",
      "Tested productivity and research workflows using cutting-edge LLMs and automation scripts.",
      "Launched this personal digital archive as a living portfolio of thinking and craft."
    ]
  },
  {
    period: "Looking Ahead",
    title: "Strategic Collaborations & Ventures",
    subtitle: "Where I Am Going",
    category: "Future",
    description: "Seeking ambitious internships, strategy fellowships, and collaborative projects at the crossroads of brand strategy, product innovation, and technology.",
    highlights: [
      "Open to brand consulting, marketing strategy, and creative technology roles.",
      "Eager to work alongside visionary teams building high-conviction digital products.",
      "Committed to lifelong learning, rigorous thinking, and uncompromising visual craft."
    ]
  }
];

export const INTEREST_TILES: InterestTile[] = [
  {
    id: "music",
    category: "Music",
    headline: "Sonic Architecture",
    shortDesc: "Electronic, Ambient, Hip-Hop & Deep Focus",
    expandedDetails: {
      curation: "Soundscapes that facilitate intense flow states and cultural observation. From UK garage rhythm to minimalist ambient drones.",
      favorites: ["Brian Eno & Jon Hopkins", "Overmono & Fred again..", "Kendrick Lamar & Tyler, The Creator", "Japanese Ambient from the 80s (Hiroshi Yoshimura)"],
      insight: "Music is the purest form of mood design; the right tempo alters cognitive capacity and perception of time."
    }
  },
  {
    id: "design",
    category: "Design",
    headline: "Editorial & Brutalism",
    shortDesc: "Swiss Typography, Grid Discipline & Restraint",
    expandedDetails: {
      curation: "Fascinated by high-contrast typography, strict layout grids, and minimalist physical print artifacts.",
      favorites: ["Josef Müller-Brockmann & International Typographic Style", "Dietrich Lubs & Dieter Rams (Braun Design)", "Massimo Vignelli", "Kinfolk & Cereal Magazine editorial layouts"],
      insight: "Restraint is the ultimate flex in visual design. What you leave out defines what matters."
    }
  },
  {
    id: "technology",
    category: "Technology",
    headline: "Agentic Systems & UX",
    shortDesc: "Human-AI Ergonomics & Digital Craft",
    expandedDetails: {
      curation: "Observing how AI transitions from text-box chatbots into ambient, background operating systems.",
      favorites: ["Agentic workflow design", "Spatial interface paradigms", "Open-source developer tooling", "High-craft web interactions (Linear, Stripe)"],
      insight: "The next wave of tech isn't about more features—it's about software that respects human attention."
    }
  },
  {
    id: "fitness",
    category: "Fitness",
    headline: "Physical Discipline",
    shortDesc: "Distance Running & Calisthenics Routine",
    expandedDetails: {
      curation: "Maintaining mental clarity and stamina through regular endurance running and structured resistance training.",
      favorites: ["5K & 10K road runs across Mumbai", "Bodyweight progressive overload", "Zone 2 aerobic endurance", "Deliberate recovery and cold exposure"],
      insight: "Physical discipline is the foundational anchor that provides cognitive stamina for complex problem solving."
    }
  },
  {
    id: "travel",
    category: "Travel",
    headline: "Urban Exploration",
    shortDesc: "Street Typography, Architecture & Coffee",
    expandedDetails: {
      curation: "Wandering through cities to observe local retail rituals, vernacular signage, and municipal transit design.",
      favorites: ["South Mumbai Art Deco architecture", "Tokyo's micro-neighborhood retail spaces", "Local specialty coffee culture", "Independent bookstores & record shops"],
      insight: "You understand a culture most accurately by looking at what its citizens preserve and how their street corners are organized."
    }
  },
  {
    id: "culture",
    category: "Culture",
    headline: "Behavior & Philosophy",
    shortDesc: "Behavioral Economics, Cinema & Essays",
    expandedDetails: {
      curation: "Exploring why humans adopt irrational behaviors and how cinema captures subtle emotional states.",
      favorites: ["Wong Kar-wai & Denis Villeneuve films", "Nassim Nicholas Taleb (Antifragile)", "Paul Graham essays", "Subcultural documentary archives"],
      insight: "Most human decisions are justified with logic after they were chosen with emotion and status signaling."
    }
  }
];

export const CURRENTLY_ITEMS: CurrentlyItem[] = [
  {
    type: "Learning",
    topic: "Digital Marketing & Behavioral Economics",
    detail: "Studying heuristic decision models, loss aversion, and pricing psychology in digital commerce.",
    meta: "Daily Sprints",
    notes: "Deepening analysis into Kahneman & Tversky's prospect theory applied to digital subscriptions."
  },
  {
    type: "Building",
    topic: "Personal Portfolio & Interactive Prototypes",
    detail: "Engineering this dark editorial web environment with custom interactions and modal case studies.",
    meta: "Active Codebase",
    notes: "Focusing on zero-dependency lightweight performance, typography hierarchy, and accessible UX."
  },
  {
    type: "Exploring",
    topic: "AI x Business Workflows",
    detail: "Experimenting with multi-step reasoning frameworks and automated competitive analysis scripts.",
    meta: "Research Lab",
    notes: "Investigating how small, agile teams can outpace traditional agencies using bespoke AI pipelines."
  },
  {
    type: "Reading",
    topic: "Thinking, Fast and Slow",
    detail: "By Daniel Kahneman — analyzing System 1 (fast, intuitive) vs System 2 (slow, deliberative) cognitive modes.",
    meta: "Page 284 of 499",
    notes: "Key takeaway: When designing consumer experiences, reduce System 2 cognitive strain while building intentional moments of reflection."
  }
];

export const ABOUT_QUESTIONS = [
  {
    q: "Why people behave the way they do",
    a: "Human action is rarely purely rational. We are guided by cognitive heuristics, status seeking, social imitation, and emotional narratives. Understanding these drivers is the foundation of both great marketing and thoughtful strategy."
  },
  {
    q: "How brands become memorable",
    a: "Memorable brands don't just sell features; they construct a worldview. They give people a vocabulary and an identity to signal who they are to the world. Lore and consistency beat temporary ad spend every time."
  },
  {
    q: "How businesses grow sustainably",
    a: "Sustainable growth comes from product-led retention and genuine defensible moats, not hyper-funded ad burning. A business that creates authentic customer loyalty can weather shifting market tides."
  },
  {
    q: "Technology, AI and the Future of Work",
    a: "AI commoditizes the baseline 'good enough' output. As synthetic content proliferates, the premium on human curation, nuanced taste, and authentic point-of-view will skyrocket."
  },
  {
    q: "Learning through experimentation",
    a: "Theory is only useful when stress-tested against reality. I believe in rapid conceptual prototyping—building, writing, observing, and iterating rather than staying stuck in theoretical perfection."
  }
];
