import { Component } from '@angular/core';
import { Title } from '../components/title/title';
import { Qna } from '../components/qna/qna';
import { Result } from '../components/result/result';

@Component({
  imports: [Title, Qna, Result],
  selector: 'app-open-survey',
  styleUrl: './open-survey.scss',
  templateUrl: './open-survey.html',
})
export class OpenSurvey {
  
}
