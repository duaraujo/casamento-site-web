import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { environment } from 'src/app/environment';

@Component({
  selector: 'app-galeria',
  templateUrl: './galeria.component.html',
  styleUrls: ['./galeria.component.scss'],
})
export class GaleriaComponent {
  private apiBase = `${environment.apiUrl}`;
  album = '2025-09-05';
  page = 1;
  pageSize = 30;
  photos: any[] = [];
  hasMore = true;

  constructor(private http: HttpClient) {}
  ngOnInit() {
    this.fetch();
  }

  async fetch() {
    const res = await this.http
      .get<any>(
        `${this.apiBase}/photos?album=${this.album}&page=${this.page}&pageSize=${this.pageSize}`
      )
      .toPromise();
    this.photos.push(...res.items);
    this.hasMore = this.photos.length < res.total;
  }
  loadMore() {
    this.page++;
    this.fetch();
  }
  cdnUrl(p: any) {
    return `https://storage.googleapis.com/${
      p.bucket || 'eduevila-wedding-photos'
    }/${encodeURIComponent(p.object_name)}`;
  }
  openDialog(p: any) {
    /* opcional: abrir MatDialog com carrossel */
  }
}
