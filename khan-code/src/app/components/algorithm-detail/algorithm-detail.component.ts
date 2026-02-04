import { Component, inject, signal, computed, effect } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AlgorithmService } from '../../services/algorithm.service';
import { CodeRunnerService } from '../../services/code-runner.service';
import { StorageService } from '../../services/storage.service';
import { VisualizationService } from '../../services/visualization.service';
import { CodeEditorComponent } from '../code-editor/code-editor.component';
import { TestResultsComponent } from '../test-results/test-results.component';
import { VisualizationCanvasComponent } from '../visualization-canvas/visualization-canvas.component';
import { Algorithm } from '../../models/algorithm.model';
import { TestResult } from '../../models/test-result.model';

@Component({
  selector: 'app-algorithm-detail',
  imports: [
    CommonModule,
    CodeEditorComponent,
    TestResultsComponent,
    VisualizationCanvasComponent
  ],
  template: `
    @if (algorithm()) {
      <div class="detail-container">
        <div class="detail-layout">
          <!-- Left Panel: Description -->
          <aside class="description-panel">
            <div class="panel-content">
              <div class="algorithm-header">
                <h1 class="algorithm-title">{{ algorithm()!.title }}</h1>
                <div class="algorithm-badges">
                  <span class="badge" [class]="'badge-' + algorithm()!.difficulty.toLowerCase()">
                    {{ algorithm()!.difficulty }}
                  </span>
                  <span class="badge badge-category">
                    {{ algorithm()!.category }}
                  </span>
                </div>
              </div>

              <section class="section">
                <h2 class="section-title">Description</h2>
                <p class="description-text">{{ algorithm()!.description }}</p>
              </section>

              <section class="section">
                <h2 class="section-title">Complexity</h2>
                <div class="complexity-grid">
                  <div class="complexity-item">
                    <span class="complexity-label">Time:</span>
                    <code class="complexity-value">{{ algorithm()!.timeComplexity }}</code>
                  </div>
                  <div class="complexity-item">
                    <span class="complexity-label">Space:</span>
                    <code class="complexity-value">{{ algorithm()!.spaceComplexity }}</code>
                  </div>
                </div>
              </section>

              @if (algorithm()!.examples.length > 0) {
                <section class="section">
                  <h2 class="section-title">Examples</h2>
                  @for (example of algorithm()!.examples; track $index) {
                    <div class="example-card">
                      <div class="example-row">
                        <span class="example-label">Input:</span>
                        <code class="example-code">{{ example.input }}</code>
                      </div>
                      <div class="example-row">
                        <span class="example-label">Output:</span>
                        <code class="example-code">{{ example.output }}</code>
                      </div>
                      <p class="example-explanation">{{ example.explanation }}</p>
                    </div>
                  }
                </section>
              }

              @if (algorithm()!.hints.length > 0) {
                <section class="section">
                  <h2 class="section-title">Hints</h2>
                  <ul class="hints-list">
                    @for (hint of algorithm()!.hints; track $index) {
                      <li class="hint-item">{{ hint }}</li>
                    }
                  </ul>
                </section>
              }
            </div>
          </aside>

          <!-- Middle Panel: Code Editor -->
          <main class="editor-panel">
            <div class="panel-content">
              <app-code-editor
                [code]="currentCode()"
                (codeChange)="onCodeChange($event)"
                (run)="onRunCode()"
                (reset)="onResetCode()"
              />
              
              @if (testResults().length > 0) {
                <div class="test-results-section">
                  <app-test-results [results]="testResults()" />
                </div>
              }
            </div>
          </main>

          <!-- Right Panel: Visualization -->
          <aside class="visualization-panel">
            <div class="panel-content">
              <app-visualization-canvas />
            </div>
          </aside>
        </div>
      </div>
    } @else {
      <div class="loading-container">
        <p>Algorithm not found</p>
        <button (click)="goBack()" class="btn-back">← Back to Algorithms</button>
      </div>
    }
  `,
  styles: [`
    .detail-container {
      height: calc(100vh - 64px);
      overflow: hidden;
    }

    .detail-layout {
      display: grid;
      grid-template-columns: 300px 1fr 350px;
      height: 100%;
      gap: 1px;
      background: #0f172a;
    }

    .description-panel,
    .editor-panel,
    .visualization-panel {
      background: #0f172a;
      overflow-y: auto;
    }

    .panel-content {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .description-panel .panel-content {
      padding: 2rem;
    }

    .editor-panel .panel-content {
      padding: 1rem;
      gap: 1rem;
    }

    .visualization-panel .panel-content {
      padding: 1rem;
    }

    .algorithm-header {
      margin-bottom: 2rem;
    }

    .algorithm-title {
      font-size: 1.75rem;
      font-weight: bold;
      color: #f1f5f9;
      margin-bottom: 0.75rem;
    }

    .algorithm-badges {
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

    .section {
      margin-bottom: 2rem;
    }

    .section-title {
      font-size: 1.125rem;
      font-weight: 600;
      color: #f1f5f9;
      margin-bottom: 0.75rem;
    }

    .description-text {
      color: #cbd5e1;
      line-height: 1.6;
      white-space: pre-line;
    }

    .complexity-grid {
      display: grid;
      gap: 0.75rem;
    }

    .complexity-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem;
      background: #1e293b;
      border-radius: 0.375rem;
      border: 1px solid #334155;
    }

    .complexity-label {
      color: #94a3b8;
      font-weight: 500;
    }

    .complexity-value {
      color: #3b82f6;
      font-family: monospace;
      font-size: 0.875rem;
    }

    .example-card {
      padding: 1rem;
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 0.375rem;
      margin-bottom: 0.75rem;
    }

    .example-row {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 0.5rem;
      align-items: flex-start;
    }

    .example-label {
      color: #94a3b8;
      font-weight: 500;
      min-width: 60px;
      font-size: 0.875rem;
    }

    .example-code {
      color: #cbd5e1;
      font-family: monospace;
      font-size: 0.875rem;
      flex: 1;
    }

    .example-explanation {
      color: #94a3b8;
      font-size: 0.875rem;
      margin: 0.5rem 0 0 0;
      padding-top: 0.5rem;
      border-top: 1px solid #334155;
    }

    .hints-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .hint-item {
      padding: 0.75rem 1rem;
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 0.375rem;
      color: #cbd5e1;
      margin-bottom: 0.5rem;
      position: relative;
      padding-left: 2.5rem;
    }

    .hint-item::before {
      content: '💡';
      position: absolute;
      left: 1rem;
      top: 0.75rem;
    }

    .test-results-section {
      flex: 1;
      min-height: 200px;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: calc(100vh - 64px);
      color: #94a3b8;
      gap: 1rem;
    }

    .btn-back {
      padding: 0.75rem 1.5rem;
      background: #3b82f6;
      color: white;
      border: none;
      border-radius: 0.375rem;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s;
    }

    .btn-back:hover {
      background: #2563eb;
    }

    @media (max-width: 1200px) {
      .detail-layout {
        grid-template-columns: 1fr;
        grid-template-rows: auto 1fr auto;
      }

      .description-panel,
      .visualization-panel {
        max-height: 400px;
      }
    }
  `]
})
export class AlgorithmDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private algorithmService = inject(AlgorithmService);
  private codeRunnerService = inject(CodeRunnerService);
  private storageService = inject(StorageService);
  private visualizationService = inject(VisualizationService);

  protected algorithm = signal<Algorithm | null>(null);
  protected currentCode = signal<string>('');
  protected testResults = signal<TestResult[]>([]);

  constructor() {
    // Load algorithm when route changes
    effect(() => {
      const id = this.route.snapshot.paramMap.get('id');
      if (id) {
        this.loadAlgorithm(id);
      }
    }, { allowSignalWrites: true });
  }

  private loadAlgorithm(id: string): void {
    const algo = this.algorithmService.getAlgorithmById(id);
    if (algo) {
      this.algorithm.set(algo);
      
      // Load saved code or use starter code
      const savedCode = this.storageService.getUserCode(id);
      this.currentCode.set(savedCode || algo.starterCode);
      
      // Save as last viewed
      this.storageService.saveLastViewed(id);
      
      // Clear previous test results and visualization
      this.testResults.set([]);
      this.visualizationService.clear();
    } else {
      this.algorithm.set(null);
    }
  }

  protected onCodeChange(code: string): void {
    this.currentCode.set(code);
    const algo = this.algorithm();
    if (algo) {
      this.storageService.saveUserCode(algo.id, code);
    }
  }

  protected async onRunCode(): Promise<void> {
    const algo = this.algorithm();
    if (!algo) return;

    try {
      const results = await this.codeRunnerService.runCode(
        this.currentCode(),
        algo.testCases
      );
      
      this.testResults.set(results);
      
      // Mark as complete if all tests pass
      const allPassed = results.every(r => r.passed);
      if (allPassed) {
        this.algorithmService.markComplete(algo.id);
      }
      
      // Generate simple visualization
      this.generateVisualization(results);
    } catch (error) {
      console.error('Error running code:', error);
    }
  }

  protected onResetCode(): void {
    const algo = this.algorithm();
    if (algo) {
      this.currentCode.set(algo.starterCode);
      this.storageService.clearUserCode(algo.id);
      this.testResults.set([]);
      this.visualizationService.clear();
    }
  }

  private generateVisualization(results: TestResult[]): void {
    // Simple visualization based on first successful test
    const firstSuccess = results.find(r => r.passed);
    if (!firstSuccess) return;

    if (Array.isArray(firstSuccess.actual)) {
      const vizState = this.visualizationService.generateVisualizationFromArray(
        firstSuccess.actual
      );
      this.visualizationService.setState(vizState);
    }
  }

  protected goBack(): void {
    this.router.navigate(['/algorithms']);
  }
}
