"use client";

import React from "react";
import Link from "next/link";

export type Marker = {
    label: string;
    href: string;
    note?: string;
    /** Centre of the square, in stage px. */
    x: number;
    y: number;
};

/** The text over a square, with the photo out of focus behind it (globals.css). */
export function MarkerLabel({ children }: { children: React.ReactNode }) {
    return (
        <span className="my-globe-label">
            <span aria-hidden className="hardware-label-blur">
                <span />
                <span />
                <span />
            </span>
            {children}
        </span>
    );
}

/** The squares on the photo. They use the pin of the /photography globe (globals.css), so hover looks the same there and here. */
export default function Markers({ markers }: { markers: Marker[] }) {
    // Touch has no hover: the first tap opens the label, the second one follows the link.
    const [open, setOpen] = React.useState<string | null>(null);
    const touch = React.useRef(false);

    React.useEffect(() => {
        if (!open) return;
        const close = (e: PointerEvent) => {
            if (!(e.target instanceof Element && e.target.closest("[data-marker]"))) setOpen(null);
        };
        document.addEventListener("pointerdown", close);
        return () => document.removeEventListener("pointerdown", close);
    }, [open]);

    return (
        <>
            {markers.map(({ label, href, note, x, y }) => (
                <Link
                    key={label}
                    href={href}
                    data-marker
                    data-open={open === label || undefined}
                    className="my-globe-html-container hardware-marker"
                    style={{ left: x, top: y }}
                    draggable={false}
                    onPointerDown={(e) => {
                        touch.current = e.pointerType !== "mouse";
                    }}
                    onClick={(e) => {
                        if (touch.current && open !== label) {
                            e.preventDefault();
                            setOpen(label);
                        }
                    }}
                >
                    <MarkerLabel>
                        {label} ↗{note && <span className="block opacity-80">{note}</span>}
                    </MarkerLabel>
                    <span className="my-globe-pin" />
                </Link>
            ))}
        </>
    );
}
