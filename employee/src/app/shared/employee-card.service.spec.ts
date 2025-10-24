import { TestBed } from '@angular/core/testing';

import { EmployeeCardService } from './employee-card.service';

describe('EmployeeCardService', () => {
  let service: EmployeeCardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeCardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
