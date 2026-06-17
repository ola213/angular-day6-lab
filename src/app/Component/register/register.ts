import { Component } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { passwordMatchValidator } from '../../../Common/Validators/password-match.validator';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
  ReactiveFormsModule,
  RouterLink
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {


  submittedData: any;

  registerForm: any;


  constructor(private fb: FormBuilder) {

    this.registerForm = this.fb.group(
    {
      fullName: [
        '',
        [
          Validators.required,
          Validators.minLength(5)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.pattern(
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/
          )
        ]
      ],

      mobiles: this.fb.array([
        this.createMobile()
      ]),

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6)
        ]
      ],

      confirmPassword: [
        '',
        Validators.required
      ]
    },
    {
      validators: passwordMatchValidator
    }
  );
}

  createMobile() {
    return this.fb.control(
      '',
      [
        Validators.required,
        Validators.pattern(/^01[0125][0-9]{8}$/)
      ]
    );
  }

  get mobiles() {
    return this.registerForm.get('mobiles') as FormArray;
  }

  addMobile() {
    this.mobiles.push(
      this.createMobile()
    );
  }

  removeMobile(index: number) {
    this.mobiles.removeAt(index);
  }

  register() {

    if (this.registerForm.invalid) {

      this.registerForm.markAllAsTouched();

      return;
    }

    this.submittedData =
      this.registerForm.value;

    this.registerForm.reset();

    this.mobiles.clear();

    this.addMobile();
  }

  resetForm() {

    this.registerForm.reset();

    this.mobiles.clear();

    this.addMobile();
  }
}