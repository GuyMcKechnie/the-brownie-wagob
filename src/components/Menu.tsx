import { Square, Leaf, Star } from "lucide-react";

interface ProductCardProps {
    icon: React.ReactNode;
    name: string;
    price: string;
    description: string;
    flip?: boolean;
}

function ProductCard({
    icon,
    name,
    price,
    description,
    flip,
}: ProductCardProps) {
    return (
        <div
            className={`flex flex-col ${flip ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-10 max-w-3xl mx-auto`}
        >
            {/* Brownie icon block */}
            <div className="relative flex-shrink-0">
                <div className="w-44 h-44 bg-chocolate rounded-2xl shadow-2xl flex items-center justify-center rotate-6 hover:rotate-0 transition-transform duration-500">
                    <div className="text-cream flex flex-col items-center gap-2">
                        {icon}
                    </div>
                </div>
                {/* accent dot */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-tan" />
                <div className="absolute -bottom-3 -left-3 w-5 h-5 rounded-full bg-caramel" />
            </div>

            {/* Label badge */}
            <div className="wavy-card bg-cream border-4 border-tan-light shadow-lg px-10 py-8 flex flex-col items-center text-center">
                <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            className="w-4 h-4 fill-caramel text-caramel"
                        />
                    ))}
                </div>
                <h3 className="font-serif text-2xl font-bold text-chocolate leading-tight mb-1">
                    {name}
                </h3>
                <p className="text-caramel text-sm mb-4">{description}</p>
                <span className="text-4xl font-serif font-bold text-chocolate">
                    {price}
                </span>
                <a
                    href="#order"
                    className="mt-4 bg-caramel text-cream text-sm font-semibold px-6 py-2 rounded-full hover:bg-chocolate transition-colors duration-300"
                >
                    Order this
                </a>
            </div>
        </div>
    );
}

export default function Menu() {
    return (
        <section id="menu" className="py-24 px-6 bg-cream">
            <div className="text-center mb-16">
                <p className="uppercase tracking-widest text-caramel text-sm font-semibold mb-2">
                    Our Menu
                </p>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-chocolate">
                    Pick Your Brownie
                </h2>
                <div className="mt-4 w-16 h-1 bg-caramel mx-auto rounded-full" />
            </div>

            <div className="flex flex-col gap-20">
                <ProductCard
                    icon={
                        <>
                            <Square className="w-16 h-16" strokeWidth={1} />
                            <span className="text-xs tracking-wider">
                                CLASSIC
                            </span>
                        </>
                    }
                    name="Plain Brownies"
                    price="R15"
                    description="Rich, fudgy chocolate brownies — pure indulgence."
                />
                <ProductCard
                    icon={
                        <>
                            <Leaf className="w-10 h-10" />
                            <Square className="w-14 h-14" strokeWidth={1} />
                            <span className="text-xs tracking-wider">
                                PECAN
                            </span>
                        </>
                    }
                    name="Brownies with Pecan Nuts"
                    price="R20"
                    description="Our classic brownie loaded with crunchy pecan nuts."
                    flip
                />
            </div>
        </section>
    );
}
