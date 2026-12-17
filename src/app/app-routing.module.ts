import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AdminLoginComponent } from './sections/admin-login/admin-login.component';
import { GuestsComponent } from './sections/guests/guests.component';
import { GaleriaComponent } from './sections/galeria/galeria.component';
import { UploadComponent } from './sections/upload/upload.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: AdminLoginComponent },
  { path: 'admin/guests', component: GuestsComponent },
  { path: 'upload', component: UploadComponent },
{ path: 'galeria', component: GaleriaComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
