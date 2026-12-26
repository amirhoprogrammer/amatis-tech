import ContactMe from "./ContactMe";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <header className="flex items-center justify-between bg-brand-primary px-8">
      {/* w-[214px] = w-53.5 ,h-[95px] = h-23.75 */}
      <div className="w-53.5 h-23.75">
        <img src="../../public/logo.png" alt="majlesara" />
      </div>
      <Navbar />
      <ContactMe />
    </header>
  );
};

export default Header;
