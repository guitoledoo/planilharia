import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// Importações para o Rastreamento
import { GoogleAnalytics } from '@next/third-parties/google';
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Planilharia | Sistemas Inteligentes",
  description: "Transforme seu Google Drive em um Sistema de Gestão Poderoso.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={inter.className}>
        {children}

        
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'SEU_PIXEL_ID_AQUI'); /* Substitua pelo seu ID depois */
            fbq('track', 'PageView');
          `}
        </Script>

      </body>
      
      
      <GoogleAnalytics gaId="G-SEU_ID_AQUI"/> 
    </html>
  );
}