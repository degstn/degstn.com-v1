import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

// Pictures for an entry live in /public/words/{slug}/. An entry asks for one
// by name, without the extension:
//
//   <Figure {...shot('overhaul', 'phone-list')} alt="…" />
//   <Compare before={shot('overhaul', 'sketch-homepage')?.src} after={…} />
//
// and gets back its address and its size in pixels. If the file isn't there
// yet it gets nothing, and Figure and Compare draw their "screenshot soon"
// placeholder instead. So a missing picture never breaks a page, and adding
// one is only a matter of dropping a png, jpg or webp into the folder.
//
// A picture that lives somewhere else in /public is asked for by its path
// instead, extension included: shotAt('/sketch.png').
//
// The address ends in ?v= and a fingerprint of the file's contents. Save a
// new picture over an old one and its address changes with it, so neither
// the browser nor Next's image cache (which otherwise holds on to the old
// one for a minute) can keep showing the picture that was there before.
// (Next 16 only resizes local images that have a query string if
// next.config.js allows it, under images.localPatterns.)
//
// Both read the disk, so they only work on the server: call them from the
// entry file, not from a "use client" component.

export type Shot = { src: string; width: number; height: number }

const EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp']

export function shot(slug: string, name: string): Shot | undefined {
  for (let i = 0; i < EXTENSIONS.length; i++) {
    const found = shotAt(`/words/${slug}/${name}.${EXTENSIONS[i]}`)
    if (found) return found
  }
  return undefined
}

export function shotAt(file: string): Shot | undefined {
  let bytes: Buffer
  try {
    bytes = fs.readFileSync(path.join(process.cwd(), 'public', file))
  } catch {
    return undefined
  }
  const size = pixelSize(bytes)
  if (!size) return undefined
  const fingerprint = createHash('sha1').update(bytes).digest('hex').slice(0, 8)
  return { src: `${file}?v=${fingerprint}`, width: size[0], height: size[1] }
}

// Width and height, read from the file's own header.
function pixelSize(b: Buffer): [number, number] | null {
  // PNG: the first chunk (IHDR) starts with them.
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)]

  // JPEG: they are in the first "start of frame" segment.
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    let at = 2
    while (at + 9 < b.length && b[at] === 0xff) {
      const marker = b[at + 1]
      const isFrame = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc
      if (isFrame) return [b.readUInt16BE(at + 7), b.readUInt16BE(at + 5)]
      at += 2 + b.readUInt16BE(at + 2)
    }
    return null
  }

  // WebP: three flavours, each with its own place for them.
  if (b.length > 30 && b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') {
    const kind = b.toString('latin1', 12, 16)
    if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]
    if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
    if (kind === 'VP8L') {
      const bits = b.readUInt32LE(21)
      return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)]
    }
  }

  return null
}
