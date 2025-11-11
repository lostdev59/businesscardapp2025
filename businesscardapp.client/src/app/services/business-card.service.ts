import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BusinessCardReadDto, BusinessCardCreateDto } from '../models/business-card.model';
import { environment } from '../../environments/environment';
const base = `${environment.apiUrl}/BusinessCards`;

@Injectable({ providedIn: 'root' })
export class BusinessCardService {
  constructor(private http: HttpClient) { }

  getAll(): Observable<BusinessCardReadDto[]> {
    return this.http.get<BusinessCardReadDto[]>(base);
  }

  filter(f: any): Observable<BusinessCardReadDto[]> {
    let params = new HttpParams();
    Object.keys(f || {}).forEach(k => {
      const v = f[k];
      if (v !== null && v !== undefined && v !== '') params = params.set(k, v);
    });
    return this.http.get<BusinessCardReadDto[]>(`${base}/filter`, { params });
  }

  create(dto: BusinessCardCreateDto): Observable<BusinessCardReadDto> {
    return this.http.post<BusinessCardReadDto>(base, dto);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${base}/${id}`);
  }

  exportCsv(): Observable<Blob> {
    return this.http.get(`${base}/export/csv`, { responseType: 'blob' });
  }

  exportXml(): Observable<Blob> {
    return this.http.get(`${base}/export/xml`, { responseType: 'blob' });
  }

  importCsv(file: File): Observable<any> {
    const fd = new FormData();
    fd.append('file', file, file.name);
    return this.http.post(`${base}/import/csv`, fd);
  }

  importXml(file: File): Observable<any> {
    const fd = new FormData();
    fd.append('file', file, file.name);
    return this.http.post(`${base}/import/xml`, fd);
  }
}
