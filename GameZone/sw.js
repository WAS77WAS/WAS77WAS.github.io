// Keep the original worker URL. The main repository owns every release.
self.WAS_RELEASE_ROOT = new URL('/WAS-CENTRAL-OF-PROJECTS/', self.location.origin).href;
importScripts(self.WAS_RELEASE_ROOT + 'sw.js');
