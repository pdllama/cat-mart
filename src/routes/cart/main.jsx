import ProductCartItem from "../../components/product/productcartitem"
import { Button } from "@mui/material"
import { useCookies } from "react-cookie"
import { useNavigate, useOutletContext } from "react-router"

export default function CartMain({}) {

     const [cookies, setCookies, removeCookies] = useCookies()
     const navigate = useNavigate()
    
    
    const cartLength = cookies.cart ? cookies.cart.length : 0
    const subtotal = !cookies.cart ? 0 : +cookies.cart.reduce((acc, currVal) => acc+(currVal.price*currVal.qty), 0).toFixed(2);
    const tax = +(subtotal*0.13).toFixed(2);

    const shipping = subtotal >= 100 ? 6 : 20

    const total = (subtotal+tax+shipping).toFixed(2);


    return (
        <>
        <div className="text-3xl font-bold w-full mt-10 mb-5"><h1>Shopping Cart</h1></div>
        <div className={`size-full flex flex-col md:flex-row gap-2`}>
            <div className={`w-full md:w-2/3 h-full flex flex-col items-center gap-2`}>
                {cartLength === 0 ?
                    <p className="italic text-secondary">No Items in Cart</p> : 
                    cookies.cart.map((item) => {

                        return (
                            <ProductCartItem
                                sku={item.sku}
                                qty={item.qty}
                                cookies={cookies}
                                setCookie={setCookies}
                                removeCookie={removeCookies}
                            />
                        )
                    })
                }
            </div>
            <div className={`w-full md:w-1/3 h-full flex flex-col items-center ${subtotal === 0 ? "opacity-50 pointer-events-none" : ""}`}>
                <div className="w-full p-5 flex flex-col rounded-md shadow-xl gap-2">
                    <div className="w-full flex">
                        <p className="font-bold text-xl">Subtotal:</p>
                        <p className="w-full text-end font-bold text-xl">${subtotal}</p>
                    </div>
                    <div className="w-full flex items-center">
                        <p className="font-bold text-lg">Tax:</p>
                        <p className="w-full text-end font-bold text-lg">
                            ${tax}
                        </p>
                    </div>
                    <div className="w-full flex items-center">
                        <p className="font-bold text-lg">Shipping:</p>
                        <p className="w-full text-end font-bold text-lg">
                            {subtotal >= 100 ? <><span className="line-through text-md text-secondary italic">$20</span> $6</> : "$20"}
                        </p>
                    </div>
                    
                    <div className="w-full flex items-center py-2 mt-8 border-t border-gray-300">
                        <p className="font-bold text-xl">Total:</p>
                        <p className="w-full text-end font-bold text-xl text-tertiary">
                            ${total}
                        </p>
                    </div>
                    <Button 
                        variant="text" 
                        sx={{'&.MuiButtonBase-root': {fontSize: "16px", backgroundColor: "var(--tertiary)", height: '100%', fontFamily: "var(--main-font)", color: "black"}}}
                        onClick={() => {
                            navigate("shipping");
                        }}
                    >
                        Checkout
                    </Button>
                </div>
            </div>
        </div>
        </>
    )
}