import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#1f2937] text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* TOP */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="text-white text-xl font-semibold">
            FurniShop
          </h2>

          <div className="flex gap-4">
            {[FaInstagram, FaFacebookF, FaTwitter, FaGithub].map(
              (Icon, i) => (
                <div
                  key={i}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-[#2b3648] hover:bg-indigo-600 transition"
                >
                  <Icon className="text-white text-sm" />
                </div>
              )
            )}
          </div>
        </div>

        {/* LINE */}
        <div className="my-10 border-t border-gray-700" />

        {/* LINKS */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
          <div>
            <h3 className="text-white font-medium mb-4">Our Products</h3>
            <ul className="space-y-2">
              <li>The Support Suite</li>
              <li>The Sales Suite</li>
              <li>Support</li>
              <li>Guide</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">Top Features</h3>
            <ul className="space-y-2">
              <li>Ticketing System</li>
              <li>Knowledge Base</li>
              <li>Community Forums</li>
              <li>Help Desk Software</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>Product Support</li>
              <li>Request Demo</li>
              <li>Library</li>
              <li>Peoplepower Blog</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">Company</h3>
            <ul className="space-y-2">
              <li>About Us</li>
              <li>Press</li>
              <li>Investors</li>
              <li>Events</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">Favourite Things</h3>
            <ul className="space-y-2">
              <li>For Enterprise</li>
              <li>For Startups</li>
              <li>For Benchmark</li>
              <li>For Small Business</li>
            </ul>
          </div>
        </div>

        {/* COPYRIGHT */}
        <p className="text-center text-xs text-gray-500 mt-14">
          © 2026 FurniShop. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
