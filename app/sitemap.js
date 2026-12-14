export default function sitemap() {
  const baseUrl = "https://bijoyer-rong.vercel.app";
  const routes = [
    "",
    "/templates",
    "/studio",
    "/infographics",
    "/history",
    "/wishes",
    "/about",
  ];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
