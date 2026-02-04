import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-code-editor',
  imports: [FormsModule],
  template: `
    <div class="editor-container">
      <div class="editor-header">
        <h3 class="editor-title">Code Editor</h3>
        <div class="editor-actions">
          <button (click)="onReset()" class="btn btn-secondary" title="Reset to starter code">
            Reset
          </button>
          <button (click)="onRun()" class="btn btn-primary" title="Run code">
            ▶ Run Code
          </button>
        </div>
      </div>

      <div class="editor-wrapper">
        <textarea
          [(ngModel)]="codeValue"
          (ngModelChange)="onCodeChange()"
          class="code-textarea"
          spellcheck="false"
          [placeholder]="placeholder()"
        ></textarea>
      </div>
    </div>
  `,
  styles: [`
    .editor-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #1e293b;
      border-radius: 0.5rem;
      border: 1px solid #334155;
      overflow: hidden;
    }

    .editor-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      background: #0f172a;
      border-bottom: 1px solid #334155;
    }

    .editor-title {
      margin: 0;
      font-size: 1rem;
      font-weight: 600;
      color: #f1f5f9;
    }

    .editor-actions {
      display: flex;
      gap: 0.5rem;
    }

    .btn {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 0.375rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      font-size: 0.875rem;
    }

    .btn-primary {
      background: #3b82f6;
      color: white;
    }

    .btn-primary:hover {
      background: #2563eb;
    }

    .btn-secondary {
      background: #334155;
      color: #cbd5e1;
    }

    .btn-secondary:hover {
      background: #475569;
    }

    .editor-wrapper {
      flex: 1;
      overflow: auto;
      padding: 1rem;
    }

    .code-textarea {
      width: 100%;
      height: 100%;
      min-height: 400px;
      background: transparent;
      border: none;
      color: #f1f5f9;
      font-family: 'Courier New', monospace;
      font-size: 0.875rem;
      line-height: 1.6;
      resize: none;
      outline: none;
      tab-size: 2;
    }

    .code-textarea::placeholder {
      color: #64748b;
    }
  `]
})
export class CodeEditorComponent {
  code = input.required<string>();
  placeholder = input<string>('// Write your code here...');
  
  codeChange = output<string>();
  run = output<void>();
  reset = output<void>();

  protected codeValue: string = '';

  ngOnInit(): void {
    this.codeValue = this.code();
  }

  ngOnChanges(): void {
    if (this.code() !== this.codeValue) {
      this.codeValue = this.code();
    }
  }

  protected onCodeChange(): void {
    this.codeChange.emit(this.codeValue);
  }

  protected onRun(): void {
    this.run.emit();
  }

  protected onReset(): void {
    this.reset.emit();
  }
}
