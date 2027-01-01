"use client";

import React from "react";
import styles from "./ScaledStage.module.css";

type ScaledStageProps = {
    stageWidth: number;
    stageHeight: number;
    backgroundUrl: string;
    children: React.ReactNode;
    /** Extra picture around the stage, in stage px per side. The background covers stage + bleed,
        so windows wider or taller than the stage show more of the room instead of bars. */
    bleedX?: number;
    bleedY?: number;
    /** Pictures over the background, in the same box (stage + bleed). */
    layers?: React.ReactNode;
};

/** Shows the whole stage where it fits the window. Where it doesn't, its full height is in view and it scrolls sideways (ScaledStage.module.css). */
export default function ScaledStage({ stageWidth, stageHeight, backgroundUrl, children, bleedX = 0, bleedY = 0, layers }: ScaledStageProps) {
    const scroller = React.useRef<HTMLDivElement>(null);
    const [showHint, setShowHint] = React.useState<boolean>(false);

    // For the first seconds, or until someone scrolls, and only if there is something to scroll to
    React.useEffect(() => {
        const el = scroller.current;
        if (!el) return;
        const check = () => setShowHint(el.scrollWidth - el.clientWidth > 24 && el.scrollLeft < 8);
        const stop = () => {
            window.clearTimeout(timer);
            el.removeEventListener("scroll", check);
            window.removeEventListener("resize", check);
        };
        const timer = window.setTimeout(() => {
            stop();
            setShowHint(false);
        }, 3500);
        check();
        el.addEventListener("scroll", check, { passive: true });
        window.addEventListener("resize", check);
        return stop;
    }, []);

    return (
        <div
            ref={scroller}
            data-stage-scroll
            className={styles.window}
            style={{ "--w": stageWidth, "--h": stageHeight, "--bx": bleedX, "--by": bleedY } as React.CSSProperties}
        >
            <div className={styles.room}>
                <div className={styles.stage}>
                    <div aria-hidden className={styles.picture}>
                        {/* decoding="sync": the picture is there in the same frame as the rest of the page */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={backgroundUrl} alt="" decoding="sync" fetchPriority="high" className="w-full h-full max-w-none object-cover" />
                        {layers}
                    </div>
                    {children}
                </div>
            </div>

            {showHint && (
                <div className="pointer-events-none fixed bottom-14 left-1/2 -translate-x-1/2 bg-bgDark/70 text-gray-50 text-sm px-3 py-1.5 rounded-full whitespace-nowrap">
                    <span className="mr-1">Scroll</span>
                    <span className="mx-1">←</span>
                    <span className="mx-1">→</span>
                    <span className="ml-1">to explore</span>
                </div>
            )}
        </div>
    );
}
