import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrls: ['./app.scss']

})
export class AppComponent {
  products = [
    { name: 'Laptop', price: 80000, description: 'High performance laptop',showDesc:false },
    { name: 'Mouse', price: 300 ,description:'wireless optical mouse',showDesc:false},
    { name: 'Monitor', price: 1200,description:'27 inch 4K monitor',showDesc:false },
    { name: 'Keyboard', price: 400,description:'Mechanical keyboard with RGB',showDesc:false },
  ];
  inputVaribale: any;


  onnotification(data:any){
  console.log(data)
  this.inputVaribale=data;
}
}

