"use client";

import React from "react";
import styles from "../photography.module.css";

type Source = { label: string; href: string };

// One row per line, like on /photography. The complete list with licences is in the text file at the end.
const ROWS: Source[][] = [
    [{ label: "Blender", href: "https://www.blender.org" }],
    [
        { label: "LDraw.org", href: "https://library.ldraw.org" },
        { label: "Porsche by Ulrich Röder", href: "https://library.ldraw.org/omr/sets/1384" },
        { label: "Saturn V by Jaco van der Molen", href: "https://library.ldraw.org/omr/sets/875" },
        { label: "Fallingwater by Orion Pobursky", href: "https://library.ldraw.org/omr/sets/13" },
        { label: "Concorde by Florent Faramond", href: "https://forums.ldraw.org/t/icons-2023/5186" },
    ],
    [
        { label: "MacBook Pro by akshatmittal", href: "https://sketchfab.com/3d-models/2021-macbook-pro-14-m1-pro-m1-max-f6b0b940fb6a4286b18a674ef32af2d3" },
        { label: "Canon R6 by SACHSENHITS VRmedia", href: "https://sketchfab.com/3d-models/eos-canon-r6-cd347021681f4911a93211b85f7f00a3" },
    ],
    [
        { label: "Poly Haven", href: "https://polyhaven.com" },
        { label: "ambientCG", href: "https://ambientcg.com" },
    ],
    [{ label: "All sources and licences", href: "/hardware-room-credits.txt" }],
];

/** Same button and drawer as on /photography. */
export default function Acknowledgements() {
    const [open, setOpen] = React.useState(false);

    return (
        <div className={styles.acknowledgementContainer}>
            <button type="button" className={styles.acknowledgementButton} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
                Acknowledgements
            </button>
            {open && (
                <div className={styles.acknowledgementDrawer}>
                    <div className={styles.acknowledgementTitle}>Powered By</div>
                    <div className={styles.acknowledgementList}>
                        {ROWS.map((row) => (
                            <div key={row[0].label}>
                                {row.map(({ label, href }, i) => (
                                    <React.Fragment key={label}>
                                        {i > 0 && " / "}
                                        <a href={href} target="_blank" rel="noreferrer">
                                            {label}
                                        </a>
                                    </React.Fragment>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
