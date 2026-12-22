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
      <header style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:16px;margin-bottom:24px;gap:12px;flex-wrap:wrap">
        <div>
          <h1 style="margin:0;font-size:20px;color:#fff">WarehouseIQ Operations</h1>
          <p style="margin:4px 0 0;font-size:12px;color:#94a3b8">Bin Locations · Barcode Scans · Task Queues · Cycle Counts</p>
        </div>
        <button (click)="loadAll()" style="background:#0284c7;color:#fff;border:0;padding:8px 14px;border-radius:8px;cursor:pointer">Sync Floor</button>
      </header>

      <div *ngIf="errorMsg()" role="alert" style="background:#450a0a;border:1px solid #ef4444;color:#fecaca;padding:10px 14px;border-radius:8px;margin-bottom:16px;font-size:13px">{{ errorMsg() }}</div>
      <div *ngIf="statusMsg()" role="status" style="background:#064e3b;border:1px solid #10b981;color:#a7f3d0;padding:10px 14px;border-radius:8px;margin-bottom:16px;font-size:13px">{{ statusMsg() }}</div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px">
        <section style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:16px">
          <h2 style="margin:0 0 12px;font-size:14px">Barcode Scan Adjustment</h2>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <input [(ngModel)]="barcode" aria-label="Barcode" placeholder="Barcode (e.g. BC-1001-A)" style="background:#020617;border:1px solid #334155;color:#fff;padding:8px;border-radius:6px;flex:1" />
            <input type="number" [(ngModel)]="delta" aria-label="Quantity Delta" style="width:90px;background:#020617;border:1px solid #334155;color:#fff;padding:8px;border-radius:6px" />
            <button (click)="scan()" style="background:#10b981;color:#fff;border:0;padding:8px 14px;border-radius:6px;cursor:pointer">Submit Scan</button>
          </div>
        </section>

        <section style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:16px">
          <h2 style="margin:0 0 12px;font-size:14px">Create Floor Task</h2>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <select [(ngModel)]="taskType" aria-label="Task Type" style="background:#020617;border:1px solid #334155;color:#fff;padding:8px;border-radius:6px">
              <option value="PICKING">PICKING</option>
              <option value="PUT_AWAY">PUT_AWAY</option>
              <option value="RECEIVING">RECEIVING</option>
              <option value="PACKING">PACKING</option>
              <option value="CYCLE_COUNT">CYCLE_COUNT</option>
            </select>
            <select [(ngModel)]="taskBinId" aria-label="Bin Location" style="background:#020617;border:1px solid #334155;color:#fff;padding:8px;border-radius:6px">
              <option *ngFor="let b of bins()" [value]="b.id">{{ b.code }}</option>
            </select>
            <input [(ngModel)]="taskSku" aria-label="SKU Code" placeholder="SKU" style="width:100px;background:#020617;border:1px solid #334155;color:#fff;padding:8px;border-radius:6px" />
            <input type="number" min="1" [(ngModel)]="taskQty" aria-label="Task Quantity" style="width:70px;background:#020617;border:1px solid #334155;color:#fff;padding:8px;border-radius:6px" />
            <button (click)="createTask()" style="background:#0284c7;color:#fff;border:0;padding:8px 14px;border-radius:6px;cursor:pointer">Queue Task</button>
          </div>
        </section>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px">
        <section style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:16px">
          <h2 style="margin:0 0 12px;font-size:14px">Active Task Queue ({{ tasks().length }})</h2>
          <div *ngFor="let t of tasks()" style="border:1px solid #1e293b;border-radius:8px;padding:10px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-weight:600;font-size:13px">{{ t.taskCode }} · {{ t.type }} <span style="color:#38bdf8">[{{ t.status }}]</span></div>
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
  errorMsg = signal('');
  statusMsg = signal('');
  barcode = 'BC-1001-A';
  delta = -5;
  taskType = 'PICKING';
  taskBinId = '';
  taskSku = 'SKU-1001';
  taskQty = 10;

  ngOnInit() { this.loadAll(); }

  async loadAll() {
    this.errorMsg.set('');
    try {
      const [bRes, tRes] = await Promise.all([fetch(`${API}/bins`), fetch(`${API}/tasks`)]);
      if (!bRes.ok || !tRes.ok) throw new Error('Failed to sync warehouse state');
      const [b, t] = await Promise.all([bRes.json(), tRes.json()]);
      this.bins.set(b);
      this.tasks.set(t);
      if (!this.taskBinId && b.length > 0) this.taskBinId = b[0].id;
    } catch (e: any) {
      this.errorMsg.set(e?.message ?? 'Sync failed');
    }
  }

  async scan() {
    this.errorMsg.set('');
    this.statusMsg.set('');
    const res = await fetch(`${API}/scan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ barcode: this.barcode, delta: Number(this.delta) }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      this.errorMsg.set(Array.isArray(body.message) ? body.message.join(', ') : body.message ?? 'Barcode scan failed');
      return;
    }
    this.statusMsg.set(`Scanned ${this.barcode}: ${body.quantity} units remaining.`);
    await this.loadAll();
  }

  async createTask() {
    this.errorMsg.set('');
    this.statusMsg.set('');
    const res = await fetch(`${API}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: this.taskType, binId: this.taskBinId, skuCode: this.taskSku, quantity: Number(this.taskQty) }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      this.errorMsg.set(Array.isArray(body.message) ? body.message.join(', ') : body.message ?? 'Task creation failed');
      return;
    }
    this.statusMsg.set(`Queued task ${body.taskCode}.`);
    await this.loadAll();
  }

  async complete(id: string) {
    this.errorMsg.set('');
    const res = await fetch(`${API}/tasks/${id}/complete`, { method: 'PATCH' });
    if (!res.ok) {
      this.errorMsg.set('Failed to complete task');
      return;
    }
    this.statusMsg.set('Task marked COMPLETED.');
    await this.loadAll();
  }
}
