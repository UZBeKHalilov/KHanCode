import { Injectable, signal } from '@angular/core';
import { VisualizationState } from '../models/visualization-state.model';

@Injectable({
  providedIn: 'root'
})
export class VisualizationService {
  private currentState = signal<VisualizationState>({
    nodes: [],
    edges: [],
    currentStep: 0,
    totalSteps: 0,
    highlights: [],
    message: ''
  });

  private playing = signal<boolean>(false);
  private speed = signal<number>(1); // 1x speed
  private playbackInterval: number | null = null;

  getState() {
    return this.currentState.asReadonly();
  }

  isPlaying() {
    return this.playing.asReadonly();
  }

  getSpeed() {
    return this.speed.asReadonly();
  }

  setState(state: VisualizationState): void {
    this.currentState.set(state);
  }

  play(): void {
    if (this.playing()) return;
    
    this.playing.set(true);
    const baseDelay = 1000; // 1 second base
    const delay = baseDelay / this.speed();

    this.playbackInterval = window.setInterval(() => {
      this.stepForward();
      
      const state = this.currentState();
      if (state.currentStep >= state.totalSteps) {
        this.pause();
      }
    }, delay);
  }

  pause(): void {
    this.playing.set(false);
    if (this.playbackInterval !== null) {
      clearInterval(this.playbackInterval);
      this.playbackInterval = null;
    }
  }

  stepForward(): void {
    const state = this.currentState();
    if (state.currentStep < state.totalSteps) {
      this.currentState.update(s => ({
        ...s,
        currentStep: s.currentStep + 1
      }));
    }
  }

  stepBackward(): void {
    const state = this.currentState();
    if (state.currentStep > 0) {
      this.currentState.update(s => ({
        ...s,
        currentStep: s.currentStep - 1
      }));
    }
  }

  reset(): void {
    this.pause();
    this.currentState.update(s => ({
      ...s,
      currentStep: 0
    }));
  }

  setSpeed(speed: number): void {
    const wasPlaying = this.playing();
    if (wasPlaying) {
      this.pause();
    }
    
    this.speed.set(Math.max(0.25, Math.min(4, speed)));
    
    if (wasPlaying) {
      this.play();
    }
  }

  generateVisualizationFromArray(arr: unknown[]): VisualizationState {
    return {
      nodes: arr.map((value, index) => ({
        id: `node-${index}`,
        value,
        x: index * 60 + 30,
        y: 50,
        state: 'default'
      })),
      edges: [],
      currentStep: 0,
      totalSteps: 1,
      highlights: [],
      message: 'Array visualization'
    };
  }

  generateVisualizationFromList(head: unknown): VisualizationState {
    const nodes = [];
    const edges = [];
    let current: Record<string, unknown> | null = head as Record<string, unknown>;
    let index = 0;

    while (current && current['value'] !== undefined) {
      nodes.push({
        id: `node-${index}`,
        value: current['value'],
        x: index * 100 + 50,
        y: 50,
        state: 'default' as const
      });

      if (current['next']) {
        edges.push({
          from: `node-${index}`,
          to: `node-${index + 1}`,
          state: 'default' as const
        });
      }

      current = current['next'] as Record<string, unknown> | null;
      index++;
    }

    return {
      nodes,
      edges,
      currentStep: 0,
      totalSteps: 1,
      highlights: [],
      message: 'Linked list visualization'
    };
  }

  clear(): void {
    this.pause();
    this.currentState.set({
      nodes: [],
      edges: [],
      currentStep: 0,
      totalSteps: 0,
      highlights: [],
      message: ''
    });
  }
}
