import { useEffect, useState, useTransition } from "react"
import { LinearProgress, Modal, Snackbar } from "@mui/material"
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import ClearIcon from '@mui/icons-material/Clear';
import { get_product_json, get_product_image_link } from "../../app/utils"
import { qtyLimit, cartCookieOptions } from "../../app/config"
import { formatSize } from "./productcard";
import { Link } from "react-router";

export default function ProductCartItem({sku, qty, cookies, setCookie, removeCookie}) {

    const [pendingProduct, setPendingProduct] = useState(true)
    const [product, setProduct] = useState(null)
    const [cartQtyTransition, startCartQtyTransition] = useTransition(); // when youre going from other qtys
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [noti, setNoti] = useState(false);

    useEffect(() => {
        setPendingProduct(true);
        get_product_json(sku).then(p => {setProduct(p); setPendingProduct(false)});
    }, [sku])

    const unitPrice = product ? (product.onsale ? product.newprice : product.price) : 0
    const size = product && formatSize(product)

    return (
        <div className={`w-full py-5 flex gap-4 ${pendingProduct ? "items-center justify-center min-h-[128px]" : ""}`}>
            {pendingProduct ?
                <LinearProgress sx={{width: "100%", borderRadius: "8px", backgroundColor: "var(--primary)", '& .MuiLinearProgress-bar': {backgroundColor: "var(--tertiary)"}}}/> :
                <>
                <Link to={`/product/${product.sku}`} className="shrink-0 size-24 sm:size-28 rounded-xl border border-soft bg-white flex items-center justify-center overflow-hidden">
                    <img src={get_product_image_link(product.sku)} alt={product.name} className="size-full object-contain p-2"/>
                </Link>
                <div className="flex flex-1 min-w-0 flex-col sm:flex-row gap-3 sm:gap-6">
                    <div className="flex flex-col flex-1 min-w-0 gap-0.5">
                        <p className="text-tertiary text-xs font-bold uppercase tracking-wider">{product.brand}</p>
                        <Link to={`/product/${product.sku}`} className="font-semibold leading-snug hover:text-[var(--tertiary)] hover:underline underline-offset-2">{product.name}</Link>
                        {size && <p className="text-xs text-secondary">{size}</p>}
                        <p className="text-sm mt-1">
                            {product.onsale && <span className="text-secondary line-through mr-1.5">${product.price}</span>}
                            <span className={product.onsale ? "text-tertiary font-semibold" : ""}>${unitPrice}</span>
                            <span className="text-secondary"> each</span>
                        </p>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3">
                        <p className="text-xl font-bold order-2 sm:order-1">${(unitPrice*qty).toFixed(2)}</p>
                        <div className="flex items-center gap-3 order-1 sm:order-2">
                            <div className="relative flex items-center h-10 rounded-full border-[1.5px] border-soft px-1" style={{opacity: cartQtyTransition ? 0.5 : 1}}>
                                <button
                                    className="size-8 rounded-full flex items-center justify-center hover:bg-primary-soft cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                    aria-label="Decrease quantity"
                                    disabled={cartQtyTransition || qty === 1}
                                    onClick={() => {
                                        if (qty === 1) {
                                            if (cookies.cart.length === 1) {
                                                removeCookie("cart")
                                            }
                                        } else {
                                            setCookie(
                                                "cart",
                                                cookies.cart.map(i => {
                                                    if (i.sku === product.sku) {i.qty--}
                                                    return i
                                                })
                                                ,
                                                cartCookieOptions
                                            )
                                        }
                                    }}
                                >
                                    <RemoveIcon sx={{fontSize: 18, color: "var(--secondary)"}}/>
                                </button>
                                <span className="w-8 text-center font-semibold">{qty}</span>
                                <button
                                    className="size-8 rounded-full flex items-center justify-center hover:bg-primary-soft cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                    aria-label="Increase quantity"
                                    disabled={qty === qtyLimit || cartQtyTransition}
                                    onClick={() => {
                                        setCookie(
                                            "cart",
                                            cookies.cart.map(i => {
                                                if (i.sku === product.sku) {i.qty++}
                                                return i
                                            })
                                            ,
                                            cartCookieOptions
                                        )
                                    }}
                                >
                                    <AddIcon sx={{fontSize: 18, color: "var(--secondary)"}}/>
                                </button>
                                {cartQtyTransition && <div className="absolute inset-x-3 bottom-0"><LinearProgress sx={{backgroundColor: "var(--secondary)", height: '3px'}}/></div>}
                            </div>
                            <button
                                className="size-10 rounded-full flex items-center justify-center text-secondary hover:bg-red-50 hover:text-red-700 cursor-pointer"
                                aria-label="Remove item"
                                onClick={() => setConfirmOpen(true)}
                            >
                                <DeleteOutlineIcon fontSize="small"/>
                            </button>
                        </div>
                    </div>
                </div>
                </>
            }
            <Modal
                open={confirmOpen}
                onClose={() => setConfirmOpen(false)}
            >
                <div className="w-screen h-screen flex justify-center items-center p-4" onClick={() => setConfirmOpen(false)}>
                    <div className="w-full max-w-[380px] flex flex-col gap-5 p-6 rounded-2xl bg-white shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
                        <button className="absolute top-3 right-3 size-9 rounded-full flex items-center justify-center hover:bg-black/5 cursor-pointer" aria-label="Close" onClick={() => setConfirmOpen(false)}>
                            <ClearIcon fontSize="small"/>
                        </button>
                        <div className="pr-6">
                            <p className="text-xl font-bold">Remove item?</p>
                            <p className="text-secondary mt-1 text-sm">Are you sure you want to remove this product from your shopping cart?</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="btn btn-outline flex-1" onClick={() => setConfirmOpen(false)}>
                                Cancel
                            </button>
                            <button
                                className="btn btn-primary flex-1"
                                onClick={() => {
                                    setCookie(
                                        "cart",
                                        cookies.cart.filter(i => {
                                            return i.sku !== product.sku
                                        })
                                        ,
                                        cartCookieOptions
                                    )
                                    setConfirmOpen(false)
                                    setNoti(true)
                                }}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                </div>
            </Modal>
            <Snackbar
                open={noti}
                autoHideDuration={3000}
                onClose={() => setNoti(false)}
                message="Removed the item!"
            />
        </div>
    )
}
