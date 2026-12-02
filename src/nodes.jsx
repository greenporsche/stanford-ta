// Node components shared by the subject map and the focus view.
import { createContext, useContext } from 'react'
import { Handle, Position } from '@xyflow/react'
import { nodeById, streamOf, label, STREAM_COLOR, NODE_W, NODE_H } from './data.js'
import { useExploreCourses } from './details.js'

// The map's "Offered since" filter: a function telling whether a course should fade because
// it was not offered in the chosen window, or null when the filter is off.
export const OfferedFilter = createContext(null)

export function CourseNode({ data }) {
  const explore = useExploreCourses()
  const notOffered = useContext(OfferedFilter)
  // While a year filter is on, it alone sets brightness: selecting a course keeps its outline
  // and links but does not dim the other matches.
  const role = notOffered && data.role === 'dim' ? 'none' : data.role || 'none'
  if (data.missingCode) return <MissingNode code={data.missingCode} />
  const n = nodeById.get(data.nodeId)
  // A course outside the atlas may still have a catalogue title in the local data.
  const title = n.title || explore?.courses[n.id]?.record.title
  const stream = streamOf(n.id)
  const color = STREAM_COLOR[stream] || '#777'
  return (
    <div
      className={`course role-${role}${data.faded ? ' faded' : ''}${n.external ? ' external' : ''}${data.big ? ' big' : ''}${data.kind === 'recommended' ? ' rec' : ''}${data.pinned ? ' pinned' : ''}${notOffered?.(n.id) ? ' not-offered' : ''}`}
      style={{ '--stream': color, width: NODE_W, height: NODE_H }}
      title={`${n.codes.join(' / ') || n.title}: ${n.codes.length ? title || 'outside the map\'s routes' : 'not a catalogue course'}`}
    >
      <div className="course-top">
        <span className="code">{label(n)}</span>
        <span className="markers">
          {n.markers.video ? '📺' : ''}
          {n.markers.web ? '🌐' : ''}
        </span>
        <span className="step" title={n.placement}>
          {n.step ? `step ${n.step}` : n.external ? 'outside' : '—'}
        </span>
      </div>
      <Handle type="target" position={Position.Left} isConnectable={false} />
      <Handle type="source" position={Position.Right} isConnectable={false} />
      <div className="title">{!n.codes.length ? 'Not a catalogue course' : n.historical ? `${n.title} (historical)` : title || 'Outside the map\'s routes'}</div>
    </div>
  )
}

function HeadingNode({ data }) {
  return (
    <div className={`heading level-${data.level}`} style={{ '--stream': STREAM_COLOR[data.stream] }}>
      {data.label}
    </div>
  )
}

function RouteNode({ data }) {
  return (
    <div className={`route kind-${data.kind}`} style={{ '--stream': STREAM_COLOR[data.stream] || '#999' }}>
      <div className="route-label" title={data.label}>{data.label}</div>
      <Handle type="target" position={Position.Left} isConnectable={false} />
      <Handle type="source" position={Position.Right} isConnectable={false} />
    </div>
  )
}

function MissingNode({ code }) {
  return (
    <div className="course external role-prereq" style={{ '--stream': '#888', width: NODE_W, height: NODE_H }}>
      <div className="course-top"><span className="code">{code}</span></div>
      <Handle type="target" position={Position.Left} isConnectable={false} />
      <Handle type="source" position={Position.Right} isConnectable={false} />
      <div className="title">Outside the map's routes</div>
    </div>
  )
}

export const nodeTypes = { course: CourseNode, heading: HeadingNode, route: RouteNode }
