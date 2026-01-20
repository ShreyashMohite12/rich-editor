export class CollabChannel {
  private channel: BroadcastChannel;

  constructor(name = 'rich-editor-collab') {
    this.channel = new BroadcastChannel(name);
  }

  onMessage(handler: (html: string) => void) {
    this.channel.onmessage = (ev) => {
      if (typeof ev.data === 'string') handler(ev.data);
    };
  }

  send(html: string) {
    this.channel.postMessage(html);
  }

  close() {
    this.channel.close();
  }
}