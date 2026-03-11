import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { CallbackComponent } from './pages/callback/callback';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'callback', component: CallbackComponent },
  { path: '**', redirectTo: '' }
];