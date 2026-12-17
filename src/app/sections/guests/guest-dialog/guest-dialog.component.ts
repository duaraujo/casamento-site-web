import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-guest-dialog',
  templateUrl: './guest-dialog.component.html',
  styleUrls: ['./guest-dialog.component.scss'],
})
export class GuestDialogComponent {
  form: FormGroup;
  loading = false;
  error: string | null = null;

constructor(
  private fb: FormBuilder,
  public dialogRef: MatDialogRef<GuestDialogComponent>,
  @Inject(MAT_DIALOG_DATA) public data: any
) {
  this.form = this.fb.group({
    name: [data?.name || '', Validators.required],
    email: [data?.email || ''],
    phone: [data?.phone || ''],
    companions: [data?.companions ?? 0, [Validators.required, Validators.min(0)]],
    isConfirmed: [data?.isConfirmed ?? false],
  });
}


  onCancel(): void {
    this.dialogRef.close(null);
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value);
  }
}
