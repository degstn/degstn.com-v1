"use client";

import React from "react";

type ScaledStageProps = {
    stageWidth: number;
    stageHeight: number;
    backgroundUrl: string;
    children: React.ReactNode;
    mobileBreakpointPx?: number;
    /** Extra picture around the stage, in stage px per side. The background covers stage + bleed,
        so windows wider or taller than the stage show more of the room instead of bars. */
    bleedX?: number;
    bleedY?: number;
    /** Pictures over the background, in the same box (stage + bleed). */
    layers?: React.ReactNode;
};

export default function ScaledStage({ stageWidth, stageHeight, backgroundUrl, children, mobileBreakpointPx = 768, bleedX = 0, bleedY = 0, layers }: ScaledStageProps) {
    const [scale, setScale] = React.useState<number>(1);
    const [isMobile, setIsMobile] = React.useState<boolean>(false);
    const [showHint, setShowHint] = React.useState<boolean>(false);

    // Layout effect: the right size has to be there before the first paint, or going from page to page jumps.
    React.useLayoutEffect(() => {
        const updateScale = () => {
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const mobile = vw < mobileBreakpointPx;
            setIsMobile(mobile);

            if (mobile) {
                setScale(1);
            } else {
                const scaleW = vw / stageWidth;
                const scaleH = vh / stageHeight;
                const nextScale = Math.max(1, Math.min(scaleW, scaleH));
                setScale(nextScale);
            }
        };
        updateScale();
        window.addEventListener("resize", updateScale);
        return () => window.removeEventListener("resize", updateScale);
    }, [mobileBreakpointPx, stageWidth, stageHeight]);

    React.useEffect(() => {
        if (isMobile) {
            setShowHint(true);
            const t = window.setTimeout(() => setShowHint(false), 3500);
            return () => window.clearTimeout(t);
        } else {
            setShowHint(false);
        }
    }, [isMobile]);

    const handleScroll: React.UIEventHandler<HTMLDivElement> = (e) => {
        if (!showHint) return;
        const el = e.currentTarget;
        if (el.scrollLeft > 8) setShowHint(false);
    };

    const scaledWidth = stageWidth * scale;
    const scaledHeight = stageHeight * scale;

    return (
        <div
            onScroll={handleScroll}
            data-stage-scroll
            className="relative w-full h-[100svh] overflow-x-auto overflow-y-hidden md:overflow-hidden md:flex md:items-center md:justify-center"
        >
            <div className="relative" style={{ width: scaledWidth, height: scaledHeight }}>
                <div
                    className="relative"
                    style={{
                        width: stageWidth,
                        height: stageHeight,
                        transform: `scale(${scale})`,
                        transformOrigin: "top left",
                    }}
                >
                    <div
                        aria-hidden
                        className="absolute overflow-hidden pointer-events-none select-none"
                        style={{
                            left: -bleedX,
                            top: -bleedY,
                            width: stageWidth + 2 * bleedX,
                            height: stageHeight + 2 * bleedY,
                        }}
                    >
                        {/* decoding="sync": the picture is there in the same frame as the rest of the page */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={backgroundUrl} alt="" decoding="sync" fetchPriority="high" className="w-full h-full max-w-none object-cover" />
                        {layers}
                    </div>
                    {children}
                </div>
            </div>

            {showHint && (
                <div className="md:hidden pointer-events-none fixed bottom-14 left-1/2 -translate-x-1/2 bg-bgDark/70 text-gray-50 text-sm px-3 py-1.5 rounded-full whitespace-nowrap">
                    <span className="mr-1">Scroll</span>
                    <span className="mx-1">←</span>
                    <span className="mx-1">→</span>
                    <span className="ml-1">to explore</span>
                </div>
            )}
        </div>
    );
}
