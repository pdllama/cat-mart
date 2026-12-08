import './nav.css';
import { Drawer, Collapse } from '@mui/material';
import { useState, useEffect } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import { Link, useNavigate, useLocation } from 'react-router';
import { useCookies } from "react-cookie";
import { categories, category_sub_categories, cat_labels, sub_cat_labels, sub_categories } from '../app/utils';

function SearchBar({ className = "", onSubmitted }) {
    const navigate = useNavigate()
    const location = useLocation()
    const [term, setTerm] = useState("")

    useEffect(() => {
        const q = new URLSearchParams(location.search).get("q")
        setTerm(q || "")
    }, [location.search])

    return (
        <form
            role="search"
            className={`flex items-center w-full h-11 rounded-full border border-soft bg-white focus-within:border-[var(--tertiary)] transition-colors ${className}`}
            onSubmit={(e) => {
                e.preventDefault()
                const q = term.trim()
                navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
                onSubmitted && onSubmitted()
            }}
        >
            <input
                type="search"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="Search products & brands"
                aria-label="Search products"
                className="flex-1 min-w-0 h-full bg-transparent pl-5 pr-2 outline-none text-sm"
            />
            <button type="submit" aria-label="Search" className="h-9 w-9 mr-1 rounded-full bg-tertiary text-white flex items-center justify-center cursor-pointer hover:opacity-90">
                <SearchIcon fontSize="small" />
            </button>
        </form>
    )
}

