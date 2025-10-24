import { Component, OnInit } from '@angular/core';
import { EmployeeCardService, Employee } from '../shared/employee-card.service';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit {

  employees: Employee[] = [];


constructor(private empService: EmployeeCardService) {}


ngOnInit(): void {
this.empService.getEmployees().subscribe(data => (this.employees = data));
}

}
