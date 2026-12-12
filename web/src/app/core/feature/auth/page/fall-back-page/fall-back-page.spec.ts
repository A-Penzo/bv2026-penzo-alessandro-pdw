import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FallBackPage } from './fall-back-page';

describe('FallBackPage', () => {
  let component: FallBackPage;
  let fixture: ComponentFixture<FallBackPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FallBackPage],
    }).compileComponents();

    fixture = TestBed.createComponent(FallBackPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
