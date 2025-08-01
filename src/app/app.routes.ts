import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Portifolio } from './portifolio/portifolio';
import { Contact } from './contact/contact';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'portifolio', component: Portifolio },
  { path: 'contact', component: Contact },

  // 👇 catch-all route must be last
  { path: '**', component: Notfound },
];
