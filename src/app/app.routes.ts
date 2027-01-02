import { Routes } from '@angular/router';
import { Homescreen } from './homescreen/homescreen';
import { OpenSurvey } from './open-survey/open-survey';
import { NewSurvey } from './new-survey/new-survey';

export const routes: Routes = [
    {path: '', component:Homescreen},
    {path: 'survey', component:OpenSurvey},
    {path: 'new-survey', component:NewSurvey}
];
