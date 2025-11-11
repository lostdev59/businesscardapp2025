import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddCardComponent } from './components/add-card/add-card.component';
import { ListCardsComponent } from './components/list-cards/list-cards.component';

const routes: Routes = [
  { path: '', component: ListCardsComponent },
  { path: 'add', component: AddCardComponent }, 
  { path: '**', redirectTo: '' }
];

@NgModule(
  {
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
  })
export class AppRoutingModule { }
