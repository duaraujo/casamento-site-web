import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from 'src/app/environment';

@Component({
  selector: 'app-confirmar-presenca',
  templateUrl: './confirmar-presenca.component.html',
  styleUrls: ['./confirmar-presenca.component.scss'],
})
export class ConfirmarPresencaComponent {
  form: FormGroup;
  loading = false;
  guestFound: boolean = false;
  maxCompanions: number = 0;
  guestId: number | null = null;
  private baseUrl = `${environment.apiUrl}`;
  
  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: [''],
      phone: [''],
      isConfirmed: [true],
      companions: [0],
    });
  }

  confirmar() {
    if (this.form.invalid) return;
    
    if (!this.guestFound) {
      this.findGuestByName(this.form.value.name?.trim());
      return;
    }

    this.loading = true;
    const updatedGuest = {
      ...this.form.value,
      id: this.guestId,
    };

    this.http
      .patch(
        `${this.baseUrl}/guests/confirm/${this.guestId}`,
        updatedGuest
      )
      .subscribe({
        next: () => {
          this.showSuccess('Presença confirmada com sucesso!');
          this.form.reset({ isConfirmed: true, companions: 0 });
          this.guestFound = false;
          this.loading = false;
        },
        error: () => {
          this.showError('Erro ao confirmar presença.');
          this.loading = false;
        },
      });
  }

  findGuestByName(name: string) {
    this.loading = true;
    this.http
      .get<any>(`${this.baseUrl}/guests/by-name/${name}`)
      .subscribe({
        next: (guest) => {
          if (!guest || !guest.id) {
            this.showError('Convidado não encontrado.');
            this.loading = false;
            return;
          }

          if (guest.isConfirmed) {
            this.showSuccess(
              `Olá ${
                guest.name.split(' ')[0]
              }, sua presença já está confirmada! 🎉`
            );
            this.loading = false;
            return;
          }

          this.form.patchValue({
            name: guest.name || '',
            email: guest.email || '',
            phone: guest.phone || '',
            companions: guest.companions || 0,
          });

          this.maxCompanions = guest.companions;
          this.guestId = guest.id;
          this.guestFound = true;
          this.loading = false;
          this.form.get('name')?.disable();

        },
        error: () => {
          this.showError('Erro ao buscar convidado.');
          this.loading = false;
        },
      });
  }

  refresh() {
    this.form.reset({ isConfirmed: true, companions: 0 });
    this.guestFound = false;
    this.maxCompanions = 0;
    this.form.get('name')?.enable();
  }

  private showSuccess(message: string) {
    this.snackBar.open(message, 'Fechar', {
      duration: 4000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['snackbar-success'],
    });
    this.refresh();
  }

  private showError(message: string) {
    this.snackBar.open(message, 'Fechar', {
      duration: 4000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['snackbar-error'],
    });
  }
}
