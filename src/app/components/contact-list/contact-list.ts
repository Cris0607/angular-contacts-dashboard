import { Component, OnInit, inject } from '@angular/core';
import { ContactRow } from '../contact-row/contact-row';
import { ContactsService } from '../../services/contacts';

// La interfaz Contact se conserva
export interface Contact {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [ContactRow],
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.css'
})
export class ContactList implements OnInit {

  private contactsService = inject(ContactsService);

  contacts: Contact[] = [];

  cargando = true;

  ngOnInit(): void {
    this.contactsService.getContacts().subscribe({
      next: (d) => {
        this.contacts = d;
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
      }
    });
  }
}