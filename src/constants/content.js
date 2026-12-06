import { FileText, Flag, GitMerge, HardDrive, Keyboard, Moon, Package, Route, Sparkles, Split } from 'lucide-react'

// Every word on the page. Honest by rule: only claim what Adertha does today; anything else is marked as roadmap.

export const HERO = {
  eyebrow: 'Free · Runs on your machine · Early access',
  title: ['Your team,', 'back on one plan.'],
  subtitle:
    'Adertha turns your design doc into a living map of the work. Every part traces back to why it exists, so everyone builds from the same plan instead of their own version of it.',
  secondary: 'See how it works',
  note: 'Free. No account. Your work stays on your computer.',
}

export const PROBLEM = {
  kicker: 'Why',
  title: 'Every team starts aligned. Then the work splits.',
  lead:
    'The plan gets written once, in a doc. Then the work fans out into tickets, branches and side conversations, and each person quietly fills the gaps with their own understanding. Nobody decided to drift. It just happens.',
  pains: [
    {
      title: 'The plan lives in a doc nobody reopens',
      text: 'It was clear on day one. By week three it is a link at the bottom of a channel.',
    },
    {
      title: 'Everyone codes from their own understanding',
      text: 'Five people, five slightly different products. You find out at integration time.',
    },
    {
      title: 'Trackers show the tasks, not the why',
      text: 'Boards, standups and reviews tell you what is moving. Not whether it still points at the goal.',
    },
  ],
  stat: {
    value: '95%',
    text: 'of a company’s employees, on average, are unaware of or do not understand its strategy.',
    source: 'Kaplan & Norton, “The Office of Strategy Management”, Harvard Business Review, 2005',
    url: 'https://hbswk.hbs.edu/item/the-office-of-strategy-management',
  },
}

export const NAME_STORY = {
  word: 'Adertha',
  phonetic: '/a·dér·tha/',
  meaning: 'Sindarin, verb: to reunite.',
  text:
    'We named it for what it does. Adertha takes a team that has drifted into separate pieces of work and brings it back to one shared plan, then keeps it there.',
}

export const STEPS = [
  {
    icon: FileText,
    title: 'Start with the design doc',
    text: 'Every Bora (a project) begins at its source of truth. Link your doc from Google Docs, Notion or Confluence, or attach the file.',
  },
  {
    icon: Split,
    title: 'Split it into parts',
    text: 'Break the work into largely independent parts, then split those again, as deep as the work goes. Two parts can lead into one: that is a merge.',
  },
  {
    icon: Flag,
    title: 'Bring it together',
    text: 'Everything heads to the same finish line: the MVP, then Shipped. You can see at a glance how far the Bora has come.',
  },
]

export const FEATURES = [
  {
    icon: Route,
    title: 'Every part traces back to the plan',
    text: 'Hover any part and its path lights up, all the way back to the design doc. The why is always one glance away.',
    size: 'wide',
    art: true,
  },
  {
    icon: GitMerge,
    title: 'Real flowcharts, not just trees',
    text: 'Drag from one part to another to connect them. Work that comes together, comes together on the map too.',
  },
  {
    icon: Keyboard,
    title: 'Keyboard-first',
    text: 'Tab adds a part below, Enter renames, Delete removes. Sketch a whole plan without touching the mouse.',
    keys: ['Tab', 'Enter', 'Del'],
  },
  {
    icon: HardDrive,
    title: 'Local-first and private',
    text: 'Adertha runs entirely on your computer. Its engine listens only on your machine, and your data stays in your home folder.',
  },
  {
    icon: Sparkles,
    title: 'Calm by design',
    text: 'Warm neutrals, one soft accent, motion only where it means something. Software that gets out of the way of the work.',
  },
  {
    icon: Moon,
    title: 'Light and dark',
    text: 'Follows your system, or pick one. Both are designed, not inverted.',
  },
  {
    icon: Package,
    title: 'One download, nothing else to install',
    text: 'The engine, the interface and the runtime they need are packed into a single installer for Windows, macOS and Linux. No Java to set up, no server to run, no account to create.',
    size: 'wide',
  },
]

export const ROADMAP = [
  {
    stage: 'Now',
    items: [
      'Boras with a vision and description',
      'Design doc as the root: link or attach',
      'Parts at any depth, with merges',
      'Path-to-the-plan highlighting',
      'MVP and Shipped finish line',
    ],
  },
  {
    stage: 'Next',
    items: [
      'Everything saved and synced to your local core',
      'Part details: owner, status, notes',
      'Milestones that light up as their parts are done',
      'Write the design doc inside Adertha',
    ],
  },
  {
    stage: 'Later',
    items: [
      'Share a Bora with your team',
      'Link parts to the code that implements them, with your permission',
      'Spot drift: work that no longer points at the plan',
    ],
  },
]


export const FAQ = [
  {
    q: 'Is Adertha free?',
    a: 'Yes. There is no account, no subscription and no trial. Download it and use it.',
  },
  {
    q: 'Where does my data live?',
    a: 'On your computer, in a folder called .adertha in your home directory. Adertha’s engine only accepts connections from your own machine. Nothing is sent to a server.',
  },
  {
    q: 'Which systems does it run on?',
    a: 'Windows 10 and 11, macOS on Apple Silicon, and Linux (AppImage). Everything it needs is bundled: you do not need to install Java or anything else.',
  },
  {
    q: 'Windows or macOS warned me about the installer. Is it safe?',
    a: 'The installers are not code-signed yet, which costs money we have not spent. On Windows choose More info, then Run anyway. On macOS open System Settings, Privacy & Security, then Open Anyway. If your PC has Smart App Control turned on, Windows will not allow unsigned apps at all; signing is on the roadmap.',
  },
  {
    q: 'What is a Bora?',
    a: 'A Bora is a project. Each one has a vision, a design doc at its root, and the parts of the work branching out below it.',
  },
  {
    q: 'Can my team use it together?',
    a: 'Not yet. Today a Bora lives on one machine. Sharing a Bora with your team is the biggest item on the roadmap.',
  },
]

export const CLOSING = {
  title: 'Bring your team back together.',
  text: 'Start your first Bora in a minute. It is free, and it stays on your machine.',
}

export const FOOTER = {
  tagline: 'Reunite your team with its vision.',
  built: 'Built with Java, Spring Boot, React and Electron.',
}
