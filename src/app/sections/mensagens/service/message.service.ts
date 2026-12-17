import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/app/environment';

export interface Message {
  id?: number;
  nome: string;
  texto: string;
  createdAt?: string;
}

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private baseUrl = `${environment.apiUrl}/messages`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Message[]> {
    return this.http.get<Message[]>(this.baseUrl);
  }

  create(message: Message): Observable<Message> {
    return this.http.post<Message>(this.baseUrl, message);
  }
}