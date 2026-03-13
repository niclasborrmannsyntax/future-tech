import { Link } from "react-router-dom";

interface HeaderProps {}

export default function Header(headerProps: HeaderProps) {
  return (
    <div className="bg-slate-700 flex flex-row gap-4 w-full items-center p-4 justify-between">
      <p className="text-2xl font-bold">FutureTech</p>
      <nav className="flex flex-row gap-4">
        <Link to="/">Home</Link>
        <Link to="news">News</Link>
        <Link to="podcasts">Podcasts</Link>
        <Link to="resources">Resources</Link>
        <Link to="contact">Contact</Link>
      </nav>
    </div>
  );
}
