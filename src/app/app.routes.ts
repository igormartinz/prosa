import { Routes } from '@angular/router';
import { App } from './app';
import { Home } from './screens/home/home';
import { NewMoment } from './screens/new-moment/new-moment';
import { About } from './screens/about/about';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'new-moment', component: NewMoment},
    {path: 'about', component: About}
];
