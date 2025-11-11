import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { AddCardComponent } from './components/add-card/add-card.component';
import { CardPreviewComponent } from './components/card-preview/card-preview.component';
import { ListCardsComponent } from './components/list-cards/list-cards.component';

@NgModule({
  declarations: [AppComponent, AddCardComponent, CardPreviewComponent , ListCardsComponent],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule, ReactiveFormsModule],
  bootstrap: [AppComponent]
})
export class AppModule { }
