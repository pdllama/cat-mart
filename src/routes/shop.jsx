import { useEffect, useState, useTransition } from "react"
import { useNavigate, useParams, useLocation } from "react-router"
import { cat_labels, categories, category_sub_categories, get_category_key, get_product_list, get_subcategory_key, sub_cat_labels, sub_categories } from "../app/utils";
import { Breadcrumbs, CircularProgress } from "@mui/material";
import ProductCard from "../components/product/productcard";

function Shop({}) {
    const params = useParams()
    const location = useLocation();
    const navigate = useNavigate()
    const [errorParams, setErrorParams] = useState(false)
    const [totalList, setTotalList] = useState(null)
    const [pendingList, setPendingList] = useState(false)
    const {category, subcategory} = params;

    const categoryKey = category && get_category_key(category);
    const subCategoryKey = subcategory && get_subcategory_key(subcategory);

    useEffect(() => {
        setPendingList(true)
        if (category && !Object.values(categories).includes(category)) {
            setErrorParams(true);
        } else if (subcategory && !category_sub_categories[categoryKey].includes(subCategoryKey)) {
            setErrorParams(true);
        } else {
            get_product_list(category, subcategory).then(list => {setTotalList(list);setPendingList(false)});
        }
    }, [location.pathname])

    return (
        errorParams ? 
        <div className="w-full flex flex-col items-center py-20">
            <p className="font-bold text-3xl text-tertiary">There was an error with the category filters</p>
            <p className="font-medium text-xl text-tertiary">Try going back in the browser</p>
        </div> :
        <div className="w-full flex flex-col p-5">
            <div className="flex justify-center items-center p-10">
                <h1 className="text-5xl text-tertiary font-bold">{(!category && !subcategory) ? "All Products" : !subcategory ? cat_labels[categoryKey] : sub_cat_labels[subCategoryKey]}</h1>
            </div>
            {!(category && subcategory) &&
            <div className="flex flex-wrap gap-1 justify-center text-white gap-y-2">
                {(!category ? Object.keys(categories) : category_sub_categories[categoryKey]).map((key) => {
                    const label = !category ? cat_labels[key] : sub_cat_labels[key]
                    return <button 
                        key={`${!category ? 'cat' : 'sub-cat'}-${key}-filter-button`}
                        className="hover:cursor-pointer hover:!bg-gray-600 py-1 px-2 bg-secondary rounded-xs"
                        onClick={
                            () => {navigate(`/shop/${!category ? categories[key] : category}${category ? `/${sub_categories[key]}` : ""}`)}
                        }
                    >
                        {label}
                    </button>
                })}
            </div>
            }
            <Breadcrumbs aria-label="breadcrumb">
                {(!category && !subcategory) ? 
                    <p className="text-lg text-tertiary">Shop</p> :
                    <a className="text-lg text-secondary hover:underline hover:cursor-pointer" href="/shop">Shop</a> 
                } 
                {category && (!subcategory ? 
                    <p className="text-lg text-tertiary">{cat_labels[categoryKey]}</p> : 
                    <a className="text-lg text-secondary hover:underline hover:cursor-pointer" href={`/shop/${categories[categoryKey]}`}>{cat_labels[categoryKey]}</a>
                )}
                {subcategory && <p className="text-lg text-tertiary">{sub_cat_labels[subCategoryKey]}</p> }
            </Breadcrumbs>
            <div className="flex flex-row size-full gap-1 mt-2">
                <div className="h-full w-1/5 flex flex-col">
                    <p className="text-2xl text-black">Filters</p>
                </div>
                <div className="size-full flex flex-col px-2 gap-2">
                    {totalList && !pendingList && <div className="flex"><p className="text-sm text-secondary italic">{totalList.length} results</p></div>}
                    <div className={`size-full flex flex-wrap gap-2 ${pendingList ? "justify-center" : ""}`}>
                    { !totalList || pendingList ?
                        <CircularProgress size={64} sx={{color: "var(--tertiary)"}}/> :
                    totalList.map((product) => {
                        return <ProductCard sku={product.sku} productData={product}/>
                    })}
                    </div>
                </div>
            </div>
        </div>
    )
}



export default {
    path: "/shop",
    element: <Shop/>,
    children: [
        {
            path: ":category",
            element: <Shop/>,
            children: [
                {
                    path: ":subcategory",
                    element: <Shop/>
                }
            ]
        }
    ]
}