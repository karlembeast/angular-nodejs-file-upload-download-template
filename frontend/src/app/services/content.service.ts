import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GET_EXCEL_DATA_URL, GET_JSON_DATA_URL } from '../constants/urls';

@Injectable({
  providedIn: 'root'
})
export class ContentService {

  constructor(private http: HttpClient) {}

  getContent(): Observable<any> {
    return this.http.get(GET_EXCEL_DATA_URL);
  }
}
