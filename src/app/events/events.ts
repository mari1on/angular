import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-events',
  imports: [],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  protected readonly events = signal([
    {
      id: 1,
      title: 'Angular',
      description:
        "Angular est un framework open source pour le développement d'applications web côté client. Il est maintenu par Google et est largement utilisé pour créer des applications web dynamiques et interactives.",
      date: '2023-05-15',
      location: 'Paris, France',
      availableSeats: 10,
      likes: 0,
    },
    {
      id: 2,
      title: 'React',
      description:
        "React est une bibliothèque JavaScript open source pour la création d'interfaces utilisateur. Elle est développée et maintenue par Facebook et est largement utilisée pour construire des applications web interactives et réactives.",
      date: '2023-06-20',
      location: 'New York, USA',
      availableSeats: 10,
      likes: 0,
    },
    {
      id: 3,
      title: 'Vue.js',
      description:
        'Vue.js est un framework JavaScript progressif pour la construction d\'interfaces utilisateur. Il est conçu pour être adaptable et facile à intégrer dans des projets existants, tout en offrant des fonctionnalités avancées pour le développement d\'applications web modernes.',
      date: '2023-07-10',
      location: 'Tokyo, Japan',
      availableSeats: 10,
      likes: 0,
    },
  ]);

  protected likeEvent(eventId: number): void {
    this.events.update((events) =>
      events.map((event) =>
        event.id === eventId ? { ...event, likes: event.likes + 1 } : event,
      ),
    );
  }

  protected reserveEvent(eventId: number): void {
    if (!this.events().some((event) => event.id === eventId && event.availableSeats > 0)) {
      return;
    }

    this.events.update((events) =>
      events.map((event) =>
        event.id === eventId
          ? { ...event, availableSeats: event.availableSeats - 1 }
          : event,
      ),
    );
  }
}
