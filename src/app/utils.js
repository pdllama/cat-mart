
export const categories = {
    "ACC": "accessories",
    "FED": "feeders",
    "FOO": "food",
    "FUR": "furniture",
    "HYG": "hygieneandhealth",
    "LIT": "litter"
}

export const sub_categories = {
    "CAR": "carriers",
    "COL": "collarsandharnesses",
    "TOY": "toys",
    "BOW": "bowls",
    "DIS": "dispensers",
    "FOU": "fountains",
    "DRY": "dryfood",
    "TRT": "treats",
    "WET": "wetfood",
    "BED": "bedsandcaves",
    "SCR": "scratchers",
    "TRE": "treesandtowers",
    "DEN": "dentalcare",
    "GRO": "grooming",
    "MED": "medicine",
    "SHO": "showerproducts",
    "LIT": "litter",
    "ACC": "litteraccessories",
    "BOX": "litterboxes"
}

export const category_sub_categories = {
    "ACC": ["CAR", "COL", "TOY"],
    "FED": ["BOW", "DIS", "FOU"],
    "FOO": ["DRY", "TRT", "WET"],
    "FUR": ["BED", "SCR", "TRE"],
    "HYG": ["DEN", "GRO", "MED", "SHO"],
    "LIT": ["LIT", "ACC", "BOX"]
}

export const cat_labels = {
    "ACC": "Accessories",
    "FED": "Feeders",
    "FOO": "Food",
    "FUR": "Furniture",
    "HYG": "Hygiene & Health",
    "LIT": "Litter Products"
}
export const sub_cat_labels = {
    "CAR": "Carriers",
    "COL": "Collars & Harnesses",
    "TOY": "Toys",
    "BOW": "Bowls",
    "DIS": "Dispensers",
    "FOU": "Fountains",
    "DRY": "Dry Food",
    "TRT": "Treats",
    "WET": "Wet Food",
    "BED": "Beds & Caves",
    "SCR": "Scratchers",
    "TRE": "Trees & Towers",
    "DEN": "Dental Care",
    "GRO": "Grooming",
    "MED": "Medicine",
    "SHO": "Shower Products",
    "LIT": "Litter",
    "ACC": "Litter Accessories",
    "BOX": "Litter Boxes"
}

function get_product_category(sku) {
    return categories[sku.slice(0, 3)];
}
function get_product_subcategory(sku) {
    return sub_categories[sku.slice(4, 7)]
}

export function get_category_key(product_category) {
    return Object.keys(categories).filter(k => categories[k] === product_category)[0];
}
export function get_subcategory_key(product_subcategory) {
    return Object.keys(sub_categories).filter(k => sub_categories[k] === product_subcategory)[0];
}


export function get_product_image_link(sku) {
    return `/public/products/${get_product_category(sku)}/${get_product_subcategory(sku)}/${sku}.png`
}

export async function get_product_json(sku) {
    const category = get_product_category(sku);
    const subcategory = get_product_subcategory(sku);

    const full_json = await fetch(`/src/products/${category}/${subcategory}.json`).then(d => d.json());

    return full_json.filter(d => d.sku === sku)[0];
}

export async function get_product_list(category, subcategory) {
    let products = [];
    if (!category && !subcategory) {
        for (let cKey of Object.keys(categories)) {
            for (let scKey of category_sub_categories[cKey]) {
                const full_json = await fetch(`/src/products/${categories[cKey]}/${sub_categories[scKey]}.json`).then(d => d.json());
                products = products.concat(full_json);
            }
        }
    } else if (!subcategory) {
        const categoryKey = get_category_key(category);
        for (let scKey of category_sub_categories[categoryKey]) {
            const subcat = sub_categories[scKey];
            const full_json = await fetch(`/src/products/${category}/${subcat}.json`).then(d => d.json());
            products = products.concat(full_json);
        }
    } else {
        const full_json = await fetch(`/src/products/${category}/${subcategory}.json`).then(d => d.json());
        products = products.concat(full_json);
    }
    return products
}


export const capitalize = (s) => {
    return s[0].toUpperCase()+s.slice(1, s.length)
}