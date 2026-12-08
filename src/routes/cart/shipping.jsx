import { TextField } from "@mui/material";
import { useNavigate, useOutletContext } from "react-router";

export function Field({ label, children, className = "", hint }) {
    return (
        <label className={`flex flex-col gap-1.5 w-full ${className}`}>
            <span className="text-sm font-semibold text-secondary flex items-center gap-2">{label}{hint}</span>
            {children}
        </label>
    )
}

export function FormSection({ title, children }) {
    return (
        <section className="card-surface p-5 md:p-6 flex flex-col gap-4">
            <h2 className="text-lg font-bold">{title}</h2>
            {children}
        </section>
    )
}

export default function CartShipping({}) {

    const navigate = useNavigate()

    const {changeShippingData, shipping} = useOutletContext();

    return (
        <div className="w-full max-w-[820px] mx-auto flex flex-col gap-5">
            <div>
                <h1 className="text-3xl md:text-4xl font-bold">Shipping Information</h1>
                <p className="text-secondary mt-1">Enter your shipping information below</p>
            </div>
            <FormSection title="Contact">
                <div className="grid gap-4 md:grid-cols-2">
                    <Field label="First Name">
                        <TextField value={shipping.fn} onChange={(e) => {changeShippingData("fn", e.target.value)}}/>
                    </Field>
                    <Field label="Last Name">
                        <TextField value={shipping.ln} onChange={(e) => {changeShippingData("ln", e.target.value)}}/>
                    </Field>
                    <Field label="Phone Number">
                        <TextField type="tel" value={shipping.number} onChange={(e) => {changeShippingData("number", e.target.value)}}/>
                    </Field>
                    <Field label="E-mail">
                        <TextField type="email" value={shipping.email} onChange={(e) => {changeShippingData("email", e.target.value)}}/>
                    </Field>
                </div>
            </FormSection>
            <FormSection title="Address">
                <div className="grid gap-4 grid-cols-[110px_1fr] sm:grid-cols-[140px_1fr]">
                    <Field label="Street #">
                        <TextField value={shipping.streetNum} onChange={(e) => {changeShippingData("streetNum", e.target.value)}}/>
                    </Field>
                    <Field label="Street Name">
                        <TextField value={shipping.streetName} onChange={(e) => {changeShippingData("streetName", e.target.value)}}/>
                    </Field>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                    <Field label="City">
                        <TextField value={shipping.city} onChange={(e) => {changeShippingData("city", e.target.value)}}/>
                    </Field>
                    <Field label="State/Province">
                        <TextField value={shipping.state} onChange={(e) => {changeShippingData("state", e.target.value)}}/>
                    </Field>
                    <Field label="Country">
                        <TextField value={shipping.country} onChange={(e) => {changeShippingData("country", e.target.value)}}/>
                    </Field>
                </div>
            </FormSection>
            <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 pt-2">
                <button className="btn btn-outline btn-lg" onClick={() => navigate("/cart")}>
                    ← Back to cart
                </button>
                <button className="btn btn-primary btn-lg" onClick={() => navigate("/cart/payment")}>
                    Continue to payment
                </button>
            </div>
        </div>
    )
}
