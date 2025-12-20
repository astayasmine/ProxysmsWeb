import { createContext, useContext, type ReactNode } from "react";

export interface Injector {
  resolve<T>(token: string): T;
}

export const ContainerContext = createContext<Injector | null>(null);

interface ContainerProviderProps {
  children: ReactNode;
  injector: Injector;
}
export const ContainerProvider = ({ children, injector }: ContainerProviderProps) => {
  return (
    <ContainerContext.Provider value={injector}>
      {children}
    </ContainerContext.Provider>
  );
};

export const useContainer = (): Injector => {
  const context = useContext(ContainerContext);
  if (!context) {
    throw new Error("useContainer must be used within a ContainerProvider");
  }
  return context;
};

