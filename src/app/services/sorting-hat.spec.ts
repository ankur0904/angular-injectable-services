import { TestBed } from '@angular/core/testing';

import { SortingHat } from './sorting-hat';

describe('SortingHat', () => {
  let service: SortingHat;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SortingHat);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
