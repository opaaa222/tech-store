import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechStore } from './tech-store';

describe('TechStore', () => {
  let component: TechStore;
  let fixture: ComponentFixture<TechStore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechStore],
    }).compileComponents();

    fixture = TestBed.createComponent(TechStore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
