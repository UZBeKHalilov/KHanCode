import { Routes } from '@angular/router';
import { AlgorithmListComponent } from './components/algorithm-list/algorithm-list.component';
import { AlgorithmDetailComponent } from './components/algorithm-detail/algorithm-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: '/algorithms', pathMatch: 'full' },
  { path: 'algorithms', component: AlgorithmListComponent },
  { path: 'algorithms/:id', component: AlgorithmDetailComponent },
  { path: '**', redirectTo: '/algorithms' }
];
