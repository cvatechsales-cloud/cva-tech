import Navbar from "./Navbar";
import Footer from "./Footer";
import ContactModal from "./ContactModal";

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <ContactModal />
    </>
  );
}
