import { Routes } from '@angular/router';
import { BookComponent } from '../book/pages/book/book.component';

const routes: Routes = [
  {
    path: '',
    component: BookComponent
  }
];

export class BookRoutingModule {}