import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentCarsListComponent } from './component-cars-list.component';

describe('ComponentCarsListComponent', () => {
  let component: ComponentCarsListComponent;
  let fixture: ComponentFixture<ComponentCarsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComponentCarsListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ComponentCarsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
