import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-title',
  styleUrl: './title.scss',
  templateUrl: './title.html',
})
export class Title {
  path: string = '';
  titleSrc: string = './assets/title_orange.png';
  ngOnInit() {
    if (this.path != '') {
      let title = document.getElementById('headerTitle') as HTMLImageElement;
      title.src = './assets/title_purple.png';
    }
  }

}
