import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import {
  Transaction,
  TransactionService,
} from '../../../services/transaction.service';

@Component({
  selector: 'app-transactions',
  standalone: false,
  templateUrl: './transactions.html',
  styleUrl: './transactions.css',
})
export class Transactions implements OnInit {
  transactionResponse: Transaction[] = [];
  categories: any;
  displayedColumns: string[] = [
    'id',
    'transactionDate',
    'description',
    'withdrawalAmount',
    'depositAmount',
    'closingBalance',
    'category',
    'include',
  ];
  dataSource = new MatTableDataSource<Transaction>();
  constructor(
    private transactionService: TransactionService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  ngOnInit(): void {
    this.transactionService.getAllCategories().subscribe({
      next: (res: any) => {
        console.log(res);
        this.categories = res;
      },
      error: (error) => {
        console.error('Error fetching transactions:', error);
        this.snackBar.open('Failed to load transactions.', 'Close', {
          duration: 3000,
        });
      },
    });
    this.transactionService.getAllTransactions().subscribe({
      next: (res: any) => {
        this.transactionResponse = res;
        this.dataSource.data = this.transactionResponse;
        console.log(res);
      },
      error: (error) => {
        console.error('Error fetching transactions:', error);
        this.snackBar.open('Failed to load transactions.', 'Close', {
          duration: 3000,
        });
      },
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  updateTransaction(element: Transaction): void {
    console.log(element);
    this.transactionService.updateTransaction(element).subscribe({
      next: () => {
        this.refreshTable();
        this.snackBar.open('Transaction updated successfully', 'Close', {
          duration: 2000,
        });
      },
      error: (error) => {
        console.error('Error updating transaction:', error);
        this.snackBar.open('Failed to update transaction', 'Close', {
          duration: 3000,
        });
      },
    });
  }

  refreshTable() {
    this.transactionService.getAllTransactions().subscribe((res) => {
      this.transactionResponse = res;
      this.dataSource.data = this.transactionResponse;
    });
  }
}
