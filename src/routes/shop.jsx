import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams, useLocation, Link } from "react-router"
import { capitalize, cat_labels, categories, category_sub_categories, get_category_key, get_product_list, get_subcategory_key, sub_cat_labels, sub_categories } from "../app/utils";
import { CircularProgress, Collapse } from "@mui/material";
import ProductCard from "../components/product/productcard";
import { filterList, getFilterStateInit, getProductTypeFilters, getFeatureFilters, getFoodTypeFilters, initBrandFilters, initPriceRangeFilters, litterType } from "../app/filters";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TuneIcon from '@mui/icons-material/Tune';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const sortOptions = {
    featured: { label: "Featured", fn: null },
    priceAsc: { label: "Price: low to high", fn: (a, b) => realPrice(a) - realPrice(b) },
    priceDesc: { label: "Price: high to low", fn: (a, b) => realPrice(b) - realPrice(a) },
    name: { label: "Name: A to Z", fn: (a, b) => a.name.localeCompare(b.name) },
    sale: { label: "Biggest savings", fn: (a, b) => (b.off || 0) - (a.off || 0) },
}

function realPrice(p) {
    return p.onsale ? p.newprice : p.price
}

function FilterGroup({ title, children, defaultOpen = true }) {
    const [open, setOpen] = useState(defaultOpen)
    return (
        <div className="border-b border-soft py-4">
            <button
                className="w-full flex items-center justify-between font-bold text-secondary cursor-pointer"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
            >
                {title}
                <ExpandMoreIcon sx={{ transition: "transform 150ms", transform: open ? "rotate(180deg)" : "none" }} />
            </button>
            <Collapse in={open}>
                {/* below md the options flow into as many ~150px columns as fit; one column in the sidebar */}
                <div className="pt-3 columns-[150px] gap-x-6 md:columns-1 *:mb-2.5 *:break-inside-avoid">
                    {children}
                </div>
            </Collapse>
        </div>
    )
}

function FilterCheckbox({ checked, onChange, label }) {
    return (
        <label className="flex items-center gap-2.5 text-sm cursor-pointer hover:text-[var(--tertiary)]">
            <input className="cursor-pointer shrink-0" type="checkbox" checked={checked} onChange={onChange}/>
            <span>{label}</span>
        </label>
    )
}

