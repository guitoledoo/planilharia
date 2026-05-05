"use client";

import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Home() {

  /**
   * Lógica de Checkout e Rastreamento
   * Centralizada para facilitar futuras manutenções.
   */
  const handleCheckout = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    // Dispara evento do Pixel se estiver disponível
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'InitiateCheckout');
    }

    // Redirecionamento (Substitua pelo link real da Hotmart/Kiwify)
    window.location.href = "https://pay.hotmart.com/SEU_LINK_AQUI";
  };

  return (
    <div className="bg-teal-planilharia text-white font-sans min-h-screen selection:bg-yellow-planilharia selection:text-teal-900">

      {/* --- HEADER --- */}
      <header className="p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <img
            src="/logo.jpeg"
            alt="Logo Planilharia"
            className="h-10 w-10 rounded-full"
          />
          <span className="font-bold text-xl tracking-tight">planilharia</span>
        </div>
        <nav>
          <a
            href="#oferta"
            className="border border-[#E7EC82] px-4 py-2 rounded-lg text-sm hover:bg-[#E7EC82] hover:text-[#012A36] transition-all duration-300"
          >
            Falar com Especialista
          </a>
        </nav>
      </header>

      {/* --- HERO SECTION --- */}
      <main className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center overflow-hidden">
        
        {/* Texto e Call to Action */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">
            Transforme seu <span className="text-yellow-planilharia">Google Drive</span> em um Sistema de Gestão Poderoso.
          </h1>
          <p className="text-lg text-gray-300 max-w-md">
            Sistemas automatizados via Google Apps Script. Tenha o controle total da sua empresa sem mensalidades abusivas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleCheckout}
              className="block w-full bg-yellow-planilharia text-[#012A36] text-center py-5 rounded-xl font-bold text-xl uppercase hover:scale-105 transition-transform shadow-lg active:scale-95"
            >
              Quero Meu Sistema Agora
            </button>
          </div>
        </motion.div>

        {/* Visual e Mockup */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -top-4 -left-4 w-72 h-72 bg-[#E7EC82] opacity-10 rounded-full blur-3xl"></div>
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm shadow-2xl">
            <Image
              src="/Cores.jpeg"
              alt="Preview do Sistema de Gestão"
              width={800}
              height={600}
              className="rounded-xl shadow-inner w-full h-auto"
              priority
            />
          </div>
        </motion.div>
      </main>

      {/* --- SEÇÃO DE DEPOIMENTOS --- */}
      <section className="py-24 bg-teal-planilharia">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-yellow-planilharia mb-16">
            O que estão falando <br /> da <span className="text-white">planilharia</span> por aí?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {/* Card 1 */}
            <div className="bg-yellow-planilharia text-[#012A36] p-8 rounded-xl shadow-2xl transform hover:-translate-y-2 transition duration-300 flex flex-col justify-between">
              <p className="text-xl font-medium mb-8 italic">
                "Antes eu perdia horas lançando dados, agora o script faz tudo sozinho."
              </p>
              <h4 className="font-bold border-t border-[#012A36]/10 pt-4">Roberto Almeida</h4>
            </div>

            {/* Card 2 */}
            <div className="bg-yellow-planilharia text-[#012A36] p-8 rounded-xl shadow-2xl transform hover:-translate-y-2 transition duration-300 flex flex-col justify-between">
              <p className="text-xl font-medium mb-8 italic">
                "Com o tutorial foi só clicar e a cópia já foi pro meu Drive. Genial."
              </p>
              <h4 className="font-bold border-t border-[#012A36]/10 pt-4">Mariana Costa</h4>
            </div>

            {/* Card 3 */}
            <div className="bg-yellow-planilharia text-[#012A36] p-8 rounded-xl shadow-2xl transform hover:-translate-y-2 transition duration-300 flex flex-col justify-between">
              <p className="text-xl font-medium mb-8 italic">
                "Interface inacreditável dentro do Sheets. Roda leve e rápido."
              </p>
              <h4 className="font-bold border-t border-[#012A36]/10 pt-4">Paulo Mendes</h4>
            </div>
          </div>
        </div>
      </section>

      {/* --- SEÇÃO DE FAQ --- */}
      <section className="py-24 bg-[#043B4D]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-12 text-center text-yellow-planilharia">
            Dúvidas Frequentes
          </h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border border-[#E7EC82]/20 rounded-lg px-4 bg-teal-900/30">
              <AccordionTrigger className="text-white font-semibold hover:no-underline">
                Preciso saber programar?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 leading-relaxed">
                Não! O sistema já vem 100% configurado para uso imediato. Você recebe o acesso e faz a cópia direto para o seu Drive.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border border-[#E7EC82]/20 rounded-lg px-4 bg-teal-900/30">
              <AccordionTrigger className="text-white font-semibold hover:no-underline">
                Funciona no celular?
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 leading-relaxed">
                Sim, você pode gerenciar tudo através do aplicativo oficial e gratuito do Google Planilhas.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 border-t border-white/10 text-center text-gray-500 text-xs flex flex-col gap-2">
        <p>CNPJ: 00.000.000/0001-00 | Guarapuava - PR</p>
        <p>&copy; 2026 Planilharia. Todos os direitos reservados.</p>
      </footer>

      {/* --- BOTÃO FLUTUANTE DO WHATSAPP --- */}
      <motion.a
        href="https://wa.me/5542999999999" // Coloque seu número aqui
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-6 right-6 z-50 bg-green-500 p-4 rounded-full shadow-2xl flex items-center justify-center text-white"
      >
        {/* Animação de pulsação externa */}
        <motion.span
          animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-green-500 rounded-full"
        />
        
        <svg className="w-8 h-8 relative z-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
        </svg>
      </motion.a>

    </div>
  );
}