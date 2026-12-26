import { ChevronDown } from "lucide-react";
const Navbar = () => {
  return (
    <nav className="flex items-center justify-center">
      <ul className="flex items-center justify-center gap-4">
        <li className="text-brand-secondary flex cursor-pointer">مجلس آرا</li>
        <li className="flex gap-2 ">
          خدمات <ChevronDown />
        </li>
        <li className="flex cursor-pointer">مقالات</li>
        <li className="flex cursor-pointer">درباره ما</li>
        <li className="flex cursor-pointer">تماس با ما</li>
      </ul>
    </nav>
  );
};

export default Navbar;
