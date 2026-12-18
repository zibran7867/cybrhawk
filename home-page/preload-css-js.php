<?php
/**
 * CybrHawk — fix the homepage layout shift and speed up the hero (LCP).
 *
 * Install: Code Snippets → Add New → paste everything below the "<?php" line,
 *          "Only run on site front-end", Save and Activate, then LiteSpeed → Purge All.
 *
 * 1) The theme renders the Elementor header (7387) and footer (8655) templates inside
 *    <body>, so Elementor only prints their CSS files at the very end of the page
 *    (~95% down a 1 MB document). Until that CSS arrives, the header is laid out
 *    unstyled and pushes the hero down; when it arrives the hero jumps up ~190px.
 *    That jump is the 0.43 mobile CLS. Enqueuing the two CSS files in <head> fixes it.
 *
 * 2) The hero banner is a CSS background, so the browser only finds it after
 *    post-14735.css is downloaded and parsed (~2 s "resource load delay").
 *    Preloading the right file per breakpoint with fetchpriority=high fixes that.
 *
 * 3) The ARTEX page has the same problem for the same reason: its hero plate is
 *    a CSS background declared in a Custom CSS & JS snippet, so the browser
 *    finds it even later than the homepage banner. The block at the foot of this
 *    file preloads it, and is a NO-OP until CYBRHAWK_ARTEX_PAGE_ID is set to the
 *    real post ID. That is deliberate: the page does not exist yet, and an
 *    unconditional preload of a 168 KB image on every request would cost more
 *    than it saves.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action(
	'wp_enqueue_scripts',
	function () {
		if ( ! class_exists( '\Elementor\Core\Files\CSS\Post' ) ) {
			return;
		}
		foreach ( array( 7387, 8655 ) as $template_id ) { // 7387 = header, 8655 = footer.
			\Elementor\Core\Files\CSS\Post::create( $template_id )->enqueue();
		}
	},
	20
);

add_action(
	'wp_head',
	function () {
		if ( ! is_front_page() ) {
			return;
		}
		$base   = content_url( '/uploads/2026/11/' );
		$images = array(
			'cybrhawk-home-page-mobile-banner.webp' => '(max-width: 767px)',
			'cybrhawk-home-page-banner-1.webp'      => '(min-width: 768px) and (max-width: 1024px)',
			'cybrhawk-home-page-banner.webp'        => '(min-width: 1025px)',
		);
		foreach ( $images as $file => $media ) {
			printf(
				'<link rel="preload" as="image" href="%s" media="%s" fetchpriority="high">' . "\n",
				esc_url( $base . $file ),
				esc_attr( $media )
			);
		}
	},
	1
);

/**
 * ARTEX hero plate. One image, no breakpoint variants: it is a single
 * 1672x941 WebP used full-bleed at every width, and 168 KB is the whole hero's
 * image budget. See THE PLATE at the top of Artex/artex.css.
 *
 * 19019 is the live ARTEX page, read off the preview URL the client sent.
 * Setting it back to 0 disables the preload cleanly: the hook returns without
 * printing. Keep it gated either way — an unconditional preload would push
 * this image onto every request on the site.
 * cybrhawk_ccj_rules() in home-page/home-page-snippet.php still needs the same
 * ID, and until it has it every page's snippets download and parse on every
 * other page — the services page's cs-hr hero included. Checked on the live
 * page: none of them RENDER on /artex/, because their mount hooks are
 * container classes it does not carry. The cost is bytes and parse time, not
 * stray markup.
 */
if ( ! defined( 'CYBRHAWK_ARTEX_PAGE_ID' ) ) {
	define( 'CYBRHAWK_ARTEX_PAGE_ID', 19019 );
}

add_action(
	'wp_head',
	function () {
		if ( ! CYBRHAWK_ARTEX_PAGE_ID || ! is_page( CYBRHAWK_ARTEX_PAGE_ID ) ) {
			return;
		}
		printf(
			'<link rel="preload" as="image" href="%s" fetchpriority="high">' . "\n",
			esc_url( content_url( '/uploads/2026/12/Crystalline-AI-Cybersecurity-Core.webp' ) )
		);
	},
	1
);