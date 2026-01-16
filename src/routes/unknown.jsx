import {Typography} from '@mui/material';

function UnknownPage({}) {
    return (
        <Typography>Uh oh! This route was not found! Double-check the URL</Typography>
    )
}

export default {
    path: "*",
    element: <UnknownPage/>
}