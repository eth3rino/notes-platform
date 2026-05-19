import { Component, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  constructor(private auth: AuthService, private router: Router) {}

  successfulRegistration = signal(false);
  redirectToLogin() {
    this.router.navigate([
      '/login'
    ])
  }
  
  registerForm = new FormBuilder().group({ 
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });
  
  register() {
    const {email, password} = this.registerForm.value
    this.auth.register(email!, password!).subscribe({
      next: (res) => {
        this.successfulRegistration.set(true);
      },
      error: (err) => {
        console.error('Registration failed', err)
      }
    })
  }
}
