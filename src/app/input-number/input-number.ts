import { Component,EventEmitter, Input, output, Output } from '@angular/core';


@Component({
  selector: 'app-input-number',
  standalone: false,
  templateUrl: './input-number.html',
  styleUrl: './input-number.scss',
})
export class InputInteger {
 @Input()
  quantity: number = 0;

  @Input()
  cantSelected: number=0;

  @Input()
  max:number = 0;

  // @Output()
  //  cantSelectedChange: EventEmitter<number> = new EventEmitter<number>();

  @Output()
  quantityChange: EventEmitter<number> = new EventEmitter<number>();

 @Output()
 maxRiched: EventEmitter<string> = new EventEmitter<string>();

  upQuantitry(){
    if(this.quantity < this.max){
      this.quantity++;
      this.quantityChange.emit(this.quantity);
    } 
    else{
    this.maxRiched.emit("maximo alcansado");
    }
      

}

downQuantitry(){
  if(this.quantity>0){
    this.quantity--
    this.quantityChange.emit(this.quantity);
  }
}

onQuantityChang(event:any) {
      
      if(!((event.keyCode>=48 && event.keyCode<=57) || (event.keyCode == 8) || (event.keyCode == 13)) ){
        event.preventDefault();
        if(this.quantity ==null) this.quantityChange.emit(0)
      
      return;
    }

    if(this.quantity > this.max){
      this.quantity= this.max;
      }

    if(this.quantity<0){
      this.quantity=0;

    }

      this.quantityChange.emit(this.quantity);



}
}
