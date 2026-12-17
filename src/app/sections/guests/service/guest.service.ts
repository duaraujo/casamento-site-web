import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/app/environment';

export interface Guest {
  id?: number;
  name: string;
  email?: string;
  phone?: string;
  companions: number;
  isConfirmed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class GuestService {
  
  private baseUrl = `${environment.apiUrl}/guests`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Guest[]> {
    return this.http.get<Guest[]>(this.baseUrl);
  }

  create(guest: Guest): Observable<Guest> {
    return this.http.post<Guest>(this.baseUrl, guest);
  }

  update(id: number, guest: Partial<Guest>): Observable<Guest> {
    return this.http.patch<Guest>(`${this.baseUrl}/${id}`, guest);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
