import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { EventList } from './components/event-list/event-list';
import { EventDetail } from './components/event-detail/event-detail';
import { RegisterComponent } from './components/register/register';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'eventos', component: EventList },
    { path: 'evento/:id', component: EventDetail },
    { path: 'registro', component: RegisterComponent }
];