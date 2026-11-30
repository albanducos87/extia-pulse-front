import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { of } from 'rxjs';
import { AuthService } from './core/services/auth.service';

describe('App', () => {
  const authServiceMock = {
    // mets ici ce que App (et son template) utilise vraiment
    isAuthenticated$: of(false),
    userData$: of(null),
    login: vi.fn(),
    logout: vi.fn(),
    checkAuth: vi.fn(() => of({ isAuthenticated: false })),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: authServiceMock },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
