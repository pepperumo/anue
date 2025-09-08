import { render, screen } from '@testing-library/react';
import App from '../App';

// Regression test suite for existing App component
describe('App Component - Regression Tests', () => {
  beforeEach(() => {
    render(<App />);
  });

  describe('Navigation Section', () => {
    it('renders the Anue logo', () => {
      const logoElement = document.querySelector('.navigation svg');
      expect(logoElement).toBeInTheDocument();
    });

    it('renders navigation buttons', () => {
      expect(screen.getAllByText('Log In')).toHaveLength(2); // One in nav, one in hero
      expect(screen.getAllByText('Matching starten')).toHaveLength(2);
      expect(screen.getAllByText('Blog')).toHaveLength(2);
    });
  });

  describe('Hero Section', () => {
    it('renders the main headline', () => {
      expect(screen.getByText(/Studienplatz finden/)).toBeInTheDocument();
      expect(screen.getByText(/Studienstart planen/)).toBeInTheDocument();
      expect(screen.getByText(/alles Wichtige/)).toBeInTheDocument();
      expect(screen.getByText(/auf einer Plattform – Anue\./)).toBeInTheDocument();
    });

    it('renders the hero subtitle', () => {
      expect(screen.getByText('Heute startest du ins Studium!')).toBeInTheDocument();
    });

    it('renders hero image', () => {
      const heroImage = screen.getByAltText('Anue mascot');
      expect(heroImage).toBeInTheDocument();
      expect(heroImage).toHaveAttribute('src');
    });
  });

  describe('About Section', () => {
    it('renders the about section title', () => {
      expect(screen.getByText('In nur 10 Minuten zum perfekten Studienplatz')).toBeInTheDocument();
    });

    it('renders "Was ist Anue?" subtitle', () => {
      expect(screen.getByText('Was ist Anue?')).toBeInTheDocument();
    });

    it('renders about description paragraphs', () => {
      expect(screen.getByText(/Im Schnitt suchen angehende Studierende/)).toBeInTheDocument();
      expect(screen.getByText(/Anue ermöglicht dir zum ersten Mal/)).toBeInTheDocument();
    });

    it('renders phone mockups with play button', () => {
      const phoneMockups = screen.getAllByAltText(/Phone frame/);
      expect(phoneMockups).toHaveLength(3);

      const playButton = document.querySelector('.play-button');
      expect(playButton).toBeInTheDocument();
    });
  });

  describe('Features Section', () => {
    it('renders features section title', () => {
      expect(screen.getByText('Was Anue dir alles bietet!')).toBeInTheDocument();
    });

    it('renders all three feature cards', () => {
      expect(screen.getByText('Einfach!')).toBeInTheDocument();
      expect(screen.getByText('Kostenfrei!')).toBeInTheDocument();
      expect(screen.getByText('Umfangreich!')).toBeInTheDocument();
    });

    it('renders feature descriptions', () => {
      expect(screen.getByText(/Du sollst aus 26.000 Studiengängen/)).toBeInTheDocument();
      expect(screen.getByText(/Wir möchten den Zugang zur Bildung/)).toBeInTheDocument();
      expect(screen.getByText(/Das Matching ist nur der erste Schritt/)).toBeInTheDocument();
    });

    it('renders feature images', () => {
      const featureImages = document.querySelectorAll('.feature-image');
      expect(featureImages).toHaveLength(3);
    });
  });

  describe('Steps Section', () => {
    it('renders steps section title', () => {
      expect(
        screen.getByText('Deine Schritte bis hin zur ersten Studienwoche')
      ).toBeInTheDocument();
    });

    it('renders all eight step cards', () => {
      expect(screen.getByText('Fragebogen')).toBeInTheDocument();
      expect(screen.getByText('Matches')).toBeInTheDocument();
      expect(screen.getByText('Bewerbung')).toBeInTheDocument();
      expect(screen.getByText('Finanzen')).toBeInTheDocument();
      expect(screen.getByText('Wohnungssuche')).toBeInTheDocument();
      expect(screen.getByText('Studentenjob')).toBeInTheDocument();
      expect(screen.getByText('Banking')).toBeInTheDocument();
      expect(screen.getByText('Versicherung')).toBeInTheDocument();
    });

    it('renders development badges for in-development features', () => {
      const devBadges = screen.getAllByText('In Entwicklung!');
      expect(devBadges).toHaveLength(3); // Finanzen, Wohnungssuche, Studentenjob
    });

    it('renders step icons', () => {
      const stepIcons = document.querySelectorAll('.step-icon');
      expect(stepIcons).toHaveLength(8);
    });
  });

  describe('Partners Section', () => {
    it('renders partners section title', () => {
      expect(screen.getByText('Ein paar unserer Partners')).toBeInTheDocument();
    });

    it('renders partner logos', () => {
      const partnerLogos = document.querySelectorAll('.partners-track img');
      expect(partnerLogos.length).toBeGreaterThan(0);
    });
  });

  describe('Testimonials Section', () => {
    it('renders testimonials section title', () => {
      expect(screen.getByText('Werde jetzt Teil der Anue Community')).toBeInTheDocument();
    });

    it('renders all three testimonials', () => {
      expect(screen.getByText('Gaby - 18 - BWL')).toBeInTheDocument();
      expect(screen.getByText('Luis - 24 - Architektur')).toBeInTheDocument();
      expect(screen.getByText('Vicky - 19 - Psychologie')).toBeInTheDocument();
    });

    it('renders testimonial quotes', () => {
      expect(screen.getByText(/Die Monate zwischen Abi und Studium/)).toBeInTheDocument();
      expect(screen.getByText(/Nach dem Bachelor bin ich erstmal/)).toBeInTheDocument();
      expect(screen.getByText(/Ich wusste schon lange, dass ich/)).toBeInTheDocument();
    });

    it('renders testimonial avatars', () => {
      const avatars = document.querySelectorAll('.testimonial-avatar img');
      expect(avatars).toHaveLength(3);
    });
  });

  describe('Footer Section', () => {
    it('renders footer logo', () => {
      const footerLogo = document.querySelector('.footer-logo svg');
      expect(footerLogo).toBeInTheDocument();
    });

    it('renders footer navigation links', () => {
      expect(screen.getByText('Datenschutzrichtlinie')).toBeInTheDocument();
      expect(screen.getByText('AGB')).toBeInTheDocument();
      expect(screen.getByText('Über Anue')).toBeInTheDocument();
      expect(screen.getByText('Impressum')).toBeInTheDocument();
    });

    it('renders social media links', () => {
      const socialLinks = document.querySelectorAll('.social-link');
      expect(socialLinks).toHaveLength(2);
    });
  });

  describe('Accessibility', () => {
    it('has proper semantic structure with main element', () => {
      expect(screen.getByRole('main')).toBeInTheDocument();
    });

    it('has proper navigation landmarks', () => {
      const navElements = screen.getAllByRole('navigation');
      expect(navElements.length).toBeGreaterThanOrEqual(1);
    });

    it('has proper button elements', () => {
      const buttons = screen.getAllByRole('button');
      expect(buttons.length).toBeGreaterThan(0);
    });
  });

  describe('CSS Classes', () => {
    it('applies correct root class to app container', () => {
      const appContainer = document.querySelector('.App');
      expect(appContainer).toBeInTheDocument();
    });

    it('applies correct section classes', () => {
      expect(document.querySelector('.hero-section')).toBeInTheDocument();
      expect(document.querySelector('.about-section')).toBeInTheDocument();
      expect(document.querySelector('.features-section')).toBeInTheDocument();
      expect(document.querySelector('.steps-section')).toBeInTheDocument();
      expect(document.querySelector('.partners-section')).toBeInTheDocument();
      expect(document.querySelector('.testimonials-section')).toBeInTheDocument();
    });
  });
});

// Performance regression tests
describe('App Component - Performance Tests', () => {
  it('renders without excessive re-renders', () => {
    const renderSpy = jest.fn();
    const WrappedApp = () => {
      renderSpy();
      return <App />;
    };

    render(<WrappedApp />);
    expect(renderSpy).toHaveBeenCalledTimes(1);
  });

  it('does not throw errors during render', () => {
    expect(() => render(<App />)).not.toThrow();
  });
});
