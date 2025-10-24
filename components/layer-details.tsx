"use client"

interface LayerDetailsProps {
  selectedLayer: string
  details: {
    title: string
    description: string
    function: string
    responsibilities: string[]
    protocols: string[]
    devices: string[]
    dataUnit: string
    examples: string[]
  }
}

export default function LayerDetails({ details }: LayerDetailsProps) {
  return (
    <div className="w-full bg-card rounded-lg border border-border p-8 shadow-md">
      <h3 className="text-2xl font-bold mb-2 text-foreground">{details.title}</h3>
      <p className="text-foreground/80 mb-6 leading-relaxed">{details.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Function */}
        <div>
          <h4 className="text-lg font-semibold mb-2 text-foreground">Primary Function</h4>
          <p className="text-foreground/80">{details.function}</p>
        </div>

        {/* Data Unit */}
        <div>
          <h4 className="text-lg font-semibold mb-2 text-foreground">Data Unit (PDU)</h4>
          <p className="text-foreground/80 font-mono bg-muted p-2 rounded">{details.dataUnit}</p>
        </div>
      </div>

      {/* Responsibilities */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold mb-3 text-foreground">Key Responsibilities</h4>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {details.responsibilities.map((responsibility) => (
            <li key={responsibility} className="flex items-start gap-2">
              <span className="text-primary font-bold mt-1">•</span>
              <span className="text-foreground/80">{responsibility}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Protocols */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold mb-3 text-foreground">Common Protocols</h4>
        <div className="flex flex-wrap gap-2">
          {details.protocols.map((protocol) => (
            <span key={protocol} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
              {protocol}
            </span>
          ))}
        </div>
      </div>

      {/* Devices */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold mb-3 text-foreground">Associated Devices/Hardware</h4>
        <div className="flex flex-wrap gap-2">
          {details.devices.map((device) => (
            <span key={device} className="px-3 py-1 bg-secondary/20 text-secondary-foreground rounded text-sm">
              {device}
            </span>
          ))}
        </div>
      </div>

      {/* Examples */}
      <div>
        <h4 className="text-lg font-semibold mb-3 text-foreground">Real-World Examples</h4>
        <ul className="space-y-2">
          {details.examples.map((example) => (
            <li key={example} className="flex items-start gap-2">
              <span className="text-primary font-bold mt-1">→</span>
              <span className="text-foreground/80">{example}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
