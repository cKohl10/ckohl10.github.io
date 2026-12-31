/*
  SOCIAL MEDIA TRACKER CONFIGURATION
  ----------------------------------
  The page reads this address every time it opens, so new rows in the sheet show up without a push.
  1. In the "Artificial Skin on Robots Tracker" sheet: File > Share > Publish to web
  2. Choose the "Posts" tab (not "Entire Document") and "Comma-separated values (.csv)"
  3. Publish, copy the address and paste it below
  While csvUrl is empty the page shows saved-posts.csv, a copy of the tab from 2026-12-31.

  Columns are found by how their heading starts: Date posted, Platform, Author, Organization,
  Post link and What the post says. Two optional ones: Headline (replaces the summary) and Photo (an image address).
*/
const SOCIAL_TRACKER_CONFIG = {
  csvUrl: ""
};
