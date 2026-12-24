/* ============================================================================
   THE COCONUT TREE — Application Entry Point
   Initializes all 6 interactive chapters and the continuous journal router
   ============================================================================ */

(function () {
  'use strict';

  function boot() {
    window.CoconutCh1.init();
    window.CoconutCh2.init();
    window.CoconutCh3.init();
    window.CoconutCh4.init();
    window.CoconutCh5.init();
    window.CoconutCh6.init();

    // Initialize router last so all chapter onEnter/onLeave hooks are ready
    window.CoconutRouter.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
