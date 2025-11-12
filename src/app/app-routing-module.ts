import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { App } from './app';
import { MonthlyInfo } from './components/monthly-info/monthly-info';
import { Stats } from './components/stats/stats';
import { Upload } from './components/upload/upload';
import { YearlyInfo } from './components/yearly-info/yearly-info';
import { Transactions } from './components/transactions/transactions';

const routes: Routes = [
  { path: '', redirectTo: '/upload', pathMatch: 'full' },
  { path: 'upload', component: Upload }, // Route to UploadComponent
  { path: 'monthly-info', component: MonthlyInfo },
  { path: 'yearly-info', component: YearlyInfo },
  { path: 'stats', component: Stats },
  {path: 'transactions', component: Transactions},
  { path: '**', redirectTo: '/upload' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

