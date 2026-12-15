import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactRow } from './contact-row';

describe('ContactRow', () => {
  let fixture: ComponentFixture<ContactRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactRow],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactRow);
    fixture.componentRef.setInput('contact', {
      id: 42,
      name: 'Contacto de prueba',
      email: 'contacto@example.invalid',
    });
    fixture.detectChanges();
  });

  it('renders the identifier, name and email from the required input', () => {
    const vista: HTMLElement = fixture.nativeElement;
    const celdas = Array.from(vista.querySelectorAll('td'), (celda) => celda.textContent?.trim());
    expect(celdas).toEqual(['42', 'Contacto de prueba', 'contacto@example.invalid']);
  });
});
