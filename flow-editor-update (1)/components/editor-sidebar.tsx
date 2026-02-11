"use client"

import React from "react"

import { useState, useRef } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Search, Plus, X, ImagePlus, Trash2, Printer } from "lucide-react"
import type { ProposalData, SelectedItem, ServiceItem } from "@/lib/proposal-types"
import { SERVICOS_DB, formatCurrency } from "@/lib/proposal-types"

interface EditorSidebarProps {
  data: ProposalData
  onChange: (data: ProposalData) => void
  items: SelectedItem[]
  onItemsChange: (items: SelectedItem[]) => void
  fotos: string[]
  onFotosChange: (fotos: string[]) => void
}

export function EditorSidebar({
  data,
  onChange,
  items,
  onItemsChange,
  fotos,
  onFotosChange,
}: EditorSidebarProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [customDesc, setCustomDesc] = useState("")
  const [customValor, setCustomValor] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const filteredServices = SERVICOS_DB.filter((s) =>
    s.nome.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function handleFieldChange(field: keyof ProposalData, value: string) {
    onChange({ ...data, [field]: value })
  }

  function handleCronDiaChange(index: number, value: string) {
    const newDias = [...data.cronDias]
    newDias[index] = value
    onChange({ ...data, cronDias: newDias })
  }

  function addService(service: ServiceItem) {
    const existing = items.find((i) => i.nome === service.nome)
    if (existing) {
      onItemsChange(
        items.map((i) =>
          i.nome === service.nome ? { ...i, qtd: i.qtd + 1 } : i
        )
      )
    } else {
      onItemsChange([...items, { ...service, qtd: 1 }])
    }
  }

  function addCustomItem() {
    const val = parseFloat(customValor)
    if (customDesc && !isNaN(val) && val > 0) {
      addService({
        id: Date.now(),
        nome: customDesc,
        unidade: "vb",
        preco: val,
      })
      setCustomDesc("")
      setCustomValor("")
    }
  }

  function removeItem(index: number) {
    onItemsChange(items.filter((_, i) => i !== index))
  }

  function updateItem(
    index: number,
    field: "qtd" | "preco" | "nome",
    value: string
  ) {
    const newItems = [...items]
    if (field === "qtd" || field === "preco") {
      const num = parseFloat(value)
      if (!isNaN(num)) {
        newItems[index] = { ...newItems[index], [field]: num }
      }
    } else {
      newItems[index] = { ...newItems[index], [field]: value }
    }
    onItemsChange(newItems)
  }

  function handleFotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      const newFotos: string[] = []
      let loaded = 0
      files.forEach((file) => {
        const reader = new FileReader()
        reader.onload = (ev) => {
          if (ev.target?.result) {
            newFotos.push(ev.target.result as string)
          }
          loaded++
          if (loaded === files.length) {
            onFotosChange([...fotos, ...newFotos])
          }
        }
        reader.readAsDataURL(file)
      })
    }
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  return (
    <aside className="w-80 flex-shrink-0 h-screen flex flex-col bg-[hsl(215,30%,22%)] border-r border-[hsl(215,15%,35%)] no-print">
      <div className="px-4 py-3 border-b border-[hsl(215,15%,35%)] flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-[#006837]" />
        <h1 className="text-sm font-bold text-[hsl(0,0%,95%)] tracking-wide flex-1">
          Editor v8.0
        </h1>
        <Button
          size="sm"
          onClick={() => window.print()}
          className="h-7 px-2 text-[10px] bg-[#006837] hover:bg-[#005a2f] text-[hsl(0,0%,100%)]"
        >
          <Printer className="h-3 w-3 mr-1" />
          Imprimir
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-3">
          <Accordion
            type="multiple"
            defaultValue={["dados", "orcamento", "tecnica", "cronograma"]}
            className="space-y-1"
          >
            {/* 1. Dados Principais */}
            <AccordionItem value="dados" className="border-[hsl(215,15%,35%)]">
              <AccordionTrigger className="text-xs font-semibold text-[hsl(152,100%,40%)] hover:no-underline py-2">
                1. Dados Principais
              </AccordionTrigger>
              <AccordionContent className="space-y-3 pt-1">
                <div className="space-y-1.5">
                  <Label className="text-[10px] text-[hsl(215,10%,70%)] uppercase tracking-wider">
                    N da Proposta
                  </Label>
                  <Input
                    value={data.numProposta}
                    onChange={(e) => handleFieldChange("numProposta", e.target.value)}
                    className="h-7 text-xs bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] placeholder:text-[hsl(215,10%,50%)]"
                    placeholder="001/2026"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] text-[hsl(215,10%,70%)] uppercase tracking-wider">
                    Data
                  </Label>
                  <Input
                    type="date"
                    value={data.data}
                    onChange={(e) => handleFieldChange("data", e.target.value)}
                    className="h-7 text-xs bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)]"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] text-[hsl(215,10%,70%)] uppercase tracking-wider">
                    Local
                  </Label>
                  <Input
                    value={data.local}
                    onChange={(e) => handleFieldChange("local", e.target.value)}
                    className="h-7 text-xs bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] placeholder:text-[hsl(215,10%,50%)]"
                    placeholder="Brasilia - DF"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] text-[hsl(215,10%,70%)] uppercase tracking-wider">
                    Cliente
                  </Label>
                  <Input
                    value={data.cliente}
                    onChange={(e) => handleFieldChange("cliente", e.target.value)}
                    className="h-7 text-xs bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] placeholder:text-[hsl(215,10%,50%)]"
                    placeholder="Nome do cliente"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] text-[hsl(215,10%,70%)] uppercase tracking-wider">
                    Telefone
                  </Label>
                  <Input
                    value={data.telefone}
                    onChange={(e) => handleFieldChange("telefone", e.target.value)}
                    className="h-7 text-xs bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] placeholder:text-[hsl(215,10%,50%)]"
                    placeholder="(61) 99999-9999"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] text-[hsl(215,10%,70%)] uppercase tracking-wider">
                    Endereco/Obra
                  </Label>
                  <Input
                    value={data.endereco}
                    onChange={(e) => handleFieldChange("endereco", e.target.value)}
                    className="h-7 text-xs bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] placeholder:text-[hsl(215,10%,50%)]"
                    placeholder="Endereco da obra"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] text-[hsl(215,10%,70%)] uppercase tracking-wider">
                    Nome do Projeto
                  </Label>
                  <Input
                    value={data.nomeProjeto}
                    onChange={(e) => handleFieldChange("nomeProjeto", e.target.value)}
                    className="h-7 text-xs bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] placeholder:text-[hsl(215,10%,50%)]"
                    placeholder="projeto de drenagem"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] text-[hsl(215,10%,70%)] uppercase tracking-wider">
                    Intro do Servico
                  </Label>
                  <Textarea
                    value={data.introServico}
                    onChange={(e) => handleFieldChange("introServico", e.target.value)}
                    className="text-xs min-h-[60px] bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] placeholder:text-[hsl(215,10%,50%)]"
                    placeholder="desenvolvimento de projeto de drenagem e fornecimento de ART"
                  />
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* 2. Orcamento */}
            <AccordionItem value="orcamento" className="border-[hsl(215,15%,35%)]">
              <AccordionTrigger className="text-xs font-semibold text-[hsl(152,100%,40%)] hover:no-underline py-2">
                2. Orcamento
              </AccordionTrigger>
              <AccordionContent className="space-y-3 pt-1">
                <div className="relative">
                  <Search className="absolute left-2 top-1.5 h-3.5 w-3.5 text-[hsl(215,10%,50%)]" />
                  <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="h-7 text-xs pl-7 bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] placeholder:text-[hsl(215,10%,50%)]"
                    placeholder="Buscar servico..."
                  />
                </div>

                <div className="space-y-0.5 max-h-40 overflow-y-auto rounded border border-[hsl(215,15%,40%)] bg-[hsl(215,25%,27%)]">
                  {filteredServices.map((service) => (
                    <button
                      type="button"
                      key={service.id}
                      onClick={() => addService(service)}
                      className="w-full text-left px-2 py-1.5 text-[10px] text-[hsl(0,0%,85%)] hover:bg-[hsl(152,30%,25%)] hover:text-[hsl(0,0%,95%)] flex items-center justify-between transition-colors"
                    >
                      <span className="truncate flex-1">{service.nome}</span>
                      <Plus className="h-3 w-3 flex-shrink-0 ml-1 opacity-50" />
                    </button>
                  ))}
                </div>

                <Separator className="bg-[hsl(215,15%,35%)]" />

                <div className="space-y-1.5">
                  <Label className="text-[10px] text-[hsl(215,10%,70%)] uppercase tracking-wider">
                    Item personalizado
                  </Label>
                  <Input
                    value={customDesc}
                    onChange={(e) => setCustomDesc(e.target.value)}
                    className="h-7 text-xs bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] placeholder:text-[hsl(215,10%,50%)]"
                    placeholder="Descricao"
                  />
                  <div className="flex gap-1.5">
                    <Input
                      value={customValor}
                      onChange={(e) => setCustomValor(e.target.value)}
                      className="h-7 text-xs bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] placeholder:text-[hsl(215,10%,50%)]"
                      placeholder="Valor (R$)"
                      type="number"
                    />
                    <Button
                      size="sm"
                      onClick={addCustomItem}
                      className="h-7 px-2 bg-[#006837] hover:bg-[#005a2f] text-[hsl(0,0%,100%)]"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                <Separator className="bg-[hsl(215,15%,35%)]" />

                {items.length > 0 && (
                  <div className="space-y-1">
                    <Label className="text-[10px] text-[hsl(215,10%,70%)] uppercase tracking-wider">
                      Itens selecionados
                    </Label>
                    {items.map((item, idx) => (
                      <div
                        key={`${item.nome}-${idx}`}
                        className="bg-[hsl(215,25%,27%)] rounded p-1.5 border border-[hsl(215,15%,40%)]"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] text-[hsl(0,0%,85%)] truncate flex-1">
                            {item.nome}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeItem(idx)}
                            className="text-[hsl(0,70%,60%)] hover:text-[hsl(0,70%,70%)] ml-1"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="flex gap-1">
                          <Input
                            type="number"
                            value={item.qtd}
                            onChange={(e) =>
                              updateItem(idx, "qtd", e.target.value)
                            }
                            className="h-5 text-[10px] w-12 bg-[hsl(215,20%,32%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] px-1"
                            min={1}
                          />
                          <Input
                            type="number"
                            value={item.preco}
                            onChange={(e) =>
                              updateItem(idx, "preco", e.target.value)
                            }
                            className="h-5 text-[10px] flex-1 bg-[hsl(215,20%,32%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] px-1"
                          />
                          <span className="text-[10px] text-[hsl(152,100%,40%)] self-center whitespace-nowrap">
                            {formatCurrency(item.qtd * item.preco)}
                          </span>
                        </div>
                      </div>
                    ))}
                    <div className="text-right text-xs font-bold text-[hsl(152,100%,40%)] pt-1">
                      Total:{" "}
                      {formatCurrency(
                        items.reduce((acc, i) => acc + i.qtd * i.preco, 0)
                      )}
                    </div>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>

            {/* 3. Materiais e Tecnica */}
            <AccordionItem value="tecnica" className="border-[hsl(215,15%,35%)]">
              <AccordionTrigger className="text-xs font-semibold text-[hsl(152,100%,40%)] hover:no-underline py-2">
                3. Materiais e Tecnica
              </AccordionTrigger>
              <AccordionContent className="space-y-3 pt-1">
                <Textarea
                  value={data.tecnica}
                  onChange={(e) => handleFieldChange("tecnica", e.target.value)}
                  className="text-xs min-h-[80px] bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] placeholder:text-[hsl(215,10%,50%)]"
                  placeholder="Descricao da tecnica utilizada..."
                />

                <div className="space-y-1.5">
                  <Label className="text-[10px] text-[hsl(215,10%,70%)] uppercase tracking-wider">
                    Fotos de vistoria
                  </Label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFotoUpload}
                    className="hidden"
                  />
                  <div className="flex gap-1.5">
                    <Button
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      className="h-7 text-[10px] bg-[#006837] hover:bg-[#005a2f] text-[hsl(0,0%,100%)] flex-1"
                    >
                      <ImagePlus className="h-3 w-3 mr-1" />
                      Adicionar Fotos
                    </Button>
                    {fotos.length > 0 && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onFotosChange([])}
                        className="h-7 text-[10px] border-[hsl(0,70%,50%)] text-[hsl(0,70%,60%)] hover:bg-[hsl(0,70%,20%)] hover:text-[hsl(0,70%,70%)]"
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
                        Limpar
                      </Button>
                    )}
                  </div>
                  {fotos.length > 0 && (
                    <div className="grid grid-cols-3 gap-1 mt-1">
                      {fotos.map((foto, i) => (
                        <div
                          key={i}
                          className="aspect-[4/3] rounded overflow-hidden border border-[hsl(215,15%,40%)]"
                        >
                          <img
                            src={foto || "/placeholder.svg"}
                            alt={`Foto ${i + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* 4. Cronograma */}
            <AccordionItem value="cronograma" className="border-[hsl(215,15%,35%)]">
              <AccordionTrigger className="text-xs font-semibold text-[hsl(152,100%,40%)] hover:no-underline py-2">
                4. Cronograma (Dias)
              </AccordionTrigger>
              <AccordionContent className="pt-1">
                <div className="grid grid-cols-4 gap-1">
                  {data.cronDias.map((dia, i) => (
                    <div key={i} className="space-y-0.5">
                      <Label className="text-[9px] text-[hsl(215,10%,60%)]">
                        {i < 6 ? `Dia ${i + 1}` : "Dia 7-40"}
                      </Label>
                      <Input
                        value={dia}
                        onChange={(e) => handleCronDiaChange(i, e.target.value)}
                        className="h-6 text-[10px] text-center bg-[hsl(215,25%,27%)] border-[hsl(215,15%,40%)] text-[hsl(0,0%,90%)] px-1"
                      />
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </ScrollArea>
    </aside>
  )
}
