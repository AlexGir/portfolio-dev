import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { Hero } from './sections/hero';

/**
 * Les evenements Umami passent par des attributs HTML : rien ne casse s'ils
 * disparaissent, la mesure devient juste muette sans que personne ne le voie.
 * Ces tests rendent cette perte visible.
 */
function events(container: HTMLElement) {
  return [...container.querySelectorAll('[data-umami-event]')].map((el) => ({
    event: el.getAttribute('data-umami-event'),
    source: el.getAttribute('data-umami-event-source'),
  }));
}

describe('evenements Umami', () => {
  it('marque le mail, les reseaux et le portfolio design dans le pied de page', () => {
    const { container } = render(<SiteFooter />);
    const tagged = events(container);

    expect(tagged).toContainEqual({ event: 'email-clique', source: 'pied-de-page' });
    expect(tagged).toContainEqual({ event: 'portfolio-design-ouvert', source: 'pied-de-page' });
    expect(tagged.filter((t) => t.event === 'reseau-ouvert').length).toBeGreaterThan(0);
  });

  it('marque les deux CTA et le reseau du hero', () => {
    const { container } = render(<Hero />);
    const tagged = events(container);

    expect(tagged.map((t) => t.event)).toContain('cta-projets');
    expect(tagged.map((t) => t.event)).toContain('cta-contact');
    expect(tagged).toContainEqual({ event: 'reseau-ouvert', source: 'hero' });
  });

  it('distingue le CTA du header de celui du hero par sa source', () => {
    const { container } = render(<SiteHeader />);
    const tagged = events(container);

    expect(tagged).toContainEqual({ event: 'cta-contact', source: 'header' });
  });

  it('nomme le reseau ouvert, pour ne pas compter des clics anonymes', () => {
    const { container } = render(<SiteFooter />);
    const reseaux = [...container.querySelectorAll('[data-umami-event="reseau-ouvert"]')].map(
      (el) => el.getAttribute('data-umami-event-reseau'),
    );

    expect(reseaux).toContain('LinkedIn');
    expect(reseaux.every((nom) => nom && nom !== '')).toBe(true);
  });

  it('ne marque pas les liens internes : la navigation Next les gere deja', () => {
    // Umami intercepte le clic sur un element porteur de l'attribut, ce qui
    // peut empecher les gestionnaires internes de se declencher. Les pages vues
    // couvrent deja la navigation interne.
    const { container } = render(<Hero />);
    for (const el of container.querySelectorAll('[data-umami-event]')) {
      const href = el.getAttribute('href') ?? '';
      expect(href.startsWith('/work/'), `lien interne marque : ${href}`).toBe(false);
    }
  });
});
