import { Star, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-chocolate text-cream py-10 px-6">
            {/* Contact pill */}
            <div className="flex justify-center mb-8">
                <div className="flex items-center gap-3 bg-caramel/30 border border-caramel/40 rounded-full px-8 py-3">
                    <Star className="w-5 h-5 fill-cream text-cream" />
                    <span className="font-serif text-lg font-bold tracking-wide">
                        Shianne
                    </span>
                    <span className="w-px h-5 bg-cream/30" />
                    <Phone className="w-4 h-4 text-cream/70" />
                    <a
                        href="tel:+27681165666"
                        className="text-cream/90 tracking-widest text-sm hover:text-cream transition-colors"
                    >
                        068-116-5666
                    </a>
                </div>
            </div>

            <div className="text-center space-y-1">
                <p className="font-serif text-2xl font-bold">
                    The Brownie Wagon
                </p>
                <p className="text-cream/50 text-xs tracking-widest uppercase">
                    Chocolate Chewy Brownies · Est. 2026
                </p>
                <p className="text-cream/40 text-xs mt-4">
                    © {new Date().getFullYear()} The Brownie Wagon. All rights
                    reserved.
                </p>
            </div>
        </footer>
    );
}
