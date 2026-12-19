import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="hero dark">
      <div className="aurora"><i /><i /><i /></div>
      <div className="wrap col center" style={{ alignItems: "center", gap: 24, position: "relative" }}>
        <span className="eyebrow">404</span>
        <h1 className="h1">This page took a <span className="grad">detour.</span></h1>
        <p className="lead">The page you’re looking for isn’t here.</p>
        <Link to="/" className="btn p">Back to home</Link>
      </div>
    </section>
  );
}
