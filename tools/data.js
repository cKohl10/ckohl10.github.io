/*
  TOOLS DATA FILE
  ---------------
  To add a new tool, copy an entry below and fill in the fields:
  - name: Display name of the tool (required)
  - url: Link to the tool (use "" for "Coming soon" state - renders as non-clickable)
  - description: Short description of what the tool does (required)
  - icon: Optional emoji prefix (e.g. "🤖", "📊")
  - tag: Optional category tag (e.g. "AI", "Research")
*/
const TOOLS = [
  {
    name: "AI Conference Tracker",
    url: "ai-conference-tracker/index.html",
    description: "Track upcoming AI and robotics conferences and deadlines.",
    icon: "📅",
    tag: "AI"
  },
  {
    name: "Social Media Tracker",
    url: "social-media-tracker/index.html",
    description: "Posts and articles about artificial skin for robots, with links to the originals.",
    icon: "📰",
    tag: "Research"
  }
];
