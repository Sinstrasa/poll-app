import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-introduction',
  styleUrl: './introduction.scss',
  templateUrl: './introduction.html',
})
export class Introduction {
  private route = inject(ActivatedRoute);
}
