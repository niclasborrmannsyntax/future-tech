import { type PropsWithChildren } from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout({ children }: PropsWithChildren) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children ?? <Outlet />}</main>
      <Footer />
    </>
  );
}
