/**
 * Audio Controller for Speed and Pitch manipulation
 */

export class AudioController {
  private audioElement: HTMLMediaElement | null = null;
  private initialized = false;

  constructor() {
    this.findAudioElement();
  }

  /**
   * Find the audio element in the DOM
   */
  private findAudioElement(): void {
    // Try to find the audio element
    const audio = document.querySelector('audio');
    if (audio) {
      this.audioElement = audio;
      this.initialized = true;
      console.log('[Speed & Pitch] Audio element found');
    } else {
      console.warn('[Speed & Pitch] Audio element not found yet, will retry');
      // Retry after a short delay
      setTimeout(() => this.findAudioElement(), 1000);
    }
  }

  /**
   * Set the playback speed
   * @param speed - Speed multiplier (0.25 to 4.0)
   */
  setSpeed(speed: number): void {
    if (!this.audioElement) {
      console.warn('[Speed & Pitch] Audio element not available');
      return;
    }

    // Clamp speed between 0.25 and 4.0
    const clampedSpeed = Math.max(0.25, Math.min(4.0, speed));
    this.audioElement.playbackRate = clampedSpeed;
    // Removed console log to avoid spamming during throttled slider updates
    // console.log(`[Speed & Pitch] Speed set to ${clampedSpeed}x`);
  }

  /**
   * Set whether pitch should be preserved when changing speed
   * @param preserve - If true, pitch stays the same. If false, pitch changes with speed.
   */
  setPreservePitch(preserve: boolean): void {
    if (!this.audioElement) {
      console.warn('[Speed & Pitch] Audio element not available');
      return;
    }

    this.audioElement.preservesPitch = preserve;
    console.log(`[Speed & Pitch] Preserve pitch: ${preserve}`);
  }

  /**
   * Get current playback speed
   */
  getSpeed(): number {
    if (!this.audioElement) return 1.0;
    return this.audioElement.playbackRate;
  }

  /**
   * Get current preserve pitch setting
   */
  getPreservePitch(): boolean {
    if (!this.audioElement) return true;
    return this.audioElement.preservesPitch;
  }

  /**
   * Reset to default values
   */
  reset(): void {
    this.setSpeed(1.0);
    this.setPreservePitch(true);
  }

  /**
   * Check if the controller is initialized
   */
  isReady(): boolean {
    return this.initialized && this.audioElement !== null;
  }
}

// Singleton instance
let controllerInstance: AudioController | null = null;

/**
 * Get the audio controller instance
 */
export function getAudioController(): AudioController {
  if (!controllerInstance) {
    controllerInstance = new AudioController();
  }
  return controllerInstance;
}
