// Generates a 100% native WordPress Elementor (v0.4 Flexbox Container) template JSON
// Every section uses proper Elementor Flexbox container alignment (content_width: full on columns,
// explicit flex_direction, flex_wrap, boxed widths) and native Elementor Core widgets.

export interface ElementorNode {
  id: string;
  elType: 'container' | 'widget';
  isInner?: boolean;
  widgetType?: string;
  settings: Record<string, unknown>;
  elements: ElementorNode[];
}

export interface ElementorTemplateExport {
  version: string;
  title: string;
  type: 'page';
  content: ElementorNode[];
  page_settings: Record<string, unknown>;
}

let idCounter = 2000;
function uid(prefix = 'el'): string {
  idCounter += 1;
  return `${prefix}${idCounter.toString(16)}`;
}

const IMG = {
  logo: '/wp-content/uploads/dl-countertops-logo.webp',
  calacatta: '/wp-content/uploads/dl-calacatta-kitchen.jpg',
  neroBath: '/wp-content/uploads/dl-nero-marquina-bath.jpg',
  tajQuartzite: '/wp-content/uploads/dl-taj-mahal-quartzite.jpg',
  slabGallery: '/wp-content/uploads/dl-stone-slab-gallery.jpg',
  graniteDetail: '/wp-content/uploads/dl-granite-detail.jpg',
  porcelainMonolith: '/wp-content/uploads/dl-porcelain-monolith.jpg',
};

function makeHeading(
  title: string,
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'p' = 'h2',
  color = '#121212',
  fontFamily = 'Cormorant Garamond',
  fontSizeDesktop = 48,
  fontSizeMobile = 32,
  fontWeight = '600',
  extra: Record<string, unknown> = {}
): ElementorNode {
  return {
    id: uid('hd'),
    elType: 'widget',
    widgetType: 'heading',
    settings: {
      title,
      header_size: tag,
      title_color: color,
      typography_typography: 'custom',
      typography_font_family: fontFamily,
      typography_font_size: { unit: 'px', size: fontSizeDesktop },
      typography_font_size_mobile: { unit: 'px', size: fontSizeMobile },
      typography_font_weight: fontWeight,
      typography_line_height: { unit: 'em', size: 1.12 },
      ...extra,
    },
    elements: [],
  };
}

function makeText(
  html: string,
  color = '#5C5954',
  fontSize = 16,
  extra: Record<string, unknown> = {}
): ElementorNode {
  return {
    id: uid('tx'),
    elType: 'widget',
    widgetType: 'text-editor',
    settings: {
      editor: html,
      text_color: color,
      typography_typography: 'custom',
      typography_font_family: 'Jost',
      typography_font_size: { unit: 'px', size: fontSize },
      typography_font_weight: '300',
      typography_line_height: { unit: 'em', size: 1.7 },
      ...extra,
    },
    elements: [],
  };
}

function makeButton(
  text: string,
  linkUrl: string,
  variant: 'gold' | 'dark' | 'ghost' | 'nav-link',
  extra: Record<string, unknown> = {}
): ElementorNode {
  if (variant === 'nav-link') {
    return {
      id: uid('nv'),
      elType: 'widget',
      widgetType: 'button',
      settings: {
        text,
        link: { url: linkUrl, is_external: false, nofollow: false },
        typography_typography: 'custom',
        typography_font_family: 'Jost',
        typography_font_size: { unit: 'px', size: 12 },
        typography_font_weight: '400',
        typography_text_transform: 'uppercase',
        typography_letter_spacing: { unit: 'px', size: 1.8 },
        button_text_color: '#F8F6F2',
        button_background_hover_color: 'transparent',
        button_hover_color: '#E6C77A',
        background_background: 'classic',
        background_color: 'transparent',
        text_padding: {
          unit: 'px',
          top: '6',
          right: '4',
          bottom: '6',
          left: '4',
          isLinked: false,
        },
        ...extra,
      },
      elements: [],
    };
  }

  const isGold = variant === 'gold';
  const isDark = variant === 'dark';

  return {
    id: uid('bt'),
    elType: 'widget',
    widgetType: 'button',
    settings: {
      text,
      link: { url: linkUrl, is_external: false, nofollow: false },
      typography_typography: 'custom',
      typography_font_family: 'Jost',
      typography_font_size: { unit: 'px', size: 12 },
      typography_font_weight: '500',
      typography_text_transform: 'uppercase',
      typography_letter_spacing: { unit: 'px', size: 2 },
      button_text_color: isGold ? '#0B0B0B' : '#F8F6F2',
      button_hover_color: isGold ? '#0B0B0B' : '#0B0B0B',
      button_background_hover_color: '#E6C77A',
      background_background: isGold ? 'gradient' : 'classic',
      background_color: isGold ? '#E6C77A' : isDark ? '#0B0B0B' : 'transparent',
      ...(isGold
        ? {
            background_color_b: '#8A6A1F',
            background_gradient_angle: { unit: 'deg', size: 135 },
          }
        : {}),
      border_border: variant === 'ghost' ? 'solid' : 'none',
      ...(variant === 'ghost'
        ? {
            border_width: {
              unit: 'px',
              top: '1',
              right: '1',
              bottom: '1',
              left: '1',
              isLinked: true,
            },
            border_color: '#C9A24B',
          }
        : {}),
      border_radius: {
        unit: 'px',
        top: '999',
        right: '999',
        bottom: '999',
        left: '999',
        isLinked: true,
      },
      text_padding: {
        unit: 'px',
        top: '15',
        right: '30',
        bottom: '15',
        left: '30',
        isLinked: false,
      },
      ...extra,
    },
    elements: [],
  };
}

function makeImage(
  url: string,
  alt: string,
  radius = 16,
  extra: Record<string, unknown> = {}
): ElementorNode {
  return {
    id: uid('im'),
    elType: 'widget',
    widgetType: 'image',
    settings: {
      image: { url, id: '', alt },
      image_size: 'full',
      image_border_radius: {
        unit: 'px',
        top: String(radius),
        right: String(radius),
        bottom: String(radius),
        left: String(radius),
        isLinked: true,
      },
      object_fit: 'cover',
      ...extra,
    },
    elements: [],
  };
}

function makeDivider(color = '#C9A24B', widthPx = 64, align = 'left'): ElementorNode {
  return {
    id: uid('dv'),
    elType: 'widget',
    widgetType: 'divider',
    settings: {
      width: { unit: 'px', size: widthPx },
      align,
      color,
      weight: { unit: 'px', size: 1 },
      gap: { unit: 'px', size: 6 },
    },
    elements: [],
  };
}

function makeIconList(
  items: { text: string; url?: string }[],
  iconColor = '#C9A24B',
  textColor = '#F8F6F2',
  fontSize = 14
): ElementorNode {
  return {
    id: uid('il'),
    elType: 'widget',
    widgetType: 'icon-list',
    settings: {
      icon_list: items.map((it) => ({
        _id: uid('li'),
        text: it.text,
        selected_icon: { value: 'fas fa-minus', library: 'fa-solid' },
        ...(it.url
          ? { link: { url: it.url, is_external: false, nofollow: false } }
          : {}),
      })),
      space_between: { unit: 'px', size: 10 },
      icon_color: iconColor,
      icon_size: { unit: 'px', size: 10 },
      text_color: textColor,
      text_color_hover: '#E6C77A',
      text_indent: { unit: 'px', size: 10 },
      icon_typography_typography: 'custom',
      icon_typography_font_family: 'Jost',
      icon_typography_font_size: { unit: 'px', size: fontSize },
      icon_typography_font_weight: '300',
    },
    elements: [],
  };
}

