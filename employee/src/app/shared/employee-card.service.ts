import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Employee {
  id: number;
  name: string;
  role: string;
  performance: number;
}
@Injectable({
  providedIn: 'root'
})
export class EmployeeCardService {

  constructor() { }

  private employees: Employee[] = [
    { id: 1, name: 'John Doe', role: 'Developer', performance: 85 },
    { id: 2, name: 'Jane Smith', role: 'Designer', performance: 92 },
    { id: 3, name: 'Michael Lee', role: 'Manager', performance: 78 }
  ];


  getEmployees(): Observable<Employee[]> {
    return of(this.employees);
  }
}
