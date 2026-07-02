
export const categories = {
    "ACC": "accessories",
    "FEE": "feeders",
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
    "TRE": "treats",
    "DEN": "dentalcare",
    "GRO": "grooming",
    "MED": "medicine",
    "SHO": "showerproducts",
    "LIT": "litter",
    "ACC": "litteraccessories",
    "BOX": "litterboxes"
}


export function get_product_image_link(sku) {
    const category = sku.slice(0, 3);
    const subcategory = sku.slice(4, 7);

    return `product/${categories[category]}/${sub_categories[subcategory]}/${sku}.png`
}