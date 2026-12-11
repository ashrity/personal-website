// Soft edge between two sections: a rolling cloud line by day, a pixel skyline by night.
// `to` names the background of the section that follows ("base" or "alt").
export default function Divider({ to }) {
  return (
    <div className={`divider divider-to-${to}`} aria-hidden="true">
      <svg className="divider-day" viewBox="0 0 1200 60" preserveAspectRatio="none">
        <path d="M0 60V34c80-22 150-22 230-4s150 20 230 0 150-24 240-6 160 22 250 2 160-18 250 2v32z" />
      </svg>
      <svg className="divider-night" viewBox="0 0 1200 60" preserveAspectRatio="none" shapeRendering="crispEdges">
        <path d="M0 60V40h75V25h75v15h150V10h75v15h150v15h75V25h150V10h75v30h150V25h75v15h75v20z" />
      </svg>
    </div>
  )
}
