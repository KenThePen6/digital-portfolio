// ============================================================
//  EDIT YOUR PROJECTS HERE
//  - "featured: true" shows a ⭐ star on the card
//  - "tier: 'main'" puts it in Main projects, 'side' in Side projects
//  - links: add as many as you want. Common ones: source, demo, article
//  - Leave a link out entirely to hide that button
// ============================================================

export const projects = [
  {
    name: 'AI Research Assistant',
    tier: 'main',
    featured: true,
    tech: ['Python', 'Flask', 'HTML/CSS'],
    description:
      'A modular research assistant that takes a user prompt, structures a response, and organizes academic source summaries into citation-ready output. ~1,200 lines of Python across 5+ interconnected classes following OOP principles.',
    links: {
      source: 'https://github.com/KenThePen6/ai-research-assistant',
      demo: 'https://ai-research-assistant-chi-nine.vercel.app',
    },
  },
  {
    name: 'Inventory Manager',
    tier: 'main',
    featured: true,
    tech: ['Python', 'Flask', 'SQLite', 'QR Codes'],
    description:
      'A QR-code-based inventory management system I built as a Software Engineer Intern at Help Me Stream Research Foundation. Tracks hundreds of donated items and devices with check-in/check-out, bin and location tracking, QR label generation, donation intake, and an admin dashboard. The live demo runs on sample data, fully disconnected from any real system — the admin area is open, so feel free to explore everything.',
    links: {
      demo: 'https://inventory-manager-kenan.vercel.app',
    },
  },
  {
    name: 'Battleship',
    tier: 'main',
    featured: true,
    tech: ['C#', '.NET 8', 'JavaScript'],
    description:
      'A Battleship game built two ways: an object-oriented C# console version (Factory pattern, fleet-file parsing, clean model/ship/game separation) and a no-dependency browser rebuild that reuses the same rules and adds a full GUI with a computer opponent.',
    links: {
      source: 'https://github.com/KenThePen6/battleship',
      demo: 'https://battleship-kenan.vercel.app',
    },
  },
]
