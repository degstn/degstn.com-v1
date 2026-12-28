// Every icon the photography page draws, on a 24-unit grid. An entry here is
// only the shapes: the page wraps them in <svg viewBox="0 0 24 24"> at
// whatever size a button needs, and the icon sheet on /words does the same.
//
// How an arrow is put together: the head is one path with square ends and a
// mitred corner. The stem is a second path with flat ends. It starts on the
// head's corner, where the head covers it, and runs out to its tail. (A stem
// drawn with square ends sticks out past the tip by half its own width.)

const line = (width: number, ends: 'square' | 'butt' = 'square') => ({
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: width,
  strokeLinecap: ends,
  strokeLinejoin: 'miter' as const,
})

export const ICONS = {
  // Photo viewer: two arrows pointing out to the corners.
  fullscreen: (
    <>
      <path d="M4 9V4h5" {...line(1.6)} />
      <path d="M4 4L10.566 10.566" {...line(1.6, 'butt')} />
      <path d="M20 15v5h-5" {...line(1.6)} />
      <path d="M20 20L13.434 13.434" {...line(1.6, 'butt')} />
    </>
  ),

  // The same two arrows, turned around to point at the middle.
  exitFullscreen: (
    <>
      <path d="M10 5v5H5" {...line(1.6)} />
      <path d="M10 10L4 4" {...line(1.6, 'butt')} />
      <path d="M14 19v-5h5" {...line(1.6)} />
      <path d="M14 14L20 20" {...line(1.6, 'butt')} />
    </>
  ),

  close: <path d="M6 6l12 12M18 6L6 18" {...line(1.8)} />,

  previous: <path d="M14 6l-6 6 6 6" {...line(1.8)} />,

  next: <path d="M10 6l6 6-6 6" {...line(1.8)} />,

  // Photo viewer: show or hide the camera details.
  info: (
    <>
      <rect x="5" y="5" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="8.9" r="1.05" fill="currentColor" />
      <path d="M12 11.9v3.2" {...line(1.8)} />
    </>
  ),

  // Gallery: photos are cropped to fill their tiles. Arrows press in on the frame.
  cropFill: (
    <>
      <rect x="5" y="7" width="14" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 3l2 2 2-2" {...line(1.6)} />
      <path d="M12 1.2V5" {...line(1.6, 'butt')} />
      <path d="M10 21l2-2 2 2" {...line(1.6)} />
      <path d="M12 22.8V19" {...line(1.6, 'butt')} />
    </>
  ),

  // Gallery: whole photos, uncropped. Arrows pull away from the frame.
  cropFit: (
    <>
      <rect x="5" y="7" width="14" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 4l2-2 2 2" {...line(1.6)} />
      <path d="M12 2v3.8" {...line(1.6, 'butt')} />
      <path d="M10 20l2 2 2-2" {...line(1.6)} />
      <path d="M12 22v-3.8" {...line(1.6, 'butt')} />
    </>
  ),
}
