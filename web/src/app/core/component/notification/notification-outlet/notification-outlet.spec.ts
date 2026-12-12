import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotificationOutlet } from './notification-outlet';

describe('NotificationOutlet', () => {
  let component: NotificationOutlet;
  let fixture: ComponentFixture<NotificationOutlet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificationOutlet],
    }).compileComponents();

    fixture = TestBed.createComponent(NotificationOutlet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
