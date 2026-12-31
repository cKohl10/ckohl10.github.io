/*
  POSTS SHOWN ON THE SOCIAL MEDIA TRACKER
  ---------------------------------------
  To add a post, copy an entry and fill in the fields. Order does not matter: the page sorts by date.
  - date: day it was posted, YYYY-MM-DD
  - platform: where it was found (X, LinkedIn, YouTube, or the name of the news site)
  - poster: person, company or outlet that posted it
  - headline: the title of the article or video, or the opening line of a post
  - url: link to the original post or article
  - photo: file name in photos/ (16:9, about 800 px wide). Use "" if the post has no photo.
*/
const POSTS = [
  { date: "2026-12-14", platform: "Unite.AI", poster: "Unite.AI", headline: "Hundreds of Millions of Yuan Flow to Daimon Robotics in Strategic Round", url: "https://www.unite.ai/hundreds-of-millions-of-yuan-flow-to-daimon-robotics-in-strategic-round/", photo: "daimon-round.jpg" },
  { date: "2026-11-25", platform: "X", poster: "Paweł Budzianowski", headline: "Vision shows a robot where things are. It can't tell it how hard to squeeze", url: "https://x.com/pfbudzianowski/status/2125609203469299831", photo: "tactile-elastomer.jpg" },
  { date: "2026-11-23", platform: "The Robot Belt", poster: "The Belt", headline: "Yuanchu Wuwu Raises Angel Round Backed by AI2 Robotics and Songyan", url: "https://robotbelt.com/electronic-skin-startup-tft-angel-round/", photo: "yuanchu-round.jpg" },
  { date: "2026-11-11", platform: "SouthwardTech", poster: "Reid Xavier", headline: "Nvidia used Tashan sensors to teach a robot to open a jar", url: "https://southwardtech.com/nvidia-tashan-fingertip-sensors-robot-grip/", photo: "nvidia-tashan.jpg" },
  { date: "2026-10-27", platform: "TechNode", poster: "TechNode Feed", headline: "Robot electronic-skin startup MoSense raises around RMB 100 million in angel-plus funding", url: "https://technode.com/2026/10/27/robot-electronic-skin-startup-mosense-raises-around-rmb-100-million-in-angel-plus-fun", photo: "mosense-round.jpg" },
  { date: "2026-10-14", platform: "X", poster: "Techniahqrobot", headline: "Tesla's patent describes flexible sensor arrays that conform to the curved surfaces of fingers, thumb and palm", url: "https://x.com/techniahqrobot/status/2110273223325614479", photo: "tesla-patent.jpg" },
  { date: "2026-08-05", platform: "X", poster: "Holiday Robotics", headline: "Our tactile sensors are built in-house. Here's one feeling a paintbrush.", url: "https://x.com/holidayrobots/status/2085224670014648831", photo: "holiday-tactile.jpg" },
  { date: "2026-07-26", platform: "YouTube", poster: "CNET", headline: "Touching the New Humanoid Robot With 'Smart Skin'", url: "https://www.youtube.com/watch?v=3vGWIPIDpB4", photo: "gene01-smart-skin.jpg" },
  { date: "2026-07-02", platform: "YouTube", poster: "SDU Soft Robotics", headline: "SDU researcher develops touch-sensitive robot skin free of electronics", url: "https://www.youtube.com/watch?v=8mrAvROJxnw", photo: "sdu-fluidic-skin.jpg" },
  { date: "2026-07-02", platform: "X", poster: "Robots Digest", headline: "TACTX tackles one of tactile robotics' biggest problems: every tactile sensor speaks a different \"language\"", url: "https://x.com/robotsdigest/status/2072731991288730043", photo: "tactx.jpg" },
  { date: "2026-04-13", platform: "YouTube", poster: "AIDIN ROBOTICS", headline: "AIDIN Tactile Sensor (ATT)", url: "https://www.youtube.com/watch?v=rdRRKKE5x88", photo: "aidin-tactile.jpg" },
  { date: "2026-04-03", platform: "X", poster: "CyberRobo", headline: "JQ Industries equipped the Unitree G1 humanoid robot with a fabric-based electronic skin", url: "https://x.com/CyberRobooo/status/2040089149554786451", photo: "jq-fabric-skin.jpg" },
  { date: "2026-01-08", platform: "X", poster: "Shining Science", headline: "Breakthrough electronic skin lets robots feel", url: "https://x.com/ShiningScience/status/2009392552353648751", photo: "neuromorphic-skin.jpg" }
];
