import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { ProxyTokenService } from './services/proxy-token.service';

@Component({ standalone: true, template: '' })
class TestPage {}

it('excludes classic from indexing and restores indexing on return to the map', async () => {
  const meta = jasmine.createSpyObj<Meta>('Meta', ['updateTag']);
  TestBed.configureTestingModule({
    providers: [
      AppComponent,
      { provide: Meta, useValue: meta },
      { provide: ProxyTokenService, useValue: {} },
      provideRouter([{ path: 'classic', component: TestPage }, { path: '**', component: TestPage }]),
    ],
  });
  TestBed.inject(AppComponent);
  const router = TestBed.inject(Router);
  await router.navigateByUrl('/classic?store=259002');
  expect(meta.updateTag).toHaveBeenCalledWith({ name: 'robots', content: 'noindex, follow' });
  meta.updateTag.calls.reset();
  await router.navigateByUrl('/');
  expect(meta.updateTag).toHaveBeenCalledWith({ name: 'robots', content: 'index, follow' });
});
