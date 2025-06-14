const FooterLinks = [
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/prabhakaran-vijay/",
    icon: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
  },
  {
    title: "GitHub",
    url: "https://github.com/PrabhakaranVijay",
    icon: "https://cdn-icons-png.flaticon.com/512/733/733609.png",
  },
  {
    title: "Medium",
    url: "https://medium.com/@prabhakaran.vijay.17",
    icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/medium.svg",
  },
  {
    title: "LeetCode",
    url: "https://leetcode.com/u/PrabhaVijay/",
    icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/leetcode.svg",
  },
];

export const Footer = () => {
  return (
    <footer className="relative z-0 overflow-x-clip">
      <div className="absolute h-[500] -z-10 inset-0 bg-gradient-to-b from-gray-900 to-gray-800 "></div>
      <div className="container text-sm mx-auto p-4 flex sm:flex-col gap-4 justify-between items-center text-white border-t border-white/15 ">
        <div className="flex flex-col items-center">
          <p className="text-sm mb-3">Follow me on:</p>
          <ul className="flex gap-4">
            {FooterLinks.map((link) => (
              <li key={link.title}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  <img src={link.icon} alt={link.title} className="w-6 h-6" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className=" mt-3 text-xs w-full flex flex-col justify-between items-center md:text-sm lg:flex-row gap-4 ">
          <div className="flex flex-col items-center">
            <p className="text-white/30"> Prabhakaran Vijay</p>
            <p className="text-white/30">&copy; 2025. All rights reserved.</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-white/30">Version: v1.0.0</p>
            <p className="text-white/30">Last updated: July 05, 2025</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
