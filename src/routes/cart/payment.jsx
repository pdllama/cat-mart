import { TextField, Button, CircularProgress, Tooltip } from "@mui/material"
import { useNavigate, useOutletContext } from "react-router";
import { useState } from "react";

export default function CartPayment({}) {

    const navigate = useNavigate()
    const [goingToSuccess, setGoingToSuccess] = useState(false) 

    const {payment, changePaymentData, orderProcessed, setOrderProcessed, setOrderEdited} = useOutletContext()

    return (
        <>
        <div className="text-3xl font-bold w-full mt-10 mb-5"><h1>Payment Information</h1></div>
        <div className="text-lg font-bold w-full mb-2"><p>Enter your payment information below</p></div>
        <div className={`size-full flex flex-col gap-10 text-secondary text-md`}>
            <div className="flex flex-col w-full gap-2">
                <div className="flex md:flex-row flex-col w-full gap-2">
                    <div className="flex flex-col w-full">
                        <p>Card Number</p>
                        <TextField value={payment.cardNumber} onChange={(e) => {changePaymentData("cardNumber", e.target.value)}}/>
                    </div>
                    <div className="flex xs:flex-row flex-col gap-1 w-full">
                        <div className="flex flex-col w-full">
                            <div className="flex items-center gap-2">
                                <p>Expiration Date</p>
                                <Tooltip title="The expiration month and year - MM/YY">
                                <div className="w-[15px] h-[15px] rounded-[50%] bg-black flex justify-center items-center text-white text-sm hover:cursor-pointer"><p>?</p></div>
                                </Tooltip>
                            </div>
                            <TextField value={payment.expDate} onChange={(e) => {changePaymentData("expDate", e.target.value)}}/>
                        </div>
                        <div className="flex flex-col w-full">
                            <div className="flex items-center gap-2">
                                <p>Security Code</p>
                                <Tooltip title="The three digits at the back of the credit card">
                                <div className="w-[15px] h-[15px] rounded-[50%] bg-black flex justify-center items-center text-white text-sm hover:cursor-pointer"><p>?</p></div>
                                </Tooltip>
                            </div>
                            <TextField value={payment.secCode} onChange={(e) => {changePaymentData("secCode", e.target.value)}}/>
                        </div>
                        
                    </div>
                </div>
                <div className="flex flex-col w-full xs:w-1/2">
                    <p>Cardholder Name</p>
                    <TextField value={payment.cardholderName} onChange={(e) => {changePaymentData("cardholderName", e.target.value)}}/>
                </div>
            </div>
            <div className="flex justify-center w-full relative">
                <Button 
                    variant="text" 
                    sx={{'&.MuiButtonBase-root': {fontSize: "16px", border: "1px solid var(--tertiary)", py: "1rem", px:"2rem", maxWidth: '200px', fontFamily: "var(--main-font)", color: "black", position: "absolute", left: 0}}}
                    onClick={() => {
                        navigate("/cart/shipping");
                    }}
                >
                    Go Back
                </Button>
            <Button 
                variant="text" 
                disabled={goingToSuccess}
                sx={{'&.MuiButtonBase-root': {fontSize: "16px", backgroundColor: "var(--tertiary)", py: "1rem", px:"2rem", maxWidth: '200px', fontFamily: "var(--main-font)", color: "black"}}}
                onClick={() => {
                    setGoingToSuccess(true)
                    setTimeout(() => {
                        navigate("/cart/success");
                        setGoingToSuccess(false)
                        if (orderProcessed) {
                            setOrderEdited(true);
                        } else {
                            setOrderProcessed(true)
                        }
                    }, 500)
                }}
            >
                {goingToSuccess ? 
                    <CircularProgress size={32} sx={{color: "var(--secondary)"}}/> : 
                    "Finalize Order"
                }
            </Button>
            </div>
        </div>
        </>
    )
}