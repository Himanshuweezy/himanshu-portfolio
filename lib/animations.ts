export const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: "easeOut",
    },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export const cardHover = {
  rest: { y: 0, boxShadow: "0 0 0px rgba(212, 168, 83, 0)" },
  hover: {
    y: -4,
    boxShadow: "0 0 24px rgba(212, 168, 83, 0.2), 0 0 8px rgba(212, 168, 83, 0.1)",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};
