import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Data } from '@angular/router';
import { Location } from '@angular/common';

import { Sample } from '../samples.model';
import { JSONValue, ObjectDate } from '../../shared/shared.model';

@Component({
  selector: 'app-sample-detail',
  templateUrl: './sample-detail.component.html',
  styleUrls: ['./sample-detail.component.scss']
})
export class SampleDetailComponent implements OnInit {
  sample!: Sample;
  panelMetadata = true;
  panelPhenotype = true;

  constructor(
    private route: ActivatedRoute,
    private location: Location
  ) { }

  ngOnInit(): void {
    this.route.data.subscribe(
      (data: Data) => {
        this.sample = data["sample"];
      }
    );
  }

  formatPhenotypeValue(value: JSONValue | null): string {
    if (Array.isArray(value)) {
      return value.map(item => this.formatPhenotypeValue(item)).join(', ');
    }

    if (value && typeof value === 'object' && typeof value['$date'] === 'string') {
      const date = new ObjectDate(value['$date']).$date;
      // Keep the UTC day regardless of the viewer's time zone.
      return typeof date === 'string' ? date : date.toISOString().slice(0, 10);
    }

    return String(value ?? '');
  }

  goBack(): void {
    this.location.back();
  }
}
