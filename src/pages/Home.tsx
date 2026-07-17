import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <h1>Welcome to React SSR</h1>
      <p>This page is rendered on the server so search engines see real HTML.</p>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
    </main>
  );
}
