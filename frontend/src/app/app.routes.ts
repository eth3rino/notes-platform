import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { Dashboard } from './dashboard/dashboard';
import { NoteDetail } from './note-detail/note-detail';
import { Home } from './home/home';
import { authGuard } from './guards/auth-guard';


export const routes: Routes = [
    {
        path: 'login',
        component: Login
    },
    {
        path: 'register',
        component: Register
    },
    {
        path: 'dashboard',
        component: Dashboard,
        canActivate: [authGuard]
    },
    {
        path: 'dashboard/note/:id',
        component: NoteDetail,
        canActivate: [authGuard]
    },
    {
        path: '',
        component: Home
    }
];
