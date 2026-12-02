import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DebounceService } from '../../../services/debounce.service';
import { SubscriptionService } from '../../../services/subscription.service';

@Component({
    selector: 'app-search',
    imports: [FormsModule],
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './search.component.html'
})
export class SearchComponent implements OnInit {
  @Input() placeholder!: string;
  @Input() suffix!: string;
  searchTerm!: string;

  constructor(private debounceService: DebounceService,
    private subscriptionService: SubscriptionService) {
  }

  ngOnInit(): void {
    this.searchTerm = this.subscriptionService.searchTerm.getValue();
  }

  onInputChange(event: any) {
    const value = event.target.value;

    this.debounceService.debounce('search', () => {
      this.searchTerm = value;
      this.onSearch(value); // Your debounced search function
    }, 2000);  // 2000ms debounce time to demonstrate the effect
  }

  /**
   * Add current search term to URL and refresh current page
   * @param term
   */
  onSearch(term: string) {
    console.log('Searching for:', term);
    this.subscriptionService.updateSearchTerm(term);
  }

}