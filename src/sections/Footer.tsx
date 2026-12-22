const FooterLinks = [
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/prabhakaran-vijay/",
  },
  {
    title: "GitHub",
    url: "https://github.com/PrabhakaranVijay",
  },
  {
    title: "LeetCode",
    url: "https://leetcode.com/u/PrabhaVijay/",
  },
  {
    title: "GeeksforGeeks",
    url: "https://www.geeksforgeeks.org/",
  },
  {
    title: "Medium",
    url: "https://medium.com/@prabhakaran.vijay.17",
  },
];

export const Footer = () => {
  return (
    <footer className="relative z-0 overflow-x-clip bg-gradient-to-b from-gray-900 to-gray-800 text-white border-t border-white/10">
      <div className="container mx-auto px-6 py-12">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-20">
          {/* Brand Info */}
          <div className="md:w-1/3">
            <h3 className="text-xl font-bold">Prabhakaran Vijay</h3>
            <p className="text-gray-400 mt-2">
              Full-Stack Developer & ML Enthusiast
            </p>
            {/* make it typing animation  */}
            <div className="mt-4">
              <img
                src="https://visitor-badge.laobi.icu/badge?page_id=prabhakaran-vijay.portfolio"
                alt="Visitor Count"
              />
            </div>
          </div>

          {/* Quick Links + Connect */}
          <div className="flex flex-col md:flex-row gap-12">
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#about" className="hover:text-sky-400">
                    About
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-sky-400">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#certifications" className="hover:text-sky-400">
                    Certifications
                  </a>
                </li>
                <li>
                  <a href="#blogs" className="hover:text-sky-400">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-sky-400">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect Links */}
            <div>
              <h4 className="font-semibold mb-3">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                {FooterLinks.map((link) => (
                  <li key={link.title}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-sky-400"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; 2026 Prabhakaran Vijay. All rights reserved.</p>
          <div className="flex flex-col md:flex-row gap-2 md:gap-6 mt-3 md:mt-0">
            <span>Version: v1.2.5</span>
            <span>Last updated: December 23, 2027</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
