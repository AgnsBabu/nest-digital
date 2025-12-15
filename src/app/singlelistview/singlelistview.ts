import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';   // ✅ ADD THIS
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-singlelistview',
  standalone: true,
  imports: [CommonModule],   // ✅ ADD THIS
  templateUrl: './singlelistview.html',
  styleUrls: ['./singlelistview.css'],
})
export class Singlelistview implements OnInit {

  product: any = null;

  private route = inject(ActivatedRoute);
  private api = inject(Apiservice);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.api.getProductById(+id).subscribe((res: any) => {
        this.product = res;
        console.log('Product:', this.product);
      });
    }
  }
}
