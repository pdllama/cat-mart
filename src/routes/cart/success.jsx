import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { TextField, Button } from '@mui/material';
import { useNavigate, useOutletContext } from 'react-router';

export default function CartSuccess({}) {

    const navigate = useNavigate()

    const {orderEdited} = useOutletContext()

    return (
        <>
            <div className="text-3xl font-bold w-full mt-10 mb-5 flex gap-2 rounded-sm bg-green-300 p-2 relative">
                <CheckCircleIcon sx={{color: "green"}} fontSize="large"/>
                <h1>Your order has been {orderEdited ? "edited" : "processed"}</h1>
                <Button 
                    variant="text" 
                    sx={{'&.MuiButtonBase-root': {fontSize: "16px", border: "1px solid var(--tertiary)", py: "0.25rem", px:"2rem", maxWidth: '200px', fontFamily: "var(--main-font)", color: "black", position: "absolute", left: 0, top: "105%"}}}
                    onClick={() => {
                        navigate("/cart/payment");
                    }}
                >
                    Edit Order
                </Button>
            </div>
            
            <div className={`size-full flex flex-col items-center gap-10 p-5`}>
                <div className="text-2xl flex items-center font-bold mb-2 h-[200px] relative">
                    <p className="z-2 text-center">We would a-purr-eciate your feedback!</p>
                    <img src="/public/sitemedia/success-cat.png" className="h-[200px] absolute top-0 opacity-50" style={{left: "calc(50% - 86.5px)"}}/>
                </div>
                <div className="text-lg flex flex-col w-full">
                    <p>How did you find us?</p>
                    <TextField 
                        sx={{"&.MuiInputBase-root": {width: "100%"}}}
                    />
                </div>
                <div className="text-lg flex flex-col w-full">
                    <p>What did you like about our website?</p>
                    <TextField 
                        sx={{"&.MuiInputBase-root": {width: "100%"}}}
                    />
                </div>
                <div className="text-lg flex flex-col w-full">
                    <p>What did you dislike about our website?</p>
                    <TextField 
                        sx={{"&.MuiInputBase-root": {width: "100%"}}}
                    />
                </div>
                <div className="text-lg flex flex-col w-full">
                    <p>Is there anything else you'd like to add?</p>
                    <TextField 
                        multiline
                        rows={6}
                        sx={{"&.MuiInputBase-root": {width: "100%"}}}
                    />
                </div>
                <Button 
                    variant="text" 
                    sx={{'&.MuiButtonBase-root': {fontSize: "16px", backgroundColor: "var(--tertiary)", py: "1rem", px:"2rem", maxWidth: '200px', fontFamily: "var(--main-font)", color: "black"}}}
                    onClick={() => {

                    }}
                >
                    Submit
                </Button>
            </div>  
        </>
    )
}