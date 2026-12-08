import ProductCartItem from "../../components/product/productcartitem"
import { LinearProgress } from "@mui/material"
import { useCookies } from "react-cookie"
import { useNavigate, Link } from "react-router"
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

const shippingThreshold = 100

export default function CartMain({}) {

    const [cookies, setCookies, removeCookies] = useCookies()
    const navigate = useNavigate()

    const cartLength = cookies.cart ? cookies.cart.length : 0
    const itemCount = !cookies.cart ? 0 : cookies.cart.reduce((acc, i) => acc + i.qty, 0)
    const subtotal = !cookies.cart ? 0 : +cookies.cart.reduce((acc, currVal) => acc+(currVal.price*currVal.qty), 0).toFixed(2);
    const tax = +(subtotal*0.13).toFixed(2);

    const shipping = subtotal >= shippingThreshold ? 6 : 20

    const total = (subtotal+tax+shipping).toFixed(2);
    const remaining = Math.max(0, shippingThreshold - subtotal).toFixed(2)

    if (cartLength === 0) {
        return (
            <div className="flex flex-col items-center text-center gap-3 py-16">
                <div className="size-20 rounded-full bg-primary-soft flex items-center justify-center mb-2">
                    <ShoppingCartOutlinedIcon sx={{ fontSize: 40, color: "var(--tertiary)" }}/>
                </div>
                <h1 className="text-3xl font-bold">Your cart is empty</h1>
                <p className="text-secondary">Looks like you haven't added anything yet.</p>
                <Link to="/shop" className="btn btn-primary btn-lg mt-4">Start shopping</Link>
            </div>
        )
    }

    return (
        <>
        <div className="flex items-baseline gap-3 mb-4">
            <h1 className="text-3xl md:text-4xl font-bold">Shopping Cart</h1>
            <span className="text-secondary">{itemCount} item{itemCount === 1 ? "" : "s"}</span>
        </div>
        <div className="w-full flex flex-col lg:flex-row gap-8 items-start">
            <div className="w-full lg:flex-1 flex flex-col">
                <div className="rounded-2xl bg-primary-soft px-5 py-4 flex flex-col gap-2 mb-2">
                    <p className="text-sm flex items-center gap-2">
                        <LocalShippingOutlinedIcon fontSize="small" sx={{color: "var(--tertiary)"}}/>
                        {subtotal >= shippingThreshold ?
                            <span><b>Nice!</b> You've unlocked discounted shipping.</span> :
                            <span>Spend <b>${remaining}</b> more to save 70% on shipping.</span>
                        }
                    </p>
                    <LinearProgress
                        variant="determinate"
                        value={Math.min(100, subtotal / shippingThreshold * 100)}
                        sx={{height: 6, borderRadius: 3, backgroundColor: "white", '& .MuiLinearProgress-bar': {backgroundColor: "var(--tertiary)", borderRadius: 3}}}
                    />
                </div>
                <div className="flex flex-col divide-y divide-[var(--border)] border-b border-soft">
                    {cookies.cart.map((item) => (
                        <ProductCartItem
                            key={item.sku}
                            sku={item.sku}
                            qty={item.qty}
                            cookies={cookies}
                            setCookie={setCookies}
                            removeCookie={removeCookies}
                        />
                    ))}
                </div>
                <Link to="/shop" className="self-start mt-4 text-sm font-semibold text-tertiary hover:underline">← Continue shopping</Link>
            </div>
            <aside className="w-full lg:w-[380px] lg:sticky lg:top-[180px]">
                <div className="card-surface p-6 flex flex-col gap-3 shadow-sm">
                    <h2 className="text-xl font-bold mb-1">Order Summary</h2>
                    <div className="flex justify-between text-secondary">
                        <span>Subtotal</span>
                        <span className="text-black font-semibold">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-secondary">
                        <span>Tax (13%)</span>
                        <span className="text-black font-semibold">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-secondary">
                        <span>Shipping</span>
                        <span className="text-black font-semibold">
                            {subtotal >= shippingThreshold ? <><span className="line-through text-secondary font-normal mr-1">$20</span>$6</> : "$20"}
                        </span>
                    </div>
                    <div className="flex justify-between items-baseline pt-4 mt-2 border-t border-soft">
                        <span className="text-lg font-bold">Total</span>
                        <span className="text-2xl font-bold text-tertiary">${total}</span>
                    </div>
                    <button
                        className="btn btn-primary btn-lg w-full mt-2"
                        onClick={() => navigate("shipping")}
                    >
                        Checkout
                    </button>
                    <p className="text-xs text-secondary flex items-center justify-center gap-1">
                        <LockOutlinedIcon sx={{fontSize: 14}}/> Secure checkout
                    </p>
                </div>
            </aside>
        </div>
        </>
    )
}
