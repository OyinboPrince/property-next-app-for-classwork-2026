import Image from "next/image";
import Link from "next/link"; // Imported for fast, client-side routing
import logo from "@/assets/images/logo.png"; // Fixed typo: changed 'imagess' to 'images'

const Footer = () => {
  const currentYear = new Date().getFullYear(); // Dynamically generates the current year

  return (
    <footer className="bg-gray-200 py-4 mt-24">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
        {/* Logo Section */}
        <div className="mb-4 md:mb-0">
          <Image src={logo} alt="Logo" className="h-8 w-auto" priority />
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center md:justify-start mb-4 md:mb-0">
          <ul className="flex space-x-4">
            <li>
              <Link
                href="/properties"
                className="text-gray-600 hover:text-black transition"
              >
                Properties
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="text-gray-600 hover:text-black transition"
              >
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Copyright Section */}
        <div>
          <p className="text-sm text-gray-600 mt-2 md:mt-0">
            &copy; {currentYear} PropertyPulse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;