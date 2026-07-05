import {Typography} from '@mui/material';

function UnknownPage({}) {
    return (
        <div className="size-full flex justify-center">
        <Typography>Uh oh! This route was not found! Double-check the URL</Typography>
        </div>
    )
}

export default {
    path: "*",
    element: <UnknownPage/>
}