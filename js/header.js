/**
 * @file
 * Croydon additions to the localgov_base header behaviour.
 *
 * The menu toggles themselves are handled by localgov_base's header.js. Its
 * mobile breakpoint (992px for Croydon) is set in
 * localgov_base_croydon_preprocess_html().
 *
 * This file only:
 * - moves the search region out of the primary menu region, so the
 *   responsive display order can be rearranged in CSS, and
 * - keeps the search region's open state in step with the primary menu
 *   region, so the mobile "Menu" button shows and hides search as well.
 */

(function headerCroydonScript(Drupal, once) {
  Drupal.behaviors.headerCroydon = {
    attach(context) {
      once('header-croydon', '.lgd-header__inner', context).forEach(
        (headerInner) => {
          const searchRegion = headerInner.querySelector('.lgd-region--search');
          const primaryMenuRegion = headerInner.querySelector(
            '.lgd-header__nav--primary',
          );

          if (!searchRegion || !primaryMenuRegion) {
            return;
          }

          headerInner.insertBefore(searchRegion, primaryMenuRegion);

          const activeClass = 'lgd-header__nav--active';
          const syncSearchRegion = () => {
            searchRegion.classList.toggle(
              activeClass,
              primaryMenuRegion.classList.contains(activeClass),
            );
          };

          syncSearchRegion();
          new MutationObserver(syncSearchRegion).observe(primaryMenuRegion, {
            attributes: true,
            attributeFilter: ['class'],
          });
        },
      );
    },
  };
})(Drupal, once);
