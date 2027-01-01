"use client";

import React from "react";
import Link from "next/link";
import ScaledStage from "../ScaledStage";
import Acknowledgements from "./Acknowledgements";
import Markers, { Arrow, type Marker } from "./Markers";
import { useSwing } from "./useSwing";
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

export default function HardwareStage() {
    // "Enter Camera Bag": the camera swings round to the front of the couch, the bags fade out and the gear fades in on the way.
    const { go, leaving, layers } = useSwing({ clip: "/hardware-to-bag.mp4", picture: "/hardware-bag.webp", href: BAG_URL });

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
                backgroundUrl="/hardware-office.webp"
                bleedX={BLEED_X}
                bleedY={BLEED_Y}
                layers={layers}
            >
                <div className={`hardware-markers-in transition-opacity duration-300 ${leaving ? "opacity-0 pointer-events-none" : ""}`}>
                    <Markers markers={MARKERS} />
                    <Arrow label="Enter Camera Bag" href={BAG_URL} onClick={go} style={{ left: 275, top: 504 }}>
                        ↓
                    </Arrow>
                </div>
            </ScaledStage>
            <Acknowledgements />
            {/* until the garage gets a picture of its own */}
            <a
                href="https://casa.degstn.com/garaje"
                target="_blank"
                rel="noopener"
                className={`hardware-markers-in ${styles.garageButton} ${leaving ? "opacity-0 pointer-events-none" : ""}`}
            >
                <span aria-hidden className={styles.garage}>
                    <span className={styles.garageDoor} />
                </span>
                Enter garage
            </a>
        </>
    );
}
