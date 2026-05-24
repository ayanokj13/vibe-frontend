import { Component, AfterViewInit, ViewChild, ElementRef, OnInit, OnDestroy, inject, ChangeDetectorRef } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';
import { WebsocketService } from '../../services/websocket';
import { environment } from '../../../environments/environment'; // <-- IMPORT ADDED

@Component({
  selector: 'app-live-monitor',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './live-monitor.html'
})
export class LiveMonitor implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('rewardChart') rewardChart!: ElementRef;
  chart: any;
  private route = inject(ActivatedRoute);
  private wsService = inject(WebsocketService);
  private cdr = inject(ChangeDetectorRef);

  batchId!: number;
  isOptimizing = true;
  selectedImage: string | null = null;
  campaignVariants: any[] = [];

  chartLabels: string[] = ['Iter 0 (Base)']; 
  chartData: number[] = [4.5]; 

  ngOnInit() {
    this.batchId = Number(this.route.snapshot.paramMap.get('campaignId'));
    this.loadState();
  }

  ngAfterViewInit() {
    this.createChart();
    if (this.isOptimizing) {
      this.startLiveStream();
    }
  }

  openImage(url: string) { this.selectedImage = url; }
  closeImage() { this.selectedImage = null; }

  saveState() {
    const state = {
      isOptimizing: this.isOptimizing,
      campaignVariants: this.campaignVariants,
      chartLabels: this.chartLabels,
      chartData: this.chartData
    };
    sessionStorage.setItem('vibe_monitor_state_' + this.batchId, JSON.stringify(state));
  }

  loadState() {
    const saved = sessionStorage.getItem('vibe_monitor_state_' + this.batchId);
    if (saved) {
      const state = JSON.parse(saved);
      this.isOptimizing = state.isOptimizing;
      this.campaignVariants = state.campaignVariants || [];
      this.chartLabels = state.chartLabels || ['Iter 0 (Base)'];
      this.chartData = state.chartData || [4.5];
    }
  }

  startLiveStream() {
    if (!this.batchId) return;

    this.wsService.connect(this.batchId).subscribe({
      next: (msg: any) => {
        if (msg.type === 'ITERATION_UPDATE') {
          
          this.campaignVariants.push({
            iteration: msg.iteration,
            // FIXED: Using environment.backendUrl instead of localhost
            image: `${environment.backendUrl}${msg.img_url}`,
            prompt: msg.prompt_used,
            rlScore: msg.metrics.reward_rt,
            ctr: msg.social_stats.ctr,
            likes: msg.social_stats.likes,
            sentiment: msg.social_stats.sentiment,
            caption: msg.caption
          });

          this.chartLabels.push(`Iter ${msg.iteration}`);
          this.chartData.push(msg.metrics.reward_rt);
          
          if (this.chart) {
            this.chart.update();
          }

          this.saveState();
          this.cdr.detectChanges();
         
        } else if (msg.type === 'STATUS' && msg.status === 'DONE') {
          this.isOptimizing = false;
          this.saveState();
          this.cdr.detectChanges();
        }
      }
    });
  }

  ngOnDestroy() {
    this.wsService.disconnect();
  }

  createChart() {
    this.chart = new Chart(this.rewardChart.nativeElement, {
      type: 'line',
      data: {
        labels: this.chartLabels,
        datasets: [{
          label: 'RL Reward Score (Rt)',
          data: this.chartData,
          borderColor: '#a855f7', 
          backgroundColor: 'rgba(168, 85, 247, 0.1)',
          borderWidth: 3, 
          fill: true, 
          tension: 0.4,
          pointBackgroundColor: '#d4af37', 
          pointRadius: 5
        }]
      },
      options: {
        responsive: true, 
        maintainAspectRatio: false,
        scales: {
          y: { 
            beginAtZero: true, 
            grid: { color: 'rgba(156, 163, 175, 0.2)' }, 
            ticks: { color: '#6b7280', font: { size: 13 } } 
          },
          x: { 
            grid: { display: false }, 
            ticks: { color: '#6b7280', font: { size: 13 } } 
          }
        },
        plugins: { legend: { display: false } }
      }
    });
  }
}