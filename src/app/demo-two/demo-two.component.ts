import { Component } from '@angular/core';

@Component({
  selector: 'app-demo-two',
  templateUrl: './demo-two.component.html',
  styleUrls: ['./demo-two.component.css']
})

export class DemoTwoComponent {
  JobRoleOrder: any='';
  //  setValue = -1;

  JobRole = [
    "DotNet-Developer",
    "FrontEnd Developer",
    "Backend Developer",
    "FullStack Developer"
  ]




  Headings = ["EMP ID", "EMP NAME", "EMP LOCATION", "EMP CTC", "EMP ROLE", "EMP EXPERIENCE", "EMP AGE", "Re-add Data"]
  employes = [
    { empId: 'E101', empName: "Keerthi", empLocation: "Hyderabad", empCTC: "15 LPA", empRole: "Developer", empExperience: 3, empAge: 26 },
    { empId: 'E102', empName: "Priya", empLocation: "Banglore", empCTC: "25 LPA", empRole: "Designer", empExperience: 4, empAge: 28 },
    { empId: 'E103', empName: "Deva", empLocation: "Chennai", empCTC: "30 LPA", empRole: "Manager", empExperience: 5, empAge: 30 },
    { empId: 'E104', empName: "Karthik", empLocation: "Noida", empCTC: "35 LPA", empRole: "Analyst", empExperience: 6, empAge: 32 }
  ]

  addAgain(employee: any) {
    this.employes.push({ ...employee }); 

  // ...employee:it will give new copy of existing object
}
}
