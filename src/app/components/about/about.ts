import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
})
export class About {
  protected readonly paragraphs = PROFILE.aboutParagraphs;
  protected readonly highlights = PROFILE.highlights;
}
