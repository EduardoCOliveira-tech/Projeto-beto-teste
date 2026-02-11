export interface ServiceItem {
  id: number
  nome: string
  unidade: string
  preco: number
}

export interface SelectedItem extends ServiceItem {
  qtd: number
}

export interface ProposalData {
  numProposta: string
  data: string
  local: string
  cliente: string
  telefone: string
  endereco: string
  nomeProjeto: string
  introServico: string
  tecnica: string
  cronDias: string[]
}

export const SERVICOS_DB: ServiceItem[] = [
  { id: 1, nome: "Mobilização/desmobilização", unidade: "vb", preco: 2400.0 },
  { id: 2, nome: "Ensaio de infiltração (Coef K)", unidade: "un", preco: 950.0 },
  { id: 3, nome: "Projeto de Drenagem Provisório", unidade: "un", preco: 10250.0 },
  { id: 4, nome: "Projeto de Drenagem Definitiva", unidade: "un", preco: 14200.0 },
  { id: 5, nome: "Fornecimento ART", unidade: "un", preco: 290.0 },
]

export function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export function valorExtenso(v: number): string {
  if (v === 0) return "zero reais"
  const inteiro = Math.floor(v)
  const centavos = Math.round((v - inteiro) * 100)

  const unidades = [
    "", "um", "dois", "três", "quatro", "cinco",
    "seis", "sete", "oito", "nove", "dez",
    "onze", "doze", "treze", "quatorze", "quinze",
    "dezesseis", "dezessete", "dezoito", "dezenove",
  ]
  const dezenas = [
    "", "", "vinte", "trinta", "quarenta", "cinquenta",
    "sessenta", "setenta", "oitenta", "noventa",
  ]
  const centenas = [
    "", "cento", "duzentos", "trezentos", "quatrocentos", "quinhentos",
    "seiscentos", "setecentos", "oitocentos", "novecentos",
  ]

  function porExtenso(n: number): string {
    if (n === 0) return ""
    if (n === 100) return "cem"
    if (n < 20) return unidades[n]
    if (n < 100) {
      const d = Math.floor(n / 10)
      const u = n % 10
      return u === 0 ? dezenas[d] : `${dezenas[d]} e ${unidades[u]}`
    }
    if (n < 1000) {
      const c = Math.floor(n / 100)
      const resto = n % 100
      return resto === 0 ? (n === 100 ? "cem" : centenas[c]) : `${centenas[c]} e ${porExtenso(resto)}`
    }
    if (n < 1000000) {
      const milhares = Math.floor(n / 1000)
      const resto = n % 1000
      const milStr = milhares === 1 ? "mil" : `${porExtenso(milhares)} mil`
      return resto === 0 ? milStr : `${milStr} e ${porExtenso(resto)}`
    }
    return `${n}`
  }

  let resultado = ""
  if (inteiro > 0) {
    resultado = `${porExtenso(inteiro)} ${inteiro === 1 ? "real" : "reais"}`
  }
  if (centavos > 0) {
    const centStr = `${porExtenso(centavos)} ${centavos === 1 ? "centavo" : "centavos"}`
    resultado = resultado ? `${resultado} e ${centStr}` : centStr
  }
  return resultado
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return "..."
  const [ano, mes, dia] = dateStr.split("-")
  return `${dia}/${mes}/${ano}`
}
