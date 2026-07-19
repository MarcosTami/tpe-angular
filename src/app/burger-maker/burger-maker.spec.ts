import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BurgerMaker } from './burger-maker';

describe('BurgerMaker', () => {
  let component: BurgerMaker;
  let fixture: ComponentFixture<BurgerMaker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BurgerMaker],
    }).compileComponents();

    fixture = TestBed.createComponent(BurgerMaker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
