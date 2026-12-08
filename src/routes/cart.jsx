import CartMain from "./cart/main";
import { Outlet, useLocation } from "react-router";
import CartShipping from "./cart/shipping";
import { useEffect, useState } from "react";
import CartPayment from "./cart/payment";
import CartSuccess from "./cart/success";
import CheckIcon from '@mui/icons-material/Check';

const progmap = {
    "/cart": 0,
    "/cart/shipping": 33,
    "/cart/payment": 66,
    "/cart/success": 100
}

const steps = [
    { label: "Cart", prog: 0 },
    { label: "Shipping", prog: 33 },
    { label: "Payment", prog: 66 },
    { label: "Done", prog: 100 },
]

function CheckoutSteps({ prog }) {
    return (
        <ol className="w-full max-w-[640px] flex items-start">
            {steps.map((step, i) => {
                const done = prog > step.prog
                const current = prog === step.prog
                return (
                    <li key={step.label} className="flex-1 flex flex-col items-center relative">
                        {i !== 0 &&
                            <span className={`absolute top-4 right-1/2 w-full h-[3px] -z-0 transition-colors ${prog >= step.prog ? "bg-tertiary" : "bg-primary-soft"}`}/>
                        }
                        <span className={`relative z-10 size-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors
                            ${done ? "bg-tertiary text-white" : current ? "bg-tertiary text-white ring-4 ring-[var(--primary)]" : "bg-white border-2 border-[var(--primary)] text-secondary"}`}>
                            {done ? <CheckIcon sx={{ fontSize: 18 }}/> : i + 1}
                        </span>
                        <span className={`mt-2 text-xs sm:text-sm ${current ? "font-bold text-tertiary" : "text-secondary"}`}>{step.label}</span>
                    </li>
                )
            })}
        </ol>
    )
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
        setProg(progmap[location.pathname.replace(/\/$/, "")] ?? 0)
    }, [location.pathname])


    return (
        <div className="w-full flex flex-col items-center">
            <div className="w-full border-b border-soft bg-primary-soft">
                <div className="page-container py-6 flex justify-center">
                    <CheckoutSteps prog={prog}/>
                </div>
            </div>
            <div className="page-container max-w-[1180px] flex flex-col gap-2 pt-8">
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
