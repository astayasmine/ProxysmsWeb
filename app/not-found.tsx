"use client";

export default function NotFound() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>404 - Page non trouvée</h1>
      <p>Désolé, la page que vous recherchez n'existe pas.</p>
    </div>
  );
}


/*"use client"; 

import { ContainerProvider } from "core";
import { container } from "./di/container";

export default function NotFound() {
  return (
    <ContainerProvider injector={container}>
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>404 - Page non trouvée</h1>
        <p>Désolé, la page que vous recherchez n'existe pas.</p>
      </div>
    </ContainerProvider>
  );
}*/