import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { environment } from 'src/app/environment';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss'],
})
export class UploadComponent {
  private apiBase = `${environment.apiUrl}`;

  files: {
    file: File;
    preview: string;
    progress: number;
    uploading: boolean;
    photoId?: number;
  }[] = [];
  album = '';
  token = '';
  uploading = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    const params = new URLSearchParams(window.location.search);
    this.album = params.get('album') || '2025-09-05';
    this.token = params.get('t') || '';
  }

  onDragOver(e: DragEvent) {
    e.preventDefault();
  }
  onDrop(e: DragEvent) {
    e.preventDefault();
    if (!e.dataTransfer?.files?.length) return;
    this.addFiles(e.dataTransfer.files);
  }
  onFileSelect(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files?.length) this.addFiles(input.files);
  }
  addFiles(fileList: FileList) {
    Array.from(fileList)
      .slice(0, 10)
      .forEach((file) => {
        if (!file.type.startsWith('image/')) return;
        const reader = new FileReader();
        const item = { file, preview: '', progress: 0, uploading: false };
        reader.onload = () => (item.preview = reader.result as string);
        reader.readAsDataURL(file);
        this.files.push(item);
      });
  }
  remove(i: number) {
    this.files.splice(i, 1);
  }

  async startUpload() {
    this.uploading = true;
    for (const f of this.files) {
      if (f.progress === 100) continue;
      f.uploading = true;
      try {
        const dto = {
          album: this.album,
          fileName: f.file.name,
          contentType: f.file.type || 'image/jpeg',
          token: this.token,
        };
        const res = await this.http
          .post<any>(`${this.apiBase}/photos/upload-url`, dto)
          .toPromise();
        const putRes = await fetch(res.uploadUrl, {
          method: 'PUT',
          headers: { 'Content-Type': f.file.type },
          body: f.file,
        });
        if (!putRes.ok) throw new Error('Falha no upload');
        f.photoId = res.photoId;
        f.progress = 100;
        await this.http
          .post(`${this.apiBase}/photos/confirm`, {
            photoId: res.photoId,
            sizeBytes: f.file.size,
          })
          .toPromise();
      } catch (err) {
        console.error(err);
      } finally {
        f.uploading = false;
      }
    }
    this.uploading = false;
  }
}
