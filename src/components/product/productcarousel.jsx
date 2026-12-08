import { useState, useRef, useEffect, useCallback, Children } from "react"
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';

export default function ProductCarousel({children, cardWidth=230, gap=16}) {

    const trackRef = useRef(null)
    const [canPrev, setCanPrev] = useState(false)
    const [canNext, setCanNext] = useState(true)

    const updateArrows = useCallback(() => {
        const el = trackRef.current
        if (!el) return
        setCanPrev(el.scrollLeft > 4)
        setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
    }, [])

    useEffect(() => {
        updateArrows()
        window.addEventListener("resize", updateArrows)
        return () => window.removeEventListener("resize", updateArrows)
    }, [updateArrows])

    const scrollByCards = (dir) => {
        const el = trackRef.current
        if (!el) return
        const step = cardWidth + gap
        const visible = Math.max(1, Math.floor(el.clientWidth / step))
        el.scrollBy({ left: dir * visible * step, behavior: "smooth" })
    }

    const arrowClass = "hidden sm:flex absolute top-[38%] -translate-y-1/2 z-10 size-11 rounded-full bg-white text-secondary shadow-lg border border-soft items-center justify-center cursor-pointer hover:bg-secondary hover:text-white transition-colors"

    return (
        <div className="relative w-full">
            <div
                ref={trackRef}
                onScroll={updateArrows}
                className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 pt-1 px-1"
                style={{gap: `${gap}px`, scrollPaddingInline: "4px"}}
            >
                {Children.map(children, (child) => (
                    <div className="snap-start shrink-0" style={{width: `${cardWidth}px`}}>
                        {child}
                    </div>
                ))}
            </div>
            {canPrev &&
            <button
                className={`${arrowClass} -left-3 md:-left-5`}
                aria-label="Previous products"
                onClick={() => scrollByCards(-1)}
            >
                <ArrowBackIosNewIcon fontSize="small"/>
            </button>
            }
            {canNext &&
            <button
                className={`${arrowClass} -right-3 md:-right-5`}
                aria-label="Next products"
                onClick={() => scrollByCards(1)}
            >
                <ArrowForwardIosIcon fontSize="small"/>
            </button>
            }
        </div>
    )
}
