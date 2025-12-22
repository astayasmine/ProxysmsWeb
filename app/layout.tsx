"use client";

import { ContainerProvider } from "core";
import { container } from "./di/container";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <ContainerProvider injector={container}>
          {children}
        </ContainerProvider>
      </body>
    </html>
  );
}




/*"use client";
import { ContainerProvider } from "core";
import { container } from "./di/container";
import ConversationLayout from "./conversations/ConversationLayout"; 
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <ContainerProvider injector={container}>
        <ConversationLayout>  
            {children}
        </ConversationLayout>
        </ContainerProvider>
      </body>
    </html>
  );
}
*/