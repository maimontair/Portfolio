import ScrollReveal from 'scrollreveal';

// ScrollReveal touches `window`, so it only exists in the browser (gatsby-node swaps it for a
// null loader during the HTML build).
const sr: scrollReveal.ScrollRevealObject | null =
  typeof window === 'undefined' ? null : ScrollReveal();

export default sr;
