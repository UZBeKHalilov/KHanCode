import { Injectable, signal } from '@angular/core';
import { Algorithm } from '../models/algorithm.model';
import { ALGORITHMS } from '../data/algorithms.data';

@Injectable({
  providedIn: 'root'
})
export class AlgorithmService {
  private algorithms = signal<Algorithm[]>(ALGORITHMS);
  private completedAlgorithms = signal<Set<string>>(new Set());

  getAllAlgorithms() {
    return this.algorithms.asReadonly();
  }

  getAlgorithmById(id: string): Algorithm | undefined {
    return this.algorithms().find(algo => algo.id === id);
  }

  getAlgorithmsByCategory(category: string): Algorithm[] {
    return this.algorithms().filter(algo => algo.category === category);
  }

  getAlgorithmsByDifficulty(difficulty: string): Algorithm[] {
    return this.algorithms().filter(algo => algo.difficulty === difficulty);
  }

  markComplete(algorithmId: string): void {
    const completed = new Set(this.completedAlgorithms());
    completed.add(algorithmId);
    this.completedAlgorithms.set(completed);
    this.saveProgress();
  }

  isComplete(algorithmId: string): boolean {
    return this.completedAlgorithms().has(algorithmId);
  }

  getCompletedCount(): number {
    return this.completedAlgorithms().size;
  }

  getCompletedAlgorithms() {
    return this.completedAlgorithms.asReadonly();
  }

  private saveProgress(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('completedAlgorithms', 
        JSON.stringify(Array.from(this.completedAlgorithms())));
    }
  }

  loadProgress(): void {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('completedAlgorithms');
      if (saved) {
        this.completedAlgorithms.set(new Set(JSON.parse(saved)));
      }
    }
  }
}
