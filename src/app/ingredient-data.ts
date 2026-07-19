import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { Ingredient } from './interfaces/ingredients';

const URL = 'https://6a5bc31e64f700df5bd77ee0.mockapi.io/burgerMaker/ingrediente';

@Injectable({
    providedIn: 'root'
})
export class ingredientData {
    private cachedIngredients: Ingredient[] | null = null;

    constructor(private http: HttpClient){

    }

    public getAll(): Observable<Ingredient[]>{
        if (this.cachedIngredients) {
            return of(this.cachedIngredients);
        }

        return  this.http.get<Ingredient[]>(URL).pipe(
            tap((ingredients: Ingredient[]) => {
                ingredients.forEach((ingredient) => {
                    ingredient.quantity = 0;
                    ingredient.cantSelected = 0;
                });

                this.cachedIngredients = ingredients;
            })
        );
    }

}
