import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CampaignService } from '../../services/campaign';
import { environment } from '../../../environments/environment';
@Component({
  selector: 'app-staging-area',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './staging-area.html'
})
export class StagingArea implements OnInit {
  private router = inject(Router);
  private campaignService = inject(CampaignService);
  private cdr = inject(ChangeDetectorRef);

  variants: any[] = [];
  batchId!: number;
  isDeploying = false;
  isRegenerating = false;
  errorMessage = '';
  
  // NEW: Lightbox State Variable
  selectedImage: string | null = null;

 backendUrl = environment.backendUrl;

  ngOnInit() {
    const navState = window.history.state;
    if (navState && navState.variants) {
      this.variants = navState.variants;
      this.batchId = navState.batchId;
    } else {
      this.router.navigate(['/creator']);
    }
  }

  // NEW: Functions to handle full-screen viewing
  openImage(url: string) {
    this.selectedImage = url;
  }

  closeImage() {
    this.selectedImage = null;
  }

  regenerateCaptions() {
    if (!this.batchId) return;
    
    this.isRegenerating = true;
    this.errorMessage = ''; 
    console.log("⏳ Pinging Backend for New Captions...");
   
    this.campaignService.regenerateCaptions(this.batchId).subscribe({
      next: (response) => {
        if (response.status === 'Success') {
          const updatedVariants = [...this.variants];
          for (let i = 0; i < 3; i++) {
            if (updatedVariants[i] && response.new_captions[i]) {
              updatedVariants[i].caption = response.new_captions[i];
            }
          }
          this.variants = updatedVariants;
        } else {
          this.errorMessage = 'Backend Error: ' + response.message;
        }
        
        this.isRegenerating = false;
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        this.errorMessage = 'API Connection Error. Is FastAPI running?';
        this.isRegenerating = false;
        this.cdr.detectChanges();
      }
    });
  }

  deployToSocialMedia() {
    if (!this.batchId) return;
    this.isDeploying = true;
    this.errorMessage = '';

    this.campaignService.optimizeCampaign(this.batchId).subscribe({
      next: (response) => {
        if (response.status === 'Success') {
          this.router.navigate(['/monitor', this.batchId]);
        } else {
          this.errorMessage = response.message;
          this.isDeploying = false;
          this.cdr.detectChanges();
        }
      },
      error: () => {
        this.errorMessage = 'Optimization trigger failed.';
        this.isDeploying = false;
        this.cdr.detectChanges();
      }
    });
  }
}