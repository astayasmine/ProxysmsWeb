"use client";
import { ConversationUseCaseImpl } from "../../packages/domain/src/usecases/ConversationUseCaseImpl";
import { MessageUseCaseImpl } from "../../packages/domain/src/usecases/MessageUseCaseImpl";
import { MessageGetAllRepositoryImpl } from "data";
import { MessageSendRepositoryImpl } from "data";
import { ConversationGetAllRepositoryImpl } from "data";
import { ConversationListHook } from "uxui";
import { ConversationDetailHook } from "uxui";
import { StartNewConversationHook } from "uxui";
import type { Database } from "firebase/database";
import { getDatabase } from "firebase/database";
import { firebaseApp } from "../firebaseApp";
import { env } from "../config/env";

interface Injector {
  register<T>(token: string, factory: () => T, options?: { singleton?: boolean }): void;
  resolve<T>(token: string): T;
}

class AppContainer implements Injector {
  private registry = new Map<string, () => any>();
  private singletons = new Map<string, any>();

  register<T>(token: string, factory: () => T, options?: { singleton?: boolean }) {
    this.registry.set(token, () => {
      if (options?.singleton) {
        if (!this.singletons.has(token)) {
          this.singletons.set(token, factory());
        }
        return this.singletons.get(token);
      }
      return factory();
    });
  }

  resolve<T>(token: string): T {
    const resolver = this.registry.get(token);
    if (!resolver) {
      throw new Error(`Dependency not found: ${token}`);
    }
    return resolver();
  }
}

export const container = new AppContainer();


container.register<Database>(
  "rtdb",
  () => getDatabase(firebaseApp),
  { singleton: true }
);

container.register<string>(
  "phoneNumber",
  () => env.phoneNumber,
  { singleton: true }
);

container.register(
  "conversationGetAllRepository",
  () =>
    new ConversationGetAllRepositoryImpl({
      rtdb: container.resolve("rtdb"),
      phoneNumber: container.resolve("phoneNumber"),
    }),
  { singleton: true }
);

container.register(
  "messageGetAllRepository",
  () =>
    new MessageGetAllRepositoryImpl({
      rtdb: container.resolve("rtdb"),
      phoneNumber: container.resolve("phoneNumber"),
    }),
  { singleton: true }
);

container.register(
  "messageSendRepository",
  () => new MessageSendRepositoryImpl(),
  { singleton: true }
);

container.register(
  "conversationUseCase",
  () =>
    new ConversationUseCaseImpl({
      conversationGetAllRepo: container.resolve("conversationGetAllRepository"),
    }),
  { singleton: true }
);

container.register(
  "messageUseCase",
  () =>
    new MessageUseCaseImpl({
      messageGetAllRepo: container.resolve("messageGetAllRepository"),
      messageSendRepo: container.resolve("messageSendRepository"),
    }),
  { singleton: true }
);

container.register(
  "conversationListHook",
  () =>
    new ConversationListHook({
      conversationUseCase: container.resolve("conversationUseCase"),
    }),
  { singleton: true }
);

container.register(
  "conversationDetailHook",
  () =>
    new ConversationDetailHook({
      messageUseCase: container.resolve("messageUseCase"),
    }),
  { singleton: true }
);

container.register(
  "startNewConversationHook",
  () => new StartNewConversationHook(),
  { singleton: true }
);
