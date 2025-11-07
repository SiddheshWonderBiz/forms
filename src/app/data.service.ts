import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor() { }
  names=["Siddhesh","Rohit","Sanket","Amol","Ajinkya","Amey","Ruturaj","Prathamesh","Omkar","Shubham"];
  getNames(){
    return this.names;
  }
}
