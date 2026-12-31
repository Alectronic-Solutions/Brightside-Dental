/** The four stages the tooth goes through on the home page. Prices are samples. */
export const STAGES = [
  {
    id: "healthy",
    short: "Healthy",
    title: "This one's fine",
    body: "Hard enamel outside, softer dentin under it, and the nerve in the middle. Nothing to fix, so you get a cleaning and go home.",
    price: "$180",
    what: "Exam, X-rays and cleaning. One visit.",
  },
  {
    id: "soft-spot",
    short: "Soft spot",
    title: "A soft spot in the enamel",
    body: "You can't feel it yet. We show it to you on the screen, paint on fluoride, and check it again next time. No drilling.",
    price: "$45",
    what: "Fluoride treatment. A few minutes.",
  },
  {
    id: "cavity",
    short: "Cavity",
    title: "Now it's a cavity",
    body: "It got through the enamel and into the softer layer, where it spreads faster. Cold drinks may start to sting. We clean it out and fill it.",
    price: "$220",
    what: "One filling. One visit, about an hour.",
  },
  {
    id: "nerve",
    short: "Nerve",
    title: "It reached the nerve",
    body: "This is the one that can keep you up at night. Saving the tooth usually takes a root canal and a crown.",
    price: "$2,400",
    what: "Root canal and crown. Two or three visits.",
  },
] as const;
