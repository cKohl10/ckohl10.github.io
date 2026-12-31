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
    url: "",
    description: "Track upcoming AI and robotics conferences and deadlines.",
    icon: "📅",
    tag: "AI"
    /*
      PRIVACY REQUIREMENTS (when built):
      - Paper-fit panel runs entirely in browser
      - No fetch/POST, analytics, or third-party calls with paper text
      - No localStorage/cookies unless explicit opt-in toggle (default off)
      - Only network request: GET of published CSV (+ pinned static assets)
      - Display note: "Your paper details stay in your browser."
    */
  }
];
