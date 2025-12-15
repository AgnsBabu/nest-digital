import { TestBed } from '@angular/core/testing';

import { SinglelistviewHtml } from './singlelistview.html';

describe('SinglelistviewHtml', () => {
  let service: SinglelistviewHtml;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SinglelistviewHtml);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
