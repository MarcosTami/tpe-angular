import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BurgerMaker } from './burger-maker/burger-maker';
import { About } from './about/about';

const routes: Routes = [{
  path:'',
  component:BurgerMaker,
  pathMatch: 'full'
},{
  path:'burgerMaker',
  component:BurgerMaker
},
{
  path:'about',
  component:About
}];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})


export class AppRoutingModule { }
