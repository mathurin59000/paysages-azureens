import { Cormorant_Garamond, Lato } from "next/font/google";
import { Theme } from "@radix-ui/themes";
import Toaster from "@/app/components/ui/toaster";
import { TooltipProvider } from "@/app/components/ui/tooltip";
import { Toaster as Sonner } from '@/app/components/ui/sonner';
import { GoogleAnalytics } from "@next/third-parties/google";

import "@radix-ui/themes/styles.css";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const gaId = process.env.GOOGLE_ANALYTICS_ID ?? '';

  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Theme>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            {children}
          </TooltipProvider>
        </Theme>
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
};

export default RootLayout;
