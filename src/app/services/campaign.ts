import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CampaignService {
  private http = inject(HttpClient);

  generateCampaign(payload: any): Observable<any> {
    // Dynamically retrieve the logged-in User's ID from LocalStorage
    const sessionStr = localStorage.getItem('vibe_session');
    let userId = null;
    
    if (sessionStr) {
      const session = JSON.parse(sessionStr);
      userId = session.user_id;
    }

    // Attach the user_id to the payload being sent to FastAPI
    const enrichedPayload = {
      ...payload,
      user_id: userId
    };

    return this.http.post(`${environment.apiUrl}/campaigns/generate`, enrichedPayload);
  }

  regenerateCaptions(batchId: number): Observable<any> {
    return this.http.post(`${environment.apiUrl}/campaigns/regenerate-captions`, { batch_id: batchId });
  }

  optimizeCampaign(batchId: number): Observable<any> {
    return this.http.post(`${environment.apiUrl}/campaigns/optimize/${batchId}`, {});
  }
}