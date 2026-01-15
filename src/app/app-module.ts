import { provideHttpClient, withFetch } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms'; // For ngModel
import { BrowserModule } from '@angular/platform-browser';
import { MatCheckboxModule } from '@angular/material/checkbox';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { App } from './app';
import { AppRoutingModule } from './app-routing-module';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {
  MatDatepicker,
  MatDatepickerModule,
} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field'; // For mat-form-field
import { MatIconModule } from '@angular/material/icon'; // Import MatIconModule
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select'; // For mat-select
import { MatSidenavModule } from '@angular/material/sidenav'; // Import MatSidenavModule
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MonthlyInfo } from './components/monthly-info/monthly-info';
import { Stats } from './components/stats/stats';
import { Upload } from './components/upload/upload';
import { YearlyInfo } from './components/yearly-info/yearly-info';
import { Transactions } from './components/transactions/transactions';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

@NgModule({
  declarations: [App, MonthlyInfo, Stats, Upload, YearlyInfo, Transactions],
  imports: [
    AppRoutingModule,
    BrowserModule,
    FormsModule,
    BrowserAnimationsModule,
    MatToolbarModule,
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    MatSnackBarModule,
    MatTableModule,
    MatSidenavModule,
    MatIconModule,
    MatListModule,
    MatSelectModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatDatepicker,
    MatPaginator,
    MatPaginatorModule,
    MatSort,
    MatSortModule,
    MatCheckboxModule,
    MatDialogModule
  ],
  providers: [provideHttpClient(withFetch())],
  bootstrap: [App],
})
export class AppModule {}
