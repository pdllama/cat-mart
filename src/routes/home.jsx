import {Box, Typography} from '@mui/material'

function HomePage({}) {
    return (
        <Box className="flex flex-col w-full items-center">
            <Box className="flex w-full min-h-[300px] max-h-[350px] bg-primary justify-center items-center overflow-hidden">
                <Box className="flex size-full max-w-[800px]">
                    <Box className="flex w-3/5 h-full justify-end items-center px-3 pr-8">
                        <Box className="flex flex-col items-center gap-5">
                            <h1 className="text-5xl font-bold text-center">Purrfect Deals</h1>
                            <p className="text-xl text-secondary text-center font-medium" >Save 70% on shipping for orders above 100$</p>
                            <p className="text-xl text-secondary text-center font-medium" >Limited time offer</p>
                        </Box>
                    </Box>
                    <Box className="flex w-2/5 h-full justify-center items-center">
                        <img 
                            src="sitemedia/center-cat.png"
                            className="max-w-[400px] min-w-[350px]"
                        />
                    </Box>
                </Box>
            </Box>
            <Box className="flex flex-col p-5 w-full gap-2">
                <h2 className="text-tertiary text-2xl font-bold text-center">Everyday Deals</h2>
                <p className="text-md text-center">Save up to 50% on these fast-selling deals!</p>
            </Box>
        </Box>
    )
}

export default {
    path: "/",
    element: <HomePage/>
}