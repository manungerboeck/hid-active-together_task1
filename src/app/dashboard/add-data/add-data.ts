import { Component, inject } from '@angular/core';
import { formatDate } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Store } from '../../shared/store';
import { Backend } from '../../shared/backend';
import { provideGermanDateAdapter } from '../../shared/german-date-adapter';

@Component({
  selector: 'app-add-data',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatCheckboxModule,
    MatSelectModule,
    MatButtonModule,
  ],
  providers: [provideGermanDateAdapter()],
  templateUrl: './add-data.html',
  styleUrl: './add-data.scss',
})
export class AddData {
  private fb = inject(FormBuilder);
  public store = inject(Store);
  private backend = inject(Backend);
  public signupForm: any;
  public maxBirthdate = new Date();
  public minBirthdate = new Date(
    this.maxBirthdate.getFullYear() - 120,
    this.maxBirthdate.getMonth(),
    this.maxBirthdate.getDate(),
  );

  ngOnInit() {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      birthdate: [null, Validators.required],
      email: ['', [Validators.required, Validators.email]],
      newsletter: [false],
      courseId: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.signupForm.valid) {
      console.log('Is valid');
      const { birthdate } = this.signupForm.value;
      this.backend.addRegistration({
        ...this.signupForm.value,
        birthdate: birthdate && formatDate(birthdate, 'yyyy-MM-dd', 'en-US'),
      });
    }
  }
}
