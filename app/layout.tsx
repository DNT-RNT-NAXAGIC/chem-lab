import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'ՔիմԼաբ · ХимЛаб — Виртуальная химическая лаборатория',description:'Опыты по органической и неорганической химии на русском и армянском.'};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="ru"><body>{children}</body></html>}
