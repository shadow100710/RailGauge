import { Routes } from '@angular/router';

import { LoginComponent } from './login/login';
import { MainLayoutComponent } from './layout/main-layout/main-layout';

import { DashboardComponent } from './pages/dashboard/dashboard';
import { HistoryComponent } from './pages/history/history';
import { AlertsComponent } from './pages/alerts/alerts';
import { DevicesComponent } from './pages/devices/devices';
import { ProfileComponent } from './pages/profile/profile';
import { UserManagementComponent } from './pages/user-management/user-management';

import { SectionSelectionComponent } from './pages/section-selection/section-selection';
import { DeviceSelectionComponent } from './pages/device-selection/device-selection';

import { SectionGuard } from './core/guards/section-guard';

export const routes: Routes = [

  // LOGIN (ENTRY POINT)
  {
    path: '',
    component: LoginComponent
  },

  // SETUP FLOW
  {
    path: 'section-selection',
    component: SectionSelectionComponent
  },

  {
    path: 'device-selection',
    component: DeviceSelectionComponent
  },

  // PROTECTED MAIN APP (LAYOUT WRAPPED)
  {
    path: '',
    component: MainLayoutComponent,
    children: [

      {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [SectionGuard]
      },

      {
        path: 'history',
        component: HistoryComponent
      },

      {
        path: 'alerts',
        component: AlertsComponent
      },

      {
        path: 'devices',
        component: DevicesComponent
      },

      {
        path: 'profile',
        component: ProfileComponent
      },

      {
        path: 'user-management',
        component: UserManagementComponent
      }

    ]
  },

  // FALLBACK
  {
    path: '**',
    redirectTo: ''
  }

];