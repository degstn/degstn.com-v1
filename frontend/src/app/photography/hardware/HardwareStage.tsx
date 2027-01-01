"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ScaledStage from "../ScaledStage";
import Acknowledgements from "./Acknowledgements";
import Markers, { MarkerLabel, type Marker } from "./Markers";
import styles from "./hardware.module.css";

const STAGE_WIDTH = 1240;
const STAGE_HEIGHT = 760;

// The render is larger than the stage by this much on each side (stage px).
const BLEED_X = 200;
const BLEED_Y = 65;

const MARKERS: Marker[] = [
    // sofa
    { label: "AirPods Max", href: "https://www.apple.com/airpods-max", note: "$549", x: 396, y: 424 },
    { label: "Peak Design Travel Tripod", href: "https://www.peakdesign.com/products/travel-tripod?Type=Aluminum", note: "$400", x: 331, y: 560 },
    { label: "Hasselblad Vandra Backpack", href: "https://store-na.hasselblad.com/products/vandra-camera-backpack", note: "$469", x: 482, y: 368 },
    // wall
    { label: "LEGO Concorde", href: "https://www.lego.com/en-us/product/concorde-10318", note: "$200", x: 608, y: 66 },
    // corner tables
    { label: "LEGO Porsche 930 911", href: "https://www.lego.com/en-us/product/porsche-911-10295", note: "$170", x: 620, y: 235 },
    { label: "LEGO Ferrari F40", href: "https://www.lego.com/en-us/product/76934", note: "$27", x: 689, y: 224 },
    { label: "LEGO Fallingwater", href: "https://www.lego.com/en-us/service/buildinginstructions/21005", note: "$100, retired", x: 683, y: 287 },
    // desk
    { label: "MacBook Pro 14\" M5 Max, 128GB", href: "https://www.apple.com/macbook-pro", note: "$7849", x: 698, y: 432 },
    { label: "Work Louder Knob 1", href: "https://worklouder.cc/knob1/", note: "$439", x: 755, y: 398 },
    { label: "Studio Display", href: "https://www.apple.com/studio-display", note: "$2000", x: 812, y: 345 },
    { label: "Mac Studio", href: "https://www.apple.com/mac-studio", note: "~$5000", x: 806, y: 434 },
    { label: "Daisy One", href: "https://daisysound.com", note: "$399", x: 762, y: 470 },
    // credenza
    { label: "Apple Vision Pro", href: "https://www.apple.com/apple-vision-pro", note: "$4199", x: 409, y: 632 },
    { label: "Snapchat Spectacles", href: "https://snap.com", note: "not sold to consumers", x: 466, y: 654 },
    { label: "Even Realities G1", href: "https://www.evenrealities.com/products/g1-a", note: "$599", x: 509, y: 676 },
    { label: "LEGO Saturn V", href: "https://www.lego.com/en-us/product/92176", note: "$120, retired", x: 443, y: 671 },
    { label: "MacBook Pro 14\" M4 Max, 64GB", href: "https://www.apple.com/macbook-pro", note: "~$3900, discontinued", x: 571, y: 712 },
];

const BAG_URL = "/photography/hardware/camerabag";

// "Enter Camera Bag" plays a rendered clip that starts on the room picture: the camera swings round to the front
// of the couch, the bags fade out and the gear fades in on the way. It ends on the picture of the camera bag page.
const SWING = "/hardware-swing.mp4";
const GEAR = "/hardware-camerabag.webp";
const PATIENCE_MS = 3000; // clip or picture not there by then: go straight to the page

const fadeIn = (el: HTMLElement, duration: number) =>
    el.animate({ opacity: [0, 1] }, { duration, easing: "ease-in-out", fill: "forwards" }).finished;

const layerClass = "absolute inset-0 w-full h-full max-w-none object-cover opacity-0";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function HardwareStage() {
    const router = useRouter();
    const swingRef = React.useRef<HTMLVideoElement>(null);
    const gearRef = React.useRef<HTMLImageElement>(null);
    const running = React.useRef(false);
    const mounted = React.useRef(true);
    const [leaving, setLeaving] = React.useState(false);
    const [loadSwing, setLoadSwing] = React.useState(false);

    // The room comes first. The clip and its last picture load after it, so they are ready when someone clicks.
    React.useEffect(() => {
        mounted.current = true;
        const load = () => setLoadSwing(true);
        if (document.readyState === "complete") load();
        else window.addEventListener("load", load, { once: true });
        return () => {
            mounted.current = false;
            window.removeEventListener("load", load);
        };
    }, []);

    const enterBag = async (e: React.MouseEvent<HTMLAnchorElement>) => {
        // New tab, new window: let the browser do it. Reduced motion: just open the page.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const swing = swingRef.current;
        const gear = gearRef.current;
        if (!swing || !gear) return;
        e.preventDefault();
        if (running.current) return;
        running.current = true;
        setLeaving(true);

        // on phones the stage scrolls sideways, and the next page starts at its left edge
        swing.closest("[data-stage-scroll]")?.scrollTo({ left: 0, behavior: "smooth" });

        const picture = gear.decode().then(() => true, () => false);
        const ended = new Promise((resolve) => swing.addEventListener("ended", resolve, { once: true }));
        const playing = swing.play().then(() => true, () => false);
        if (await Promise.race([playing, wait(PATIENCE_MS)])) {
            fadeIn(swing, 120);
            await ended;
            // from the last frame to the sharp picture of the same thing
            if (await Promise.race([picture, wait(PATIENCE_MS)])) await fadeIn(gear, 200);
        }
        if (mounted.current) router.push(BAG_URL);
    };

    return (
        <>
            <div className="absolute top-0 left-0 z-20 text-gray-50 p-4">
                <div className="text-xs mb-1">
                    <Link href="/photography" className="hover:underline ">
                        back
                    </Link>
                </div>
                <div className="text-xs mb-0">/photography/hardware</div>
                <div className="text-xs mb-0">office view 1</div>
            </div>
            <ScaledStage
                stageWidth={STAGE_WIDTH}
                stageHeight={STAGE_HEIGHT}
                backgroundUrl="/hardware-room.webp"
                bleedX={BLEED_X}
                bleedY={BLEED_Y}
                layers={
                    loadSwing && (
                        <>
                            <video ref={swingRef} src={SWING} muted playsInline preload="auto" className={layerClass} />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img ref={gearRef} src={GEAR} alt="" fetchPriority="low" className={layerClass} />
                        </>
                    )
                }
            >
                <div className={`transition-opacity duration-300 ${leaving ? "opacity-0 pointer-events-none" : ""}`}>
                    <Markers markers={MARKERS} />
                    <Link
                        href={BAG_URL}
                        onClick={enterBag}
                        draggable={false}
                        className="my-globe-html-container hardware-marker"
                        style={{ left: 275, top: 504 }}
                    >
                        <MarkerLabel>Enter Camera Bag</MarkerLabel>
                        <span className="text-5xl text-gray-50">↓</span>
                    </Link>
                </div>
            </ScaledStage>
            <Acknowledgements />
            {/* until the garage gets a picture of its own */}
            <a
                href="https://casa.degstn.com/garaje"
                target="_blank"
                rel="noopener"
                className={`${styles.garageButton} ${leaving ? "opacity-0 pointer-events-none" : ""}`}
            >
                <span aria-hidden className={styles.garage}>
                    <span className={styles.garageDoor} />
                </span>
                Enter garage
            </a>
        </>
    );
}
