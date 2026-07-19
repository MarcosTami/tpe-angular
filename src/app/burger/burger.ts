import { Component } from '@angular/core';
import { ingredientCartService } from '../ingredient-cart';
import { Ingredient } from '../interfaces/ingredients';
import { Observable } from 'rxjs';
import { TitleCasePipe} from '@angular/common';

@Component({
  selector: 'app-burger',
  standalone: false,
  templateUrl: './burger.html',
  styleUrl: './burger.scss',
})
export class Burger {
  
  ingredientList$: Observable<Ingredient[]>;
  
  constructor(private cart:ingredientCartService){
    this.ingredientList$ = cart.cartlist.asObservable();
  }      

  undoSelection(ingredient:Ingredient) {
      
      this.cart.removeFromCart(ingredient);
  }
}
