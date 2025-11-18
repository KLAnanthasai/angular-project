import { Component } from '@angular/core';
import { Student } from '../../student';
import { Router } from '@angular/router';
import { StudentService } from '../student.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-create-student',
  standalone: false,
  template: `
    <h3>Create Student</h3>
	<div [hidden]="submitted" style="width: 400px;">
	<form (ngSubmit)="onSubmit()">
	<div class="form-group">
	<label for="name">First Name</label>
	<input type="text" class="form-control" id="firstName" required [(ngModel)]="student.firstName" name="firstName">
	<label for="lname">Last Name</label>
	<input type="text" class="form-control" id="lastName" required [(ngModel)]="student.lastName" name="lastName">
	<label for="pwd">Password</label>
	<input type="password" class="form-control" id="password" required [(ngModel)]="student.password" name="password">
	</div>
	<button type="submit" class="btn btn-success">Submit</button>
	</form>
	</div>
	<!--Success message code to be placed as part of create-student component html file:-->
	<div [hidden]="!submitted">
	<h4>You have submitted successfully!!!</h4>
	</div>
  `,
  styles: ``
})
//...............................................
export class CreateStudentComponent {
 constructor(private  ss: StudentService,private router: Router,private snackBar: MatSnackBar) { }		
  student:Student = new Student();
  submitted:boolean = false;
  onSubmit(){
	this.submitted=true;
	this.save();
  }
  //save(){
	//this.ss.createStudent(this.student).subscribe(data => {	
	//console.log(data)
	//this.student = new Student();
	//this.router.navigate(['/students']);
//},
	///error => console.log(error));
//}
save() {
  this.ss.createStudent(this.student).subscribe({
    next: (data) => {
      console.log(data);
      this.snackBar.open('✅ Student created successfully!', 'Close', { duration: 3000 });

	  
      this.student = new Student();
      this.router.navigate(['/students']);
    },
    error: () => {
      this.snackBar.open('❌ Failed to create student!', 'Close', { duration: 3000 });
    }
  });
}





}
