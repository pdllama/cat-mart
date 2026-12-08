

// Not all subcategories can be further filtered by producttype. these are just the ones that can
export const productTypeBySubCats = {
    "collarsandharnesses": ["collar", "harness"],
    "toys": ["catnip", "scratcher", "laser", "other"],
    "scratchers": ["column", "board", "bed"],
    "dentalcare": ["toothpaste", "gel", "additive", "bites", "other"],
    "grooming": ["general Brush", "specialized Brush", "nail Trimmer", "other"],
    "medicine": ["flea & Tick", "mental Health", "antibiotics & Treatment", "hairball", "vitamins"],
    "showerproducts": ["shampoo", "conditioner", "moisturizer"],
    "litteraccessories": ["scoop", "mat", "cleaning Solution", "deodorizer", "other"]
}

// Not all subcategories can be further filtered by features. these are just the ones that can
export const featuresBySubCats = {
    "dispensers": ["wi-fi Enabled", "automatic", "puzzle/Toy"],
    "fountains": ["smart"],
    "litter": ["scented", "clumping"],
    "litterboxes": ["self-cleaning"]
}

export const foodType = {
    "dryfood": ["chicken", "turkey", "salmon"],
    "wetfood": ["chicken", "turkey", "seafood", "lamb", "beef", "pork"]
}

export const litterType = ["clay", "corn", "crystal", "wood", "grass"]

export const getFilterStateInit = (subcat) => {
    if (!subcat) {return {brand: [], priceRange: []}}
    const hasProductTypes = productTypeBySubCats[subcat] !== undefined
    const hasFeatures = featuresBySubCats[subcat] !== undefined
    const isFood = subcat === "dryfood" || subcat === "wetfood"
    const isLitter = subcat === "litter"

    const pType = hasProductTypes ? {productType: []} : {}
    const features = hasFeatures ? {features: []} : {}
    const foodType = isFood ? {foodType: []} : {}
    const litterType = isLitter ? {litterType: []} : {}

    return {brand: [], priceRange: [], ...pType, ...features, ...foodType, ...litterType}
}

export const filterList = (totalList, activeFilters) => {
    return totalList.filter(item => {
        const actualItemPrice = item.onsale ? item.newprice : item.price
        const passesBrandFilter = activeFilters.brand.length === 0 || activeFilters.brand.includes(item.brand)
        const passesPriceFilter = activeFilters.priceRange.length === 0 || activeFilters.priceRange.filter(pRange => pRange.min < actualItemPrice && pRange.max > actualItemPrice).length !== 0
        const passesPTypeFilter = activeFilters.productType === undefined || activeFilters.productType.length === 0 || activeFilters.productType.includes(item.productType)
        // features are an exclusive filter aka a product has to have all active filters at once to pass the filter
        const passesFeaturesFilter = activeFilters.features === undefined || activeFilters.features.length === 0 || !(activeFilters.features.map(f => item.features.includes(f)).includes(false))
        const passesFoodTypeFilter = activeFilters.foodType === undefined || activeFilters.foodType.length === 0 || activeFilters.foodType.includes(item.foodType)
        const passesLitterTypeFilter = activeFilters.litterType === undefined || activeFilters.litterType.length === 0 || activeFilters.litterType.includes(item.litterType)

        return passesBrandFilter && passesPriceFilter && passesPTypeFilter && passesFeaturesFilter && passesFoodTypeFilter && passesLitterTypeFilter
    })
}

export const initBrandFilters = (totalList) => {
    return [...new Set(totalList.map(item => item.brand))].sort((a, b) => a.localeCompare(b));
}

export const initPriceRangeFilters = (totalList) => {
    let minPrice = undefined;
    let maxPrice = undefined;
    totalList.forEach(item => {
        const realPrice = item.onsale ? item.newprice : item.price
        if (!minPrice || minPrice > realPrice) {
            minPrice = realPrice
        } 
        if (!maxPrice || maxPrice < realPrice) {
            maxPrice = realPrice
        }
    })
    minPrice--; maxPrice++;
    const minStepCount = (maxPrice-minPrice)/5
    const stepCount = Math.round((minStepCount <= 5 ? 6 : minStepCount)/10) * 10; // rounds number to nearest 10
    let start = 0
    let end = stepCount 
    const priceRanges = []
    
    while (end < maxPrice) {
        priceRanges.push({min: start, max: end})
        start += stepCount;
        end += stepCount;
    }
    return priceRanges;
}

export const getProductTypeFilters = (subcat) => {
    return productTypeBySubCats[subcat];
}
export const getFeatureFilters = (subcat) => {
    return featuresBySubCats[subcat];
}
export const getFoodTypeFilters = (subcat) => {
    return foodType[subcat]
}