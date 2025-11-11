import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { BusinessCardService } from '../../services/business-card.service';
import { BusinessCardCreateDto } from '../../models/business-card.model';
import * as Papa from 'papaparse';

type ImportKind = 'csv' | 'xml';

@Component({
  selector: 'app-add-card',
  templateUrl: './add-card.component.html'
})
export class AddCardComponent {
  form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    gender: ['Male', Validators.required],
    dateOfBirth: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    address: ['', Validators.required]
  });

  photoBase64: string | null = null;
  photoError: string | null = null;

  showPreview = false;
  showImportModal = false;
  importKind: ImportKind | null = null;
  selectedFile: File | null = null;
  submitted = false;

  csvPreview: any[] = [];
  csvKeys: string[] = [];
  xmlPreview: any[] = [];
  xmlKeys: string[] = [];

  constructor(private fb: FormBuilder, private svc: BusinessCardService) { }

  get f() { return this.form.controls; }

  onPhotoChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files && input.files[0];
    if (!file) return;

    if (file.size > 1_000_000) {
      this.photoError = 'Photo must be <= 1MB.';
      alert(this.photoError);
      input.value = '';
      this.photoBase64 = null;
      return;
    }

    this.photoError = null;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const idx = dataUrl.indexOf('base64,');
      this.photoBase64 = idx >= 0 ? dataUrl.substring(idx + 7) : dataUrl;
    };
    reader.readAsDataURL(file);
  }

  get cardValue(): BusinessCardCreateDto {
    const v = this.form.value;
    return {
      name: v.name ?? '',
      gender: v.gender ?? 'Male',
      dateOfBirth: v.dateOfBirth || undefined,
      email: v.email || undefined,
      phone: v.phone || undefined,
      address: v.address || undefined,
      photoBase64: this.photoBase64
    };
  }

  openCreatePreview() {
    this.submitted = true;
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.showPreview = true;
  }

  confirmCreate() {
    const dto: BusinessCardCreateDto = this.cardValue;
    this.svc.create(dto).subscribe({
      next: _ => {
        alert('Created');
        this.form.reset();
        this.photoBase64 = null;
        this.showPreview = false;
        this.submitted = false;
      },
      error: e => {
        console.error(e);
        alert('Create failed');
      }
    });
  }

  cancelCreate() { this.showPreview = false; }

  onCsvSelected(event: any) {
    const file = event.target.files?.[0];
    if (!file) return;
    this.selectedFile = file;
    this.importKind = 'csv';

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res: any) => {
        this.csvPreview = (res.data || []).slice(0, 10);
        this.csvKeys = Object.keys(this.csvPreview[0] || {});
        this.showImportModal = true;
      },
      error: (err) => { console.error('CSV parse error', err); alert('Failed to parse CSV'); }
    });
    event.target.value = '';
  }

  onXmlSelected(event: any) {
    const file = event.target.files?.[0];
    if (!file) return;
    this.selectedFile = file;
    this.importKind = 'xml';

    const reader = new FileReader();
    reader.onload = () => {
      const parser = new DOMParser();
      const xml = parser.parseFromString(reader.result as string, 'text/xml');
      const items = Array.from(xml.getElementsByTagName('BusinessCard'));
      const parsed = items.map(item => ({
        name: item.getElementsByTagName('Name')[0]?.textContent ?? '',
        email: item.getElementsByTagName('Email')[0]?.textContent ?? '',
        phone: item.getElementsByTagName('Phone')[0]?.textContent ?? '',
        gender: item.getElementsByTagName('Gender')[0]?.textContent ?? '',
        address: item.getElementsByTagName('Address')[0]?.textContent ?? ''
      }));
      this.xmlPreview = parsed.slice(0, 10);
      this.xmlKeys = Object.keys(this.xmlPreview[0] || {});
      this.showImportModal = true;
    };
    reader.readAsText(file);
    event.target.value = '';
  }

  confirmImport() {
    if (!this.selectedFile || !this.importKind) { this.cancelImport(); return; }

    const call$ = this.importKind === 'csv'
      ? this.svc.importCsv(this.selectedFile)
      : this.svc.importXml(this.selectedFile);

    call$.subscribe({
      next: _ => { alert('Import complete'); this.cancelImport(); },
      error: _ => { alert('Import failed'); this.cancelImport(); }
    });
  }

  cancelImport() {
    this.showImportModal = false;
    this.importKind = null;
    this.selectedFile = null;
    this.csvPreview = []; this.csvKeys = [];
    this.xmlPreview = []; this.xmlKeys = [];
  }
}
