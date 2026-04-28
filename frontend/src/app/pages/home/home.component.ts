import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { DOWNLOAD_URL, GET_FILE_LIST_URL, UPLOAD_URL } from 'src/app/constants/urls';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  selectedFile: File | null = null;
  fileList: string[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchFileList();
  }

  upload() {
    if (!this.selectedFile) {
      console.error('No file selected');
      return;
    }

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    console.log(this.selectedFile);

    this.http.post(UPLOAD_URL, formData).subscribe(
      (response) => {
        this.fetchFileList();
        console.log('Upload success:', response);
      },
      (error) => {
        console.error('Upload error:', error);
      }
    );
  }

  download(file: string) {
    this.http.get(`${DOWNLOAD_URL}`, {
      params: { filename: file },
      responseType: 'blob'
    }).subscribe(
      (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = file; // keep the original filename
        a.click();
        window.URL.revokeObjectURL(url);
      },
      (error) => {
        console.error('Download error:', error);
      }
    );
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  fetchFileList() {
    this.http.get(GET_FILE_LIST_URL).subscribe(
      (response: any) => {
        this.fileList = response;
      },
      (error) => {
        console.error('Could not load files:', error);
      }
    );
  }
  
}
