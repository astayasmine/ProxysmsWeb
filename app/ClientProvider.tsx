"use client";

import { ContainerProvider } from "core";
import { container } from "./di/container";
import { ReactNode } from "react";

export default function ClientProvider({ children }: { children: ReactNode }) {
  return <ContainerProvider injector={container}>{children}</ContainerProvider>;
}

