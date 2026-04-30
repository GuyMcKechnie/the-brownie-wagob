import { Cookie, ChevronDown } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen stripe-bg flex flex-col items-center justify-center px-6 py-16 overflow-hidden">
            {/* Decorative leaf borders */}
            <div className="absolute inset-y-0 left-0 w-8 bg-tan opacity-30 rounded-r-full" />
            <div className="absolute inset-y-0 right-0 w-8 bg-tan opacity-30 rounded-l-full" />

            {/* Logo badge */}
            <div className="mb-8 flex flex-col items-center">
                <div className="w-36 h-36 rounded-full border-4 border-chocolate bg-chocolate flex items-center justify-center shadow-xl">
                    <div className="w-28 h-28 rounded-full border-2 border-cream/40 flex items-center justify-center">
                        <Cookie
                            className="w-16 h-16 text-cream"
                            strokeWidth={1.5}
                        />
                    </div>
                </div>
                <p className="text-xs tracking-[0.3em] text-caramel mt-3 uppercase font-semibold">
                    Since 2026
                </p>
            </div>

            {/* Title tag */}
            <div className="bg-caramel text-cream font-serif text-2xl md:text-3xl font-bold px-8 py-3 rounded-lg shadow-md mb-6 text-center">
                The Brownie Wagon
            </div>

            {/* Tagline */}
            <p className="font-serif italic text-chocolate/70 text-lg md:text-xl text-center max-w-md mb-4">
                "Baking memories, one brownie at a time."
            </p>

            <p className="text-caramel text-sm tracking-widest uppercase mb-10 font-semibold">
                Chocolate Chewy Brownies
            </p>

            {/* CTA */}
            <a
                href="#order"
                className="bg-chocolate text-cream font-semibold px-10 py-3 rounded-full shadow-lg hover:bg-caramel transition-colors duration-300 text-base tracking-wide"
            >
                Order Now
            </a>

            {/* Scroll cue */}
            <a
                href="#menu"
                className="absolute bottom-8 text-caramel animate-bounce"
            >
                <ChevronDown className="w-8 h-8" />
            </a>
        </section>
    );
}
