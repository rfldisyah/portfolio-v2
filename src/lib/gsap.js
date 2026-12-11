import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const MOTION_TOKENS = {
  easeOutExpo: 'expo.out',
  easeInOut: 'power3.inOut',
  easeBlueprint: 'power2.inOut',
  durMicro: 0.2,
  durSmall: 0.4,
  durMedium: 0.8,
  durLarge: 1.2,
  durScene: 1.6,
  staggerLetter: 0.06,
  staggerObject: 0.1,
};

export { gsap, ScrollTrigger };
