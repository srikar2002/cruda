import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { User } from '../models/user.model';

export interface PaginatedUsers {
  users: User[];
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) { }

  // Get users with pagination
  getUsers(page: number = 1, limit: number = 5): Observable<PaginatedUsers> {
    // MongoDB backend does not support _page/_limit by default, so we use skip/limit
    const params = new HttpParams().set('page', page).set('limit', limit);
    return this.http.get<User[]>(this.apiUrl, { params, observe: 'response' })
      .pipe(
        map(response => ({
          users: response.body || [],
          // MongoDB backend should return total count in a custom header or as a property; fallback to length
          total: Number(response.headers.get('X-Total-Count')) || (response.body ? response.body.length : 0)
        })),
        catchError(this.handleError)
      );
  }

  // Get all users (for email validation)
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  // Check email uniqueness
  checkEmailUniqueness(email: string, excludeUserId?: string): Observable<boolean> {
    return this.getAllUsers().pipe(
      map(users => {
        const existingUser = users.find(user => 
          user.email.toLowerCase() === email.toLowerCase() && 
          (!excludeUserId || user._id !== excludeUserId)
        );
        return !existingUser; // Return true if email is unique
      }),
      catchError(this.handleError)
    );
  }

  // Get user by ID
  getUserById(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Create new user
  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user)
      .pipe(catchError(this.handleError));
  }

  // Update user (PUT - full update)
  updateUser(id: string, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user)
      .pipe(catchError(this.handleError));
  }

  // Partial update user (PATCH)
  partialUpdateUser(id: string, updates: Partial<User>): Observable<User> {
    // If PATCH is not implemented in backend, use PUT or remove this method
    return this.http.patch<User>(`${this.apiUrl}/${id}`, updates)
      .pipe(catchError(this.handleError));
  }

  // Delete user
  deleteUser(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
    } else {
      // Server-side error
      switch (error.status) {
        case 404:
          errorMessage = 'User not found';
          break;
        case 409:
          errorMessage = 'Email already exists';
          break;
        case 400:
          errorMessage = 'Invalid data provided';
          break;
        default:
          errorMessage = `Server error: ${error.status}`;
      }
    }
    
    return throwError(() => new Error(errorMessage));
  }
} 