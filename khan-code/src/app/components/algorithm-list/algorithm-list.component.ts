import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlgorithmService } from '../../services/algorithm.service';
import { Algorithm, AlgorithmCategory, AlgorithmDifficulty } from '../../models/algorithm.model';

@Component({
  selector: 'app-algorithm-list',
  imports: [RouterLink, CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="header-section">
        <h1 class="title">Algorithm Challenges</h1>
        <p class="subtitle">Master data structures and algorithms through interactive visualizations</p>
      </div>

      <div class="filters">
        <div class="search-box">
          <input
            type="text"
            [(ngModel)]="searchTerm"
            (input)="onSearchChange()"
            placeholder="Search algorithms..."
            class="search-input"
          />
        </div>

        <div class="filter-group">
          <label class="filter-label">Difficulty:</label>
          <select [(ngModel)]="selectedDifficulty" (change)="onFilterChange()" class="filter-select">
            <option value="">All</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div class="filter-group">
          <label class="filter-label">Category:</label>
          <select [(ngModel)]="selectedCategory" (change)="onFilterChange()" class="filter-select">
            <option value="">All</option>
            <option value="Core Structures">Core Structures</option>
            <option value="Trees & Recursion">Trees & Recursion</option>
            <option value="Sorting & Searching">Sorting & Searching</option>
            <option value="Graphs & Pathfinding">Graphs & Pathfinding</option>
          </select>
        </div>
      </div>

      @for (category of categories; track category) {
        @if (getAlgorithmsByCategory(category).length > 0) {
          <section class="category-section">
            <h2 class="category-title">{{ category }}</h2>
            <div class="algorithm-grid">
              @for (algorithm of getAlgorithmsByCategory(category); track algorithm.id) {
                <a [routerLink]="['/algorithms', algorithm.id]" class="algorithm-card">
                  <div class="card-header">
                    <h3 class="card-title">{{ algorithm.title }}</h3>
                    @if (isComplete(algorithm.id)) {
                      <span class="completion-badge">✓</span>
                    }
                  </div>
                  
                  <div class="card-badges">
                    <span class="badge" [class]="'badge-' + algorithm.difficulty.toLowerCase()">
                      {{ algorithm.difficulty }}
                    </span>
                    <span class="badge badge-category">
                      {{ algorithm.category }}
                    </span>
                  </div>

                  <p class="card-description">{{ getShortDescription(algorithm.description) }}</p>

                  <div class="card-footer">
                    <span class="complexity">Time: {{ algorithm.timeComplexity }}</span>
                    <span class="complexity">Space: {{ algorithm.spaceComplexity }}</span>
                  </div>
                </a>
              }
            </div>
          </section>
        }
      }

      @if (filteredAlgorithms().length === 0) {
        <div class="no-results">
          <p>No algorithms found matching your criteria.</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 2rem 1rem;
    }

    .header-section {
      text-align: center;
      margin-bottom: 3rem;
    }

    .title {
      font-size: 2.5rem;
      font-weight: bold;
      color: #f1f5f9;
      margin-bottom: 0.5rem;
    }

    .subtitle {
      font-size: 1.125rem;
      color: #94a3b8;
    }

    .filters {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 2rem;
      padding: 1.5rem;
      background: #1e293b;
      border-radius: 0.5rem;
      border: 1px solid #334155;
    }

    .search-box {
      flex: 1;
      min-width: 250px;
    }

    .search-input {
      width: 100%;
      padding: 0.75rem 1rem;
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 0.375rem;
      color: #f1f5f9;
      font-size: 1rem;
    }

    .search-input:focus {
      outline: none;
      border-color: #3b82f6;
    }

    .filter-group {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .filter-label {
      color: #cbd5e1;
      font-weight: 500;
      font-size: 0.875rem;
    }

    .filter-select {
      padding: 0.75rem 1rem;
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 0.375rem;
      color: #f1f5f9;
      font-size: 1rem;
      cursor: pointer;
    }

    .filter-select:focus {
      outline: none;
      border-color: #3b82f6;
    }

    .category-section {
      margin-bottom: 3rem;
    }

    .category-title {
      font-size: 1.75rem;
      font-weight: 600;
      color: #f1f5f9;
      margin-bottom: 1.5rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #334155;
    }

    .algorithm-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.5rem;
    }

    .algorithm-card {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 0.5rem;
      padding: 1.5rem;
      text-decoration: none;
      transition: all 0.2s;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .algorithm-card:hover {
      border-color: #3b82f6;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 0.5rem;
    }

    .card-title {
      font-size: 1.25rem;
      font-weight: 600;
      color: #f1f5f9;
      margin: 0;
    }

    .completion-badge {
      background: #10b981;
      color: white;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.875rem;
      flex-shrink: 0;
    }

    .card-badges {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .badge {
      padding: 0.25rem 0.75rem;
      border-radius: 0.25rem;
      font-size: 0.75rem;
      font-weight: 500;
    }

    .badge-easy {
      background: #10b981;
      color: white;
    }

    .badge-medium {
      background: #f59e0b;
      color: white;
    }

    .badge-hard {
      background: #ef4444;
      color: white;
    }

    .badge-category {
      background: #334155;
      color: #cbd5e1;
    }

    .card-description {
      color: #94a3b8;
      font-size: 0.875rem;
      line-height: 1.5;
      margin: 0;
      flex: 1;
    }

    .card-footer {
      display: flex;
      gap: 1rem;
      padding-top: 0.75rem;
      border-top: 1px solid #334155;
    }

    .complexity {
      color: #64748b;
      font-size: 0.75rem;
      font-family: monospace;
    }

    .no-results {
      text-align: center;
      padding: 4rem 2rem;
      color: #94a3b8;
      font-size: 1.125rem;
    }

    @media (max-width: 768px) {
      .title {
        font-size: 2rem;
      }

      .filters {
        flex-direction: column;
      }

      .search-box,
      .filter-group {
        width: 100%;
      }

      .algorithm-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AlgorithmListComponent {
  private algorithmService = inject(AlgorithmService);

  protected searchTerm = signal('');
  protected selectedDifficulty = signal('');
  protected selectedCategory = signal('');

  protected categories: AlgorithmCategory[] = [
    'Core Structures',
    'Trees & Recursion',
    'Sorting & Searching',
    'Graphs & Pathfinding'
  ];

  protected filteredAlgorithms = computed(() => {
    let algorithms = this.algorithmService.getAllAlgorithms()();
    
    const search = this.searchTerm().toLowerCase();
    if (search) {
      algorithms = algorithms.filter(algo =>
        algo.title.toLowerCase().includes(search) ||
        algo.description.toLowerCase().includes(search)
      );
    }

    const difficulty = this.selectedDifficulty();
    if (difficulty) {
      algorithms = algorithms.filter(algo => algo.difficulty === difficulty);
    }

    const category = this.selectedCategory();
    if (category) {
      algorithms = algorithms.filter(algo => algo.category === category);
    }

    return algorithms;
  });

  protected getAlgorithmsByCategory(category: AlgorithmCategory): Algorithm[] {
    return this.filteredAlgorithms().filter(algo => algo.category === category);
  }

  protected isComplete(algorithmId: string): boolean {
    return this.algorithmService.isComplete(algorithmId);
  }

  protected getShortDescription(description: string): string {
    const firstLine = description.split('\n')[0];
    return firstLine.length > 120 ? firstLine.substring(0, 120) + '...' : firstLine;
  }

  protected onSearchChange(): void {
    // Trigger computed signal update
  }

  protected onFilterChange(): void {
    // Trigger computed signal update
  }
}
