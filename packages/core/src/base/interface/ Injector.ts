export interface Injector {
    resolve<T>(key: string): T;
  }
  