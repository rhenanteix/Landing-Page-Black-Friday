import { TestBed } from '@angular/core/testing';

import {
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';

import { Registration } from './registration';

describe('Registration', () => {
    let component: Registration;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Registration],
        }).compileComponents();

        const fixture =
            TestBed.createComponent(Registration);

        component = fixture.componentInstance;
    });

    it('should create the registration component', () => {
        expect(component).toBeTruthy();
    });

    it('should invalidate an empty form', () => {
        expect(component.form.invalid).toBe(true);
    });

    it('should reject an invalid email', () => {
        component.form.setValue({
            name: 'João Silva',
            email: 'invalid-email',
            restaurant: 'Restaurante Teste',
        });

        expect(component.form.invalid).toBe(true);
    });

    it('should accept valid registration data', () => {
        component.form.setValue({
            name: 'João Silva',
            email: 'joao@example.com',
            restaurant: 'Restaurante Teste',
        });

        expect(component.form.valid).toBe(true);
    });

    it('should reject whitespace-only names', () => {
        component.form.setValue({
            name: '   ',
            email: 'joao@example.com',
            restaurant: 'Restaurante Teste',
        });

        expect(component.form.invalid).toBe(true);
    });

    it('should not submit an invalid form', () => {
        const emit = vi.spyOn(component.submitted, 'emit');

        component.submit();

        expect(emit).not.toHaveBeenCalled();
    });

    it('should submit valid registration data', () => {
        const emit = vi.spyOn(component.submitted, 'emit');

        const data = {
            name: 'João Silva',
            email: 'joao@example.com',
            restaurant: 'Restaurante Teste',
        };

        component.form.setValue(data);

        component.submit();

        expect(emit).toHaveBeenCalledWith(data);
    });
});