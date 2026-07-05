import './nav.css';
import {Box, Typography, TextField, Button} from '@mui/material';
import { useState, useEffect } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate } from 'react-router';
import { useCookies } from "react-cookie";

export default function Nav({}) {
    const navigate = useNavigate()
    const [cookies, setCookie, removeCookie] = useCookies(['app']);

    const [shopModal, setShopModal] = useState(false)
    const [navMenu, setNavMenu] = useState(false)

    useEffect(() => {
        // setCookie("cart", [...(cookies.cart ? cookies.cart : []), {sku: "FOO-WET-012", qty: 2}], {path: "/", maxAge: 7*24*60*60*1000})

    }, [])

    return (
        <Box className="flex flex-row justify-center items-center nav-outer relative ">
            <div className="flex justify-center items-center size-full z-15 bg-white">
            <Box className="flex h-full w-fit px-[20px] justify-center items-center">
                <a href="/"><h2 className="text-tertiary font-bold text-5xl" >CatMart</h2></a>
            </Box>
            <Box className="flex size-full px-0 md:px-[10px] justify-center items-center max-xs:hidden">
                {/* <TextField 
                    className=" w-full border-secondary"
                    sx={{
                        '& .MuiOutlinedInput-notchedOutline': {
                            border: '1px solid var(--secondary)',
                            borderRadius: '4px',
                        },
                        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'var(--tertiary)',
                        },
                        '& .MuiInputBase-input': {paddingX: {md:"20px", sm: "10px"}, border: 'none', borderRadius: '4px', fontFamily: 'var(--main-font)'},
                        '& .MuiOutlinedInput-input': {height: '12px'}
                    }}
                    slotProps={{
                        input: {
                            startAdornment: <SearchIcon/>
                        }
                    }}
                /> */}
            </Box>
            <Box className="flex h-full justify-end items-center text-3xl gap-2 lg:gap-4 p-3">
                <div className="flex justify-center items-center flex-col h-full">
                <Button 
                    variant="text" 
                    sx={(theme) => ({'&.MuiButtonBase-root': {fontSize: "20px", height: '100%', fontFamily: "var(--main-font)", color: "var(--tertiary)", 
                        // [theme.breakpoints.down('tablet')]: {display: 'none'}
                        [theme.breakpoints.down('sm')]: {display: 'none'}
                    }})}
                    onClick={() => navigate('/shop')}
                >
                    Shop
                </Button>
                </div>
                <Button 
                    variant="text" 
                    sx={(theme) => ({'&.MuiButtonBase-root': {fontSize: "20px", fontFamily: "var(--main-font)", color: "var(--tertiary)", textWrap: "nowrap", 
                        // [theme.breakpoints.down('tablet')]: {display: 'none'}
                        [theme.breakpoints.down('sm')]: {display: 'none'}
                    }})}
                    onClick={() => navigate('/about')}
                >
                    About Us
                </Button>
                <Button variant="text" sx={(theme) => ({'&.MuiButtonBase-root': {fontSize: "20px", fontFamily: "var(--main-font)", color: "var(--tertiary)", 
                    [theme.breakpoints.down('sm')]: {display: 'none'}
                }})} 
                    onClick={() => navigate('/policy')}    
                >
                    Policy
                </Button>
                <Button variant="text" className="h-full relative" 
                    // sx={(theme) => ({'&.MuiButtonBase-root': {[theme.breakpoints.down('tablet')]: {display: 'none'}}})}
                    sx={(theme) => ({'&.MuiButtonBase-root': {[theme.breakpoints.down('sm')]: {display: 'none'}}})}
                    onClick={() => navigate('/cart')}    
                >
                    <ShoppingCartIcon fontSize="large" sx={{color: "var(--tertiary)"}}/>
                    {cookies.cart && cookies.cart.length > 0 &&
                        <div className="absolute h-[20px] w-[20px] bg-blue-600 right-[8px] bottom-[3px] rounded-[50%] flex justify-center items-center">
                            <p className="text-sm text-white">{cookies.cart.length}</p>
                        </div>
                    }
                </Button>
                <Button variant="text" className="h-full" sx={{"&.MuiButtonBase-root": {display: {sm: 'none'}}}} onClick={() => setNavMenu(!navMenu)}>
                    <MenuIcon fontSize="large" sx={{color: "var(--tertiary)", position: 'relative'}}/>
                    
                </Button>
            </Box>
            </div>
            <div className={`absolute w-screen //h-[120px] //xs:h-[50px] bg-secondary z-10 flex flex-col justify-center items-center gap-2 p-1 transition-[top] ${!navMenu ? "top-[-100%]" : "top-[100%]"} xs:pt-0 ssm:hidden`}>
                {/* <TextField 
                    className=" w-9/10 border-secondary xs:invisible xs:h-0 xs:p-0"
                    sx={(theme) => ({
                        '& .MuiOutlinedInput-notchedOutline': {
                            border: '1px solid white',
                            borderRadius: '4px',
                            
                        },
                        '& .MuiInputBase-root.Mui-hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'white',
                        },
                        '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'white',
                        },
                        '& .MuiInputBase-input': {paddingX: "20px", border: 'none', borderRadius: '4px', fontFamily: 'var(--main-font)', color: 'white'},
                        '& .MuiOutlinedInput-input': {height: '12px'}
                    })}
                    slotProps={{
                        input: {
                            startAdornment: <SearchIcon className="text-white"/>
                        }
                    }}
                /> */}
                <div className="flex justify-center gap-2 w-full">
                <Button 
                    variant="text" 
                    sx={(theme) => ({'&.MuiButtonBase-root': {fontSize: "20px", height: '100%', fontFamily: "var(--main-font)", color: "white"}})}
                    onClick={() => {setNavMenu(false); navigate('/shop')}}
                >
                    Shop
                </Button>
                <Button 
                    variant="text" 
                    sx={(theme) => ({'&.MuiButtonBase-root': {fontSize: "20px", fontFamily: "var(--main-font)", color: "white", textWrap: "nowrap"}})}
                    onClick={() => {setNavMenu(false); navigate('/about');}}
                >
                    About Us
                </Button>
                <Button variant="text" sx={(theme) => ({'&.MuiButtonBase-root': {fontSize: "20px", fontFamily: "var(--main-font)", color: "white"}})}
                    onClick={() => {setNavMenu(false); navigate('/policy');}}
                >
                    Policy
                </Button>
                <Button variant="text" className="h-full"
                    onClick={() => {setNavMenu(false); navigate('/cart');}}
                >
                    <ShoppingCartIcon fontSize="large" sx={{color: "white"}}/>
                </Button>
                </div>
            </div>
        </Box>
    )
}