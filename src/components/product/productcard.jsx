import { Card, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { get_product_image_link, get_product_json } from "../../app/utils";

export default function ProductCard({sku, productData=null, width="200px", height="350px"}) {
    
    const [productState, setProductState] = useState(productData)
    const [hovered, setHovered] = useState(false)

    useEffect(() => {
        if (!productData) {
            get_product_json(sku).then(p => setProductState(p));
        }
    }, [])

    // useEffect(() => {
    //     if (productData) {
    //         setProduct(productData)
    //     }
    // }, [productData])

    const product = productData ? productData : productState;

    return (
        <Card
            sx={{width, height}}
            className="flex flex-col justify-center items-center shrink-0 hover:cursor-pointer"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => {console.log("clicked")}}
        >
            {
            product ? 
            
            <>
            <div className="flex w-full h-6/10 justify-center items-center relative overflow-hidden">
                <img src={get_product_image_link(product.sku)} className={`h-[210px] transition-[scale] ${hovered ? 'scale-[120%]' : ''}`}/>
                {product.onsale && <div className="flex justify-center items-center absolute left-0 bottom-2 w-[100px] h-[30px] bg-secondary text-white">
                    <p>
                        Save {product.off}%
                    </p>
                </div>}
            </div>
            <div className={`w-full h-4/10 flex flex-col p-2 relative ${hovered ? 'bg-gray-200' : ''}`}>
                <p className="text-tertiary text-sm font-medium">{product.brand}</p>
                <p className="text-md font-bold">{product.name}</p>
                {(product.mass || product.volume) && 
                    <p className="absolute top-2 right-2 text-sm text-secondary">
                        {product.mass ? 
                            product.mass > 1000 ? `${product.mass/1000}kg` : `${product.mass}g` : 
                            product.volume > 1 ? `${product.volume}L` : `${product.volume*1000}mL`
                        }
                    </p>
                }
                <div className="flex w-full h-full">
                    <div className="flex flex-col h-full justify-end">
                        {product.onsale && <p className="text-secondary line-through text-sm">${product.price}</p> }
                        <p className="text-tertiary text-3xl font-bold text-end">${product.onsale ? product.newprice : product.price}</p>
                        
                    </div>
                </div>
            </div>
            </>  :
            <CircularProgress sx={{color: "var(--tertiary)"}}/>
            }
        </Card>
    )
}