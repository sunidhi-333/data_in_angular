import { NgFor } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,NgFor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
// export class App {
//   protected readonly title = signal('data_in_angular');
//   appName="introdution to data in angular";
//   types_of_data=['Primitive data array','primitive types','json','array of json object']
//     productDetails={pId:101,pName:'pepsi',ppPrice:100,pQty:2,pCategory:'Softdrink'}
// }



export class AppComponent {
  appName = "Introduction to data in Angular";
  types_of_data = ['Primitive data array', 'Primitive types', 'JSON', 'Array of JSON objects'];

  products = [
    { pId: 1, pName: 'Laptop', pPrice: 999, pCategory: 'Electronics' },
    { pId: 2, pName: 'Smartphone', pPrice: 699, pCategory: 'Electronics' },
    { pId: 3, pName: 'Desk Chair', pPrice: 149, pCategory: 'Furniture' },
    { pId: 4, pName: 'Coffee Maker', pPrice: 89, pCategory: 'Appliances' },
    { pId: 5, pName: 'Headphones', pPrice: 199, pCategory: 'Electronics' },
    { pId: 6, pName: 'Backpack', pPrice: 59, pCategory: 'Accessories' },
    { pId: 7, pName: 'Monitor', pPrice: 249, pCategory: 'Electronics' },
    { pId: 8, pName: 'Keyboard', pPrice: 79, pCategory: 'Electronics' },
    { pId: 9, pName: 'Sneakers', pPrice: 129, pCategory: 'Footwear' },
    { pId: 10, pName: 'Water Bottle', pPrice: 25, pCategory: 'Accessories' }
  ];
}

// export class App {
//   products = [
//     { pId: 1, pName: 'Laptop', pPrice: 999, pCategory: 'Electronics' },
//     { pId: 2, pName: 'Smartphone', pPrice: 699, pCategory: 'Electronics' },
//     { pId: 3,packageName: 'Desk Chair', pPrice: 149, pCategory: 'Furniture' },
//     { pId: 4, pName: 'Coffee Maker', pPrice: 89, pCategory: 'Appliances' },
//     { pId: 5, pName: 'Headphones', pPrice: 199, pCategory: 'Electronics' },
//     { pId: 6, pName: 'Backpack', pPrice: 59, pCategory: 'Accessories' },
//     { pId: 7, pName: 'Monitor', pPrice: 249, pCategory: 'Electronics' },
//     { pId: 8, pName: 'Keyboard', pPrice: 79, pCategory: 'Electronics' },
//     { pId: 9, pName: 'Sneakers', pPrice: 129, pCategory: 'Footwear' },
//     { pId: 10, pName: 'Water Bottle', pPrice: 25, pCategory: 'Accessories' }
//   ];
// }
