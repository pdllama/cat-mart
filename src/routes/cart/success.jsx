import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { TextField, CircularProgress } from '@mui/material';
import { useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router';
import { Field, FormSection } from './shipping';

const questions = [
    { key: "found", label: "How did you find us?" },
    { key: "liked", label: "What did you like about our website?" },
    { key: "disliked", label: "What did you dislike about our website?" },
    { key: "other", label: "Is there anything else you'd like to add?", multiline: true },
]

export default function CartSuccess({}) {

    const navigate = useNavigate()

    const {orderEdited} = useOutletContext()

    const [answers, setAnswers] = useState({found: "", liked: "", disliked: "", other: ""})
    const [status, setStatus] = useState("idle") // idle | sending | sent
    const [error, setError] = useState("")

    const submit = (e) => {
        e.preventDefault()
        if (Object.values(answers).every(a => a.trim() === "")) {
            setError("Please answer at least one question before submitting.")
            return
        }
        setError("")
        setStatus("sending")
        // no backend yet: simulate sending the feedback
        setTimeout(() => setStatus("sent"), 600)
    }

    return (
        <div className="w-full max-w-[820px] mx-auto flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-green-200 bg-green-50 p-5">
                <CheckCircleIcon sx={{color: "#15803d", fontSize: 40}}/>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold text-green-900">Your order has been {orderEdited ? "edited" : "processed"}</h1>
                    <p className="text-green-800 text-sm mt-0.5">Thanks for shopping with CatMart!</p>
                </div>
                <button className="btn btn-outline" onClick={() => navigate("/cart/payment")}>
                    Edit Order
                </button>
            </div>

            {status === "sent" ?
                <section className="card-surface p-8 md:p-10 flex flex-col items-center text-center gap-3 animate-[fadeIn_300ms_ease-out]" role="status">
                    <div className="size-16 rounded-full bg-primary-soft flex items-center justify-center mb-1">
                        <FavoriteBorderIcon sx={{color: "var(--tertiary)", fontSize: 32}}/>
                    </div>
                    <h2 className="text-2xl font-bold">Thank you for your feedback!</h2>
                    <p className="text-secondary max-w-[460px]">
                        We read every response, and yours will help us make CatMart better for you and your cat.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 mt-3">
                        <Link to="/" className="btn btn-outline">Back to home</Link>
                        <Link to="/shop" className="btn btn-primary">Continue shopping</Link>
                    </div>
                </section> :
                <>
                <div className="relative flex items-center justify-center h-[200px]">
                    <img src="/sitemedia/success-cat.png" alt="" className="h-[200px] absolute opacity-40"/>
                    <p className="relative text-2xl md:text-3xl font-bold text-center">We would a-purr-eciate your feedback!</p>
                </div>

                <form onSubmit={submit}>
                <FormSection title="Tell us about your experience">
                    {questions.map(q => (
                        <Field key={q.key} label={q.label}>
                            <TextField
                                multiline={q.multiline}
                                rows={q.multiline ? 5 : undefined}
                                value={answers[q.key]}
                                disabled={status === "sending"}
                                onChange={(e) => { setAnswers({...answers, [q.key]: e.target.value}); setError("") }}
                            />
                        </Field>
                    ))}
                    <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 pt-1">
                        {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
                        <button type="submit" className="btn btn-primary btn-lg min-w-[140px]" disabled={status === "sending"}>
                            {status === "sending" ? <CircularProgress size={20} sx={{color: "white"}}/> : "Submit"}
                        </button>
                    </div>
                </FormSection>
                </form>
                </>
            }
        </div>
    )
}
