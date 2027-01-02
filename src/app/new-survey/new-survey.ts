import { Component } from '@angular/core';
import { NewSurveyForm } from '../components/new-survey-form/new-survey-form';

@Component({
  imports: [NewSurveyForm],
  selector: 'app-new-survey',
  styleUrl: './new-survey.scss',
  templateUrl: './new-survey.html',
})
export class NewSurvey {}
