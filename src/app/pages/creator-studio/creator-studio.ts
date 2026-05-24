import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CampaignService } from '../../services/campaign'; 

@Component({
  selector: 'app-creator-studio',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './creator-studio.html'
})
export class CreatorStudio implements OnInit {
  private router = inject(Router);
  private campaignService = inject(CampaignService);

  campaignName = '';
  objective = 'Brand Awareness';
  brandName = '';
  productName = '';
  highlights = '';
  audience = '18-24';
  vibe = 'Luxury';
  isLoading = false;
  errorMessage = '';

  ngOnInit() {
    const navState = window.history.state;
    if (navState && navState.presetAsset) {
      const asset = navState.presetAsset;
      this.campaignName = `${asset.brandName} - ${asset.vibe} Campaign`;
      this.objective = asset.objective;
      this.brandName = asset.brandName;
      this.productName = asset.productName;
      this.highlights = asset.highlights;
      this.audience = asset.audience;
      this.vibe = asset.vibe;
    }
  }

  // FIXED: Added this function back so the HTML template doesn't crash
  onFileSelected(event: any) {
    console.log('File selected:', event.target.files[0]);
  }

  generateCampaign() {
    this.isLoading = true;
    this.errorMessage = '';

    const payload = {
      campaignName: this.campaignName,
      objective: this.objective,
      brandName: this.brandName,
      productName: this.productName,
      highlights: this.highlights,
      audience: this.audience,
      vibe: this.vibe
    };

    this.campaignService.generateCampaign(payload).subscribe({
      next: (response) => {
        if (response.status === 'Success') {
          // Pass the batch_id AND the variants array to the staging area
          this.router.navigate([`/staging/${response.batch_id}`], { 
            state: { variants: response.variants, batchId: response.batch_id } 
          });
        } else {
          this.errorMessage = response.message;
          this.isLoading = false;
        }
      },
      error: (err) => {
        this.errorMessage = 'Failed to connect to the backend.';
        this.isLoading = false;
      }
    });
  }
}