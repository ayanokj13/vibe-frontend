import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { CreatorStudio } from './pages/creator-studio/creator-studio';
import { StagingArea } from './pages/staging-area/staging-area';
import { LiveMonitor } from './pages/live-monitor/live-monitor';
import { AssetLibrary } from './pages/asset-library/asset-library';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'creator', component: CreatorStudio },
  { path: 'staging/:campaignId', component: StagingArea },
  { path: 'monitor/:campaignId', component: LiveMonitor },
  { path: 'assets', component: AssetLibrary }
];