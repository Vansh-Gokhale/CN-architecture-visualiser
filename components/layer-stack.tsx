"use client"

interface Layer {
  id: string
  name: string
  color: string
}

interface LayerStackProps {
  layers: Layer[]
  selectedLayer: string
  onSelectLayer: (layerId: string) => void
}

export default function LayerStack({ layers, selectedLayer, onSelectLayer }: LayerStackProps) {
  return (
    <div className="flex flex-col gap-3 w-full max-w-xs">
      {layers.map((layer) => (
        <button
          key={layer.id}
          onClick={() => onSelectLayer(layer.id)}
          className={`
            px-6 py-4 rounded-lg font-semibold text-center
            transition-all duration-200 cursor-pointer
            ${layer.color}
            ${
              selectedLayer === layer.id
                ? "ring-2 ring-offset-2 ring-foreground shadow-lg scale-105"
                : "hover:shadow-md hover:scale-102"
            }
            text-foreground
          `}
        >
          {layer.name}
        </button>
      ))}
    </div>
  )
}
