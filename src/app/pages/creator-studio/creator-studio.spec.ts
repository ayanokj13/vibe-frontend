import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatorStudio } from './creator-studio';

describe('CreatorStudio', () => {
  let component: CreatorStudio;
  let fixture: ComponentFixture<CreatorStudio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatorStudio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatorStudio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
