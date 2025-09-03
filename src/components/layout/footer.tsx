import { Mail, Phone, Facebook } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/logo";

const quickLinks = [
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms-and-conditions" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground" id="footer">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo className="h-10 w-auto" />
            </Link>
            <p className="text-sm text-primary-foreground/80">
              Powering a sustainable future with innovative renewable energy solutions.
            </p>
            <div className="flex space-x-4">
              <Link href="https://www.facebook.com/profile.php?id=61580116024008" target="_blank" className="text-primary-foreground/80 hover:text-primary-foreground">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <p className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 shrink-0" />
                <a href="mailto:yrjtech.autobot@gmail.com" className="hover:underline">yrjtech.autobot@gmail.com</a>
              </p>
              <p className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-0.5 shrink-0" />
                <a href="tel:+916353206347" className="hover:underline">+91 6353206347</a>
              </p>
            </div>
          </div>

          <div>
             <h3 className="font-semibold mb-4">Our Address</h3>
             <p className="text-sm text-primary-foreground/80">
                G 5, Silicon Velly Complex,
                <br />
                Visnagar Road, Near One Ten Hotel,
                <br />
                Mahesana, Gujarat 384001
             </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} GREEN ENARGY INFRASTRUCTURE. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
