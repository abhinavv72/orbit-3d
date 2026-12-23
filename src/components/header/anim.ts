const fade = { duration: 0.25, ease: "easeOut" as const };

export const opacity = {
  initial: { opacity: 0 },
  open: { opacity: 1, transition: fade },
  closed: { opacity: 0, transition: fade },
};

export const panel = {
  initial: { opacity: 0, y: -10 },
  enter: { opacity: 1, y: 0, transition: fade },
  exit: { opacity: 0, y: -10, transition: { duration: 0.15 } },
};

export const translate = {
  initial: { y: "100%", opacity: 0 },
  enter: (i: number[]) => ({ y: 0, opacity: 1, transition: { ...fade, delay: i[0] } }),
  exit: (i: number[]) => ({ y: "100%", opacity: 0, transition: { ...fade, delay: i[1] } }),
};
