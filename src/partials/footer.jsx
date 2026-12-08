import './footer.css';
import { useState } from 'react';
import { Link } from 'react-router';
import { Snackbar } from '@mui/material';
import { categories, cat_labels } from '../app/utils';

export default function Footer({}) {
    const [email, setEmail] = useState("")
    const [noti, setNoti] = useState(false)

    return (
        <footer className="footer-outer text-white mt-16">
            <div className="page-container py-12 grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.6fr]">
                <div className="flex flex-col gap-3">
                    <span className="font-bold text-4xl tracking-tight">CatMart</span>
                    <p className="text-sm text-white/85 max-w-[280px]">
                        Everything your cat needs, from food and litter to furniture and toys, all in one place.
                    </p>
                </div>
                <div>
                    <h3 className="font-bold uppercase tracking-wider text-sm mb-4">Shop</h3>
                    <ul className="flex flex-col gap-2 text-sm text-white/85">
                        <li><Link to="/shop" className="hover:text-white hover:underline">All Products</Link></li>
                        {Object.keys(categories).map((cKey) => (
                            <li key={cKey}><Link to={`/shop/${categories[cKey]}`} className="hover:text-white hover:underline">{cat_labels[cKey]}</Link></li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold uppercase tracking-wider text-sm mb-4">Help</h3>
                    <ul className="flex flex-col gap-2 text-sm text-white/85">
                        <li><Link to="/about" className="hover:text-white hover:underline">About Us</Link></li>
                        <li><Link to="/policy#shipping" className="hover:text-white hover:underline">Shipping & Returns</Link></li>
                        <li><Link to="/policy#privacy" className="hover:text-white hover:underline">Privacy & Cookies</Link></li>
                        <li><Link to="/cart" className="hover:text-white hover:underline">Your Cart</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold uppercase tracking-wider text-sm mb-4">Newsletter</h3>
                    <p className="text-sm text-white/85 mb-3">Get deals, new arrivals and cat-care tips in your inbox.</p>
                    <form
                        className="flex w-full h-11 rounded-full bg-white overflow-hidden"
                        onSubmit={(e) => { e.preventDefault(); if (email.trim()) { setNoti(true); setEmail("") } }}
                    >
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email address"
                            aria-label="Email address"
                            className="flex-1 min-w-0 px-4 text-sm text-black outline-none"
                        />
                        <button type="submit" className="px-5 m-1 rounded-full bg-secondary text-white text-sm font-semibold cursor-pointer hover:opacity-90">
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>
            <div className="bg-secondary">
                <div className="page-container py-4 flex flex-col sm:flex-row gap-2 justify-between text-xs text-white/80">
                    <p>© {new Date().getFullYear()} CatMart. All rights reserved.</p>
                    <p>Prices in CAD · Prototype store</p>
                </div>
            </div>
            <Snackbar open={noti} autoHideDuration={3000} onClose={() => setNoti(false)} message="Thanks for subscribing!" />
        </footer>
    )
}
