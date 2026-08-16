import Link from "next/link";
import { profile } from "@/data/site";

export default function Header() {
  return (
    <header className="masthead">
      <div className="masthead-inner">
        <div>
          <Link href="#top" className="masthead-name">{profile.name}</Link>
          <div className="masthead-role">{profile.role}</div>
        </div>
        <nav className="masthead-nav">
          <Link href="#about" className="masthead-link">About</Link>
          <Link href="#work" className="masthead-link">Work</Link>
          <Link href="#contact" className="masthead-link">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
