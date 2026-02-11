"use client"

import React from "react"

import type { ProposalData, SelectedItem } from "@/lib/proposal-types"
import { formatCurrency, valorExtenso, formatDate } from "@/lib/proposal-types"
import { BudgetTable } from "@/components/budget-table"
import { ScheduleTable } from "@/components/schedule-table"

function Hl({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-yellow-100 px-0.5 rounded-sm print:bg-transparent">
      {children}
    </span>
  )
}

interface DocumentPreviewProps {
  data: ProposalData
  items: SelectedItem[]
  fotos: string[]
  zoom: number
}

export function DocumentPreview({
  data,
  items,
  fotos,
  zoom,
}: DocumentPreviewProps) {
  const total = items.reduce((acc, i) => acc + i.qtd * i.preco, 0)

  return (
    <div
      className="a4-wrapper"
      style={{
        transform: `scale(${zoom})`,
        transformOrigin: "top center",
        transition: "transform 0.2s",
        display: "flex",
        justifyContent: "center",
        marginBottom: "30px",
      }}
    >
      <div className="a4-page">
        {/* Header / Proposal Number */}
        <div className="text-right mb-6">
          <p className="text-sm">
            {"Proposta n"}<Hl>{data.numProposta || "...."}</Hl>
          </p>
          <p className="text-sm mt-1">
            {data.local || "Brasilia"},{" "}
            <Hl>{formatDate(data.data)}</Hl>
          </p>
        </div>

        {/* Client Info */}
        <div className="mb-6 space-y-1 text-sm">
          <p>
            {"Ao Sr(a). "}
            <Hl>{data.cliente || "...."}</Hl>
          </p>
          <p>
            {"Telefone: "}
            <Hl>{data.telefone || "...."}</Hl>
          </p>
          <p>
            {"Obra: "}
            <Hl>{data.endereco || "...."}</Hl>
          </p>
        </div>

        {/* Title */}
        <h2 className="text-center font-bold text-sm mb-6 uppercase text-[#006837]">
          {"PROPOSTA DE PRECOS PARA DESENVOLVIMENTO DE "}
          <Hl>{(data.nomeProjeto || "....").toUpperCase()}</Hl>
        </h2>

        {/* Intro */}
        <p className="text-sm mb-6 text-justify leading-relaxed">
          {"Prezado senhor,"}<br />
          {"Atendendo vossa solicitacao estamos enviando nossa estimativa de preco para "}
          <Hl>
            {data.introServico ||
              "desenvolvimento de projeto de drenagem e fornecimento de ART"}
          </Hl>
          {", conforme nossas condicoes a seguir:"}
        </p>

        {/* Section 1 - Company Info */}
        <div className="mb-6">
          <h3 className="font-bold text-sm text-[#006837] mb-2">
            1. REFORSOLO ENGENHARIA LTDA.
          </h3>
          <p className="text-[10pt] text-justify leading-relaxed mb-3">
            A Reforsolo teve suas atividades iniciadas em abril de 2006. Seu
            representante legal o Engenheiro Haroldo Paranhos, tem atuado em
            area da Engenharia Civil, especialmente em Geotecnia e Meio Ambiente
            (Projetos Basicos, Projetos Executivos, Sondagens, Avaliacao de
            Solos, Rochas, Recuperacao de Areas Degradadas, etc.), desenvolvendo
            os seguintes servicos:
          </p>
          <ul className="text-[10pt] space-y-1 pl-4">
            <li>
              1.1. Estudos Geotecnicos em geral - ensaios de campo e
              laboratorio - em rodovias, barragens, ferrovias, etc.;
            </li>
            <li>
              1.2. Sondagens em geral (DPL, SPT, trado, pocos de inspecao,
              etc.);
            </li>
            <li>1.3. Projeto e execucao de sistemas de drenagens;</li>
            <li>
              1.4. Projeto e execucao de estruturas de contencao (tirantes, solo
              grampeado, terra armada, etc.);
            </li>
            <li>
              1.5. Projeto e execucao de sistemas de fundacoes (estacas
              escavadas, helice continua, tubuloes, sapatas, etc.);
            </li>
            <li>1.6. Projeto, execucao e reforma de edificacoes;</li>
            <li>1.7. Consultorias na area da Engenharia Civil.</li>
          </ul>
        </div>

        {/* Section 2 - Scope */}
        <div className="mb-6">
          <h3 className="font-bold text-sm text-[#006837] mb-2">
            2. ESCOPO DOS SERVICOS
          </h3>
          <p className="text-[10pt] text-justify leading-relaxed mb-3">
            {"Os servicos compreendem o "}
            <Hl>
              {data.introServico ||
                "desenvolvimento de projeto de drenagem e fornecimento de ART"}
            </Hl>
            .
          </p>
          <p className="text-[10pt] mb-2">
            Estao incluidos nos servicos de consultoria:
          </p>
          <ul className="text-[10pt] space-y-1 pl-4">
            <li>{"I. Fornecimento de ART / CREA DF;"}</li>
            <li>
              {"II. Plantas nas escalas adequadas; (em formato digital)"}
            </li>
            <li>{"III. Cotas de referencias;"}</li>
            <li>{"IV. Quantitativo de materiais;"}</li>
            <li>{"V. Laudos tecnicos (em formato digital);"}</li>
          </ul>
        </div>

        {/* Section 3 - Materials & Technique */}
        <div className="mb-6">
          <h3 className="font-bold text-sm text-[#006837] mb-2">
            3. MATERIAIS E TECNICA
          </h3>
          <p className="text-[10pt] text-justify leading-relaxed whitespace-pre-line">
            <Hl>
              {data.tecnica ||
                "Primeiramente sera feita a avaliacao do mapa Pedologico da area e do mapa geologico, com o objetivo de melhorar e identificar os tipos de solos e rochas da area de estudo. Para a tecnica em questao serao utilizados furos a trado com diametro de 150 mm."}
            </Hl>
          </p>

          {/* Photo grid */}
          {fotos.length > 0 && (
            <div className="photo-grid mt-4">
              {fotos.map((foto, i) => (
                <div key={i} className="photo-item">
                  <img
                    src={foto || "/placeholder.svg"}
                    alt={`Foto de vistoria ${i + 1}`}
                    crossOrigin="anonymous"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section 4 - Values */}
        <div className="mb-6">
          <h3 className="font-bold text-sm text-[#006837] mb-2">4. VALORES</h3>
          <p className="text-[10pt] text-justify leading-relaxed mb-3">
            {"O valor proposto para a elaboracao do projeto da obra em questao e de"}
            <br />
            <span className="font-bold text-base">{formatCurrency(total)}</span>
            <br />
            <span className="italic">
              {"( "}
              {valorExtenso(total)}
              {" )"}
            </span>
            <br />
            {"conforme planilha 01, abaixo:"}
          </p>

          <BudgetTable items={items} total={total} />

          <p className="text-[9pt] text-center italic mt-1 text-gray-500">
            Planilha 01 - Planilha orcamentaria.
          </p>
        </div>

        {/* Schedule */}
        <div className="mb-6">
          <ScheduleTable
            items={items}
            total={total}
            cronDias={data.cronDias}
          />
          <p className="text-[9pt] text-center italic mt-1 text-gray-500">
            Planilha 02 - Cronograma fisico e financeiro.
          </p>
        </div>

        {/* General Conditions */}
        <div className="mb-6">
          <h3 className="font-bold text-sm text-[#006837] mb-2">
            Condicoes Gerais
          </h3>
          <ul className="text-[10pt] space-y-1 list-none">
            <li>{"✓ PAGAMENTO: 50% no aceite + 50% na entrega."}</li>
            <li>
              {
                "✓ PRAZO DE ENTREGA: 40 Dias apos a entrega de todos os arquivos necessarios."
              }
            </li>
            <li>{"✓ VALIDADE DA PROPOSTA: 10 Dias."}</li>
          </ul>
          <p className="text-[10pt] mt-3 text-justify">
            Esta proposta foi emitida em duas vias de igual teor e mesmos
            efeitos.
          </p>
        </div>

        {/* Signatures */}
        <div className="mt-12 flex justify-between items-end text-[10pt]">
          <div className="text-center">
            <div className="w-48 border-t border-black pt-1">
              <p className="font-bold">Haroldo Paranhos</p>
              <p className="text-[9pt] text-gray-600">
                Engenheiro Civil, CREA 9649/D-DF
              </p>
            </div>
          </div>
          <div className="text-center">
            <div className="w-48 border-t border-black pt-1">
              <p className="font-bold">DE ACORDO</p>
              <p className="text-[9pt] text-gray-600">Cliente</p>
            </div>
          </div>
        </div>

        {/* Page Break - Annex */}
        <div className="page-break">
          <h3 className="font-bold text-sm text-[#006837] mb-4 text-center">
            Relacao dos principais servicos realizados
          </h3>
          <table className="budget-table">
            <thead>
              <tr>
                <th className="text-left">TIPO DE SERVICO</th>
                <th className="text-left">EMPRESA</th>
                <th className="text-left">OBRA/LOCAL</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={3} className="text-center text-gray-400 py-8 text-[9pt]">
                  Cole sua tabela do Excel aqui...
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Clients Section */}
        <div className="page-break">
          <h3 className="font-bold text-sm text-[#006837] mb-4 text-center">
            NOSSOS CLIENTES
          </h3>
          <div className="text-center text-gray-400 py-8 text-[9pt]">
            Logotipos dos clientes
          </div>
        </div>
      </div>
    </div>
  )
}
