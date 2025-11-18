import { Component, OnInit } from '@angular/core';
import { StudentService } from '../student.service';
import { Student } from '../../student';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-list',
  standalone: false,
  template: `
  <h3>Student List</h3>
    <table class="table table-bordered">
      <thead>
        <tr>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Password</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let student of students">
          <td>{{ student.id }}</td>
          <td>{{ student.firstName }}</td>
          <td>{{ student.lastName }}</td>
          <td>{{ student.password }}</td>
          <td>
            <button (click)="updateStudent(student.id)" class="btn btn-success">Update</button>
            <button (click)="deleteStudent(student.id)" class="btn btn-danger ms-2">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  `,
  styles: ``
})
export class StudentListComponent implements OnInit {

  students: Student[] = [];

  constructor(private sl: StudentService, private router: Router) {}

  ngOnInit(): void {
    this.sl.getStudentList().subscribe({
      next: data => {
        console.log('Student data from backend:', data);
        this.students = data;
      },
      error: err => console.error('Error fetching students:', err)
    });
  }

  updateStudent(id: number): void {
    this.router.navigate(['update', id]);
  }

  // ✅ FIXED: Now correctly placed outside ngOnInit
  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.sl.deleteStudent(id).subscribe({
        next: () => {
          this.students = this.students.filter(student => student.id !== id);
          console.log('Deleted successfully');
        },
        error: err => console.error('Error deleting student:', err)
      });
    }
  }

}
