import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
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
  constructor(
    private transactionService: TransactionService,
    private snackBar: MatSnackBar
  ) {}
  ngOnInit(): void {
    this.transactionService
      .getAllTransactions()
      .subscribe({
        next: (res: Transaction[]) => {
          this.transactionResponse = res;
          console.log(res);
        },
        error: (error) => {
          console.log(error);
        },
      });
  }
}
