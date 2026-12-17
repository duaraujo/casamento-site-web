import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.scss']
})
export class AdminLoginComponent {
  form: FormGroup;
  error: string | null = null;
  loading = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  login() {
    if (this.form.invalid) return;

    this.loading = true;
    this.error = null;
    const { username, password } = this.form.value;

    if (username === 'admin' && password === 'admin') {
      this.router.navigate(['/admin/guests']);
    } else {
      this.error = 'Usuário ou senha inválidos.';
    }

    this.loading = false;
  }
}