function makeColumn(
  widthDesktop: number,
  elements: ElementorNode[],
  extraSettings: Record<string, unknown> = {}
): ElementorNode {
  return {
    id: uid('col'),
    elType: 'container',
    isInner: true,
    settings: {
      content_width: 'full',
      width: { unit: '%', size: widthDesktop },
      width_tablet: { unit: '%', size: widthDesktop >= 45 ? 100 : 50 },
      width_mobile: { unit: '%', size: 100 },
      flex_direction: 'column',
      flex_gap: { unit: 'px', size: 16 },
      padding: { unit: 'px', top: '0', right: '0', bottom: '0', left: '0', isLinked: true },
      ...extraSettings,
    },
    elements,
  };
}

export const ELEMENTOR_GLOBAL_CSS = `/* DL Countertops LLC — Optional Global Enhancements
   Paste into WordPress Appearance -> Customize -> Additional CSS */
@import url('https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@300;400;500;600&display=swap');

html { scroll-behavior: smooth; }
.dl-sticky-header {
  position: sticky;
  top: 0;
  z-index: 999;
  backdrop-filter: blur(12px);
}
.dl-collection-panel {
  transition: width 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s ease;
}
@media (min-width: 1025px) {
  .dl-collection-row:hover .dl-collection-panel { width: 13%; }
  .dl-collection-row .dl-collection-panel:hover { width: 35% !important; }
}`;

