import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { HeroComponent } from '../../features/hero/hero.component';
import { AboutComponent } from '../../features/about/about.component';
import { SpeakersComponent } from '../../features/speakers/speakers.component';
import { ProgramComponent } from '../../features/program/program.component';
import { RegistrationComponent } from '../../features/registration/registration.component';

@Component({
  selector: 'app-main-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeaderComponent,
    FooterComponent,
    HeroComponent,
    AboutComponent,
    SpeakersComponent,
    ProgramComponent,
    RegistrationComponent,
  ],
  template: `
    <app-header />
    <main>
      <app-hero />
      <app-about />
      @defer (on viewport) {
        <app-speakers />
      } @placeholder {
        <section class="py-20 text-center text-gray-400">Загрузка спикеров...</section>
      }
      @defer (on viewport) {
        <app-program />
      } @placeholder {
        <section class="py-20 text-center text-gray-400">Загрузка программы...</section>
      }
      @defer (on viewport) {
        <app-registration />
      } @placeholder {
        <section class="py-20 text-center text-gray-400">Загрузка формы...</section>
      }
    </main>
    <app-footer />
  `,
  styles: `
    main {
      padding-top: 4rem;
    }
  `,
})
export class MainLayoutComponent {}
