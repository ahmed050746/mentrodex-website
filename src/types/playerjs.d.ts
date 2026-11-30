export {};

declare global {
  type PlayerJsTimeUpdate = { seconds: number; duration: number };

  interface PlayerJsPlayer {
    on(event: "ended", callback: () => void): void;
    on(event: "play", callback: () => void): void;
    on(event: "ready", callback: () => void): void;
    on(event: "timeupdate", callback: (data: PlayerJsTimeUpdate) => void): void;
    on(event: string, callback: (...args: unknown[]) => void): void;
    off?(event: string, callback?: (...args: unknown[]) => void): void;
    mute?(): void;
    setVolume?(volume: number): void;
    unmute?(): void;
    play?(): void;
    getVolume?(callback: (volume: number) => void): void;
    getMuted?(callback: (muted: boolean) => void): void;
    supports?(kind: "method" | "event", name: string): boolean;
  }

  interface Window {
    playerjs?: {
      Player: new (iframe: HTMLIFrameElement | string) => PlayerJsPlayer;
      addEvent: (elem: EventTarget, type: string, handler: EventListener) => void;
    };
  }
}