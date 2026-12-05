/**
 * Author: Alexandru Josu
 *
 * Input and Processing details: None.
 * Output: Static navbar for the IMR portal.
 */
import Link from "next/link";

const Navbar = () => {
  return (
    <header className="w-full border-b bg-background">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="hidden sm:block text-lg font-semibold">
            Internet Movies Rental
          </span>
        </Link>

        <ul className="flex items-center gap-6 text-sm font-medium">
          <li>
            <Link href="/" className="hover:text-primary transition-colors">
              Movies
            </Link>
          </li>
          <li>
            <a
              href="#about"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
