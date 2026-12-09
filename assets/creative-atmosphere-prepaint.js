/* Creative Collectives host prepaint: preserve the original dark appearance on first visit.
   The official Atmosphere bootstrap remains unchanged and owns subsequent choices. */
(function () {
  try {
    const key = 'collectives.atmosphere.v1:creative-collectives';
    const legacy = 'collectives.atmosphere.appearance.v1';
    if (!localStorage.getItem(key) && !localStorage.getItem(legacy)) {
      document.documentElement.dataset.theme = 'dark';
      document.documentElement.style.colorScheme = 'dark';
    }
  } catch (_) {
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.style.colorScheme = 'dark';
  }
})();
