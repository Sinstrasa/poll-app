import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-title',
  styleUrl: './title.scss',
  templateUrl: './title.html',
})
export class Title {
  private router = inject(Router);
  path: string = this.router.url;
  titleSrc: string = './assets/title_orange.png';
  
  ngOnInit() {
    if (this.path != '/') this.titleSrc = './assets/title_purple.png';
    else this.titleSrc = './assets/title_orange.png';
  }
}
