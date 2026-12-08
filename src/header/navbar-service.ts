import { Service, signal } from '@angular/core';

@Service()
export class NavbarService {
  isMobileMenuOpen = signal(false);
  isServicesOpen = signal(false);

  toggleMobileMenu() {
    this.isMobileMenuOpen.update((v) => !v);
  }

  toggleServices() {
    this.isServicesOpen.update((v) => !v);
  }

  closeAll() {
    this.isMobileMenuOpen.set(false);
    this.isServicesOpen.set(false);
  }
}
