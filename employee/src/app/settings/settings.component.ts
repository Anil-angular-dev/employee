import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {



  form: FormGroup;


  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      role: ['', Validators.required],
      performance: [0, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }


  submit() {
    if (this.form.valid) {
      console.log(this.form.value);
    }
  }

}
