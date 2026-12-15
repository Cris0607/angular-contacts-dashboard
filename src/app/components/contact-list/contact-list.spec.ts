import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { ContactsService } from '../../services/contacts';
import { Contact, ContactList } from './contact-list';

describe('ContactList', () => {
  let fixture: ComponentFixture<ContactList>;
  let respuesta: Subject<Contact[]>;
  let vista: HTMLElement;

  beforeEach(async () => {
    respuesta = new Subject<Contact[]>();
    await TestBed.configureTestingModule({
      imports: [ContactList],
      providers: [{ provide: ContactsService, useValue: { getContacts: () => respuesta } }],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactList);
    vista = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('shows a loading state while the request is pending', () => {
    expect(vista.querySelector('[role="status"]')?.textContent).toContain('Cargando contactos');
  });

  it('renders contacts with the reusable row component', () => {
    respuesta.next([{ id: 1, name: 'Contacto de prueba', email: 'contacto@example.invalid' }]);
    respuesta.complete();
    fixture.detectChanges();

    const filas = vista.querySelectorAll('tr[app-contact-row]');
    expect(filas).toHaveLength(1);
    expect(filas[0].textContent).toContain('Contacto de prueba');
    expect(vista.querySelector('[role="status"]')).toBeNull();
  });

  it('shows an empty state after a successful empty response', () => {
    respuesta.next([]);
    respuesta.complete();
    fixture.detectChanges();

    expect(vista.querySelector('[role="status"]')?.textContent).toContain('No hay contactos');
    expect(vista.querySelector('[role="alert"]')).toBeNull();
  });

  it('shows an error when the request fails', () => {
    respuesta.error(new Error('Error de prueba'));
    fixture.detectChanges();

    expect(vista.querySelector('[role="alert"]')?.textContent).toContain('No se pudieron cargar');
    expect(vista.querySelector('[role="status"]')).toBeNull();
  });
});
