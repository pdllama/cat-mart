import { Link } from 'react-router';

function UnknownPage({}) {
    return (
        <div className="page-container flex flex-col items-center justify-center text-center gap-3 py-24">
            <p className="text-7xl font-bold text-tertiary">404</p>
            <h1 className="text-2xl font-bold">Uh oh! This page wasn't found</h1>
            <p className="text-secondary">Double-check the URL, or head back to the shop.</p>
            <div className="flex gap-3 mt-4">
                <Link to="/" className="btn btn-outline">Home</Link>
                <Link to="/shop" className="btn btn-primary">Shop all products</Link>
            </div>
        </div>
    )
}

export default {
    path: "*",
    element: <UnknownPage/>
}
