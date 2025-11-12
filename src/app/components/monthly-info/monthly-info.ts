import { KeyValue } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  MonthlySummaryResponse,
  TransactionService,
} from '../../../services/transaction.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-monthly-info',
  standalone: false,
  templateUrl: './monthly-info.html',
  styleUrl: './monthly-info.css',
  providers: [provideNativeDateAdapter()],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MonthlyInfo implements OnInit {
  // isLoading : boolean = true;
  startDate!: Date;
  endDate!: Date;
  monthlySummary: MonthlySummaryResponse | null = null;

  constructor(
    private transactionService: TransactionService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
  }

  fetchCustomSummary(): void {
    if (!this.startDate || !this.endDate) {
      this.snackBar.open('Please select the dates.', 'Dismiss', {
        duration: 3000,
      });
      return;
    }
    let dateObj = {
      startdate: this.startDate ? this.startDate : null,
      enddate: this.endDate ? this.endDate : null,
    };
    this.transactionService.getCustomSummary(dateObj).subscribe({
      next: (data: MonthlySummaryResponse) => {
        this.monthlySummary = data;
        this.cdr.detectChanges();
        return;
      },
      error: (error: HttpErrorResponse) => {
        this.snackBar.open('Failed to load custom period summary.', 'Dismiss', {
          duration: 3000,
        });
        console.error('Error fetching monthly summary:', error);
        this.monthlySummary = null;
      },
    });
  }

  trackByCategory(index: number, item: KeyValue<string, number>): string {
    return item.key;
  }
}
