import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

export interface ProductAsset {
  brandName: string;
  productName: string;
  highlights: string;
  audience: string;
  objective: string;
  vibe: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class AssetService {
  getDemoAssets(): ProductAsset[] {
    return [
      {
        brandName: 'Lumière Botanique',
        productName: 'Midnight Radiance Elixir',
        highlights: '24k gold flakes, rare orchid extract, premium anti-aging repair.',
        audience: '25-35',
        objective: 'Conversions',
        vibe: 'Luxury',
        imageUrl: `${environment.backendUrl}/static/images/P1_Botanical_Light.png`
      },
      {
        brandName: 'PURE CANVAS',
        productName: 'Cloud Barrier Cream',
        highlights: 'Fragrance-free, ceramide-rich, pure stripped-back hydration.',
        audience: '18-24 (Gen Z)',
        objective: 'Brand Awareness',
        vibe: 'Minimalist',
        imageUrl: `${environment.backendUrl}/static/images/P2_Pure_Canvas.png`
      },
      {
        brandName: 'Verdant Apothecary',
        productName: 'Moss & Mint Purifying Toner',
        highlights: 'Wild mint, green tea, natural BHAs to clarify and soothe.',
        audience: '20-40',
        objective: 'Engagement',
        vibe: 'Nature',
        imageUrl: `${environment.backendUrl}/static/images/P3_Verdant_Apothecary.png`
      }
    ];
  }
}