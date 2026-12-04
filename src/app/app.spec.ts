import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { App } from './app';

import {
  JourneyService,
} from './core/services/journey.service';

describe('App', () => {
  const journeyMock = {
    initialize: vi.fn().mockResolvedValue(undefined),
    step: signal('hero'),
    online: signal(true),
    busy: signal(false),
    error: signal(null),
    openRegistration: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: JourneyService,
          useValue: journeyMock,
        },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();
  });

  it('should initialize the user journey', () => {
    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    expect(journeyMock.initialize)
      .toHaveBeenCalledOnce();
  });

  it('should render the campaign hero', async () => {
    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('app-hero'),
    ).not.toBeNull();
  });

  it('should allow the user to start registration', () => {
    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    const button = compiled.querySelector<HTMLButtonElement>(
      'app-hero button',
    );

    expect(button).not.toBeNull();

    button!.click();

    expect(journeyMock.openRegistration)
      .toHaveBeenCalledOnce();
  });
});