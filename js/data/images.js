/* ==========================================================================
   macha — Interior photography registry
   All 12 rooms across the 3 unlocked styles (Modern, Contemporary,
   Scandinavian) use dedicated local interior photography. Locked styles do
   not load or download any images.
   ========================================================================== */
(function (global) {
  'use strict';
  var Macha = global.Macha = global.Macha || {};

  Macha.Images = {
    hero: 'assets/images/hero.jpg',
    styles: {
      modern: 'assets/images/modern-living.jpg',
      contemporary: 'assets/images/contemporary-living.jpg',
      scandinavian: 'assets/images/scandinavian-living.jpg'
    },
    rooms: {
      modern: {
        living: 'assets/images/modern-living.jpg',
        kitchen: 'assets/images/modern-kitchen.jpg',
        bedroom: 'assets/images/modern-bedroom.jpg',
        bathroom: 'assets/images/modern-bathroom.jpg'
      },
      contemporary: {
        living: 'assets/images/contemporary-living.jpg',
        kitchen: 'assets/images/contemporary-kitchen.jpg',
        bedroom: 'assets/images/contemporary-bedroom.jpg',
        bathroom: 'assets/images/contemporary-bathroom.jpg'
      },
      scandinavian: {
        living: 'assets/images/scandinavian-living.jpg',
        kitchen: 'assets/images/scandinavian-kitchen.jpg',
        bedroom: 'assets/images/scandinavian-bedroom.jpg',
        bathroom: 'assets/images/scandinavian-bathroom.jpg'
      }
    },
    inspirations: [
      {
        id: 'insp-1',
        src: 'assets/images/scandinavian-living.jpg',
        title: 'Sunlit Nordic Lounge',
        style: 'scandinavian',
        room: 'living'
      },
      {
        id: 'insp-2',
        src: 'assets/images/modern-kitchen.jpg',
        title: 'Graphite & Marble Kitchen',
        style: 'modern',
        room: 'kitchen'
      },
      {
        id: 'insp-3',
        src: 'assets/images/contemporary-bedroom.jpg',
        title: 'Warm Boucle Sanctuary',
        style: 'contemporary',
        room: 'bedroom'
      },
      {
        id: 'insp-4',
        src: 'assets/images/scandinavian-bathroom.jpg',
        title: 'Timber & Tile Bath Retreat',
        style: 'scandinavian',
        room: 'bathroom'
      },
      {
        id: 'insp-5',
        src: 'assets/images/modern-living.jpg',
        title: 'Architectural Glass Loft',
        style: 'modern',
        room: 'living'
      },
      {
        id: 'insp-6',
        src: 'assets/images/contemporary-living.jpg',
        title: 'Travertine & Arches Living',
        style: 'contemporary',
        room: 'living'
      }
    ]
  };
})(window);
