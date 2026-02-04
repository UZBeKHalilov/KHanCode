import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { AlgorithmService } from './services/algorithm.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('khan-code');
  private algorithmService = inject(AlgorithmService);

  constructor() {
    // Load progress on app init
    this.algorithmService.loadProgress();
  }
}
