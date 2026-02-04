import { Component, ElementRef, ViewChild, AfterViewInit, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VisualizationService } from '../../services/visualization.service';
import { VisualizationNode, VisualizationEdge } from '../../models/visualization-state.model';

@Component({
  selector: 'app-visualization-canvas',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="visualization-container">
      <div class="visualization-header">
        <h3 class="visualization-title">Visualization</h3>
      </div>

      <div class="canvas-wrapper">
        <canvas #canvas class="visualization-canvas"></canvas>
        
        @if (state().message) {
          <div class="message-overlay">
            {{ state().message }}
          </div>
        }
      </div>

      <div class="controls">
        <div class="playback-controls">
          <button (click)="onReset()" class="control-btn" title="Reset">
            ⏮
          </button>
          <button (click)="onStepBackward()" class="control-btn" title="Step backward">
            ⏪
          </button>
          @if (isPlaying()) {
            <button (click)="onPause()" class="control-btn control-btn-primary" title="Pause">
              ⏸
            </button>
          } @else {
            <button (click)="onPlay()" class="control-btn control-btn-primary" title="Play">
              ▶
            </button>
          }
          <button (click)="onStepForward()" class="control-btn" title="Step forward">
            ⏩
          </button>
        </div>

        <div class="speed-control">
          <label class="control-label">Speed:</label>
          <input
            type="range"
            [ngModel]="speed()"
            (ngModelChange)="onSpeedChange($event)"
            min="0.25"
            max="4"
            step="0.25"
            class="speed-slider"
          />
          <span class="speed-value">{{ speed() }}x</span>
        </div>

        <div class="step-indicator">
          <span>Step {{ state().currentStep }} / {{ state().totalSteps }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .visualization-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #1e293b;
      border-radius: 0.5rem;
      border: 1px solid #334155;
      overflow: hidden;
    }

    .visualization-header {
      padding: 1rem;
      background: #0f172a;
      border-bottom: 1px solid #334155;
    }

    .visualization-title {
      margin: 0;
      font-size: 1rem;
      font-weight: 600;
      color: #f1f5f9;
    }

    .canvas-wrapper {
      flex: 1;
      position: relative;
      overflow: hidden;
      background: #0f172a;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .visualization-canvas {
      max-width: 100%;
      max-height: 100%;
    }

    .message-overlay {
      position: absolute;
      top: 1rem;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(59, 130, 246, 0.9);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .controls {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      padding: 1rem;
      background: #0f172a;
      border-top: 1px solid #334155;
      flex-wrap: wrap;
    }

    .playback-controls {
      display: flex;
      gap: 0.5rem;
    }

    .control-btn {
      width: 36px;
      height: 36px;
      border: 1px solid #334155;
      background: #1e293b;
      color: #cbd5e1;
      border-radius: 0.375rem;
      cursor: pointer;
      transition: all 0.2s;
      font-size: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .control-btn:hover {
      background: #334155;
      border-color: #475569;
    }

    .control-btn-primary {
      background: #3b82f6;
      color: white;
      border-color: #3b82f6;
    }

    .control-btn-primary:hover {
      background: #2563eb;
      border-color: #2563eb;
    }

    .speed-control {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .control-label {
      color: #cbd5e1;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .speed-slider {
      width: 120px;
    }

    .speed-value {
      color: #cbd5e1;
      font-size: 0.875rem;
      font-family: monospace;
      min-width: 40px;
    }

    .step-indicator {
      color: #94a3b8;
      font-size: 0.875rem;
      margin-left: auto;
    }

    @media (max-width: 768px) {
      .controls {
        flex-direction: column;
        align-items: stretch;
      }

      .playback-controls {
        justify-content: center;
      }

      .speed-control {
        justify-content: space-between;
      }

      .step-indicator {
        text-align: center;
        margin-left: 0;
      }
    }
  `]
})
export class VisualizationCanvasComponent implements AfterViewInit {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  
  private visualizationService = inject(VisualizationService);
  private ctx: CanvasRenderingContext2D | null = null;

  protected state = this.visualizationService.getState();
  protected isPlaying = this.visualizationService.isPlaying();
  protected speed = this.visualizationService.getSpeed();

  constructor() {
    // Re-render when state changes
    effect(() => {
      const currentState = this.state();
      if (this.ctx) {
        this.render();
      }
    });
  }

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d');
    
    // Set canvas size
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
    
    this.render();
  }

  private resizeCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    const container = canvas.parentElement;
    if (container) {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight - 20; // Leave some margin
      this.render();
    }
  }

  private render(): void {
    if (!this.ctx) return;

    const canvas = this.canvasRef.nativeElement;
    const ctx = this.ctx;

    // Clear canvas
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const currentState = this.state();
    
    // Draw edges first (so they appear behind nodes)
    this.drawEdges(currentState.edges);
    
    // Draw nodes
    this.drawNodes(currentState.nodes);
  }

  private drawNodes(nodes: VisualizationNode[]): void {
    if (!this.ctx) return;
    const ctx = this.ctx;

    nodes.forEach(node => {
      const x = node.x || 0;
      const y = node.y || 0;
      const radius = 25;

      // Choose color based on state
      let fillColor = '#334155';
      let strokeColor = '#475569';
      let textColor = '#f1f5f9';

      switch (node.state) {
        case 'current':
          fillColor = '#fbbf24';
          strokeColor = '#f59e0b';
          textColor = '#000000';
          break;
        case 'comparing':
          fillColor = '#3b82f6';
          strokeColor = '#2563eb';
          break;
        case 'visited':
          fillColor = '#93c5fd';
          strokeColor = '#60a5fa';
          break;
        case 'final':
          fillColor = '#10b981';
          strokeColor = '#059669';
          break;
      }

      // Draw circle
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = fillColor;
      ctx.fill();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw value
      ctx.fillStyle = textColor;
      ctx.font = '14px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(node.value), x, y);
    });
  }

  private drawEdges(edges: VisualizationEdge[]): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const state = this.state();

    edges.forEach(edge => {
      const fromNode = state.nodes.find(n => n.id === edge.from);
      const toNode = state.nodes.find(n => n.id === edge.to);

      if (!fromNode || !toNode) return;

      const fromX = fromNode.x || 0;
      const fromY = fromNode.y || 0;
      const toX = toNode.x || 0;
      const toY = toNode.y || 0;

      // Choose color based on state
      let strokeColor = '#475569';
      switch (edge.state) {
        case 'current':
          strokeColor = '#fbbf24';
          break;
        case 'visited':
          strokeColor = '#93c5fd';
          break;
      }

      // Draw line
      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.lineTo(toX, toY);
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw arrow
      const angle = Math.atan2(toY - fromY, toX - fromX);
      const arrowSize = 10;
      ctx.beginPath();
      ctx.moveTo(toX, toY);
      ctx.lineTo(
        toX - arrowSize * Math.cos(angle - Math.PI / 6),
        toY - arrowSize * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        toX - arrowSize * Math.cos(angle + Math.PI / 6),
        toY - arrowSize * Math.sin(angle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fillStyle = strokeColor;
      ctx.fill();

      // Draw weight if present
      if (edge.weight !== undefined) {
        const midX = (fromX + toX) / 2;
        const midY = (fromY + toY) / 2;
        
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(midX - 15, midY - 10, 30, 20);
        
        ctx.fillStyle = '#f1f5f9';
        ctx.font = '12px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(edge.weight), midX, midY);
      }
    });
  }

  protected onPlay(): void {
    this.visualizationService.play();
  }

  protected onPause(): void {
    this.visualizationService.pause();
  }

  protected onStepForward(): void {
    this.visualizationService.stepForward();
  }

  protected onStepBackward(): void {
    this.visualizationService.stepBackward();
  }

  protected onReset(): void {
    this.visualizationService.reset();
  }

  protected onSpeedChange(speed: number): void {
    this.visualizationService.setSpeed(speed);
  }
}
