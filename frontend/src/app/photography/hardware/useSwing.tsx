"use client";

import React from "react";
import { useRouter } from "next/navigation";

const PATIENCE_MS = 3000; // clip or picture not there by then: go straight to the page

const fadeIn = (el: HTMLElement, duration: number) =>
    el.animate({ opacity: [0, 1] }, { duration, easing: "ease-in-out", fill: "forwards" }).finished;

const layerClass = "absolute left-0 top-0 w-full h-full max-w-none object-fill opacity-0";
// The clips have one row more than the picture (1336 for 1335, a video needs an even number). It hangs out at the bottom, so that all others lie exactly on the picture.
const clipStyle = { height: "calc(100% * 1336 / 1335)" };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type SwingProps = {
    /** Starts on the picture of this page, ends on the picture of the next one. */
    clip: string;
    /** The picture of the next page. */
    picture: string;
    href: string;
};

/** The rendered camera move from one hardware page to the other: put `layers` into the ScaledStage and `go` on the link. */
export function useSwing({ clip, picture, href }: SwingProps) {
    const router = useRouter();
    const clipRef = React.useRef<HTMLVideoElement>(null);
    const pictureRef = React.useRef<HTMLImageElement>(null);
    const running = React.useRef(false);
    const mounted = React.useRef(true);
    const [leaving, setLeaving] = React.useState(false);
    const [load, setLoad] = React.useState(false);

    // This page comes first. The clip and its last picture load after it, so they are ready when someone clicks.
    React.useEffect(() => {
        mounted.current = true;
        const ready = () => setLoad(true);
        if (document.readyState === "complete") ready();
        else window.addEventListener("load", ready, { once: true });
        return () => {
            mounted.current = false;
            window.removeEventListener("load", ready);
        };
    }, []);

    const go = async (e: React.MouseEvent<HTMLAnchorElement>) => {
        // New tab, new window: let the browser do it. Reduced motion: just open the page.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const video = clipRef.current;
        const last = pictureRef.current;
        if (!video || !last) return;
        e.preventDefault();
        if (running.current) return;
        running.current = true;
        setLeaving(true);

        // where the stage scrolls, the next page starts at its left edge
        video.closest("[data-stage-scroll]")?.scrollTo({ left: 0, top: 0, behavior: "smooth" });

        const decoded = last.decode().then(() => true, () => false);
        const ended = new Promise((resolve) => video.addEventListener("ended", resolve, { once: true }));
        const playing = video.play().then(() => true, () => false);
        if (await Promise.race([playing, wait(PATIENCE_MS)])) {
            fadeIn(video, 120);
            await ended;
            // from the last frame to the sharp picture of the same thing
            if (await Promise.race([decoded, wait(PATIENCE_MS)])) await fadeIn(last, 200);
        }
        if (mounted.current) router.push(href);
    };

    const layers = load && (
        <>
            <video ref={clipRef} src={clip} muted playsInline preload="auto" className={layerClass} style={clipStyle} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={pictureRef} src={picture} alt="" fetchPriority="low" className={layerClass} />
        </>
    );

    return { go, leaving, layers };
}
