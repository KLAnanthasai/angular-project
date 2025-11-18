import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Student } from '../student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private baseUrl = 'http://localhost:8080/api/v1/';

  constructor(private http: HttpClient ) { }
  createStudent(student: Object): Observable<Object> {
    return this.http.post(`${this.baseUrl}students`, student);
  }
  getStudentList(): Observable<Student[]> {
   return this.http.get<Student[]>(`${this.baseUrl}studentlist`);
  }
 updateStudent(id: number, student: Student): Observable<Object> {
  return this.http.put(`${this.baseUrl}students/${id}`, student);
}

 getStudent(id: number): Observable<Student> {
  return this.http.get<Student>(`${this.baseUrl}students/${id}`);
}
deleteStudent(id: number): Observable<any> {
  return this.http.delete(`${this.baseUrl}students/${id}`);
}

}
