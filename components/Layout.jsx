import Navbar from "./Navbar.jsx";
import Footer from "./footer.jsx";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default Layout;