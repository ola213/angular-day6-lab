import { Component } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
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

  loginData:any;

  loginForm:any;

  constructor(private fb:FormBuilder){

    this.loginForm = this.fb.group({

      email:[
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password:[
        '',
        [
          Validators.required,
          Validators.minLength(6)
        ]
      ]

    });

  }

  login(){

    if(this.loginForm.invalid){

      this.loginForm.markAllAsTouched();

      return;
    }

    this.loginData =
    this.loginForm.value;

    this.loginForm.reset();
  }

  resetForm(){

    this.loginForm.reset();

  }

}