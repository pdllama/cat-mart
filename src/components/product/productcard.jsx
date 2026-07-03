import { Card, CircularProgress, Button, LinearProgress } from "@mui/material";
import { useEffect, useState, useTransition } from "react";
import { get_product_image_link, get_product_json } from "../../app/utils";
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { qtyLimit } from "../../app/config";
import { useCookies } from "react-cookie";

export default function ProductCard({sku, productData=null, width="200px", height="350px"}) {
    
    const [cookies, setCookie, removeCookie] = useCookies(['cart']);
    const [productState, setProductState] = useState(productData)
    const [hovered, setHovered] = useState(false)
    const [cartAddTransition, startCartAddTransition] = useTransition(); // when youre going from qty 0 to qty 1
    const [cartQtyTransition, startCartQtyTransition] = useTransition(); // when youre going from other qtys

    useEffect(() => {
        if (!productData) {
            get_product_json(sku).then(p => setProductState(p));
        }
    }, [])

    // useEffect(() => {
    //     if (productData) {
    //         setProduct(productData)
    //     }
    // }, [productData])

    const product = productData ? productData : productState;

    const itemInCart = cookies.cart !== undefined && cookies.cart.filter(i => i.sku === product.sku)[0]
    const cartQty = itemInCart ? itemInCart.qty : 0

    return (
        <Card
            sx={{width, height}}
            className="flex flex-col justify-center items-center shrink-0 hover:cursor-pointer"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => {
                console.log("FIRED")
            }}
        >
            {
            product ? 
            
            <>
            <div className="flex w-full h-6/10 justify-center items-center relative overflow-hidden">
                <img src={get_product_image_link(product.sku)} className={`h-[210px] transition-[scale] ${hovered ? 'scale-[120%]' : ''}`}/>
                {product.onsale && <div className="flex justify-center items-center absolute left-0 bottom-2 w-[100px] h-[30px] bg-secondary text-white">
                    <p>
                        Save {product.off}%
                    </p>
                </div>}
            </div>
            <div className={`w-full h-4/10 flex flex-col p-2 relative ${hovered ? 'bg-gray-200' : ''}`}>
                <p className="text-tertiary text-sm font-medium">{product.brand}</p>
                <p className="text-md font-bold">{product.name}</p>
                {(product.mass || product.volume) && 
                    <p className="absolute top-2 right-2 text-sm text-secondary">
                        {product.mass ? 
                            product.mass > 1000 ? `${product.mass/1000}kg` : `${product.mass}g` : 
                            product.volume > 1 ? `${product.volume}L` : `${product.volume*1000}mL`
                        }
                    </p>
                }
                <div className="flex w-full h-full gap-1">
                    <div className="flex flex-col h-full justify-end">
                        {product.onsale && <p className="text-secondary line-through text-sm">${product.price}</p> }
                        <p className="text-tertiary text-3xl font-bold text-end">${product.onsale ? product.newprice : product.price}</p>
                        
                    </div>
                    <div className="flex justify-end items-end size-full">
                        <div className="flex justify-center items-center h-fit gap-1 min-h-[28px] relative">
                        {cartQty !== 0 && 
                            <>
                            <Button 
                                disabled={cartQtyTransition}
                                sx={{"&.MuiButtonBase-root": {backgroundColor: "var(--primary)", borderRadius: "50%", padding: "0.25rem", minWidth: 0, width: "1.5rem", height: "1.5rem", opacity: cartQtyTransition? 0.2 : 1}}}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    startCartQtyTransition(() => {
                                        if (cartQty === 1 && cookies.cart.length === 1) {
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
                                                {path: "/", maxAge: 7*24*60*60*1000}
                                            )
                                        }
                                    })
                                }}
                            >
                               <RemoveIcon sx={{width: "1rem", color: "var(--secondary)"}}/>
                            </Button>
                            <p className="text-xl font-medium text-secondary" style={{opacity: cartQtyTransition? 0.2 : 1}}>{cartQty}</p>
                            </>
                        }
                        <Button 
                            disabled={cartQty === qtyLimit || cartQtyTransition || cartAddTransition}
                            sx={{"&.MuiButtonBase-root": {backgroundColor: "var(--primary)", borderRadius: "50%", padding: "0.25rem", minWidth: 0, width: "1.5rem", height: "1.5rem", visibility: cartQty === qtyLimit ? 'hidden' : "visible", opacity: cartQtyTransition? 0.2 : 1}}}
                            onClick={(e) => {
                                e.stopPropagation();
                                const transitionFunc = cartQty === 0 ? startCartAddTransition : startCartQtyTransition
                                transitionFunc(() => {
                                    setCookie(
                                        "cart", 
                                        cookies.cart ? 
                                            cartQty !== 0 ? cookies.cart.map(i => {
                                                if (i.sku === product.sku) {i.qty++}
                                                return i
                                            }) : 
                                            [...cookies.cart, {sku: product.sku, qty: 1}] : 
                                            [{sku: product.sku, qty: 1}]
                                        , 
                                        {path: "/", maxAge: 7*24*60*60*1000}
                                    )
                                })
                            }}
                        >
                            {(cartQty != qtyLimit && !cartAddTransition) && <AddIcon sx={{width: "1rem", color: "var(--secondary)"}}/>}
                            {(cartAddTransition) && <div className="size-full"><CircularProgress size={16} sx={{color: "var(--secondary)"}}/></div>}
                        </Button>
                        {cartQtyTransition && <div className="size-full absolute top-0 flex justify-center items-center"><LinearProgress indeterminate sx={{backgroundColor: "var(--secondary)", height: '4px', width: "100%"}}/> </div>}
                        </div>
                    </div>
                </div>
            </div>
            </>  :
            <CircularProgress sx={{color: "var(--tertiary)"}}/>
            }
        </Card>
    )
}