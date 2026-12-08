import { TextField, CircularProgress, Tooltip } from "@mui/material"
import { useNavigate, useOutletContext } from "react-router";
import { useState } from "react";
import HelpOutlineIcon from '@mui/icons-material/HelpOutlineOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Field, FormSection } from "./shipping";

function Hint({ title }) {
    return (
        <Tooltip title={title}>
            <HelpOutlineIcon sx={{ fontSize: 16, color: "var(--secondary)", cursor: "pointer" }}/>
        </Tooltip>
    )
}

export default function CartPayment({}) {

    const navigate = useNavigate()
    const [goingToSuccess, setGoingToSuccess] = useState(false)

    const {payment, changePaymentData, orderProcessed, setOrderProcessed, setOrderEdited} = useOutletContext()

    return (
        <div className="w-full max-w-[820px] mx-auto flex flex-col gap-5">
            <div>
                <h1 className="text-3xl md:text-4xl font-bold">Payment Information</h1>
                <p className="text-secondary mt-1">Enter your payment information below</p>
            </div>
            <FormSection title={<span className="flex items-center gap-2">Card details <LockOutlinedIcon sx={{fontSize: 18, color: "var(--tertiary)"}}/></span>}>
                <Field label="Card Number">
                    <TextField inputMode="numeric" value={payment.cardNumber} onChange={(e) => {changePaymentData("cardNumber", e.target.value)}}/>
                </Field>
                <div className="grid gap-4 grid-cols-2">
                    <Field label="Expiration Date" hint={<Hint title="The expiration month and year - MM/YY"/>}>
                        <TextField placeholder="MM/YY" value={payment.expDate} onChange={(e) => {changePaymentData("expDate", e.target.value)}}/>
                    </Field>
                    <Field label="Security Code" hint={<Hint title="The three digits at the back of the credit card"/>}>
                        <TextField inputMode="numeric" value={payment.secCode} onChange={(e) => {changePaymentData("secCode", e.target.value)}}/>
                    </Field>
                </div>
                <Field label="Cardholder Name">
                    <TextField value={payment.cardholderName} onChange={(e) => {changePaymentData("cardholderName", e.target.value)}}/>
                </Field>
            </FormSection>
            <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 pt-2">
                <button className="btn btn-outline btn-lg" onClick={() => navigate("/cart/shipping")}>
                    ← Back to shipping
                </button>
                <button
                    className="btn btn-primary btn-lg min-w-[200px]"
                    disabled={goingToSuccess}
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
                        <CircularProgress size={20} sx={{color: "white"}}/> :
                        "Finalize Order"
                    }
                </button>
            </div>
        </div>
    )
}
