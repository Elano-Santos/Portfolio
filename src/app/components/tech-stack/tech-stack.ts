import { Component } from '@angular/core';
import { TECH_GROUPS } from '../../data/portfolio.data';

@Component({
  selector: 'app-tech-stack',
  imports: [],
  templateUrl: './tech-stack.html',
})
export class TechStack {
  protected readonly techGroups = TECH_GROUPS;
}
