import { Component, OnInit, signal } from '@angular/core';
import { Ingredient } from '../interfaces/ingredients';
import { ingredientCartService } from '../ingredient-cart';
import { ingredientData } from '../ingredient-data';


@Component({
  selector: 'app-ingredients-list',
  standalone: false,
  templateUrl: './ingredients-list.html',
  styleUrl: './ingredients-list.scss',
})
export class IngredientsList {


 i: Ingredient[] = [];

 ingredients = signal(this.i);


  constructor(private cart:ingredientCartService,
    private ingredientsDataServices:ingredientData
  ){}

  ngOnInit() : void{
    this.ingredientsDataServices.getAll().subscribe((ingredient) => {
      this.ingredients.set(ingredient);
    });

    this.cart.cartlist.subscribe(() => {
      const currentIngredients = this.ingredients();
      this.ingredients.set([...currentIngredients]);
    });
  }

maxRiched($event: string) {
  alert($event)
}


addToCart(ingredient:Ingredient){
  if(ingredient.quantity == 0) return; 
  if(ingredient.cantSelected == ingredient.max )return;
  this.cart.addToCart(ingredient);
  ingredient.quantity=0;
}

}
 