function Shop({}) {
    const params = useParams()
    const location = useLocation();
    const navigate = useNavigate()
    const [errorParams, setErrorParams] = useState(false)
    const [totalList, setTotalList] = useState(null)
    const [pendingList, setPendingList] = useState(false)
    const [filteredList, setFilteredList] = useState(null)
    const [filters, setFilters] = useState({brand: [], priceRange: []})
    const {category, subcategory} = params;
    const [brandShowMore, setBrandShowMore] = useState(false)
    const [filterShow, setFiltersShow] = useState(false)
    const [sortKey, setSortKey] = useState("featured")

    const validBrands = useRef([])
    const priceRanges = useRef([])
    const productTypes = useRef([])
    const features = useRef([])
    const foodType = useRef([])

    const categoryKey = category && get_category_key(category);
    const subCategoryKey = subcategory && get_subcategory_key(subcategory);
    const searchTerm = (new URLSearchParams(location.search).get("q") || "").trim()

    useEffect(() => {
        setPendingList(true)
        setErrorParams(false)
        if (category && !Object.values(categories).includes(category)) {
            setErrorParams(true);
        } else if (subcategory && !category_sub_categories[categoryKey].includes(subCategoryKey)) {
            setErrorParams(true);
        } else {
            get_product_list(category, subcategory).then(list => {
                validBrands.current = initBrandFilters(list)
                priceRanges.current = initPriceRangeFilters(list)
                setTotalList(list);
                setFilteredList(list);
                const filterInit = getFilterStateInit(subcategory)
                if (filterInit.productType) {productTypes.current = getProductTypeFilters(subcategory)}
                if (filterInit.foodType) {foodType.current = getFoodTypeFilters(subcategory)}
                if (filterInit.features) {features.current = getFeatureFilters(subcategory)}
                setFilters(filterInit);
                setPendingList(false)
            });
        }
    }, [location.pathname])

    const toggleFilter = (key, value, isPrice) => {
        const newSubFilterList = isPrice ?
            filters.priceRange.filter(pr => pr.min === value.min && pr.max === value.max).length !== 0 ?
                filters.priceRange.filter(pr => !(pr.min === value.min && pr.max === value.max)) : [...filters.priceRange, value] :
            filters[key].includes(value) ? filters[key].filter(f => f !== value) : [...filters[key], value];
        const newFilters = {...filters, [key]: newSubFilterList}
        setFilters(newFilters);
        setFilteredList(filterList(totalList, newFilters));
    }

    const clearFilters = () => {
        const init = getFilterStateInit(subcategory)
        setFilters(init)
        setFilteredList(totalList)
    }

    const activeFilterCount = Object.values(filters).reduce((acc, f) => acc + f.length, 0)

    // search + sort are applied on top of the checkbox filters
    let displayList = filteredList
    if (displayList && searchTerm) {
        const q = searchTerm.toLowerCase()
        displayList = displayList.filter(p => `${p.brand} ${p.name}`.toLowerCase().includes(q))
    }
    if (displayList && sortOptions[sortKey].fn) {
        displayList = [...displayList].sort(sortOptions[sortKey].fn)
    }

    const title = searchTerm ? `Results for “${searchTerm}”` :
        (!category && !subcategory) ? "All Products" : !subcategory ? cat_labels[categoryKey] : sub_cat_labels[subCategoryKey]

    // chips: categories on /shop, subcategories otherwise (siblings when inside a subcategory)
    const chipKeys = !category ? Object.keys(categories) : category_sub_categories[categoryKey]

    if (errorParams) {
        return (
            <div className="page-container flex flex-col items-center text-center gap-3 py-24">
                <p className="font-bold text-3xl text-tertiary">There was an error with the category filters</p>
                <p className="text-lg text-secondary">This category doesn't exist. Try browsing all products instead.</p>
                <Link to="/shop" className="btn btn-primary mt-4">Browse all products</Link>
            </div>
        )
    }

    const filterPanel = (
        <div className="flex flex-col md:max-h-[calc(100vh-188px)]">
            <div className="flex items-center justify-between pb-2 shrink-0 border-b border-soft">
                <p className="text-lg font-bold">Filters</p>
                {activeFilterCount > 0 &&
                    <button className="text-sm text-tertiary font-semibold hover:underline cursor-pointer" onClick={clearFilters}>
                        Clear all ({activeFilterCount})
                    </button>
                }
            </div>
            {/* scrolls on its own on desktop so long filter lists never push past the product grid */}
            <div className="filter-scroll md:min-h-0 md:overflow-y-auto md:pr-2 md:-mr-2 overscroll-contain">
            <FilterGroup title="Brand">
                {pendingList ? <CircularProgress size={24} sx={{color: "var(--tertiary)"}}/> :
                    <>
                    {validBrands.current.slice(0, brandShowMore ? validBrands.current.length : 6).map((b, i) => (
                        <FilterCheckbox key={`${b}-filter-${i}`} label={b} checked={filters.brand.includes(b)} onChange={() => toggleFilter("brand", b, false)}/>
                    ))}
                    {validBrands.current.length > 6 &&
                        <button className="block text-sm font-semibold text-tertiary hover:underline cursor-pointer" onClick={() => setBrandShowMore(!brandShowMore)}>
                            Show {brandShowMore ? "less" : `more (${validBrands.current.length - 6})`}
                        </button>
                    }
                    </>
                }
            </FilterGroup>
            <FilterGroup title="Price Range">
                {pendingList ? <CircularProgress size={24} sx={{color: "var(--tertiary)"}}/> :
                    priceRanges.current.map((pr, i) => (
                        <FilterCheckbox
                            key={`${pr.min}-${pr.max}-filter-${i}`}
                            label={`$${pr.min} – $${pr.max}`}
                            checked={filters.priceRange.filter(pr2 => pr2.min === pr.min && pr2.max === pr.max).length !== 0}
                            onChange={() => toggleFilter("priceRange", pr, true)}
                        />
                    ))
                }
            </FilterGroup>
            {filters.productType &&
            <FilterGroup title="Product Type">
                {productTypes.current.map((pt, i) => (
                    <FilterCheckbox key={`${pt}-filter-${i}`} label={capitalize(pt)} checked={filters.productType.includes(pt)} onChange={() => toggleFilter("productType", pt, false)}/>
                ))}
            </FilterGroup>
            }
            {filters.features &&
            <FilterGroup title="Features">
                {features.current.map((f, i) => (
                    <FilterCheckbox key={`${f}-filter-${i}`} label={capitalize(f)} checked={filters.features.includes(f)} onChange={() => toggleFilter("features", f, false)}/>
                ))}
            </FilterGroup>
            }
            {filters.foodType &&
            <FilterGroup title="Food Type">
                {foodType.current.map((f, i) => (
                    <FilterCheckbox key={`${f}-filter-${i}`} label={capitalize(f)} checked={filters.foodType.includes(f)} onChange={() => toggleFilter("foodType", f, false)}/>
                ))}
            </FilterGroup>
            }
            {filters.litterType &&
            <FilterGroup title="Litter Type">
                {litterType.map((lt, i) => (
                    <FilterCheckbox key={`${lt}-filter-${i}`} label={capitalize(lt)} checked={filters.litterType.includes(lt)} onChange={() => toggleFilter("litterType", lt, false)}/>
                ))}
            </FilterGroup>
            }
            </div>
        </div>
    )

    return (
        <div className="w-full flex flex-col">
            {/* collection header */}
            <div className="w-full bg-primary-soft border-b border-soft">
                <div className="page-container py-8 md:py-10">
                    <nav aria-label="breadcrumb" className="flex items-center flex-wrap text-sm text-secondary mb-3">
                        <Link to="/" className="hover:underline">Home</Link>
                        <ChevronRightIcon sx={{fontSize: 18}}/>
                        {(!category && !subcategory) ?
                            <span className="text-tertiary font-semibold">Shop</span> :
                            <Link to="/shop" className="hover:underline">Shop</Link>
                        }
                        {category && <>
                            <ChevronRightIcon sx={{fontSize: 18}}/>
                            {!subcategory ?
                                <span className="text-tertiary font-semibold">{cat_labels[categoryKey]}</span> :
                                <Link to={`/shop/${categories[categoryKey]}`} className="hover:underline">{cat_labels[categoryKey]}</Link>
                            }
                        </>}
                        {subcategory && <>
                            <ChevronRightIcon sx={{fontSize: 18}}/>
                            <span className="text-tertiary font-semibold">{sub_cat_labels[subCategoryKey]}</span>
                        </>}
                    </nav>
                    <h1 className="text-4xl md:text-5xl text-tertiary font-bold">{title}</h1>
                    {searchTerm &&
                        <Link to={location.pathname} className="inline-block mt-2 text-sm font-semibold text-secondary hover:underline">Clear search</Link>
                    }
                    <div className="flex gap-2 mt-5 overflow-x-auto no-scrollbar -mx-1 px-1">
                        {chipKeys.map((key) => {
                            const label = !category ? cat_labels[key] : sub_cat_labels[key]
                            const active = subcategory && key === subCategoryKey
                            return <button
                                key={`${!category ? 'cat' : 'sub-cat'}-${key}-filter-button`}
                                className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-medium border transition-colors ${active ? 'bg-secondary text-white border-transparent' : 'bg-white text-secondary border-soft hover:border-[var(--secondary)]'}`}
                                onClick={
                                    () => {navigate(`/shop/${!category ? categories[key] : category}${category ? `/${sub_categories[key]}` : ""}`)}
                                }
                            >
                                {label}
                            </button>
                        })}
                    </div>
                </div>
            </div>

            <div className="page-container flex flex-col md:flex-row md:items-start gap-8 pt-6">
                {/* sidebar: sticks below the header (156px tall on md+) */}
                <aside className="w-full md:w-[240px] lg:w-[260px] shrink-0 md:sticky md:top-[172px]">
                    <button
                        className="md:hidden w-full flex items-center justify-between rounded-full border border-soft px-5 h-11 font-semibold text-secondary cursor-pointer"
                        onClick={() => setFiltersShow(!filterShow)}
                        aria-expanded={filterShow}
                    >
                        <span className="flex items-center gap-2"><TuneIcon fontSize="small"/> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}</span>
                        <ExpandMoreIcon sx={{ transform: filterShow ? "rotate(180deg)" : "none" }}/>
                    </button>
                    <div className={`${filterShow ? 'block' : 'hidden'} md:block mt-3 md:mt-0`}>
                        {filterPanel}
                    </div>
                </aside>

                {/* results */}
                <section className="flex-1 min-w-0 flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3 min-h-10">
                        <p className="text-sm text-secondary">
                            {displayList && !pendingList && <>{displayList.length} product{displayList.length === 1 ? "" : "s"}</>}
                        </p>
                        <label className="flex items-center gap-2 text-sm text-secondary">
                            <span className="hidden xs:inline">Sort by</span>
                            <select
                                value={sortKey}
                                onChange={(e) => setSortKey(e.target.value)}
                                className="h-10 rounded-full border border-soft bg-white px-4 pr-8 font-medium text-black cursor-pointer outline-none focus:border-[var(--tertiary)]"
                            >
                                {Object.entries(sortOptions).map(([k, o]) => <option key={k} value={k}>{o.label}</option>)}
                            </select>
                        </label>
                    </div>
                    { !displayList || pendingList ?
                        <div className="flex justify-center py-24"><CircularProgress size={56} sx={{color: "var(--tertiary)"}}/></div> :
                    displayList.length === 0 ?
                        <div className="w-full flex flex-col items-center text-center gap-2 py-20 rounded-2xl bg-primary-soft">
                            <p className="text-2xl font-bold text-secondary">No results</p>
                            <p className="text-secondary">Try changing your search or filters</p>
                            {activeFilterCount > 0 && <button className="btn btn-outline mt-3" onClick={clearFilters}>Clear filters</button>}
                        </div> :
                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
                            {displayList.map((product) => (
                                <ProductCard key={product.sku} sku={product.sku} productData={product}/>
                            ))}
                        </div>
                    }
                </section>
            </div>
        </div>
    )
}



export default {
    path: "/shop",
    element: <Shop/>,
    children: [
        {
            path: ":category",
            element: <Shop/>,
            children: [
                {
                    path: ":subcategory",
                    element: <Shop/>
                }
            ]
        }
    ]
}
