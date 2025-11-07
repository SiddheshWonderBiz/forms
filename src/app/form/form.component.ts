import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService } from '../data.service';

@Component({
  selector: 'app-form',
  imports: [CommonModule , FormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss'
})
export class FormComponent {

  constructor(private dataservicce : DataService) {
    console.log(this.dataservicce.getNames());
   }
  adddeatils(data:any){
    console.log(data);
  }
}
