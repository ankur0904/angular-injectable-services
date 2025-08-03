import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SortingHat {
  houses: string[] = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'];

  sorting_hat(){
    let index = Math.floor(Math.random() * (4 - 1 + 1)) + 1;
    return this.houses[index];
  }
}
