import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { ProxyTokenService } from './services/proxy-token.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'friendly-time';

  constructor(private readonly proxyTokenService: ProxyTokenService, router: Router, meta: Meta) {
    router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (event instanceof NavigationEnd) {
        const classic = router.routerState.snapshot.root.firstChild?.routeConfig?.path === 'classic';
        meta.updateTag({ name: 'robots', content: classic ? 'noindex, follow' : 'index, follow' });
      }
    });
  }

  ngOnInit(): void {
    void this.proxyTokenService.start();
  }
}
