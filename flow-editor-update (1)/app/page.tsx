"use client"

import { useState } from "react"
import { EditorSidebar } from "@/components/editor-sidebar"
import { DocumentPreview } from "@/components/document-preview"
import { ZoomControls } from "@/components/zoom-controls"
import type { ProposalData, SelectedItem } from "@/lib/proposal-types"

function getTodayISO() {
  const d = new Date()
  return d.toISOString().split("T")[0]
}

export default function Page() {
  const [data, setData] = useState<ProposalData>({
    numProposta: "",
    data: getTodayISO(),
    local: "",
    cliente: "",
    telefone: "",
    endereco: "",
    nomeProjeto: "projeto de drenagem provisorio e definitiva",
    introServico:
      "desenvolvimento de projeto de drenagem e fornecimento de ART",
    tecnica:
      "Primeiramente sera feita a avaliacao do mapa Pedologico da area e do mapa geologico, com o objetivo de melhorar e identificar os tipos de solos e rochas da area de estudo. Para a tecnica em questao serao utilizados furos a trado com diametro de 150 mm.",
    cronDias: ["1", "2", "3", "4", "5", "6", "7 a 40"],
  })

  const [items, setItems] = useState<SelectedItem[]>([])
  const [fotos, setFotos] = useState<string[]>([])
  const [zoom, setZoom] = useState(0.65)

  return (
    <div className="flex h-screen">
      <EditorSidebar
        data={data}
        onChange={setData}
        items={items}
        onItemsChange={setItems}
        fotos={fotos}
        onFotosChange={setFotos}
      />

      <main className="flex-1 overflow-auto relative" style={{ backgroundColor: "hsl(215, 25%, 27%)" }}>
        <div className="py-6 px-4 flex justify-center">
          <DocumentPreview
            data={data}
            items={items}
            fotos={fotos}
            zoom={zoom}
          />
        </div>

        <ZoomControls zoom={zoom} onZoomChange={setZoom} />
      </main>
    </div>
  )
}
