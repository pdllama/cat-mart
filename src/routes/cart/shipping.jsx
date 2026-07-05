import { TextField, Button } from "@mui/material";
import { useNavigate, useOutletContext } from "react-router";

export default function CartShipping({}) {

    const navigate = useNavigate()

    const {changeShippingData, shipping} = useOutletContext();

    return (
        <>
        <div className="text-3xl font-bold w-full mt-10 mb-5"><h1>Shipping Information</h1></div>
        <div className="text-lg font-bold w-full mb-2"><p>Enter your shipping information below</p></div>
        <div className={`size-full flex flex-col gap-10 text-secondary text-md`}>
            <div className="flex flex-col w-full gap-2">
                <div className="flex md:flex-row flex-col gap-1 w-full">
                    <div className="flex flex-col w-full">
                        <p>First Name</p>
                        <TextField value={shipping.fn} onChange={(e) => {changeShippingData("fn", e.target.value)}}/>
                    </div>
                    <div className="flex flex-col w-full">
                        <p>Last Name</p>
                        <TextField value={shipping.ln} onChange={(e) => {changeShippingData("ln", e.target.value)}}/>
                    </div>
                    
                </div>
                <div className="flex md:flex-row flex-col gap-1 w-full">
                    <div className="flex flex-col w-full">
                        <p>Phone Number</p>
                        <TextField value={shipping.number} onChange={(e) => {changeShippingData("number", e.target.value)}}/>
                    </div>
                    <div className="flex flex-col w-full">
                        <p>E-mail</p>
                        <TextField value={shipping.email} onChange={(e) => {changeShippingData("email", e.target.value)}}/>
                    </div>
                </div>
            </div>
            <div className="flex flex-col w-full gap-2">
                <div className="flex flex-row gap-1 w-full">
                    <div className="flex flex-col">
                        <p>Street #</p>
                        <TextField value={shipping.streetNum} onChange={(e) => {changeShippingData("streetNum", e.target.value)}}/>
                    </div>
                    <div className="flex flex-col w-full">
                        <p>Street Name</p>
                        <TextField value={shipping.streetName} onChange={(e) => {changeShippingData("streetName", e.target.value)}}/>
                    </div>
                </div>
                <div className="flex flex-col xs:flex-row gap-1 w-full">
                    <div className="flex xs:flex-row flex-col xs:w-2/3 w-full gap-1">
                        <div className="flex flex-col w-full xs:w-1/2">
                            <p>City</p>
                            <TextField value={shipping.city} onChange={(e) => {changeShippingData("city", e.target.value)}}/>
                        </div>
                        <div className="flex flex-col w-full xs:w-1/2">
                            <p>State/Province</p>
                            <TextField value={shipping.state} onChange={(e) => {changeShippingData("state", e.target.value)}}/>
                        </div>
                    </div>
                    <div className="flex flex-col w-full xs:w-1/3">
                        <p>Country</p>
                        <TextField value={shipping.country} onChange={(e) => {changeShippingData("country", e.target.value)}}/>
                    </div>
                </div>
            </div>
            <div className="flex justify-center w-full relative">
                <Button 
                    variant="text" 
                    sx={{'&.MuiButtonBase-root': {fontSize: "16px", border: "1px solid var(--tertiary)", py: "1rem", px:"2rem", maxWidth: '200px', fontFamily: "var(--main-font)", color: "black", position: "absolute", left: 0}}}
                    onClick={() => {
                        navigate("/cart");
                    }}
                >
                    Go Back
                </Button>
            <Button 
                variant="text" 
                sx={{'&.MuiButtonBase-root': {fontSize: "16px", backgroundColor: "var(--tertiary)", py: "1rem", px:"2rem", maxWidth: '200px', fontFamily: "var(--main-font)", color: "black"}}}
                onClick={() => {
                    navigate("/cart/payment");
                }}
            >
                Submit
            </Button>
            </div>
        </div>
        </>
    )
}