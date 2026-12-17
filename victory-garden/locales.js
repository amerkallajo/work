// The viewer contains English and Arabic pairs. Add German at the same translation
// boundary so the canvas, tour, booking demo and accessible names share one locale.
const gardenLocale = (() => {
  const locales = {
    ar: { name: 'العربية', picker: 'اللغة', title: 'حديقة النصر في دمشق | جولة ثلاثية الأبعاد' },
    en: { name: 'English', picker: 'Language', title: 'Victory Garden · An interactive 3D tour of Damascus’s Victory Garden' },
    de: { name: 'Deutsch', picker: 'Sprache', title: 'Victory Garden in Damaskus · Interaktiver 3D-Rundgang' },
  };
  const german = {
    'Victory Garden': 'Victory Garden',
    'Damascus, Syria': 'Damaskus, Syrien',
    'Garden navigation': 'Navigation durch den Park',
    'Explore': 'Entdecken',
    'Places': 'Orte',
    'Garden film': 'Parkfilm',
    'Book a visit': 'Besuch buchen',
    'Day': 'Tag',
    'Night': 'Nacht',
    'Mute garden sounds': 'Parkgeräusche ausschalten',
    'Play garden sounds': 'Parkgeräusche einschalten',
    'Audio unavailable': 'Ton nicht verfügbar',
    'Garden overview': 'Parkübersicht',
    'Guided tour': 'Führung',
    'Walk': 'Spazieren',
    'Pause walk': 'Spaziergang anhalten',
    'Garden walk': 'Spaziergang',
    'Walk along the path': 'Position auf dem Weg ändern',
    'Look ahead': 'Nach vorne schauen',
    'End walk': 'Spaziergang beenden',
    'Reset view': 'Ansicht zurücksetzen',
    'Zoom in': 'Vergrößern',
    'Zoom out': 'Verkleinern',
    'Hide places': 'Orte ausblenden',
    'Show places': 'Orte einblenden',
    'Full screen': 'Vollbild',
    'Full screen unavailable': 'Vollbild nicht verfügbar',
    'How to explore': 'Hilfe zur Steuerung',
    'Close': 'Schließen',
    'Resume tour': 'Führung fortsetzen',
    'Pause tour': 'Führung anhalten',
    'Enlarge site photo': 'Foto vom Gelände vergrößern',
    'On site': 'Vor Ort',
    'Proposed': 'Entwurf',
    ' · Proposed': ' · Entwurf',
    'Book here': 'Hier buchen',
    'Step back': 'Zurück',
    'Closer look': 'Näher heran',
    'Tour': 'Führung',
    'Place': 'Ort',
    'Previous place': 'Voriger Ort',
    'Next place': 'Nächster Ort',
    'Link copied': 'Link kopiert',
    'Copy link to this view': 'Link zu dieser Ansicht kopieren',
    'Share this view': 'Ansicht teilen',
    'Copy the link below': 'Diesen Link kopieren',
    'From the site · November 2026': 'Aufnahme vor Ort · November 2026',
    'Find a place': 'Orte entdecken',
    'All': 'Alle',
    'Garden walks': 'Gartenwege',
    'Sports': 'Sport',
    'Dining': 'Gastronomie',
    'Events': 'Veranstaltungen',
    'Worship': 'Gebet',
    'A 3D concept based on drone photography. Proposed uses and finishes are illustrative.':
      'Dieses 3D-Modell basiert auf Drohnenaufnahmen. Die Vorschläge zur Nutzung und Ausstattung zeigen mögliche Varianten.',
    '3D garden. Drag to rotate and tilt, scroll to zoom, shift-drag to pan.':
      'Park in 3D. Zum Drehen und Neigen ziehen, zum Zoomen scrollen. Zum Verschieben beim Ziehen die Umschalttaste gedrückt halten.',
    'Explore in 3D': 'Den Park in 3D erkunden',
    'Walk follows a set path. Drag to look around or use the slider to move along it.':
      'Der Spaziergang folgt einem festen Weg. Ziehe, um dich umzusehen. Mit dem Regler bewegst du dich vor und zurück.',
    'Drag left or right to rotate. Drag up or down to tilt.':
      'Ziehe nach links oder rechts, um die Ansicht zu drehen. Ziehe nach oben oder unten, um sie zu neigen.',
    'Scroll or pinch to zoom. Double-click to move closer.':
      'Zoome mit dem Mausrad oder mit zwei Fingern. Ein Doppelklick bringt dich näher heran.',
    'Pan with two fingers or drag with the right mouse button.':
      'Verschiebe die Ansicht mit zwei Fingern oder mit gedrückter rechter Maustaste.',
    'Choose a marker to fly to it or start a guided tour.':
      'Wähle eine Markierung, um direkt zum Ort zu fliegen, oder starte eine Führung.',
    'Use the arrows to rotate, + and − to zoom and Home to return.':
      'Mit den Pfeiltasten drehst du die Ansicht, mit + und − zoomst du. Mit der Pos1-Taste kehrst du zur Übersicht zurück.',
    'This preview reimagines unfinished areas. The model is approximate and bookings are simulated.':
      'Das Modell zeigt, wie die noch unfertigen Bereiche aussehen könnten. Die Darstellung ist vereinfacht, alle Buchungen sind simuliert.',
    '3D unavailable · Browse garden photos': '3D nicht verfügbar · Parkfotos ansehen',
    'Victory Garden from the air': 'Victory Garden aus der Luft',
    'Loading film…': 'Film wird geladen …',
    'Loading film · ': 'Film wird geladen · ',
    'Retry loading the film': 'Film erneut laden',
    'Demo only. Times are examples. No reservation will be sent.':
      'Demo mit Beispielzeiten. Es wird keine Reservierung übermittelt.',
    'Choose a place': 'Ort auswählen',
    'Date': 'Datum',
    'Guests': 'Gäste',
    'Remove guest': 'Eine Person weniger',
    'Add guest': 'Eine Person mehr',
    'Time in Damascus': 'Uhrzeit in Damaskus',
    'Preview visit pass': 'Besucherkarte ansehen',
    'Sample visit pass': 'Muster einer Besucherkarte',
    'Victory Garden · Damascus': 'Victory Garden · Damaskus',
    'Damascus time': 'Ortszeit in Damaskus',
    'Preview only · Not valid for entry': 'Vorschau · Nicht als Eintrittskarte gültig',
    'Change details': 'Angaben ändern',
    'Close preview': 'Vorschau schließen',
  };

  const places = {
    gate: ['Haupteingang', 'Unter dem arabischen Schriftzug des Parks beginnt der Rundgang. Ein gepflasterter Weg führt zwischen zwei Palmenreihen direkt zum Brunnen.'],
    fountain: ['Brunnenplatz', 'Am Brunnen treffen alle Wege aufeinander. Von oben erkennst du die Kreise im Steinpflaster. Wechsle zur Nachtansicht und sieh zu, wie das Wasser aufleuchtet.'],
    grove: ['Blütengärten', 'Von oben sehen die Rasenflächen rund um den Platz wie Blütenblätter aus. An den geschwungenen Wegen verstecken sich blaue, grüne und korallenrote Bänke zwischen den Bäumen.'],
    avenue: ['Goldene Bögen', 'Goldene Bögen folgen der Biegung des Gartenwegs. Besonders nach Einbruch der Dunkelheit lohnt sich der Blick vom Eingang in den leuchtenden Tunnel.'],
    terrace: ['Restaurantterrassen', 'Zwei offene Terrassen blicken von der gegenüberliegenden Seite des Platzes in den Park. Der Entwurf sieht schattige Tische mit Blick auf den Hauptweg vor.'],
    pavilion: ['Moschee', 'Das schlanke Minarett der Moschee ragt über die Baumkronen. Abends fällt warmes Licht durch die geometrischen Muster der Fassade.'],
    hall: ['Gartenhalle', 'Die lang gestreckte Halle an der Laufbahn bietet Platz für Workshops, kleine Ausstellungen oder private Feiern. In den Pausen könnten die Gäste ins Freie treten.'],
    padel: ['Padelplätze', 'Die beiden blauen Plätze liegen nebeneinander innerhalb der Laufbahn. Spiele tagsüber oder triff dich abends mit drei Freunden zu einer Partie unter Flutlicht.'],
    pitch: ['Kleinfeldfußball', 'Auf der Grünfläche neben den Padelplätzen könnte ein Fußballfeld entstehen. Dort könnten zwei Fünferteams direkt an der Laufbahn zu einem kurzen Spiel antreten.'],
    kart: ['Kartbahn', 'Folge den Karts rund um die bepflanzte Insel. Nach zwei engen Kurven führt eine lange Gerade bis zur gestreiften Ziellinie.'],
    cafe: ['Gartencafé', 'Der Spaziergang endet nahe dem Haupteingang. Das vorgeschlagene Café blickt auf die Rasenflächen. Unter einer hölzernen Pergola wäre Zeit für einen Kaffee und ein Gespräch.'],
  };

  const requested = new URLSearchParams(location.search).get('lang');
  let code = Object.hasOwn(locales, requested) ? requested : document.documentElement.lang;
  function apply() {
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    document.title = locales[code].title;
    const subtitle = document.querySelector('#load small');
    if (subtitle) {
      subtitle.lang = code === 'de' ? 'de' : 'ar';
      subtitle.textContent = code === 'de' ? 'Damaskus, Syrien' : 'حديقة النصر';
    }
  }
  apply();

  return {
    get code() { return code; },
    text(english, arabic, translated) {
      if (code === 'ar') return arabic;
      if (code === 'de') return translated ?? german[english] ?? english;
      return english;
    },
    addPlaces(items) {
      for (const item of items) {
        const [title, description] = places[item.id];
        item.name.push(title);
        item.text.push(description);
      }
    },
    picker(icon) {
      const options = Object.entries(locales).map(([id, language]) =>
        `<option value="${id}" lang="${id}" ${code === id ? 'selected' : ''}>${language.name}</option>`
      ).join('');
      return `<label class="lang">${icon}<span aria-hidden="true">${code.toUpperCase()}</span>
        <select id="garden-language" data-act="lang" aria-label="${locales[code].picker}">${options}</select>
      </label>`;
    },
    change(next) {
      if (!Object.hasOwn(locales, next)) return;
      code = next;
      const url = new URL(next + '.html', location.href);
      url.search = location.search;
      url.searchParams.delete('lang');
      url.hash = location.hash;
      history.replaceState(history.state, '', url);
      apply();
    },
  };
})();
