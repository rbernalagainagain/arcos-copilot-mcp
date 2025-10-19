import { Pipe, PipeTransform } from '@angular/core';
import { getInitials, GetInitialsOptions } from './get-initials';

@Pipe({
  name: 'getInitials',
})
export class GetInitialsPipe implements PipeTransform {
  transform(value: string, options?: GetInitialsOptions): string {
    return getInitials(value, {
      initialCount: 2,
      ...options,
    });
  }
}
