/* =========================================================================
   macha — Interior design data
   -------------------------------------------------------------------------
   Every style defines its OWN environment (window, ceiling, trim) and its own
   option lists for every customization category of every room. Options are
   plain parameter objects consumed by js/render/room-renderer.js.
   Option ids are generated automatically: <style>-<list>-<index>.
   ========================================================================= */
window.Macha = window.Macha || {};

(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     ROOMS & CATEGORIES
     `list` maps a category to the option list key inside a style.
     ------------------------------------------------------------------- */
  var ROOMS = [
    { id: 'living', name: 'Living Room', short: 'Living', categories: [
      { id: 'walls', label: 'Wallpaper', list: 'walls', icon: 'wall' },
      { id: 'floors', label: 'Flooring', list: 'floors', icon: 'floor' },
      { id: 'sofa', label: 'Sofa', list: 'sofa', icon: 'sofa' },
      { id: 'other', label: 'Other Furniture', list: 'livingOther', icon: 'lamp' }
    ]},
    { id: 'kitchen', name: 'Kitchen & Dining', short: 'Kitchen', categories: [
      { id: 'walls', label: 'Wallpaper', list: 'walls', icon: 'wall' },
      { id: 'floors', label: 'Flooring', list: 'floors', icon: 'floor' },
      { id: 'cabinet', label: 'Kitchen Cabinet', list: 'cabinet', icon: 'cabinet' },
      { id: 'dining', label: 'Dining Set', list: 'dining', icon: 'dining' },
      { id: 'other', label: 'Other Furniture', list: 'kitchenOther', icon: 'lamp' }
    ]},
    { id: 'bedroom', name: 'Bedroom', short: 'Bedroom', categories: [
      { id: 'walls', label: 'Wallpaper', list: 'walls', icon: 'wall' },
      { id: 'floors', label: 'Flooring', list: 'floors', icon: 'floor' },
      { id: 'bed', label: 'Bed', list: 'bed', icon: 'bed' },
      { id: 'other', label: 'Other Furniture', list: 'bedroomOther', icon: 'lamp' }
    ]},
    { id: 'bathroom', name: 'Bathroom', short: 'Bathroom', categories: [
      { id: 'walls', label: 'Wallpaper', list: 'bathWalls', icon: 'wall' },
      { id: 'floors', label: 'Flooring', list: 'bathFloors', icon: 'floor' },
      { id: 'fixtures', label: 'Toilet & Bathtub', list: 'fixtures', icon: 'tub' },
      { id: 'other', label: 'Other Furniture', list: 'bathOther', icon: 'lamp' }
    ]}
  ];

  /* ---------------------------------------------------------------------
     STYLES
     ------------------------------------------------------------------- */
  var STYLES = [

    /* =============================== MODERN =============================== */
    {
      id: 'modern', name: 'Modern',
      tagline: 'Clean lines, quiet confidence.',
      description: 'Sleek geometry, a neutral palette of white, grey and black, and crisp materials like glass, chrome and lacquer.',
      keywords: ['Clean geometry', 'Glass & metal', 'Neutral tones'],
      swatch: ['#f2f2f0', '#8e9094', '#1d1d1f', '#c0c0c0'],
      env: { window: 'floor', frame: '#1d1d1f', curtains: { kind: 'sheer', color: '#f4f4f2' }, ceiling: 'plain', ceilColor: '#f4f4f3', baseboard: '#e6e6e4', light: 'rgba(235,240,245,0.10)' },
      walls: [
        { name: 'Gallery White', type: 'paint', base: '#efefed' },
        { name: 'Charcoal Feature', type: 'paint', base: '#55585c' },
        { name: 'Fluted Grey Panel', type: 'slats', base: '#d6d6d3', accent: '#c2c2be', w: 14 },
        { name: 'Concrete Panel', type: 'concrete', base: '#bebdb9', accent: '#a9a8a3' },
        { name: 'Graphite Pinstripe', type: 'stripes', base: '#ecebe9', accent: '#d3d4d2', w: 46 }
      ],
      bathWalls: [
        { name: 'Large Porcelain Grey', type: 'tile', base: '#cfcfcd', grout: '#b9b9b7', w: 90, h: 180 },
        { name: 'Nero Marble', type: 'marble', base: '#2f3032', accent: '#9a9b9d' },
        { name: 'White Stack Bond', type: 'tile', base: '#f1f1f0', grout: '#dcdcda', w: 40, h: 120 },
        { name: 'Microcement Taupe', type: 'concrete', base: '#c9c6c0', accent: '#b4b1aa' }
      ],
      floors: [
        { name: 'Polished Concrete', type: 'concrete', base: '#aeada9', accent: '#9c9b96' },
        { name: 'Smoked Oak Planks', type: 'planks', base: '#9f998e', vary: 0.07, w: 34 },
        { name: 'White Porcelain Slab', type: 'tile', base: '#e9e9e7', grout: '#d2d2cf', size: 130 },
        { name: 'Basalt Tile', type: 'tile', base: '#46474a', grout: '#333436', size: 110 }
      ],
      bathFloors: [
        { name: 'Grey Porcelain', type: 'tile', base: '#a9a9a7', grout: '#929290', size: 100 },
        { name: 'Matte Black Hex', type: 'hex', base: '#2f3032', grout: '#5a5a5a', size: 24 },
        { name: 'Calacatta Slab', type: 'marble-tile', base: '#eeede9', grout: '#d7d6d2', vein: '#b3b2ae', size: 130 },
        { name: 'Grey Terrazzo', type: 'terrazzo', base: '#d1d0cd', chips: ['#8c8c8a', '#fafaf8', '#555555'] }
      ],
      sofa: [
        { name: 'Low Track-Arm Sofa', fabric: '#8e9094', frame: '#1d1d1f', arms: 'square', back: 'low', legs: 'metal', seatCushions: 2, pillows: ['#e8e8e6', '#2b2b2d'] },
        { name: 'Cloud White Sectional', fabric: '#e5e3de', frame: '#222222', arms: 'square', back: 'cushions', legs: 'hidden', seatCushions: 3, chaise: 'right', pillows: ['#3d3f42', '#b8b8b5'] },
        { name: 'Black Leather Lounge', fabric: '#2c2c2e', leather: true, frame: '#bdbebf', arms: 'slim', back: 'channel', legs: 'metal', seatCushions: 1, pillows: ['#d9d9d7'] },
        { name: 'Slate Blade Sofa', fabric: '#5b6168', frame: '#c4c4c4', arms: 'none', back: 'low', legs: 'sled', seatCushions: 3, pillows: ['#e2e2e0', '#9aa0a6'] }
      ],
      livingOther: [
        { name: 'Glass & Chrome', items: [
          { type: 'rug', kind: 'solid', base: '#d4d3cf', accent: '#bdbcb7' },
          { type: 'coffeeTable', kind: 'glass', top: '#cfe3e7', leg: '#c0c0c0' },
          { type: 'floorLamp', kind: 'arc', shade: '#ececec', metal: '#bdbdbd' },
          { type: 'sideTable', kind: 'cube', color: '#1d1d1f' },
          { type: 'plant', kind: 'snake', pot: '#f0f0f0' },
          { type: 'art', kind: 'abstract', colors: ['#1f1f1f', '#c9c9c9', '#9aa0a6'], frame: '#111111' }
        ]},
        { name: 'Monochrome Lounge', items: [
          { type: 'rug', kind: 'geometric', base: '#ededeb', accent: '#1f1f21' },
          { type: 'coffeeTable', kind: 'block', top: '#1f1f21', leg: '#1f1f21' },
          { type: 'armchair', kind: 'lounge', fabric: '#1f1f21', frame: '#c0c0c0' },
          { type: 'floorLamp', kind: 'pole', shade: '#1f1f21', metal: '#1f1f21' },
          { type: 'plant', kind: 'fiddle', pot: '#1f1f21' },
          { type: 'art', kind: 'geometric', colors: ['#1f1f21', '#efefed', '#8e9094'], frame: '#1f1f21' }
        ]},
        { name: 'Walnut Accent', items: [
          { type: 'rug', kind: 'border', base: '#c9c7c2', accent: '#55585c' },
          { type: 'coffeeTable', kind: 'round', top: '#5e4330', leg: '#1d1d1f' },
          { type: 'shelf', kind: 'credenza', color: '#5e4330', accent: '#1d1d1f' },
          { type: 'floorLamp', kind: 'tripod', shade: '#f2f2f0', metal: '#1d1d1f' },
          { type: 'art', kind: 'line', colors: ['#1d1d1f'], frame: '#5e4330' }
        ]},
        { name: 'Gallery Minimal', items: [
          { type: 'rug', kind: 'solid', base: '#9a9da1', accent: '#8a8d91' },
          { type: 'coffeeTable', kind: 'nesting', top: '#efefed', leg: '#1d1d1f' },
          { type: 'armchair', kind: 'barcelona', fabric: '#e8e6e1', frame: '#c4c4c4' },
          { type: 'sideTable', kind: 'round', color: '#c0c0c0' },
          { type: 'plant', kind: 'olive', pot: '#d9d9d6' },
          { type: 'art', kind: 'gallery', colors: ['#2b2b2d', '#bdbdbb', '#efefed'], frame: '#1d1d1f' }
        ]}
      ],
      cabinet: [
        { name: 'Handleless Gloss White', door: 'slab', color: '#f1f1ef', handle: 'none', counter: '#2d2d2f', counterType: 'stone', backsplash: { type: 'slab', color: '#dcdcd9' }, upper: 'cabinet', hood: 'steel', appliance: 'steel' },
        { name: 'Matte Graphite', door: 'slab', color: '#3e4044', upperColor: '#e9e9e7', handle: 'long', handleColor: '#c0c0c0', counter: '#ecebe8', counterType: 'stone', backsplash: { type: 'grid', color: '#f0f0ee', grout: '#d2d2d0' }, upper: 'cabinet', hood: 'black', appliance: 'black' },
        { name: 'Walnut & White Lacquer', door: 'slab', color: '#6a4a34', upperColor: '#f2f2f0', handle: 'bar', handleColor: '#1d1d1f', counter: '#f6f6f4', counterType: 'stone', backsplash: { type: 'slab', color: '#2e2e30' }, upper: 'cabinet', hood: 'steel', appliance: 'steel' },
        { name: 'Smoked Glass Grey', door: 'slab', color: '#9a9ea3', handle: 'long', handleColor: '#1d1d1f', counter: '#1f1f21', counterType: 'stone', backsplash: { type: 'marble', color: '#ecebe8', vein: '#a9a8a4' }, upper: 'glass', upperColor: '#3a3c40', hood: 'black', appliance: 'black' }
      ],
      dining: [
        { name: 'Glass Top & Cantilever', table: 'rect', top: '#cfe3e7', glass: true, leg: '#c0c0c0', chairs: 'cantilever', chairColor: '#c0c0c0', seatColor: '#2b2b2d' },
        { name: 'Black Tulip & Shell Chairs', table: 'tulip', top: '#1f1f21', leg: '#1f1f21', chairs: 'shell', chairColor: '#f2f2f0', seatColor: '#f2f2f0', legColor: '#1f1f21' },
        { name: 'Walnut Slab & Leather', table: 'rect', top: '#5a3d2a', leg: '#1d1d1f', chairs: 'parsons', chairColor: '#1d1d1f', seatColor: '#3a3a3c' },
        { name: 'White Pedestal Round', table: 'round', top: '#f0f0ee', leg: '#f0f0ee', chairs: 'shell', chairColor: '#3e4044', seatColor: '#3e4044', legColor: '#c0c0c0' }
      ],
      kitchenOther: [
        { name: 'Linear Pendant Set', items: [
          { type: 'pendant', kind: 'linear', color: '#1d1d1f' },
          { type: 'rug', kind: 'solid', base: '#c4c3bf', accent: '#b0afab' },
          { type: 'plant', kind: 'snake', pot: '#1d1d1f' },
          { type: 'art', kind: 'abstract', colors: ['#1f1f1f', '#d9d9d7', '#9aa0a6'], frame: '#1d1d1f', wall: 'left' },
          { type: 'tableDecor', kind: 'vase', color: '#efefed' }
        ]},
        { name: 'Chrome Globes', items: [
          { type: 'pendant', kind: 'globe', color: '#c0c0c0', glass: '#f5f5f3' },
          { type: 'sideboard', kind: 'slab', color: '#1f1f21', handle: '#c0c0c0' },
          { type: 'plant', kind: 'fiddle', pot: '#efefed' },
          { type: 'tableDecor', kind: 'bowl', color: '#c0c0c0' }
        ]},
        { name: 'Graphite Cones', items: [
          { type: 'pendant', kind: 'cone', color: '#3e4044' },
          { type: 'rug', kind: 'geometric', base: '#e5e5e3', accent: '#3e4044' },
          { type: 'clock', kind: 'minimal', color: '#1d1d1f' },
          { type: 'tableDecor', kind: 'vase', color: '#1d1d1f' }
        ]},
        { name: 'White Dome Classic', items: [
          { type: 'pendant', kind: 'dome', color: '#f2f2f0' },
          { type: 'shelf', kind: 'floating', color: '#efefed', wall: 'left' },
          { type: 'plant', kind: 'olive', pot: '#c0c0c0' },
          { type: 'tableDecor', kind: 'bowl', color: '#efefed' }
        ]}
      ],
      bed: [
        { name: 'Floating Platform', headboard: 'panel', hbColor: '#3e4044', frame: 'platform', frameColor: '#2b2b2d', duvet: '#efefed', sheet: '#d9d9d7', pillows: ['#f7f7f5', '#8e9094'], throw: '#2b2b2d' },
        { name: 'Grey Channel Upholstered', headboard: 'channel', hbColor: '#8e9094', frame: 'legs', frameColor: '#8e9094', legColor: '#c0c0c0', duvet: '#f4f4f2', sheet: '#e3e3e1', pillows: ['#ffffff', '#5b6168'], throw: '#5b6168' },
        { name: 'Leather Panel King', headboard: 'panel', hbColor: '#2a2a2c', frame: 'platform', frameColor: '#2a2a2c', duvet: '#9aa0a6', sheet: '#e8e8e6', pillows: ['#e8e8e6', '#2a2a2c'], throw: null },
        { name: 'Chrome Frame Bed', headboard: 'metal', hbColor: '#c0c0c0', frame: 'metal', frameColor: '#c0c0c0', duvet: '#ffffff', sheet: '#cfcfcd', pillows: ['#ffffff', '#1f1f21'], throw: '#1f1f21', pattern: 'stripe' }
      ],
      bedroomOther: [
        { name: 'Floating Nightstands', items: [
          { type: 'nightstand', kind: 'floating', color: '#2b2b2d', lamp: { kind: 'globe', shade: '#f5f5f3', base: '#c0c0c0' } },
          { type: 'rug', kind: 'solid', base: '#cfceca', accent: '#b9b8b4' },
          { type: 'art', kind: 'abstract', colors: ['#1f1f1f', '#d9d9d7', '#9aa0a6'], frame: '#1d1d1f' },
          { type: 'dresser', kind: 'slab', color: '#2b2b2d', handle: '#c0c0c0' },
          { type: 'plant', kind: 'snake', pot: '#efefed' }
        ]},
        { name: 'Glass & Steel', items: [
          { type: 'nightstand', kind: 'cube', color: '#efefed', lamp: { kind: 'cone', shade: '#1d1d1f', base: '#1d1d1f' } },
          { type: 'rug', kind: 'geometric', base: '#e8e8e6', accent: '#5b6168' },
          { type: 'bench', kind: 'upholstered', color: '#5b6168', leg: '#c0c0c0' },
          { type: 'art', kind: 'gallery', colors: ['#2b2b2d', '#bdbdbb', '#efefed'], frame: '#1d1d1f' }
        ]},
        { name: 'Walnut Minimal', items: [
          { type: 'nightstand', kind: 'drawer', color: '#5e4330', lamp: { kind: 'dome', shade: '#1d1d1f', base: '#1d1d1f' } },
          { type: 'dresser', kind: 'slab', color: '#5e4330', handle: '#1d1d1f' },
          { type: 'art', kind: 'line', colors: ['#1d1d1f'], frame: '#5e4330' },
          { type: 'plant', kind: 'fiddle', pot: '#1d1d1f' }
        ]},
        { name: 'Monochrome Suite', items: [
          { type: 'nightstand', kind: 'cube', color: '#1d1d1f', lamp: { kind: 'globe', shade: '#ffffff', base: '#1d1d1f' } },
          { type: 'rug', kind: 'stripe', base: '#efefed', accent: '#1d1d1f' },
          { type: 'armchair', kind: 'lounge', fabric: '#1f1f21', frame: '#c0c0c0' },
          { type: 'art', kind: 'geometric', colors: ['#1f1f21', '#efefed', '#8e9094'], frame: '#1f1f21' }
        ]}
      ],
      fixtures: [
        { name: 'Oval Tub & Wall-Hung WC', tub: 'oval', tubColor: '#f7f7f7', toilet: 'wallhung', toiletColor: '#f7f7f7', metal: '#1d1d1f' },
        { name: 'Stone Rectangle Tub', tub: 'rect', tubColor: '#e8e7e3', toilet: 'onepiece', toiletColor: '#f5f5f5', metal: '#c0c0c0' },
        { name: 'Matte Black Statement', tub: 'oval', tubColor: '#2b2b2d', inner: '#f2f2f2', toilet: 'wallhung', toiletColor: '#2b2b2d', metal: '#c0c0c0' },
        { name: 'Alcove Tub & Glass Screen', tub: 'alcove', tubColor: '#f4f4f4', glass: true, toilet: 'onepiece', toiletColor: '#f4f4f4', metal: '#1d1d1f' }
      ],
      bathOther: [
        { name: 'Floating Walnut Vanity', items: [
          { type: 'vanity', kind: 'floating', color: '#5e4330', top: '#f2f2f0', sink: 'vessel', metal: '#1d1d1f' },
          { type: 'mirror', kind: 'backlit', frame: '#1d1d1f' },
          { type: 'towel', rack: 'bar', color: '#e8e8e6', metal: '#1d1d1f' },
          { type: 'plant', kind: 'snake', pot: '#efefed' }
        ]},
        { name: 'Gloss White Console', items: [
          { type: 'vanity', kind: 'console', color: '#f2f2f0', top: '#f2f2f0', sink: 'undermount', metal: '#c0c0c0' },
          { type: 'mirror', kind: 'rect', frame: '#c0c0c0' },
          { type: 'towel', rack: 'ladder', color: '#8e9094', metal: '#c0c0c0' },
          { type: 'bathRug', kind: 'solid', color: '#8e9094' }
        ]},
        { name: 'Black Edition', items: [
          { type: 'vanity', kind: 'floating', color: '#1f1f21', top: '#ecebe8', sink: 'vessel', metal: '#c0c0c0' },
          { type: 'mirror', kind: 'round', frame: '#1d1d1f' },
          { type: 'shelf', kind: 'floating', color: '#1f1f21' },
          { type: 'towel', rack: 'bar', color: '#ffffff', metal: '#1d1d1f' }
        ]},
        { name: 'Grey Spa', items: [
          { type: 'vanity', kind: 'floating', color: '#9a9ea3', top: '#ffffff', sink: 'undermount', metal: '#1d1d1f' },
          { type: 'mirror', kind: 'pill', frame: '#1d1d1f' },
          { type: 'bathRug', kind: 'stripe', color: '#d9d9d7', accent: '#5b6168' },
          { type: 'plant', kind: 'olive', pot: '#d9d9d6' }
        ]}
      ]
    },

    /* ============================ CONTEMPORARY ============================ */
    {
      id: 'contemporary', name: 'Contemporary',
      tagline: 'Of-the-moment, softly sculpted.',
      description: 'Today\'s trends: curved silhouettes, boucle and travertine, mixed textures and a refined warm-neutral palette.',
      keywords: ['Curved forms', 'Mixed textures', 'Warm neutrals'],
      swatch: ['#e9e1d6', '#c7b29a', '#8a7b6b', '#d9c3a5'],
      env: { window: 'slim', frame: '#6f6458', curtains: { kind: 'drape', color: '#e6dccf' }, ceiling: 'cove', ceilColor: '#f3eee7', baseboard: '#e9e1d6', light: 'rgba(255,236,210,0.10)' },
      walls: [
        { name: 'Greige Limewash', type: 'plaster', base: '#ddd3c6', accent: '#cdbfae' },
        { name: 'Sculpted Arch Mural', type: 'arch', base: '#ece5db', accent: '#cdb9a2' },
        { name: 'Oak Fluted Panel', type: 'slats', base: '#c49e78', accent: '#a9835f', w: 12 },
        { name: 'Picture-Frame Mouldings', type: 'molding', base: '#e7dfd4', line: '#d3c8b9' },
        { name: 'Mocha Microcement', type: 'concrete', base: '#a8968a', accent: '#978477' }
      ],
      bathWalls: [
        { name: 'Travertine Slab', type: 'marble', base: '#dcccb6', accent: '#c4ae92' },
        { name: 'Ribbed Clay Tile', type: 'tile', base: '#d8c3aa', grout: '#c9b398', w: 20, h: 140 },
        { name: 'Sand Zellige', type: 'tile', base: '#e3d5c2', grout: '#d2c2ad', w: 44, h: 44, vary: 0.06 },
        { name: 'Taupe Plaster', type: 'plaster', base: '#c9b8a6', accent: '#b8a693' }
      ],
      floors: [
        { name: 'Wide Natural Oak', type: 'planks', base: '#c8a885', vary: 0.06, w: 44 },
        { name: 'Travertine Tile', type: 'stone', base: '#dccbb4', accent: '#cbb79c', vary: 0.04 },
        { name: 'Chevron Light Oak', type: 'herringbone', base: '#c9a982', vary: 0.07 },
        { name: 'Warm Microcement', type: 'concrete', base: '#c7b6a3', accent: '#b6a38f' }
      ],
      bathFloors: [
        { name: 'Travertine Honed', type: 'stone', base: '#d9c7ae', accent: '#c6b194', vary: 0.04 },
        { name: 'Sand Terrazzo', type: 'terrazzo', base: '#e3d6c4', chips: ['#b59b7c', '#8a7b6b', '#f6f0e6'] },
        { name: 'Taupe Large Format', type: 'tile', base: '#b9a998', grout: '#a69584', size: 120 },
        { name: 'Mushroom Hex', type: 'hex', base: '#cbbba8', grout: '#b3a28d', size: 22 }
      ],
      sofa: [
        { name: 'Curved Boucle Sofa', fabric: '#ece6dc', boucle: true, frame: '#d9cfc1', arms: 'round', back: 'curved', legs: 'plinth', seatCushions: 1, pillows: ['#c7b29a', '#8a7b6b'] },
        { name: 'Caramel Velvet Crescent', fabric: '#b88a5f', velvet: true, frame: '#7d5d3f', arms: 'round', back: 'curved', legs: 'hidden', seatCushions: 2, pillows: ['#ece6dc', '#6f4f35'] },
        { name: 'Modular Oatmeal', fabric: '#d6c8b5', frame: '#b8a891', arms: 'square', back: 'cushions', legs: 'hidden', seatCushions: 3, chaise: 'left', pillows: ['#8a7b6b', '#efe8dd'] },
        { name: 'Sage Channel Tuxedo', fabric: '#a3a58c', velvet: true, frame: '#c8a16b', arms: 'round', back: 'channel', legs: 'block', seatCushions: 1, pillows: ['#e9e1d6', '#c8a16b'] }
      ],
      livingOther: [
        { name: 'Travertine & Boucle', items: [
          { type: 'rug', kind: 'round', base: '#e3d9cb', accent: '#cdbfae' },
          { type: 'coffeeTable', kind: 'drum', top: '#d6c3a8', leg: '#d6c3a8' },
          { type: 'armchair', kind: 'accent', fabric: '#efe9df', frame: '#d9cfc1' },
          { type: 'floorLamp', kind: 'globe', shade: '#f5efe6', metal: '#b8956b' },
          { type: 'plant', kind: 'olive', pot: '#c7b29a' },
          { type: 'art', kind: 'abstract', colors: ['#c7b29a', '#8a7b6b', '#efe8dd'], frame: '#b8956b' }
        ]},
        { name: 'Sculptural Bronze', items: [
          { type: 'rug', kind: 'border', base: '#d6c8b5', accent: '#8a7b6b' },
          { type: 'coffeeTable', kind: 'marble', top: '#e7ddd0', leg: '#8a6a49' },
          { type: 'floorLamp', kind: 'arc', shade: '#e8dccb', metal: '#8a6a49' },
          { type: 'sideTable', kind: 'pedestal', color: '#8a6a49' },
          { type: 'art', kind: 'mirror-round', frame: '#b8956b' },
          { type: 'plant', kind: 'branch', pot: '#efe8dd' }
        ]},
        { name: 'Soft Neutral Gallery', items: [
          { type: 'rug', kind: 'solid', base: '#c9b8a3', accent: '#b8a690' },
          { type: 'coffeeTable', kind: 'nesting', top: '#a8835e', leg: '#a8835e' },
          { type: 'shelf', kind: 'floating', color: '#c49e78' },
          { type: 'pouf', color: '#efe8dd' },
          { type: 'art', kind: 'gallery', colors: ['#c7b29a', '#efe8dd', '#8a7b6b'], frame: '#b8956b' }
        ]},
        { name: 'Arched Lounge', items: [
          { type: 'rug', kind: 'diamond', base: '#e6dccf', accent: '#c4ae92' },
          { type: 'coffeeTable', kind: 'round', top: '#8a6a49', leg: '#8a6a49' },
          { type: 'armchair', kind: 'accent', fabric: '#b88a5f', frame: '#7d5d3f' },
          { type: 'floorLamp', kind: 'pole', shade: '#efe8dd', metal: '#b8956b' },
          { type: 'plant', kind: 'fiddle', pot: '#d9c3a5' },
          { type: 'art', kind: 'line', colors: ['#6f6458'], frame: '#efe8dd' }
        ]}
      ],
      cabinet: [
        { name: 'Fluted Oak & Travertine', door: 'reeded', color: '#c49e78', handle: 'bar', handleColor: '#b8956b', counter: '#dccbb4', counterType: 'stone', backsplash: { type: 'slab', color: '#dccbb4' }, upper: 'open', upperColor: '#c49e78', hood: 'plaster', hoodColor: '#e7dfd4', appliance: 'panel' },
        { name: 'Greige Slab & Brass', door: 'slab', color: '#bfb2a2', handle: 'long', handleColor: '#c8a16b', counter: '#f1ece4', counterType: 'marble', backsplash: { type: 'marble', color: '#efe9e0', vein: '#cbb79c' }, upper: 'cabinet', hood: 'plaster', hoodColor: '#ddd3c6', appliance: 'steel' },
        { name: 'Mocha Matte', door: 'slab', color: '#7f6a5b', upperColor: '#e7dfd4', handle: 'none', counter: '#e3d6c4', counterType: 'stone', backsplash: { type: 'zellige', color: '#e6d8c5', grout: '#d2c2ad' }, upper: 'cabinet', hood: 'none', appliance: 'black' },
        { name: 'Sage Reeded Glass', door: 'reeded', color: '#a3a58c', handle: 'bar', handleColor: '#c8a16b', counter: '#efe9e0', counterType: 'marble', backsplash: { type: 'grid', color: '#ede4d6', grout: '#d9ccba' }, upper: 'glass', upperColor: '#a3a58c', hood: 'plaster', hoodColor: '#e7dfd4', appliance: 'steel' }
      ],
      dining: [
        { name: 'Travertine Oval & Boucle', table: 'pedestal', top: '#dccbb4', leg: '#dccbb4', chairs: 'curved', chairColor: '#ece6dc', seatColor: '#ece6dc', legColor: '#b8956b' },
        { name: 'Oak Round & Cane', table: 'round', top: '#c49e78', leg: '#c49e78', chairs: 'cane', chairColor: '#a8835e', seatColor: '#e6d6bd' },
        { name: 'Marble Rect & Velvet', table: 'rect', top: '#efe9e0', marble: true, leg: '#8a6a49', chairs: 'curved', chairColor: '#b88a5f', seatColor: '#b88a5f', legColor: '#8a6a49' },
        { name: 'Smoked Oak & Ghost Chairs', table: 'rect', top: '#7f6a5b', leg: '#7f6a5b', chairs: 'ghost', chairColor: '#e8f0f2', seatColor: '#e8f0f2' }
      ],
      kitchenOther: [
        { name: 'Alabaster Pendants', items: [
          { type: 'pendant', kind: 'globe', color: '#b8956b', glass: '#f5efe6' },
          { type: 'rug', kind: 'solid', base: '#d6c8b5', accent: '#c4b49f' },
          { type: 'plant', kind: 'olive', pot: '#c7b29a' },
          { type: 'tableDecor', kind: 'vase', color: '#e7ddd0' }
        ]},
        { name: 'Sculpted Plaster Dome', items: [
          { type: 'pendant', kind: 'dome', color: '#e1d6c8' },
          { type: 'art', kind: 'abstract', colors: ['#c7b29a', '#8a7b6b', '#efe8dd'], frame: '#b8956b', wall: 'left' },
          { type: 'plant', kind: 'branch', pot: '#efe8dd' },
          { type: 'tableDecor', kind: 'bowl', color: '#c49e78' }
        ]},
        { name: 'Bronze Linear', items: [
          { type: 'pendant', kind: 'linear', color: '#8a6a49' },
          { type: 'sideboard', kind: 'reeded', color: '#c49e78', handle: '#b8956b' },
          { type: 'rug', kind: 'border', base: '#e6dccf', accent: '#a8968a' },
          { type: 'tableDecor', kind: 'vase', color: '#8a7b6b' }
        ]},
        { name: 'Paper Cloud Lights', items: [
          { type: 'pendant', kind: 'cluster', color: '#f5efe6' },
          { type: 'shelf', kind: 'floating', color: '#c49e78', wall: 'left' },
          { type: 'plant', kind: 'fiddle', pot: '#d9c3a5' },
          { type: 'tableDecor', kind: 'bowl', color: '#efe8dd' }
        ]}
      ],
      bed: [
        { name: 'Curved Boucle Bed', headboard: 'arched', hbColor: '#ece6dc', boucle: true, frame: 'platform', frameColor: '#ece6dc', duvet: '#efe8dd', sheet: '#ddd3c6', pillows: ['#c7b29a', '#f5efe6', '#8a7b6b'], throw: '#b88a5f' },
        { name: 'Channel Velvet Caramel', headboard: 'channel', hbColor: '#b88a5f', frame: 'platform', frameColor: '#b88a5f', duvet: '#f1ebe1', sheet: '#d9cbb8', pillows: ['#efe8dd', '#8a6a49'], throw: '#8a7b6b' },
        { name: 'Oak Wraparound', headboard: 'panel', hbColor: '#c49e78', frame: 'platform', frameColor: '#c49e78', duvet: '#e3d9cb', sheet: '#f2ece3', pillows: ['#f5efe6', '#a3a58c'], throw: '#a3a58c' },
        { name: 'Sage Wingback', headboard: 'wingback', hbColor: '#a3a58c', frame: 'legs', frameColor: '#a3a58c', legColor: '#b8956b', duvet: '#f4efe7', sheet: '#e1d6c8', pillows: ['#efe8dd', '#c7b29a'], throw: '#c7b29a' }
      ],
      bedroomOther: [
        { name: 'Travertine Bedside', items: [
          { type: 'nightstand', kind: 'round', color: '#dccbb4', lamp: { kind: 'mushroom', shade: '#f5efe6', base: '#f5efe6' } },
          { type: 'rug', kind: 'solid', base: '#d6c8b5', accent: '#c4b49f' },
          { type: 'art', kind: 'abstract', colors: ['#c7b29a', '#8a7b6b', '#efe8dd'], frame: '#b8956b' },
          { type: 'bench', kind: 'upholstered', color: '#ece6dc', leg: '#b8956b' },
          { type: 'plant', kind: 'olive', pot: '#c7b29a' }
        ]},
        { name: 'Bronze & Velvet', items: [
          { type: 'nightstand', kind: 'drawer', color: '#8a6a49', lamp: { kind: 'globe', shade: '#f5efe6', base: '#b8956b' } },
          { type: 'dresser', kind: 'reeded', color: '#c49e78', handle: '#b8956b' },
          { type: 'art', kind: 'mirror-round', frame: '#b8956b' },
          { type: 'armchair', kind: 'accent', fabric: '#b88a5f', frame: '#7d5d3f' }
        ]},
        { name: 'Soft Oatmeal', items: [
          { type: 'nightstand', kind: 'cube', color: '#e1d6c8', lamp: { kind: 'dome', shade: '#efe8dd', base: '#c7b29a' } },
          { type: 'rug', kind: 'diamond', base: '#e6dccf', accent: '#c4ae92' },
          { type: 'art', kind: 'gallery', colors: ['#c7b29a', '#efe8dd', '#8a7b6b'], frame: '#b8956b' },
          { type: 'plant', kind: 'branch', pot: '#efe8dd' }
        ]},
        { name: 'Sage Retreat', items: [
          { type: 'nightstand', kind: 'round', color: '#a3a58c', lamp: { kind: 'mushroom', shade: '#c8a16b', base: '#c8a16b' } },
          { type: 'rug', kind: 'round', base: '#e3d9cb', accent: '#cdbfae' },
          { type: 'dresser', kind: 'slab', color: '#e1d6c8', handle: '#c8a16b' },
          { type: 'art', kind: 'line', colors: ['#6f6458'], frame: '#efe8dd' }
        ]}
      ],
      fixtures: [
        { name: 'Stone Oval & Rimless WC', tub: 'oval', tubColor: '#e7dccd', toilet: 'wallhung', toiletColor: '#f5f1ea', metal: '#b8956b' },
        { name: 'Pebble Tub in Mocha', tub: 'slipper', tubColor: '#a8968a', inner: '#f3eee7', toilet: 'onepiece', toiletColor: '#f5f1ea', metal: '#b8956b' },
        { name: 'Travertine Box Tub', tub: 'rect', tubColor: '#d9c7ae', toilet: 'wallhung', toiletColor: '#efe9e0', metal: '#8a6a49' },
        { name: 'White Oval & Brass', tub: 'oval', tubColor: '#fbf9f5', toilet: 'onepiece', toiletColor: '#fbf9f5', metal: '#c8a16b' }
      ],
      bathOther: [
        { name: 'Fluted Oak Vanity', items: [
          { type: 'vanity', kind: 'reeded', color: '#c49e78', top: '#dccbb4', sink: 'vessel', metal: '#b8956b' },
          { type: 'mirror', kind: 'arch', frame: '#b8956b' },
          { type: 'towel', rack: 'bar', color: '#efe8dd', metal: '#b8956b' },
          { type: 'plant', kind: 'olive', pot: '#c7b29a' }
        ]},
        { name: 'Travertine Plinth', items: [
          { type: 'vanity', kind: 'plinth', color: '#d9c7ae', top: '#d9c7ae', sink: 'vessel', metal: '#8a6a49' },
          { type: 'mirror', kind: 'round', frame: '#8a6a49' },
          { type: 'bathRug', kind: 'solid', color: '#c7b29a' },
          { type: 'plant', kind: 'branch', pot: '#efe8dd' }
        ]},
        { name: 'Mocha Floating', items: [
          { type: 'vanity', kind: 'floating', color: '#7f6a5b', top: '#efe9e0', sink: 'undermount', metal: '#c8a16b' },
          { type: 'mirror', kind: 'pill', frame: '#c8a16b' },
          { type: 'towel', rack: 'ladder', color: '#e3d9cb', metal: '#8a6a49' }
        ]},
        { name: 'Sage Spa', items: [
          { type: 'vanity', kind: 'floating', color: '#a3a58c', top: '#efe9e0', sink: 'vessel', metal: '#b8956b' },
          { type: 'mirror', kind: 'arch', frame: '#c8a16b' },
          { type: 'bathRug', kind: 'round', color: '#e3d9cb' },
          { type: 'shelf', kind: 'floating', color: '#c49e78' }
        ]}
      ]
    },

    /* ============================ SCANDINAVIAN ============================ */
    {
      id: 'scandinavian', name: 'Scandinavian',
      tagline: 'Light, airy and hygge-warm.',
      description: 'Pale woods, soft whites and cosy wool textiles. Functional pieces that let natural light do the talking.',
      keywords: ['Light wood', 'Cosy textiles', 'Natural light'],
      swatch: ['#f6f4ef', '#d8c3a5', '#9fb0a3', '#5f6b73'],
      env: { window: 'sash', frame: '#ffffff', curtains: { kind: 'sheer', color: '#ffffff' }, ceiling: 'plain', ceilColor: '#ffffff', baseboard: '#ffffff', light: 'rgba(255,250,235,0.12)' },
      walls: [
        { name: 'Nordic White', type: 'paint', base: '#f4f2ed' },
        { name: 'Fog Grey Wainscot', type: 'wainscot', base: '#eceae4', accent: '#dcdcd5' },
        { name: 'Dusty Sage', type: 'paint', base: '#c9d1c5' },
        { name: 'Birch Leaf Print', type: 'pattern', motif: 'leaf', base: '#f3f1ea', accent: '#b9c4b4', size: 54 },
        { name: 'Pale Pine Boards', type: 'shiplap', base: '#e8d9c0', line: '#d2c0a2', vary: 0.04 }
      ],
      bathWalls: [
        { name: 'White Subway', type: 'tile', base: '#f6f6f3', grout: '#dedcd6', w: 60, h: 30, offset: true },
        { name: 'Sage Square Tile', type: 'tile', base: '#c8d3c6', grout: '#b3bfb1', w: 40, h: 40, upTo: 170, upper: '#f4f2ed' },
        { name: 'Fog Half Tile', type: 'tile', base: '#e8eae8', grout: '#d2d5d2', w: 50, h: 25, offset: true, upTo: 150, upper: '#dfe3e0' },
        { name: 'Whitewashed Pine', type: 'shiplap', base: '#efe7da', line: '#dacdb8', vary: 0.03 }
      ],
      floors: [
        { name: 'White Oak Planks', type: 'planks', base: '#dcc6a4', vary: 0.06, w: 34 },
        { name: 'Whitewashed Ash', type: 'planks', base: '#e7dccb', vary: 0.05, w: 30 },
        { name: 'Light Herringbone', type: 'herringbone', base: '#d8bf98', vary: 0.07 },
        { name: 'Pale Birch Wide', type: 'planks', base: '#e3cfae', vary: 0.05, w: 48 }
      ],
      bathFloors: [
        { name: 'White Hex Mosaic', type: 'hex', base: '#f2f2ef', grout: '#cfcdc7', size: 18 },
        { name: 'Grey Penny Square', type: 'tile', base: '#d8d9d6', grout: '#c1c2bf', size: 40 },
        { name: 'Light Oak Wet-Room', type: 'planks', base: '#dcc6a4', vary: 0.05, w: 30 },
        { name: 'Pebble Terrazzo', type: 'terrazzo', base: '#ecebe6', chips: ['#9fb0a3', '#c7b9a3', '#5f6b73'] }
      ],
      sofa: [
        { name: 'Oatmeal Wool Sofa', fabric: '#d9d2c5', frame: '#d4b48c', arms: 'square', back: 'cushions', legs: 'taper', seatCushions: 2, pillows: ['#9fb0a3', '#f4f2ed'], throw: '#c9b8a0' },
        { name: 'Fog Grey Two-Seater', fabric: '#b8bcbd', frame: '#e0c9a6', arms: 'slim', back: 'cushions', legs: 'taper', seatCushions: 2, pillows: ['#f4f2ed', '#d8c3a5'], throw: '#f4f2ed' },
        { name: 'Sage Linen Sofa', fabric: '#a9b8a8', frame: '#d4b48c', arms: 'round', back: 'cushions', legs: 'taper', seatCushions: 3, pillows: ['#efe9dd', '#d9c7a7'] },
        { name: 'Birch Frame Daybed', fabric: '#ece8df', frame: '#dcc39b', arms: 'wood', back: 'cushions', legs: 'wood-frame', seatCushions: 2, pillows: ['#5f6b73', '#d8c3a5'], throw: '#5f6b73' }
      ],
      livingOther: [
        { name: 'Hygge Corner', items: [
          { type: 'rug', kind: 'stripe', base: '#efebe3', accent: '#c9c2b5' },
          { type: 'coffeeTable', kind: 'round', top: '#dcc39b', leg: '#dcc39b' },
          { type: 'armchair', kind: 'lounge', fabric: '#ece8df', frame: '#d4b48c', sheepskin: true },
          { type: 'floorLamp', kind: 'tripod', shade: '#ffffff', metal: '#d4b48c' },
          { type: 'plant', kind: 'fiddle', pot: '#f4f2ed' },
          { type: 'art', kind: 'botanical', colors: ['#9fb0a3', '#f4f2ed', '#5f6b73'], frame: '#d4b48c' }
        ]},
        { name: 'Birch & Wool', items: [
          { type: 'rug', kind: 'diamond', base: '#f1ede5', accent: '#5f6b73' },
          { type: 'coffeeTable', kind: 'block', top: '#e3cfae', leg: '#e3cfae' },
          { type: 'shelf', kind: 'ladder', color: '#dcc39b' },
          { type: 'floorLamp', kind: 'pole', shade: '#f4f2ed', metal: '#ffffff' },
          { type: 'pouf', color: '#c9b8a0' },
          { type: 'art', kind: 'gallery', colors: ['#5f6b73', '#d8c3a5', '#9fb0a3'], frame: '#ffffff' }
        ]},
        { name: 'Nordic Reading Nook', items: [
          { type: 'rug', kind: 'solid', base: '#d6d2c8', accent: '#c4bfb3' },
          { type: 'coffeeTable', kind: 'tapered', top: '#e3cfae', leg: '#d4b48c' },
          { type: 'shelf', kind: 'bookcase', color: '#f4f2ed', accent: '#dcc39b' },
          { type: 'sideTable', kind: 'stool', color: '#dcc39b' },
          { type: 'plant', kind: 'monstera', pot: '#ffffff' },
          { type: 'art', kind: 'landscape', colors: ['#9fb0a3', '#d9e2e4', '#5f6b73'], frame: '#d4b48c' }
        ]},
        { name: 'Sage Morning', items: [
          { type: 'rug', kind: 'checker', base: '#efebe3', accent: '#c9d1c5' },
          { type: 'coffeeTable', kind: 'nesting', top: '#f4f2ed', leg: '#d4b48c' },
          { type: 'armchair', kind: 'accent', fabric: '#a9b8a8', frame: '#d4b48c' },
          { type: 'floorLamp', kind: 'globe', shade: '#ffffff', metal: '#d4b48c' },
          { type: 'plant', kind: 'olive', pot: '#c9b8a0' },
          { type: 'art', kind: 'abstract', colors: ['#9fb0a3', '#e3cfae', '#5f6b73'], frame: '#ffffff' }
        ]}
      ],
      cabinet: [
        { name: 'White Shaker & Oak Top', door: 'shaker', color: '#f4f2ed', handle: 'cup', handleColor: '#d4b48c', counter: '#dcc39b', counterType: 'wood', backsplash: { type: 'subway', color: '#ffffff', grout: '#dedcd6' }, upper: 'open', upperColor: '#dcc39b', hood: 'steel', appliance: 'white' },
        { name: 'Birch Slab Kitchen', door: 'flat-wood', color: '#e3cfae', handle: 'none', counter: '#f2f2ef', counterType: 'stone', backsplash: { type: 'grid', color: '#f6f6f3', grout: '#dcdad4' }, upper: 'cabinet', upperColor: '#f4f2ed', hood: 'steel', appliance: 'steel' },
        { name: 'Sage Shaker', door: 'shaker', color: '#a9b8a8', handle: 'knob', handleColor: '#d4b48c', counter: '#ecebe6', counterType: 'stone', backsplash: { type: 'subway', color: '#f6f6f3', grout: '#d6d4ce' }, upper: 'open', upperColor: '#dcc39b', hood: 'plaster', hoodColor: '#f4f2ed', appliance: 'white' },
        { name: 'Fog Grey & Ash', door: 'slab', color: '#c7cbcc', handle: 'bar', handleColor: '#dcc39b', counter: '#e3cfae', counterType: 'wood', backsplash: { type: 'hex', color: '#f2f2ef', grout: '#d6d4ce' }, upper: 'cabinet', upperColor: '#f4f2ed', hood: 'steel', appliance: 'white' }
      ],
      dining: [
        { name: 'Oak Table & Wishbone Chairs', table: 'rect', top: '#dcc39b', leg: '#dcc39b', chairs: 'wishbone', chairColor: '#d4b48c', seatColor: '#e8dcc4' },
        { name: 'White Round & Spindle', table: 'round', top: '#f4f2ed', leg: '#dcc39b', chairs: 'spindle', chairColor: '#f4f2ed', seatColor: '#f4f2ed' },
        { name: 'Ash Trestle & Bench', table: 'trestle', top: '#e3cfae', leg: '#e3cfae', chairs: 'bench', chairColor: '#e3cfae', seatColor: '#e3cfae', cushion: '#9fb0a3' },
        { name: 'Birch & Grey Shell', table: 'rect', top: '#e3cfae', leg: '#e3cfae', chairs: 'shell', chairColor: '#b8bcbd', seatColor: '#b8bcbd', legColor: '#dcc39b' }
      ],
      kitchenOther: [
        { name: 'Paper Pendant & Herbs', items: [
          { type: 'pendant', kind: 'dome', color: '#ffffff' },
          { type: 'rug', kind: 'stripe', base: '#efebe3', accent: '#9fb0a3' },
          { type: 'plant', kind: 'monstera', pot: '#ffffff' },
          { type: 'tableDecor', kind: 'vase', color: '#f4f2ed' }
        ]},
        { name: 'Oak Cone Lights', items: [
          { type: 'pendant', kind: 'cone', color: '#dcc39b' },
          { type: 'shelf', kind: 'floating', color: '#dcc39b', wall: 'left' },
          { type: 'plant', kind: 'fiddle', pot: '#f4f2ed' },
          { type: 'tableDecor', kind: 'bowl', color: '#dcc39b' }
        ]},
        { name: 'Sage Globe Trio', items: [
          { type: 'pendant', kind: 'cluster', color: '#ffffff' },
          { type: 'sideboard', kind: 'tapered', color: '#f4f2ed', handle: '#dcc39b' },
          { type: 'rug', kind: 'solid', base: '#d6d2c8', accent: '#c4bfb3' },
          { type: 'tableDecor', kind: 'vase', color: '#9fb0a3' }
        ]},
        { name: 'Nordic Gallery', items: [
          { type: 'pendant', kind: 'globe', color: '#dcc39b', glass: '#ffffff' },
          { type: 'art', kind: 'botanical', colors: ['#9fb0a3', '#f4f2ed', '#5f6b73'], frame: '#d4b48c', wall: 'left' },
          { type: 'clock', kind: 'minimal', color: '#5f6b73' },
          { type: 'plant', kind: 'olive', pot: '#c9b8a0' }
        ]}
      ],
      bed: [
        { name: 'Oak Platform & Linen', headboard: 'slats', hbColor: '#dcc39b', frame: 'legs', frameColor: '#dcc39b', legColor: '#dcc39b', duvet: '#f4f2ed', sheet: '#d9d2c5', pillows: ['#ffffff', '#9fb0a3'], throw: '#c9b8a0' },
        { name: 'Grey Upholstered', headboard: 'panel', hbColor: '#b8bcbd', frame: 'legs', frameColor: '#b8bcbd', legColor: '#dcc39b', duvet: '#ffffff', sheet: '#e8e5de', pillows: ['#f4f2ed', '#5f6b73'], throw: '#5f6b73', pattern: 'grid' },
        { name: 'White Spindle Bed', headboard: 'spindle', hbColor: '#f4f2ed', frame: 'legs', frameColor: '#f4f2ed', legColor: '#f4f2ed', duvet: '#e9efe7', sheet: '#ffffff', pillows: ['#ffffff', '#a9b8a8'], throw: '#d8c3a5' },
        { name: 'Birch Low Bed', headboard: 'panel', hbColor: '#e3cfae', frame: 'platform', frameColor: '#e3cfae', duvet: '#ece8df', sheet: '#d6d2c8', pillows: ['#ffffff', '#c9b8a0'], throw: '#9fb0a3', pattern: 'stripe' }
      ],
      bedroomOther: [
        { name: 'Oak Bedside & Wool Rug', items: [
          { type: 'nightstand', kind: 'tapered', color: '#dcc39b', lamp: { kind: 'dome', shade: '#ffffff', base: '#dcc39b' } },
          { type: 'rug', kind: 'stripe', base: '#efebe3', accent: '#c9c2b5' },
          { type: 'art', kind: 'botanical', colors: ['#9fb0a3', '#f4f2ed', '#5f6b73'], frame: '#d4b48c' },
          { type: 'bench', kind: 'wood', color: '#dcc39b', cushion: '#c9b8a0' },
          { type: 'plant', kind: 'fiddle', pot: '#f4f2ed' }
        ]},
        { name: 'White & Sheepskin', items: [
          { type: 'nightstand', kind: 'stool', color: '#f4f2ed', lamp: { kind: 'globe', shade: '#ffffff', base: '#dcc39b' } },
          { type: 'rug', kind: 'shag', base: '#f2efe8', accent: '#e4e0d6' },
          { type: 'dresser', kind: 'tapered', color: '#f4f2ed', handle: '#dcc39b' },
          { type: 'art', kind: 'landscape', colors: ['#9fb0a3', '#d9e2e4', '#5f6b73'], frame: '#ffffff' }
        ]},
        { name: 'Birch Simple', items: [
          { type: 'nightstand', kind: 'drawer', color: '#e3cfae', lamp: { kind: 'cone', shade: '#5f6b73', base: '#e3cfae' } },
          { type: 'rug', kind: 'diamond', base: '#f1ede5', accent: '#5f6b73' },
          { type: 'shelf', kind: 'ladder', color: '#dcc39b' },
          { type: 'art', kind: 'gallery', colors: ['#5f6b73', '#d8c3a5', '#9fb0a3'], frame: '#dcc39b' }
        ]},
        { name: 'Sage Calm', items: [
          { type: 'nightstand', kind: 'round', color: '#f4f2ed', lamp: { kind: 'mushroom', shade: '#a9b8a8', base: '#a9b8a8' } },
          { type: 'rug', kind: 'solid', base: '#d6d9cf', accent: '#c4c8bd' },
          { type: 'armchair', kind: 'lounge', fabric: '#a9b8a8', frame: '#d4b48c' },
          { type: 'plant', kind: 'monstera', pot: '#ffffff' },
          { type: 'art', kind: 'abstract', colors: ['#9fb0a3', '#e3cfae', '#5f6b73'], frame: '#ffffff' }
        ]}
      ],
      fixtures: [
        { name: 'White Oval & Close-Coupled', tub: 'oval', tubColor: '#ffffff', toilet: 'onepiece', toiletColor: '#ffffff', metal: '#c0c0c0' },
        { name: 'Oak-Clad Alcove Tub', tub: 'alcove', tubColor: '#dcc39b', inner: '#ffffff', toilet: 'onepiece', toiletColor: '#ffffff', metal: '#1d1d1f' },
        { name: 'Soft Grey Freestanding', tub: 'slipper', tubColor: '#c7cbcc', inner: '#ffffff', toilet: 'wallhung', toiletColor: '#ffffff', metal: '#c0c0c0' },
        { name: 'White Box & Glass', tub: 'alcove', tubColor: '#ffffff', glass: true, toilet: 'woodseat', toiletColor: '#ffffff', seatColor: '#dcc39b', metal: '#c0c0c0' }
      ],
      bathOther: [
        { name: 'Oak Washstand', items: [
          { type: 'vanity', kind: 'console', color: '#dcc39b', top: '#dcc39b', sink: 'vessel', metal: '#c0c0c0' },
          { type: 'mirror', kind: 'round', frame: '#dcc39b' },
          { type: 'towel', rack: 'ladder', color: '#f4f2ed', metal: '#dcc39b' },
          { type: 'plant', kind: 'monstera', pot: '#ffffff' }
        ]},
        { name: 'White Shaker Vanity', items: [
          { type: 'vanity', kind: 'cabinet', color: '#f4f2ed', top: '#e6e4de', sink: 'undermount', metal: '#c0c0c0' },
          { type: 'mirror', kind: 'rect', frame: '#ffffff' },
          { type: 'bathRug', kind: 'stripe', color: '#f4f2ed', accent: '#9fb0a3' },
          { type: 'shelf', kind: 'floating', color: '#dcc39b' }
        ]},
        { name: 'Sage Floating', items: [
          { type: 'vanity', kind: 'floating', color: '#a9b8a8', top: '#ffffff', sink: 'vessel', metal: '#c0c0c0' },
          { type: 'mirror', kind: 'pill', frame: '#dcc39b' },
          { type: 'towel', rack: 'bar', color: '#ffffff', metal: '#c0c0c0' },
          { type: 'plant', kind: 'fiddle', pot: '#f4f2ed' }
        ]},
        { name: 'Birch Simple', items: [
          { type: 'vanity', kind: 'floating', color: '#e3cfae', top: '#f4f2ed', sink: 'undermount', metal: '#1d1d1f' },
          { type: 'mirror', kind: 'round', frame: '#1d1d1f' },
          { type: 'bathRug', kind: 'solid', color: '#c9b8a0' },
          { type: 'towel', rack: 'ladder', color: '#9fb0a3', metal: '#e3cfae' }
        ]}
      ]
    },

    /* ============================= INDUSTRIAL ============================= */
    {
      id: 'industrial', name: 'Industrial',
      tagline: 'Raw, honest, loft-born.',
      description: 'Exposed brick, concrete and blackened steel softened with worn leather and reclaimed timber.',
      keywords: ['Exposed brick', 'Dark metal', 'Raw wood'],
      swatch: ['#8b4a36', '#6e6a63', '#2a2826', '#8a5a36'],
      env: { window: 'grid', frame: '#1f1e1c', curtains: null, ceiling: 'pipes', ceilColor: '#5a5754', beamColor: '#2a2826', baseboard: '#2a2826', light: 'rgba(255,214,160,0.10)' },
      walls: [
        { name: 'Exposed Red Brick', type: 'brick', base: '#b7a99a', accent: '#8b4a36', vary: 0.12 },
        { name: 'Board-Formed Concrete', type: 'concrete', base: '#9b9893', accent: '#878480', forms: true },
        { name: 'Whitewashed Brick', type: 'brick', base: '#d8d3cb', accent: '#e8e3db', vary: 0.06 },
        { name: 'Charcoal Steel Panel', type: 'molding', base: '#3a3936', line: '#2a2826', grid: true },
        { name: 'Dark Brick', type: 'brick', base: '#4a4440', accent: '#5b3a30', vary: 0.12 }
      ],
      bathWalls: [
        { name: 'Black Subway Tile', type: 'tile', base: '#2b2a28', grout: '#6a6763', w: 60, h: 30, offset: true },
        { name: 'Raw Concrete', type: 'concrete', base: '#9b9893', accent: '#878480', forms: true },
        { name: 'Brick & Tile', type: 'brick', base: '#b7a99a', accent: '#8b4a36', vary: 0.12 },
        { name: 'White Subway, Dark Grout', type: 'tile', base: '#efede8', grout: '#4a4744', w: 60, h: 30, offset: true }
      ],
      floors: [
        { name: 'Sealed Concrete', type: 'concrete', base: '#8f8c87', accent: '#7e7b76' },
        { name: 'Reclaimed Pine', type: 'planks', base: '#8a6440', vary: 0.14, w: 32 },
        { name: 'Dark Stained Oak', type: 'planks', base: '#5a4330', vary: 0.1, w: 36 },
        { name: 'Factory Brick Pavers', type: 'brick-floor', base: '#8b4a36', accent: '#6d6158', vary: 0.12 }
      ],
      bathFloors: [
        { name: 'Concrete Tile', type: 'tile', base: '#8f8c87', grout: '#77746f', size: 100 },
        { name: 'Black & White Hex', type: 'hex', base: '#efede8', grout: '#3a3936', size: 20, alt: '#2b2a28' },
        { name: 'Charcoal Slate', type: 'stone', base: '#4a4846', accent: '#3a3836', vary: 0.08 },
        { name: 'Polished Concrete', type: 'concrete', base: '#a19e99', accent: '#8f8c87' }
      ],
      sofa: [
        { name: 'Cognac Leather Chesterfield', fabric: '#8a4f2a', leather: true, frame: '#2a2826', arms: 'rolled', back: 'tufted', legs: 'bun', seatCushions: 2, pillows: ['#6e6a63', '#c9b79c'] },
        { name: 'Charcoal Canvas & Steel', fabric: '#4c4a46', frame: '#1f1e1c', arms: 'square', back: 'cushions', legs: 'metal', seatCushions: 3, pillows: ['#8a4f2a', '#c9b79c'] },
        { name: 'Worn Leather Club Sofa', fabric: '#5b3a24', leather: true, frame: '#1f1e1c', arms: 'square', back: 'channel', legs: 'sled', seatCushions: 2, pillows: ['#9b9893'] },
        { name: 'Army Green Canvas', fabric: '#5e5f45', frame: '#2a2826', arms: 'square', back: 'cushions', legs: 'block', seatCushions: 2, pillows: ['#c9b79c', '#8a4f2a'], throw: '#6e6a63' }
      ],
      livingOther: [
        { name: 'Factory Cart & Cage Light', items: [
          { type: 'rug', kind: 'persian', base: '#6e3b2c', accent: '#2f3d4a', accent2: '#c9b79c', faded: true },
          { type: 'coffeeTable', kind: 'cart', top: '#7a5534', leg: '#1f1e1c' },
          { type: 'floorLamp', kind: 'cage', shade: '#1f1e1c', metal: '#1f1e1c' },
          { type: 'shelf', kind: 'pipe', color: '#7a5534', accent: '#1f1e1c' },
          { type: 'plant', kind: 'snake', pot: '#6e6a63' },
          { type: 'art', kind: 'abstract', colors: ['#2a2826', '#8b4a36', '#c9b79c'], frame: '#1f1e1c' }
        ]},
        { name: 'Steel & Reclaimed Wood', items: [
          { type: 'rug', kind: 'jute', base: '#a68b62', accent: '#8f774f' },
          { type: 'coffeeTable', kind: 'trunk', top: '#6b4a2e', leg: '#1f1e1c' },
          { type: 'armchair', kind: 'club', fabric: '#8a4f2a', frame: '#1f1e1c' },
          { type: 'floorLamp', kind: 'tripod', shade: '#1f1e1c', metal: '#1f1e1c' },
          { type: 'art', kind: 'gallery', colors: ['#2a2826', '#c9b79c', '#6e6a63'], frame: '#1f1e1c' }
        ]},
        { name: 'Loft Library', items: [
          { type: 'rug', kind: 'border', base: '#4c4a46', accent: '#8a4f2a' },
          { type: 'coffeeTable', kind: 'block', top: '#5a4330', leg: '#1f1e1c' },
          { type: 'shelf', kind: 'bookcase', color: '#1f1e1c', accent: '#7a5534' },
          { type: 'sideTable', kind: 'drum', color: '#3a3936' },
          { type: 'floorLamp', kind: 'arc', shade: '#1f1e1c', metal: '#1f1e1c' },
          { type: 'plant', kind: 'fiddle', pot: '#2a2826' }
        ]},
        { name: 'Workshop Vintage', items: [
          { type: 'rug', kind: 'kilim', base: '#7a4a35', accent: '#c9b79c', accent2: '#2f3d4a' },
          { type: 'coffeeTable', kind: 'cart', top: '#5a4330', leg: '#2a2826' },
          { type: 'armchair', kind: 'butterfly', fabric: '#5b3a24', frame: '#1f1e1c' },
          { type: 'floorLamp', kind: 'pole', shade: '#2a2826', metal: '#2a2826' },
          { type: 'art', kind: 'geometric', colors: ['#c9b79c', '#2a2826', '#8b4a36'], frame: '#1f1e1c' }
        ]}
      ],
      cabinet: [
        { name: 'Black Steel & Butcher Block', door: 'slab', color: '#2a2826', handle: 'long', handleColor: '#8a8580', counter: '#8a6440', counterType: 'wood', backsplash: { type: 'subway', color: '#efede8', grout: '#4a4744' }, upper: 'open', upperColor: '#7a5534', hood: 'steel', appliance: 'steel', pipeShelf: true },
        { name: 'Reclaimed Wood Slab', door: 'flat-wood', color: '#7a5534', handle: 'bar', handleColor: '#1f1e1c', counter: '#8f8c87', counterType: 'concrete', backsplash: { type: 'brick', color: '#8b4a36', grout: '#b7a99a' }, upper: 'open', upperColor: '#5a4330', hood: 'black', appliance: 'black', pipeShelf: true },
        { name: 'Gunmetal Shaker', door: 'shaker', color: '#4c4f52', handle: 'cup', handleColor: '#1f1e1c', counter: '#9b9893', counterType: 'concrete', backsplash: { type: 'subway', color: '#2b2a28', grout: '#6a6763' }, upper: 'glass', upperColor: '#1f1e1c', hood: 'steel', appliance: 'steel' },
        { name: 'Army Green Metal', door: 'slab', color: '#545a43', handle: 'long', handleColor: '#c0c0c0', counter: '#3a3936', counterType: 'stone', backsplash: { type: 'grid', color: '#9b9893', grout: '#6e6a63' }, upper: 'open', upperColor: '#7a5534', hood: 'copper', appliance: 'steel', pipeShelf: true }
      ],
      dining: [
        { name: 'Live-Edge & Tolix Chairs', table: 'hairpin', top: '#7a5534', leg: '#1f1e1c', chairs: 'tolix', chairColor: '#2a2826', seatColor: '#2a2826' },
        { name: 'Trestle Steel & Leather', table: 'trestle', top: '#5a4330', leg: '#1f1e1c', chairs: 'parsons', chairColor: '#1f1e1c', seatColor: '#8a4f2a' },
        { name: 'Concrete Top & Red Tolix', table: 'rect', top: '#9b9893', leg: '#1f1e1c', chairs: 'tolix', chairColor: '#8b2e22', seatColor: '#8b2e22' },
        { name: 'Factory Bench Set', table: 'hairpin', top: '#8a6440', leg: '#2a2826', chairs: 'bench', chairColor: '#8a6440', seatColor: '#8a6440', benchLeg: '#1f1e1c' }
      ],
      kitchenOther: [
        { name: 'Cage Pendant Trio', items: [
          { type: 'pendant', kind: 'cage', color: '#1f1e1c' },
          { type: 'rug', kind: 'persian', base: '#6e3b2c', accent: '#2f3d4a', accent2: '#c9b79c', faded: true },
          { type: 'plant', kind: 'snake', pot: '#6e6a63' },
          { type: 'tableDecor', kind: 'bottles', color: '#4a5a3a' }
        ]},
        { name: 'Edison Bulb Linear', items: [
          { type: 'pendant', kind: 'edison', color: '#1f1e1c' },
          { type: 'sideboard', kind: 'industrial', color: '#2a2826', handle: '#8a8580' },
          { type: 'clock', kind: 'factory', color: '#1f1e1c' },
          { type: 'tableDecor', kind: 'bowl', color: '#3a3936' }
        ]},
        { name: 'Warehouse Domes', items: [
          { type: 'pendant', kind: 'dome', color: '#2a2826' },
          { type: 'shelf', kind: 'pipe', color: '#7a5534', accent: '#1f1e1c', wall: 'left' },
          { type: 'plant', kind: 'fiddle', pot: '#2a2826' },
          { type: 'tableDecor', kind: 'bottles', color: '#6e3b2c' }
        ]},
        { name: 'Copper Workshop', items: [
          { type: 'pendant', kind: 'dome', color: '#b87333' },
          { type: 'rug', kind: 'jute', base: '#a68b62', accent: '#8f774f' },
          { type: 'art', kind: 'geometric', colors: ['#c9b79c', '#2a2826', '#8b4a36'], frame: '#1f1e1c', wall: 'left' },
          { type: 'tableDecor', kind: 'vase', color: '#b87333' }
        ]}
      ],
      bed: [
        { name: 'Black Iron Frame', headboard: 'metal', hbColor: '#1f1e1c', frame: 'metal', frameColor: '#1f1e1c', duvet: '#6e6a63', sheet: '#c9c4bb', pillows: ['#e5e0d6', '#2a2826'], throw: '#8a4f2a' },
        { name: 'Reclaimed Timber Bed', headboard: 'panel', hbColor: '#6b4a2e', planks: true, frame: 'wood', frameColor: '#6b4a2e', duvet: '#d9d4ca', sheet: '#9b9893', pillows: ['#f2efe8', '#4c4a46'], throw: '#2f3d4a' },
        { name: 'Cognac Leather Bed', headboard: 'tufted', hbColor: '#8a4f2a', leather: true, frame: 'platform', frameColor: '#8a4f2a', duvet: '#e8e3d9', sheet: '#4c4a46', pillows: ['#f2efe8', '#6e6a63'], throw: '#4c4a46' },
        { name: 'Pipe Frame Bed', headboard: 'pipe', hbColor: '#2a2826', frame: 'metal', frameColor: '#2a2826', duvet: '#3c4a56', sheet: '#d9d4ca', pillows: ['#e5e0d6', '#8a4f2a'], throw: '#9b9893', pattern: 'grid' }
      ],
      bedroomOther: [
        { name: 'Steel Lockers & Edison', items: [
          { type: 'nightstand', kind: 'industrial', color: '#3a3936', lamp: { kind: 'edison', shade: '#1f1e1c', base: '#1f1e1c' } },
          { type: 'rug', kind: 'persian', base: '#6e3b2c', accent: '#2f3d4a', accent2: '#c9b79c', faded: true },
          { type: 'dresser', kind: 'industrial', color: '#4c4f52', handle: '#c0c0c0' },
          { type: 'art', kind: 'abstract', colors: ['#2a2826', '#8b4a36', '#c9b79c'], frame: '#1f1e1c' }
        ]},
        { name: 'Reclaimed Crates', items: [
          { type: 'nightstand', kind: 'crate', color: '#7a5534', lamp: { kind: 'cone', shade: '#1f1e1c', base: '#1f1e1c' } },
          { type: 'rug', kind: 'jute', base: '#a68b62', accent: '#8f774f' },
          { type: 'shelf', kind: 'pipe', color: '#7a5534', accent: '#1f1e1c' },
          { type: 'plant', kind: 'snake', pot: '#6e6a63' }
        ]},
        { name: 'Leather & Iron', items: [
          { type: 'nightstand', kind: 'industrial', color: '#1f1e1c', lamp: { kind: 'globe', shade: '#e8d9b8', base: '#1f1e1c' } },
          { type: 'armchair', kind: 'club', fabric: '#8a4f2a', frame: '#1f1e1c' },
          { type: 'rug', kind: 'border', base: '#4c4a46', accent: '#8a4f2a' },
          { type: 'art', kind: 'gallery', colors: ['#2a2826', '#c9b79c', '#6e6a63'], frame: '#1f1e1c' }
        ]},
        { name: 'Warehouse Loft', items: [
          { type: 'nightstand', kind: 'crate', color: '#5a4330', lamp: { kind: 'edison', shade: '#1f1e1c', base: '#1f1e1c' } },
          { type: 'bench', kind: 'wood', color: '#5a4330', leg: '#1f1e1c' },
          { type: 'dresser', kind: 'rustic', color: '#6b4a2e', handle: '#1f1e1c' },
          { type: 'plant', kind: 'fiddle', pot: '#2a2826' }
        ]}
      ],
      fixtures: [
        { name: 'Black Clawfoot & Two-Piece', tub: 'clawfoot', tubColor: '#2a2826', inner: '#f2f2f0', feet: '#1f1e1c', toilet: 'twopiece', toiletColor: '#f4f4f2', metal: '#1f1e1c' },
        { name: 'Concrete Trough Tub', tub: 'rect', tubColor: '#8f8c87', toilet: 'onepiece', toiletColor: '#f4f4f2', metal: '#1f1e1c' },
        { name: 'Galvanized Steel Tub', tub: 'oval', tubColor: '#9aa0a2', inner: '#d6d9da', toilet: 'twopiece', toiletColor: '#f4f4f2', metal: '#2a2826' },
        { name: 'Alcove & Black Steel Screen', tub: 'alcove', tubColor: '#f2f2f0', glass: true, glassFrame: '#1f1e1c', toilet: 'wallhung', toiletColor: '#f4f4f2', metal: '#1f1e1c' }
      ],
      bathOther: [
        { name: 'Pipe-Leg Wood Vanity', items: [
          { type: 'vanity', kind: 'console', color: '#7a5534', top: '#7a5534', sink: 'vessel', metal: '#1f1e1c' },
          { type: 'mirror', kind: 'rect', frame: '#1f1e1c' },
          { type: 'towel', rack: 'ladder', color: '#6e6a63', metal: '#1f1e1c' },
          { type: 'plant', kind: 'snake', pot: '#6e6a63' }
        ]},
        { name: 'Concrete Sink Console', items: [
          { type: 'vanity', kind: 'plinth', color: '#8f8c87', top: '#8f8c87', sink: 'undermount', metal: '#1f1e1c' },
          { type: 'mirror', kind: 'round', frame: '#1f1e1c' },
          { type: 'shelf', kind: 'pipe', color: '#7a5534', accent: '#1f1e1c' },
          { type: 'bathRug', kind: 'stripe', color: '#4c4a46', accent: '#c9b79c' }
        ]},
        { name: 'Black Metal Cabinet', items: [
          { type: 'vanity', kind: 'cabinet', color: '#2a2826', top: '#efede8', sink: 'vessel', metal: '#8a8580' },
          { type: 'mirror', kind: 'rect', frame: '#8a8580' },
          { type: 'towel', rack: 'bar', color: '#c9b79c', metal: '#1f1e1c' }
        ]},
        { name: 'Reclaimed Loft Bath', items: [
          { type: 'vanity', kind: 'floating', color: '#5a4330', top: '#3a3936', sink: 'vessel', metal: '#b87333' },
          { type: 'mirror', kind: 'round', frame: '#b87333' },
          { type: 'plant', kind: 'fiddle', pot: '#2a2826' },
          { type: 'bathRug', kind: 'solid', color: '#6e6a63' }
        ]}
      ]
    },

    /* ========================== MIDCENTURY MODERN ========================= */
    {
      id: 'midcentury', name: 'Midcentury Modern',
      tagline: 'Retro optimism in warm walnut.',
      description: 'Tapered legs, organic curves and teak or walnut furniture paired with mustard, teal and burnt-orange accents.',
      keywords: ['Tapered legs', 'Warm walnut', 'Retro colour'],
      swatch: ['#6b4226', '#d9a441', '#2f6f6b', '#c4622d'],
      env: { window: 'casement', frame: '#6b4226', curtains: { kind: 'drape', color: '#d9a441' }, ceiling: 'plain', ceilColor: '#f5efe2', baseboard: '#6b4226', light: 'rgba(255,220,170,0.10)' },
      walls: [
        { name: 'Walnut Slat Wall', type: 'slats', base: '#6b4226', accent: '#55331d', w: 16 },
        { name: 'Atomic Starburst', type: 'pattern', motif: 'atomic', base: '#efe6d2', accent: '#c4622d', size: 70 },
        { name: 'Avocado Green', type: 'paint', base: '#a6a76a' },
        { name: 'Retro Geometric', type: 'pattern', motif: 'triangle', base: '#e9dcc0', accent: '#2f6f6b', size: 60 },
        { name: 'Mustard Two-Tone', type: 'two-tone', base: '#efe6d2', accent: '#d9a441' }
      ],
      bathWalls: [
        { name: 'Teal Square Tile', type: 'tile', base: '#2f6f6b', grout: '#e9dcc0', w: 36, h: 36, upTo: 160, upper: '#efe6d2' },
        { name: 'Mustard Gloss Tile', type: 'tile', base: '#d9a441', grout: '#efe6d2', w: 30, h: 30 },
        { name: 'Pink Retro Tile', type: 'tile', base: '#e3b5a4', grout: '#f3e7dc', w: 36, h: 36, upTo: 160, upper: '#f3e7dc' },
        { name: 'Walnut Panel', type: 'slats', base: '#6b4226', accent: '#55331d', w: 16 }
      ],
      floors: [
        { name: 'Teak Parquet', type: 'parquet', base: '#9a6232', vary: 0.07 },
        { name: 'Walnut Planks', type: 'planks', base: '#6f4a2c', vary: 0.08, w: 32 },
        { name: 'Terrazzo Speckle', type: 'terrazzo', base: '#efe6d2', chips: ['#c4622d', '#2f6f6b', '#d9a441', '#6b4226'] },
        { name: 'Cork Tile', type: 'tile', base: '#b88a57', grout: '#a67a4a', size: 70, speckle: true }
      ],
      bathFloors: [
        { name: 'Penny Mosaic Mustard', type: 'hex', base: '#d9a441', grout: '#efe6d2', size: 14 },
        { name: 'Checker Teal & Cream', type: 'tile', base: '#efe6d2', grout: '#d9cfba', size: 60, checker: '#2f6f6b' },
        { name: 'Retro Terrazzo', type: 'terrazzo', base: '#efe6d2', chips: ['#c4622d', '#2f6f6b', '#d9a441'] },
        { name: 'Cork Bath Tile', type: 'tile', base: '#b88a57', grout: '#a67a4a', size: 60, speckle: true }
      ],
      sofa: [
        { name: 'Mustard Tufted Sofa', fabric: '#d9a441', frame: '#6b4226', arms: 'slim', back: 'tufted', legs: 'taper', seatCushions: 2, pillows: ['#2f6f6b', '#efe6d2'] },
        { name: 'Teal Walnut-Frame Sofa', fabric: '#2f6f6b', frame: '#6b4226', arms: 'wood', back: 'tufted', legs: 'taper', seatCushions: 3, pillows: ['#d9a441', '#c4622d'] },
        { name: 'Burnt Orange Loveseat', fabric: '#c4622d', frame: '#6b4226', arms: 'round', back: 'cushions', legs: 'taper', seatCushions: 2, pillows: ['#efe6d2', '#2f6f6b'] },
        { name: 'Olive Bench-Seat Sofa', fabric: '#7b7c45', frame: '#55331d', arms: 'square', back: 'tufted', legs: 'taper', seatCushions: 1, pillows: ['#d9a441', '#efe6d2'] }
      ],
      livingOther: [
        { name: 'Arc Lamp & Kidney Table', items: [
          { type: 'rug', kind: 'geometric', base: '#efe6d2', accent: '#c4622d', accent2: '#2f6f6b' },
          { type: 'coffeeTable', kind: 'tapered', top: '#6b4226', leg: '#6b4226' },
          { type: 'floorLamp', kind: 'arc', shade: '#d9d4c5', metal: '#c0c0c0' },
          { type: 'armchair', kind: 'lounge', fabric: '#3a2a20', frame: '#6b4226', leather: true },
          { type: 'plant', kind: 'monstera', pot: '#efe6d2' },
          { type: 'art', kind: 'sunburst', frame: '#c8a04a' }
        ]},
        { name: 'Teak Credenza Set', items: [
          { type: 'rug', kind: 'diamond', base: '#2f6f6b', accent: '#efe6d2' },
          { type: 'coffeeTable', kind: 'round', top: '#9a6232', leg: '#9a6232' },
          { type: 'shelf', kind: 'credenza', color: '#9a6232', accent: '#d9a441' },
          { type: 'floorLamp', kind: 'tripod', shade: '#d9a441', metal: '#6b4226' },
          { type: 'art', kind: 'geometric', colors: ['#c4622d', '#2f6f6b', '#d9a441'], frame: '#6b4226' }
        ]},
        { name: 'Atomic Lounge', items: [
          { type: 'rug', kind: 'solid', base: '#c4622d', accent: '#a9521f' },
          { type: 'coffeeTable', kind: 'tapered', top: '#9a6232', leg: '#6b4226' },
          { type: 'armchair', kind: 'egg', fabric: '#2f6f6b', frame: '#c0c0c0' },
          { type: 'sideTable', kind: 'tapered', color: '#6b4226' },
          { type: 'plant', kind: 'snake', pot: '#d9a441' },
          { type: 'art', kind: 'abstract', colors: ['#c4622d', '#d9a441', '#2f6f6b'], frame: '#6b4226' }
        ]},
        { name: 'Walnut Gallery', items: [
          { type: 'rug', kind: 'border', base: '#e9dcc0', accent: '#6b4226' },
          { type: 'coffeeTable', kind: 'block', top: '#6b4226', leg: '#6b4226' },
          { type: 'shelf', kind: 'bookcase', color: '#6b4226', accent: '#d9a441' },
          { type: 'floorLamp', kind: 'globe', shade: '#f5efe2', metal: '#c8a04a' },
          { type: 'art', kind: 'gallery', colors: ['#d9a441', '#2f6f6b', '#c4622d'], frame: '#6b4226' }
        ]}
      ],
      cabinet: [
        { name: 'Walnut Slab & Teal Tile', door: 'flat-wood', color: '#6b4226', handle: 'bar', handleColor: '#c8a04a', counter: '#efe6d2', counterType: 'stone', backsplash: { type: 'grid', color: '#2f6f6b', grout: '#e9dcc0' }, upper: 'cabinet', hood: 'steel', appliance: 'white' },
        { name: 'Mustard & Teak', door: 'slab', color: '#d9a441', upperColor: '#9a6232', handle: 'cup', handleColor: '#6b4226', counter: '#f2ece0', counterType: 'stone', backsplash: { type: 'subway', color: '#f2ece0', grout: '#d9cfba' }, upper: 'cabinet', hood: 'wood', hoodColor: '#9a6232', appliance: 'white' },
        { name: 'Teal Retro Slab', door: 'slab', color: '#2f6f6b', upperColor: '#efe6d2', handle: 'bar', handleColor: '#c8a04a', counter: '#6b4226', counterType: 'wood', backsplash: { type: 'hex', color: '#efe6d2', grout: '#d9cfba' }, upper: 'cabinet', hood: 'steel', appliance: 'steel' },
        { name: 'Teak Open Shelving', door: 'flat-wood', color: '#9a6232', handle: 'none', counter: '#e3d4b8', counterType: 'stone', backsplash: { type: 'grid', color: '#c4622d', grout: '#efe6d2' }, upper: 'open', upperColor: '#6b4226', hood: 'white', hoodColor: '#f2ece0', appliance: 'white' }
      ],
      dining: [
        { name: 'Tulip Table & Shell Chairs', table: 'tulip', top: '#f4f0e6', leg: '#f4f0e6', chairs: 'shell', chairColor: '#d9a441', seatColor: '#d9a441', legColor: '#6b4226' },
        { name: 'Walnut Oval & Tapered Chairs', table: 'rect', top: '#6b4226', leg: '#6b4226', rounded: true, chairs: 'wishbone', chairColor: '#6b4226', seatColor: '#2f6f6b' },
        { name: 'Teak Round & Teal Shells', table: 'round', top: '#9a6232', leg: '#9a6232', chairs: 'shell', chairColor: '#2f6f6b', seatColor: '#2f6f6b', legColor: '#c0c0c0' },
        { name: 'Walnut & Orange Upholstered', table: 'rect', top: '#55331d', leg: '#55331d', chairs: 'parsons', chairColor: '#6b4226', seatColor: '#c4622d' }
      ],
      kitchenOther: [
        { name: 'Sputnik Chandelier', items: [
          { type: 'pendant', kind: 'sputnik', color: '#c8a04a' },
          { type: 'rug', kind: 'geometric', base: '#efe6d2', accent: '#c4622d', accent2: '#2f6f6b' },
          { type: 'clock', kind: 'sunburst', color: '#c8a04a' },
          { type: 'tableDecor', kind: 'vase', color: '#c4622d' }
        ]},
        { name: 'Teak Bubble Lamps', items: [
          { type: 'pendant', kind: 'globe', color: '#6b4226', glass: '#f5efe2' },
          { type: 'sideboard', kind: 'tapered', color: '#9a6232', handle: '#d9a441' },
          { type: 'plant', kind: 'monstera', pot: '#d9a441' },
          { type: 'tableDecor', kind: 'bowl', color: '#2f6f6b' }
        ]},
        { name: 'Orange Cone Pendants', items: [
          { type: 'pendant', kind: 'cone', color: '#c4622d' },
          { type: 'art', kind: 'geometric', colors: ['#c4622d', '#2f6f6b', '#d9a441'], frame: '#6b4226', wall: 'left' },
          { type: 'plant', kind: 'snake', pot: '#efe6d2' },
          { type: 'tableDecor', kind: 'vase', color: '#d9a441' }
        ]},
        { name: 'Teal Dome & Shelf', items: [
          { type: 'pendant', kind: 'dome', color: '#2f6f6b' },
          { type: 'shelf', kind: 'floating', color: '#6b4226', wall: 'left' },
          { type: 'rug', kind: 'solid', base: '#d9a441', accent: '#c48f30' },
          { type: 'tableDecor', kind: 'bowl', color: '#c4622d' }
        ]}
      ],
      bed: [
        { name: 'Walnut Platform & Cane', headboard: 'cane', hbColor: '#6b4226', frame: 'legs', frameColor: '#6b4226', legColor: '#6b4226', duvet: '#efe6d2', sheet: '#d9a441', pillows: ['#f4f0e6', '#2f6f6b'], throw: '#c4622d' },
        { name: 'Teak Slat Headboard', headboard: 'slats', hbColor: '#9a6232', frame: 'legs', frameColor: '#9a6232', legColor: '#9a6232', duvet: '#2f6f6b', sheet: '#efe6d2', pillows: ['#f4f0e6', '#d9a441'], throw: '#d9a441' },
        { name: 'Mustard Tufted Panel', headboard: 'tufted', hbColor: '#d9a441', frame: 'legs', frameColor: '#6b4226', legColor: '#6b4226', duvet: '#f4f0e6', sheet: '#c4622d', pillows: ['#efe6d2', '#2f6f6b'], throw: '#2f6f6b', pattern: 'grid' },
        { name: 'Walnut Wing Bed', headboard: 'panel', hbColor: '#55331d', frame: 'legs', frameColor: '#55331d', legColor: '#55331d', duvet: '#c4622d', sheet: '#efe6d2', pillows: ['#efe6d2', '#d9a441'], throw: '#efe6d2' }
      ],
      bedroomOther: [
        { name: 'Tapered Walnut Bedside', items: [
          { type: 'nightstand', kind: 'tapered', color: '#6b4226', lamp: { kind: 'mushroom', shade: '#d9a441', base: '#d9a441' } },
          { type: 'rug', kind: 'geometric', base: '#efe6d2', accent: '#c4622d', accent2: '#2f6f6b' },
          { type: 'dresser', kind: 'tapered', color: '#6b4226', handle: '#c8a04a' },
          { type: 'art', kind: 'sunburst', frame: '#c8a04a' }
        ]},
        { name: 'Teak & Teal', items: [
          { type: 'nightstand', kind: 'drawer', color: '#9a6232', lamp: { kind: 'globe', shade: '#f5efe2', base: '#2f6f6b' } },
          { type: 'rug', kind: 'diamond', base: '#2f6f6b', accent: '#efe6d2' },
          { type: 'armchair', kind: 'lounge', fabric: '#3a2a20', frame: '#6b4226', leather: true },
          { type: 'art', kind: 'geometric', colors: ['#c4622d', '#2f6f6b', '#d9a441'], frame: '#6b4226' }
        ]},
        { name: 'Atomic Bedroom', items: [
          { type: 'nightstand', kind: 'tapered', color: '#9a6232', lamp: { kind: 'cone', shade: '#c4622d', base: '#6b4226' } },
          { type: 'bench', kind: 'upholstered', color: '#2f6f6b', leg: '#6b4226' },
          { type: 'plant', kind: 'monstera', pot: '#d9a441' },
          { type: 'art', kind: 'abstract', colors: ['#c4622d', '#d9a441', '#2f6f6b'], frame: '#6b4226' }
        ]},
        { name: 'Walnut Highboy', items: [
          { type: 'nightstand', kind: 'drawer', color: '#55331d', lamp: { kind: 'dome', shade: '#efe6d2', base: '#c8a04a' } },
          { type: 'dresser', kind: 'tapered', color: '#55331d', handle: '#c8a04a' },
          { type: 'rug', kind: 'solid', base: '#c4622d', accent: '#a9521f' },
          { type: 'plant', kind: 'snake', pot: '#efe6d2' }
        ]}
      ],
      fixtures: [
        { name: 'Pink Retro Tub Set', tub: 'alcove', tubColor: '#e3b5a4', inner: '#f3e7dc', toilet: 'twopiece', toiletColor: '#e3b5a4', metal: '#c0c0c0' },
        { name: 'Teal Built-in Set', tub: 'alcove', tubColor: '#2f6f6b', inner: '#efe6d2', toilet: 'onepiece', toiletColor: '#efe6d2', metal: '#c0c0c0' },
        { name: 'White & Walnut-Panel Tub', tub: 'rect', tubColor: '#6b4226', inner: '#ffffff', toilet: 'twopiece', toiletColor: '#ffffff', metal: '#c8a04a' },
        { name: 'Mustard Freestanding', tub: 'oval', tubColor: '#d9a441', inner: '#fbf6ea', toilet: 'onepiece', toiletColor: '#fbf6ea', metal: '#c8a04a' }
      ],
      bathOther: [
        { name: 'Walnut Credenza Vanity', items: [
          { type: 'vanity', kind: 'tapered', color: '#6b4226', top: '#efe6d2', sink: 'undermount', metal: '#c8a04a' },
          { type: 'mirror', kind: 'sunburst', frame: '#c8a04a' },
          { type: 'towel', rack: 'bar', color: '#d9a441', metal: '#c8a04a' },
          { type: 'plant', kind: 'snake', pot: '#2f6f6b' }
        ]},
        { name: 'Teak & Teal', items: [
          { type: 'vanity', kind: 'tapered', color: '#9a6232', top: '#ffffff', sink: 'vessel', metal: '#c0c0c0' },
          { type: 'mirror', kind: 'round', frame: '#9a6232' },
          { type: 'bathRug', kind: 'round', color: '#2f6f6b' },
          { type: 'shelf', kind: 'floating', color: '#6b4226' }
        ]},
        { name: 'Retro Pink Powder', items: [
          { type: 'vanity', kind: 'cabinet', color: '#e3b5a4', top: '#f3e7dc', sink: 'undermount', metal: '#c0c0c0' },
          { type: 'mirror', kind: 'pill', frame: '#c0c0c0' },
          { type: 'towel', rack: 'ring', color: '#f3e7dc', metal: '#c0c0c0' },
          { type: 'bathRug', kind: 'solid', color: '#c4622d' }
        ]},
        { name: 'Mustard Sunburst', items: [
          { type: 'vanity', kind: 'floating', color: '#6b4226', top: '#d9a441', sink: 'vessel', metal: '#c8a04a' },
          { type: 'mirror', kind: 'round', frame: '#c8a04a' },
          { type: 'plant', kind: 'monstera', pot: '#efe6d2' },
          { type: 'towel', rack: 'ladder', color: '#c4622d', metal: '#6b4226' }
        ]}
      ]
    },

    /* ============================== BOHEMIAN ============================== */
    {
      id: 'bohemian', name: 'Bohemian',
      tagline: 'Layered, collected, free-spirited.',
      description: 'Layered rugs and textiles, rattan and macramé, terracotta and saffron tones and an abundance of plants.',
      keywords: ['Layered textiles', 'Plants & rattan', 'Earthy colour'],
      swatch: ['#c0643f', '#d9a35b', '#6b7a4b', '#7b3f4f'],
      env: { window: 'arched', frame: '#8a5a3a', curtains: { kind: 'sheer', color: '#f1dfc4' }, ceiling: 'plain', ceilColor: '#f2e6d6', baseboard: '#c9b291', light: 'rgba(255,200,140,0.12)', hangingPlant: true },
      walls: [
        { name: 'Terracotta Limewash', type: 'plaster', base: '#c98a68', accent: '#b8775a' },
        { name: 'Painted Arch Mural', type: 'arch', base: '#efdcc4', accent: '#c0643f' },
        { name: 'Moroccan Tile Print', type: 'pattern', motif: 'damask', base: '#efe1c8', accent: '#3f6f73', size: 56 },
        { name: 'Jungle Leaf Wallpaper', type: 'pattern', motif: 'leaf', base: '#eadfc6', accent: '#6b7a4b', size: 70 },
        { name: 'Saffron Plaster', type: 'plaster', base: '#d9a35b', accent: '#c88f48' }
      ],
      bathWalls: [
        { name: 'Green Zellige', type: 'tile', base: '#5f7d5a', grout: '#4a6447', w: 32, h: 32, vary: 0.12 },
        { name: 'Terracotta Zellige', type: 'tile', base: '#c0643f', grout: '#a85435', w: 32, h: 32, vary: 0.1, upTo: 170, upper: '#efdcc4' },
        { name: 'Moroccan Pattern Tile', type: 'pattern', motif: 'damask', base: '#f1e6d2', accent: '#2f5d73', size: 46 },
        { name: 'Pink Clay Plaster', type: 'plaster', base: '#d9a594', accent: '#c99282' }
      ],
      floors: [
        { name: 'Terracotta Tile', type: 'tile', base: '#b9653f', grout: '#9e5434', size: 70, vary: 0.1 },
        { name: 'Distressed Oak', type: 'planks', base: '#9a7550', vary: 0.12, w: 34 },
        { name: 'Encaustic Cement Tile', type: 'cement', base: '#efe1c8', accent: '#3f6f73', accent2: '#c0643f', size: 70 },
        { name: 'Honey Herringbone', type: 'herringbone', base: '#b5864f', vary: 0.1 }
      ],
      bathFloors: [
        { name: 'Patterned Cement Tile', type: 'cement', base: '#f1e6d2', accent: '#2f5d73', accent2: '#c0643f', size: 60 },
        { name: 'Terracotta Hex', type: 'hex', base: '#b9653f', grout: '#e8d6bd', size: 26 },
        { name: 'Pebble Stone', type: 'stone', base: '#b9a58a', accent: '#a38f74', vary: 0.1 },
        { name: 'Teak Duckboard', type: 'planks', base: '#9a6a3c', vary: 0.1, w: 22 }
      ],
      sofa: [
        { name: 'Rust Velvet Sofa', fabric: '#a9512f', velvet: true, frame: '#5a3a24', arms: 'round', back: 'cushions', legs: 'turned', seatCushions: 2, pillows: ['#d9a35b', '#6b7a4b', '#7b3f4f', '#efdcc4'], throw: '#d9a35b', pillowPattern: true },
        { name: 'Rattan Daybed', fabric: '#efdcc4', frame: '#b98a52', arms: 'rattan', back: 'cushions', legs: 'wood-frame', seatCushions: 1, pillows: ['#c0643f', '#3f6f73', '#d9a35b', '#7b3f4f'], throw: '#c0643f', pillowPattern: true },
        { name: 'Floor Lounge Cushions', fabric: '#7b3f4f', frame: '#5a3a24', arms: 'none', back: 'cushions', legs: 'hidden', low: true, seatCushions: 3, pillows: ['#d9a35b', '#c0643f', '#6b7a4b', '#efdcc4', '#3f6f73'], pillowPattern: true },
        { name: 'Olive Tufted Settee', fabric: '#6b7a4b', velvet: true, frame: '#5a3a24', arms: 'rolled', back: 'tufted', legs: 'turned', seatCushions: 1, pillows: ['#c0643f', '#d9a35b', '#efdcc4'], throw: '#7b3f4f', pillowPattern: true }
      ],
      livingOther: [
        { name: 'Layered Rugs & Macramé', items: [
          { type: 'rug', kind: 'kilim', base: '#a9512f', accent: '#efdcc4', accent2: '#3f6f73', layered: '#c9b28a' },
          { type: 'coffeeTable', kind: 'carved', top: '#6a4128', leg: '#6a4128' },
          { type: 'floorLamp', kind: 'rattan', shade: '#c9a46b', metal: '#8a5a3a' },
          { type: 'pouf', color: '#d9a35b', leather: true },
          { type: 'plant', kind: 'monstera', pot: '#b9653f' },
          { type: 'art', kind: 'macrame', colors: ['#efdcc4'], frame: '#8a5a3a' }
        ]},
        { name: 'Rattan Papasan Corner', items: [
          { type: 'rug', kind: 'persian', base: '#7b3f4f', accent: '#d9a35b', accent2: '#2f5d73' },
          { type: 'coffeeTable', kind: 'rattan', top: '#b98a52', leg: '#b98a52' },
          { type: 'armchair', kind: 'papasan', fabric: '#c0643f', frame: '#b98a52' },
          { type: 'plant', kind: 'palm', pot: '#efdcc4' },
          { type: 'art', kind: 'gallery', colors: ['#c0643f', '#6b7a4b', '#d9a35b'], frame: '#8a5a3a' }
        ]},
        { name: 'Global Nomad', items: [
          { type: 'rug', kind: 'kilim', base: '#3f6f73', accent: '#d9a35b', accent2: '#c0643f' },
          { type: 'coffeeTable', kind: 'trunk', top: '#7a4a2a', leg: '#7a4a2a' },
          { type: 'shelf', kind: 'ladder', color: '#8a5a3a', plants: true },
          { type: 'floorLamp', kind: 'rattan', shade: '#c9a46b', metal: '#8a5a3a' },
          { type: 'art', kind: 'sunburst', frame: '#b98a52' },
          { type: 'plant', kind: 'fiddle', pot: '#c0643f' }
        ]},
        { name: 'Desert Sunset', items: [
          { type: 'rug', kind: 'diamond', base: '#efdcc4', accent: '#a9512f', layered: '#a68b62' },
          { type: 'coffeeTable', kind: 'round', top: '#8a5a3a', leg: '#8a5a3a' },
          { type: 'armchair', kind: 'butterfly', fabric: '#d9a35b', frame: '#3a2a20', leather: true },
          { type: 'pouf', color: '#7b3f4f' },
          { type: 'plant', kind: 'pampas', pot: '#efdcc4' },
          { type: 'art', kind: 'macrame', colors: ['#efdcc4'], frame: '#8a5a3a' }
        ]}
      ],
      cabinet: [
        { name: 'Sage Shaker & Zellige', door: 'shaker', color: '#8a9a6e', handle: 'knob', handleColor: '#b98a52', counter: '#7a5a3a', counterType: 'wood', backsplash: { type: 'zellige', color: '#c0643f', grout: '#a85435' }, upper: 'open', upperColor: '#7a5a3a', hood: 'plaster', hoodColor: '#efdcc4', appliance: 'white', plantsOnShelf: true },
        { name: 'Rattan Cane Fronts', door: 'cane', color: '#b98a52', handle: 'knob', handleColor: '#5a3a24', counter: '#efe1c8', counterType: 'stone', backsplash: { type: 'zellige', color: '#3f6f73', grout: '#2f5a5d' }, upper: 'open', upperColor: '#8a5a3a', hood: 'copper', appliance: 'white', plantsOnShelf: true },
        { name: 'Terracotta Painted', door: 'shaker', color: '#c0643f', handle: 'knob', handleColor: '#d9a35b', counter: '#efe1c8', counterType: 'stone', backsplash: { type: 'zellige', color: '#efdcc4', grout: '#d8c3a5' }, upper: 'open', upperColor: '#6a4128', hood: 'plaster', hoodColor: '#efdcc4', appliance: 'white', plantsOnShelf: true },
        { name: 'Teal Moroccan', door: 'shaker', color: '#3f6f73', handle: 'cup', handleColor: '#d9a35b', counter: '#9a7550', counterType: 'wood', backsplash: { type: 'zellige', color: '#efe1c8', grout: '#d8c3a5' }, upper: 'open', upperColor: '#9a7550', hood: 'copper', appliance: 'white', plantsOnShelf: true }
      ],
      dining: [
        { name: 'Carved Wood & Rattan', table: 'rect', top: '#6a4128', leg: '#6a4128', carved: true, chairs: 'rattan', chairColor: '#b98a52', seatColor: '#c0643f' },
        { name: 'Round Mango & Cane', table: 'round', top: '#8a5a3a', leg: '#8a5a3a', chairs: 'cane', chairColor: '#5a3a24', seatColor: '#d9a35b' },
        { name: 'Low Table & Floor Cushions', table: 'low', top: '#6a4128', leg: '#6a4128', chairs: 'cushion', chairColor: '#7b3f4f', seatColor: '#c0643f', pattern: true },
        { name: 'Mismatched Vintage', table: 'trestle', top: '#9a7550', leg: '#6a4128', chairs: 'mixed', chairColor: '#3f6f73', seatColor: '#d9a35b', altColor: '#c0643f' }
      ],
      kitchenOther: [
        { name: 'Woven Pendants', items: [
          { type: 'pendant', kind: 'rattan', color: '#c9a46b' },
          { type: 'rug', kind: 'kilim', base: '#a9512f', accent: '#efdcc4', accent2: '#3f6f73' },
          { type: 'plant', kind: 'palm', pot: '#b9653f' },
          { type: 'tableDecor', kind: 'bowl', color: '#d9a35b' }
        ]},
        { name: 'Moroccan Lanterns', items: [
          { type: 'pendant', kind: 'lantern', color: '#b87333' },
          { type: 'art', kind: 'gallery', colors: ['#c0643f', '#6b7a4b', '#d9a35b'], frame: '#8a5a3a', wall: 'left' },
          { type: 'plant', kind: 'monstera', pot: '#efdcc4' },
          { type: 'tableDecor', kind: 'vase', color: '#c0643f' }
        ]},
        { name: 'Hanging Garden', items: [
          { type: 'pendant', kind: 'rattan', color: '#b98a52' },
          { type: 'plant', kind: 'hanging', pot: '#c0643f' },
          { type: 'shelf', kind: 'floating', color: '#8a5a3a', wall: 'left', plants: true },
          { type: 'tableDecor', kind: 'bowl', color: '#6b7a4b' }
        ]},
        { name: 'Bazaar Corner', items: [
          { type: 'pendant', kind: 'lantern', color: '#d9a35b' },
          { type: 'sideboard', kind: 'rattan', color: '#b98a52', handle: '#5a3a24' },
          { type: 'rug', kind: 'persian', base: '#7b3f4f', accent: '#d9a35b', accent2: '#2f5d73' },
          { type: 'tableDecor', kind: 'vase', color: '#3f6f73' }
        ]}
      ],
      bed: [
        { name: 'Rattan Arch Headboard', headboard: 'rattan', hbColor: '#b98a52', frame: 'low', frameColor: '#8a5a3a', duvet: '#efdcc4', sheet: '#c0643f', pillows: ['#d9a35b', '#6b7a4b', '#7b3f4f', '#c0643f'], throw: '#a9512f', pattern: 'boho', pillowPattern: true },
        { name: 'Carved Wood & Kantha', headboard: 'carved', hbColor: '#6a4128', frame: 'wood', frameColor: '#6a4128', duvet: '#7b3f4f', sheet: '#efdcc4', pillows: ['#d9a35b', '#efdcc4', '#c0643f'], throw: '#d9a35b', pattern: 'quilt', pillowPattern: true },
        { name: 'Macramé Canopy Bed', headboard: 'canopy', hbColor: '#8a5a3a', canopy: '#f1e6d2', frame: 'low', frameColor: '#8a5a3a', duvet: '#f1e6d2', sheet: '#6b7a4b', pillows: ['#c0643f', '#d9a35b', '#3f6f73'], throw: '#6b7a4b', pillowPattern: true },
        { name: 'Low Floor Bed', headboard: 'none', frame: 'low', frameColor: '#6a4128', duvet: '#3f6f73', sheet: '#d9a35b', pillows: ['#c0643f', '#efdcc4', '#d9a35b', '#7b3f4f'], throw: '#efdcc4', pattern: 'boho', tapestry: true, pillowPattern: true }
      ],
      bedroomOther: [
        { name: 'Rattan Bedside & Plants', items: [
          { type: 'nightstand', kind: 'rattan', color: '#b98a52', lamp: { kind: 'ginger', shade: '#efdcc4', base: '#c0643f' } },
          { type: 'rug', kind: 'kilim', base: '#a9512f', accent: '#efdcc4', accent2: '#3f6f73' },
          { type: 'plant', kind: 'monstera', pot: '#b9653f' },
          { type: 'art', kind: 'macrame', colors: ['#efdcc4'], frame: '#8a5a3a' }
        ]},
        { name: 'Carved Chest Corner', items: [
          { type: 'nightstand', kind: 'traditional', color: '#6a4128', lamp: { kind: 'ginger', shade: '#d9a35b', base: '#3f6f73' } },
          { type: 'dresser', kind: 'rattan', color: '#8a5a3a', handle: '#d9a35b' },
          { type: 'rug', kind: 'persian', base: '#7b3f4f', accent: '#d9a35b', accent2: '#2f5d73' },
          { type: 'plant', kind: 'palm', pot: '#efdcc4' }
        ]},
        { name: 'Papasan Reading Spot', items: [
          { type: 'nightstand', kind: 'stool', color: '#8a5a3a', lamp: { kind: 'paper', shade: '#efdcc4', base: '#8a5a3a' } },
          { type: 'armchair', kind: 'papasan', fabric: '#d9a35b', frame: '#b98a52' },
          { type: 'rug', kind: 'diamond', base: '#efdcc4', accent: '#a9512f' },
          { type: 'art', kind: 'sunburst', frame: '#b98a52' }
        ]},
        { name: 'Hanging Garden', items: [
          { type: 'nightstand', kind: 'rattan', color: '#c9a46b', lamp: { kind: 'ginger', shade: '#f1e6d2', base: '#6b7a4b' } },
          { type: 'plant', kind: 'hanging', pot: '#c0643f' },
          { type: 'shelf', kind: 'ladder', color: '#8a5a3a', plants: true },
          { type: 'rug', kind: 'shag', base: '#efdcc4', accent: '#d8c3a5' },
          { type: 'bench', kind: 'rattan', color: '#b98a52', cushion: '#c0643f' }
        ]}
      ],
      fixtures: [
        { name: 'Copper Tub & Wood Seat', tub: 'copper', tubColor: '#b87333', inner: '#d9915a', toilet: 'woodseat', toiletColor: '#f6efe3', seatColor: '#8a5a3a', metal: '#b87333' },
        { name: 'Terracotta Clawfoot', tub: 'clawfoot', tubColor: '#c0643f', inner: '#f6efe3', feet: '#b87333', toilet: 'twopiece', toiletColor: '#f6efe3', metal: '#b87333' },
        { name: 'Zellige Tiled Tub', tub: 'alcove', tubColor: '#5f7d5a', tiled: true, inner: '#f6efe3', toilet: 'onepiece', toiletColor: '#f6efe3', metal: '#c8a04a' },
        { name: 'Stone Slipper Tub', tub: 'slipper', tubColor: '#d9c4a8', inner: '#f6efe3', toilet: 'woodseat', toiletColor: '#f6efe3', seatColor: '#6a4128', metal: '#c8a04a' }
      ],
      bathOther: [
        { name: 'Carved Teak Vanity', items: [
          { type: 'vanity', kind: 'furniture', color: '#6a4128', top: '#efe1c8', sink: 'vessel', metal: '#b87333' },
          { type: 'mirror', kind: 'ornate', frame: '#b87333' },
          { type: 'plant', kind: 'hanging', pot: '#c0643f' },
          { type: 'bathRug', kind: 'kilim', color: '#a9512f', accent: '#efdcc4' }
        ]},
        { name: 'Rattan & Plants', items: [
          { type: 'vanity', kind: 'console', color: '#b98a52', top: '#efe1c8', sink: 'vessel', metal: '#c8a04a' },
          { type: 'mirror', kind: 'sunburst', frame: '#b98a52' },
          { type: 'plant', kind: 'monstera', pot: '#efdcc4' },
          { type: 'towel', rack: 'ladder', color: '#c0643f', metal: '#8a5a3a' }
        ]},
        { name: 'Moroccan Wash', items: [
          { type: 'vanity', kind: 'plinth', color: '#3f6f73', top: '#c0643f', sink: 'vessel', metal: '#b87333' },
          { type: 'mirror', kind: 'arch', frame: '#b87333' },
          { type: 'bathRug', kind: 'round', color: '#d9a35b' },
          { type: 'plant', kind: 'palm', pot: '#b9653f' }
        ]},
        { name: 'Jungle Spa', items: [
          { type: 'vanity', kind: 'floating', color: '#8a5a3a', top: '#efe1c8', sink: 'vessel', metal: '#c8a04a' },
          { type: 'mirror', kind: 'round', frame: '#b98a52' },
          { type: 'plant', kind: 'fiddle', pot: '#c0643f' },
          { type: 'towel', rack: 'bar', color: '#6b7a4b', metal: '#c8a04a' }
        ]}
      ]
    },

    /* ============================= TRADITIONAL ============================ */
    {
      id: 'traditional', name: 'Traditional',
      tagline: 'Timeless elegance, rich detail.',
      description: 'Classic silhouettes, rich mahogany, detailed mouldings, damask and toile, and refined symmetry.',
      keywords: ['Rich wood', 'Classic fabrics', 'Ornate details'],
      swatch: ['#5a2e22', '#2f4a3a', '#c9b48a', '#7a1f2b'],
      env: { window: 'arched-tall', frame: '#f4efe4', curtains: { kind: 'drape', color: '#7a1f2b', tieback: true, valance: true }, ceiling: 'coffered', ceilColor: '#f4efe4', baseboard: '#f4efe4', crown: true, light: 'rgba(255,215,160,0.12)' },
      walls: [
        { name: 'Damask Wallpaper', type: 'pattern', motif: 'damask', base: '#e9dfc8', accent: '#c9b48a', size: 60, wainscot: '#f4efe4' },
        { name: 'Hunter Green Panelling', type: 'wainscot', base: '#2f4a3a', accent: '#2a4234', full: true },
        { name: 'Toile Floral', type: 'pattern', motif: 'floral', base: '#f2ecdf', accent: '#3b5876', size: 64 },
        { name: 'Cream Mouldings', type: 'molding', base: '#efe7d6', line: '#ddd2bc' },
        { name: 'Burgundy Stripe', type: 'stripes', base: '#7a1f2b', accent: '#6a1a25', w: 34, wainscot: '#f4efe4' }
      ],
      bathWalls: [
        { name: 'Marble & Wainscot', type: 'marble', base: '#f1ede6', accent: '#b8b2a6', wainscot: '#f4efe4' },
        { name: 'Classic Subway & Chair Rail', type: 'tile', base: '#f7f5ef', grout: '#dcd8ce', w: 60, h: 30, offset: true, upTo: 150, upper: '#c9d3c4' },
        { name: 'Navy Damask', type: 'pattern', motif: 'damask', base: '#2c3e57', accent: '#3d5272', size: 52, wainscot: '#f4efe4' },
        { name: 'Ivory Panelling', type: 'wainscot', base: '#ede4d2', accent: '#e2d8c3', full: true }
      ],
      floors: [
        { name: 'Mahogany Herringbone', type: 'herringbone', base: '#6e3a24', vary: 0.07 },
        { name: 'Basket-Weave Parquet', type: 'parquet', base: '#8a5a34', vary: 0.07 },
        { name: 'Cherry Planks', type: 'planks', base: '#7a4228', vary: 0.07, w: 30 },
        { name: 'Marble Checker', type: 'tile', base: '#efebe2', grout: '#d6d0c2', size: 80, checker: '#2f2f2f', diagonal: true }
      ],
      bathFloors: [
        { name: 'Black & White Marble', type: 'tile', base: '#f1ede6', grout: '#d6d0c2', size: 70, checker: '#2f2f2f', diagonal: true },
        { name: 'Carrara Hex', type: 'hex', base: '#f1ede6', grout: '#cfc9bd', size: 20 },
        { name: 'Travertine Versailles', type: 'stone', base: '#d9c9ab', accent: '#c7b593', vary: 0.05 },
        { name: 'Marble Slab', type: 'marble-tile', base: '#f1ede6', grout: '#d6d0c2', vein: '#b8b2a6', size: 100 }
      ],
      sofa: [
        { name: 'Rolled-Arm Damask Sofa', fabric: '#c9b48a', frame: '#4a2618', arms: 'rolled', back: 'camel', legs: 'turned', seatCushions: 3, pillows: ['#7a1f2b', '#2f4a3a', '#efe7d6'], pillowPattern: true },
        { name: 'Oxblood Chesterfield', fabric: '#6a1a25', leather: true, frame: '#3a1e14', arms: 'rolled', back: 'tufted', legs: 'bun', seatCushions: 2, pillows: ['#c9b48a', '#2f4a3a'] },
        { name: 'Emerald Velvet Camelback', fabric: '#2f4a3a', velvet: true, frame: '#4a2618', arms: 'rolled', back: 'camel', legs: 'turned', seatCushions: 1, pillows: ['#c9b48a', '#7a1f2b'], pillowPattern: true },
        { name: 'Ivory Skirted Sofa', fabric: '#efe7d6', frame: '#4a2618', arms: 'rolled', back: 'cushions', legs: 'hidden', skirt: true, seatCushions: 2, pillows: ['#3b5876', '#c9b48a', '#7a1f2b'], pillowPattern: true }
      ],
      livingOther: [
        { name: 'Persian & Mahogany', items: [
          { type: 'rug', kind: 'persian', base: '#7a1f2b', accent: '#1f2f4a', accent2: '#c9b48a' },
          { type: 'coffeeTable', kind: 'carved', top: '#4a2618', leg: '#4a2618' },
          { type: 'armchair', kind: 'wingback', fabric: '#2f4a3a', frame: '#4a2618' },
          { type: 'sideTable', kind: 'pedestal', color: '#4a2618', lamp: { kind: 'ginger', shade: '#efe7d6', base: '#c9b48a' } },
          { type: 'art', kind: 'landscape', colors: ['#6d7b5a', '#c9b48a', '#3b5876'], frame: '#b8954a', ornate: true },
          { type: 'pendant', kind: 'chandelier', color: '#c9a44a' }
        ]},
        { name: 'Library Study', items: [
          { type: 'rug', kind: 'border', base: '#2f4a3a', accent: '#c9b48a' },
          { type: 'coffeeTable', kind: 'ottoman', top: '#6a1a25', leg: '#3a1e14', leather: true },
          { type: 'shelf', kind: 'bookcase', color: '#4a2618', accent: '#7a1f2b' },
          { type: 'floorLamp', kind: 'pole', shade: '#efe7d6', metal: '#b8954a' },
          { type: 'art', kind: 'portrait', colors: ['#3a2a20', '#c9b48a', '#6a1a25'], frame: '#b8954a', ornate: true }
        ]},
        { name: 'Formal Parlour', items: [
          { type: 'rug', kind: 'persian', base: '#1f2f4a', accent: '#7a1f2b', accent2: '#efe7d6' },
          { type: 'coffeeTable', kind: 'marble', top: '#f1ede6', leg: '#c9a44a' },
          { type: 'armchair', kind: 'wingback', fabric: '#c9b48a', frame: '#4a2618' },
          { type: 'art', kind: 'mirror-round', frame: '#c9a44a', ornate: true },
          { type: 'plant', kind: 'palm', pot: '#efe7d6' },
          { type: 'pendant', kind: 'chandelier', color: '#c9a44a' }
        ]},
        { name: 'English Country House', items: [
          { type: 'rug', kind: 'persian', base: '#a68b62', accent: '#2f4a3a', accent2: '#7a1f2b' },
          { type: 'coffeeTable', kind: 'carved', top: '#6e3a24', leg: '#6e3a24' },
          { type: 'shelf', kind: 'credenza', color: '#6e3a24', accent: '#c9a44a', traditional: true },
          { type: 'floorLamp', kind: 'pole', shade: '#e9dfc8', metal: '#b8954a' },
          { type: 'art', kind: 'botanical', colors: ['#2f4a3a', '#efe7d6', '#7a1f2b'], frame: '#b8954a', ornate: true }
        ]}
      ],
      cabinet: [
        { name: 'Cream Raised Panel', door: 'raised', color: '#efe7d6', handle: 'knob', handleColor: '#b8954a', counter: '#f1ede6', counterType: 'marble', backsplash: { type: 'marble', color: '#f1ede6', vein: '#b8b2a6' }, upper: 'glass', upperColor: '#efe7d6', hood: 'plaster', hoodColor: '#efe7d6', appliance: 'steel', crown: true },
        { name: 'Cherry Wood Classic', door: 'raised', color: '#6e3a24', handle: 'knob', handleColor: '#c9a44a', counter: '#3a3330', counterType: 'stone', backsplash: { type: 'subway', color: '#efe7d6', grout: '#d6ccb8' }, upper: 'cabinet', hood: 'wood', hoodColor: '#6e3a24', appliance: 'steel', crown: true },
        { name: 'Hunter Green Inset', door: 'raised', color: '#2f4a3a', handle: 'cup', handleColor: '#c9a44a', counter: '#f1ede6', counterType: 'marble', backsplash: { type: 'marble', color: '#efebe2', vein: '#b8b2a6' }, upper: 'glass', upperColor: '#2f4a3a', hood: 'plaster', hoodColor: '#efe7d6', appliance: 'steel', crown: true },
        { name: 'Navy & Brass', door: 'raised', color: '#2c3e57', handle: 'knob', handleColor: '#c9a44a', counter: '#efebe2', counterType: 'marble', backsplash: { type: 'subway', color: '#f7f5ef', grout: '#dcd8ce' }, upper: 'cabinet', upperColor: '#efe7d6', hood: 'copper', appliance: 'steel', crown: true }
      ],
      dining: [
        { name: 'Mahogany Pedestal & Queen Anne', table: 'pedestal', top: '#4a2618', leg: '#4a2618', chairs: 'queenanne', chairColor: '#4a2618', seatColor: '#7a1f2b' },
        { name: 'Cherry Table & Damask Chairs', table: 'rect', top: '#6e3a24', leg: '#6e3a24', turned: true, chairs: 'queenanne', chairColor: '#6e3a24', seatColor: '#c9b48a' },
        { name: 'Walnut & Green Velvet', table: 'rect', top: '#5a3a24', leg: '#5a3a24', turned: true, chairs: 'parsons', chairColor: '#4a2618', seatColor: '#2f4a3a' },
        { name: 'Round Pedestal & Ladderback', table: 'round', top: '#6e3a24', leg: '#6e3a24', chairs: 'ladder', chairColor: '#4a2618', seatColor: '#c9b48a' }
      ],
      kitchenOther: [
        { name: 'Crystal Chandelier', items: [
          { type: 'pendant', kind: 'chandelier', color: '#c9a44a' },
          { type: 'rug', kind: 'persian', base: '#7a1f2b', accent: '#1f2f4a', accent2: '#c9b48a' },
          { type: 'tableDecor', kind: 'candles', color: '#c9a44a' },
          { type: 'art', kind: 'landscape', colors: ['#6d7b5a', '#c9b48a', '#3b5876'], frame: '#b8954a', ornate: true, wall: 'left' }
        ]},
        { name: 'Hutch & Lantern', items: [
          { type: 'pendant', kind: 'lantern', color: '#2f2f2f' },
          { type: 'sideboard', kind: 'traditional', color: '#4a2618', handle: '#c9a44a' },
          { type: 'tableDecor', kind: 'vase', color: '#3b5876' },
          { type: 'clock', kind: 'classic', color: '#4a2618' }
        ]},
        { name: 'Brass & Botanicals', items: [
          { type: 'pendant', kind: 'chandelier', color: '#b8954a' },
          { type: 'art', kind: 'botanical', colors: ['#2f4a3a', '#efe7d6', '#7a1f2b'], frame: '#b8954a', ornate: true, wall: 'left' },
          { type: 'plant', kind: 'palm', pot: '#efe7d6' },
          { type: 'tableDecor', kind: 'bowl', color: '#c9a44a' }
        ]},
        { name: 'Formal Dining', items: [
          { type: 'pendant', kind: 'chandelier', color: '#c9a44a' },
          { type: 'rug', kind: 'border', base: '#1f2f4a', accent: '#c9b48a' },
          { type: 'sideboard', kind: 'traditional', color: '#6e3a24', handle: '#c9a44a' },
          { type: 'tableDecor', kind: 'candles', color: '#efe7d6' }
        ]}
      ],
      bed: [
        { name: 'Mahogany Four-Poster', headboard: 'canopy', hbColor: '#4a2618', posts: true, canopy: null, frame: 'skirt', frameColor: '#efe7d6', duvet: '#efe7d6', sheet: '#7a1f2b', pillows: ['#ffffff', '#c9b48a', '#7a1f2b'], throw: '#7a1f2b', pillowPattern: true },
        { name: 'Tufted Wingback Bed', headboard: 'wingback', tufted: true, hbColor: '#c9b48a', frame: 'skirt', frameColor: '#c9b48a', duvet: '#f4efe4', sheet: '#2f4a3a', pillows: ['#ffffff', '#2f4a3a', '#c9b48a'], throw: '#2f4a3a', pattern: 'quilt' },
        { name: 'Cherry Sleigh Bed', headboard: 'carved', hbColor: '#6e3a24', frame: 'sleigh', frameColor: '#6e3a24', duvet: '#3b5876', sheet: '#efe7d6', pillows: ['#efe7d6', '#c9b48a'], throw: '#c9b48a' },
        { name: 'Navy Velvet Panel', headboard: 'tufted', hbColor: '#2c3e57', frame: 'skirt', frameColor: '#efe7d6', duvet: '#efe7d6', sheet: '#2c3e57', pillows: ['#ffffff', '#c9b48a', '#2c3e57'], throw: '#c9b48a', pattern: 'quilt', pillowPattern: true }
      ],
      bedroomOther: [
        { name: 'Mahogany Bedside Pair', items: [
          { type: 'nightstand', kind: 'traditional', color: '#4a2618', lamp: { kind: 'ginger', shade: '#efe7d6', base: '#3b5876' } },
          { type: 'rug', kind: 'persian', base: '#7a1f2b', accent: '#1f2f4a', accent2: '#c9b48a' },
          { type: 'dresser', kind: 'traditional', color: '#4a2618', handle: '#c9a44a' },
          { type: 'art', kind: 'landscape', colors: ['#6d7b5a', '#c9b48a', '#3b5876'], frame: '#b8954a', ornate: true },
          { type: 'pendant', kind: 'chandelier', color: '#c9a44a' }
        ]},
        { name: 'Tufted Bench Suite', items: [
          { type: 'nightstand', kind: 'traditional', color: '#6e3a24', lamp: { kind: 'candlestick', shade: '#efe7d6', base: '#c9a44a' } },
          { type: 'bench', kind: 'tufted', color: '#c9b48a', leg: '#4a2618' },
          { type: 'rug', kind: 'border', base: '#2f4a3a', accent: '#c9b48a' },
          { type: 'art', kind: 'mirror-round', frame: '#c9a44a', ornate: true }
        ]},
        { name: 'Reading Wingback', items: [
          { type: 'nightstand', kind: 'traditional', color: '#4a2618', lamp: { kind: 'ginger', shade: '#efe7d6', base: '#7a1f2b' } },
          { type: 'armchair', kind: 'wingback', fabric: '#7a1f2b', frame: '#4a2618' },
          { type: 'rug', kind: 'persian', base: '#1f2f4a', accent: '#7a1f2b', accent2: '#efe7d6' },
          { type: 'art', kind: 'portrait', colors: ['#3a2a20', '#c9b48a', '#6a1a25'], frame: '#b8954a', ornate: true }
        ]},
        { name: 'Country Manor', items: [
          { type: 'nightstand', kind: 'traditional', color: '#6e3a24', lamp: { kind: 'ginger', shade: '#e9dfc8', base: '#2f4a3a' } },
          { type: 'dresser', kind: 'traditional', color: '#6e3a24', handle: '#c9a44a' },
          { type: 'plant', kind: 'palm', pot: '#efe7d6' },
          { type: 'art', kind: 'botanical', colors: ['#2f4a3a', '#efe7d6', '#7a1f2b'], frame: '#b8954a', ornate: true }
        ]}
      ],
      fixtures: [
        { name: 'Classic Clawfoot & High Tank', tub: 'clawfoot', tubColor: '#ffffff', feet: '#c9a44a', toilet: 'hightank', toiletColor: '#ffffff', tankColor: '#4a2618', metal: '#c9a44a' },
        { name: 'Slipper Tub & Pedestal WC', tub: 'slipper', tubColor: '#f4efe4', toilet: 'twopiece', toiletColor: '#ffffff', metal: '#c9a44a' },
        { name: 'Panelled Built-in Tub', tub: 'alcove', tubColor: '#efe7d6', panelled: true, inner: '#ffffff', toilet: 'woodseat', toiletColor: '#ffffff', seatColor: '#4a2618', metal: '#c9a44a' },
        { name: 'Navy Clawfoot', tub: 'clawfoot', tubColor: '#2c3e57', inner: '#ffffff', feet: '#c9a44a', toilet: 'twopiece', toiletColor: '#ffffff', metal: '#c9a44a' }
      ],
      bathOther: [
        { name: 'Mahogany Washstand', items: [
          { type: 'vanity', kind: 'furniture', color: '#4a2618', top: '#f1ede6', sink: 'undermount', metal: '#c9a44a' },
          { type: 'mirror', kind: 'ornate', frame: '#c9a44a' },
          { type: 'towel', rack: 'ring', color: '#efe7d6', metal: '#c9a44a' },
          { type: 'bathRug', kind: 'kilim', color: '#7a1f2b', accent: '#c9b48a' }
        ]},
        { name: 'Cream Cabinet Vanity', items: [
          { type: 'vanity', kind: 'cabinet', color: '#efe7d6', top: '#f1ede6', sink: 'undermount', metal: '#c9a44a', raised: true },
          { type: 'mirror', kind: 'arch', frame: '#c9a44a' },
          { type: 'plant', kind: 'palm', pot: '#efe7d6' },
          { type: 'towel', rack: 'bar', color: '#ffffff', metal: '#c9a44a' }
        ]},
        { name: 'Pedestal Sink Classic', items: [
          { type: 'vanity', kind: 'pedestal', color: '#ffffff', top: '#ffffff', sink: 'undermount', metal: '#c9a44a' },
          { type: 'mirror', kind: 'ornate', frame: '#c9a44a' },
          { type: 'bathRug', kind: 'solid', color: '#2f4a3a' },
          { type: 'towel', rack: 'ring', color: '#c9b48a', metal: '#c9a44a' }
        ]},
        { name: 'Green Panelled Vanity', items: [
          { type: 'vanity', kind: 'furniture', color: '#2f4a3a', top: '#f1ede6', sink: 'undermount', metal: '#c9a44a' },
          { type: 'mirror', kind: 'rect', frame: '#c9a44a', ornate: true },
          { type: 'shelf', kind: 'floating', color: '#4a2618' },
          { type: 'bathRug', kind: 'stripe', color: '#efe7d6', accent: '#7a1f2b' }
        ]}
      ]
    },

    /* ============================== FARMHOUSE ============================= */
    {
      id: 'farmhouse', name: 'Farmhouse',
      tagline: 'Rustic warmth, lived-in comfort.',
      description: 'Shiplap and reclaimed beams, slipcovered seating, worn timber and warm whites with black iron accents.',
      keywords: ['Rustic wood', 'Shiplap', 'Warm neutrals'],
      swatch: ['#f3eee4', '#8a6a48', '#2b2b2b', '#9aa58a'],
      env: { window: 'sash', frame: '#2b2b2b', curtains: { kind: 'drape', color: '#ece4d4', check: true }, ceiling: 'beams', ceilColor: '#f3eee4', beamColor: '#7a5838', baseboard: '#f3eee4', light: 'rgba(255,225,180,0.11)' },
      walls: [
        { name: 'White Shiplap', type: 'shiplap', base: '#f3eee4', line: '#ddd5c5' },
        { name: 'Board & Batten Cream', type: 'batten', base: '#ece4d4', line: '#dcd2bf' },
        { name: 'Weathered Barnwood', type: 'shiplap', base: '#9a7d5e', line: '#7a5f44', vary: 0.12 },
        { name: 'Sage Plank', type: 'shiplap', base: '#aab59a', line: '#97a287' },
        { name: 'Buffalo Check Accent', type: 'pattern', motif: 'grid', base: '#f1ebe0', accent: '#2b2b2b', size: 46, wainscot: '#f3eee4' }
      ],
      bathWalls: [
        { name: 'Beadboard & Subway', type: 'tile', base: '#f7f4ec', grout: '#ddd6c6', w: 60, h: 30, offset: true, upTo: 150, upper: '#e4ddcf' },
        { name: 'White Shiplap', type: 'shiplap', base: '#f3eee4', line: '#ddd5c5' },
        { name: 'Sage Board & Batten', type: 'batten', base: '#aab59a', line: '#97a287' },
        { name: 'Handmade Cream Tile', type: 'tile', base: '#efe7d6', grout: '#ddd3bf', w: 50, h: 50, vary: 0.05 }
      ],
      floors: [
        { name: 'Wide Reclaimed Oak', type: 'planks', base: '#8a6a48', vary: 0.12, w: 50 },
        { name: 'Distressed Pine', type: 'planks', base: '#b08a5c', vary: 0.12, w: 40 },
        { name: 'Brick Pavers', type: 'brick-floor', base: '#a05a40', accent: '#c8b8a0', vary: 0.12 },
        { name: 'Slate Flagstone', type: 'stone', base: '#7d7a72', accent: '#6b6860', vary: 0.1 }
      ],
      bathFloors: [
        { name: 'Black & White Hex', type: 'hex', base: '#f5f2ea', grout: '#bdb7aa', size: 20, alt: '#2b2b2b' },
        { name: 'Patterned Cement', type: 'cement', base: '#f1ebe0', accent: '#2b2b2b', accent2: '#9aa58a', size: 60 },
        { name: 'Rustic Oak Planks', type: 'planks', base: '#8a6a48', vary: 0.1, w: 40 },
        { name: 'Slate Tile', type: 'tile', base: '#6b6860', grout: '#57544d', size: 70, vary: 0.08 }
      ],
      sofa: [
        { name: 'White Slipcovered Sofa', fabric: '#f1ece2', frame: '#7a5838', arms: 'rolled', back: 'cushions', legs: 'hidden', skirt: true, seatCushions: 3, pillows: ['#2b2b2b', '#9aa58a', '#d6c6a8'], throw: '#c9b79c', pillowPattern: true },
        { name: 'Linen Roll-Arm', fabric: '#d6cbb5', frame: '#5a4028', arms: 'rolled', back: 'cushions', legs: 'turned', seatCushions: 2, pillows: ['#f1ece2', '#2b2b2b'], throw: '#f1ece2', pillowPattern: true },
        { name: 'Brown Leather Ranch', fabric: '#7a4a2c', leather: true, frame: '#4a3020', arms: 'square', back: 'cushions', legs: 'block', seatCushions: 2, pillows: ['#f1ece2', '#9aa58a'], throw: '#d6c6a8' },
        { name: 'Sage Ticking Stripe', fabric: '#b6bfa6', frame: '#7a5838', arms: 'rolled', back: 'cushions', legs: 'turned', seatCushions: 3, pillows: ['#f1ece2', '#d6c6a8'], throw: '#f1ece2', stripe: '#f1ece2' }
      ],
      livingOther: [
        { name: 'Reclaimed Wood & Jute', items: [
          { type: 'rug', kind: 'jute', base: '#b89c72', accent: '#a38a62' },
          { type: 'coffeeTable', kind: 'trunk', top: '#7a5838', leg: '#7a5838', rustic: true },
          { type: 'floorLamp', kind: 'tripod', shade: '#ece4d4', metal: '#2b2b2b' },
          { type: 'shelf', kind: 'ladder', color: '#7a5838' },
          { type: 'plant', kind: 'olive', pot: '#e8e0d0' },
          { type: 'art', kind: 'clock-wall', colors: ['#f3eee4', '#2b2b2b'], frame: '#2b2b2b' }
        ]},
        { name: 'Buffalo Check Cosy', items: [
          { type: 'rug', kind: 'checker', base: '#f1ebe0', accent: '#2b2b2b' },
          { type: 'coffeeTable', kind: 'rect-farm', top: '#8a6a48', leg: '#2b2b2b' },
          { type: 'armchair', kind: 'rocking', fabric: '#d6cbb5', frame: '#5a4028' },
          { type: 'sideTable', kind: 'crate', color: '#8a6a48' },
          { type: 'art', kind: 'landscape', colors: ['#9aa58a', '#e7dccb', '#7a5838'], frame: '#5a4028' }
        ]},
        { name: 'Barn Door Console', items: [
          { type: 'rug', kind: 'stripe', base: '#ece4d4', accent: '#7d7a72' },
          { type: 'coffeeTable', kind: 'rect-farm', top: '#a07a50', leg: '#a07a50' },
          { type: 'shelf', kind: 'credenza', color: '#8a6a48', accent: '#2b2b2b', barn: true },
          { type: 'floorLamp', kind: 'pole', shade: '#ece4d4', metal: '#2b2b2b' },
          { type: 'plant', kind: 'fiddle', pot: '#a39882' },
          { type: 'art', kind: 'gallery', colors: ['#9aa58a', '#f3eee4', '#7a5838'], frame: '#2b2b2b' }
        ]},
        { name: 'Country Porch', items: [
          { type: 'rug', kind: 'persian', base: '#a68b62', accent: '#5a6b5a', accent2: '#e7dccb', faded: true },
          { type: 'coffeeTable', kind: 'ottoman', top: '#c9b79c', leg: '#5a4028' },
          { type: 'armchair', kind: 'club', fabric: '#7a4a2c', frame: '#4a3020', leather: true },
          { type: 'plant', kind: 'branch', pot: '#e8e0d0' },
          { type: 'art', kind: 'botanical', colors: ['#9aa58a', '#f3eee4', '#5a4028'], frame: '#5a4028' }
        ]}
      ],
      cabinet: [
        { name: 'White Shaker & Butcher Block', door: 'shaker', color: '#f3eee4', handle: 'cup', handleColor: '#2b2b2b', counter: '#a07a50', counterType: 'wood', backsplash: { type: 'subway', color: '#ffffff', grout: '#ddd6c6' }, upper: 'open', upperColor: '#7a5838', hood: 'plaster', hoodColor: '#f3eee4', appliance: 'white', farmSink: true },
        { name: 'Sage Shaker & Soapstone', door: 'shaker', color: '#9aa58a', handle: 'cup', handleColor: '#c9a44a', counter: '#4a4a48', counterType: 'stone', backsplash: { type: 'subway', color: '#f7f4ec', grout: '#ddd6c6' }, upper: 'open', upperColor: '#8a6a48', hood: 'wood', hoodColor: '#7a5838', appliance: 'white', farmSink: true },
        { name: 'Black Shaker & Oak', door: 'shaker', color: '#2b2b2b', handle: 'knob', handleColor: '#c9a44a', counter: '#b08a5c', counterType: 'wood', backsplash: { type: 'brick', color: '#ece4d4', grout: '#d2c7b2' }, upper: 'cabinet', upperColor: '#f3eee4', hood: 'plaster', hoodColor: '#f3eee4', appliance: 'steel', farmSink: true },
        { name: 'Distressed Cream', door: 'shaker', color: '#e8dfcc', handle: 'knob', handleColor: '#2b2b2b', counter: '#f1ede6', counterType: 'marble', backsplash: { type: 'grid', color: '#f7f4ec', grout: '#d2c7b2' }, upper: 'glass', upperColor: '#e8dfcc', hood: 'copper', appliance: 'white', farmSink: true }
      ],
      dining: [
        { name: 'Farm Table & Cross-Back', table: 'farm', top: '#8a6a48', leg: '#8a6a48', chairs: 'crossback', chairColor: '#5a4028', seatColor: '#c9b79c' },
        { name: 'Trestle & Windsor', table: 'trestle', top: '#a07a50', leg: '#2b2b2b', chairs: 'windsor', chairColor: '#2b2b2b', seatColor: '#2b2b2b' },
        { name: 'Harvest Table & Bench', table: 'farm', top: '#7a5838', leg: '#f3eee4', chairs: 'bench', chairColor: '#7a5838', seatColor: '#7a5838', benchLeg: '#f3eee4' },
        { name: 'White Base & Ladderback', table: 'farm', top: '#b08a5c', leg: '#f3eee4', chairs: 'ladder', chairColor: '#f3eee4', seatColor: '#c9b79c' }
      ],
      kitchenOther: [
        { name: 'Galvanized Lanterns', items: [
          { type: 'pendant', kind: 'lantern', color: '#2b2b2b' },
          { type: 'rug', kind: 'stripe', base: '#ece4d4', accent: '#7d7a72' },
          { type: 'tableDecor', kind: 'basket', color: '#b89c72' },
          { type: 'clock', kind: 'farm', color: '#2b2b2b' }
        ]},
        { name: 'Barn Dome Lights', items: [
          { type: 'pendant', kind: 'dome', color: '#2b2b2b' },
          { type: 'sideboard', kind: 'rustic', color: '#8a6a48', handle: '#2b2b2b' },
          { type: 'plant', kind: 'olive', pot: '#e8e0d0' },
          { type: 'tableDecor', kind: 'vase', color: '#f3eee4' }
        ]},
        { name: 'Wood Bead Chandelier', items: [
          { type: 'pendant', kind: 'beads', color: '#c9b08a' },
          { type: 'shelf', kind: 'floating', color: '#7a5838', wall: 'left' },
          { type: 'rug', kind: 'checker', base: '#f1ebe0', accent: '#2b2b2b' },
          { type: 'tableDecor', kind: 'basket', color: '#c9a46b' }
        ]},
        { name: 'Country Pantry', items: [
          { type: 'pendant', kind: 'cage', color: '#2b2b2b' },
          { type: 'art', kind: 'botanical', colors: ['#9aa58a', '#f3eee4', '#5a4028'], frame: '#5a4028', wall: 'left' },
          { type: 'plant', kind: 'branch', pot: '#e8e0d0' },
          { type: 'tableDecor', kind: 'candles', color: '#f3eee4' }
        ]}
      ],
      bed: [
        { name: 'Reclaimed Plank Bed', headboard: 'panel', planks: true, hbColor: '#7a5838', frame: 'wood', frameColor: '#7a5838', duvet: '#f3eee4', sheet: '#c9b79c', pillows: ['#ffffff', '#9aa58a', '#d6c6a8'], throw: '#2b2b2b', pattern: 'quilt' },
        { name: 'White Spindle Bed', headboard: 'spindle', hbColor: '#f3eee4', frame: 'legs', frameColor: '#f3eee4', legColor: '#f3eee4', duvet: '#ece4d4', sheet: '#ffffff', pillows: ['#ffffff', '#9aa58a'], throw: '#9aa58a', pattern: 'quilt' },
        { name: 'Black Iron Farm Bed', headboard: 'metal', hbColor: '#2b2b2b', farm: true, frame: 'metal', frameColor: '#2b2b2b', duvet: '#ffffff', sheet: '#d6c6a8', pillows: ['#ffffff', '#c9b79c'], throw: '#d6c6a8', pattern: 'quilt' },
        { name: 'Barn Door Headboard', headboard: 'barn', hbColor: '#8a6a48', frame: 'wood', frameColor: '#8a6a48', duvet: '#f1ece2', sheet: '#2b2b2b', pillows: ['#ffffff', '#2b2b2b', '#d6c6a8'], throw: '#c9b79c', pattern: 'grid' }
      ],
      bedroomOther: [
        { name: 'Rustic Bedside Pair', items: [
          { type: 'nightstand', kind: 'rustic', color: '#7a5838', lamp: { kind: 'candlestick', shade: '#ece4d4', base: '#2b2b2b' } },
          { type: 'rug', kind: 'jute', base: '#b89c72', accent: '#a38a62' },
          { type: 'bench', kind: 'wood', color: '#7a5838' },
          { type: 'art', kind: 'landscape', colors: ['#9aa58a', '#e7dccb', '#7a5838'], frame: '#5a4028' }
        ]},
        { name: 'Chippy White Dresser', items: [
          { type: 'nightstand', kind: 'drawer', color: '#f3eee4', lamp: { kind: 'ginger', shade: '#ffffff', base: '#9aa58a' } },
          { type: 'dresser', kind: 'rustic', color: '#ece4d4', handle: '#2b2b2b' },
          { type: 'rug', kind: 'checker', base: '#f1ebe0', accent: '#2b2b2b' },
          { type: 'plant', kind: 'olive', pot: '#e8e0d0' }
        ]},
        { name: 'Ladder & Quilts', items: [
          { type: 'nightstand', kind: 'crate', color: '#8a6a48', lamp: { kind: 'cone', shade: '#2b2b2b', base: '#2b2b2b' } },
          { type: 'shelf', kind: 'ladder', color: '#7a5838', quilts: true },
          { type: 'rug', kind: 'stripe', base: '#ece4d4', accent: '#7d7a72' },
          { type: 'art', kind: 'clock-wall', colors: ['#f3eee4', '#2b2b2b'], frame: '#2b2b2b' }
        ]},
        { name: 'Rocking Chair Corner', items: [
          { type: 'nightstand', kind: 'rustic', color: '#a07a50', lamp: { kind: 'ginger', shade: '#ece4d4', base: '#f3eee4' } },
          { type: 'armchair', kind: 'rocking', fabric: '#d6cbb5', frame: '#5a4028' },
          { type: 'rug', kind: 'persian', base: '#a68b62', accent: '#5a6b5a', accent2: '#e7dccb', faded: true },
          { type: 'art', kind: 'botanical', colors: ['#9aa58a', '#f3eee4', '#5a4028'], frame: '#5a4028' }
        ]}
      ],
      fixtures: [
        { name: 'White Clawfoot & Wood Seat', tub: 'clawfoot', tubColor: '#ffffff', feet: '#2b2b2b', toilet: 'woodseat', toiletColor: '#ffffff', seatColor: '#7a5838', metal: '#2b2b2b' },
        { name: 'Galvanized Trough Tub', tub: 'oval', tubColor: '#a2a8aa', inner: '#d4d8d9', toilet: 'twopiece', toiletColor: '#ffffff', metal: '#2b2b2b' },
        { name: 'Shiplap-Panel Tub', tub: 'alcove', tubColor: '#f3eee4', panelled: true, inner: '#ffffff', toilet: 'twopiece', toiletColor: '#ffffff', metal: '#2b2b2b' },
        { name: 'Black Clawfoot', tub: 'clawfoot', tubColor: '#2b2b2b', inner: '#ffffff', feet: '#c9a44a', toilet: 'woodseat', toiletColor: '#ffffff', seatColor: '#2b2b2b', metal: '#c9a44a' }
      ],
      bathOther: [
        { name: 'Reclaimed Wood Vanity', items: [
          { type: 'vanity', kind: 'rustic', color: '#7a5838', top: '#f1ede6', sink: 'vessel', metal: '#2b2b2b' },
          { type: 'mirror', kind: 'rect', frame: '#7a5838' },
          { type: 'towel', rack: 'ladder', color: '#ffffff', metal: '#7a5838' },
          { type: 'plant', kind: 'olive', pot: '#e8e0d0' }
        ]},
        { name: 'Black Farmhouse Cabinet', items: [
          { type: 'vanity', kind: 'cabinet', color: '#2b2b2b', top: '#a07a50', sink: 'undermount', metal: '#c9a44a' },
          { type: 'mirror', kind: 'arch', frame: '#2b2b2b' },
          { type: 'bathRug', kind: 'stripe', color: '#f1ebe0', accent: '#2b2b2b' },
          { type: 'shelf', kind: 'floating', color: '#7a5838' }
        ]},
        { name: 'Sage Washstand', items: [
          { type: 'vanity', kind: 'cabinet', color: '#9aa58a', top: '#f1ede6', sink: 'undermount', metal: '#2b2b2b' },
          { type: 'mirror', kind: 'round', frame: '#7a5838' },
          { type: 'towel', rack: 'hooks', color: '#ffffff', metal: '#2b2b2b' },
          { type: 'bathRug', kind: 'solid', color: '#c9b79c' }
        ]},
        { name: 'Cream & Baskets', items: [
          { type: 'vanity', kind: 'console', color: '#ece4d4', top: '#f1ede6', sink: 'vessel', metal: '#2b2b2b', baskets: true },
          { type: 'mirror', kind: 'rect', frame: '#2b2b2b' },
          { type: 'plant', kind: 'branch', pot: '#e8e0d0' },
          { type: 'towel', rack: 'ladder', color: '#9aa58a', metal: '#7a5838' }
        ]}
      ]
    },

    /* ============================= MINIMALIST ============================= */
    {
      id: 'minimalist', name: 'Minimalist',
      tagline: 'Less, but better.',
      description: 'Uncluttered space, restrained colour and only the most essential, functional pieces. Calm through simplicity.',
      keywords: ['Uncluttered', 'Restrained palette', 'Essential pieces'],
      swatch: ['#f7f7f5', '#e6e4df', '#b9b6af', '#3a3a38'],
      env: { window: 'frameless', frame: '#e6e4df', curtains: null, ceiling: 'plain', ceilColor: '#fafaf8', baseboard: null, light: 'rgba(255,255,255,0.10)' },
      walls: [
        { name: 'Pure White', type: 'paint', base: '#f7f7f5' },
        { name: 'Bone', type: 'paint', base: '#ebe6dc' },
        { name: 'Soft Concrete', type: 'plaster', base: '#dcdad5', accent: '#d0cec8' },
        { name: 'Pale Stone Grey', type: 'paint', base: '#d9d8d3' }
      ],
      bathWalls: [
        { name: 'White Microcement', type: 'plaster', base: '#f1f0ec', accent: '#e6e4df' },
        { name: 'Large White Porcelain', type: 'tile', base: '#f4f4f2', grout: '#e6e6e3', w: 120, h: 240 },
        { name: 'Pale Grey Plaster', type: 'plaster', base: '#d9d8d3', accent: '#cfcdc7' },
        { name: 'Bone Slab', type: 'tile', base: '#ebe6dc', grout: '#e0dacf', w: 150, h: 300 }
      ],
      floors: [
        { name: 'Seamless White Resin', type: 'concrete', base: '#ecebe7', accent: '#e4e2dd', smooth: true },
        { name: 'Pale Maple Planks', type: 'planks', base: '#e2d3b8', vary: 0.03, w: 44 },
        { name: 'Light Grey Microcement', type: 'concrete', base: '#cfcdc8', accent: '#c4c2bc', smooth: true },
        { name: 'Bone Large Tile', type: 'tile', base: '#e6e1d7', grout: '#dad4c8', size: 150 }
      ],
      bathFloors: [
        { name: 'White Microcement', type: 'concrete', base: '#ecebe7', accent: '#e4e2dd', smooth: true },
        { name: 'Pale Grey Porcelain', type: 'tile', base: '#d6d5d0', grout: '#c9c8c3', size: 150 },
        { name: 'Light Ash Slats', type: 'planks', base: '#e2d3b8', vary: 0.03, w: 24 },
        { name: 'Bone Limestone', type: 'tile', base: '#e3ddd0', grout: '#d6d0c2', size: 130 }
      ],
      sofa: [
        { name: 'Simple White Block', fabric: '#f1f0ec', frame: '#e6e4df', arms: 'square', back: 'low', legs: 'hidden', seatCushions: 1, pillows: [] },
        { name: 'Warm Grey Bench Sofa', fabric: '#c9c6bf', frame: '#c9c6bf', arms: 'none', back: 'low', legs: 'plinth', seatCushions: 1, pillows: ['#f1f0ec'] },
        { name: 'Charcoal Slim', fabric: '#4a4a48', frame: '#3a3a38', arms: 'slim', back: 'low', legs: 'metal', seatCushions: 2, pillows: [] },
        { name: 'Oat Low-Profile', fabric: '#e2dccf', frame: '#d4cdbd', arms: 'square', back: 'low', legs: 'hidden', low: true, seatCushions: 2, pillows: ['#e2dccf'] }
      ],
      livingOther: [
        { name: 'Single Statement', items: [
          { type: 'coffeeTable', kind: 'block', top: '#e6e4df', leg: '#e6e4df' },
          { type: 'plant', kind: 'olive', pot: '#f1f0ec' }
        ]},
        { name: 'Low Bench & Lamp', items: [
          { type: 'coffeeTable', kind: 'low', top: '#e2d3b8', leg: '#e2d3b8' },
          { type: 'floorLamp', kind: 'pole', shade: '#f7f7f5', metal: '#3a3a38' },
          { type: 'rug', kind: 'solid', base: '#e3e0d8', accent: '#d8d4cb' }
        ]},
        { name: 'One Artwork', items: [
          { type: 'coffeeTable', kind: 'round', top: '#f1f0ec', leg: '#f1f0ec' },
          { type: 'art', kind: 'line', colors: ['#3a3a38'], frame: '#f1f0ec' },
          { type: 'rug', kind: 'solid', base: '#d9d6cf', accent: '#cfccc4' }
        ]},
        { name: 'Essential Pair', items: [
          { type: 'coffeeTable', kind: 'nesting', top: '#3a3a38', leg: '#3a3a38' },
          { type: 'armchair', kind: 'accent', fabric: '#e2dccf', frame: '#d4cdbd' },
          { type: 'plant', kind: 'branch', pot: '#e6e4df' }
        ]}
      ],
      cabinet: [
        { name: 'Handleless White', door: 'slab', color: '#f4f4f2', handle: 'none', counter: '#f4f4f2', counterType: 'stone', backsplash: { type: 'slab', color: '#f4f4f2' }, upper: 'none', hood: 'none', appliance: 'panel', tall: true },
        { name: 'Bone Matte', door: 'slab', color: '#e6e1d7', handle: 'none', counter: '#ebe6dc', counterType: 'stone', backsplash: { type: 'slab', color: '#ebe6dc' }, upper: 'cabinet', upperColor: '#e6e1d7', hood: 'none', appliance: 'panel' },
        { name: 'Pale Maple Slab', door: 'flat-wood', color: '#e2d3b8', handle: 'none', counter: '#f4f4f2', counterType: 'stone', backsplash: { type: 'slab', color: '#f1f0ec' }, upper: 'none', hood: 'none', appliance: 'panel', tall: true },
        { name: 'Soft Grey Monolith', door: 'slab', color: '#cfcdc8', handle: 'none', counter: '#cfcdc8', counterType: 'concrete', backsplash: { type: 'slab', color: '#dcdad5' }, upper: 'cabinet', upperColor: '#dcdad5', hood: 'none', appliance: 'panel' }
      ],
      dining: [
        { name: 'White Table & Simple Chairs', table: 'rect', top: '#f4f4f2', leg: '#f4f4f2', chairs: 'simple', chairColor: '#f4f4f2', seatColor: '#f4f4f2' },
        { name: 'Maple & Black Frame', table: 'rect', top: '#e2d3b8', leg: '#3a3a38', thin: true, chairs: 'simple', chairColor: '#3a3a38', seatColor: '#3a3a38' },
        { name: 'Round Bone & Ghost', table: 'round', top: '#e6e1d7', leg: '#e6e1d7', chairs: 'ghost', chairColor: '#eef2f3', seatColor: '#eef2f3' },
        { name: 'Grey Slab & Bench', table: 'rect', top: '#cfcdc8', leg: '#cfcdc8', chairs: 'bench', chairColor: '#cfcdc8', seatColor: '#cfcdc8', minimal: true }
      ],
      kitchenOther: [
        { name: 'Single Pendant', items: [
          { type: 'pendant', kind: 'globe', color: '#e6e4df', glass: '#ffffff' }
        ]},
        { name: 'Linear Light & Vase', items: [
          { type: 'pendant', kind: 'linear', color: '#3a3a38' },
          { type: 'tableDecor', kind: 'vase', color: '#f1f0ec' }
        ]},
        { name: 'Bowl & Branch', items: [
          { type: 'pendant', kind: 'cone', color: '#f1f0ec' },
          { type: 'tableDecor', kind: 'bowl', color: '#e2d3b8' },
          { type: 'plant', kind: 'branch', pot: '#e6e4df' }
        ]},
        { name: 'Bare Essentials', items: [
          { type: 'pendant', kind: 'dome', color: '#3a3a38' },
          { type: 'rug', kind: 'solid', base: '#e3e0d8', accent: '#d8d4cb' }
        ]}
      ],
      bed: [
        { name: 'Low White Platform', headboard: 'none', frame: 'platform', frameColor: '#f1f0ec', duvet: '#f7f7f5', sheet: '#e6e4df', pillows: ['#ffffff', '#f1f0ec'], throw: null },
        { name: 'Maple Simple Bed', headboard: 'panel', hbColor: '#e2d3b8', frame: 'platform', frameColor: '#e2d3b8', duvet: '#f1f0ec', sheet: '#e2dccf', pillows: ['#ffffff', '#e2dccf'], throw: null },
        { name: 'Grey Upholstered Low', headboard: 'panel', hbColor: '#c9c6bf', frame: 'platform', frameColor: '#c9c6bf', duvet: '#e6e4df', sheet: '#f7f7f5', pillows: ['#f7f7f5', '#d9d8d3'], throw: null },
        { name: 'Charcoal Frame', headboard: 'panel', hbColor: '#3a3a38', frame: 'legs', frameColor: '#3a3a38', legColor: '#3a3a38', duvet: '#f7f7f5', sheet: '#d9d8d3', pillows: ['#ffffff', '#f7f7f5'], throw: '#3a3a38' }
      ],
      bedroomOther: [
        { name: 'Floating Ledge', items: [
          { type: 'nightstand', kind: 'floating', color: '#f1f0ec', lamp: null }
        ]},
        { name: 'One Lamp', items: [
          { type: 'nightstand', kind: 'cube', color: '#e2d3b8', lamp: { kind: 'globe', shade: '#ffffff', base: '#e2d3b8' }, single: true },
          { type: 'rug', kind: 'solid', base: '#e3e0d8', accent: '#d8d4cb' }
        ]},
        { name: 'Wardrobe Wall', items: [
          { type: 'nightstand', kind: 'floating', color: '#e6e1d7', lamp: { kind: 'dome', shade: '#f7f7f5', base: '#3a3a38' } },
          { type: 'dresser', kind: 'slab', color: '#f1f0ec', handle: null }
        ]},
        { name: 'Branch & Line', items: [
          { type: 'nightstand', kind: 'cube', color: '#3a3a38', lamp: null },
          { type: 'art', kind: 'line', colors: ['#3a3a38'], frame: '#f1f0ec' },
          { type: 'plant', kind: 'branch', pot: '#e6e4df' }
        ]}
      ],
      fixtures: [
        { name: 'White Box Tub & Wall WC', tub: 'rect', tubColor: '#f7f7f5', toilet: 'wallhung', toiletColor: '#f7f7f5', metal: '#c0c0c0' },
        { name: 'Pure Oval & Rimless', tub: 'oval', tubColor: '#fafaf8', toilet: 'wallhung', toiletColor: '#fafaf8', metal: '#3a3a38' },
        { name: 'Microcement Built-in', tub: 'alcove', tubColor: '#dcdad5', inner: '#f1f0ec', toilet: 'wallhung', toiletColor: '#f7f7f5', metal: '#c0c0c0' },
        { name: 'Bone Stone Set', tub: 'rect', tubColor: '#e6e1d7', toilet: 'onepiece', toiletColor: '#f4f2ed', metal: '#c0c0c0' }
      ],
      bathOther: [
        { name: 'Floating White Basin', items: [
          { type: 'vanity', kind: 'floating', color: '#f4f4f2', top: '#f4f4f2', sink: 'undermount', metal: '#c0c0c0' },
          { type: 'mirror', kind: 'rect', frame: null }
        ]},
        { name: 'Maple Ledge', items: [
          { type: 'vanity', kind: 'floating', color: '#e2d3b8', top: '#f4f4f2', sink: 'vessel', metal: '#3a3a38' },
          { type: 'mirror', kind: 'round', frame: null },
          { type: 'towel', rack: 'bar', color: '#f4f4f2', metal: '#3a3a38' }
        ]},
        { name: 'Grey Monolith', items: [
          { type: 'vanity', kind: 'plinth', color: '#cfcdc8', top: '#cfcdc8', sink: 'undermount', metal: '#c0c0c0' },
          { type: 'mirror', kind: 'pill', frame: null }
        ]},
        { name: 'Bone & Branch', items: [
          { type: 'vanity', kind: 'floating', color: '#e6e1d7', top: '#ebe6dc', sink: 'vessel', metal: '#c0c0c0' },
          { type: 'mirror', kind: 'backlit', frame: null },
          { type: 'plant', kind: 'branch', pot: '#e6e4df' }
        ]}
      ]
    },

    /* =============================== JAPANDI ============================== */
    {
      id: 'japandi', name: 'Japandi',
      tagline: 'Wabi-sabi meets hygge.',
      description: 'Japanese restraint and Scandinavian warmth: low-profile oak, washi paper, linen, stone and muted earthy tones.',
      keywords: ['Low profile', 'Natural materials', 'Muted earth'],
      swatch: ['#e8e1d4', '#b49a78', '#6f6a5f', '#3d3a35'],
      env: { window: 'shoji', frame: '#8a7258', curtains: null, ceiling: 'slats', ceilColor: '#efe9df', beamColor: '#b49a78', baseboard: '#b49a78', light: 'rgba(255,240,215,0.10)' },
      walls: [
        { name: 'Warm Clay Plaster', type: 'plaster', base: '#e3dace', accent: '#d6cab9' },
        { name: 'Oak Slat Screen', type: 'slats', base: '#b49a78', accent: '#9a8162', w: 10, gap: true },
        { name: 'Seigaiha Wave Print', type: 'pattern', motif: 'waves', base: '#ece6db', accent: '#cbbfa9', size: 48 },
        { name: 'Grasscloth Linen', type: 'grasscloth', base: '#d9cfbd', accent: '#c7bba6' },
        { name: 'Charcoal Sumi', type: 'plaster', base: '#5c5952', accent: '#4f4c46' }
      ],
      bathWalls: [
        { name: 'Hinoki Wood Panel', type: 'shiplap', base: '#d9bf98', line: '#c4a982', vary: 0.04, vertical: true },
        { name: 'Grey Stone Tile', type: 'tile', base: '#8f8a80', grout: '#7d786f', w: 80, h: 40, offset: true, vary: 0.05 },
        { name: 'Clay Microcement', type: 'plaster', base: '#d8cbb8', accent: '#cbbda8' },
        { name: 'Sand Kit-Kat Tile', type: 'tile', base: '#e3d8c6', grout: '#d2c6b1', w: 10, h: 60 }
      ],
      floors: [
        { name: 'Natural Oak Planks', type: 'planks', base: '#bfa07a', vary: 0.05, w: 40 },
        { name: 'Tatami Mats', type: 'tatami', base: '#c9be8f', accent: '#3d3a35' },
        { name: 'Smoked Oak', type: 'planks', base: '#7f6a52', vary: 0.06, w: 40 },
        { name: 'Grey Limestone', type: 'tile', base: '#b5afa3', grout: '#a39d91', size: 110 }
      ],
      bathFloors: [
        { name: 'River Stone', type: 'stone', base: '#9a958a', accent: '#878276', vary: 0.08 },
        { name: 'Hinoki Duckboard', type: 'planks', base: '#d9bf98', vary: 0.05, w: 20 },
        { name: 'Charcoal Slate', type: 'tile', base: '#5c5952', grout: '#4a4742', size: 90 },
        { name: 'Sand Terrazzo', type: 'terrazzo', base: '#ddd3c2', chips: ['#8f8a80', '#b49a78', '#f3eee5'] }
      ],
      sofa: [
        { name: 'Low Oak-Frame Sofa', fabric: '#d8cfbf', frame: '#a6896a', arms: 'wood', back: 'low', legs: 'wood-frame', low: true, seatCushions: 2, pillows: ['#6f6a5f', '#b49a78'] },
        { name: 'Charcoal Linen Low Sofa', fabric: '#5c5952', frame: '#b49a78', arms: 'square', back: 'low', legs: 'block', low: true, seatCushions: 3, pillows: ['#e8e1d4'] },
        { name: 'Sand Boucle Lounger', fabric: '#e3dace', boucle: true, frame: '#8a7258', arms: 'round', back: 'low', legs: 'plinth', low: true, seatCushions: 1, pillows: ['#a39a86'] },
        { name: 'Slatted Daybed', fabric: '#cbbfa9', frame: '#7f6a52', arms: 'none', back: 'cushions', legs: 'wood-frame', low: true, seatCushions: 2, pillows: ['#e8e1d4', '#3d3a35'] }
      ],
      livingOther: [
        { name: 'Paper Lantern & Bonsai', items: [
          { type: 'rug', kind: 'solid', base: '#cfc4b0', accent: '#bdb19b' },
          { type: 'coffeeTable', kind: 'low', top: '#a6896a', leg: '#a6896a' },
          { type: 'floorLamp', kind: 'paper', shade: '#f4efe4', metal: '#8a7258' },
          { type: 'plant', kind: 'bonsai', pot: '#5c5952' },
          { type: 'art', kind: 'ink', colors: ['#3d3a35'], frame: '#b49a78' }
        ]},
        { name: 'Stone & Linen', items: [
          { type: 'rug', kind: 'border', base: '#d9cfbd', accent: '#6f6a5f' },
          { type: 'coffeeTable', kind: 'drum', top: '#8f8a80', leg: '#8f8a80' },
          { type: 'armchair', kind: 'low', fabric: '#d8cfbf', frame: '#7f6a52' },
          { type: 'plant', kind: 'branch', pot: '#3d3a35' },
          { type: 'art', kind: 'scroll', colors: ['#3d3a35', '#e8e1d4'], frame: '#8a7258' }
        ]},
        { name: 'Zen Shelf', items: [
          { type: 'rug', kind: 'stripe', base: '#e3dace', accent: '#c7bba6' },
          { type: 'coffeeTable', kind: 'low', top: '#7f6a52', leg: '#7f6a52' },
          { type: 'shelf', kind: 'open-cube', color: '#b49a78' },
          { type: 'floorLamp', kind: 'paper', shade: '#f4efe4', metal: '#3d3a35' },
          { type: 'plant', kind: 'snake', pot: '#cbbfa9' }
        ]},
        { name: 'Tea Ceremony', items: [
          { type: 'rug', kind: 'jute', base: '#c2b292', accent: '#ad9d7d' },
          { type: 'coffeeTable', kind: 'low', top: '#3d3a35', leg: '#3d3a35' },
          { type: 'pouf', color: '#a39a86', zabuton: true },
          { type: 'sideTable', kind: 'stool', color: '#b49a78' },
          { type: 'plant', kind: 'bonsai', pot: '#8f8a80' },
          { type: 'art', kind: 'ink', colors: ['#3d3a35'], frame: '#3d3a35' }
        ]}
      ],
      cabinet: [
        { name: 'Oak Slab & Stone', door: 'flat-wood', color: '#b49a78', handle: 'none', counter: '#8f8a80', counterType: 'stone', backsplash: { type: 'slab', color: '#8f8a80' }, upper: 'open', upperColor: '#a6896a', hood: 'plaster', hoodColor: '#e3dace', appliance: 'panel' },
        { name: 'Charcoal & Oak', door: 'slab', color: '#4f4c46', upperColor: '#b49a78', handle: 'none', counter: '#bfa07a', counterType: 'wood', backsplash: { type: 'grid', color: '#e3d8c6', grout: '#d2c6b1' }, upper: 'cabinet', hood: 'plaster', hoodColor: '#d8cbb8', appliance: 'black' },
        { name: 'Washi-Front Cabinets', door: 'shoji', color: '#a6896a', handle: 'none', counter: '#e3dace', counterType: 'stone', backsplash: { type: 'slab', color: '#e3dace' }, upper: 'cabinet', hood: 'wood', hoodColor: '#a6896a', appliance: 'panel' },
        { name: 'Smoked Oak Reeded', door: 'reeded', color: '#7f6a52', handle: 'bar', handleColor: '#3d3a35', counter: '#d8cbb8', counterType: 'concrete', backsplash: { type: 'zellige', color: '#d8cbb8', grout: '#c7b9a3' }, upper: 'open', upperColor: '#7f6a52', hood: 'plaster', hoodColor: '#d8cbb8', appliance: 'black' }
      ],
      dining: [
        { name: 'Low Oak Table & Zabuton', table: 'low', top: '#a6896a', leg: '#a6896a', chairs: 'cushion', chairColor: '#6f6a5f', seatColor: '#a39a86' },
        { name: 'Oak Table & Wishbone', table: 'rect', top: '#bfa07a', leg: '#bfa07a', chairs: 'wishbone', chairColor: '#7f6a52', seatColor: '#d8cfbf' },
        { name: 'Round Ash & Charcoal Chairs', table: 'round', top: '#d2bc98', leg: '#d2bc98', chairs: 'simple', chairColor: '#3d3a35', seatColor: '#3d3a35' },
        { name: 'Smoked Oak & Bench', table: 'rect', top: '#7f6a52', leg: '#7f6a52', chairs: 'bench', chairColor: '#7f6a52', seatColor: '#7f6a52', cushion: '#cbbfa9' }
      ],
      kitchenOther: [
        { name: 'Washi Paper Lantern', items: [
          { type: 'pendant', kind: 'paper', color: '#f4efe4' },
          { type: 'rug', kind: 'solid', base: '#cfc4b0', accent: '#bdb19b' },
          { type: 'tableDecor', kind: 'teaset', color: '#5c5952' },
          { type: 'plant', kind: 'bonsai', pot: '#5c5952' }
        ]},
        { name: 'Oak Dome Pendant', items: [
          { type: 'pendant', kind: 'dome', color: '#a6896a' },
          { type: 'art', kind: 'ink', colors: ['#3d3a35'], frame: '#b49a78', wall: 'left' },
          { type: 'tableDecor', kind: 'vase', color: '#8f8a80' }
        ]},
        { name: 'Ceramic Cone Duo', items: [
          { type: 'pendant', kind: 'cone', color: '#d8cbb8' },
          { type: 'sideboard', kind: 'low', color: '#7f6a52', handle: null },
          { type: 'plant', kind: 'branch', pot: '#3d3a35' },
          { type: 'tableDecor', kind: 'bowl', color: '#5c5952' }
        ]},
        { name: 'Ikebana Corner', items: [
          { type: 'pendant', kind: 'paper', color: '#e8e1d4' },
          { type: 'shelf', kind: 'floating', color: '#b49a78', wall: 'left' },
          { type: 'plant', kind: 'snake', pot: '#cbbfa9' },
          { type: 'tableDecor', kind: 'ikebana', color: '#3d3a35' }
        ]}
      ],
      bed: [
        { name: 'Low Oak Platform', headboard: 'low', hbColor: '#a6896a', frame: 'low', frameColor: '#a6896a', duvet: '#e8e1d4', sheet: '#b8ad98', pillows: ['#f4efe4', '#6f6a5f'], throw: '#6f6a5f' },
        { name: 'Futon on Tatami', headboard: 'none', frame: 'futon', frameColor: '#c9be8f', duvet: '#d8cfbf', sheet: '#f4efe4', pillows: ['#f4efe4', '#a39a86'], throw: '#3d3a35' },
        { name: 'Smoked Oak Slat Bed', headboard: 'slats', hbColor: '#7f6a52', frame: 'low', frameColor: '#7f6a52', duvet: '#cbbfa9', sheet: '#e8e1d4', pillows: ['#e8e1d4', '#5c5952'], throw: '#e8e1d4' },
        { name: 'Linen Upholstered Low', headboard: 'panel', hbColor: '#cbbfa9', frame: 'low', frameColor: '#b49a78', duvet: '#5c5952', sheet: '#e3dace', pillows: ['#e3dace', '#b49a78'], throw: '#b49a78' }
      ],
      bedroomOther: [
        { name: 'Paper Lamp Bedside', items: [
          { type: 'nightstand', kind: 'low', color: '#a6896a', lamp: { kind: 'paper', shade: '#f4efe4', base: '#a6896a' } },
          { type: 'rug', kind: 'solid', base: '#cfc4b0', accent: '#bdb19b' },
          { type: 'art', kind: 'ink', colors: ['#3d3a35'], frame: '#b49a78' },
          { type: 'plant', kind: 'bonsai', pot: '#5c5952' }
        ]},
        { name: 'Stone & Oak', items: [
          { type: 'nightstand', kind: 'round', color: '#8f8a80', lamp: { kind: 'mushroom', shade: '#e8e1d4', base: '#e8e1d4' } },
          { type: 'bench', kind: 'slat', color: '#a6896a' },
          { type: 'art', kind: 'scroll', colors: ['#3d3a35', '#e8e1d4'], frame: '#8a7258' },
          { type: 'plant', kind: 'branch', pot: '#3d3a35' }
        ]},
        { name: 'Tansu Chest', items: [
          { type: 'nightstand', kind: 'low', color: '#7f6a52', lamp: { kind: 'paper', shade: '#efe9df', base: '#3d3a35' } },
          { type: 'dresser', kind: 'low', color: '#7f6a52', handle: '#3d3a35' },
          { type: 'rug', kind: 'stripe', base: '#e3dace', accent: '#c7bba6' },
          { type: 'plant', kind: 'snake', pot: '#cbbfa9' }
        ]},
        { name: 'Linen Calm', items: [
          { type: 'nightstand', kind: 'stool', color: '#b49a78', lamp: { kind: 'globe', shade: '#f4efe4', base: '#b49a78' } },
          { type: 'armchair', kind: 'low', fabric: '#cbbfa9', frame: '#7f6a52' },
          { type: 'rug', kind: 'jute', base: '#c2b292', accent: '#ad9d7d' },
          { type: 'art', kind: 'ink', colors: ['#3d3a35'], frame: '#3d3a35' }
        ]}
      ],
      fixtures: [
        { name: 'Hinoki Soaking Tub', tub: 'soaking', tubColor: '#d9bf98', toilet: 'wallhung', toiletColor: '#f4f1ea', metal: '#3d3a35' },
        { name: 'Stone Ofuro', tub: 'soaking', tubColor: '#8f8a80', stone: true, toilet: 'onepiece', toiletColor: '#f4f1ea', metal: '#3d3a35' },
        { name: 'Clay Oval & Wall WC', tub: 'oval', tubColor: '#d8cbb8', inner: '#f3eee5', toilet: 'wallhung', toiletColor: '#f3eee5', metal: '#8a7258' },
        { name: 'Charcoal Stone Tub', tub: 'rect', tubColor: '#5c5952', inner: '#e8e1d4', toilet: 'wallhung', toiletColor: '#f3eee5', metal: '#3d3a35' }
      ],
      bathOther: [
        { name: 'Oak Floating Vanity', items: [
          { type: 'vanity', kind: 'floating', color: '#b49a78', top: '#8f8a80', sink: 'vessel', metal: '#3d3a35' },
          { type: 'mirror', kind: 'round', frame: '#3d3a35' },
          { type: 'towel', rack: 'ladder', color: '#e8e1d4', metal: '#a6896a' },
          { type: 'plant', kind: 'bonsai', pot: '#5c5952' }
        ]},
        { name: 'Stone Basin & Stool', items: [
          { type: 'vanity', kind: 'wood', color: '#7f6a52', top: '#7f6a52', sink: 'vessel', metal: '#3d3a35', stoneSink: true },
          { type: 'mirror', kind: 'pill', frame: '#7f6a52' },
          { type: 'stool', color: '#d9bf98' },
          { type: 'bathRug', kind: 'solid', color: '#a39a86' }
        ]},
        { name: 'Hinoki Spa', items: [
          { type: 'vanity', kind: 'wood', color: '#d9bf98', top: '#d9bf98', sink: 'vessel', metal: '#8a7258' },
          { type: 'mirror', kind: 'rect', frame: '#d9bf98' },
          { type: 'plant', kind: 'snake', pot: '#cbbfa9' },
          { type: 'towel', rack: 'bar', color: '#cbbfa9', metal: '#3d3a35' }
        ]},
        { name: 'Charcoal & Linen', items: [
          { type: 'vanity', kind: 'floating', color: '#4f4c46', top: '#e3dace', sink: 'vessel', metal: '#b49a78' },
          { type: 'mirror', kind: 'round', frame: '#b49a78' },
          { type: 'bathRug', kind: 'stripe', color: '#e3dace', accent: '#6f6a5f' },
          { type: 'plant', kind: 'branch', pot: '#3d3a35' }
        ]}
      ]
    }
  ];

  /* ---------------------------------------------------------------------
     Index & assign ids
     ------------------------------------------------------------------- */
  var LIST_KEYS = ['walls', 'bathWalls', 'floors', 'bathFloors', 'sofa', 'livingOther', 'cabinet', 'dining', 'kitchenOther', 'bed', 'bedroomOther', 'fixtures', 'bathOther'];
  var styleIndex = {};
  STYLES.forEach(function (style) {
    styleIndex[style.id] = style;
    LIST_KEYS.forEach(function (key) {
      (style[key] || []).forEach(function (opt, i) { opt.id = style.id + '-' + key + '-' + (i + 1); });
    });
  });
  var roomIndex = {};
  ROOMS.forEach(function (r) { roomIndex[r.id] = r; });

  function getStyle(id) { return styleIndex[id] || null; }
  function getRoom(id) { return roomIndex[id] || null; }
  function getCategory(roomId, catId) {
    var room = getRoom(roomId);
    if (!room) return null;
    for (var i = 0; i < room.categories.length; i++) if (room.categories[i].id === catId) return room.categories[i];
    return null;
  }
  function getOptions(styleId, roomId, catId) {
    var style = getStyle(styleId), cat = getCategory(roomId, catId);
    if (!style || !cat) return [];
    return style[cat.list] || [];
  }
  function getOption(styleId, roomId, catId, optId) {
    var opts = getOptions(styleId, roomId, catId);
    for (var i = 0; i < opts.length; i++) if (opts[i].id === optId) return opts[i];
    return null;
  }
  /** Returns a valid option (falls back to the first option of that style). */
  function resolveOption(styleId, roomId, catId, optId) {
    return getOption(styleId, roomId, catId, optId) || getOptions(styleId, roomId, catId)[0] || null;
  }
  function defaultSelections(styleId, roomId) {
    var room = getRoom(roomId), sel = {};
    if (!room) return sel;
    room.categories.forEach(function (cat) {
      var opts = getOptions(styleId, roomId, cat.id);
      if (opts.length) sel[cat.id] = opts[0].id;
    });
    return sel;
  }
  function defaultHouse(styleId) {
    var house = {};
    ROOMS.forEach(function (r) { house[r.id] = { style: styleId, selections: defaultSelections(styleId, r.id) }; });
    return house;
  }

  Macha.Data = {
    STYLES: STYLES,
    ROOMS: ROOMS,
    getStyle: getStyle,
    getRoom: getRoom,
    getCategory: getCategory,
    getOptions: getOptions,
    getOption: getOption,
    resolveOption: resolveOption,
    defaultSelections: defaultSelections,
    defaultHouse: defaultHouse
  };
})();
