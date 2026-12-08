import { Link } from 'react-router'
import ProductCard from '../components/product/productcard'
import ProductCarousel from '../components/product/productcarousel'
import { categories, cat_labels, get_product_image_link } from '../app/utils'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PetsOutlinedIcon from '@mui/icons-material/PetsOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const deals = ["ACC-CAR-007", "ACC-TOY-008", "FED-BOW-004", "FED-DIS-009", "FOO-TRT-003", "FOO-WET-004", "FUR-BED-005", "FUR-TRE-006", "HYG-DEN-002", "HYG-GRO-015", "LIT-LIT-015", "LIT-BOX-012"]

// representative product image for each category tile
const categoryTiles = {
    "FOO": "FOO-DRY-003",
    "LIT": "LIT-BOX-001",
    "FUR": "FUR-TRE-001",
    "ACC": "ACC-TOY-001",
    "FED": "FED-FOU-001",
    "HYG": "HYG-GRO-001",
}

const benefits = [
    { icon: LocalShippingOutlinedIcon, title: "Discounted shipping", text: "Save 70% on shipping for orders over $100." },
    { icon: VerifiedOutlinedIcon, title: "Trusted brands", text: "Hand-picked food, litter and gear from brands cats love." },
    { icon: PetsOutlinedIcon, title: "Made for cats", text: "Every product in our store is made for cats." },
    { icon: LockOutlinedIcon, title: "Secure checkout", text: "Your cart is saved and checkout takes three quick steps." },
]

function SectionHeader({ title, subtitle, linkTo, linkLabel }) {
    return (
        <div className="flex items-end justify-between gap-4 mb-6">
            <div>
                <h2 className="section-title">{title}</h2>
                {subtitle && <p className="text-secondary mt-1">{subtitle}</p>}
            </div>
            {linkTo &&
                <Link to={linkTo} className="shrink-0 flex items-center gap-1 text-tertiary font-semibold hover:underline underline-offset-4">
                    {linkLabel} <ArrowForwardIcon sx={{ fontSize: 18 }} />
                </Link>
            }
        </div>
    )
}

function HomePage({}) {

    return (
        <div className="flex flex-col w-full items-center">
            {/* hero */}
            <section className="w-full bg-primary overflow-hidden">
                <div className="page-container relative flex flex-col md:flex-row items-center min-h-[340px] md:min-h-[420px]">
                    <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left gap-4 py-14 md:py-0 md:w-3/5">
                        <span className="rounded-full bg-white/70 text-secondary text-xs font-bold uppercase tracking-widest px-3 py-1">Limited time offer</span>
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight">Purrfect Deals</h1>
                        <p className="text-lg md:text-xl text-secondary font-medium max-w-[460px]">
                            Save 70% on shipping for orders above $100.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center md:justify-start mt-2">
                            <Link to="/shop" className="btn btn-primary btn-lg">Shop now</Link>
                            <a href="#deals" className="btn btn-outline btn-lg !bg-transparent hover:!bg-[var(--secondary)]">View deals</a>
                        </div>
                    </div>
                    <div className="absolute inset-0 md:static md:w-2/5 flex justify-center items-end md:items-center opacity-25 md:opacity-100 pointer-events-none">
                        <img
                            src="/sitemedia/center-cat.png"
                            alt=""
                            className="max-w-[420px] w-full min-w-[320px]"
                        />
                    </div>
                </div>
            </section>

            {/* shop by category */}
            <section className="page-container pt-14">
                <SectionHeader title="Shop by Category" linkTo="/shop" linkLabel="Shop all" />
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    {Object.keys(categoryTiles).map((cKey) => (
                        <Link key={cKey} to={`/shop/${categories[cKey]}`} className="group flex flex-col items-center gap-3">
                            <div className="w-full aspect-square rounded-2xl bg-primary-soft overflow-hidden flex items-center justify-center transition-shadow group-hover:shadow-lg">
                                <img
                                    src={get_product_image_link(categoryTiles[cKey])}
                                    alt=""
                                    loading="lazy"
                                    className="w-3/4 h-3/4 object-contain transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>
                            <span className="font-semibold text-secondary group-hover:text-[var(--tertiary)] text-center">{cat_labels[cKey]}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* everyday deals carousel */}
            <section id="deals" className="page-container pt-14 scroll-mt-40">
                <SectionHeader title="Everyday Deals" subtitle="Save up to 50% on these fast-selling deals!" linkTo="/shop" linkLabel="View all" />
                <ProductCarousel>
                    {deals.map((sku) => <ProductCard key={sku} sku={sku}/>)}
                </ProductCarousel>
            </section>

            {/* promo banners */}
            <section className="page-container pt-10 grid gap-4 md:grid-cols-2">
                <Link to="/shop/furniture" className="group relative overflow-hidden rounded-2xl bg-secondary text-white min-h-[220px] flex items-center p-8">
                    <div className="relative z-10 max-w-[55%] flex flex-col gap-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-[var(--primary)]">Furniture</span>
                        <h3 className="text-2xl md:text-3xl font-bold leading-tight">Trees, beds & scratchers</h3>
                        <span className="mt-2 inline-flex items-center gap-1 font-semibold underline underline-offset-4">Shop now <ArrowForwardIcon sx={{ fontSize: 18 }} /></span>
                    </div>
                    <img src={get_product_image_link("FUR-TRE-006")} alt="" className="absolute right-4 bottom-0 h-[90%] object-contain transition-transform duration-300 group-hover:scale-105" />
                </Link>
                <Link to="/shop/food/treats" className="group relative overflow-hidden rounded-2xl bg-primary min-h-[220px] flex items-center p-8">
                    <div className="relative z-10 max-w-[55%] flex flex-col gap-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-tertiary">Food</span>
                        <h3 className="text-2xl md:text-3xl font-bold leading-tight">Tasty treats they'll love</h3>
                        <span className="mt-2 inline-flex items-center gap-1 font-semibold text-secondary underline underline-offset-4">Shop now <ArrowForwardIcon sx={{ fontSize: 18 }} /></span>
                    </div>
                    <img src={get_product_image_link("FOO-TRT-003")} alt="" className="absolute right-4 bottom-4 h-[80%] object-contain transition-transform duration-300 group-hover:scale-105" />
                </Link>
            </section>

            {/* benefits */}
            <section className="page-container pt-14">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl bg-primary-soft p-8">
                    {benefits.map(({ icon: Icon, title, text }) => (
                        <div key={title} className="flex gap-4 items-start">
                            <div className="shrink-0 size-12 rounded-full bg-white flex items-center justify-center">
                                <Icon sx={{ color: "var(--tertiary)" }} />
                            </div>
                            <div>
                                <h3 className="font-bold text-secondary">{title}</h3>
                                <p className="text-sm text-secondary mt-1">{text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default {
    path: "/",
    element: <HomePage/>
}
