import { Outlet, ScrollRestoration } from "react-router";
import Nav from "./Nav";
import Footer from "./Footer";

function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}

export default Layout;
