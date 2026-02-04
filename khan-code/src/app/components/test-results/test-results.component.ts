import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestResult } from '../../models/test-result.model';

@Component({
  selector: 'app-test-results',
  imports: [CommonModule],
  template: `
    <div class="results-container">
      <div class="results-header">
        <h3 class="results-title">Test Results</h3>
        @if (results().length > 0) {
          <span class="results-summary">
            {{ passedCount() }}/{{ results().length }} passed
          </span>
        }
      </div>

      <div class="results-list">
        @if (results().length === 0) {
          <div class="empty-state">
            <p>Run your code to see test results</p>
          </div>
        }

        @for (result of results(); track result.testNumber) {
          <div class="result-item" [class.passed]="result.passed" [class.failed]="!result.passed">
            <div class="result-header">
              <span class="result-icon">{{ result.passed ? '✓' : '✗' }}</span>
              <span class="result-title">Test {{ result.testNumber }}: {{ result.description }}</span>
              <span class="result-time">{{ result.executionTime.toFixed(2) }}ms</span>
            </div>

            <div class="result-details">
              <div class="detail-row">
                <span class="detail-label">Input:</span>
                <code class="detail-value">{{ formatValue(result.input) }}</code>
              </div>
              <div class="detail-row">
                <span class="detail-label">Expected:</span>
                <code class="detail-value">{{ formatValue(result.expected) }}</code>
              </div>
              <div class="detail-row">
                <span class="detail-label">Actual:</span>
                <code class="detail-value">{{ formatValue(result.actual) }}</code>
              </div>

              @if (result.error) {
                <div class="error-message">
                  <strong>Error:</strong> {{ result.error }}
                </div>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .results-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #1e293b;
      border-radius: 0.5rem;
      border: 1px solid #334155;
      overflow: hidden;
    }

    .results-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      background: #0f172a;
      border-bottom: 1px solid #334155;
    }

    .results-title {
      margin: 0;
      font-size: 1rem;
      font-weight: 600;
      color: #f1f5f9;
    }

    .results-summary {
      font-size: 0.875rem;
      color: #94a3b8;
    }

    .results-list {
      flex: 1;
      overflow-y: auto;
      padding: 1rem;
    }

    .empty-state {
      text-align: center;
      padding: 2rem;
      color: #64748b;
    }

    .result-item {
      margin-bottom: 1rem;
      border: 1px solid #334155;
      border-radius: 0.375rem;
      overflow: hidden;
    }

    .result-item.passed {
      border-color: #10b981;
    }

    .result-item.failed {
      border-color: #ef4444;
    }

    .result-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      background: #0f172a;
    }

    .result-item.passed .result-header {
      background: rgba(16, 185, 129, 0.1);
    }

    .result-item.failed .result-header {
      background: rgba(239, 68, 68, 0.1);
    }

    .result-icon {
      font-size: 1.25rem;
    }

    .result-item.passed .result-icon {
      color: #10b981;
    }

    .result-item.failed .result-icon {
      color: #ef4444;
    }

    .result-title {
      flex: 1;
      color: #f1f5f9;
      font-weight: 500;
      font-size: 0.875rem;
    }

    .result-time {
      color: #64748b;
      font-size: 0.75rem;
      font-family: monospace;
    }

    .result-details {
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .detail-row {
      display: flex;
      gap: 0.5rem;
      font-size: 0.875rem;
    }

    .detail-label {
      color: #94a3b8;
      font-weight: 500;
      min-width: 80px;
    }

    .detail-value {
      color: #cbd5e1;
      font-family: monospace;
      background: #0f172a;
      padding: 0.25rem 0.5rem;
      border-radius: 0.25rem;
      flex: 1;
      overflow-x: auto;
    }

    .error-message {
      margin-top: 0.5rem;
      padding: 0.75rem;
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid #ef4444;
      border-radius: 0.375rem;
      color: #fca5a5;
      font-size: 0.875rem;
    }

    .error-message strong {
      color: #ef4444;
    }
  `]
})
export class TestResultsComponent {
  results = input.required<TestResult[]>();

  protected passedCount(): number {
    return this.results().filter(r => r.passed).length;
  }

  protected formatValue(value: unknown): string {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (typeof value === 'string') return `"${value}"`;
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
  }
}
