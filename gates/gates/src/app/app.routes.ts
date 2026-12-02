import { Routes } from '@angular/router';

import { Loading } from './shared/loading/loading';
import { Home } from './components/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Loading,
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
