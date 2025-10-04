import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import {AppRoutingModule} from './app-routing.module';
import {HomeComponent} from './pages/home/home.component';
import {APP_BASE_HREF, CommonModule} from '@angular/common';
import {ConfigService} from './services/config.service';
import {ImageLoaderService} from './services/imageLoader.service';
import {ThemePreloader} from './services/themePreloader.service';
import {ThemeSpinner} from './services/themeSpinner.service';
import {AppState} from './app-service';
import {GlobalState} from './global.state';
import {HttpClientModule} from '@angular/common/http';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { ProductComponent } from './pages/product/product.component';
import { Product2Component } from './pages/product2/product2.component';

// Application wide providers
const APP_PROVIDERS = [
  AppState,
  GlobalState
];

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ProductComponent,
    Product2Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    CommonModule
  ],
  providers: [
    {provide: APP_BASE_HREF, useValue: '/'},
    ConfigService,
    ImageLoaderService,
    ThemePreloader,
    ThemeSpinner,
    APP_PROVIDERS
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
