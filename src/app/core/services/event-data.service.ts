import { computed, Injectable, signal } from '@angular/core';
import { EventInfo, NavLink, ProgramSlot, SocialLink, Speaker } from '../types/event.types';
import { EVENT_INFO, NAV_LINKS, PROGRAM, SOCIAL_LINKS, SPEAKERS } from '../data/event-data';

@Injectable({ providedIn: 'root' })
export class EventDataService {
  private readonly _eventInfo = signal<EventInfo>(EVENT_INFO);
  private readonly _speakers = signal<Speaker[]>(SPEAKERS);
  private readonly _program = signal<ProgramSlot[]>(PROGRAM);
  private readonly _navLinks = signal<NavLink[]>(NAV_LINKS);
  private readonly _socialLinks = signal<SocialLink[]>(SOCIAL_LINKS);

  readonly eventInfo = this._eventInfo.asReadonly();
  readonly speakers = this._speakers.asReadonly();
  readonly program = this._program.asReadonly();
  readonly navLinks = this._navLinks.asReadonly();
  readonly socialLinks = this._socialLinks.asReadonly();

  readonly speakerCount = computed(() => this._speakers().length);
  readonly programSlotCount = computed(() => this._program().length);

  getSpeakerById(id: number): Speaker | undefined {
    return this._speakers().find(s => s.id === id);
  }
}
