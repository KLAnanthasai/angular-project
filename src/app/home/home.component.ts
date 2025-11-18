import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  template: `
    <!--<h2>Welcome to Student Management</h2>
    <button routerLink="/create-student">Create Student</button>
    <button routerLink="/students">View Students</button>-->
    <div class="text-center mt-5">
      <h2 class="mb-4">Welcome to <span class="text-primary">Student Management</span></h2>
      <div class="d-grid gap-2 col-6 mx-auto">
        <button routerLink="/create-student" class="btn btn-primary btn-lg">➕ Create Student</button>
        <button routerLink="/students" class="btn btn-info btn-lg">📋 View Students</button>
        <button routerLink="/students" class="btn btn-success btn-lg">  UPDATE </button>
        <button routerLink="/students" class="btn btn-danger btn-lg">  DELETE </button>


      </div>
    </div>
  `,
  styles: ``
})
export class HomeComponent {

}
