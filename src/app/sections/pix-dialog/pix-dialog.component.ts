import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-pix-dialog',
  templateUrl: './pix-dialog.component.html',
  styleUrls: ['./pix-dialog.component.scss'],
})
export class PixDialogComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<PixDialogComponent>,
    private snackBar: MatSnackBar
    
  ) {}

  copyCode(code: string) {
    navigator.clipboard.writeText(code).then(() => {
      this.showSuccess('Código Pix copiado com sucesso!');
    });
  }

  copiarCodigo(): void {
    navigator.clipboard.writeText(this.data.pixCode).then(() => {
      this.showSuccess('Código Pix copiado com sucesso!');
    });
  }

  fechar(): void {
    this.dialogRef.close();
  }

  showSuccess(message: string) {
    this.snackBar.open(message, 'Fechar', {
      duration: 4000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['snackbar-success'],
    });
  }
}
