import './styles.css';

function App() {
  return (
    <div className='App'>
      {/* Navigation */}
      <nav className='navigation'>
        <div className='nav-container'>
          <div className='logo'>
            <svg
              width='160'
              height='47'
              viewBox='0 0 161 48'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <g clipPath='url(#clip0_1_541)'>
                <path
                  d='M20.9716 10.7363L30.2683 33.3148C33.5107 33.7205 36.7221 34.3428 39.8813 35.1776L25.3944 -0.00421143H16.5488L2.06201 35.1785C5.22084 34.3439 8.432 33.7216 11.6739 33.3158L20.9716 10.7363Z'
                  fill='#2C619B'
                />
                <path
                  d='M3.88886 47.2702C4.21442 47.1758 4.53997 47.0815 4.86742 46.9965H4.87873C5.31219 46.8796 5.7472 46.7672 6.1838 46.6597C15.8952 44.2744 26.0384 44.2641 35.7547 46.6295C36.5341 46.8182 37.306 47.0267 38.0732 47.2457L41.4552 39.036C40.6726 38.8001 39.8847 38.5767 39.0914 38.366H39.081C38.745 38.2772 38.4063 38.1915 38.0685 38.1075L37.5966 37.9923C37.2947 37.9187 36.9927 37.847 36.6898 37.7781C36.2639 37.6812 35.8367 37.5868 35.4083 37.495C35.2036 37.4525 34.9979 37.4129 34.7922 37.3723L33.8211 37.1836C33.6324 37.1487 33.4437 37.1138 33.2503 37.0807C32.8099 37.004 32.3696 36.931 31.9291 36.8619L31.7149 36.8222C24.5937 35.739 17.3496 35.739 10.2282 36.8222L10.0169 36.8562C9.5765 36.9247 9.13613 36.9977 8.69577 37.075C8.50704 37.1081 8.31831 37.143 8.12958 37.178L7.15763 37.3667C6.95286 37.4072 6.74714 37.4469 6.54238 37.4894C6.11333 37.5781 5.68586 37.6724 5.25997 37.7724C4.95706 37.8414 4.65604 37.913 4.35502 37.9866L3.8832 38.1018C3.54538 38.1858 3.20754 38.2707 2.87161 38.3603H2.85934C2.06606 38.5704 1.27969 38.7935 0.500244 39.0294L3.88886 47.2702Z'
                  fill='#2C619B'
                />
                <path
                  d='M72.6458 38.3179H66.5564V34.2385C65.5237 35.5662 64.1896 36.6287 62.6644 37.3382C61.1392 38.0476 59.467 38.3835 57.7863 38.3179C49.9777 38.3179 43.8298 32.1701 43.8298 23.6339C43.8298 15.0978 49.9777 8.94897 57.7863 8.94897C59.4692 8.88847 61.1424 9.22945 62.6674 9.94373C64.1924 10.658 65.5256 11.725 66.5564 13.0566V9.67747H72.6458V38.3179ZM49.3699 23.6339C49.3699 28.5286 52.5462 32.5778 57.7909 32.5778C62.8309 32.5778 66.211 28.7315 66.211 23.6339C66.211 18.5364 62.8309 14.6892 57.7909 14.6892C52.5462 14.6882 49.3699 18.7383 49.3699 23.6339Z'
                  fill='#1D3461'
                />
                <path
                  d='M131.335 25.441C131.335 34.5528 124.762 38.318 118.068 38.318C111.347 38.318 104.804 34.5538 104.804 25.441V8.94907H111.074V24.874C111.074 30.4008 114.151 32.4325 118.064 32.4325C121.977 32.4325 125.056 30.4008 125.056 24.874V8.94907H131.329L131.335 25.441Z'
                  fill='#1D3461'
                />
                <path
                  d='M160.5 23.6046C160.5 24.3917 160.442 25.1777 160.383 25.8769H139.756C140.572 30.8886 144.096 32.9863 148.06 32.9863C151.001 32.9224 153.839 31.8877 156.131 30.0432L159.16 34.3839C155.957 37.0781 151.864 38.4805 147.681 38.317C139.32 38.317 133.405 32.49 133.405 23.6329C133.405 14.892 139.086 8.94804 147.303 8.94804C155.111 8.94899 160.471 14.8929 160.5 23.6046ZM139.784 21.2456H154.265C153.595 16.9048 151.057 14.3693 147.187 14.3693C142.844 14.3674 140.425 17.1653 139.783 21.2437L139.784 21.2456Z'
                  fill='#1D3461'
                />
                <path
                  d='M75.6243 21.8221C75.6243 12.7103 82.1977 8.94521 88.89 8.94521C95.6116 8.94521 102.155 12.7094 102.155 21.8221V38.3179H95.8805V22.393C95.8805 16.8661 92.8032 14.8345 88.889 14.8345C84.9748 14.8345 81.8976 16.8661 81.8976 22.393V38.3179H75.6234L75.6243 21.8221Z'
                  fill='#1D3461'
                />
              </g>
              <defs>
                <clipPath id='clip0_1_541'>
                  <rect
                    width='160'
                    height='47.3684'
                    fill='white'
                    transform='translate(0.5 -0.00421143)'
                  />
                </clipPath>
              </defs>
            </svg>
          </div>
          <div className='nav-actions'>
            <button className='btn btn-outline'>Log In</button>
            <button className='btn btn-primary'>Matching starten</button>
            <button className='btn btn-gradient'>Blog</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className='main-content'>
        {/* Hero Section */}
        <section className='hero-section'>
          <div className='hero-container'>
            <div className='hero-content'>
              <h1 className='hero-title'>
                Studienplatz finden,
                <br />
                Studienstart planen,
                <br />
                alles Wichtige
                <br />
                auf einer Plattform – Anue.
              </h1>
              <p className='hero-subtitle'>Heute startest du ins Studium!</p>
              <div className='hero-actions'>
                <button className='btn btn-outline'>Log In</button>
                <button className='btn btn-primary'>Matching starten</button>
                <button className='btn btn-gradient'>Blog</button>
              </div>
            </div>
            <div className='hero-image'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/8f11b301a4faa1178c3f4f87a45e04433573ab23?width=1680'
                alt='Anue mascot'
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className='about-section'>
          <div className='about-container'>
            <div className='about-content'>
              <h2 className='section-title'>In nur 10 Minuten zum perfekten Studienplatz</h2>

              <div className='about-text'>
                <h3 className='about-subtitle'>Was ist Anue?</h3>
                <p className='about-description'>
                  Im Schnitt suchen angehende Studierende dutzende Stunden nach dem passenden
                  Studienangebot. Das Ergebnis: 27% der Studienanfänger brechen trotzdem ihr Studium
                  ab, weil sie die falsche Entscheidung getroffen haben.
                </p>
                <p className='about-description'>
                  Anue ermöglicht dir zum ersten Mal einen komplett personalisierten Überblick
                  deiner Studienoptionen. Wir matchen dich mit dem perfekten Studium und nutzen die
                  dadurch gesammelten Informationen, um dich bis in die erste Studienwoche zu
                  begleiten.
                </p>
              </div>
            </div>

            <div className='about-visual'>
              <div className='phone-mockups'>
                <img
                  className='phone-frame phone-1'
                  src='https://api.builder.io/api/v1/image/assets/TEMP/d8540b6abbdd7f9e500fd51a6da071b7fa31bbdd?width=896'
                  alt='Phone frame 1'
                />
                <img
                  className='phone-frame phone-2'
                  src='https://api.builder.io/api/v1/image/assets/TEMP/ed39b2c19ccfca87b39cddb4284236c4f7a127e1?width=896'
                  alt='Phone frame 2'
                />
                <img
                  className='phone-frame phone-main'
                  src='https://api.builder.io/api/v1/image/assets/TEMP/b3cf2b354ee8c7d5f391ad228339f11acf7dc388?width=896'
                  alt='Phone frame main'
                />
                <div className='play-button'>
                  <svg
                    width='49'
                    height='49'
                    viewBox='0 0 49 49'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path d='M16.5 10.5801V38.5801L38.5 24.5801L16.5 10.5801Z' fill='white' />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className='features-section'>
          <h2 className='section-title'>Was Anue dir alles bietet!</h2>

          <div className='features-grid'>
            <div className='feature-card'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/bec6da6c34b582b75c65cf7b20ff37e3cabbd5fc?width=1077'
                alt='Studium Wahl Superhero mit Umhang'
                className='feature-image'
              />
              <div className='feature-badge'>
                <h4 className='feature-title'>Einfach!</h4>
                <p className='feature-description'>
                  Du sollst aus 26.000 Studiengängen, 500 Hochschulen und 400 Städten die richtige
                  Kombination für dich finden. Das war bisher unmöglich. Jetzt ist es nicht nur
                  möglich, sondern super einfach.
                </p>
              </div>
            </div>

            <div className='feature-card'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/1f101c898b3f5effbbf49b4007b72b6776cdb3a0?width=1077'
                alt='Mit Raketengeschwindigkeit zum richtigen Studienplatz'
                className='feature-image'
              />
              <div className='feature-badge'>
                <h4 className='feature-title'>Kostenfrei!</h4>
                <p className='feature-description'>
                  Wir möchten den Zugang zur Bildung vereinfachen und dafür sorgen, dass
                  Studieninteressierte bessere Entscheidungen treffen. Deshalb ist der gesamte
                  Prozess, von A bis Z, kostenfrei für unsere Nutzer:innen.
                </p>
              </div>
            </div>

            <div className='feature-card'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/1fa37fa8e5561bb83cbf179c561bca133cac388a?width=1077'
                alt='Erfolgreiche Begleitung nach dem Studienstart'
                className='feature-image'
              />
              <div className='feature-badge'>
                <h4 className='feature-title'>Umfangreich!</h4>
                <p className='feature-description'>
                  Das Matching ist nur der erste Schritt. Wenn du möchtest, helfen wir dir im
                  nächsten Schritt bei der Bewerbung und der Suche nach der richtigen
                  Studienfinanzierung, einer nicen Wohnung und einem geilen Job während des
                  Studiums.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Steps Section */}
        <section className='steps-section'>
          <h2 className='section-title'>Deine Schritte bis hin zur ersten Studienwoche</h2>

          <div className='steps-grid'>
            <div className='step-card'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/695568b47c10fd791215294be73a6b6dcca60795?width=384'
                alt='Ein Fragebogen, der zum richtigen Ergebnis führt'
                className='step-icon'
              />
              <h4 className='step-title'>Fragebogen</h4>
              <p className='step-description'>
                Im Fragebogen ermitteln wir deine Wünsche und Erwartungen an dein Studium sowie
                deine finanziellen Rahmenbedingungen.
              </p>
            </div>

            <div className='step-card'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/41b85ada217b776043b52eb4c2456eee9b876f25?width=384'
                alt='Die besten Vorschläge für Deine Kriterien'
                className='step-icon'
              />
              <h4 className='step-title'>Matches</h4>
              <p className='step-description'>
                Basierend auf deinen Angaben empfehlen wir dir die besten Studienangebote in
                Deutschland für dich.
              </p>
            </div>

            <div className='step-card'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/89dda4b85e0d364f57a737c478a379af2450672e?width=384'
                alt='Hilfe bei der Hochschulbewerbung'
                className='step-icon'
              />
              <h4 className='step-title'>Bewerbung</h4>
              <p className='step-description'>
                Hast du dein Traumstudium gefunden? Dann leiten wir dich an unseren Partner
                Compounder, wo du dich schnell und einfach bewerben kannst, oder direkt an die
                Hochschule weiter.
              </p>
            </div>

            <div className='step-card'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/0f6d84e223b25a4b1b04b3b46cc6c5c88f772064?width=384'
                alt='Finanzplanung nach der Studienplatzwahl'
                className='step-icon'
              />
              <h4 className='step-title'>Finanzen</h4>
              <p className='step-description'>
                Sind die Studiengebühren für deinen perfekten Studiengang zu hoch? Ist deine
                Traumuni in München? Dann helfen wir dir, auf deine Situation zugeschnittene
                Finanzierungsoptionen zu finden.
              </p>
              <div className='development-badge'>In Entwicklung!</div>
            </div>

            <div className='step-card'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/c095271e730e4738f32a8627c613dd3e02fb99cd?width=384'
                alt='Vorschläge für die Wohnungs- und WG-Suche'
                className='step-icon'
              />
              <h4 className='step-title'>Wohnungssuche</h4>
              <p className='step-description'>
                Nun hat die Uni die angenommen. Juhuuuuu! Allerdings geht der Stress jetzt erst
                richtig los. Wir helfen dir bei dem stressigsten Part: Der Wohnungssuche.
              </p>
              <div className='development-badge'>In Entwicklung!</div>
            </div>

            <div className='step-card'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/6279ad94b4fec2af8675cc3e841a9e7846420997?width=384'
                alt='Vorschläge für Studentenjobs'
                className='step-icon'
              />
              <h4 className='step-title'>Studentenjob</h4>
              <p className='step-description'>
                Bock dir was dazu zu verdienen? Dann findest du in unserer Jobbörse nicht nur
                Partner für ein duales Studium, Praktika und Werkstudenten-Jobs, sondern auch
                chillige Jobs in Gastro, Einzelhandel, etc. …
              </p>
              <div className='development-badge'>In Entwicklung!</div>
            </div>

            <div className='step-card'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/8bbf200d28bdeba5fbc60b720e26945a8a668763?width=384'
                alt='Banking-Dienstleistungen für Studierende'
                className='step-icon'
              />
              <h4 className='step-title'>Banking</h4>
              <p className='step-description'>
                Bankkonto ist auch definitiv ein must-have. Du hast wahrscheinlich schon eins,
                allerdings gibt es für Studierende hier häufig sehr geile Angebote.
              </p>
            </div>

            <div className='step-card'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/9d886cb21b7ac01b4957c0c3df0836a79eed4546?width=384'
                alt='Versicherungsoptionen für Studierende'
                className='step-icon'
              />
              <h4 className='step-title'>Versicherung</h4>
              <p className='step-description'>
                Vielleicht nicht direkt studienrelevant, aber definitiv wichtig für dein Leben als
                Erwachsene/r. Viel Spaß ohne Haftpflicht mit deinem Bike gegen BWL-Justus G-Klasse
                zu fahren.
              </p>
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className='partners-section'>
          <div className='partners-container'>
            <h2 className='section-title'>Ein paar unserer Partners</h2>
            <div className='partners-slider'>
              <div className='partners-track'>
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/fb7ee67d75bd8a12bedfd0ca668eeb9f75a118e2?width=723'
                  alt='Partner Logo Hochschule Fresenius'
                />
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/5110c0bc2d3e6221a1c1269122289b13bb630027?width=481'
                  alt='Partner Logo iu Internationale Hochschule'
                />
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/37d9dc21f55018c49baa84e40f7359ada7a23c88?width=1214'
                  alt='Partner Logo Akademie Mode Design Universität'
                />
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/c56f4c6f5d68bdcf9868f4a5e4de2ae44ac14f7e?width=670'
                  alt='Partner Logo Carl Remigius School'
                />
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=957'
                  alt='Partner Logo Hochschule Macromedia'
                />
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=697'
                  alt='Partner Logo Zeppelin Universität'
                />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className='testimonials-section'>
          <h2 className='section-title'>Werde jetzt Teil der Anue Community</h2>

          <div className='testimonials-grid'>
            <div className='testimonial-card'>
              <div className='testimonial-avatar'>
                <div className='avatar-decoration avatar-decoration-1'>
                  <svg
                    width='150'
                    height='138'
                    viewBox='0 0 150 138'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <g clipPath='url(#clip0_1_452)'>
                      <path
                        d='M31.0867 96.0784C16.607 70.6153 9.58286 46.7847 23.7609 24.4859C38.5664 1.20026 82.9598 14.8638 82.9598 14.8638C82.9598 14.8638 130.762 22.098 137.753 48.9706C144.908 76.4746 128.253 93.3034 109.684 108.646C82.8335 130.833 51.1407 131.345 31.0867 96.0784Z'
                        stroke='#F5C415'
                        strokeWidth='2.7234'
                      />
                    </g>
                    <defs>
                      <clipPath id='clip0_1_452'>
                        <rect
                          width='128'
                          height='113.294'
                          fill='white'
                          transform='translate(24.0046 0.452148) rotate(12)'
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/cc49d1ad9187997725dc3d33f97b7bd4fe968080?width=192'
                  alt='Anue Testimonial Portrait Nicolas'
                />
              </div>
              <h4 className='testimonial-name'>Gaby - 18 - BWL</h4>
              <p className='testimonial-text'>
                &ldquo;Die Monate zwischen Abi und Studium sind mega anstrengend, weil so viel
                geplant und entschieden werden muss. Anue hat mir da sehr geholfen, weil der gesamte
                Prozess vom Abitur bis in die erste Studienwoche auf einer Plattform abgedeckt wird.
                Und ein paar geile Überraschungen hatte die Seite auch parat.&rdquo;
              </p>
            </div>

            <div className='testimonial-card'>
              <div className='testimonial-avatar'>
                <div className='avatar-decoration avatar-decoration-2'>
                  <svg
                    width='151'
                    height='148'
                    viewBox='0 0 151 148'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <g clipPath='url(#clip0_1_465)'>
                      <path
                        d='M87.4938 17.0891C115.327 28.7872 136.044 43.8378 138.479 70.9644C141.023 99.2914 96.1712 116.035 96.1712 116.035C96.1712 116.035 52.5766 140.174 29.975 122.617C6.84222 104.648 9.86889 80.4322 15.3922 56.2275C23.3789 21.2275 48.9452 0.887509 87.4938 17.0891Z'
                        stroke='#FD43C5'
                        strokeWidth='2.80702'
                      />
                    </g>
                    <defs>
                      <clipPath id='clip0_1_465'>
                        <rect
                          width='128'
                          height='122.947'
                          fill='white'
                          transform='translate(25.6748 0.730957) rotate(12)'
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/1787fd534c85f30fec8ca6f75088c69ba10acb58?width=192'
                  alt='Anue Testimonial Portrait Thomas'
                />
              </div>
              <h4 className='testimonial-name'>Luis - 24 - Architektur</h4>
              <p className='testimonial-text'>
                &ldquo;Nach dem Bachelor bin ich erstmal arbeiten gegangen, hab dann aber schnell
                gemerkt, dass ich noch viel zu lernen hab. Neben der Arbeit nach einem Studienplatz
                zu suchen ist aber mega der Akt. Da kam mir Anue sehr gelegen, weil ich meine
                Optionen innerhalb von 15 Minuten auf drei reduzieren konnte.&rdquo;
              </p>
            </div>

            <div className='testimonial-card'>
              <div className='testimonial-avatar'>
                <div className='avatar-decoration avatar-decoration-3'>
                  <svg
                    width='152'
                    height='148'
                    viewBox='0 0 152 148'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <g clipPath='url(#clip0_1_478)'>
                      <path
                        d='M88.5476 17.3994C116.282 29.0558 136.925 44.0528 139.352 71.0829C141.886 99.3095 97.1941 115.994 97.1941 115.994C97.1941 115.994 53.7543 140.046 31.2331 122.552C8.18262 104.647 11.1985 80.517 16.7022 56.3985C24.6605 21.5229 50.1359 1.25533 88.5476 17.3994Z'
                        stroke='#1B2AF0'
                        strokeWidth='3.03318'
                      />
                    </g>
                    <defs>
                      <clipPath id='clip0_1_478'>
                        <rect
                          width='128'
                          height='122.54'
                          fill='white'
                          transform='translate(26.309 0.930176) rotate(12)'
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/6735961f70082b90b4425d9c0060e2b6997a59cb?width=192'
                  alt='Anue Testimonial Portrait Rachel'
                />
              </div>
              <h4 className='testimonial-name'>Vicky - 19 - Psychologie</h4>
              <p className='testimonial-text'>
                &ldquo;Ich wusste schon lange, dass ich Psychologie studieren würde, daher fand ich
                es super, dass Anue einem hilft das richtige Studienumfeld zu finden. Es gibt
                nämlich über 100 Psychologie- Studiengänge in Deutschland, die sich kaum
                unterscheiden. Wo ich die nächsten 3-4 Jahre meines Lebens verbringe war daher die
                nächste wichtige Frage.&rdquo;
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className='footer'>
        <div className='footer-content'>
          <div className='footer-logo'>
            <svg
              width='37'
              height='37'
              viewBox='0 0 37 37'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <g clipPath='url(#clip0_1_497)'>
                <path
                  d='M16.0584 8.33272L23.1239 25.4924C25.5881 25.8007 28.0288 26.2737 30.4298 26.9081L19.4198 0.169922H12.6971L1.68713 26.9088C4.08785 26.2745 6.52833 25.8015 8.99218 25.4931L16.0584 8.33272Z'
                  fill='white'
                />
                <path
                  d='M3.07553 36.0984C3.32296 36.0266 3.57037 35.955 3.81924 35.8904H3.82784C4.15726 35.8015 4.48787 35.7162 4.81968 35.6344C12.2004 33.8216 19.9092 33.8138 27.2936 35.6114C27.8859 35.7549 28.4725 35.9134 29.0557 36.0798L31.626 29.8404C31.0312 29.6611 30.4324 29.4914 29.8294 29.3312H29.8216C29.5662 29.2638 29.3088 29.1986 29.0521 29.1347L28.6934 29.0472C28.464 28.9913 28.2345 28.9368 28.0042 28.8844C27.6805 28.8108 27.3559 28.739 27.0303 28.6693C26.8747 28.637 26.7184 28.6069 26.5621 28.576L25.8241 28.4326C25.6806 28.4061 25.5372 28.3795 25.3902 28.3544C25.0555 28.2961 24.7209 28.2406 24.3861 28.1881L24.2233 28.1579C18.8112 27.3347 13.3057 27.3347 7.89346 28.1579L7.73281 28.1838C7.39814 28.2358 7.06346 28.2913 6.72878 28.3501C6.58535 28.3752 6.44192 28.4018 6.29848 28.4283L5.5598 28.5718C5.40417 28.6026 5.24783 28.6327 5.0922 28.665C4.76613 28.7324 4.44125 28.8041 4.11757 28.8801C3.88736 28.9325 3.65859 28.987 3.42981 29.0429L3.07123 29.1304C2.81448 29.1942 2.55773 29.2588 2.30242 29.3269H2.2931C1.6902 29.4866 1.09256 29.6561 0.500183 29.8354L3.07553 36.0984Z'
                  fill='white'
                />
              </g>
              <defs>
                <clipPath id='clip0_1_497'>
                  <rect width='36' height='36' fill='white' transform='translate(0.5 0.169922)' />
                </clipPath>
              </defs>
            </svg>
          </div>

          <nav className='footer-nav'>
            <a href='/datenschutz'>Datenschutzrichtlinie</a>
            <a href='/agb'>AGB</a>
            <a href='/about'>Über Anue</a>
            <a href='/impressum'>Impressum</a>
          </nav>

          <div className='social-links'>
            <a
              href='https://instagram.com/anue'
              className='social-link'
              aria-label='Anue auf Instagram'
            >
              <svg
                width='61'
                height='61'
                viewBox='0 0 61 61'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <g clipPath='url(#clip0_1_522)'>
                  <path
                    d='M30.48 60.1699C47.0485 60.1699 60.48 46.7385 60.48 30.1699C60.48 13.6014 47.0485 0.169922 30.48 0.169922C13.9114 0.169922 0.47998 13.6014 0.47998 30.1699C0.47998 46.7385 13.9114 60.1699 30.48 60.1699Z'
                    fill='#D2E1FF'
                  />
                  <path
                    d='M21.9839 9.54492C15.3262 9.54492 9.85498 15.0088 9.85498 21.6738V38.666C9.85498 45.3237 15.3188 50.7949 21.9839 50.7949H38.9761C45.6338 50.7949 51.105 45.3311 51.105 38.666V21.6738C51.105 15.0161 45.6411 9.54492 38.9761 9.54492H21.9839ZM21.9839 13.2949H38.9761C43.6123 13.2949 47.355 17.0376 47.355 21.6738V38.666C47.355 43.3023 43.6123 47.0449 38.9761 47.0449H21.9839C17.3476 47.0449 13.605 43.3023 13.605 38.666V21.6738C13.605 17.0376 17.3476 13.2949 21.9839 13.2949ZM41.5542 17.3965C40.6094 17.3965 39.855 18.1509 39.855 19.0957C39.855 20.0405 40.6094 20.7949 41.5542 20.7949C42.499 20.7949 43.2534 20.0405 43.2534 19.0957C43.2534 18.1509 42.499 17.3965 41.5542 17.3965ZM30.48 18.9199C24.291 18.9199 19.23 23.981 19.23 30.1699C19.23 36.3589 24.291 41.4199 30.48 41.4199C36.6689 41.4199 41.73 36.3589 41.73 30.1699C41.73 23.981 36.6689 18.9199 30.48 18.9199ZM30.48 22.6699C34.6475 22.6699 37.98 26.0024 37.98 30.1699C37.98 34.3374 34.6475 37.6699 30.48 37.6699C26.3125 37.6699 22.98 34.3374 22.98 30.1699C22.98 26.0024 26.3125 22.6699 30.48 22.6699Z'
                    fill='#1D3461'
                  />
                </g>
                <defs>
                  <clipPath id='clip0_1_522'>
                    <rect
                      width='60'
                      height='60'
                      fill='white'
                      transform='translate(0.47998 0.169922)'
                    />
                  </clipPath>
                </defs>
              </svg>
            </a>
            <a href='https://tiktok.com/@anue' className='social-link' aria-label='Anue auf TikTok'>
              <svg
                width='61'
                height='61'
                viewBox='0 0 61 61'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <g clipPath='url(#clip0_1_531)'>
                  <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M30.48 0.169922C47.0484 0.169922 60.48 13.6015 60.48 30.1699C60.48 46.7384 47.0484 60.1699 30.48 60.1699C13.9115 60.1699 0.47998 46.7384 0.47998 30.1699C0.47998 13.6015 13.9115 0.169922 30.48 0.169922ZM40.1992 20.6484C38.4866 19.5323 37.2517 17.7456 36.8658 15.6639C36.7806 15.2066 36.7374 14.7425 36.7366 14.2774H31.2721L31.2633 36.1771C31.1715 38.6296 29.1528 40.5979 26.679 40.5979C25.9362 40.5981 25.2046 40.417 24.5478 40.0702C23.0856 39.3008 22.085 37.7685 22.085 36.0048C22.085 33.4719 24.1461 31.4109 26.6781 31.4109C27.1509 31.4109 27.6047 31.4891 28.0335 31.6229V26.0445C27.5894 25.9839 27.1381 25.9465 26.6781 25.9465C21.1324 25.9464 16.6206 30.4581 16.6206 36.0048C16.6206 39.4076 18.3203 42.4188 20.9147 44.2398C22.5483 45.3872 24.5359 46.0624 26.679 46.0624C32.2248 46.0624 36.7366 41.5507 36.7366 36.0048V24.8995C38.8797 26.4375 41.5059 27.3439 44.3394 27.3439V21.8794C42.8134 21.8794 41.3919 21.4259 40.1992 20.6484Z'
                    fill='#D2E1FF'
                  />
                </g>
                <defs>
                  <clipPath id='clip0_1_531'>
                    <rect
                      width='60'
                      height='60'
                      fill='white'
                      transform='translate(0.47998 0.169922)'
                    />
                  </clipPath>
                </defs>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
