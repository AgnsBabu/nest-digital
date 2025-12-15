import { TestBed } from '@angular/core/testing';

import { Singlelistview } from './singlelistview';

describe('Singlelistview', () => {
  let service: Singlelistview;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Singlelistview);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
