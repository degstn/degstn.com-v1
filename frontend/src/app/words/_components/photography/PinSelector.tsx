import Compare from '../Compare'

// The globe's pin and its hover box, magnified about eight times, the way it
// was drawn in december 2024 and the way it is drawn now. Both sides use the
// real numbers from globals.css; only the zoom is added.
//
//             dec 2024                    today
//   dots      #ff4f00                     #c23c00 (darker, for contrast)
//   box       18px, 3.5px border,         14px, 2px border,
//             top -7.3px / left -7.4px    centered with a transform
//   label     plain text                  a faint blur behind the letters
function Patch({ era, place }: { era: 'then' | 'now'; place: string }) {
  return (
    <div className="w-pin-patch">
      <div className="w-pin-scene" data-era={era}>
        <div className="w-pin-dots" />
        <div className="w-pin-holder">
          <span className="w-pin-label">{place}</span>
          <span className="w-pin-square">
            <span className="w-pin-select" />
          </span>
        </div>
      </div>
    </div>
  )
}

export default function PinSelector({ place = 'Iceland' }: { place?: string }) {
  return (
    <Compare
      before={<Patch era="then" place={place} />}
      after={<Patch era="now" place={place} />}
      beforeLabel="dec 2024"
      afterLabel="today"
      ratio="16 / 9"
      caption={
        <>
          a pin with its hover box, at about 8×. drag the divider across it. left: 18px box, 3.5px border, nudged into
          place with <code>top: -7.3px; left: -7.4px</code>. right: 14px, 2px, centered by a transform, over darker
          dots with a slight blur behind the name.
        </>
      }
    />
  )
}
