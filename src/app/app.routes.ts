import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Card } from './card/card';
import { Footer } from './footer/footer';
import { Singlelistview } from './singlelistview/singlelistview';

export const routes: Routes = [
  { path: '', component: Home },          // Home page
  { path: 'product', component: Card },   // Product listing
  { path: 'card', component: Card },
  { path: 'footer', component: Footer },
  { path: 'singlelistview/:id', component: Singlelistview }
];

