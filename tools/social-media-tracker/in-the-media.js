// Posts and articles about Carson and their work, shown in the "In the Media" carousel.
//
// To add one, copy a block below, paste it anywhere in the list and change the values.
// The carousel runs from newest to oldest, then starts again.
//
//   date      'YYYY-MM-DD', or 'YYYY-MM' when only the month is known
//   platform  where it was posted, such as 'LinkedIn', 'X' or 'Hackaday'
//   poster    who posted or wrote it
//   headline  a brief summary of what the post is about, in about 12 words or fewer
//   url       link to the original
//   photo     a square image saved in the in-the-media folder, showing the post's text, its best
//             picture, and the poster's face and name. The "Media creation guide" in the Drive
//             folder describes how to make one.
//   repostOf  only for a repost of someone else's post that is also in this list: the link of the
//             original. A repost is kept here as a record but not displayed, and needs no photo.
//
// Use \' for an apostrophe inside a value.

// Posts from the Drive sheet are left out of "Exciting Skin Projects in the Wild" when their link
// is in the list below, or when their author, headline or summary contains one of these words.
var ABOUT_CARSON = ['Kohlbrenner', 'GenTact', 'VARSkin'];

var IN_THE_MEDIA = [
  {
    date: '2026-12-12',
    platform: 'LinkedIn',
    poster: 'Alessandro Roncone',
    headline: 'Congratulations on the Humanoids 2026 presentation finalist award',
    url: 'https://www.linkedin.com/posts/alessandroroncone_humanoids2026-robotics-tactilesensing-activity-7537568976957083648-Jh4b',
    repostOf: 'https://www.linkedin.com/posts/matej-hoffmann-15ba3b281_humanoids2026-robotics-tactilesensing-activity-7536800533542494208-8Txx'
  },
  {
    date: '2026-12-10',
    platform: 'LinkedIn',
    poster: 'Matej Hoffmann',
    headline: '3D-printed touch skin is one of three presentation finalists at Humanoids 2026',
    url: 'https://www.linkedin.com/posts/matej-hoffmann-15ba3b281_humanoids2026-robotics-tactilesensing-activity-7536800533542494208-8Txx',
    photo: 'in-the-media/finalist-matej-hoffmann.jpg'
  },
  {
    date: '2026-12-09',
    platform: 'LinkedIn',
    poster: 'Alessandro Roncone',
    headline: '3D-printed impedance tomography sensors that fit complex shapes',
    url: 'https://www.linkedin.com/posts/alessandroroncone_always-fun-to-work-with-old-friends-matej-activity-7536517995368587264--39K',
    repostOf: 'https://www.linkedin.com/posts/matej-hoffmann-15ba3b281_humanoids2026-robotics-tactilesensing-share-7536508857217622016-GTTg/'
  },
  {
    date: '2026-12-09',
    platform: 'LinkedIn',
    poster: 'Matej Hoffmann',
    headline: 'Presenting the 3D-printed touch skin at Humanoids 2026',
    url: 'https://www.linkedin.com/posts/matej-hoffmann-15ba3b281_humanoids2026-robotics-tactilesensing-share-7536508857217622016-GTTg/',
    photo: 'in-the-media/humanoids-matej-hoffmann.jpg'
  },
  {
    date: '2026-08-25',
    platform: 'IRZ',
    poster: 'Arthur Lacoste',
    headline: 'A close look at how a 3D-printed skin locates touch with sixteen electrodes',
    url: 'https://irz.fr/en/articles/eit-skin-robots-sixteen-electrodes-en/',
    photo: 'in-the-media/eit-skin-arthur-lacoste.jpg'
  },
  {
    date: '2026-08-24',
    platform: 'Hackaday',
    poster: 'Maya Posch',
    headline: 'How a 3D-printed skin gives humanoid robots a sense of touch',
    url: 'https://hackaday.com/2026/08/24/3d-printed-skin-gives-robots-the-sensation-of-touch/',
    photo: 'in-the-media/eit-skin-maya-posch.jpg'
  },
  {
    date: '2026-06-06',
    platform: 'LinkedIn',
    poster: 'Alessandro Roncone',
    headline: 'Congratulations on the Best Poster Award at an ICRA 2026 workshop',
    url: 'https://www.linkedin.com/posts/alessandroroncone_congratulations-carson-kohlbrenner-and-activity-7468883091672154112-H3H1',
    repostOf: 'https://www.linkedin.com/posts/matej-hoffmann-15ba3b281_robotics-tactilesensing-robotskin-activity-7467521669482430464-hvAD'
  },
  {
    date: '2026-06-02',
    platform: 'LinkedIn',
    poster: 'Matej Hoffmann',
    headline: '3D-printed touch sensor wins Best Poster at an ICRA 2026 workshop',
    url: 'https://www.linkedin.com/posts/matej-hoffmann-15ba3b281_robotics-tactilesensing-robotskin-activity-7467521669482430464-hvAD',
    photo: 'in-the-media/best-poster-matej-hoffmann.jpg'
  },
  {
    date: '2026-05-31',
    platform: 'LinkedIn',
    poster: 'Alessandro Roncone',
    headline: 'The HIRO Group\'s talks and posters at ICRA 2026, including three by Carson',
    url: 'https://www.linkedin.com/posts/alessandroroncone_icra2026-icra2026-robotics-activity-7466900331663294464-iNtC',
    photo: 'in-the-media/icra-alessandro-roncone.jpg'
  },
  {
    date: '2026-03-24',
    platform: 'LinkedIn',
    poster: 'Caleb Escobedo',
    headline: 'GenTact-Prox: an open-source 3D-printed skin that senses nearby objects',
    url: 'https://www.linkedin.com/posts/caleb-escobedo-b08338158_robotics-skin-colorado-activity-7442009760133959681-XxMU',
    photo: 'in-the-media/gentact-prox-caleb-escobedo.jpg'
  },
  {
    date: '2026-03-17',
    platform: 'LinkedIn',
    poster: 'Alessandro Roncone',
    headline: 'Why robots should sense the space around them before contact',
    url: 'https://www.linkedin.com/posts/alessandroroncone_tactilesensing-proximitysensing-3dprinting-activity-7439731751033368577-lhTH',
    photo: 'in-the-media/gentact-prox-alessandro-roncone.jpg'
  },
  {
    date: '2025-09-06',
    platform: 'LinkedIn',
    poster: 'Helen Yu',
    headline: 'GenTact Toolbox designs custom touch skins for any robot',
    url: 'https://www.linkedin.com/posts/yuhelenyu_robotics-3dprinting-issacsim-activity-7370123623308656640-80wV',
    photo: 'in-the-media/gentact-helen-yu.jpg'
  },
  {
    date: '2025-07-06',
    platform: 'X',
    poster: 'Brett Adcock',
    headline: 'GenTact lets teams design full-body robot skins',
    url: 'https://x.com/adcock_brett/status/1941891039330988359',
    photo: 'in-the-media/gentact-brett-adcock.jpg'
  },
  {
    date: '2025-06-03',
    platform: 'CU Boulder',
    poster: 'Correll Lab',
    headline: 'A neural network that finds where a curved robot skin was touched',
    url: 'https://www.colorado.edu/lab/correll/2025/06/03/machine-learning-approach-contact-localization-variable-density-three-dimensional',
    photo: 'in-the-media/contact-localization-correll-lab.jpg'
  },
  {
    date: '2025-03',
    platform: 'Fabbaloo',
    poster: 'Fabbaloo',
    headline: 'A toolkit for 3D printing artificial skin that fits a robot\'s shape',
    url: 'https://www.fabbaloo.com/news/researchers-develop-3d-printed-artificial-skin-for-humanoid-robots',
    photo: 'in-the-media/gentact-fabbaloo.jpg'
  }
];
