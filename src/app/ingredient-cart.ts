import { Injectable } from '@angular/core';
import { Ingredient } from './interfaces/ingredients';
import { BehaviorSubject} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ingredientCartService {
   constructor() { }
  private _cartList : Ingredient[]=[]

  cartlist : BehaviorSubject <Ingredient[]> = new BehaviorSubject<Ingredient[]>(this._cartList);

  addToCart(ingredient: Ingredient) {
    const item:Ingredient|undefined = this._cartList.find((v1) => v1.id == ingredient.id);

    if(!item){
      this._cartList.push(ingredient);
      ingredient.cantSelected += ingredient.quantity;

    }else{
      item.cantSelected += ingredient.quantity;
    }

    this.cartlist.next([...this._cartList]);
  }

  removeFromCart(ingredient: Ingredient) {
    ingredient.cantSelected = 0;
    ingredient.quantity = 0;
    this._cartList = this._cartList.filter(i => i.id !== ingredient.id);
    this.cartlist.next([...this._cartList]);
    console.log(this._cartList);
}

}