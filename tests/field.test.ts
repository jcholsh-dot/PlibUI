import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Field from '../src/lib/components/Field.svelte';
import Input from '../src/lib/components/Input.svelte';
import Textarea from '../src/lib/components/Textarea.svelte';
import {
  FieldPropsSchema,
  InputPropsSchema,
  TextareaPropsSchema
} from '../src/lib/schemas/field.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

interface FieldSlotContext {
  id: string;
  describedBy: string | undefined;
  invalid: boolean;
}

describe('field schemas', () => {
  it('parses valid Field, Input, and Textarea props and rejects invalid values', () => {
    expect(
      FieldPropsSchema.parse({
        label: 'Full name',
        hint: 'As shown on ID',
        error: undefined,
        required: true,
        forId: 'name-input'
      }).label
    ).toBe('Full name');
    expect(() => FieldPropsSchema.parse({})).toThrow();

    expect(
      InputPropsSchema.parse({
        label: 'Email',
        type: 'email',
        name: 'email',
        value: 'user@example.com',
        placeholder: 'you@example.com',
        required: true,
        disabled: false,
        readonly: false
      }).type
    ).toBe('email');
    expect(() => InputPropsSchema.parse({ type: 'checkbox' })).toThrow();

    expect(
      TextareaPropsSchema.parse({
        label: 'Notes',
        name: 'notes',
        value: 'Hello',
        rows: 5,
        hint: 'Optional details'
      }).rows
    ).toBe(5);
    expect(() => TextareaPropsSchema.parse({ rows: 0 })).toThrow();
  });
});

describe('Field', () => {
  it('links label, hint, error alert, and forwards rest attributes to wrapper', async () => {
    const children = createRawSnippet<[FieldSlotContext]>((getCtx) => ({
      render: () => {
        const ctx = getCtx();
        const describedByAttr = ctx.describedBy ? ` aria-describedby="${ctx.describedBy}"` : '';
        return `<input id="${ctx.id}" type="text"${describedByAttr} aria-invalid="${ctx.invalid ? 'true' : 'false'}" />`;
      }
    }));

    const { container } = render(Field, {
      props: {
        label: 'Display name',
        hint: 'Shown publicly on your profile.',
        error: 'Display name is required.',
        required: true,
        forId: 'display-name',
        id: 'display-name-field',
        'data-testid': 'field-wrapper',
        'data-tour': 'profile-name',
        'aria-live': 'off',
        children
      }
    });

    const wrapper = screen.getByTestId('field-wrapper');
    expect(wrapper.classList.contains('ui-field')).toBe(true);
    expect(wrapper.getAttribute('id')).toBe('display-name-field');
    expect(wrapper.getAttribute('data-tour')).toBe('profile-name');
    expect(wrapper.getAttribute('aria-live')).toBe('off');

    const label = container.querySelector('label.ui-field__label');
    const input = screen.getByLabelText(/Display name/);
    const alert = screen.getByRole('alert');

    expect(label?.getAttribute('for')).toBe('display-name');
    expect(input.getAttribute('id')).toBe('display-name');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('display-name-hint display-name-error');
    expect(alert.textContent).toBe('Display name is required.');
    expect(container.querySelector('.ui-field__required')?.getAttribute('aria-hidden')).toBe('true');

    await expectNoA11yViolations(container);
  });
});

describe('Input', () => {
  it('renders a bare input and forwards rest attributes directly', async () => {
    const { container } = render(Input, {
      props: {
        id: 'search-box',
        type: 'search',
        placeholder: 'Search items',
        'data-testid': 'search-input',
        'data-tour': 'search',
        'aria-label': 'Search items',
        'aria-invalid': 'false'
      }
    });

    expect(container.querySelector('.ui-field')).toBeNull();
    const input = screen.getByTestId('search-input');
    expect(input.tagName).toBe('INPUT');
    expect(input.classList.contains('ui-input')).toBe(true);
    expect(input.getAttribute('id')).toBe('search-box');
    expect(input.getAttribute('type')).toBe('search');
    expect(input.getAttribute('data-tour')).toBe('search');
    expect(input.getAttribute('aria-label')).toBe('Search items');
    expect(input.getAttribute('aria-invalid')).toBe('false');

    await expectNoA11yViolations(container);
  });

  it('wraps labeled input with linked label, aria-describedby, aria-invalid, and forwards rest', async () => {
    const { container } = render(Input, {
      props: {
        id: 'work-email',
        type: 'email',
        label: 'Work email',
        hint: 'We never share your email.',
        error: 'Enter a valid email address.',
        required: true,
        'data-testid': 'email-input',
        'data-tour': 'email-step',
        'aria-describedby': 'external-note',
        'aria-autocomplete': 'list'
      }
    });

    expect(container.querySelector('.ui-field')).not.toBeNull();
    const input = screen.getByLabelText(/Work email/);
    const label = container.querySelector('label.ui-field__label');

    expect(label?.getAttribute('for')).toBe('work-email');
    expect(input.getAttribute('id')).toBe('work-email');
    expect(input.getAttribute('data-testid')).toBe('email-input');
    expect(input.getAttribute('data-tour')).toBe('email-step');
    expect(input.getAttribute('aria-autocomplete')).toBe('list');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe(
      'external-note work-email-hint work-email-error'
    );
    expect(screen.getByRole('alert').textContent).toBe('Enter a valid email address.');

    await expectNoA11yViolations(container);
  });
});

describe('Textarea', () => {
  it('renders a bare textarea with default rows and forwards rest attributes', async () => {
    const { container } = render(Textarea, {
      props: {
        id: 'bio-input',
        placeholder: 'Write a short bio',
        'data-testid': 'bio-textarea',
        'data-tour': 'bio',
        'aria-label': 'Short bio'
      }
    });

    expect(container.querySelector('.ui-field')).toBeNull();
    const textarea = screen.getByTestId('bio-textarea');
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea.classList.contains('ui-textarea')).toBe(true);
    expect(textarea.getAttribute('id')).toBe('bio-input');
    expect(textarea.getAttribute('rows')).toBe('4');
    expect(textarea.getAttribute('data-tour')).toBe('bio');
    expect(textarea.getAttribute('aria-label')).toBe('Short bio');

    await expectNoA11yViolations(container);
  });

  it('wraps labeled textarea with hint, error alert, aria-describedby, and aria-invalid', async () => {
    const { container } = render(Textarea, {
      props: {
        label: 'Summary',
        hint: 'Keep it under 280 characters.',
        error: 'Summary is too short.',
        rows: 6,
        required: true,
        'data-testid': 'summary-textarea',
        'data-tour': 'summary-field',
        'aria-required': 'true'
      }
    });

    const textarea = screen.getByLabelText(/Summary/);
    const generatedId = textarea.getAttribute('id');
    const label = container.querySelector('label.ui-field__label');

    expect(generatedId).toBeTruthy();
    expect(label?.getAttribute('for')).toBe(generatedId);
    expect(textarea.getAttribute('rows')).toBe('6');
    expect(textarea.getAttribute('data-testid')).toBe('summary-textarea');
    expect(textarea.getAttribute('data-tour')).toBe('summary-field');
    expect(textarea.getAttribute('aria-required')).toBe('true');
    expect(textarea.getAttribute('aria-invalid')).toBe('true');
    expect(textarea.getAttribute('aria-describedby')).toBe(
      `${generatedId}-hint ${generatedId}-error`
    );
    expect(screen.getByRole('alert').textContent).toBe('Summary is too short.');

    await expectNoA11yViolations(container);
  });
});