export default function Nav({}) {
    const [cookies] = useCookies(['cart']);
    const [navMenu, setNavMenu] = useState(false)
    const [openCat, setOpenCat] = useState(null)
    const [dismissedCat, setDismissedCat] = useState(null) // dropdown closed by a click, until the mouse leaves
    const location = useLocation()

    const dismissDropdown = (cKey, e) => {
        setDismissedCat(cKey)
        e.currentTarget.blur() // otherwise :focus-within keeps it open
    }

    const cartCount = cookies.cart ? cookies.cart.length : 0

    return (
        <header className="nav-outer sticky top-0 z-40 bg-white">
            {/* announcement bar */}
            <div className="bg-secondary text-white text-xs sm:text-sm">
                <div className="page-container h-9 flex items-center justify-center gap-2 text-center">
                    <LocalShippingOutlinedIcon sx={{ fontSize: 18 }} />
                    <span>Save 70% on shipping for orders over $100</span>
                    <Link to="/shop" className="link-underline font-semibold hidden xs:inline">Shop now</Link>
                </div>
            </div>

            {/* main header */}
            <div className="border-b border-soft">
                <div className="page-container h-[72px] flex items-center gap-3 md:gap-8">
                    <button
                        className="md:hidden -ml-2 p-2 rounded-full hover:bg-black/5 cursor-pointer"
                        aria-label="Open menu"
                        onClick={() => setNavMenu(true)}
                    >
                        <MenuIcon sx={{ color: "var(--tertiary)" }} />
                    </button>
                    <Link to="/" className="shrink-0">
                        <span className="text-tertiary font-bold text-3xl md:text-4xl tracking-tight">CatMart</span>
                    </Link>
                    <SearchBar className="hidden md:flex max-w-[560px] mx-auto" />
                    <nav className="flex items-center gap-1 ml-auto md:ml-0 text-secondary">
                        <Link to="/about" className="hidden lg:block px-3 py-2 rounded-full font-medium hover:text-[var(--tertiary)]">About Us</Link>
                        <Link to="/policy" className="hidden lg:block px-3 py-2 rounded-full font-medium hover:text-[var(--tertiary)]">Policy</Link>
                        <Link to="/cart" className="relative flex items-center gap-2 px-3 py-2 rounded-full hover:bg-black/5" aria-label={`Cart, ${cartCount} items`}>
                            <span className="relative">
                                <ShoppingCartOutlinedIcon sx={{ color: "var(--tertiary)", fontSize: 28 }} />
                                {cartCount > 0 &&
                                    <span className="absolute -top-1.5 -right-2 min-w-[20px] h-5 px-1 rounded-full bg-tertiary text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-white">
                                        {cartCount}
                                    </span>
                                }
                            </span>
                            <span className="hidden sm:inline font-medium">Cart</span>
                        </Link>
                    </nav>
                </div>
                <div className="page-container pb-3 md:hidden">
                    <SearchBar />
                </div>
            </div>

            {/* category bar (desktop) */}
            <div className="hidden md:block border-b border-soft bg-white">
                <ul className="page-container flex items-center h-12 gap-1 text-[15px] font-medium text-secondary">
                    <li>
                        <Link to="/shop" className={`px-3 h-12 flex items-center hover:text-[var(--tertiary)] ${location.pathname === '/shop' ? 'text-tertiary' : ''}`}>All Products</Link>
                    </li>
                    {Object.keys(categories).map((cKey) => {
                        const active = location.pathname.startsWith(`/shop/${categories[cKey]}`)
                        return (
                            <li
                                key={cKey}
                                className={`nav-category relative ${dismissedCat === cKey ? 'nav-dismissed' : ''}`}
                                onMouseLeave={() => dismissedCat === cKey && setDismissedCat(null)}
                            >
                                <Link
                                    to={`/shop/${categories[cKey]}`}
                                    onClick={(e) => dismissDropdown(cKey, e)}
                                    className={`px-3 h-12 flex items-center gap-0.5 hover:text-[var(--tertiary)] border-b-2 ${active ? 'border-[var(--tertiary)] text-tertiary' : 'border-transparent'}`}
                                >
                                    {cat_labels[cKey]}
                                    <ExpandMoreIcon sx={{ fontSize: 18 }} />
                                </Link>
                                <div className="nav-dropdown absolute left-0 top-full pt-1 z-50">
                                    <ul className="min-w-[220px] bg-white rounded-xl shadow-xl border border-soft p-2">
                                        {category_sub_categories[cKey].map((scKey) => (
                                            <li key={scKey}>
                                                <Link
                                                    to={`/shop/${categories[cKey]}/${sub_categories[scKey]}`}
                                                    onClick={(e) => dismissDropdown(cKey, e)}
                                                    className="block px-3 py-2 rounded-lg text-sm hover:bg-primary-soft hover:text-[var(--tertiary)]"
                                                >
                                                    {sub_cat_labels[scKey]}
                                                </Link>
                                            </li>
                                        ))}
                                        <li className="border-t border-soft mt-1 pt-1">
                                            <Link to={`/shop/${categories[cKey]}`} onClick={(e) => dismissDropdown(cKey, e)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-tertiary hover:bg-primary-soft">
                                                Shop all {cat_labels[cKey]}
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            </div>

            {/* mobile drawer */}
            <Drawer anchor="left" open={navMenu} onClose={() => setNavMenu(false)} slotProps={{ paper: { sx: { width: "min(85vw, 340px)" } } }}>
                <div className="flex items-center justify-between h-16 px-4 border-b border-soft">
                    <span className="text-tertiary font-bold text-3xl">CatMart</span>
                    <button className="p-2 rounded-full hover:bg-black/5 cursor-pointer" aria-label="Close menu" onClick={() => setNavMenu(false)}>
                        <CloseIcon />
                    </button>
                </div>
                <p className="px-4 pt-4 pb-2 text-xs font-bold tracking-widest text-secondary uppercase">Shop by</p>
                <ul className="px-2 text-secondary">
                    <li>
                        <Link to="/shop" onClick={() => setNavMenu(false)} className="block px-3 py-3 rounded-lg font-medium hover:bg-primary-soft">All Products</Link>
                    </li>
                    {Object.keys(categories).map((cKey) => (
                        <li key={cKey}>
                            <button
                                className="w-full flex items-center justify-between px-3 py-3 rounded-lg font-medium hover:bg-primary-soft cursor-pointer"
                                onClick={() => setOpenCat(openCat === cKey ? null : cKey)}
                                aria-expanded={openCat === cKey}
                            >
                                {cat_labels[cKey]}
                                <ExpandMoreIcon sx={{ transition: "transform 150ms", transform: openCat === cKey ? "rotate(180deg)" : "none" }} />
                            </button>
                            <Collapse in={openCat === cKey}>
                                <ul className="pl-4 pb-2">
                                    {category_sub_categories[cKey].map((scKey) => (
                                        <li key={scKey}>
                                            <Link
                                                to={`/shop/${categories[cKey]}/${sub_categories[scKey]}`}
                                                onClick={() => setNavMenu(false)}
                                                className="block px-3 py-2 rounded-lg text-sm hover:text-[var(--tertiary)]"
                                            >
                                                {sub_cat_labels[scKey]}
                                            </Link>
                                        </li>
                                    ))}
                                    <li>
                                        <Link to={`/shop/${categories[cKey]}`} onClick={() => setNavMenu(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-tertiary">
                                            Shop all
                                        </Link>
                                    </li>
                                </ul>
                            </Collapse>
                        </li>
                    ))}
                </ul>
                <div className="mt-2 mx-4 border-t border-soft pt-2 text-secondary">
                    <Link to="/about" onClick={() => setNavMenu(false)} className="block py-3 font-medium">About Us</Link>
                    <Link to="/policy" onClick={() => setNavMenu(false)} className="block py-3 font-medium">Policy</Link>
                    <Link to="/cart" onClick={() => setNavMenu(false)} className="block py-3 font-medium">Cart ({cartCount})</Link>
                </div>
            </Drawer>
        </header>
    )
}
