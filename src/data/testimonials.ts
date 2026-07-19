import type { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Priya Mehta",
    role: "Senior Frontend Engineer",
    company: "Stripe",
    avatar: "PM",
    content:
      "CareerFlow's AI match scored my resume against roles I would have skipped. I landed interviews at three companies in two weeks — the skill gap insights were eerily accurate.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Marcus Chen",
    role: "Engineering Manager",
    company: "Notion",
    avatar: "MC",
    content:
      "We posted a role and got higher-signal applicants than any other board. The product feels as polished as Linear — candidates notice that quality too.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Aisha Rahman",
    role: "Product Designer",
    company: "Figma",
    avatar: "AR",
    content:
      "The saved jobs + compare flow saved me hours. Dark mode, command palette, instant filters — it just gets out of the way so I can focus on the right opportunities.",
    rating: 5,
  },
];
