'use client';

import { motion } from 'framer-motion';

const DIRECTION_OFFSET = {
  up:    { y: 40,  x: 0   },
  down:  { y: -40, x: 0   },
  left:  { x: 40,  y: 0   },
  right: { x: -40, y: 0   },
  none:  { x: 0,   y: 0   },
};

/**
 * FadeIn
 *
 * Props:
 *   children   – content to animate
 *   as         – HTML/motion tag to render  (default: 'div')
 *   direction  – 'up' | 'down' | 'left' | 'right' | 'none'  (default: 'up')
 *   duration   – animation duration in seconds  (default: 0.6)
 *   delay      – animation delay in seconds     (default: 0)
 *   once       – only animate on first entry    (default: true)
 *   amount     – viewport threshold 0–1         (default: 0.2)
 *   className  – extra classes
 */
export default function FadeIn({
  children,
  as = 'div',
  direction = 'up',
  duration = 0.6,
  delay = 0,
  once = true,
  amount = 0.2,
  className = '',
  ...rest
}) {
  const Tag = motion[as] ?? motion.div;
  const offset = DIRECTION_OFFSET[direction] ?? DIRECTION_OFFSET.up;

  return (
    <Tag
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98], // custom spring-like cubic bezier
      }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * FadeInStagger
 *
 * Wraps a list of items and staggers each child's FadeIn automatically.
 * Children must be FadeIn components (or any motion elements).
 *
 * Props:
 *   stagger  – delay between each child in seconds  (default: 0.1)
 *   children
 *
 * Usage:
 *   <FadeInStagger stagger={0.12}>
 *     <FadeIn><Card /></FadeIn>
 *     <FadeIn><Card /></FadeIn>
 *     <FadeIn><Card /></FadeIn>
 *   </FadeInStagger>
 */
export function FadeInStagger({ children, stagger = 0.1, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * FadeInItem
 *
 * Use inside FadeInStagger. Inherits the stagger timing automatically —
 * no delay prop needed.
 *
 * Props:
 *   direction  – same as FadeIn  (default: 'up')
 *   className
 *
 * Usage:
 *   <FadeInStagger>
 *     <FadeInItem><Card /></FadeInItem>
 *     <FadeInItem direction="left"><Card /></FadeInItem>
 *   </FadeInStagger>
 */
export function FadeInItem({
  children,
  direction = 'up',
  className = '',
  ...rest
}) {
  const offset = DIRECTION_OFFSET[direction] ?? DIRECTION_OFFSET.up;

  return (
    <motion.div
      variants={{
        hidden:  { opacity: 0, ...offset },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}


/* ─── Usage examples ───────────────────────────────────────────────────────────

  // 1. Basic — same as before, but with better easing
  <FadeIn>
    <Hero />
  </FadeIn>

  // 2. Direction + delay
  <FadeIn direction="left" delay={0.2}>
    <AboutCard />
  </FadeIn>

  // 3. Render as a <section> — no extra wrapper div
  <FadeIn as="section" direction="none">
    <Contact />
  </FadeIn>

  // 4. Staggered list — cleanest pattern for grids/cards
  <FadeInStagger stagger={0.12}>
    {projects.map((p) => (
      <FadeInItem key={p.id}>
        <ProjectCard {...p} />
      </FadeInItem>
    ))}
  </FadeInStagger>

  // 5. Mixed directions inside a stagger
  <FadeInStagger>
    <FadeInItem direction="left"><StepOne /></FadeInItem>
    <FadeInItem direction="up"><StepTwo /></FadeInItem>
    <FadeInItem direction="right"><StepThree /></FadeInItem>
  </FadeInStagger>

────────────────────────────────────────────────────────────────────────────── */