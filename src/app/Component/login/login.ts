import { Component } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';


import { AuthService } from '../../Service/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginData: any;

  loginForm: any;

  constructor(private fb: FormBuilder,
    private authService: AuthService,
    private router: Router) {

    this.loginForm = this.fb.group({

      username: [
        '',
        [
          Validators.required
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6)
        ]
      ]

    });

  }

  login() {

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;
    }

    const formData = this.loginForm.value;

    this.authService.login(
      formData.username,
      formData.password
    )
      .subscribe({

        next: (response) => {

          console.log(response);

          this.authService.saveToken(
            response.accessToken
          );

          alert('Login Successfully!');

          this.router.navigate(
            ['/products']
          );

        },

        error: (err) => {

          console.log(err);
          alert('Login Failed. Please check your credentials.');

        }

      });
  }

  resetForm() {

    this.loginForm.reset();

  }

}