import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Observable } from 'rxjs';

// Define the expected response interface
export interface UploadResponse {
  message: string;
  transactionsSaved: number;
}

export interface Transaction {
  e: {};
  id: string;
  closing_balance: number;
  deposit_amount: number;
  description: string;
  transaction_date: Date;
  withdrawal_amount: number;
  category: Category;
  include: boolean;
}

export interface Category {
  id: string;
  cat_name: string;
  cat_value: string;
}

export interface MonthlySummaryResponse {
  totalWithdrawal: number;
  totalDeposit: number;
  numberOfTransactions: number; // In TypeScript, 'number' can represent integers or floats
  netFlow: number;
  // categorySpendMap: { [key: string]: number }; // Map in Java becomes an index signature in TypeScript
}

export interface YearlySummary {
  total_withdrawal: number;
  total_deposit: number;
  num_transactions: number;
  net_flow: number;
}

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private baseUrl = 'http://localhost:8081/api/transactions'; // Adjust if your Spring Boot port is different

  constructor(private http: HttpClient) {}

  // Update the return type to UploadResponse
  uploadFile(file: File): Observable<UploadResponse> {
    const formData: FormData = new FormData();
    formData.append('file', file);
    return this.http.post<UploadResponse>(`${this.baseUrl}/upload`, formData);
  }

  getMonthlySpend(): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(
      `${this.baseUrl}/monthly-spend`
    );
  }

  getYearlySpend(): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(
      `${this.baseUrl}/yearly-spend`
    );
  }
  // New method to get monthly summary
  getMonthlySummary(
    year: number,
    month: number
  ): Observable<MonthlySummaryResponse> {
    return this.http.get<MonthlySummaryResponse>(
      `${this.baseUrl}/summary/${year}/${month}`
    );
  }

  getCustomSummary(dateObj: {
    startdate: Date | null;
    enddate: Date | null;
  }): Observable<MonthlySummaryResponse> {
    return this.http.post<MonthlySummaryResponse>(
      `${this.baseUrl}/customSummary`,
      dateObj
    );
  }

  getYearlySummary(year: number): Observable<YearlySummary> {
    return this.http.get<YearlySummary>(`${this.baseUrl}/summary/${year}`);
  }

  getAllTransactions(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}`);
  }

  updateTransaction(transaction: Transaction): Observable<any> {
    return this.http.put(`${this.baseUrl}/${transaction.id}`, transaction);
  }

  getAllCategories(): Observable<any> {
    return this.http.get(`${this.baseUrl}/category`);
  }
}
