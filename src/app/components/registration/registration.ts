import { Component, ChangeDetectionStrategy, inject, input, output } from '@angular/core';

import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';

import { RegistrationInput } from '../../core/models/campaign.model';

function trimmedMinLength(min: number): ValidatorFn {
  return (
    control: AbstractControl,
  ): ValidationErrors | null => {
    const value = String(control.value ?? '').trim();

    return value.length >= min
      ? null
      : { trimmedMinLength: true };
  };
}

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './registration.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class Registration {
  private readonly fb = inject(FormBuilder);

  readonly busy = input(false);

  readonly online = input(true);

  readonly submitted = output<RegistrationInput>();

  readonly back = output<void>();

  readonly form = this.fb.nonNullable.group({
    name: [
      '',
      [
        Validators.required,
        trimmedMinLength(2),
        Validators.maxLength(100),
      ],
    ],

    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.maxLength(254),
        Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
      ],
    ],

    restaurant: [
      '',
      [
        Validators.required,
        trimmedMinLength(2),
        Validators.maxLength(150),
      ],
    ],
  });

  isInvalid(
    field: 'name' | 'email' | 'restaurant'
  ): boolean {
    const control = this.form.controls[field];

    return control.invalid && control.touched;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();

      return;
    }
    if (this.busy() || !this.online()) {
      return;
    }
    const value = this.form.getRawValue();

    this.submitted.emit({
      name: value.name.trim(),
      email: value.email.trim().toLocaleLowerCase(),
      restaurant: value.restaurant.trim(),
    });
  }
}
