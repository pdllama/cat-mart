import { Link } from 'react-router'
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import PetsOutlinedIcon from '@mui/icons-material/PetsOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SavingsOutlinedIcon from '@mui/icons-material/SavingsOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { categories, cat_labels, category_sub_categories } from '../app/utils';

const values = [
    { icon: PetsOutlinedIcon, title: "Cats only", text: "We don't do dogs, fish or hamsters. Every product in the store is picked for cats." },
    { icon: VerifiedOutlinedIcon, title: "Brands we trust", text: "From everyday dry food to self-cleaning litter boxes, we stock brands with a track record." },
    { icon: SavingsOutlinedIcon, title: "Fair prices", text: "Everyday deals across every category, plus 70% off shipping on orders over $100." },
]

export function PageHeader({ crumb, title, subtitle }) {
    return (
        <div className="w-full bg-primary-soft border-b border-soft">
            <div className="page-container py-8 md:py-10">
                <nav aria-label="breadcrumb" className="flex items-center text-sm text-secondary mb-3">
                    <Link to="/" className="hover:underline">Home</Link>
                    <ChevronRightIcon sx={{fontSize: 18}}/>
                    <span className="text-tertiary font-semibold">{crumb}</span>
                </nav>
                <h1 className="text-4xl md:text-5xl text-tertiary font-bold">{title}</h1>
                {subtitle && <p className="text-secondary text-lg mt-2 max-w-[640px]">{subtitle}</p>}
            </div>
        </div>
    )
}

function AboutPage() {
    const subCatCount = Object.values(category_sub_categories).reduce((acc, s) => acc + s.length, 0)

    return (
        <div className="w-full flex flex-col">
            <PageHeader crumb="About Us" title="About Us" subtitle="A small shop with one simple focus: everything your cat needs, in one place."/>

            {/* story */}
            <section className="page-container pt-14 grid gap-10 md:grid-cols-2 items-center">
                <div className="flex flex-col gap-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-tertiary">Our story</span>
                    <h2 className="section-title">Made by cat people, for cat people</h2>
                    <p className="text-secondary leading-relaxed">
                        CatMart started with a familiar problem: finding the right food, litter and furniture for our cats meant
                        hopping between a dozen stores. So we built the shop we wanted to use, with one catalogue, clear prices
                        and nothing that isn't for cats.
                    </p>
                    <p className="text-secondary leading-relaxed">
                        Today we carry {Object.keys(categories).length} categories and {subCatCount} specialised collections,
                        from dental care and grooming tools to cat trees and smart fountains.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-2">
                        <Link to="/shop" className="btn btn-primary btn-lg">Shop all products</Link>
                        <Link to="/policy" className="btn btn-outline btn-lg">Our policies</Link>
                    </div>
                </div>
                <div className="relative rounded-2xl bg-primary overflow-hidden min-h-[320px] flex items-end justify-center">
                    <img src="/sitemedia/center-cat.png" alt="A cat" className="w-full max-w-[420px] object-contain"/>
                </div>
            </section>

            {/* values */}
            <section className="page-container pt-16">
                <h2 className="section-title mb-6">What we care about</h2>
                <div className="grid gap-4 md:grid-cols-3">
                    {values.map(({ icon: Icon, title, text }) => (
                        <div key={title} className="card-surface p-6 flex flex-col gap-3">
                            <div className="size-12 rounded-full bg-primary-soft flex items-center justify-center">
                                <Icon sx={{ color: "var(--tertiary)" }}/>
                            </div>
                            <h3 className="text-lg font-bold">{title}</h3>
                            <p className="text-secondary text-sm leading-relaxed">{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* categories */}
            <section className="page-container pt-16">
                <div className="rounded-2xl bg-secondary text-white p-8 md:p-10 flex flex-col lg:flex-row lg:items-center gap-6">
                    <div className="lg:w-1/3">
                        <h2 className="text-2xl md:text-3xl font-bold">Find what your cat needs</h2>
                        <p className="text-white/80 mt-2">Browse by category to get started.</p>
                    </div>
                    <div className="flex flex-wrap gap-2 lg:flex-1 lg:justify-end">
                        {Object.keys(categories).map((cKey) => (
                            <Link key={cKey} to={`/shop/${categories[cKey]}`} className="inline-flex items-center gap-1 rounded-full bg-white text-secondary px-4 py-2 font-semibold text-sm hover:bg-[var(--primary)]">
                                {cat_labels[cKey]} <ArrowForwardIcon sx={{fontSize: 16}}/>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default {
    path: "/about",
    element: <AboutPage/>
}
