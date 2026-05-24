import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StagingArea } from './staging-area';

describe('StagingArea', () => {
  let component: StagingArea;
  let fixture: ComponentFixture<StagingArea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StagingArea]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StagingArea);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
