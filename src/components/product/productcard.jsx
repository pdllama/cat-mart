import { CircularProgress, LinearProgress, Snackbar } from "@mui/material";
import { useEffect, useState, useTransition } from "react";
import { get_product_image_link, get_product_json } from "../../app/utils";
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { qtyLimit, cartCookieOptions } from "../../app/config";
import { useCookies } from "react-cookie";
import { Link } from "react-router";

export const formatSize = (product) => {
    if (product.mass) return product.mass >= 1000 ? `${product.mass/1000}kg` : `${product.mass}g`
    if (product.volume) return product.volume >= 1 ? `${product.volume}L` : `${product.volume*1000}mL`
    return null
}

export default function ProductCard({sku, productData=null, className=""}) {

    const [cookies, setCookie, removeCookie] = useCookies(['cart']);
    const [productState, setProductState] = useState(productData)
    const [cartAddTransition, startCartAddTransition] = useTransition(); // when youre going from qty 0 to qty 1
    const [cartQtyTransition, startCartQtyTransition] = useTransition(); // when youre going from other qtys
    const [noti, setNoti] = useState(false)
    const [noti2, setNoti2] = useState(false)

    useEffect(() => {
        if (!productData) {
            get_product_json(sku).then(p => setProductState(p));
        }
    }, [])

    const product = productData ? productData : productState;

    const itemInCart = (cookies.cart !== undefined && product) && cookies.cart.filter(i => i.sku === product.sku)[0]
    const cartQty = itemInCart ? itemInCart.qty : 0

    const decrement = (e) => {
        e.stopPropagation();
        const removeFromCart = cartQty === 1
        startCartQtyTransition(() => {
            if (removeFromCart && cookies.cart.length === 1) {
                removeCookie("cart")
            } else {
                setCookie(
                    "cart",
                    cartQty === 1 ?
                        cookies.cart.filter(i => {
                            return i.sku !== product.sku
                        }) :
                        cookies.cart.map(i => {
                            if (i.sku === product.sku) {i.qty--}
                            return i
                        })
                    ,
                    cartCookieOptions
                )
            }
        })
        if (removeFromCart) {
            setNoti2(true)
        }
    }

    const increment = (e) => {
        e.stopPropagation();
        const firstAdd = cartQty === 0
        const transitionFunc = firstAdd ? startCartAddTransition : startCartQtyTransition
        transitionFunc(() => {
            setCookie(
                "cart",
                cookies.cart ?
                    cartQty !== 0 ? cookies.cart.map(i => {
                        if (i.sku === product.sku) {i.qty++}
                        return i
                    }) :
                    [...cookies.cart, {sku: product.sku, price: product.newprice ? product.newprice : product.price, qty: 1}] :
                    [{sku: product.sku, price: product.newprice ? product.newprice : product.price, qty: 1}]
                ,
                cartCookieOptions
            )
        })
        if (firstAdd) {
            setNoti(true)
        }
    }

    const size = product && formatSize(product)

    return (
        <div className={`group card-surface flex flex-col overflow-hidden h-full transition-shadow duration-200 hover:shadow-lg ${className}`}>
            {
            product ?
            <>
            <Link to={`/product/${product.sku}`} className="relative block aspect-square w-full bg-white overflow-hidden" aria-label={product.name}>
                <img
                    src={get_product_image_link(product.sku)}
                    alt={product.name}
                    loading="lazy"
                    className="size-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                />
                {product.onsale &&
                    <span className="absolute left-3 top-3 rounded-full bg-tertiary text-white text-xs font-bold px-2.5 py-1">
                        Save {product.off}%
                    </span>
                }
            </Link>
            <div className="flex flex-col flex-1 gap-1 px-4 pb-4 pt-2">
                <p className="text-tertiary text-xs font-bold uppercase tracking-wider truncate">{product.brand}</p>
                <Link to={`/product/${product.sku}`} className="text-sm font-semibold leading-snug line-clamp-2 min-h-[2.5rem] hover:text-[var(--tertiary)] hover:underline underline-offset-2" title={product.name}>{product.name}</Link>
                <p className="text-xs text-secondary min-h-[1rem]">{size}</p>
                <div className="flex items-baseline gap-2 mt-auto pt-2">
                    <p className={`text-xl font-bold ${product.onsale ? 'text-tertiary' : ''}`}>${product.onsale ? product.newprice : product.price}</p>
                    {product.onsale && <p className="text-secondary line-through text-sm">${product.price}</p>}
                </div>
                <div className="relative mt-2 h-10">
                    {cartQty === 0 ?
                        <button
                            className="btn btn-soft w-full h-10 !py-0"
                            disabled={cartAddTransition}
                            onClick={increment}
                        >
                            {cartAddTransition ?
                                <CircularProgress size={18} sx={{color: "var(--secondary)"}}/> :
                                <><ShoppingCartOutlinedIcon sx={{fontSize: 18}}/> Add to cart</>
                            }
                        </button> :
                        <div className="flex items-center justify-between h-10 w-full rounded-full border-[1.5px] border-[var(--tertiary)] px-1" style={{opacity: cartQtyTransition ? 0.5 : 1}}>
                            <button
                                className="size-8 rounded-full flex items-center justify-center hover:bg-primary-soft cursor-pointer disabled:cursor-not-allowed"
                                aria-label="Decrease quantity"
                                disabled={cartQtyTransition}
                                onClick={decrement}
                            >
                                <RemoveIcon sx={{fontSize: 18, color: "var(--tertiary)"}}/>
                            </button>
                            <span className="text-sm font-semibold">{cartQty} in cart</span>
                            <button
                                className="size-8 rounded-full flex items-center justify-center hover:bg-primary-soft cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                aria-label="Increase quantity"
                                disabled={cartQty === qtyLimit || cartQtyTransition}
                                onClick={increment}
                            >
                                <AddIcon sx={{fontSize: 18, color: "var(--tertiary)"}}/>
                            </button>
                        </div>
                    }
                    {cartQtyTransition && <div className="absolute inset-x-4 bottom-0"><LinearProgress sx={{backgroundColor: "var(--primary)", height: '3px', '& .MuiLinearProgress-bar': {backgroundColor: "var(--tertiary)"}}}/></div>}
                </div>
            </div>
            </>  :
            <div className="flex flex-1 items-center justify-center min-h-[360px]">
                <CircularProgress sx={{color: "var(--tertiary)"}}/>
            </div>
            }
            <Snackbar
                open={noti}
                autoHideDuration={3000}
                onClose={() => setNoti(false)}
                message="Added to Cart!"
            />
            <Snackbar
                open={noti2}
                autoHideDuration={3000}
                onClose={() => setNoti2(false)}
                message="Removed from Cart!"
            />
        </div>
    )
}
