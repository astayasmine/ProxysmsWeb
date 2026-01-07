import { useState } from "react";

export class StartNewConversationHook {
  useInit() {
    const [number, setNumber] = useState("");
    const [loading] = useState(false);
    
    return {
      number,
      loading,
      setNumber,
    };
  }
}
