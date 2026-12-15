# Miles Away asset provenance

All game-specific visuals and audio were authored for Miles Away in this workspace. The browser constructs the scene from code and seeded math. There are no imported models, texture packs, photographs, environment maps, samples, songs or third-party icons.

| Asset | Source and construction |
| --- | --- |
| Yacht and fittings | `src/yacht.js` and `src/geometry.js` form the original hull, keel, rudders, deck, cabin, rig, seats, wheels, fittings, swim ladder, flag and lights from mathematical surfaces, paths and solids. No existing boat plans or manufacturer markings were used. |
| Yacht finishes | `src/yacht.js` draws the plank grain, hull stripes, name lettering, sail panels, seams, reinforcement patches, eyelets and chrome reflection map on in-memory canvases. The sail grids and flag deform with the wind. |
| Water | `src/math.js` defines the directional wave spectrum. `src/noise.js` generates periodic water normals, foam and bubble fields. `src/ocean.js` builds the adaptive sea mesh, reflection and refraction passes, depth absorption, sun glints, foam and wake. |
| Atmosphere | `src/noise.js` synthesizes the cloud volume. `src/sky.js` computes the sky, volumetric cloud lighting, sun, moon, stars, fog and changing daylight. `src/finish.js` applies the original light diffusion, color treatment and underwater shafts. |
| Islands | `src/islands.js` generates the island topography, beaches, rocks, forest canopies and palms from deterministic seeds. Island positions describe a fictional ocean. |
| Underwater scenery | `src/reef.js` generates the seabed, caustics, rocks, branching and shelf corals and suspended particles. |
| Animals | `src/wildlife.js` constructs and animates gulls, dolphins and striped reef fish. |
| Sound | `src/audio.js` generates stereo wind, sea, wake, low underwater sound and bubbles from filtered noise, oscillators and gain envelopes with Web Audio. No audio recordings are used. |
| Interface | `mark.svg` and `src/icons.js` contain original vector paths. `index.html`, `style.css` and `src/interface.js` lay out the instruments, menus and compass. Text uses fonts already available on the player's device. No font files are distributed. |

The web build loads its resources from its own hosting directory. The offline build embeds them in MilesAway.html. The game's original content has no external asset license or asset royalty requirement. See [third-party software notices](THIRD_PARTY_LICENSES.md) for attribution and distribution terms.
