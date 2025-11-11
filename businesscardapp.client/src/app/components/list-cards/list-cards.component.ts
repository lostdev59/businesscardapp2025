import { Component, OnInit } from '@angular/core';
import { BusinessCardService } from '../../services/business-card.service';
import { BusinessCardReadDto } from '../../models/business-card.model';
import * as Papa from 'papaparse';

@Component({
  selector: 'app-list-cards',
  templateUrl: './list-cards.component.html'
})
export class ListCardsComponent implements OnInit {
  cards: BusinessCardReadDto[] = [];
  filter = { name: '', email: '', phone: '', gender: '' };

  previewCsvRows: any[] = [];
  previewXmlText = '';

  constructor(private svc: BusinessCardService) { }

  ngOnInit(): void { this.load(); }

  load() {
    this.svc.getAll().subscribe({
      next: (r) => {
        console.log('Cards loaded:', r);
        this.cards = r;
      },
      error: (e) => console.error('Load failed', e)
    });
  }

  applyFilter() {
    this.svc.filter(this.filter).subscribe(r => this.cards = r);
  }

  delete(id: string) {
    if (!confirm('Delete?')) return;
    this.svc.delete(id).subscribe({
      next: () => this.cards = this.cards.filter(c => c.id !== id),
      error: _ => alert('Delete failed')
    });
  }

  exportCsv() {
    this.svc.exportCsv().subscribe(blob => this.saveBlob(blob, 'BusinessCards.csv'));
  }

  exportXml() {
    this.svc.exportXml().subscribe(blob => this.saveBlob(blob, 'BusinessCards.xml'));
  }

  onCsvSelected(files: FileList | null) {
    if (!files || files.length === 0) return;
    const file = files[0];

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res: any) => {
        this.previewCsvRows = res.data?.slice(0, 10) || [];
        if (confirm(`Preview shows ${this.previewCsvRows.length} rows (showing up to 10). Import to server?`)) {
          this.svc.importCsv(file).subscribe({
            next: _ => { alert('CSV imported'); this.load(); },
            error: _ => alert('Import failed')
          });
        }
      },
      error: _ => alert('Failed to parse CSV for preview')
    });
  }

  onXmlSelected(files: FileList | null) {
    if (!files || files.length === 0) return;
    const file = files[0];

    const reader = new FileReader();
    reader.onload = () => {
      const text = (reader.result as string) || '';
      this.previewXmlText = text.substring(0, 2000);
      if (confirm('XML preview loaded. Import to server?')) {
        this.svc.importXml(file).subscribe({
          next: _ => { alert('XML imported'); this.load(); },
          error: _ => alert('Import failed')
        });
      }
    };
    reader.readAsText(file);
  }

  private saveBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  }
}
