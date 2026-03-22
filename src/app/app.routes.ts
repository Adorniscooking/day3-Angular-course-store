import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { ContactComponent } from './pages/contact/contact.component';
import { WebDevelopmentComponent } from './pages/web-development/web-development.component';
import { DataScienceComponent } from './pages/data-science/data-science.component';
import { UiUxDesignComponent } from './pages/ui-ux-design/ui-ux-design.component';
import { MobileDevelopmentComponent } from './pages/mobile-development/mobile-development.component';
import { StoreComponent } from './pages/store/store.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'store', component: StoreComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'web-development', component: WebDevelopmentComponent },
  { path: 'data-science', component: DataScienceComponent },
  { path: 'ui-ux-design', component: UiUxDesignComponent },
  { path: 'mobile-development', component: MobileDevelopmentComponent },
  { path: '**', redirectTo: '' }
];
