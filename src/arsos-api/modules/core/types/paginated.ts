import { Pagination } from './pagination';

export interface Paginated<T> {
  paging: Pagination;
  data: T[];
}
