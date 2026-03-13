import { Link } from "react-router-dom";

interface FooterProps {}

export default function Footer(footerProps: FooterProps) {
  return (
    <div className="bg-slate-700 w-full flex flex-col gap-4 p-4">
      <p className="text-4xl font-bold">FutureTech</p>
      <Link to="/">Home</Link>
      <Link to="news">News</Link>
      <Link to="podcasts">Podcasts</Link>
      <Link to="resources">Resources</Link>
      <Link to="contact">Contact</Link>
    </div>
  );
}
