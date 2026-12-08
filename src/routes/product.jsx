import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { useCookies } from "react-cookie"
import { CircularProgress, Snackbar } from "@mui/material"
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import {
    capitalize, categories, sub_categories, cat_labels, sub_cat_labels,
    get_product_image_link, get_product_json, get_product_list,
} from "../app/utils"
import { qtyLimit, cartCookieOptions } from "../app/config"
import ProductCard, { formatSize } from "../components/product/productcard"
import ProductCarousel from "../components/product/productcarousel"


// "FOO-DRY-001" -> { cKey: "FOO", scKey: "DRY" } when both parts are known
function parseSku(sku) {
    const cKey = sku?.slice(0, 3)
    const scKey = sku?.slice(4, 7)
    if (!categories[cKey] || !sub_categories[scKey]) return null
    return { cKey, scKey, category: categories[cKey], subcategory: sub_categories[scKey] }
}

// Rows for the details table; only the fields this product type actually has are shown
function getDetails(product, parsed) {
    const rows = [
        ["Brand", product.brand],
        ["Category", cat_labels[parsed.cKey]],
        ["Collection", sub_cat_labels[parsed.scKey]],
    ]
    if (product.productType) rows.push(["Product type", capitalize(product.productType)])
    if (product.foodType) rows.push(["Main protein", capitalize(product.foodType)])
    if (product.litterType) rows.push(["Litter type", capitalize(product.litterType)])
    if (product.mass) rows.push(["Weight", formatSize({mass: product.mass})])
    if (product.volume) rows.push(["Volume", formatSize({volume: product.volume})])
    rows.push(["SKU", product.sku])
    return rows
}

