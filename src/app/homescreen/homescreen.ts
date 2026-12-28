import { Component } from '@angular/core';
import { Title } from '../components/title/title';
import { Introduction } from '../components/introduction/introduction';
import { Surveys } from '../components/surveys/surveys';

@Component({
  imports: [
    Title,
    Introduction,
    Surveys
  ],
  selector: 'app-homescreen',
  styleUrl: './homescreen.scss',
  templateUrl: './homescreen.html',
})
export class Homescreen {}
