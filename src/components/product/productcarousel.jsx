import { useState, useRef, useEffect, Children } from "react"
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';

export default function ProductCarousel({children, cardWidth=200, gap=2, maxViewportWidth=1000}) {

    const numItems = Children.count(children)
    const breakpoints = Array(numItems).fill().map((p, i) => i*cardWidth + i*(gap*16))
    const [position, setPosition] = useState(0)
    const viewportRef = useRef(null)
    const innerRef = useRef(null)

    const currLeft = breakpoints[position]*-1
    

    return (
        <>
        <style>
            {`
                .smooth-transition {
                    transition: left 0.5s, right 0.5s;
                    @media (max-width: 475px) {
                        padding-left: 25%;
                    }
                }
            `}
        </style>
        <div style={{maxWidth: `${maxViewportWidth}px`}} className="overflow-hidden h-[355px] w-[100%] p-2 flex relative" ref={viewportRef}>
            <div className="absolute flex justify-start h-fit top-1 smooth-transition" style={{gap: `${gap}rem`, left: currLeft}} ref={innerRef}>
                {children}
            </div>
            {(position === 0 || (viewportRef.current && innerRef.current.offsetWidth+currLeft > viewportRef.current.offsetWidth)) &&
            <button 
                className="absolute right-2 bg-secondary text-white p-2 cursor-pointer rounded-sm hover:!bg-gray-700" 
                style={{top: "calc(50% - 20px)"}}
                onClick={() => setPosition(position+1)}
            >
                <ArrowForwardIosIcon/>
            </button>
            }
            {position !== 0 &&
            <button 
                className="absolute left-2 bg-secondary text-white p-2 cursor-pointer rounded-sm hover:!bg-gray-700" 
                style={{top: "calc(50% - 20px)"}}
                onClick={() => setPosition(position-1)}
            >
                <ArrowBackIosNewIcon/>
            </button>
            }
        </div>
        </>
    )
}