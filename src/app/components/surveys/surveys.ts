import { Component } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-surveys',
  styleUrl: './surveys.scss',
  templateUrl: './surveys.html',
})
export class Surveys {
  dropdownDisplay: string = 'none';
  dropdownArrow: string = './assets/arrow_drop_down_white.png';
  dropdownTurn: string = 'rotate(0deg)';
  dropdownBg: string = '';

  constructor() {}

  /**
   * Opens the dropdownmenu and changes the style of the dropdownbutton
   */
  openDropdown() {
    if (this.dropdownDisplay == 'none') {
      this.dropdownDisplay = 'flex';
      this.dropdownArrow = '/assets/arrow_drop_down_orange.png';
      this.dropdownTurn = 'rotate(180deg)';
      this.dropdownBg = 'rgba(217, 217, 217, 0.12)';
    }
    else {
      this.dropdownDisplay = 'none';
      this.dropdownArrow = './assets/arrow_drop_down_white.png';
      this.dropdownTurn = 'rotate(0deg)';
      this.dropdownBg = '';
    } 
  }
}
