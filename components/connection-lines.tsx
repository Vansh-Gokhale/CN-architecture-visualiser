"use client"

export default function ConnectionLines() {
  return (
    <svg className="w-full h-full absolute inset-0" style={{ pointerEvents: "none" }} preserveAspectRatio="none">
      {/* Define arrow marker */}
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill="#16a34a" />
        </marker>
      </defs>

      {/* OSI Layers 7, 6, 5 to TCP/IP Layer 4 (Application) */}
      <line x1="50%" y1="8%" x2="50%" y2="12%" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowhead)" />
      <line x1="50%" y1="12%" x2="50%" y2="16%" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowhead)" />
      <line x1="50%" y1="16%" x2="50%" y2="20%" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowhead)" />

      {/* OSI Layer 4 to TCP/IP Layer 3 (Transport) */}
      <line x1="50%" y1="28%" x2="50%" y2="32%" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowhead)" />

      {/* OSI Layer 3 to TCP/IP Layer 2 (Internet) */}
      <line x1="50%" y1="40%" x2="50%" y2="44%" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowhead)" />

      {/* OSI Layers 2, 1 to TCP/IP Layer 1 (Network Access) */}
      <line x1="50%" y1="52%" x2="50%" y2="56%" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowhead)" />
      <line x1="50%" y1="56%" x2="50%" y2="60%" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowhead)" />
    </svg>
  )
}
