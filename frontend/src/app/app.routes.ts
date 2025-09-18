import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { LoginComponent } from './auth/components/login.component';
import { StudentDashboardComponent } from './student/components/dashboard.component';
import { TeacherDashboardComponent } from './teacher/components/dashboard.component';
import { AdminDashboardComponent } from './admin/components/dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: '/auth/login', pathMatch: 'full' },
  { path: 'auth/login', component: LoginComponent },
  { 
    path: 'student', 
    component: StudentDashboardComponent,
    canActivate: [AuthGuard],
    data: { role: 'STUDENT' }
  },
  { 
    path: 'teacher', 
    component: TeacherDashboardComponent,
    canActivate: [AuthGuard],
    data: { role: 'TEACHER' }
  },
  { 
    path: 'admin', 
    component: AdminDashboardComponent,
    canActivate: [AuthGuard],
    data: { role: 'ADMIN' }
  },
  { path: '**', redirectTo: '/auth/login' }
];
