import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AlgorithmService } from '../../services/algorithm.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <a routerLink="/" class="logo-link">
              <span class="logo-text">KHanCode</span>
            </a>
          </div>
          
          <nav class="nav">
            <a routerLink="/algorithms" routerLinkActive="active" class="nav-link">
              Algorithms
            </a>
            <a routerLink="/about" routerLinkActive="active" class="nav-link">
              About
            </a>
          </nav>
          
          <div class="progress-badge">
            <span class="progress-text">
              {{ completedCount() }}/{{ totalCount() }} completed
            </span>
            <div class="progress-bar">
              <div class="progress-fill" [style.width.%]="progressPercentage()"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      background: #1e293b;
      border-bottom: 1px solid #334155;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
    }

    .logo {
      flex-shrink: 0;
    }

    .logo-link {
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .logo-text {
      font-size: 1.5rem;
      font-weight: bold;
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .nav {
      display: flex;
      gap: 2rem;
      flex: 1;
      justify-content: center;
    }

    .nav-link {
      color: #cbd5e1;
      text-decoration: none;
      font-weight: 500;
      padding: 0.5rem 1rem;
      border-radius: 0.375rem;
      transition: all 0.2s;
    }

    .nav-link:hover {
      color: #f1f5f9;
      background: #334155;
    }

    .nav-link.active {
      color: #3b82f6;
      background: #1e3a5f;
    }

    .progress-badge {
      flex-shrink: 0;
      min-width: 180px;
    }

    .progress-text {
      color: #cbd5e1;
      font-size: 0.875rem;
      font-weight: 500;
      display: block;
      margin-bottom: 0.25rem;
    }

    .progress-bar {
      height: 6px;
      background: #334155;
      border-radius: 3px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%);
      transition: width 0.3s ease;
    }

    @media (max-width: 768px) {
      .header-content {
        flex-wrap: wrap;
        height: auto;
        padding: 0.75rem 0;
      }

      .logo {
        order: 1;
      }

      .progress-badge {
        order: 2;
        min-width: auto;
      }

      .nav {
        order: 3;
        width: 100%;
        justify-content: flex-start;
        margin-top: 0.5rem;
      }
    }
  `]
})
export class HeaderComponent {
  private algorithmService = inject(AlgorithmService);

  protected totalCount = computed(() => this.algorithmService.getAllAlgorithms()().length);
  protected completedCount = computed(() => this.algorithmService.getCompletedCount());
  protected progressPercentage = computed(() => {
    const total = this.totalCount();
    const completed = this.completedCount();
    return total > 0 ? (completed / total) * 100 : 0;
  });
}
