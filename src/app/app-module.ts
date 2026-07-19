import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { IngredientsList } from './ingredients-list/ingredients-list';
import { Burger } from './burger/burger';
import { BurgerMaker } from './burger-maker/burger-maker';
import { InputInteger } from './input-number/input-number';
import { About } from './about/about';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { TitleCasePipe } from '@angular/common';

@NgModule({
  declarations: [App, IngredientsList, Burger, BurgerMaker, InputInteger, About],
  imports: [BrowserModule, AppRoutingModule,FormsModule,HttpClientModule, TitleCasePipe],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
