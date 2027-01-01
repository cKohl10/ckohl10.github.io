// Posts and articles about Carson and their work, shown in the "In the Media" carousel.
//
// To add one, copy a block below, paste it anywhere in the list and change the values.
// The carousel runs from newest to oldest, then starts again.
//
//   date      'YYYY-MM-DD', or 'YYYY-MM' when only the month is known
//   event     a short label for what the post is about. Posts about the same thing share a label
//   show      true for the highest-impact post of each event, false for the others. Posts set to
//             false stay here as a record but are not displayed
//   platform  where it was posted, such as 'LinkedIn', 'X' or 'Hackaday'
//   poster    who posted or wrote it
//   headline  a brief summary of what the post is about, in about 12 words or fewer
//   url       link to the original
//   photo     an image file saved in the in-the-media folder, a full web address, or a
//             Google Drive share link. Leave it as '' to show the platform's name instead.
//
// Use \' for an apostrophe inside a value.

// Posts from the Drive sheet are left out of "Exciting Skin Projects in the Wild" when their link
// is in the list below, or when their author, headline or summary contains one of these words.
var ABOUT_CARSON = ['Kohlbrenner', 'GenTact', 'VARSkin'];

var IN_THE_MEDIA = [
  {
    date: '2026-12-12',
    event: 'humanoids-2026',
    show: false,
    platform: 'LinkedIn',
    poster: 'Alessandro Roncone',
    headline: 'Congratulations on the Best Interactive Presentation Finalist award at Humanoids 2026',
    url: 'https://www.linkedin.com/posts/alessandroroncone_humanoids2026-robotics-tactilesensing-activity-7537568976957083648-Jh4b',
    photo: 'in-the-media/humanoids-2026-finalist.jpg'
  },
  {
    date: '2026-12-10',
    event: 'humanoids-2026',
    show: true,
    platform: 'LinkedIn',
    poster: 'Matej Hoffmann',
    headline: '3D-printed touch skin is one of three presentation finalists at Humanoids 2026',
    url: 'https://www.linkedin.com/posts/matej-hoffmann-15ba3b281_humanoids2026-robotics-tactilesensing-activity-7536800533542494208-8Txx',
    photo: 'in-the-media/humanoids-2026-finalist.jpg'
  },
  {
    date: '2026-12-09',
    event: 'humanoids-2026',
    show: false,
    platform: 'LinkedIn',
    poster: 'Alessandro Roncone',
    headline: '3D printing high-resolution impedance tomography sensors that conform to complex shapes',
    url: 'https://www.linkedin.com/posts/alessandroroncone_always-fun-to-work-with-old-friends-matej-activity-7536517995368587264--39K',
    photo: 'in-the-media/humanoids-2026-session.jpg'
  },
  {
    date: '2026-12-09',
    event: 'humanoids-2026',
    show: false,
    platform: 'LinkedIn',
    poster: 'Matej Hoffmann',
    headline: 'Presenting a 3D-printed conformal EIT skin at the Humanoids 2026 interactive session',
    url: 'https://www.linkedin.com/posts/matej-hoffmann-15ba3b281_humanoids2026-robotics-tactilesensing-share-7536508857217622016-GTTg/',
    photo: 'in-the-media/humanoids-2026-session.jpg'
  },
  {
    date: '2026-08-25',
    event: 'eit-skin-paper',
    show: false,
    platform: 'IRZ',
    poster: 'Arthur Lacoste',
    headline: 'Robot touch fits in sixteen electrodes',
    url: 'https://irz.fr/en/articles/eit-skin-robots-sixteen-electrodes-en/',
    photo: 'in-the-media/irz.jpg'
  },
  {
    date: '2026-08-24',
    event: 'eit-skin-paper',
    show: true,
    platform: 'Hackaday',
    poster: 'Maya Posch',
    headline: 'How a 3D-printed skin gives humanoid robots a sense of touch',
    url: 'https://hackaday.com/2026/08/24/3d-printed-skin-gives-robots-the-sensation-of-touch/',
    photo: 'in-the-media/hackaday.jpg'
  },
  {
    date: '2026-06-06',
    event: 'icra-2026',
    show: true,
    platform: 'LinkedIn',
    poster: 'Alessandro Roncone',
    headline: '3D-printed touch sensor wins Best Poster at an ICRA 2026 workshop',
    url: 'https://www.linkedin.com/posts/alessandroroncone_congratulations-carson-kohlbrenner-and-activity-7468883091672154112-H3H1',
    photo: 'in-the-media/icra-2026-best-poster.jpg'
  },
  {
    date: '2026-05-31',
    event: 'icra-2026',
    show: false,
    platform: 'LinkedIn',
    poster: 'Alessandro Roncone',
    headline: 'The HIRO Group at ICRA 2026 in Vienna, including three presentations by Carson',
    url: 'https://www.linkedin.com/posts/alessandroroncone_icra2026-icra2026-robotics-activity-7466900331663294464-iNtC',
    photo: ''
  },
  {
    date: '2026-03-24',
    event: 'gentact-prox',
    show: true,
    platform: 'LinkedIn',
    poster: 'Caleb Escobedo',
    headline: 'GenTact-Prox: an open-source 3D-printed skin that senses nearby objects',
    url: 'https://www.linkedin.com/posts/caleb-escobedo-b08338158_robotics-skin-colorado-activity-7442009760133959681-XxMU',
    photo: 'in-the-media/gentact-prox.jpg'
  },
  {
    date: '2025-09-06',
    event: 'gentact-toolbox',
    show: true,
    platform: 'LinkedIn',
    poster: 'Helen Yu',
    headline: 'GenTact Toolbox designs custom touch skins for any robot',
    url: 'https://www.linkedin.com/posts/yuhelenyu_robotics-3dprinting-issacsim-activity-7370123623308656640-80wV',
    photo: '../../media/projects/gentact-toolbox-demo.jpg'
  },
  {
    date: '2025-07-06',
    event: 'gentact-toolbox',
    show: false,
    platform: 'X',
    poster: 'Brett Adcock',
    headline: 'CU Boulder researchers introduced GenTact, a toolbox to design full-body skins for robots',
    url: 'https://x.com/adcock_brett/status/1941891039330988359',
    photo: 'in-the-media/brett-adcock.jpg'
  },
  {
    date: '2025-06-03',
    event: 'contact-localization',
    show: true,
    platform: 'CU Boulder',
    poster: 'Correll Lab',
    headline: 'A neural network that finds where a curved robot skin was touched',
    url: 'https://www.colorado.edu/lab/correll/2025/06/03/machine-learning-approach-contact-localization-variable-density-three-dimensional',
    photo: 'in-the-media/correll-lab.jpg'
  },
  {
    date: '2025-03',
    event: 'gentact-toolbox',
    show: false,
    platform: 'Fabbaloo',
    poster: 'Fabbaloo',
    headline: 'Researchers Develop 3D Printed Artificial Skin for Humanoid Robots',
    url: 'https://www.fabbaloo.com/news/researchers-develop-3d-printed-artificial-skin-for-humanoid-robots',
    photo: '../../media/projects/gentact-toolbox.jpg'
  }
];
