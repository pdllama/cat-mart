import { Button, LinearProgress } from "@mui/material"
import { useCookies } from "react-cookie"
import ProductCartItem from "../components/product/productcartitem";
import CartMain from "./cart/main";
import { Outlet, useLocation } from "react-router";
import CartShipping from "./cart/shipping";
import { useEffect, useState, useRef } from "react";
import CartPayment from "./cart/payment";
import CartSuccess from "./cart/success";

const progmap = {
    "/cart": 0,
    "/cart/shipping": 33,
    "/cart/payment": 66,
    "/cart/success": 100
}

function Cart({}) {

    
    const [prog, setProg] = useState(0)
    const location = useLocation();
    const [formData, setFormData] = useState({
        shipping: {fn: "", ln: "", number: "", email: "", streetNum: "", streetName: "", city: "", state: "", country: ""},
        payment: {cardNumber: "", expDate: "", secCode: "", cardholderName: ""}
    })
    const [orderProcessed, setOrderProcessed] = useState(false)
    const [orderEdited, setOrderEdited] = useState(false)

    const changeShippingData = (key, value) => {
        setFormData({...formData, shipping: {...formData.shipping, [key]: value}})
    }
    const changePaymentData = (key, value) => {
        setFormData({...formData, payment: {...formData.payment, [key]: value}})
    }

    useEffect(() => {
        setProg(progmap[location.pathname])
    }, [location.pathname])


    return (
        <div className="w-full flex flex-col items-center p-5">
            <div className="w-full max-w-[1000px] h-full flex flex-col gap-2 items-center relative">
                <div className="relative w-[90%]">
                    <LinearProgress variant="determinate" value={prog} sx={{width: "100%", borderRadius: "8px", backgroundColor: "var(--primary)", '& .MuiLinearProgress-bar': {backgroundColor: "var(--tertiary)"}}}/>
                    <div className="absolute w-full flex gap-2 top-0 text-nowrap">
                        <div className="absolute top-[-9.5px] left-[-12.5px] flex flex-col items-center">
                            <div className=" size-[25px] rounded-[50%] bg-tertiary"/>
                            <div className="w-[25px] flex justify-center"><p className="text-xs text-center">1. Fill Cart</p></div>
                        </div>
                        <div className="absolute top-[-9.5px] flex flex-col items-center" style={{left: "calc(33% - 12.5px)"}}>
                            <div className={`size-[25px] rounded-[50%] ${prog >= 33 ? "bg-tertiary" : "bg-primary"} transition-[background-color]`}/>
                            <div className="w-[25px] flex justify-center"><p className="text-xs text-center">2. Shipping Info</p></div>
                        </div>
                        <div className="absolute top-[-9.5px] flex flex-col items-center"  style={{left: "calc(66% - 12.5px)"}}>
                            <div className={`size-[25px] rounded-[50%] ${prog >= 66 ? "bg-tertiary" : "bg-primary"} transition-[background-color]`}/>
                            <div className="w-[25px] flex justify-center"><p className="text-xs text-center">3. Payment Info</p></div>
                        </div>
                        <div className="absolute top-[-9.5px] flex flex-col items-center" style={{left: "calc(100% - 12.5px)"}}>
                            <div className={`size-[25px] rounded-[50%] ${prog === 100 ? "bg-tertiary" : "bg-primary"}  transition-[background-color]`}/>
                            <div className="w-[25px] flex justify-center"><p className="text-xs text-center">4. Success</p></div>
                        </div> 
                    </div>
                </div>
                <Outlet context={{changeShippingData, changePaymentData, shipping: formData.shipping, payment: formData.payment, orderProcessed, setOrderProcessed, orderEdited, setOrderEdited}}/>
            </div>

        </div>
    )
}


export default {
    path: "/cart",
    element: <Cart/>,
    children: [
        {index: true, element: <CartMain/>},
        {path: "shipping", element: <CartShipping/>},
        {path: "payment", element: <CartPayment/>},
        {path: "success", element: <CartSuccess/>}
    ]
}