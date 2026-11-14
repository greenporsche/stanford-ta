// What scrolling does on the maps, as one small button among the +/− controls
// (bottom left): ✋ scroll moves the map, 🔍 scroll zooms. Click to switch.
import { ControlButton } from '@xyflow/react'
import { useScrollMode, setScrollMode, useTouchOnly } from './scrollMode.js'

export function ScrollSwitch() {
  const mode = useScrollMode()
  const touchOnly = useTouchOnly()
  const move = mode === 'move'
  if (touchOnly) return null // nothing to switch on a touch screen
  const label = move
    ? 'Scrolling moves the map (pinch or ⌘/Ctrl + scroll zooms). Click to make scrolling zoom.'
    : 'Scrolling zooms the map (hold Space or Alt to move). Click to make scrolling move the map.'
  return (
    <ControlButton
      className="scroll-switch"
      onClick={() => setScrollMode(move ? 'zoom' : 'move')}
      title={label}
      aria-label={label}
      aria-pressed={!move}
    >
      <span aria-hidden="true">{move ? '✋' : '🔍'}</span>
    </ControlButton>
  )
}
