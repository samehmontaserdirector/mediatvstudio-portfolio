// The intro film that opens the page.
// It is served from the site root (intro.mp4) rather than bundled, so the film can be added or
// replaced without rebuilding the code around it.
//
// SWITCH: set this to 'intro.mp4' once intro.mp4 sits next to index.html in the built site.
// While it is '' the intro section shows the film's poster frame only.
export const introSrc = 'intro.mp4';

import introPoster from './intro-poster.jpg';
export { introPoster };
