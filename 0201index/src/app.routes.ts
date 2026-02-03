import { Component } from '@angular/core';

import { Routes } from '@angular/router';
import { FirstComponent } from './app/roles/first/first.component';
import { SecondComponent } from './app/roles/second/second.component';
import { AppComponent } from './app/app.component';
import { ChildAComponent } from './app/roles/child-a/child-a.component';


export const routes: Routes = [
{path:'first/:id',component:FirstComponent,children:[{

path:'child-a/:id2',component:ChildAComponent}
]},
{path:'second',component:SecondComponent,children:[{
  path:'second-1',component:SecondComponent}
]},
{path:'abc',redirectTo:'/first',pathMatch:'full'},
{path:'**',component:AppComponent},
]
