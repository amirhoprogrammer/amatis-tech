import { Flower2 } from "lucide-react";

const ContactMe = () => {
  return (
    <section className="flex gap-2 py-2">
      <div className="flex items-center justify-center border-t border-b border-brand-text bg-brand-secondary text-white py-2 px-4">
        تاج و گل
        <Flower2 />
      </div>
      <div className="border-l border-brand-text py-2 px-4">
        <p>02191558829</p>
        <p>09121148829</p>
      </div>
      {/* 50px = 12.5 */}
      <div className="flex items-center justify-center w-12.5 h-12.5">
        <img src="../../public/telephone.png" alt="telephone" />
      </div>
    </section>
  );
};

export default ContactMe;
