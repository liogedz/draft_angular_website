import { Routes } from '@angular/router';
import { Home } from '../home/home';
import { About } from '../about/about';
import { Contact } from '../contact/contact';
import { Services } from '../services/services';
import { Calculator } from '../calculator/calculator';
import { Gallery } from '../gallery/gallery';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'calculator', component: Calculator },
  { path: 'contact', component: Contact },
  { path: 'gallery', component: Gallery },
  { path: 'services', component: Services },

  // fallback
  { path: '**', redirectTo: '' },
];
