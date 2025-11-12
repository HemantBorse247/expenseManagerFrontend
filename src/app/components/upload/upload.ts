import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  TransactionService,
  UploadResponse,
} from '../../../services/transaction.service';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.html',
  standalone: false,
  styleUrls: ['./upload.css'],
})
export class Upload implements OnInit {
  selectedFile: File | null = null;
  uploading = false;

  constructor(
    private transactionService: TransactionService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // No specific initialization needed for upload component
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  onUpload(): void {
    if (!this.selectedFile) {
      this.snackBar.open('Please select a file first.', 'Dismiss', {
        duration: 3000,
      });
      return;
    }

    this.uploading = true;
    this.transactionService.uploadFile(this.selectedFile).subscribe({
      next: (response: UploadResponse) => {
        this.snackBar.open(
          response.message +
            ' ' +
            response.transactionsSaved +
            ' transactions saved.',
          'Success',
          { duration: 5000 }
        );
        this.selectedFile = null; // Clear selected file after successful upload
        this.uploading = false;
        // Optionally, you might want to trigger a refresh in MonthlyInfoComponent or navigate there
        // this.router.navigate(['/monthly-info']); // Requires importing Router
      },
      error: (error: HttpErrorResponse) => {
        let errorMessage = 'An unknown error occurred.';
        if (error.error instanceof ErrorEvent) {
          errorMessage = `Error: ${error.error.message}`;
        } else if (
          error.error &&
          typeof error.error === 'object' &&
          error.error.message
        ) {
          errorMessage = `Error: ${error.status} - ${error.error.message}`;
        } else {
          errorMessage = `Error: ${error.status} - ${
            error.message || error.error
          }`;
        }
        this.snackBar.open(`Upload failed: ${errorMessage}`, 'Dismiss', {
          duration: 7000,
        });
        this.uploading = false;
      },
    });
  }
}
