export interface MessageSendRepository {
    sendMessage(address: string, body: string): Promise<void>;
  }
  
