import { useEffect, useState, useTransition } from "react"
import { LinearProgress, Button, CircularProgress, Modal, Backdrop, Snackbar } from "@mui/material"
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { get_product_json, get_product_image_link } from "../../app/utils"
import { qtyLimit } from "../../app/config"
import ClearIcon from '@mui/icons-material/Clear';

export default function ProductCartItem({sku, qty, cookies, setCookie, removeCookie}) {

    const [pendingProduct, setPendingProduct] = useState(true)
    const [product, setProduct] = useState(null)
    const [cartQtyTransition, startCartQtyTransition] = useTransition(); // when youre going from other qtys
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [noti, setNoti] = useState(false);

    useEffect(() => {
        get_product_json(sku).then(p => {setProduct(p); setPendingProduct(false)});
    }, [])

    useEffect(() => {
        setPendingProduct(true);
        get_product_json(sku).then(p => {setProduct(p); setPendingProduct(false)});
    }, [sku])

    return (
        <div className={`w-full h-fit xs:h-[150px] p-3 rounded-md shadow-md flex flex-col xs:flex-row items-center overflow-hidden gap-2 ${pendingProduct ? "justify-center" : ""}`}>
            {pendingProduct ?
                <LinearProgress sx={{width: "100%", borderRadius: "8px", backgroundColor: "var(--primary)"}}/> :
                <>
                <img src={get_product_image_link(product.sku)} className={`max-w-[150px]`}/>
                <div className="flex flex-col w-full gap-1">
                    <p className="text-tertiary text-sm font-medium">{product.brand}</p>
                    <p className="text-md font-bold">
                        {product.name}
                        {product.mass ? ` ${product.mass > 1000 ? `${product.mass/1000}kg` : `${product.mass}g`}` : 
                        product.volume ? ` ${ product.volume > 1 ? `${product.volume}L` : `${product.volume*1000}mL`}` : ""}
                    </p>
                    <p className="text-black text-xl font-bold">
                        {product.onsale ? <span className="text-lg text-secondary line-through mr-1">${product.price}</span> : <></>}
                        ${product.onsale ? product.newprice : product.price}ea
                    </p>
                </div>
                <div className="flex flex-col gap-3">
                    <p className="text-tertiary text-3xl font-bold">${product.onsale ? (product.newprice*qty).toFixed(2) : (product.price*qty).toFixed(2)}</p>
                    <div className="flex justify-center items-center h-fit gap-1 min-h-[28px] relative">
                        <Button 
                            disabled={cartQtyTransition}
                            sx={{"&.MuiButtonBase-root": {backgroundColor: "var(--primary)", borderRadius: "50%", padding: "0.25rem", minWidth: 0, width: "1.5rem", height: "1.5rem", opacity: cartQtyTransition? 0.2 : qty === 1 ? 0.5 : 1, pointerEvents: qty === 1 ? "none" : "auto"}}}
                            onClick={(e) => {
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
                                        {path: "/", maxAge: 7*24*60*60*1000}
                                    )
                                }
                            }}
                        >
                            <RemoveIcon sx={{width: "1rem", color: "var(--secondary)"}}/>
                        </Button>
                        <p className="text-xl font-medium text-secondary" style={{opacity: cartQtyTransition? 0.2 : 1}}>{qty}</p>
                        <Button 
                            disabled={qty === qtyLimit || cartQtyTransition}
                            sx={{"&.MuiButtonBase-root": {backgroundColor: "var(--primary)", borderRadius: "50%", padding: "0.25rem", minWidth: 0, width: "1.5rem", height: "1.5rem", visibility: qty === qtyLimit ? 'hidden' : "visible", opacity: cartQtyTransition? 0.2 : 1}}}
                            onClick={(e) => {
                                setCookie(
                                    "cart", 
                                    cookies.cart.map(i => {
                                        if (i.sku === product.sku) {i.qty++}
                                        return i
                                    })
                                    , 
                                    {path: "/", maxAge: 7*24*60*60*1000}
                                )
                            }}
                        >
                            {(qty != qtyLimit) && <AddIcon sx={{width: "1rem", color: "var(--secondary)"}}/>}
                        </Button>
                        {cartQtyTransition && <div className="size-full absolute top-0 flex justify-center items-center"><LinearProgress sx={{backgroundColor: "var(--secondary)", height: '4px', width: "100%"}}/> </div>}
                    </div>
                    <div className="flex justify-center">
                        <button className="cursor-pointer underline text-blue-600" onClick={() => setConfirmOpen(true)}><p>Remove</p></button>
                    </div>
                </div>
                </>
            }
            <Modal
                open={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                
            >
                <div className="w-screen h-screen flex justify-center items-center" onClick={() => setConfirmOpen(false)}>
                    <div className="w-[70%] max-w-[300px] h-fit flex flex-col p-2 rounded-sm bg-primary relative gap-15" onClick={(e) => e.stopPropagation()}>
                        <Button className="w-fit" sx={{"&.MuiButtonBase-root": {position: "absolute", top: "0px", right: "0px", paddingX: "4px"}}} onClick={() => setConfirmOpen(false)}>
                            <ClearIcon/>
                        </Button>
                        <div className="mt-8 px-5"><p className="text-xl text-center font-medium">Are you sure you want to remove this product from your shopping cart?</p></div>
                        <div className="flex flex-col gap-2 size-full">
                        <Button 
                            variant="text" 
                            sx={{'&.MuiButtonBase-root': {fontSize: "16px", backgroundColor: "var(--tertiary)", fontFamily: "var(--main-font)", color: "black"}}}
                            onClick={() => {
                                setCookie(
                                    "cart", 
                                    cookies.cart.filter(i => {
                                        return i.sku !== product.sku
                                    })
                                    , 
                                    {path: "/", maxAge: 7*24*60*60*1000}
                                )
                                setConfirmOpen(false)
                                setNoti(true)
                            }}
                        >
                            Yes
                        </Button>
                        <Button 
                            variant="text" 
                            sx={{'&.MuiButtonBase-root': {fontSize: "16px", border: "1px solid var(--secondary)", fontFamily: "var(--main-font)", color: "var(--secondary)"}}}
                            onClick={() => {setConfirmOpen(false)}}
                        >
                            No
                        </Button>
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