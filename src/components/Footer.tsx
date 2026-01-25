import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary/30 border-t border-border mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Movies Section */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Movies Now Showing</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">Pushpa 2</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Mufasa</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Baby John</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Marco</li>
            </ul>
          </div>

          {/* Upcoming Movies */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Upcoming Movies</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">War 2</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Singham Again</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Devara Part 2</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Bhool Bhulaiyaa 3</li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Help</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Contact Us</li>
              <li className="hover:text-primary cursor-pointer transition-colors">FAQs</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Terms & Conditions</li>
            </ul>
          </div>

          {/* Exclusives */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Exclusives</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">Gift Cards</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Offers</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Stream</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Corporates</li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border">
          <div className="flex items-center gap-6 mb-4 md:mb-0">
            <span className="text-sm text-muted-foreground">Follow us on:</span>
            <div className="flex items-center gap-4">
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Youtube className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-xl font-bold text-primary mb-1">
              book<span className="text-foreground">my</span>show
            </p>
            <p className="text-xs text-muted-foreground">
              © 2024 Bigtree Entertainment Pvt. Ltd. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
