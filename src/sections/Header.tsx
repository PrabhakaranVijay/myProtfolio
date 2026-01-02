// import Image from "next/image";
// import ProfileImg from "../assets/images/profile2.jpg";

// export const Header = () => {
//   return (
//     <header className="fixed top-0 left-0 w-full z-50">
//       <div className="flex items-center relative py-3">
//         {/* Left Nav */}
//         <nav className="flex gap-1 p-1 ml-10 border border-white/15 bg-white/10 backdrop-blur rounded-full">
//           <Image
//             src={ProfileImg}
//             alt="Profile"
//             className="w-8 h-8 rounded-full"
//           />
//         </nav>

//         {/* Middle Nav (centered) */}
//         <nav className="flex gap-1 p-1 border border-white/15 bg-white/10 backdrop-blur rounded-full absolute left-1/2 -translate-x-1/2">
//           <a href="#home" className="nav-item">
//             Home
//           </a>
//           <a href="#about" className="nav-item">
//             About
//           </a>
//           <a href="#work-experience" className="nav-item">
//             Experience
//           </a>
//           <a href="#projects" className="nav-item">
//             Projects
//           </a>
//           <a href="#certifications" className="nav-item">
//             Certifications
//           </a>
//           {/* <a href="#blogs" className="nav-item">
//             Blogs
//           </a> */}
//         </nav>

//         {/* Right Nav */}
//         <nav className="flex gap-1 p-1 mr-10 border border-white/15 bg-white/10 backdrop-blur rounded-full ml-auto">
//           <a href="#contact" className="nav-item">
//             Contact
//           </a>
//           <a
//             href="https://drive.google.com/file/d/1xE4Hw64rsQYwDH1U8f8e0iUZhnvBhI9L/view?usp=share_link"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="nav-item bg-white text-gray-900 hover:bg-white/70 hover:text-gray-900"
//           >
//             Resume
//           </a>
//         </nav>
//       </div>
//     </header>
//   );
// };

"use client";
import { useState } from "react";
import Image from "next/image";
import ProfileImg from "../assets/images/profile2.jpg";
import { Menu, X } from "lucide-react";

const resumeURL =
  "https://drive.google.com/file/d/1eDlN7NjIL3d9_SosPbAfLgf7fDsyn1Gc/view?usp=sharing";

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent">
      <div className="flex items-center justify-between py-3 px-6 relative">
        {/* Left */}
        <nav className="flex gap-1 p-1 border border-white/15 bg-white/10 backdrop-blur rounded-full">
          <Image
            src={ProfileImg}
            alt="Profile"
            className="w-8 h-8 rounded-full"
          />
        </nav>

        {/* Center Nav (Desktop Only) */}
        {/* Center Nav */}
        <nav className="hidden lg:flex gap-2 px-1 py-1 border border-white/15 bg-white/10 backdrop-blur rounded-full absolute left-1/2 -translate-x-1/2">
          <a href="#home" className="nav-item">
            Home
          </a>
          <a href="#about" className="nav-item">
            About
          </a>
          <a href="#work-experience" className="nav-item">
            Experience
          </a>
          <a href="#projects" className="nav-item">
            Projects
          </a>
          <a href="#certifications" className="nav-item">
            Certifications
          </a>
        </nav>

        {/* Right Nav (Desktop Only) */}
        {/* Right Nav */}
        <nav className="hidden lg:flex gap-2 px-1 py-1 border border-white/15 bg-white/10 backdrop-blur rounded-full ml-auto">
          <a href="#contact" className="nav-item">
            Contact
          </a>
          <a
            href={resumeURL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-item bg-white text-gray-900 hover:bg-sky-600 hover:text-white"
          >
            Resume
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden p-2 border border-white/20 bg-white/10 rounded-full backdrop-blur-sm"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col gap-2 p-4 pb-6 bg-white/10 backdrop-blur border-t border-white/15">
          <a href="#home" className="nav-item block text-center">
            Home
          </a>
          <a href="#about" className="nav-item block text-center">
            About
          </a>
          <a href="#work-experience" className="nav-item block text-center">
            Experience
          </a>
          <a href="#projects" className="nav-item block text-center">
            Projects
          </a>
          <a href="#certifications" className="nav-item block text-center">
            Certifications
          </a>
          <a href="#contact" className="nav-item block text-center">
            Contact
          </a>
          <a
            href={resumeURL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-item block text-center bg-white text-gray-900 mt-1"
          >
            Resume
          </a>
        </div>
      )}
    </header>
  );
};
