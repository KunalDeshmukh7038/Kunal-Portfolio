import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kunal Deshmukh | Desktop Support & Cybersecurity Portfolio" },
      {
        name: "description",
        content:
          "Explore Kunal Deshmukh’s desktop support experience, Windows infrastructure skills, practical project plans and cybersecurity learning journey in Pune, India.",
      },
      { property: "og:title", content: "Kunal Deshmukh | IT Infrastructure & Cybersecurity" },
      {
        property: "og:description",
        content:
          "Keeping systems running. Strengthening infrastructure. Building a more secure digital world. Explore my professional journey and practical labs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});
