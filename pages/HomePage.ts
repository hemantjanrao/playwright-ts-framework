import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES } from '@utils/constants';

type SortOption =
  | 'name,asc'
  | 'name,desc'
  | 'price,asc'
  | 'price,desc'
  | 'co2_rating,asc'
  | 'co2_rating,desc';

/** Toolshop product overview (`/`): search and the product grid. */
export class HomePage extends BasePage {
  readonly searchInput: Locator;
  readonly searchResetButton: Locator;
  readonly searchSubmitButton: Locator;
  readonly searchResultCount: Locator;
  /** Grid container whose data-test becomes `search_completed` once results render. */
  readonly searchCompleted: Locator;
  /** Product cards; `a.card` excludes inner `product-name` / `product-price` hooks. */
  readonly productCards: Locator;
  readonly productNames: Locator;

  readonly sortSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = this.page.getByTestId('search-query');
    this.searchResetButton = this.page.getByTestId('search-reset');
    this.searchSubmitButton = this.page.getByTestId('search-submit');
    this.searchResultCount = this.page.getByTestId('search-result-count');
    this.searchCompleted = this.page.getByTestId('search_completed');
    this.productCards = this.page.locator('a.card[data-test^="product-"]');
    this.productNames = this.productCards.getByTestId('product-name');
    this.sortSelect = this.page.getByTestId('sort');
  }

  async open(): Promise<void> {
    await this.page.goto(ROUTES.home);
  }

  /** Submits a search and waits until the grid shows the search results. */
  async search(query: string, sort?: SortOption): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchSubmitButton.click();
    await this.searchCompleted.waitFor();
    if (sort) await this.sortSelect.selectOption(sort);
  }

  async resetSearch(): Promise<void> {
    await this.searchResetButton.click();
  }

  /** Card whose name exactly matches `name`. Lazy — assert on it in the spec. */
  productByName(name: string): Locator {
    return this.productCards.filter({
      has: this.page.getByTestId('product-name').getByText(name, { exact: true }),
    });
  }

  /** Opens the product detail page for `name`. Does not add to cart. */
  async openProduct(name: string): Promise<void> {
    await this.productByName(name).click();
  }
}