function ProductPage() {
    const { sku } = useParams()
    const parsed = parseSku(sku)
    const [cookies, setCookie] = useCookies(['cart'])
    const [product, setProduct] = useState(null)
    const [related, setRelated] = useState([])
    const [notFound, setNotFound] = useState(false)
    const [qty, setQty] = useState(1)
    const [noti, setNoti] = useState(false)

    useEffect(() => {
        setProduct(null)
        setNotFound(false)
        setQty(1)
        if (!parsed) { setNotFound(true); return }
        get_product_json(sku)
            .then(p => p ? setProduct(p) : setNotFound(true))
            .catch(() => setNotFound(true))
        get_product_list(parsed.category, parsed.subcategory)
            .then(list => setRelated(list.filter(p => p.sku !== sku).slice(0, 12)))
            .catch(() => setRelated([]))
    }, [sku])

    if (notFound) {
        return (
            <div className="page-container flex flex-col items-center text-center gap-3 py-24">
                <p className="text-3xl font-bold text-tertiary">Product not found</p>
                <p className="text-secondary">We couldn't find a product with the code “{sku}”.</p>
                <Link to="/shop" className="btn btn-primary mt-4">Browse all products</Link>
            </div>
        )
    }

    if (!product) {
        return <div className="w-full flex justify-center py-32"><CircularProgress size={56} sx={{color: "var(--tertiary)"}}/></div>
    }

    const unitPrice = product.onsale ? product.newprice : product.price
    const inCart = cookies.cart?.find(i => i.sku === product.sku)
    const cartQty = inCart ? inCart.qty : 0
    const maxAddable = qtyLimit - cartQty
    const size = formatSize(product)

    const addToCart = () => {
        const add = Math.min(qty, maxAddable)
        if (add <= 0) return
        const cart = cookies.cart || []
        const next = inCart ?
            cart.map(i => i.sku === product.sku ? {...i, qty: i.qty + add} : i) :
            [...cart, {sku: product.sku, price: unitPrice, qty: add}]
        setCookie("cart", next, cartCookieOptions)
        setQty(1)
        setNoti(true)
    }

    return (
        <div className="w-full flex flex-col">
            <div className="page-container pt-6">
                <nav aria-label="breadcrumb" className="flex items-center flex-wrap text-sm text-secondary">
                    <Link to="/" className="hover:underline">Home</Link>
                    <ChevronRightIcon sx={{fontSize: 18}}/>
                    <Link to="/shop" className="hover:underline">Shop</Link>
                    <ChevronRightIcon sx={{fontSize: 18}}/>
                    <Link to={`/shop/${parsed.category}`} className="hover:underline">{cat_labels[parsed.cKey]}</Link>
                    <ChevronRightIcon sx={{fontSize: 18}}/>
                    <Link to={`/shop/${parsed.category}/${parsed.subcategory}`} className="hover:underline">{sub_cat_labels[parsed.scKey]}</Link>
                </nav>
            </div>

            <section className="page-container pt-6 grid gap-8 lg:gap-14 md:grid-cols-2 items-start">
                {/* image */}
                <div className="md:sticky md:top-[172px] relative card-surface aspect-square flex items-center justify-center overflow-hidden">
                    <img src={get_product_image_link(product.sku)} alt={product.name} className="size-full object-contain p-8 md:p-12"/>
                    {product.onsale &&
                        <span className="absolute left-4 top-4 rounded-full bg-tertiary text-white text-sm font-bold px-3 py-1.5">
                            Save {product.off}%
                        </span>
                    }
                </div>

                {/* info */}
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                        <Link to={`/shop?q=${encodeURIComponent(product.brand)}`} className="self-start text-tertiary text-sm font-bold uppercase tracking-wider hover:underline">
                            {product.brand}
                        </Link>
                        <h1 className="text-3xl md:text-4xl font-bold leading-tight">{product.name}</h1>
                        {size && <p className="text-secondary">{size}</p>}
                    </div>

                    <div className="flex items-baseline flex-wrap gap-3">
                        <p className={`text-4xl font-bold ${product.onsale ? "text-tertiary" : ""}`}>${unitPrice}</p>
                        {product.onsale && <>
                            <p className="text-xl text-secondary line-through">${product.price}</p>
                            <span className="text-sm font-semibold text-tertiary">You save ${(product.price - product.newprice).toFixed(2)}</span>
                        </>}
                    </div>

                    {product.features?.length > 0 &&
                        <div className="flex flex-wrap gap-2">
                            {product.features.map(f => (
                                <span key={f} className="inline-flex items-center gap-1 rounded-full bg-primary-soft text-secondary text-sm font-medium px-3 py-1.5">
                                    <CheckCircleOutlineIcon sx={{fontSize: 16, color: "var(--tertiary)"}}/> {capitalize(f)}
                                </span>
                            ))}
                        </div>
                    }

                    {/* add to cart */}
                    <div className="flex flex-col gap-3 pt-5 border-t border-soft">
                        <div className="flex flex-wrap gap-3">
                            <div className="flex items-center h-12 rounded-full border-[1.5px] border-soft px-1.5">
                                <button
                                    className="size-9 rounded-full flex items-center justify-center hover:bg-primary-soft cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                    aria-label="Decrease quantity"
                                    disabled={qty <= 1}
                                    onClick={() => setQty(qty - 1)}
                                >
                                    <RemoveIcon sx={{fontSize: 20, color: "var(--secondary)"}}/>
                                </button>
                                <span className="w-10 text-center font-semibold text-lg" aria-live="polite">{qty}</span>
                                <button
                                    className="size-9 rounded-full flex items-center justify-center hover:bg-primary-soft cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                    aria-label="Increase quantity"
                                    disabled={qty >= maxAddable}
                                    onClick={() => setQty(qty + 1)}
                                >
                                    <AddIcon sx={{fontSize: 20, color: "var(--secondary)"}}/>
                                </button>
                            </div>
                            <button
                                className="btn btn-primary btn-lg flex-1 min-w-[200px] h-12"
                                disabled={maxAddable <= 0}
                                onClick={addToCart}
                            >
                                <ShoppingCartOutlinedIcon sx={{fontSize: 20}}/>
                                {maxAddable <= 0 ? "Cart limit reached" : `Add to cart · $${(unitPrice * Math.min(qty, maxAddable)).toFixed(2)}`}
                            </button>
                        </div>
                        {cartQty > 0 &&
                            <p className="text-sm text-secondary">
                                <b className="text-black">{cartQty}</b> already in your cart · <Link to="/cart" className="text-tertiary font-semibold hover:underline">View cart</Link>
                                {maxAddable <= 0 && <span> (limit of {qtyLimit} per product)</span>}
                            </p>
                        }
                        <p className="text-sm text-secondary flex items-center gap-2 rounded-xl bg-primary-soft px-4 py-3">
                            <LocalShippingOutlinedIcon fontSize="small" sx={{color: "var(--tertiary)"}}/>
                            Save 70% on shipping when your order is $100 or more. <Link to="/policy#shipping" className="font-semibold underline underline-offset-2">Details</Link>
                        </p>
                    </div>

                    {/* details */}
                    <div className="pt-2">
                        <h2 className="text-lg font-bold mb-3">Product details</h2>
                        <dl className="rounded-xl border border-soft divide-y divide-[var(--border)] text-sm overflow-hidden">
                            {getDetails(product, parsed).map(([label, value]) => (
                                <div key={label} className="grid grid-cols-[140px_1fr] sm:grid-cols-[180px_1fr]">
                                    <dt className="bg-primary-soft px-4 py-3 font-semibold text-secondary">{label}</dt>
                                    <dd className="px-4 py-3">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {related.length > 0 &&
                <section className="page-container pt-16">
                    <div className="flex items-end justify-between gap-4 mb-6">
                        <h2 className="section-title">More {sub_cat_labels[parsed.scKey]}</h2>
                        <Link to={`/shop/${parsed.category}/${parsed.subcategory}`} className="shrink-0 text-tertiary font-semibold hover:underline underline-offset-4">View all</Link>
                    </div>
                    <ProductCarousel key={sku}>
                        {related.map(p => <ProductCard key={p.sku} sku={p.sku} productData={p}/>)}
                    </ProductCarousel>
                </section>
            }

            <Snackbar open={noti} autoHideDuration={3000} onClose={() => setNoti(false)} message="Added to Cart!"/>
        </div>
    )
}

export default {
    path: "/product/:sku",
    element: <ProductPage/>
}
