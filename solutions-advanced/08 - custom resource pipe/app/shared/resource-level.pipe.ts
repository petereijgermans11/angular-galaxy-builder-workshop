import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'resourceLevel' })
export class ResourceLevelPipe implements PipeTransform {
  transform(resources: number): 'Poor' | 'Rich' | 'Legendary' {
    if (resources < 50) return 'Poor';
    if (resources < 80) return 'Rich';
    return 'Legendary';
  }
}
