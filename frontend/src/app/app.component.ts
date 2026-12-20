import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

const API = 'http://127.0.0.1:4113/api/v1';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width:1100px;margin:0 auto;padding:24px">
      <header style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:16px;margin-bottom:24px">
        <div>
          <h1 style="margin:0;font-size:20px;color:#fff">WarehouseIQ Operations</h1>
          <p style="margin:4px 0 0;font-size:12px;color:#94a3b8">Bin Locations · Barcode Scans · Task Queues · Cycle Counts</p>
        </div>
        <button (click)="loadAll()" style="background:#0284c7;color:#fff;border:0;padding:8px 14px;border-radius:8px;cursor:pointer">Sync Floor</button>
      </header>

      <section style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:16px;margin-bottom:24px">
        <h2 style="margin:0 0 12px;font-size:14px">Barcode Scan Adjustment</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input [(ngModel)]="barcode" placeholder="Barcode (e.g. BC-1001-A)" style="background:#020617;border:1px solid #334155;color:#fff;padding:8px;border-radius:6px" />
          <input type="number" [(ngModel)]="delta" style="width:90px;background:#020617;border:1px solid #334155;color:#fff;padding:8px;border-radius:6px" />
          <button (click)="scan()" style="background:#10b981;color:#fff;border:0;padding:8px 14px;border-radius:6px;cursor:pointer">Submit Scan</button>
        </div>
      </section>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px">
        <section style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:16px">
          <h2 style="margin:0 0 12px;font-size:14px">Active Task Queue ({{ tasks().length }})</h2>
          <div *ngFor="let t of tasks()" style="border:1px solid #1e293b;border-radius:8px;padding:10px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-weight:600;font-size:13px">{{ t.taskCode }} · {{ t.type }}</div>
              <div style="font-size:12px;color:#94a3b8">{{ t.skuCode }} · Qty {{ t.quantity }} · Bin {{ t.bin?.code }}</div>
            </div>
            <button *ngIf="t.status !== 'COMPLETED'" (click)="complete(t.id)" style="background:#0284c7;color:#fff;border:0;padding:6px 10px;border-radius:6px;font-size:12px;cursor:pointer">Complete</button>
          </div>
        </section>

        <section style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:16px">
          <h2 style="margin:0 0 12px;font-size:14px">Bin Locations ({{ bins().length }})</h2>
          <div *ngFor="let b of bins()" style="border:1px solid #1e293b;border-radius:8px;padding:10px;margin-bottom:8px">
            <div style="font-weight:600;font-size:13px">{{ b.code }} (Zone {{ b.zone }})</div>
            <div *ngFor="let s of b.stock" style="font-size:12px;color:#94a3b8;margin-top:4px">
              {{ s.skuCode }} ({{ s.barcode }}): <strong style="color:#38bdf8">{{ s.quantity }}</strong> units
            </div>
          </div>
        </section>
      </div>
    </div>
  `,
})
export class AppComponent implements OnInit {
  bins = signal<any[]>([]);
  tasks = signal<any[]>([]);
  barcode = 'BC-1001-A';
  delta = -5;

  ngOnInit() { this.loadAll(); }

  async loadAll() {
    const [b, t] = await Promise.all([fetch(`${API}/bins`).then((r) => r.json()), fetch(`${API}/tasks`).then((r) => r.json())]);
    this.bins.set(b);
    this.tasks.set(t);
  }

  async scan() {
    await fetch(`${API}/scan`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ barcode: this.barcode, delta: Number(this.delta) }) });
    await this.loadAll();
  }

  async complete(id: string) {
    await fetch(`${API}/tasks/${id}/complete`, { method: 'PATCH' });
    await this.loadAll();
  }
}
