import { ConnectionStatus, DirectLine } from "botframework-directlinejs";

export interface ChatServiceConfig {
  secret?: string;
  token?: string;
  domain?: string;
  webSocket?: boolean;
}

class ChatService {
  private directLine: DirectLine | null = null;

  initialize(config: ChatServiceConfig) {
    if (this.directLine) {
      return;
    }

    this.directLine = new DirectLine({
      secret: config.secret,
      token: config.token,
      domain: config.domain,
      webSocket: config.webSocket,
    });
  }

  sendMessage(text: string, from: { id: string; name?: string }) {
    if (!this.directLine) {
      throw new Error("ChatService not initialized");
    }

    return this.directLine
      .postActivity({
        from,
        type: "message",
        text,
      })
      .subscribe(
        (id) => console.log("Posted activity, assigned ID ", id),
        (error) => console.log("Error posting activity", error),
      );
  }

  onActivity(callback: (activity: any) => void) {
    if (!this.directLine) {
      return;
    }

    return this.directLine.activity$.subscribe((activity) => {
      callback(activity);
    });
  }

  onConnectionStatus(callback: (status: ConnectionStatus) => void) {
    if (!this.directLine) {
      return;
    }

    return this.directLine.connectionStatus$.subscribe((connectionStatus) => {
      callback(connectionStatus);
    });
  }

  end() {
    if (this.directLine) {
      this.directLine.end();
      this.directLine = null;
    }
  }
}

export const chatService = new ChatService();
