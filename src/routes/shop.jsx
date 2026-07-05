import { useEffect, useRef, useState, useTransition } from "react"
import { useNavigate, useParams, useLocation } from "react-router"
import { capitalize, cat_labels, categories, category_sub_categories, get_category_key, get_product_list, get_subcategory_key, sub_cat_labels, sub_categories } from "../app/utils";
import { Breadcrumbs, CircularProgress, Button } from "@mui/material";
import ProductCard from "../components/product/productcard";
import { filterList, getFilterStateInit, getProductTypeFilters, getFeatureFilters, getFoodTypeFilters, initBrandFilters, initPriceRangeFilters, litterType } from "../app/filters";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';


function Shop({}) {
    const params = useParams()
    const location = useLocation();
    const navigate = useNavigate()
    const [errorParams, setErrorParams] = useState(false)
    const [totalList, setTotalList] = useState(null)
    const [pendingList, setPendingList] = useState(false)
    const [filteredList, setFilteredList] = useState(null)
    const [filters, setFilters] = useState({brand: [], priceRange: []})
    const {category, subcategory} = params;
    const [brandShowMore, setBrandShowMore] = useState(false)
    const [filterShow, setFiltersShow] = useState(false)

    const validBrands = useRef([])
    const priceRanges = useRef([])
    const productTypes = useRef([])
    const features = useRef([])
    const foodType = useRef([])

    const categoryKey = category && get_category_key(category);
    const subCategoryKey = subcategory && get_subcategory_key(subcategory);

    useEffect(() => {
        setPendingList(true)
        if (category && !Object.values(categories).includes(category)) {
            setErrorParams(true);
        } else if (subcategory && !category_sub_categories[categoryKey].includes(subCategoryKey)) {
            setErrorParams(true);
        } else {
            get_product_list(category, subcategory).then(list => {
                validBrands.current = initBrandFilters(list)
                priceRanges.current = initPriceRangeFilters(list)
                setTotalList(list); 
                setFilteredList(list);
                const filterInit = getFilterStateInit(subcategory)
                if (filterInit.productType) {productTypes.current = getProductTypeFilters(subcategory)}
                if (filterInit.foodType) {foodType.current = getFoodTypeFilters(subcategory)}
                if (filterInit.features) {features.current = getFeatureFilters(subcategory)}
                setFilters(filterInit);
                setPendingList(false)
            });
        }
    }, [location.pathname])

    const toggleFilter = (key, value, isPrice) => {
        const newSubFilterList = isPrice ? 
            filters.priceRange.filter(pr => pr.min === value.min && pr.max === value.max).length !== 0 ?  
                filters.priceRange.filter(pr => !(pr.min === value.min && pr.max === value.max)) : [...filters.priceRange, value] :
            filters[key].includes(value) ? filters[key].filter(f => f !== value) : [...filters[key], value];
        const newFilters = {...filters, [key]: newSubFilterList}
        setFilters(newFilters);
        setFilteredList(filterList(totalList, newFilters));
    }

    return (
        errorParams ? 
        <div className="w-full flex flex-col items-center py-20">
            <p className="font-bold text-3xl text-tertiary">There was an error with the category filters</p>
            <p className="font-medium text-xl text-tertiary">Try going back in the browser</p>
        </div> :
        <div className="w-full flex flex-col p-5">
            <div className="flex justify-center items-center p-10">
                <h1 className="text-5xl text-tertiary font-bold text-nowrap">{(!category && !subcategory) ? "All Products" : !subcategory ? cat_labels[categoryKey] : sub_cat_labels[subCategoryKey]}</h1>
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
            <div className="flex flex-col md:flex-row size-full gap-1 mt-2">
                <div className="h-full w-full md:w-1/5 flex flex-col text-black">
                    <div className="flex items-center w-full p-1 md:p-0 shadow-md md:shadow-none hover:cursor-pointer md:hover:cursor-auto hover:bg-gray-200 rounded-md" onClick={() => setFiltersShow(!filterShow)}>
                        <p className="text-2xl w-full">Filters</p>
                        <ArrowDropDownIcon sx={{display: {tablet: "none"}, transform: filterShow ? "rotate(180deg)" : ""}}/>
                    </div>
                    
                    <div className={`size-full ${filterShow ? 'flex' : 'hidden'} md:flex flex-col gap-2 md:gap-0 `}>
                        <div className="py-2 my-2 grid md:flex grid-cols-3 xs:grid-cols-4 sm:grid-cols-5 flex-col flex-wrap md:flex-nowrap gap-1 w-full flex-1">
                            <p className="text-lg mb-2">Brand</p>
                            {pendingList ? <CircularProgress size={24} sx={{color: "var(--tertiary)"}}/> : 
                                validBrands.current.length > 5 ? 
                                <>
                                {validBrands.current.slice(0, brandShowMore ? validBrands.length : 5).map((b, i) => {
                                    return (
                                        <div key={`${b}-filter-${i}`} className="flex items-center gap-2">
                                            <input className="hover:cursor-pointer" type="checkbox" checked={filters.brand.includes(b)} onChange={() => toggleFilter("brand", b, false)}/>
                                            <p className="text-md">{b}</p>
                                        </div>
                                    )
                                })}
                                <Button 
                                    variant="text" 
                                    sx={{'&.MuiButtonBase-root': {fontSize: "16px", backgroundColor: "var(--tertiary)", py: "0.25rem", px:"1rem", maxWidth: '200px', fontFamily: "var(--main-font)", color: "black"}}}
                                    onClick={() => setBrandShowMore(!brandShowMore)}
                                >
                                    Show {brandShowMore ? "Less" : "More"}
                                </Button>
                                </> :
                                validBrands.current.map((b, i) => {
                                    return (
                                        <div key={`${b}-filter-${i}`} className="flex items-center gap-2">
                                            <input className="hover:cursor-pointer" type="checkbox" checked={filters.brand.includes(b)} onChange={() => toggleFilter("brand", b, false)}/>
                                            <p className="text-md">{b}</p>
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <div className="size-full flex flex-row md:flex-col flex-wrap md:flex-nowrap gap-5 md:gap-0">
                            <div className="py-2 my-2 flex flex-col gap-1 w-fit md:w-full">
                                <p className="text-lg mb-2">Price Range</p>
                                {pendingList ? <CircularProgress size={24} sx={{color: "var(--tertiary)"}}/> : 
                                    priceRanges.current.map((pr, i) => {
                                        return (
                                            <div key={`${pr}-filter-${i}`} className="flex items-center gap-2">
                                                <input className="hover:cursor-pointer" 
                                                    type="checkbox" 
                                                    checked={filters.priceRange.filter(pr2 => pr2.min === pr.min && pr2.max === pr.max).length !== 0} 
                                                    onChange={() => toggleFilter("priceRange", pr, true)}
                                                />
                                                <p className="text-md">${pr.min} - ${pr.max}</p>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                            {filters.productType &&
                            <div className="py-2 my-2 flex flex-col gap-1">
                                <p className="text-lg mb-2">Product Type</p>
                                {
                                    productTypes.current.map((pt, i) => {
                                        return (
                                            <div key={`${pt}-filter-${i}`} className="flex items-center gap-2">
                                                <input className="hover:cursor-pointer" 
                                                    type="checkbox" 
                                                    checked={filters.productType.includes(pt)} 
                                                    onChange={() => toggleFilter("productType", pt, false)}
                                                />
                                                <p className="text-md">{capitalize(pt)}</p>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                            }
                            {filters.features &&
                            <div className="py-2 my-2 flex flex-col gap-1">
                                <p className="text-lg mb-2">Features</p>
                                {
                                    features.current.map((f, i) => {
                                        return (
                                            <div key={`${f}-filter-${i}`} className="flex items-center gap-2">
                                                <input className="hover:cursor-pointer" 
                                                    type="checkbox" 
                                                    checked={filters.features.includes(f)} 
                                                    onChange={() => toggleFilter("features", f, false)}
                                                />
                                                <p className="text-md">{capitalize(f)}</p>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                            }
                            {filters.foodType &&
                            <div className="py-2 my-2 flex flex-col gap-1">
                                <p className="text-lg mb-2">Food Type</p>
                                {
                                    foodType.current.map((f, i) => {
                                        return (
                                            <div key={`${f}-filter-${i}`} className="flex items-center gap-2">
                                                <input className="hover:cursor-pointer" 
                                                    type="checkbox" 
                                                    checked={filters.foodType.includes(f)} 
                                                    onChange={() => toggleFilter("foodType", f, false)}
                                                />
                                                <p className="text-md">{capitalize(f)}</p>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                            }
                            {filters.litterType &&
                            <div className="py-2 my-2 flex flex-col gap-1">
                                <p className="text-lg mb-2">Litter Type</p>
                                {
                                    litterType.map((lt, i) => {
                                        return (
                                            <div key={`${lt}-filter-${i}`} className="flex items-center gap-2">
                                                <input className="hover:cursor-pointer" 
                                                    type="checkbox" 
                                                    checked={filters.litterType.includes(lt)} 
                                                    onChange={() => toggleFilter("litterType", lt, false)}
                                                />
                                                <p className="text-md">{capitalize(lt)}</p>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                            }
                        </div>
                    </div>
                </div>
                <div className="size-full flex flex-col px-2 gap-2 w-full">
                    {filteredList && !pendingList && <div className="flex"><p className="text-sm text-secondary italic">{filteredList.length} result{filteredList.length === 1 ? "" : "s"}</p></div>}
                    <div className={`size-full flex flex-row flex-wrap gap-2 justify-center md:justify-start ${pendingList ? "!justify-center" : ""}`}>
                    { !filteredList || pendingList ?
                        <CircularProgress size={64} sx={{color: "var(--tertiary)"}}/> :
                    filteredList.length === 0 ? 
                        <div className="w-full h-fit flex flex-col items-center">
                        <p className="text-2xl italic">No results</p>
                        <p className="text-md italic">Try changing your search filters</p>
                        </div> :
                    filteredList.map((product) => {
                        return <ProductCard key={product.sku} sku={product.sku} productData={product}/>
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