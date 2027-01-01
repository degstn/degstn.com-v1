"use client";

import React from "react";
import Link from "next/link";
import ScaledStage from "../../ScaledStage";
import Acknowledgements from "../Acknowledgements";
import Markers, { Arrow, type Marker } from "../Markers";
import { useSwing } from "../useSwing";

const STAGE_WIDTH = 1240;
const STAGE_HEIGHT = 760;

// The render is larger than the stage by this much on each side (stage px).
const BLEED_X = 200;
const BLEED_Y = 65;

const MARKERS: Marker[] = [
    // back row
    { label: "Canon RF 600mm ƒ4 L IS USM", href: "https://www.usa.canon.com/shop/p/rf600mm-f4-l-is-usm", note: "$14499", x: 238, y: 303 },
    { label: "Canon Extender RF 2x", href: "https://www.usa.canon.com/shop/p/extender-rf2x", note: "$690", x: 520, y: 342 },
    { label: "Canon RF 100-300mm ƒ2.8 L IS USM", href: "https://www.usa.canon.com/shop/p/rf100-300mm-f2-8-l-is-usm", note: "$10599", x: 774, y: 307 },
    { label: "Canon RF 70-200mm ƒ2.8 L IS USM Z", href: "https://www.usa.canon.com/shop/p/rf70-200mm-f2-8-l-is-usm-z", note: "$3299", x: 1055, y: 329 },
    // front row
    { label: "Hasselblad X2D 100C Earth Explorer Edition", href: "https://www.hasselblad.com/x-system/x2d-100c-earth-explorer-limited-edition/", note: "$14000", x: 110, y: 482 },
    { label: "Hasselblad XCD 55V", href: "https://store-na.hasselblad.com/products/xcd-55", note: "$3699", x: 160, y: 503 },
    { label: "Hasselblad XCD 35-100E", href: "https://store-na.hasselblad.com/products/xcd-2-8-4-35-100e", note: "$4599", x: 271, y: 464 },
    { label: "Canon EOS R5", href: "https://www.usa.canon.com/shop/p/eos-r5", note: "$3299", x: 360, y: 487 },
    { label: "Canon RF 24-70mm ƒ2.8 L IS USM", href: "https://www.usa.canon.com/shop/p/rf24-70mm-f2-8l-is-usm", note: "$2599", x: 514, y: 460 },
    { label: "Canon EOS R5 Mark II", href: "https://www.usa.canon.com/shop/p/eos-r5-mark-ii", note: "$4399", x: 712, y: 487 },
    { label: "Canon RF 85mm ƒ2 Macro IS STM", href: "https://www.usa.canon.com/shop/p/rf85mm-f2-macro-is-stm", note: "$690", x: 863, y: 473 },
    { label: "Canon EOS 6D Mark II", href: "https://www.bhphotovideo.com/c/product/1346734-REG/canon_eos_6d_mark_ii.html", note: "$1399, discontinued", x: 949, y: 488 },
    { label: "Canon Speedlite EL-5 Ver. 2", href: "https://www.usa.canon.com/shop/p/speedlite-el-5-ver-2", note: "$379", x: 1107, y: 446 },
];

const OFFICE_URL = "/photography/hardware";

export default function CameraBagStage() {
    // "Return to office": the way in, backwards.
    const { go, leaving, layers } = useSwing({ clip: "/hardware-to-office.mp4", picture: "/hardware-office.webp", href: OFFICE_URL });

    return (
        <>
            <div className="absolute top-0 left-0 z-20 text-gray-50 p-4">
                <div className="text-xs mb-1">
                    <Link href={OFFICE_URL} className="hover:underline ">
                        back
                    </Link>
                </div>
                <div className="text-xs mb-0">/photography/hardware/camerabag</div>
                <div className="text-xs mb-0">camera bag</div>
            </div>
            <ScaledStage
                stageWidth={STAGE_WIDTH}
                stageHeight={STAGE_HEIGHT}
                backgroundUrl="/hardware-bag.webp"
                bleedX={BLEED_X}
                bleedY={BLEED_Y}
                layers={layers}
            >
                <div className={`hardware-markers-in transition-opacity duration-300 ${leaving ? "opacity-0 pointer-events-none" : ""}`}>
                    <Markers markers={MARKERS} />
                    {/* on the floor left of the couch, always inside the window and over the Acknowledgements button */}
                    <Arrow
                        label="Return to office"
                        href={OFFICE_URL}
                        onClick={go}
                        style={{ left: "max(-62px, var(--left) + 30px * var(--marker-scale))", top: "min(709px, var(--bottom) - 58px / var(--s))" }}
                    >
                        ←
                    </Arrow>
                </div>
            </ScaledStage>
            <Acknowledgements />
        </>
    );
}
