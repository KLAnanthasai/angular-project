//import { Component } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../student.service';
import { Student } from '../../student';

@Component({
  selector: 'app-update-student',
  standalone: false,
  template: `
  <h3>Update Student</h3>

<div [hidden]="submitted" style="width: 400px;">
  <form (ngSubmit)="onSubmit()" *ngIf="student">
    <div class="form-group">
      <label for="firstName">First Name</label>
      <input type="text" class="form-control" id="firstName" required [(ngModel)]="student.firstName" name="firstName" />

      <label for="lastName">Last Name</label>
      <input type="text" class="form-control" id="lastName" required [(ngModel)]="student.lastName" name="lastName" />

      <label for="password">Password</label>
      <input type="text" class="form-control" id="password" required [(ngModel)]="student.password" name="password" />
    </div>
    <button type="submit" class="btn btn-success mt-2">Submit</button>
  </form>
</div>
    
  `,
  styles: ``
})
export class UpdateStudentComponent implements OnInit {
  id: number = 0;
  student: Student = new Student();
  submitted = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.studentService.getStudent(this.id).subscribe(
      data => {
        this.student = data;
      },
      error => console.log(error)
    );
  }

  onSubmit(): void {
    this.updateStudent();
  }

  updateStudent(): void {
    this.studentService.updateStudent(this.id, this.student).subscribe(
      data => {
        console.log(data);
        this.student = new Student();
        this.gotoList();
      },
      error => console.log(error)
    );
  }

  gotoList(): void {
    this.router.navigate(['/students']);
  }

}