import React from "react"
import type { Metadata } from 'next'
import { Roboto, Roboto_Mono } from 'next/font/google'

import './globals.css'

const _roboto = Roboto({ subsets: ['latin'], weight: ['300', '400', '500', '700'] })
const _robotoMono = Roboto_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SGP Reforsolo - Editor de Propostas',
  description: 'Sistema de geração de propostas para Reforsolo Engenharia',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased overflow-hidden">{children}</body>
    </html>
  )
}
