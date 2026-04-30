import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";

interface OrderForm {
    name: string;
    plain: number;
    pecan: number;
    note: string;
}

export default function Order() {
    const [form, setForm] = useState<OrderForm>({
        name: "",
        plain: 0,
        pecan: 0,
        note: "",
    });

    const total = form.plain * 15 + form.pecan * 20;

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (!form.name || (form.plain === 0 && form.pecan === 0)) return;

        const lines = [
            `Hi Shianne! I'd like to place an order 🍫`,
            ``,
            `Name: ${form.name}`,
            form.plain > 0 ? `Plain Brownies (R15): ${form.plain}` : null,
            form.pecan > 0 ? `Pecan Nut Brownies (R20): ${form.pecan}` : null,
            `Total: R${total}`,
            form.note ? `Note: ${form.note}` : null,
        ]
            .filter(Boolean)
            .join("\n");

        const encoded = encodeURIComponent(lines);
        window.open(`https://wa.me/27681165666?text=${encoded}`, "_blank");
    }

    return (
        <section
            id="order"
            className="py-24 px-6 stripe-bg relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-chocolate/5" />
            <div className="relative text-center mb-12">
                <p className="uppercase tracking-widest text-caramel text-sm font-semibold mb-2">
                    Place an Order
                </p>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-chocolate">
                    Order via WhatsApp
                </h2>
                <div className="mt-4 w-16 h-1 bg-caramel mx-auto rounded-full" />
                <p className="mt-4 text-caramel/80 max-w-md mx-auto">
                    Fill in the form and we'll open WhatsApp with your order
                    ready to send directly to Shianne.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="relative bg-cream rounded-3xl shadow-2xl max-w-lg mx-auto p-8 md:p-12 border border-tan-light"
            >
                {/* Name */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-caramel mb-1 tracking-wide uppercase">
                        Your Name
                    </label>
                    <input
                        type="text"
                        required
                        placeholder="e.g. Lebo"
                        value={form.name}
                        onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                        }
                        className="w-full border border-tan rounded-xl px-4 py-3 bg-white/70 focus:outline-none focus:ring-2 focus:ring-caramel text-chocolate placeholder:text-tan"
                    />
                </div>

                {/* Quantities */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-semibold text-caramel mb-1 tracking-wide uppercase">
                            Plain (R15)
                        </label>
                        <input
                            type="number"
                            min={0}
                            value={form.plain}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    plain: Math.max(0, +e.target.value),
                                })
                            }
                            className="w-full border border-tan rounded-xl px-4 py-3 bg-white/70 focus:outline-none focus:ring-2 focus:ring-caramel text-chocolate"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-caramel mb-1 tracking-wide uppercase">
                            Pecan (R20)
                        </label>
                        <input
                            type="number"
                            min={0}
                            value={form.pecan}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    pecan: Math.max(0, +e.target.value),
                                })
                            }
                            className="w-full border border-tan rounded-xl px-4 py-3 bg-white/70 focus:outline-none focus:ring-2 focus:ring-caramel text-chocolate"
                        />
                    </div>
                </div>

                {/* Total */}
                {total > 0 && (
                    <div className="mb-6 bg-tan-light/50 rounded-xl px-4 py-3 flex justify-between items-center">
                        <span className="font-semibold text-caramel">
                            Estimated Total
                        </span>
                        <span className="font-serif text-2xl font-bold text-chocolate">
                            R{total}
                        </span>
                    </div>
                )}

                {/* Note */}
                <div className="mb-8">
                    <label className="block text-sm font-semibold text-caramel mb-1 tracking-wide uppercase">
                        Special Note (optional)
                    </label>
                    <textarea
                        rows={3}
                        placeholder="Delivery address, pickup time, etc."
                        value={form.note}
                        onChange={(e) =>
                            setForm({ ...form, note: e.target.value })
                        }
                        className="w-full border border-tan rounded-xl px-4 py-3 bg-white/70 focus:outline-none focus:ring-2 focus:ring-caramel text-chocolate placeholder:text-tan resize-none"
                    />
                </div>

                <button
                    type="submit"
                    disabled={
                        !form.name || (form.plain === 0 && form.pecan === 0)
                    }
                    className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold py-4 rounded-full shadow-lg hover:bg-[#1ebe5d] transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed text-lg"
                >
                    <MessageCircle className="w-6 h-6" />
                    Send Order on WhatsApp
                </button>
            </form>
        </section>
    );
}
