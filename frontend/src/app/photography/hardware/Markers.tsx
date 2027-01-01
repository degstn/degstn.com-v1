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

const EDGE = 8;

/** Keeps a label in the window: slides it in from the sides, and puts it under the square if there is no room above. Call it when the label shows. */
function keepInside(marker: HTMLElement) {
    const label = marker.querySelector<HTMLElement>(".my-globe-label");
    if (!label) return;
    label.style.translate = "";
    const { left, right, top, width } = label.getBoundingClientRect();
    if (!width) return;
    const scale = width / label.offsetWidth;
    const x = left < EDGE ? EDGE - left : Math.min(0, window.innerWidth - EDGE - right);
    const y = top < 0 ? label.offsetHeight + 13 : 0;
    if (x || y) label.style.translate = `${x / scale}px ${y}px`;
}

type ArrowProps = {
    label: string;
    href: string;
    onClick: React.MouseEventHandler<HTMLAnchorElement>;
    style: React.CSSProperties;
    /** ↓ or ← */
    children: string;
};

/** The big arrow that leads to the other picture. */
export function Arrow({ label, href, onClick, style, children }: ArrowProps) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className="my-globe-html-container hardware-marker"
            style={style}
            draggable={false}
            onPointerEnter={(e) => keepInside(e.currentTarget)}
            onFocus={(e) => keepInside(e.currentTarget)}
        >
            <MarkerLabel>{label}</MarkerLabel>
            <span className="text-5xl text-gray-50">{children}</span>
        </Link>
    );
}

/** The squares on the photo. They use the pin of the /photography globe (globals.css), so hover looks the same there and here. */
export default function Markers({ markers }: { markers: Marker[] }) {
    // Touch has no hover: the first tap opens the label, the second one follows the link.
    const [open, setOpen] = React.useState<string | null>(null);
    const touch = React.useRef(false);
    const tapped = React.useRef<HTMLElement | null>(null);

    React.useLayoutEffect(() => {
        if (open && tapped.current) keepInside(tapped.current);
    }, [open]);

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
                    data-marker={label}
                    data-open={open === label || undefined}
                    className="my-globe-html-container hardware-marker"
                    style={{ left: x, top: y }}
                    draggable={false}
                    onPointerEnter={(e) => keepInside(e.currentTarget)}
                    onFocus={(e) => keepInside(e.currentTarget)}
                    onPointerDown={(e) => {
                        touch.current = e.pointerType !== "mouse";
                    }}
                    onClick={(e) => {
                        if (!touch.current) return;
                        // An open label can lie over other squares. A tap there means the square.
                        const under = document
                            .elementsFromPoint(e.clientX, e.clientY)
                            .map((el) => el.closest<HTMLElement>("[data-marker]"))
                            .find((m) => m && m !== e.currentTarget);
                        const marker = open === label && under ? under : e.currentTarget;
                        if (marker.dataset.marker === open) return;
                        e.preventDefault();
                        tapped.current = marker;
                        setOpen(marker.dataset.marker ?? null);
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
