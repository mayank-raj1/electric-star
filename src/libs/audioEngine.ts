export class AudioEngine {
  private context: AudioContext | null = null;
  private buffers: Map<number, AudioBuffer> = new Map();

  init() {
    if (!this.context) {
      this.context = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  async loadSound(id: number, url: string) {
    if (!this.context) return;
    try {
      const response = await fetch(url);
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await this.context.decodeAudioData(arrayBuffer);
      this.buffers.set(id, audioBuffer);
    } catch (err) {
      console.error(`Failed to load sound for pad ${id}:`, err);
    }
  }

  play(id: number) {
    if (!this.context) return;
    const buffer = this.buffers.get(id);
    if (!buffer) return;

    const source = this.context.createBufferSource();
    source.buffer = buffer;
    source.connect(this.context.destination);
    source.start(0);
  }
}

export const engine = typeof window !== 'undefined' ? new AudioEngine() : null;
