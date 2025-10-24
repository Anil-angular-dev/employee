import { Component, OnInit } from '@angular/core';
import { EmployeeCardService } from '../shared/employee-card.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  employees: any[] = [];
  chartData: any;


  constructor(private empService: EmployeeCardService) { }


  ngOnInit(): void {
    this.empService.getEmployees().subscribe(data => {
      this.employees = data;
    });
  }

}
