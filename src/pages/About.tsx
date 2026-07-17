import { Link } from "react-router-dom";

export default function About() {
  return (
    <main>
      <h1>About</h1>
      <p>This page has its own title and meta description, proving per-route SEO works.</p>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
    </main>
  );
}
