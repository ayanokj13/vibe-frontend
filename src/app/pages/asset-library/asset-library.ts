import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AssetService, ProductAsset } from '../../services/asset';

@Component({
  selector: 'app-asset-library',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './asset-library.html'
})
export class AssetLibrary implements OnInit {
  private assetService = inject(AssetService);
  private router = inject(Router);
  
  assets: ProductAsset[] = [];
  activeTab: 'inventory' | 'templates' = 'templates';

  ngOnInit() {
    this.assets = this.assetService.getDemoAssets();
  }


  launchWithAsset(asset: ProductAsset) {
    this.router.navigate(['/creator'], { state: { presetAsset: asset } });
  }
}