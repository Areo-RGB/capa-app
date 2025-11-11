import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  cards = [
    {
      title: 'Welcome',
      subtitle: 'Get Started',
      description: 'Discover amazing features and capabilities of our mobile-first application.',
      icon: 'rocket-outline',
      color: 'primary'
    },
    {
      title: 'Features',
      subtitle: 'Explore More',
      description: 'Access powerful tools and features designed for seamless mobile experience.',
      icon: 'apps-outline',
      color: 'secondary'
    },
    {
      title: 'Connect',
      subtitle: 'Stay Updated',
      description: 'Connect with your community and stay up to date with the latest updates.',
      icon: 'people-outline',
      color: 'tertiary'
    },
    {
      title: 'Get Started',
      subtitle: 'Begin Journey',
      description: 'Start your journey with us and unlock endless possibilities.',
      icon: 'star-outline',
      color: 'success'
    }
  ];

  constructor() {}

  onCardClick(card: any) {
    console.log('Card clicked:', card.title);
  }
}
