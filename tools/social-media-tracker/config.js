/*
  SOCIAL MEDIA TRACKER CONFIGURATION
  ----------------------------------
  "Exciting Skin Projects in the Wild" reads the "Posts" tab of the "Artificial Skin on Robots
  Tracker" sheet every time the page opens, so none of its posts or images are stored here.
  Posts about Carson are kept in in-the-media.js instead.

  csvUrl comes from File > Share > Publish to web in the sheet, with only the "Posts" tab chosen
  and the format set to CSV. The "Post Thumbnails" folder in Drive must stay shared as
  "Anyone with the link: Viewer".

  Columns are found by how their heading starts: Date posted, Platform, Author, Organization,
  Post link, What the post says and Thumbnail. An optional Headline column replaces the summary.
  Thumbnail is a Google Drive file link written as text. A post without one gets a plain tile.
*/
const SOCIAL_TRACKER_CONFIG = {
  csvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQGcdDK71qI4SUkIPA18G3ymUQgSqMq3jnn9qJ_wf0TaR_wXjGCn5ld1yQCyDAmOcur_7lIT0iOTlk1/pub?gid=1804693744&single=true&output=csv"
};
