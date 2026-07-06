import {Box, Typography, Card} from '@mui/material'
import ProductCard from '../components/product/productcard'
import "react-responsive-carousel/lib/styles/carousel.min.css"
import { Carousel } from 'react-responsive-carousel'
import ProductCarousel from '../components/product/productcarousel'

const deals = ["ACC-CAR-007", "ACC-TOY-008", "FED-BOW-004", "FED-DIS-009", "FOO-TRT-003", "FOO-WET-004", "FUR-BED-005", "FUR-TRE-006", "HYG-DEN-002", "HYG-GRO-015", "LIT-LIT-015", "LIT-BOX-012"]

function HomePage({}) {

    return (
        <Box className="flex flex-col w-full items-center">
            <Box className="flex w-full min-h-[300px] max-h-[350px] bg-primary justify-center items-center overflow-hidden relative">
                <Box className="flex size-full max-w-[800px]">
                    <Box className="flex md:w-3/5 w-full h-full justify-center md:justify-end items-center px-3 pr-8">
                        <Box className="flex flex-col items-center gap-5 z-5">
                            <h1 className="text-5xl font-bold text-center">Purrfect Deals</h1>
                            <p className="text-xl text-secondary text-center font-medium" >Save 70% on shipping for orders above 100$</p>
                            <p className="text-xl text-secondary text-center font-medium" >Limited time offer</p>
                        </Box>
                    </Box>
                    <Box className="flex md:w-2/5 w-full h-full justify-center items-center md:static absolute opacity-30 md:opacity-100">
                        <img 
                            src="sitemedia/center-cat.png"
                            className="max-w-[400px] min-w-[350px]"
                        />
                    </Box>
                </Box>
            </Box>
            <Box className="flex flex-col items-center p-5 w-full gap-2">
                <h2 className="text-tertiary text-2xl font-bold text-center">Everyday Deals</h2>
                <p className="text-md text-center">Save up to 50% on these fast-selling deals!</p>
                <ProductCarousel
                
                >
                {deals.map((sku) => {

                    return <ProductCard key={sku} sku={sku}/>
                })}
                </ProductCarousel>
                
            </Box>
        </Box>
    )
}

export default {
    path: "/",
    element: <HomePage/>
}