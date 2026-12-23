import { cafe } from "../data/cafe";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {cafe.name}. All rights reserved.</p>
        <p className="muted">Demo website · Built by IGNIQ Solutions</p>
      </div>
    </footer>
  );
}
