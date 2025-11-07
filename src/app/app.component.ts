import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , ReactiveFormsModule , CommonModule ,RouterLink ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'forms';
  myForm = new FormGroup({
    name: new FormControl('',[Validators.required]),
    email : new FormControl('',[Validators.required,Validators.email]),
  })

  onSubmit(){
    console.log(this.myForm.value);
  }

  get name(){
    return this.myForm.get('name');
  }
  get email(){
    return this.myForm.get('email');
  }
}
