import { Component, inject } from '@angular/core';
import { SortingHat } from '../../services/sorting-hat';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-main-page',
  imports: [FormsModule],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css'
})
export class MainPage {
  userName: string = '';
  houseName: string = '';

  sortingFunction = inject(SortingHat);

  sorting_hat(name: string): void {
    this.houseName = this.sortingFunction.sorting_hat();
  }

}
