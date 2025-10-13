import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 mt-16 border-t border-gray-800">
      <div className="w-10/12 mx-auto py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* About */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4 border-l-4 border-[#e50914] pl-2">
            CineStream
          </h2>
          <p className="text-sm leading-6">
            Stream your favorite movies and shows in HD and 4K.  
            Enjoy entertainment anytime, anywhere — ad-free with premium plans.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-[#e50914]">Home</a></li>
            <li><a href="/allMovies" className="hover:text-[#e50914]">Movies</a></li>
            <li><a className="hover:text-[#e50914]">Plans</a></li>
            <li><a href="/faq" className="hover:text-[#e50914]">FAQ</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Support</h2>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-[#e50914]">Contact Us</a></li>
            <li><a className="hover:text-[#e50914]">Help Center</a></li>
            <li><a className="hover:text-[#e50914]">Privacy Policy</a></li>
            <li><a className="hover:text-[#e50914]">Terms of Service</a></li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Follow Us</h2>
          <div className="flex gap-4 text-2xl">
            <a className="hover:text-[#e50914]"><FaFacebook /></a>
            <a className="hover:text-[#e50914]"><FaTwitter /></a>
            <a className="hover:text-[#e50914]"><FaInstagram /></a>
            <a className="hover:text-[#e50914]"><FaYoutube /></a>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} CineStream. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
