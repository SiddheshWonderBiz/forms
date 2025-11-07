import { Routes } from '@angular/router';

export const routes: Routes = [
    {path : 'form' , loadComponent : () => import('./form/form.component').then(c => c.FormComponent)},
];
