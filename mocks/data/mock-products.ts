import type { ToolshopProductPage } from '@schemas/toolshop.schemas';

/** What the real shop returns when nothing matches. */
export const EMPTY_PRODUCT_PAGE = {
  current_page: 1,
  data: [],
  from: null,
  last_page: 1,
  per_page: 9,
  to: null,
  total: 0,
} satisfies ToolshopProductPage;
