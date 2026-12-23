import { Component } from '@angular/core';
import { CONTACT_LINKS } from '../../data/portfolio.data';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly contacts = CONTACT_LINKS;
}
