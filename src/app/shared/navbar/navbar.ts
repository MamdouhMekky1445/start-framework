// Import Angular decorators
import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';

// For routing directives like routerLink
import { RouterModule } from '@angular/router';

// Common Angular utilities (like *ngIf, ngClass, etc.)
import { CommonModule, isPlatformBrowser } from '@angular/common';

// For detecting the platform (browser vs server)
import { Inject, PLATFORM_ID } from '@angular/core';

// A friendlier alias of isPlatformBrowser
import { isPlatformBrowser as checkIsBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})

/*
OnInit → to set up scroll listener when the component mounts
OnDestroy → to clean up the listener when the component is destroyed (avoid memory leaks
*/
export class Navbar implements OnInit {
  isNavbarShrunk = false;

  /*
  Why this?
-Angular Universal and Vite SSR (Server Side Rendering) run code outside the browser (in Node.js).
-So window and document do not exist on the server!
-PLATFORM_ID lets us check where we are.
  */

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  /*
  Checks if we're in a browser (to safely use window)
  Adds a scroll listener that updates isNavbarShrunk
 */
  ngOnInit(): void {
    if (checkIsBrowser(this.platformId)) {
      window.addEventListener('scroll', this.handleScroll);
    }
  }

  handleScroll = () => {
    this.isNavbarShrunk = window.scrollY > 50;
  };

  ngOnDestroy(): void {
    if (checkIsBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.handleScroll);
    }
  }
}
