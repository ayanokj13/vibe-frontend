import { Injectable } from '@angular/core';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  private socket$!: WebSocketSubject<any>;

  public connect(batchId: number): WebSocketSubject<any> {
    if (!this.socket$ || this.socket$.closed) {
      const url = `${environment.wsUrl}/evolution/${batchId}`;
      this.socket$ = webSocket(url);
      console.log(`📡 Connected to Live Monitor stream for Batch: ${batchId}`);
    }
    return this.socket$;
  }

  public disconnect() {
    if (this.socket$) {
      this.socket$.complete();
      console.log('❌ Disconnected from stream.');
    }
  }
}