import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetLibrary } from './asset-library';

describe('AssetLibrary', () => {
  let component: AssetLibrary;
  let fixture: ComponentFixture<AssetLibrary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssetLibrary]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssetLibrary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
