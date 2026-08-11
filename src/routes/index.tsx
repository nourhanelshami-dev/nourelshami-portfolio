import { createFileRoute } from "@tanstack/react-router";

// The deliverable is a plain HTML/CSS/JS site in public/portfolio.
// This route embeds it so the live preview shows the real portfolio.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nourhan Elshami | Programming Instructor & Developer" },
      {
        name: "description",
        content:
          "Portfolio of Nourhan Elshami, programming instructor and full-stack developer working with PHP, MySQL, Vue.js and React.",
      },
      {
        property: "og:title",
        content: "Nourhan Elshami | Programming Instructor & Developer",
      },
      {
        property: "og:description",
        content:
          "Teaching programming and building modern, responsive web applications.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/portfolio/index.html"
      title="Nourhan Elshami portfolio"
      className="h-screen w-screen border-0"
    />
  );
}
