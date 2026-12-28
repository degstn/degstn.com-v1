"use client";

import dynamic from 'next/dynamic'

// The heavy interactive pieces, each as a chunk of its own. An entry that
// uses one imports it from here; entries that don't never download it.
// (They still render on the server, so nothing pops in.)

export const SiteHistory = dynamic(() => import('./history/SiteHistory'))

export const PhotographyChapter = dynamic(() => import('./photography/PhotographyChapter'))

export const MatrixRain = dynamic(() => import('./photography/MatrixRain'))

export const IconSheet = dynamic(() => import('./photography/IconSheet'))

export const PixelSquare = dynamic(() => import('./motif/PixelSquare'))
