import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HomeComponent } from './home/home.component';

import { MatToolbarModule } from '@angular/material/toolbar';
import { CountdownComponent } from './shared/countdown/countdown.component';
import { NossaHistoriaComponent } from './sections/nossa-historia/nossa-historia.component';
import { CerimoniaComponent } from './sections/cerimonia/cerimonia.component';
import { FestaComponent } from './sections/festa/festa.component';
import { PadrinhosComponent } from './sections/padrinhos/padrinhos.component';
import { ConfirmarPresencaComponent } from './sections/confirmar-presenca/confirmar-presenca.component';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

// Angular Material Modules
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { FooterComponent } from './shared/footer/footer.component';
import { ListaPresentesComponent } from './sections/lista-presentes/lista-presentes.component';
import { environment } from './environment';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { AdminLoginComponent } from './sections/admin-login/admin-login.component';
import { AngularFireModule } from '@angular/fire/compat';
import { GuestsComponent } from './sections/guests/guests.component'; // Importação compatível
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms'; // Para ngModel funcionar no input
import { MatSelectModule } from '@angular/material/select';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { GuestDialogComponent } from './sections/guests/guest-dialog/guest-dialog.component';
import { GuestService } from './sections/guests/service/guest.service';
import { MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialogComponent } from './shared/confirm-dialog/confirm-dialog.component';
import { QRCodeModule } from 'angularx-qrcode';
import { PixDialogComponent } from './sections/pix-dialog/pix-dialog.component';
import { MensagensComponent } from './sections/mensagens/mensagens.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { UploadComponent } from './sections/upload/upload.component';
import { GaleriaComponent } from './sections/galeria/galeria.component';
import { ImageDialogComponent } from './shared/image-dialog/image-dialog.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    CountdownComponent,
    NossaHistoriaComponent,
    CerimoniaComponent,
    FestaComponent,
    PadrinhosComponent,
    ConfirmarPresencaComponent,
    FooterComponent,
    ListaPresentesComponent,
    AdminLoginComponent,
    GuestsComponent,
    GuestDialogComponent,
    ConfirmDialogComponent,
    PixDialogComponent,
    MensagensComponent,
    UploadComponent,
    GaleriaComponent,
    ImageDialogComponent,
  ],
  imports: [
    BrowserModule,
    //provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideAuth(() => getAuth()),
    //AngularFireModule.initializeApp(environment.firebase),
    AppRoutingModule,
    BrowserAnimationsModule,
    MatToolbarModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatSnackBarModule,
    MatTableModule,
    MatIconModule,
    MatCardModule,
    MatDialogModule,
    MatSelectModule,
    MatProgressBarModule,
    FormsModule,
    QRCodeModule,
  ],
  providers: [GuestService],
  bootstrap: [AppComponent],
})
export class AppModule {}
