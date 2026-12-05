/**
 * Author: Alexandru Josu
 *
 * Input and Processing details: None.
 * Output: Static footer for the IMR portal.
 */
import React from "react";

const Footer = () => {
  return (
    <footer className="w-full border-t bg-muted/40 mt-8">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <section id="about" className="space-y-2">
          <h3 className="text-base font-semibold">
            The Internet Movies Rental Company
          </h3>
          <p className="text-muted-foreground">
            IMR keeps a growing catalogue of films for rent, from timeless
            classics to the latest releases, all managed in one place.
          </p>
        </section>

        <section id="contact" className="space-y-2">
          <h3 className="text-base font-semibold">Contact Us</h3>
          <address className="not-italic text-muted-foreground space-y-1">
            <p>742 Cinema Avenue, Suite 200</p>
            <p>Calgary, AB T1K 2W3</p>
            <p>Phone: (403) 123-4567</p>
            <p>Email: support@imr-rentals.example</p>
          </address>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-semibold">Store Hours</h3>
          <ul className="text-muted-foreground space-y-1">
            <li>Mon – Fri: 9:00 AM – 8:00 PM</li>
            <li>Sat: 10:00 AM – 6:00 PM</li>
            <li>Sun: Closed</li>
          </ul>
        </section>
      </div>

      <div className="border-t">
        <p className="max-w-6xl mx-auto px-6 py-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} The Internet Movies Rental Company (IMR).
          All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
