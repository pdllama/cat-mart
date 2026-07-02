import './nav.css';
import {Box, Typography, TextField, Button} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

export default function Nav({}) {

    return (
        <Box className="flex flex-row justify-center items-center nav-outer">
            <Box className="flex h-full w-fit px-[20px] justify-center items-center">
                <h2 className="text-tertiary font-bold text-5xl" >CatMart</h2>
            </Box>
            <Box className="flex size-full px-[10px] justify-center items-center">
                <TextField 
                    className=" w-full border-secondary"
                    sx={{
                        '& .MuiOutlinedInput-notchedOutline': {
                            border: '1px solid var(--secondary)',
                            borderRadius: '4px',
                        },
                        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'var(--tertiary)',
                        },
                        '& .MuiInputBase-input': {paddingX: "20px", border: 'none', borderRadius: '4px', fontFamily: 'var(--main-font)'},
                        '& .MuiOutlinedInput-input': {height: '12px'}
                    }}
                    slotProps={{
                        input: {
                            startAdornment: <SearchIcon/>
                        }
                    }}
                />
            </Box>
            <Box className="flex h-full justify-end items-center text-3xl gap-4 p-3">
                <Button variant="text" sx={{'&.MuiButtonBase-root': {fontSize: "20px", fontFamily: "var(--main-font)", color: "var(--tertiary)"}}}>
                    Shop
                </Button>
                <Button variant="text" sx={{'&.MuiButtonBase-root': {fontSize: "20px", fontFamily: "var(--main-font)", color: "var(--tertiary)"}}}>
                    About
                </Button>
                <Button variant="text" sx={{'&.MuiButtonBase-root': {fontSize: "20px", fontFamily: "var(--main-font)", color: "var(--tertiary)"}}}>
                    Policy
                </Button>
                <Button variant="text" className="h-full">
                    <ShoppingCartIcon fontSize="large" sx={{color: "var(--tertiary)"}}/>
                </Button>
            </Box>
        </Box>
    )
}