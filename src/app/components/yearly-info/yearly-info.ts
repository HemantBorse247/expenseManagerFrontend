import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TransactionService, YearlySummary } from '../../../services/transaction.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-yearly-info',
  standalone: false,
  templateUrl: './yearly-info.html',
  styleUrl: './yearly-info.css',
})
export class YearlyInfo implements OnInit {
  selectedYear: number;
  availableYears: number[] = [];
  isLoading = false;
  yearlySummary: YearlySummary | null = null;
  constructor(
    private transactionService: TransactionService,
    private snackBar: MatSnackBar
  ) {
    const today = new Date();
    this.selectedYear = today.getFullYear();
    for (let i = this.selectedYear - 10; i <= this.selectedYear + 1; i++) {
      this.availableYears.push(i);
    }
  }
 ngOnInit(): void {
     this.fetchYearlySummary();
   }

  fetchYearlySummary(): void {
    if (!this.selectedYear) {
      this.snackBar.open('Please select the year.', 'Dismiss', {
        duration: 3000,
      });
      return;
    }

    this.isLoading = true;
    this.transactionService
      .getYearlySummary(this.selectedYear)
      .subscribe({
        next: (data: YearlySummary) => {
          this.yearlySummary = data;
          this.isLoading = false;
        },
        error: (error: HttpErrorResponse) => {
          this.snackBar.open('Failed to load Yearly summary.', 'Dismiss', {
            duration: 3000,
          });
          console.error('Error fetching monthly summary:', error);
          this.yearlySummary = null; // Clear previous data on error
          this.isLoading = false;
        },
      });
  }
}
