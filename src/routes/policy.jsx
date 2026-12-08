import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { PageHeader } from './about'
import { qtyLimit } from '../app/config'

const sections = [
    { id: "shipping", title: "Shipping" },
    { id: "returns", title: "Returns & Refunds" },
    { id: "pricing", title: "Pricing & Taxes" },
    { id: "orders", title: "Orders & Cart" },
    { id: "privacy", title: "Privacy & Cookies" },
    { id: "contact", title: "Questions" },
]

function PolicySection({ id, title, children }) {
    return (
        <section id={id} className="scroll-mt-[180px] flex flex-col gap-3 pb-10 border-b border-soft last:border-b-0">
            <h2 className="text-2xl font-bold text-secondary">{title}</h2>
            <div className="flex flex-col gap-3 text-secondary leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5 [&_b]:text-black">
                {children}
            </div>
        </section>
    )
}

function PolicyPage() {
    const [active, setActive] = useState(sections[0].id)

    // highlight the section currently in view in the side menu
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
            if (visible[0]) setActive(visible[0].target.id)
        }, { rootMargin: "-180px 0px -55% 0px" })
        sections.forEach(s => {
            const el = document.getElementById(s.id)
            if (el) observer.observe(el)
        })
        return () => observer.disconnect()
    }, [])

    return (
        <div className="w-full flex flex-col">
            <PageHeader crumb="Policy" title="Store Policy" subtitle="Shipping, returns, pricing and privacy, all in one place."/>

            <div className="page-container pt-10 flex flex-col md:flex-row md:items-start gap-10">
                <aside className="md:w-[240px] shrink-0 md:sticky md:top-[172px]">
                    <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-3">On this page</p>
                    <ul className="flex md:flex-col gap-1 overflow-x-auto no-scrollbar -mx-1 px-1">
                        {sections.map(s => (
                            <li key={s.id} className="shrink-0">
                                <a
                                    href={`#${s.id}`}
                                    className={`block rounded-full md:rounded-lg px-4 py-2 text-sm font-medium transition-colors ${active === s.id ? 'bg-secondary text-white md:bg-primary-soft md:text-[var(--tertiary)]' : 'text-secondary hover:bg-black/5'}`}
                                >
                                    {s.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </aside>

                <div className="flex-1 min-w-0 max-w-[760px] flex flex-col gap-10">
                    <PolicySection id="shipping" title="Shipping">
                        <p>Every order ships with a flat shipping fee that's calculated in your cart before you check out.</p>
                        <ul>
                            <li><b>Orders under $100:</b> $20 shipping.</li>
                            <li><b>Orders of $100 or more:</b> $6 shipping, a 70% discount.</li>
                        </ul>
                        <p>The $100 threshold is based on your subtotal before tax. Your cart shows how much more you need to add to unlock the discount.</p>
                    </PolicySection>

                    <PolicySection id="returns" title="Returns & Refunds">
                        <p>If something isn't right, you can return it within <b>30 days</b> of delivery for a full refund to your original payment method.</p>
                        <ul>
                            <li>Items must be unused and in their original packaging.</li>
                            <li>For hygiene reasons, opened food, treats, litter and medicine can't be returned unless they arrived damaged or defective.</li>
                            <li>Damaged or incorrect items are refunded or replaced at no cost to you, including shipping.</li>
                        </ul>
                        <p>Refunds are processed within 5–7 business days of us receiving your return.</p>
                    </PolicySection>

                    <PolicySection id="pricing" title="Pricing & Taxes">
                        <p>All prices are listed in Canadian dollars. Sale prices show the original price struck through next to the discounted price, along with the percentage you save.</p>
                        <p>A <b>13% sales tax</b> is added to your subtotal at checkout. Your order summary breaks down the subtotal, tax and shipping before you pay.</p>
                    </PolicySection>

                    <PolicySection id="orders" title="Orders & Cart">
                        <ul>
                            <li>You can add up to <b>{qtyLimit} units</b> of any single product to your cart.</li>
                            <li>Your cart is saved on your device, so you can leave and come back to it later.</li>
                            <li>After placing an order, you can still edit your payment details from the confirmation page.</li>
                        </ul>
                    </PolicySection>

                    <PolicySection id="privacy" title="Privacy & Cookies">
                        <p>We use a single cookie to remember what's in your shopping cart. We don't use it for advertising or tracking, and we don't share it with anyone.</p>
                        <p>Shipping and payment details you enter at checkout are only used to process your order.</p>
                    </PolicySection>

                    <PolicySection id="contact" title="Questions">
                        <p>Can't find what you're looking for? Learn more <Link to="/about" className="text-tertiary font-semibold hover:underline">about us</Link>, or head back to the <Link to="/shop" className="text-tertiary font-semibold hover:underline">shop</Link>.</p>
                    </PolicySection>
                </div>
            </div>
        </div>
    )
}

export default {
    path: "/policy",
    element: <PolicyPage/>
}
