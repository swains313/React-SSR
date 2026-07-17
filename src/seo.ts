// Per-route SEO metadata. The server looks this up by URL and injects it
// into the <head> so each page has its own title + description for crawlers.
export type Meta = { title: string; description: string };

export const seo: Record<string, Meta> = {
  "/": {
    title: "Home | React SSR App",
    description: "Welcome to our React SSR app, rendered on the server for great SEO.",
  },
  "/about": {
    title: "About | React SSR App",
    description: "Learn about this React SSR proof-of-concept and how per-page SEO works.",
  },
};

export const defaultMeta: Meta = {
  title: "React SSR App",
  description: "A server-side rendered React app for better SEO.",
};
