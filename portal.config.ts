/**
 * This portal's configuration. Focused on Malolos City within Bulacan.
 * What each field means: src/config.ts. Check it against the live API: `npm run check`.
 */
import { defineConfig } from './src/config';

export default defineConfig({
  id: "malolos-city",
  kind: "city",
  name: "City of Malolos",
  shortName: "Malolos",
  operator: {
    name: "BetterMalolos.org"
  },
  scope: {
    places: [
      {
        label: "Malolos",
        q: "Malolos",
        region: "III"
      }
    ],
    districts: [
      "leg:bulacan:1st"
    ],
    exclude: []
  },
  reporting: {
    enabled: false
  }
});