export function buildElementorPageTemplate(): ElementorTemplateExport {
  idCounter = 2000;

  // 0. TOP BAR NAVIGATION (100% Native Elementor Container + Heading + Buttons)
  const headerSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      css_classes: 'dl-sticky-header',
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 1360 },
      flex_direction: 'row',
      flex_justify_content: 'space-between',
      flex_align_items: 'center',
      flex_wrap: 'nowrap',
      flex_gap: { unit: 'px', size: 24 },
      background_background: 'classic',
      background_color: 'rgba(11, 11, 11, 0.94)',
      border_border: 'solid',
      border_width: { unit: 'px', top: '0', right: '0', bottom: '1', left: '0', isLinked: false },
      border_color: 'rgba(201, 162, 75, 0.22)',
      padding: { unit: 'px', top: '16', right: '24', bottom: '16', left: '24', isLinked: false },
    },
    elements: [
      makeColumn(
        28,
        [
          makeHeading('DL COUNTERTOPS', 'h4', '#FFFFFF', 'Cormorant Garamond', 22, 18, '600', {
            link: { url: '#hero-section' },
            typography_letter_spacing: { unit: 'px', size: 2.5 },
          }),
        ],
        {
          width_tablet: { unit: '%', size: 50 },
          width_mobile: { unit: '%', size: 55 },
          flex_justify_content: 'center',
        }
      ),
      makeColumn(
        48,
        [
          makeButton('Materials', '#materials-section', 'nav-link'),
          makeButton('Gallery', '#projects-section', 'nav-link'),
          makeButton('Services', '#services-section', 'nav-link'),
          makeButton('About', '#about-section', 'nav-link'),
          makeButton('Contact', '#quote-section', 'nav-link'),
        ],
        {
          flex_direction: 'row',
          flex_justify_content: 'center',
          flex_align_items: 'center',
          flex_gap: { unit: 'px', size: 22 },
          hide_tablet: 'hidden-tablet',
          hide_mobile: 'hidden-mobile',
        }
      ),
      makeColumn(
        24,
        [
          makeButton('Get a Free Quote', '#quote-section', 'ghost', {
            align: 'right',
            text_padding: { unit: 'px', top: '10', right: '22', bottom: '10', left: '22', isLinked: false },
          }),
        ],
        {
          width_tablet: { unit: '%', size: 50 },
          width_mobile: { unit: '%', size: 45 },
          flex_align_items: 'flex-end',
        }
      ),
    ],
  };

  // 1. HERO SECTION (100% Native Background Slideshow + Ken Burns + Native Overlay + Native Widgets)
  const heroSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      _element_id: 'hero-section',
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 1280 },
      min_height: { unit: 'vh', size: 92 },
      flex_direction: 'column',
      flex_justify_content: 'space-between',
      flex_align_items: 'stretch',
      padding: { unit: 'px', top: '96', right: '24', bottom: '36', left: '24', isLinked: false },
      padding_mobile: { unit: 'px', top: '64', right: '20', bottom: '28', left: '20', isLinked: false },
      background_background: 'slideshow',
      background_slideshow_gallery: [
        { id: '', url: IMG.calacatta },
        { id: '', url: IMG.neroBath },
        { id: '', url: IMG.tajQuartzite },
        { id: '', url: IMG.slabGallery },
      ],
      background_slideshow_loop: 'yes',
      background_slideshow_slide_duration: 6000,
      background_slideshow_slide_transition: 'fade',
      background_slideshow_transition_duration: 1000,
      background_slideshow_ken_burns: 'yes',
      background_slideshow_ken_burns_zoom_direction: 'in',
      background_overlay_background: 'gradient',
      background_overlay_color: 'rgba(11, 11, 11, 0.82)',
      background_overlay_color_b: 'rgba(11, 11, 11, 0.35)',
      background_overlay_gradient_angle: { unit: 'deg', size: 115 },
      background_overlay_opacity: { unit: 'px', size: 1 },
    },
    elements: [
      // Hero Main Copy Column
      {
        id: uid('hc'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          width: { unit: '%', size: 68 },
          width_tablet: { unit: '%', size: 85 },
          width_mobile: { unit: '%', size: 100 },
          flex_direction: 'column',
          flex_align_items: 'flex-start',
          flex_gap: { unit: 'px', size: 18 },
          padding: { unit: 'px', top: '48', right: '0', bottom: '48', left: '0', isLinked: false },
        },
        elements: [
          makeHeading('CALACATTA GOLD MARBLE', 'p', '#E6C77A', 'Jost', 12, 11, '500', {
            typography_letter_spacing: { unit: 'px', size: 3 },
          }),
          makeHeading('Where Stone Becomes Art', 'h1', '#FFFFFF', 'Cormorant Garamond', 68, 40, '600', {
            typography_line_height: { unit: 'em', size: 1.06 },
          }),
          makeText(
            '<p>Monumental bookmatched waterfall islands fabricated to millimeter architectural tolerances. Crafted in granite, marble, quartz, quartzite, and porcelain.</p>',
            'rgba(248, 246, 242, 0.88)',
            17
          ),
          {
            id: uid('hbtn'),
            elType: 'container',
            isInner: true,
            settings: {
              content_width: 'full',
              flex_direction: 'row',
              flex_wrap: 'wrap',
              flex_align_items: 'center',
              flex_gap: { unit: 'px', size: 16 },
              padding: { unit: 'px', top: '12', right: '0', bottom: '0', left: '0', isLinked: false },
            },
            elements: [
              makeButton('Request a Quote', '#quote-section', 'gold'),
              makeButton('View Our Work', '#projects-section', 'ghost'),
            ],
          },
        ],
      },
      // Bottom Glassmorphism Material Bar
      {
        id: uid('hb'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          flex_direction: 'row',
          flex_direction_mobile: 'column',
          flex_justify_content: 'space-between',
          flex_align_items: 'center',
          flex_gap: { unit: 'px', size: 12 },
          background_background: 'classic',
          background_color: 'rgba(18, 18, 18, 0.72)',
          border_border: 'solid',
          border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
          border_color: 'rgba(201, 162, 75, 0.30)',
          border_radius: { unit: 'px', top: '999', right: '999', bottom: '999', left: '999', isLinked: true },
          border_radius_mobile: { unit: 'px', top: '16', right: '16', bottom: '16', left: '16', isLinked: true },
          padding: { unit: 'px', top: '14', right: '28', bottom: '14', left: '28', isLinked: false },
        },
        elements: [
          makeHeading(
            'GRANITE  ·  MARBLE  ·  QUARTZ  ·  QUARTZITE  ·  PORCELAIN',
            'p',
            'rgba(248, 246, 242, 0.90)',
            'Jost',
            11,
            10,
            '400',
            { typography_letter_spacing: { unit: 'px', size: 2.4 } }
          ),
          makeButton('Scroll to Explore —', '#about-section', 'nav-link', {
            button_text_color: '#E6C77A',
          }),
        ],
      },
    ],
  };

  // 2. INTRO / BRAND STATEMENT (Split Layout with Offset Rounded Images)
  const brandStatementSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      _element_id: 'about-section',
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 1280 },
      flex_direction: 'row',
      flex_direction_tablet: 'column',
      flex_direction_mobile: 'column',
      flex_align_items: 'center',
      flex_gap: { unit: 'px', size: 64 },
      background_background: 'classic',
      background_color: '#F8F6F2',
      padding: { unit: 'px', top: '120', right: '24', bottom: '120', left: '24', isLinked: false },
      padding_mobile: { unit: 'px', top: '64', right: '20', bottom: '64', left: '20', isLinked: false },
    },
    elements: [
      // Left 50% Visual Offset Pair + Crest Plaque
      makeColumn(
        50,
        [
          {
            id: uid('off'),
            elType: 'container',
            isInner: true,
            settings: {
              content_width: 'full',
              flex_direction: 'row',
              flex_align_items: 'flex-start',
              flex_gap: { unit: 'px', size: 20 },
            },
            elements: [
              makeColumn(
                56,
                [
                  makeImage(
                    IMG.porcelainMonolith,
                    'Sculptural travertine and porcelain vanity monolith',
                    16
                  ),
                ],
                {
                  width_tablet: { unit: '%', size: 56 },
                  width_mobile: { unit: '%', size: 55 },
                  padding: { unit: 'px', top: '40', right: '0', bottom: '0', left: '0', isLinked: false },
                }
              ),
              makeColumn(
                44,
                [
                  makeImage(
                    IMG.graniteDetail,
                    'Mitered black and gold granite countertop edge',
                    16
                  ),
                  {
                    id: uid('lgc'),
                    elType: 'container',
                    isInner: true,
                    settings: {
                      content_width: 'full',
                      background_background: 'classic',
                      background_color: '#FFFFFF',
                      border_border: 'solid',
                      border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
                      border_color: '#E9E6E1',
                      border_radius: { unit: 'px', top: '16', right: '16', bottom: '16', left: '16', isLinked: true },
                      padding: { unit: 'px', top: '16', right: '16', bottom: '16', left: '16', isLinked: true },
                    },
                    elements: [
                      makeImage(IMG.logo, 'DL Countertops LLC Official Logo', 8),
                    ],
                  },
                ],
                {
                  width_tablet: { unit: '%', size: 44 },
                  width_mobile: { unit: '%', size: 45 },
                }
              ),
            ],
          },
        ]
      ),
      // Right 50% Editorial Copy
      makeColumn(
        50,
        [
          makeHeading('THE DL COUNTERTOPS EXPERIENCE', 'p', '#8A6A1F', 'Jost', 11, 11, '500', {
            typography_letter_spacing: { unit: 'px', size: 2.6 },
          }),
          makeHeading('Crafted in Stone. Designed for Life.', 'h2', '#121212', 'Cormorant Garamond', 54, 36, '600'),
          makeText(
            '<p>Every slab holds millions of years of geological quietude. At DL Countertops LLC, we partner with discerning homeowners, interior designers, and architectural builders to source singular stone blocks and transform them into enduring architectural centerpieces.</p><p>From hand-selecting bookmatched marble in our private gallery to 5-axis CNC miter joinery and white-glove placement, every surface is calibrated to the architecture of your room.</p>',
            '#5C5954',
            16
          ),
          {
            id: uid('arow'),
            elType: 'container',
            isInner: true,
            settings: {
              content_width: 'full',
              flex_direction: 'row',
              flex_wrap: 'wrap',
              flex_align_items: 'center',
              flex_gap: { unit: 'px', size: 24 },
              padding: { unit: 'px', top: '10', right: '0', bottom: '0', left: '0', isLinked: false },
            },
            elements: [
              makeButton('Enquire About Your Project', '#quote-section', 'dark'),
              makeHeading('Design · Fabricate · Install', 'p', '#8A6A1F', 'Allura', 30, 26, '400'),
            ],
          },
        ],
        { flex_align_items: 'flex-start' }
      ),
    ],
  };

  // 3. "LUXURY BEGINS WITH MATERIAL" — Staggered 3-Column Native Cards
  const makeTitleTopMaterialCard = (title: string, desc: string, imgUrl: string): ElementorNode => ({
    id: uid('mc'),
    elType: 'container',
    isInner: true,
    settings: {
      content_width: 'full',
      flex_direction: 'column',
      flex_gap: { unit: 'px', size: 12 },
      padding: { unit: 'px', top: '0', right: '0', bottom: '0', left: '0', isLinked: true },
    },
    elements: [
      makeHeading(title, 'h3', '#121212', 'Cormorant Garamond', 28, 24, '600', {
        typography_text_transform: 'uppercase',
        typography_letter_spacing: { unit: 'px', size: 1.8 },
      }),
      makeDivider('#C9A24B', 44, 'left'),
      makeText(`<p>${desc}</p>`, '#5C5954', 14),
      makeImage(imgUrl, `${title} natural stone countertop`, 16),
    ],
  });

  const makeOverlayMaterialCard = (
    title: string,
    desc: string,
    imgUrl: string,
    minHeight: number,
    position: 'top' | 'bottom'
  ): ElementorNode => ({
    id: uid('mo'),
    elType: 'container',
    isInner: true,
    settings: {
      content_width: 'full',
      min_height: { unit: 'px', size: minHeight },
      flex_direction: 'column',
      flex_justify_content: position === 'top' ? 'flex-start' : 'flex-end',
      flex_gap: { unit: 'px', size: 8 },
      padding: { unit: 'px', top: '28', right: '26', bottom: '28', left: '26', isLinked: false },
      border_border: 'solid',
      border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
      border_color: '#E9E6E1',
      border_radius: { unit: 'px', top: '16', right: '16', bottom: '16', left: '16', isLinked: true },
      background_background: 'classic',
      background_image: { url: imgUrl, id: '' },
      background_position: 'center center',
      background_size: 'cover',
      background_overlay_background: 'gradient',
      background_overlay_color:
        position === 'top' ? 'rgba(11, 11, 11, 0.85)' : 'rgba(11, 11, 11, 0.15)',
      background_overlay_color_b:
        position === 'top' ? 'rgba(11, 11, 11, 0.15)' : 'rgba(11, 11, 11, 0.90)',
      background_overlay_gradient_angle: { unit: 'deg', size: 180 },
      background_overlay_opacity: { unit: 'px', size: 1 },
    },
    elements: [
      makeHeading(title, 'h3', '#FFFFFF', 'Cormorant Garamond', 28, 24, '600', {
        typography_text_transform: 'uppercase',
        typography_letter_spacing: { unit: 'px', size: 1.8 },
      }),
      makeDivider('#C9A24B', 44, 'left'),
      makeText(`<p>${desc}</p>`, 'rgba(248, 246, 242, 0.88)', 14),
    ],
  });

  const materialsSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      _element_id: 'materials-section',
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 1280 },
      flex_direction: 'column',
      flex_align_items: 'center',
      flex_gap: { unit: 'px', size: 14 },
      background_background: 'classic',
      background_color: '#FFFFFF',
      padding: { unit: 'px', top: '120', right: '24', bottom: '120', left: '24', isLinked: false },
      padding_mobile: { unit: 'px', top: '64', right: '20', bottom: '64', left: '20', isLinked: false },
    },
    elements: [
      makeHeading('ARCHITECTURAL SURFACES', 'p', '#8A6A1F', 'Jost', 11, 11, '500', {
        align: 'center',
        typography_letter_spacing: { unit: 'px', size: 2.6 },
      }),
      makeHeading('LUXURY BEGINS WITH MATERIAL', 'h2', '#121212', 'Cormorant Garamond', 48, 32, '600', {
        align: 'center',
        typography_letter_spacing: { unit: 'px', size: 3.2 },
      }),
      makeDivider('#C9A24B', 110, 'center'),
      {
        id: uid('mgrd'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          flex_direction: 'row',
          flex_direction_mobile: 'column',
          flex_align_items: 'flex-start',
          flex_gap: { unit: 'px', size: 32 },
          padding: { unit: 'px', top: '44', right: '0', bottom: '0', left: '0', isLinked: false },
        },
        elements: [
          makeColumn(
            33.33,
            [
              makeTitleTopMaterialCard(
                'Granite',
                'Dense volcanic stone prized for deep crystalline character and effortless heat resistance.',
                IMG.graniteDetail
              ),
              makeTitleTopMaterialCard(
                'Quartz',
                'Engineered architectural surfaces offering non-porous precision and serene tonal continuity.',
                IMG.neroBath
              ),
            ],
            {
              flex_gap: { unit: 'px', size: 36 },
              padding: { unit: 'px', top: '32', right: '0', bottom: '0', left: '0', isLinked: false },
            }
          ),
          makeColumn(
            33.33,
            [
              makeOverlayMaterialCard(
                'Marble',
                'Luminous Italian slabs defined by sweeping gold and charcoal veining with gallery presence.',
                IMG.calacatta,
                460,
                'bottom'
              ),
              makeOverlayMaterialCard(
                'Porcelain',
                'Ultra-compact large-format sintered slabs engineered for seamless indoor-outdoor architecture.',
                IMG.porcelainMonolith,
                340,
                'bottom'
              ),
            ],
            { flex_gap: { unit: 'px', size: 32 } }
          ),
          makeColumn(
            33.33,
            [
              makeOverlayMaterialCard(
                'Quartzite',
                'Natural metamorphic stone combining marble-like fluidity with superior scratch resistance.',
                IMG.tajQuartzite,
                340,
                'top'
              ),
              makeOverlayMaterialCard(
                'Custom Work',
                'Bespoke mitered monolithic sinks, fluted stone aprons, fireplace surrounds, and architectural plinths.',
                IMG.slabGallery,
                380,
                'top'
              ),
            ],
            {
              flex_gap: { unit: 'px', size: 32 },
              padding: { unit: 'px', top: '32', right: '0', bottom: '0', left: '0', isLinked: false },
            }
          ),
        ],
      },
    ],
  };

  // 4. DARK SECTION — "OUR STONE COLLECTION" (6 Native Tall Vertical Panels)
  const makeCollectionPanel = (
    idx: string,
    title: string,
    subtitle: string,
    imgUrl: string
  ): ElementorNode => ({
    id: uid('cp'),
    elType: 'container',
    isInner: true,
    settings: {
      css_classes: 'dl-collection-panel',
      content_width: 'full',
      width: { unit: '%', size: 16.66 },
      width_tablet: { unit: '%', size: 33.33 },
      width_mobile: { unit: '%', size: 100 },
      min_height: { unit: 'px', size: 500 },
      min_height_mobile: { unit: 'px', size: 260 },
      flex_direction: 'column',
      flex_justify_content: 'space-between',
      padding: { unit: 'px', top: '22', right: '18', bottom: '24', left: '18', isLinked: false },
      border_border: 'solid',
      border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
      border_color: 'rgba(201, 162, 75, 0.24)',
      border_radius: { unit: 'px', top: '16', right: '16', bottom: '16', left: '16', isLinked: true },
      background_background: 'classic',
      background_image: { url: imgUrl, id: '' },
      background_position: 'center center',
      background_size: 'cover',
      background_overlay_background: 'gradient',
      background_overlay_color: 'rgba(11, 11, 11, 0.25)',
      background_overlay_color_b: 'rgba(11, 11, 11, 0.92)',
      background_overlay_gradient_angle: { unit: 'deg', size: 180 },
      background_overlay_opacity: { unit: 'px', size: 1 },
    },
    elements: [
      makeHeading(idx, 'p', '#E6C77A', 'Jost', 12, 12, '500', {
        typography_letter_spacing: { unit: 'px', size: 2 },
      }),
      {
        id: uid('cpt'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          flex_direction: 'column',
          flex_gap: { unit: 'px', size: 6 },
        },
        elements: [
          makeHeading(title, 'h3', '#FFFFFF', 'Cormorant Garamond', 26, 24, '600'),
          makeText(`<p>${subtitle}</p>`, 'rgba(248, 246, 242, 0.78)', 12),
        ],
      },
    ],
  });

  const stoneCollectionSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 1360 },
      flex_direction: 'column',
      flex_gap: { unit: 'px', size: 36 },
      background_background: 'classic',
      background_color: '#0B0B0B',
      padding: { unit: 'px', top: '120', right: '24', bottom: '120', left: '24', isLinked: false },
      padding_mobile: { unit: 'px', top: '64', right: '20', bottom: '64', left: '20', isLinked: false },
    },
    elements: [
      {
        id: uid('chd'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          flex_direction: 'row',
          flex_direction_mobile: 'column',
          flex_justify_content: 'space-between',
          flex_align_items: 'flex-end',
          flex_gap: { unit: 'px', size: 24 },
        },
        elements: [
          makeColumn(60, [
            makeHeading('CURATED QUARRY LIBRARY', 'p', '#C9A24B', 'Jost', 11, 11, '500', {
              typography_letter_spacing: { unit: 'px', size: 2.6 },
            }),
            makeHeading('OUR STONE COLLECTION', 'h2', '#FFFFFF', 'Cormorant Garamond', 48, 32, '600', {
              typography_letter_spacing: { unit: 'px', size: 3.2 },
            }),
          ]),
          makeColumn(40, [
            makeText(
              '<p>Explore full-height architectural slabs across six signature stone categories curated for bespoke residential and hospitality projects.</p>',
              'rgba(248, 246, 242, 0.72)',
              15
            ),
          ]),
        ],
      },
      {
        id: uid('crow'),
        elType: 'container',
        isInner: true,
        settings: {
          css_classes: 'dl-collection-row',
          content_width: 'full',
          flex_direction: 'row',
          flex_wrap: 'wrap',
          flex_wrap_desktop: 'nowrap',
          flex_gap: { unit: 'px', size: 14 },
        },
        elements: [
          makeCollectionPanel('01', 'Marble', 'Calacatta · Statuario · Nero Marquina', IMG.calacatta),
          makeCollectionPanel('02', 'Granite', 'Titanium Gold · Black Mist · Via Lactea', IMG.graniteDetail),
          makeCollectionPanel('03', 'Onyx', 'Honey Vein · Bianco · Backlit Slabs', IMG.slabGallery),
          makeCollectionPanel('04', 'Travertine', 'Roman Vein-Cut · Raw Chiseled', IMG.porcelainMonolith),
          makeCollectionPanel('05', 'Quartzite', 'Taj Mahal · Cristallo · Blue Roma', IMG.tajQuartzite),
          makeCollectionPanel('06', 'Custom Work', 'Bookmatched Walls · Integrated Basins', IMG.neroBath),
        ],
      },
    ],
  };

  // 5. SERVICES — Design • Fabricate • Install (3 Native Columns)
  const makeServiceCard = (
    num: string,
    iconClass: string,
    subtitle: string,
    title: string,
    desc: string,
    bullets: string[]
  ): ElementorNode =>
    makeColumn(
      33.33,
      [
        {
          id: uid('srtop'),
          elType: 'container',
          isInner: true,
          settings: {
            content_width: 'full',
            flex_direction: 'row',
            flex_justify_content: 'space-between',
            flex_align_items: 'center',
          },
          elements: [
            {
              id: uid('ic'),
              elType: 'widget',
              widgetType: 'icon',
              settings: {
                selected_icon: { value: iconClass, library: 'fa-solid' },
                primary_color: '#C9A24B',
                size: { unit: 'px', size: 32 },
              },
              elements: [],
            },
            makeHeading(num, 'p', 'rgba(201, 162, 75, 0.85)', 'Cormorant Garamond', 38, 32, '600'),
          ],
        },
        makeHeading(subtitle.toUpperCase(), 'p', '#8A6A1F', 'Jost', 11, 11, '500', {
          typography_letter_spacing: { unit: 'px', size: 2.2 },
        }),
        makeHeading(title, 'h3', '#121212', 'Cormorant Garamond', 28, 24, '600'),
        makeText(`<p>${desc}</p>`, '#5C5954', 15),
        makeDivider('#E9E6E1', 260, 'left'),
        makeIconList(
          bullets.map((b) => ({ text: b })),
          '#C9A24B',
          '#121212',
          13
        ),
      ],
      {
        background_background: 'classic',
        background_color: '#FFFFFF',
        border_border: 'solid',
        border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
        border_color: '#E9E6E1',
        border_radius: { unit: 'px', top: '16', right: '16', bottom: '16', left: '16', isLinked: true },
        padding: { unit: 'px', top: '38', right: '32', bottom: '38', left: '32', isLinked: false },
        flex_gap: { unit: 'px', size: 16 },
      }
    );

  const servicesSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      _element_id: 'services-section',
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 1280 },
      flex_direction: 'column',
      flex_gap: { unit: 'px', size: 48 },
      background_background: 'classic',
      background_color: '#F8F6F2',
      padding: { unit: 'px', top: '120', right: '24', bottom: '120', left: '24', isLinked: false },
      padding_mobile: { unit: 'px', top: '64', right: '20', bottom: '64', left: '20', isLinked: false },
    },
    elements: [
      {
        id: uid('srhd'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          flex_direction: 'row',
          flex_direction_mobile: 'column',
          flex_justify_content: 'space-between',
          flex_align_items: 'flex-end',
          flex_gap: { unit: 'px', size: 16 },
        },
        elements: [
          makeColumn(65, [
            makeHeading('END-TO-END ATELIER CRAFT', 'p', '#8A6A1F', 'Jost', 11, 11, '500', {
              typography_letter_spacing: { unit: 'px', size: 2.5 },
            }),
            makeHeading('SINGLE-SOURCE PRECISION', 'h2', '#121212', 'Cormorant Garamond', 48, 32, '600', {
              typography_letter_spacing: { unit: 'px', size: 3 },
            }),
          ]),
          makeColumn(
            35,
            [
              makeHeading('Design · Fabricate · Install', 'p', '#8A6A1F', 'Allura', 34, 28, '400', {
                align: 'right',
                align_mobile: 'left',
              }),
            ],
            { flex_align_items: 'flex-end' }
          ),
        ],
      },
      {
        id: uid('srrw'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          flex_direction: 'row',
          flex_direction_mobile: 'column',
          flex_align_items: 'stretch',
          flex_gap: { unit: 'px', size: 32 },
        },
        elements: [
          makeServiceCard(
            '01',
            'fas fa-drafting-compass',
            'Architectural Consultation',
            'Design & Slab Curation',
            'Collaborate directly with our stone specialists to pair slab movement, finish, and edge geometry with your cabinetry and lighting.',
            [
              'Private gallery slab walk-throughs',
              'Digital vein-layout & bookmatch previews',
              'Edge profile & finish specification',
            ]
          ),
          makeServiceCard(
            '02',
            'fas fa-layer-group',
            'Laser Template & 5-Axis CNC',
            'Precision Fabrication',
            'Digital laser measurement captures every wall contour to 0.5 mm accuracy before 5-axis CNC waterjet cutting and miter detailing.',
            [
              'Sub-millimeter Proliner templating',
              'Bookmatched waterfall miter joinery',
              'Honed, polished, or leathered finishes',
            ]
          ),
          makeServiceCard(
            '03',
            'fas fa-gem',
            'White-Glove Placement',
            'Master Installation',
            'Our in-house craftsmen transport, level, color-match seam epoxies, and seal every slab with museum-grade care for your residence.',
            [
              'Nearly invisible color-matched epoxy seams',
              'Faucet, cooktop & undermount sink cutouts',
              'Penetrating stone sealer & care briefing',
            ]
          ),
        ],
      },
      makeButton('Schedule Trade or Private Consultation', '#quote-section', 'ghost', {
        align: 'center',
        button_text_color: '#121212',
      }),
    ],
  };

  // 6. FEATURED PROJECTS — "A STUDY IN CONTRAST" (Native Peeking Showcase + Native Carousel)
  const studyInContrastSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      _element_id: 'projects-section',
      content_width: 'full',
      flex_direction: 'column',
      flex_align_items: 'center',
      flex_gap: { unit: 'px', size: 16 },
      background_background: 'classic',
      background_color: '#FFFFFF',
      padding: { unit: 'px', top: '120', right: '24', bottom: '120', left: '24', isLinked: false },
      padding_mobile: { unit: 'px', top: '64', right: '16', bottom: '64', left: '16', isLinked: false },
    },
    elements: [
      makeHeading('FEATURED RESIDENCES', 'p', '#8A6A1F', 'Jost', 11, 11, '500', {
        align: 'center',
        typography_letter_spacing: { unit: 'px', size: 2.6 },
      }),
      makeHeading('A STUDY IN CONTRAST', 'h2', '#121212', 'Cormorant Garamond', 48, 32, '600', {
        align: 'center',
        typography_letter_spacing: { unit: 'px', size: 3.2 },
      }),
      // Peeking 3-Column Visual Frame using Native Containers & Images
      {
        id: uid('pk'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          flex_direction: 'row',
          flex_align_items: 'center',
          flex_gap: { unit: 'px', size: 20 },
          padding: { unit: 'px', top: '32', right: '0', bottom: '16', left: '0', isLinked: false },
        },
        elements: [
          makeColumn(
            16,
            [makeImage(IMG.graniteDetail, 'Previous Residence Granite Detail', 16)],
            {
              hide_tablet: 'hidden-tablet',
              hide_mobile: 'hidden-mobile',
            }
          ),
          makeColumn(
            68,
            [
              {
                id: uid('pkm'),
                elType: 'container',
                isInner: true,
                settings: {
                  content_width: 'full',
                  flex_direction: 'row',
                  flex_justify_content: 'flex-start',
                },
                elements: [
                  {
                    id: uid('tag'),
                    elType: 'container',
                    isInner: true,
                    settings: {
                      content_width: 'full',
                      width: { unit: 'px', size: 460 },
                      background_background: 'classic',
                      background_color: 'rgba(11, 11, 11, 0.74)',
                      border_border: 'solid',
                      border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
                      border_color: 'rgba(201, 162, 75, 0.35)',
                      border_radius: { unit: 'px', top: '8', right: '8', bottom: '8', left: '8', isLinked: true },
                      padding: { unit: 'px', top: '8', right: '16', bottom: '8', left: '16', isLinked: false },
                    },
                    elements: [
                      makeHeading(
                        'PRIVATE RESIDENCE / 1,850 SQ FT / TAJ MAHAL QUARTZITE',
                        'p',
                        '#F8F6F2',
                        'Jost',
                        11,
                        10,
                        '400',
                        { typography_letter_spacing: { unit: 'px', size: 1.8 } }
                      ),
                    ],
                  },
                ],
              },
              {
                id: uid('pkb'),
                elType: 'container',
                isInner: true,
                settings: {
                  content_width: 'full',
                  flex_direction: 'column',
                  flex_gap: { unit: 'px', size: 8 },
                },
                elements: [
                  makeHeading('HONED TAJ MAHAL QUARTZITE · 40 MM BULLNOSE', 'p', '#E6C77A', 'Jost', 11, 10, '500', {
                    typography_letter_spacing: { unit: 'px', size: 2 },
                  }),
                  makeHeading('A Study in Warm Minimalism', 'h3', '#FFFFFF', 'Cormorant Garamond', 34, 26, '600'),
                  makeText(
                    '<p>A sweeping 11-foot curved quartzite island anchored against quarter-sawn walnut millwork with an integrated stone prep sink.</p>',
                    'rgba(248, 246, 242, 0.88)',
                    14
                  ),
                ],
              },
            ],
            {
              width_tablet: { unit: '%', size: 100 },
              width_mobile: { unit: '%', size: 100 },
              min_height: { unit: 'px', size: 500 },
              min_height_mobile: { unit: 'px', size: 380 },
              flex_justify_content: 'space-between',
              padding: { unit: 'px', top: '24', right: '28', bottom: '28', left: '28', isLinked: false },
              border_border: 'solid',
              border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
              border_color: '#E9E6E1',
              border_radius: { unit: 'px', top: '16', right: '16', bottom: '16', left: '16', isLinked: true },
              background_background: 'classic',
              background_image: { url: IMG.tajQuartzite, id: '' },
              background_position: 'center center',
              background_size: 'cover',
              background_overlay_background: 'gradient',
              background_overlay_color: 'rgba(11, 11, 11, 0.25)',
              background_overlay_color_b: 'rgba(11, 11, 11, 0.88)',
              background_overlay_gradient_angle: { unit: 'deg', size: 180 },
              background_overlay_opacity: { unit: 'px', size: 1 },
            }
          ),
          makeColumn(
            16,
            [makeImage(IMG.calacatta, 'Next Residence Calacatta Gold', 16)],
            {
              hide_tablet: 'hidden-tablet',
              hide_mobile: 'hidden-mobile',
            }
          ),
        ],
      },
      // Native Elementor Image Carousel for browsing all 4 featured residences
      {
        id: uid('pcarw'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'boxed',
          boxed_width: { unit: 'px', size: 1120 },
          padding: { unit: 'px', top: '16', right: '0', bottom: '0', left: '0', isLinked: false },
        },
        elements: [
          {
            id: uid('icr'),
            elType: 'widget',
            widgetType: 'image-carousel',
            settings: {
              carousel: [
                { id: '', url: IMG.tajQuartzite },
                { id: '', url: IMG.calacatta },
                { id: '', url: IMG.neroBath },
                { id: '', url: IMG.graniteDetail },
              ],
              thumbnail_size: 'full',
              slides_to_show: '3',
              slides_to_show_mobile: '1',
              slides_to_scroll: '1',
              image_stretch: 'yes',
              navigation: 'both',
              autoplay: 'yes',
              pause_on_hover: 'yes',
              image_spacing_custom: { unit: 'px', size: 20 },
              image_border_radius: {
                unit: 'px',
                top: '14',
                right: '14',
                bottom: '14',
                left: '14',
                isLinked: true,
              },
              arrows_color: '#8A6A1F',
              dots_color: '#C9A24B',
            },
            elements: [],
          },
        ],
      },
    ],
  };

  // 7. CURVED GALLERY STRIP (5-Column Native Image Strip with Arch Rhythm)
  const curvedGallerySection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 1400 },
      flex_direction: 'column',
      flex_align_items: 'center',
      flex_gap: { unit: 'px', size: 16 },
      background_background: 'classic',
      background_color: '#F8F6F2',
      padding: { unit: 'px', top: '110', right: '24', bottom: '110', left: '24', isLinked: false },
      padding_mobile: { unit: 'px', top: '64', right: '16', bottom: '64', left: '16', isLinked: false },
    },
    elements: [
      makeHeading('BESPOKE RESIDENTIAL PORTFOLIO', 'p', '#8A6A1F', 'Jost', 11, 11, '500', {
        align: 'center',
        typography_letter_spacing: { unit: 'px', size: 2.5 },
      }),
      makeHeading('Surfaces That Anchor the Room', 'h2', '#121212', 'Cormorant Garamond', 48, 32, '600', {
        align: 'center',
      }),
      makeButton('Start Your Project', '#quote-section', 'dark', { align: 'center' }),
      {
        id: uid('cgal'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          flex_direction: 'row',
          flex_direction_mobile: 'column',
          flex_align_items: 'center',
          flex_gap: { unit: 'px', size: 16 },
          padding: { unit: 'px', top: '40', right: '0', bottom: '0', left: '0', isLinked: false },
        },
        elements: [
          makeColumn(20, [makeImage(IMG.calacatta, 'Calacatta Waterfall Kitchen', 16)]),
          makeColumn(20, [makeImage(IMG.porcelainMonolith, 'Travertine Monolith Bath', 16)], {
            padding: { unit: 'px', top: '24', right: '0', bottom: '24', left: '0', isLinked: false },
          }),
          makeColumn(20, [makeImage(IMG.tajQuartzite, 'Taj Mahal Bullnose Island', 16)], {
            padding: { unit: 'px', top: '42', right: '0', bottom: '42', left: '0', isLinked: false },
          }),
          makeColumn(20, [makeImage(IMG.neroBath, 'Nero Marquina Spa Suite', 16)], {
            padding: { unit: 'px', top: '24', right: '0', bottom: '24', left: '0', isLinked: false },
          }),
          makeColumn(20, [makeImage(IMG.graniteDetail, 'Titanium Gold Mitered Bar', 16)]),
        ],
      },
    ],
  };

  // 8. WHY CHOOSE US — 4 Native Counter Widgets on Black Marble
  const makeCounterCol = (num: number, suffix: string, title: string, detail: string): ElementorNode =>
    makeColumn(
      25,
      [
        {
          id: uid('cnt'),
          elType: 'widget',
          widgetType: 'counter',
          settings: {
            starting_number: 0,
            ending_number: num,
            suffix,
            title,
            number_color: '#E6C77A',
            typography_number_typography: 'custom',
            typography_number_font_family: 'Cormorant Garamond',
            typography_number_font_size: { unit: 'px', size: 58 },
            typography_number_font_weight: '600',
            title_color: '#FFFFFF',
            typography_title_typography: 'custom',
            typography_title_font_family: 'Jost',
            typography_title_font_size: { unit: 'px', size: 12 },
            typography_title_font_weight: '500',
            typography_title_text_transform: 'uppercase',
            typography_title_letter_spacing: { unit: 'px', size: 2 },
          },
          elements: [],
        },
        makeText(`<p style="text-align:center">${detail}</p>`, 'rgba(248, 246, 242, 0.68)', 13),
      ],
      {
        border_border: 'solid',
        border_width: { unit: 'px', top: '1', right: '0', bottom: '0', left: '0', isLinked: false },
        border_color: 'rgba(201, 162, 75, 0.35)',
        padding: { unit: 'px', top: '24', right: '12', bottom: '12', left: '12', isLinked: false },
      }
    );

  const metricsSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 1280 },
      flex_direction: 'column',
      flex_gap: { unit: 'px', size: 16 },
      background_background: 'classic',
      background_color: '#0B0B0B',
      padding: { unit: 'px', top: '100', right: '24', bottom: '100', left: '24', isLinked: false },
      padding_mobile: { unit: 'px', top: '64', right: '20', bottom: '64', left: '20', isLinked: false },
    },
    elements: [
      makeHeading('ARCHITECTURAL PROVENANCE', 'p', '#C9A24B', 'Jost', 11, 11, '500', {
        align: 'center',
        typography_letter_spacing: { unit: 'px', size: 2.5 },
      }),
      makeHeading('MEASURED IN MILLIMETERS & DECADES', 'h2', '#FFFFFF', 'Cormorant Garamond', 40, 28, '600', {
        align: 'center',
        typography_letter_spacing: { unit: 'px', size: 2.5 },
      }),
      {
        id: uid('mrow'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          flex_direction: 'row',
          flex_direction_mobile: 'column',
          flex_gap: { unit: 'px', size: 28 },
          padding: { unit: 'px', top: '36', right: '0', bottom: '0', left: '0', isLinked: false },
        },
        elements: [
          makeCounterCol(18, '+', 'Years of Craftsmanship', 'Serving homeowners, architects, and custom builders since 2008'),
          makeCounterCol(1450, '+', 'Completed Installations', 'Kitchens, monolithic vanities, and architectural fireplace walls'),
          makeCounterCol(380, '+', 'Full Slabs in Stock', 'Curated Italian marble, Brazilian quartzite, granite, and porcelain'),
          makeCounterCol(99, '%', 'Client Satisfaction', 'Verified across post-install tolerances and white-glove reviews'),
        ],
      },
    ],
  };

  // 9. 5-STEP PROCESS TIMELINE (5 Native Columns)
  const makeProcessCol = (num: string, duration: string, title: string, desc: string): ElementorNode =>
    makeColumn(
      20,
      [
        makeHeading(`${num} · ${duration.toUpperCase()}`, 'p', '#8A6A1F', 'Jost', 11, 11, '500', {
          typography_letter_spacing: { unit: 'px', size: 1.6 },
        }),
        makeHeading(title, 'h3', '#121212', 'Cormorant Garamond', 24, 22, '600'),
        makeText(`<p>${desc}</p>`, '#5C5954', 13),
      ],
      {
        background_background: 'classic',
        background_color: '#F8F6F2',
        border_border: 'solid',
        border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
        border_color: '#E9E6E1',
        border_radius: { unit: 'px', top: '16', right: '16', bottom: '16', left: '16', isLinked: true },
        padding: { unit: 'px', top: '26', right: '20', bottom: '26', left: '20', isLinked: false },
        flex_gap: { unit: 'px', size: 10 },
      }
    );

  const processSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      _element_id: 'process-section',
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 1280 },
      flex_direction: 'column',
      flex_gap: { unit: 'px', size: 14 },
      background_background: 'classic',
      background_color: '#FFFFFF',
      padding: { unit: 'px', top: '120', right: '24', bottom: '120', left: '24', isLinked: false },
      padding_mobile: { unit: 'px', top: '64', right: '20', bottom: '64', left: '20', isLinked: false },
    },
    elements: [
      makeHeading('FROM QUARRY TO RESIDENCE', 'p', '#8A6A1F', 'Jost', 11, 11, '500', {
        typography_letter_spacing: { unit: 'px', size: 2.5 },
      }),
      makeHeading('OUR 5-STEP PROCESS', 'h2', '#121212', 'Cormorant Garamond', 48, 32, '600', {
        typography_letter_spacing: { unit: 'px', size: 3 },
      }),
      {
        id: uid('prow'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          flex_direction: 'row',
          flex_direction_mobile: 'column',
          flex_align_items: 'stretch',
          flex_gap: { unit: 'px', size: 18 },
          padding: { unit: 'px', top: '32', right: '0', bottom: '0', left: '0', isLinked: false },
        },
        elements: [
          makeProcessCol('01', 'Day 1', 'Consultation', 'Review architectural plans, cabinet elevations, and project timeline with a stone advisor.'),
          makeProcessCol('02', 'Days 2–4', 'Slab Selection', 'Hand-tag your exact natural or sintered slabs in our showroom and approve vein flow.'),
          makeProcessCol('03', 'Day 5', 'Digital Template', 'Laser site survey maps walls, appliances, and plumbing centers after base cabinets settle.'),
          makeProcessCol('04', 'Days 6–11', 'CNC Fabrication', 'Precision waterjet cutting, seamless miter bonding, and artisan edge profiling.'),
          makeProcessCol('05', 'Day 12', 'Installation', 'White-glove delivery, leveling, color-matched seaming, and penetrating stone sealing.'),
        ],
      },
    ],
  };

  // 10. TESTIMONIALS (Native Star Rating + Native Testimonial Widgets)
  const testimonialsSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 960 },
      flex_direction: 'column',
      flex_align_items: 'center',
      flex_gap: { unit: 'px', size: 20 },
      background_background: 'classic',
      background_color: '#F8F6F2',
      padding: { unit: 'px', top: '110', right: '24', bottom: '110', left: '24', isLinked: false },
      padding_mobile: { unit: 'px', top: '64', right: '20', bottom: '64', left: '20', isLinked: false },
    },
    elements: [
      makeHeading('CLIENT & ARCHITECT PERSPECTIVES', 'p', '#8A6A1F', 'Jost', 11, 11, '500', {
        align: 'center',
        typography_letter_spacing: { unit: 'px', size: 2.5 },
      }),
      {
        id: uid('str'),
        elType: 'widget',
        widgetType: 'star-rating',
        settings: {
          rating: 5,
          star_style: 'star_fontawesome',
          align: 'center',
          stars_color: '#C9A24B',
          star_size: { unit: 'px', size: 16 },
        },
        elements: [],
      },
      {
        id: uid('tst'),
        elType: 'widget',
        widgetType: 'testimonial',
        settings: {
          testimonial_content:
            '“DL Countertops treated our Calacatta island like a sculpture. Every vein across the 11-foot waterfall miter aligned seamlessly on the first install day.”',
          testimonial_name: 'ELENA & MARCUS VANCE',
          testimonial_job: 'Homeowners · Calacatta Gold Kitchen Island',
          testimonial_alignment: 'center',
          content_content_color: '#121212',
          content_typography_typography: 'custom',
          content_typography_font_family: 'Cormorant Garamond',
          content_typography_font_size: { unit: 'px', size: 32 },
          content_typography_font_size_mobile: { unit: 'px', size: 22 },
          content_typography_font_style: 'italic',
          content_typography_line_height: { unit: 'em', size: 1.4 },
          name_text_color: '#121212',
          name_typography_typography: 'custom',
          name_typography_font_family: 'Jost',
          name_typography_font_size: { unit: 'px', size: 13 },
          name_typography_font_weight: '500',
          name_typography_letter_spacing: { unit: 'px', size: 2 },
          job_text_color: '#5C5954',
          job_typography_typography: 'custom',
          job_typography_font_family: 'Jost',
          job_typography_font_size: { unit: 'px', size: 12 },
        },
        elements: [],
      },
    ],
  };

  // 11. FINAL CTA BAND & QUOTE CONSULTATION SECTION
  const quoteSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      _element_id: 'quote-section',
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 1280 },
      flex_direction: 'row',
      flex_direction_mobile: 'column',
      flex_align_items: 'flex-start',
      flex_gap: { unit: 'px', size: 56 },
      background_background: 'classic',
      background_color: '#0B0B0B',
      border_border: 'solid',
      border_width: { unit: 'px', top: '1', right: '0', bottom: '0', left: '0', isLinked: false },
      border_color: 'rgba(201, 162, 75, 0.25)',
      padding: { unit: 'px', top: '120', right: '24', bottom: '120', left: '24', isLinked: false },
      padding_mobile: { unit: 'px', top: '64', right: '20', bottom: '64', left: '20', isLinked: false },
    },
    elements: [
      makeColumn(
        42,
        [
          makeHeading('PRIVATE SHOWROOM & ESTIMATES', 'p', '#E6C77A', 'Jost', 11, 11, '500', {
            typography_letter_spacing: { unit: 'px', size: 2.5 },
          }),
          makeHeading("Let's Design Your Dream Surface", 'h2', '#FFFFFF', 'Cormorant Garamond', 48, 34, '600'),
          makeText(
            '<p>Share your architectural plans, rough dimensions, or desired stone palette. Our specialists respond within one business day with slab availability and a transparent project estimate.</p>',
            'rgba(248, 246, 242, 0.78)',
            15
          ),
          makeDivider('rgba(201, 162, 75, 0.35)', 240, 'left'),
          makeIconList(
            [
              { text: '(555) 284-9100 · conciergedesk@dlcountertops.com' },
              { text: 'Mon–Sat · Private Slab Gallery Viewing' },
            ],
            '#C9A24B',
            'rgba(248, 246, 242, 0.85)',
            14
          ),
        ]
      ),
      makeColumn(
        58,
        [
          makeHeading('Request a Free Consultation', 'h3', '#FFFFFF', 'Cormorant Garamond', 30, 24, '600'),
          makeText(
            '<p>Complete the studio inquiry below or replace this widget with your preferred WordPress form shortcode.</p>',
            'rgba(248, 246, 242, 0.65)',
            13
          ),
          {
            id: uid('qform'),
            elType: 'widget',
            widgetType: 'html',
            settings: {
              html: `<form style="display:flex;flex-direction:column;gap:14px;font-family:'Jost',sans-serif" onsubmit="event.preventDefault();this.style.display='none';this.nextElementSibling.style.display='block';"><div style="display:grid;grid-template-columns:1fr 1fr;gap:14px"><input type="text" required placeholder="Full Name *" style="background:#0B0B0B;border:1px solid rgba(248,246,242,.2);border-radius:10px;padding:12px 14px;color:#fff;font-size:14px"><input type="tel" required placeholder="Phone Number *" style="background:#0B0B0B;border:1px solid rgba(248,246,242,.2);border-radius:10px;padding:12px 14px;color:#fff;font-size:14px"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:14px"><input type="email" required placeholder="Email Address *" style="background:#0B0B0B;border:1px solid rgba(248,246,242,.2);border-radius:10px;padding:12px 14px;color:#fff;font-size:14px"><select style="background:#0B0B0B;border:1px solid rgba(248,246,242,.2);border-radius:10px;padding:12px 14px;color:#fff;font-size:14px"><option>Kitchen Island &amp; Countertops</option><option>Primary Bath Vanity &amp; Shower</option><option>Full Residence Stone Package</option><option>Fireplace Surround / Custom Slab</option></select></div><textarea rows="3" placeholder="Share approximate square footage, waterfall edges, or desired material..." style="background:#0B0B0B;border:1px solid rgba(248,246,242,.2);border-radius:10px;padding:12px 14px;color:#fff;font-size:14px"></textarea><button type="submit" style="align-self:flex-start;background:linear-gradient(135deg,#E6C77A,#B8892F,#8A6A1F);color:#0B0B0B;border:none;border-radius:999px;padding:15px 32px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;font-weight:500;cursor:pointer">Book a Free Consultation</button></form><div style="display:none;padding:24px 0;color:#E6C77A;font-family:'Cormorant Garamond',serif;font-size:26px">Thank you. A DL Countertops stone advisor will contact you within 24 hours.</div>`,
            },
            elements: [],
          },
        ],
        {
          background_background: 'classic',
          background_color: '#121212',
          border_border: 'solid',
          border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
          border_color: 'rgba(201, 162, 75, 0.35)',
          border_radius: { unit: 'px', top: '16', right: '16', bottom: '16', left: '16', isLinked: true },
          padding: { unit: 'px', top: '38', right: '34', bottom: '38', left: '34', isLinked: false },
        }
      ),
    ],
  };

  // 12. LUXURY FOOTER (100% Native 4-Column Container + Image + Icon Lists + Divider)
  const footerSection: ElementorNode = {
    id: uid('sec'),
    elType: 'container',
    isInner: false,
    settings: {
      content_width: 'boxed',
      boxed_width: { unit: 'px', size: 1360 },
      flex_direction: 'column',
      flex_gap: { unit: 'px', size: 28 },
      background_background: 'classic',
      background_color: '#0B0B0B',
      border_border: 'solid',
      border_width: { unit: 'px', top: '1', right: '0', bottom: '0', left: '0', isLinked: false },
      border_color: 'rgba(201, 162, 75, 0.25)',
      padding: { unit: 'px', top: '72', right: '24', bottom: '36', left: '24', isLinked: false },
    },
    elements: [
      {
        id: uid('frow'),
        elType: 'container',
        isInner: true,
        settings: {
          content_width: 'full',
          flex_direction: 'row',
          flex_direction_mobile: 'column',
          flex_align_items: 'flex-start',
          flex_gap: { unit: 'px', size: 40 },
        },
        elements: [
          makeColumn(34, [
            {
              id: uid('flbox'),
              elType: 'container',
              isInner: true,
              settings: {
                content_width: 'full',
                width: { unit: 'px', size: 210 },
                background_background: 'classic',
                background_color: '#FFFFFF',
                border_radius: { unit: 'px', top: '12', right: '12', bottom: '12', left: '12', isLinked: true },
                padding: { unit: 'px', top: '10', right: '12', bottom: '10', left: '12', isLinked: false },
              },
              elements: [makeImage(IMG.logo, 'DL Countertops LLC Logo', 6)],
            },
            makeHeading('Design · Fabricate · Install', 'p', '#E6C77A', 'Allura', 28, 24, '400'),
            makeText(
              '<p>Granite, Marble, Quartz, Quartzite, and Porcelain surfaces crafted for residential sanctuaries and architectural spaces.</p>',
              'rgba(248, 246, 242, 0.65)',
              13
            ),
          ]),
          makeColumn(20, [
            makeHeading('STUDIO LINKS', 'h4', '#C9A24B', 'Jost', 11, 11, '500', {
              typography_letter_spacing: { unit: 'px', size: 2 },
            }),
            makeIconList(
              [
                { text: 'About Studio', url: '#about-section' },
                { text: 'Materials Library', url: '#materials-section' },
                { text: 'Project Gallery', url: '#projects-section' },
                { text: 'Services & CNC', url: '#services-section' },
                { text: 'Book Consultation', url: '#quote-section' },
              ],
              '#C9A24B',
              'rgba(248, 246, 242, 0.80)',
              14
            ),
          ]),
          makeColumn(24, [
            makeHeading('CRAFT & SURFACES', 'h4', '#C9A24B', 'Jost', 11, 11, '500', {
              typography_letter_spacing: { unit: 'px', size: 2 },
            }),
            makeIconList(
              [
                { text: 'Bookmatched Waterfall Islands' },
                { text: 'Monolithic Stone Vanities' },
                { text: '5-Axis CNC & Laser Templating' },
                { text: 'Full-Height Stone Backsplashes' },
                { text: 'Fireplace & Hearth Slabs' },
              ],
              '#C9A24B',
              'rgba(248, 246, 242, 0.75)',
              14
            ),
          ]),
          makeColumn(22, [
            makeHeading('SHOWROOM & HOURS', 'h4', '#C9A24B', 'Jost', 11, 11, '500', {
              typography_letter_spacing: { unit: 'px', size: 2 },
            }),
            makeIconList(
              [
                { text: '740 Stone Atelier Way, Suite 100' },
                { text: '(555) 284-9100' },
                { text: 'Mon–Fri: 8:30 AM – 6:00 PM' },
                { text: 'Sat: 9:30 AM – 4:00 PM' },
              ],
              '#C9A24B',
              'rgba(248, 246, 242, 0.75)',
              14
            ),
          ]),
        ],
      },
      makeDivider('rgba(201, 162, 75, 0.35)', 1300, 'center'),
      makeText(
        '<p style="text-align:center">&copy; 2026 DL Countertops LLC. All rights reserved. &middot; Design &bull; Fabricate &bull; Install</p>',
        'rgba(248, 246, 242, 0.55)',
        12
      ),
    ],
  };

  return {
    version: '0.4',
    title: 'DL Countertops LLC — Luxury Stone Studio Homepage',
    type: 'page',
    content: [
      headerSection,
      heroSection,
      brandStatementSection,
      materialsSection,
      stoneCollectionSection,
      servicesSection,
      studyInContrastSection,
      curvedGallerySection,
      metricsSection,
      processSection,
      testimonialsSection,
      quoteSection,
      footerSection,
    ],
    page_settings: {
      template: 'elementor_canvas',
      hide_title: 'yes',
      background_background: 'classic',
      background_color: '#F8F6F2',
    },
  };
}
