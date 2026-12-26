import ContactMe from "./ContactMe";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <header className="flex items-center justify-between px-8 py-4">
      {/* w-[214px] = w-53.5 ,h-[95px] = h-23.75 */}
      <div className="w-50 h-20">
        <img src="../../public/logo.png" alt="majlesara" />
      </div>
      <Navbar />
      <ContactMe />
    </header>
  );
};

export default Header;
