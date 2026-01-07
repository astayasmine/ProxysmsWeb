// (Limite d'erreur React pour l'interface utilisateur « introuvable »)
"use client";

import ClientProvider from "./ClientProvider";

export default function NotFound() {
  return (
    <ClientProvider>
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>404 - Page non trouvée</h1>
        <p>Désolé, la page que vous recherchez n'existe pas.</p>
      </div>
    </ClientProvider>
  );
}
