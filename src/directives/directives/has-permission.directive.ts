import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appHasPermission]',
  standalone: true
})
export class HasPermissionDirective {
  private permissions: string[] = [];

  @Input() set appHasPermission(requiredPermission: string) {
    this.updateView(requiredPermission);
  }

  constructor(
    private templateRef: TemplateRef<any>,
    private vcr: ViewContainerRef
  ) {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.permissions = user?.permissions?.permission || [];
  }

  private updateView(requiredPermission: string) {
    this.vcr.clear();
    if (Array.isArray(this.permissions) && this.permissions.includes(requiredPermission)) {
      this.vcr.createEmbeddedView(this.templateRef);
    }
  }
}
