import { Component, OnInit, inject, signal } from '@angular/core';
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

  protected contacts = signal<Contact[]>([]);

  protected cargando = signal(true);
  protected error = signal(false);

  ngOnInit(): void {
    this.contactsService.getContacts().subscribe({
      next: (contactos) => {
        this.contacts.set(contactos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      }
    });
  }
}
