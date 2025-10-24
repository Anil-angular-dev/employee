import { Component, Input, OnInit } from '@angular/core';
import { Employee } from '../employee-card.service';

@Component({
  selector: 'app-employee-card',
  templateUrl: './employee-card.component.html',
  styleUrls: ['./employee-card.component.scss']
})
export class EmployeeCardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Input() employee!: Employee;

}
