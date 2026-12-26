import AngryBirdsPro from "@/assets/games/angry-birds-pro.png"
import Asphalt4 from "@/assets/games/asphalt-4.png"
import CozyCoveFishing from "@/assets/games/cozy-cove-fishing.png"
import CsFySnow from "@/assets/games/cs-fy-snow.png"
import DoodleJump from "@/assets/games/doodle-jump.png"
import DxBall from "@/assets/games/dx-ball.png"
import FlappyBird from "@/assets/games/flappy-bird.png"
import FruitNinjaFlash from "@/assets/games/fruit-ninja-flash.png"
import LastLily from "@/assets/games/last-lily.png"
import Minecraft from "@/assets/games/minecraft.png"
import MiniGolf from "@/assets/games/mini-golf.png"
import Moonward from "@/assets/games/moonward.png"
import SunsetHoops from "@/assets/games/sunset-hoops.png"
import WhackAMole from "@/assets/games/whack-a-mole.png"

export interface Game {
  /** Used for the shareable modal hash URL, e.g. #play-flappy-bird */
  slug: string
  title: string
  description: string
  model: string
  prompt: string
  /** Path to the single-file game inside public/arcade/ */
  file: string
  /** YYYY-MM, used to sort newest first */
  date?: string
  /** Optional screenshot from src/assets/games/ */
  image?: ImageMetadata
}

interface ModelBadge {
  icon: string
  color: string
}

const providerBadges: Record<string, ModelBadge> = {
  claude: { icon: "simple-icons:claude", color: "#D97757" },
  anthropic: { icon: "simple-icons:anthropic", color: "#D97757" },
  deepseek: { icon: "simple-icons:deepseek", color: "#4D6BFE" },
  gemini: { icon: "simple-icons:googlegemini", color: "#1C7CF4" },
  openai: { icon: "simple-icons:openai", color: "#FFFFFF" },
  gpt: { icon: "simple-icons:openai", color: "#FFFFFF" },
  ollama: { icon: "simple-icons:ollama", color: "#6B7280" },
}

const defaultBadge: ModelBadge = { icon: "lucide:sparkles", color: "" }

export function getModelBadge(model: string): ModelBadge {
  const lower = model.toLowerCase()
  for (const [key, badge] of Object.entries(providerBadges)) {
    if (lower.includes(key)) return badge
  }
  return defaultBadge
}

export const games: Game[] = [
  {
    slug: "moonward",
    title: "Moonward",
    description:
      "Swing a shield around a tiny moon to stop meteor showers. Let repair capsules through and save your pulse for a crowded orbit.",
    model: "GPT-6.3 Astra",
    prompt:
      "Build an original one-screen survival game called Moonward in one standalone HTML file. Use vanilla JavaScript, Canvas 2D, inline CSS and no external assets or libraries. Make it look like a lost 16-bit arcade cabinet. Give it a custom chunky pixel wordmark, deep indigo space, bands of violet nebula dust, a distant ringed planet, a large ice-blue cratered moon and a brilliant cyan shield sweeping around it. Draw the actual game scene behind the title. Make every impact feel good with sparks, shattering trails, a brief flash at the point of contact and short synthesized sound effects with a mute toggle.\n\nStop orange meteors by moving the curved shield to meet them on the dotted orbit. Aim instantly by pointing, tapping or dragging anywhere around the moon. Also support holding the left and right arrows or A and D to rotate. The moon can take three hits. Green repair capsules marked with a plus must slip past the shield to heal it. Warn the player where each object will cross, introduce repairs after the opening wave, and build increasingly fast randomized waves with readable gaps and occasional curving paths. Give streak bonuses and reward dead-center blocks. Five blocks charge a shockwave. Let me fire it with Space or a big on-screen button to clear all incoming rocks while sparing repairs.\n\nShow score, wave, hull and charge. Explain the rules on the start screen, pause on focus loss, offer pause, resume and restart, and show my score and local best after defeat. Handle blocked storage, cancelled input and reduced motion. Keep the simulation independent of refresh rate, stop the loop outside play and fit the entire arena and controls in a desktop or phone iframe, including portrait screens 320px wide.",
    file: "/arcade/moonward.html",
    image: Moonward,
    date: "2026-12",
  },
  {
    slug: "last-lily",
    title: "Last Lily",
    description:
      "Every hop sinks a lily pad. Find a path to the pink lotus across 12 ponds, then try to clear them all without a hint.",
    model: "GPT-6.3 Astra",
    prompt:
      "Make an original untimed puzzle game called Last Lily as a single offline HTML file with vanilla JavaScript, inline CSS and procedural art. The entire screen is an illustrated jade pond. Frame the clear water with lush overlapping leaves, reeds and small flowers. Put little orange koi below the surface and a round, expressive green frog with huge eyes on a lily pad. Use warm ivory storybook type, light catching on water, soft shadows and a lush pink lotus as the destination. I want it to feel like a picture book that I can play.\n\nThe frog can hop horizontally or vertically to the first remaining pad in that direction, even across open water. The pad it leaves sinks. Visit every pad and finish on the lotus. Make legal stops clear and keep the flower locked until the end. Starting with an easy teaching pond, give me 12 solvable, increasingly tricky layouts. Introduce double pads with two leaves that can be departed twice, and explain them when they appear. Let me tap a destination or use arrow keys or WASD. Show a proper arcing hop, a landing ripple and a tiny splash, with soft synthesized plops and a sound toggle.\n\nInclude a start screen, pond number, remaining progress, instant undo, restart and a hint that actually solves from the current position or tells me to undo if I have gone wrong. Detect dead ends. Let me revisit unlocked ponds, track which I cleared without hints, save progress locally if possible and celebrate finishing the set. Make everything legible and usable in a desktop or mobile iframe down to 320px wide. Support keyboard focus and reduced motion. Use no external assets, fonts or libraries.",
    file: "/arcade/last-lily.html",
    image: LastLily,
    date: "2026-12",
  },
  {
    slug: "minecraft",
    title: "Minecraft Clone: Little Shores",
    description:
      "A small voxel world to make your own. Mine, build, craft, and fish from a lakeside dock, with a visible bobber, timed bites, and a journal of your catches.",
    model: "GPT-6.1 Sol",
    prompt:
      'Build your best playable Minecraft-inspired sandbox as one HTML file using Three.js from a pinned CDN URL. Call it "Minecraft Clone: Little Shores". All textures, models, icons, and sounds must be procedural, with no external assets other than Three.js. Treat this as an unofficial fan-made game, with original artwork.\n\nCreate a 96 by 96 block island with layered grass, dirt, stone, sand, coal ore, indestructible bedrock, trees with logs and leaves, flowers, underground pockets, a large fishable lake, and water around the island. Add a small wooden cabin with glass windows, a crafting table, a chest, and a dock where the player starts with a fishing rod selected. Make it feel like a proper little voxel world with a nearest-filtered pixel texture atlas, visible-face chunk meshing, directional face shading, blue sky, block clouds, warm sunlight, fog, wandering block sheep, and visible fish under the lake surface. Keep rendering lightweight and resize correctly on phones and Retina displays.\n\nFirst-person play with pointer-lock mouse look, WASD or arrows to walk, space to jump or swim upward, and shift to sprint. Use fixed 60Hz movement, gravity, grounded jumping, voxel collision on all axes, and buoyancy in water. Do not let the player walk through blocks or place a solid block inside their own body. Provide a fallback with drag-to-look and on-screen controls if pointer lock is unavailable. Pause simulation when focus or mouse capture is lost, and clear held inputs when paused or touches are cancelled.\n\nA nine-slot hotbar: eight assignable block slots and a fishing rod in slot 9. Number keys or the mouse wheel select slots. Hold left click or Q to mine the targeted block, with a selection outline, progressive cracks, material-dependent break times, sound, particles, and drops into the backpack. Right click or F places the selected block against the targeted face, spending inventory. Start with enough building supplies to enjoy the sandbox immediately. Include planks, glass, torches with a small pool of actual nearby lights, flowers, a crafting table, and a chest. Rebuild only edited chunks and affected neighbors, and dispose replaced geometries.\n\nE opens a backpack with block counts, click-to-equip hotbar assignment, simple log-to-planks and log-plus-coal-to-torches recipes, and a fishing journal. Display actual recipes and do not allow crafting without ingredients. A chest or crafting table can open the backpack. Keep menus keyboard accessible.\n\nFishing should feel like Minecraft fishing, not a detached minigame. Render a first-person rod, a physical red-and-white bobber cast on a gravity arc, and a curved line connected to the rod tip. Cast with right click, F, or the touch Cast button. Only actual open water accepts a cast. Show landing splashes, a floating bobber, approach ripples and nibbles, a distinct dip and bite sound, and a roughly 1.25-second reel-in window. Reel at the right moment to catch cod, salmon, pufferfish, tropical fish, or a rare old compass, with weighted rarity and fish weights. The caught item should arc back toward the player. Missed bites allow another fish to approach; reeling early simply retrieves the line. Cancel a cast when switching tools or walking too far away. Track catch counts, best weights, and a small fishing XP bar.\n\nPersist the world seed, block edits, player position, inventory, hotbar, fishing journal, and XP in localStorage. Validate loaded data and gracefully handle unavailable or full storage without losing the in-memory world. Autosave, save on pause and page hiding, offer a return-to-dock rescue, and require confirmation before replacing the saved world.\n\nTouch support needs independent movement joystick and look gestures, jump and hold-to-mine buttons, a contextual place/cast/reel button, tappable hotbar, multi-pointer handling, pointer capture, and proper cancellation. Use safe-area padding, no page scrolling, and readable controls on a roughly 390px portrait screen or desktop landscape. Synthesise sounds with Web Audio after user interaction, with a mute button. Respect reduced-motion preferences for head bob and cosmetic movement. Provide an informative load screen with CDN and WebGL failure states, a focused start screen, a pause screen, and a backpack screen. Stop the animation loop while menus are open. The overall feel should be peaceful, tactile, and recognizably blocky rather than a generic dashboard.',
    file: "/arcade/minecraft.html",
    image: Minecraft,
    date: "2026-10",
  },
  {
    slug: "asphalt-4",
    title: "Asphalt 4 Clone: Coastline Rush",
    description:
      "A tribute to pocket-sized street racing. Take on five rivals along a sunset coast, drift to refill nitro, dodge traffic, and chase a two-lap personal best.",
    model: "GPT-6.1 Sol",
    prompt:
      'Build a complete, playable Asphalt 4: Elite Racing-inspired arcade racer as one self-contained HTML file with vanilla JavaScript and Canvas 2D. Call it "Asphalt 4 Clone: Coastline Rush". Treat it as an unofficial fan-made tribute with original procedural artwork and fictional cars, not a reproduction of licensed cars, logos, music, or assets. No dependencies, external images, fonts, or audio files.\n\nCapture the feel of 2008 mobile racing with a pseudo-3D chase camera, a winding coastal highway, sunset sky, blue sea, distant mountains and skyline, roadside palms, red-and-white shoulders, lane markings, and a checkered start/finish line. Draw detailed rear-view sports cars, not plain rectangles. Fit both portrait and landscape windows, stay sharp on Retina displays, and keep the road readable on a phone. Render scenery and cars independently of subpixel road-strip culling so they never flicker. Fade overtaken cars out behind the player before their perspective scale can explode.\n\nA two-lap race against five AI rivals with different paces, plus slower civilian traffic. Start with a three-second countdown. Show actual race position, lap, elapsed time, speed in km/h, nitro remaining, and race progress. Track actual finish order and stop the race at the line. Let the player choose between three fictional cars: a balanced red GT, a blue grip-focused car, and a faster yellow car.\n\nManual acceleration: hold up/W to accelerate, release to coast, and down/S to brake. A/D or left/right arrows steer, space holds nitro while accelerating, and shift plus steering drifts. Do not accelerate automatically or allow steering while stationary. Touch controls include a hold-to-accelerate Gas button and support simultaneous inputs with Pointer Events, pointer capture, and proper pointer cancellation. Nitro gives a meaningful speed boost and drains a visible reservoir. Drifting sacrifices speed for control and nitro refill. Add collectible nitro bottles and near-miss bonuses. Curves pull the car outward; the shoulder slows it down but never accelerates a stopped car. Collisions slow the player and separate vehicles, with smoothly decaying lateral knockback rather than instant lane jumps. Resolve rear-end contact so the player cannot drive through a slower car, and trigger impact effects only once per contact. AI cars ease into evasive lane changes rather than snapping sideways.\n\nRun gameplay on a fixed 60Hz timestep independent of display refresh rate. Use lightweight synthesized Web Audio engine and event sounds, activated only after user interaction, plus a mute button. Pause on P/Escape, a pause button, focus loss, or tab hiding, and resume explicitly. R restarts. Clear held inputs on pause and handle cancelled touches. Stop animation and engine audio when paused, in the garage, or after finishing. Respect reduced-motion preferences for speed streaks, car vibration, and impact effects.\n\nMake a focused start screen with car selection and controls, a pause screen with resume/restart/garage, and a results screen with position, race time, best lap, and per-car personal bests saved in localStorage. Handle unavailable storage without breaking the game. Make all menus keyboard accessible, keep touch controls clear of safe areas, and use a bold, compact, warm-white racing HUD with red and cyan accents.',
    file: "/arcade/asphalt-4.html",
    image: Asphalt4,
    date: "2026-10",
  },
  {
    slug: "cozy-cove-fishing",
    title: "Cozy Cove Fishing",
    description:
      "Golden hour on a quiet cove. Charge a cast, wait for the tug, set the hook, and reel in one of nine species on a small low-poly ocean. No fail state, no timer, just the water.",
    model: "Claude Sonnet 5.5",
    prompt:
      'Build a cozy, relaxing 3D low-poly fishing game as one self-contained HTML file, using Three.js from a CDN. It should be nice to just sit and play, and it has to work properly on a phone, so touch and mouse both work with no keyboard requirement. Call it "Cozy Cove Fishing" and show that title on the start screen.\n\nOne small cove at golden hour: warm orange water with a low-poly surface, a wooden jetty with a lantern, a rowboat that bobs gently and drifts with the pointer, and low-poly rocks and pines around the shore. Everything procedural, no model or texture files anywhere.\n\nThe loop is cast, wait, hook, reel. Hold to charge a power meter and release to cast, the bobber lands and sits there, a telltale wobble and a bite sound mark the strike, tap to set the hook, and then land it on a small timing minigame on a reel that fills a green zone. Land it in the zone for a clean catch, otherwise it still comes in but worth less. Nothing here can be failed.\n\nNine species from a common minnow out to a rare moon whale pup, each with its own colour, weight, how far out you have to cast, and value, so the rare ones are genuinely harder to reach. A journal you open to see what you have caught, coins that persist in localStorage, and shoals of low-poly fish swimming past the boat in the open ocean behind it.\n\nSound it with the Web Audio API, oscillators and noise for the cast, the bite and the reel, no audio files. HUD in soft rounded cards that stay readable over the water, with a hint line for the first cast that fades once you have caught something. Make it really nice and clean.',
    file: "/arcade/cozy-cove-fishing.html",
    image: CozyCoveFishing,
    date: "2026-09",
  },
  {
    slug: "sunset-hoops",
    title: "Sunset Hoops",
    description:
      "Drag back, release, swish. Real rim and backboard physics, a hoop that slides away as you score, 60 seconds, and confetti the moment it drops clean.",
    model: "Claude Sonnet 5.5",
    prompt:
      'Build a fun, addictive, satisfying 3D low-poly basketball shooting game as one self-contained HTML file, using Three.js from a CDN. Call it "Sunset Hoops" and show that title on the start screen.\n\nYou stand on a colourful outdoor court at sunset, warm low light raking across the boards. Everything procedural, no model or texture files anywhere.\n\nDrag back and release to shoot: pulling back further charges the power and dragging sideways sets the angle, with a live dotted arc preview showing where the ball is going so the shot is fair to read. Physics have to feel real, the ball bounces off the rim and the backboard with believable spin, and a swish makes the net wiggle. Mouse and touch both work.\n\n60 second timer, a combo multiplier for consecutive baskets that resets when you miss, a hoop that slides side to side and creeps further away as your score climbs, and a high score kept in localStorage. A normal basket is worth a point, a swish is worth more, and a shot taken from right under the rim is worth the most.\n\nAdd the juice: confetti on every swish, screen shake on rim and backboard hits, score text that pops and floats away, and sound effects synthesised with the Web Audio API so there are no audio files. Make it really nice and clean.',
    file: "/arcade/sunset-hoops.html",
    image: SunsetHoops,
    date: "2026-09",
  },
  {
    slug: "angry-birds-pro",
    title: "Angry Birds Pro",
    description:
      "Armed with the slingshot, you take on collapsible wood, stone, and glass towers. Chain TNT reactions and fire three birds with in-flight specials.",
    model: "DeepSeek V4 Pro 0813",
    prompt:
      'Write a complete, playable Angry Birds clone as one self-contained HTML file with vanilla JavaScript and Canvas. Name it "Angry Birds Pro" and show that title on the start screen. No external assets of any kind: everything procedural, no images, no fonts beyond system fonts, no sound files.\n\nCanvas fills the window and stays sharp on high-DPI displays. Fixed 60Hz timestep physics so it feels identical on 60Hz and 120Hz screens. Pause automatically when the tab loses focus, plus P/Esc pause, R restart, M mute.\n\nPHYSICS: custom impulse-based solver, no libraries. Axis-aligned box bodies (blocks) and circle bodies (pigs, birds), gravity 500, slight air drag on birds, velocity damping 0.998 for blocks, 10 solver iterations with 0.4 positional correction, velocity-dependent restitution (0 below vn 200, 0.15 above), friction 0.5. Box-box contacts resolve with a vertical bias (only resolve horizontally when ox < oy*0.5) so stacks never eject sideways. Sleeping: bodies fall asleep after 40 frames below speed 14 only when a probe point below them hits support, and they wake when they lose support or take a real impulse. Sleeping bodies act as infinite mass in mixed pairs and wake when an impulse would change their velocity by more than 60. When a circle\'s center is inside a box, only the circle is pushed out, never the box. Ground clamp with restitution only above vy 200, plus a final post-solver ground pass. Slow bodies in contact bleed velocity at 0.9 per frame (resting contact damping). Impact damage = max(0, vn - 160) * 0.35 * sqrt(attacker mass); birds take damage above vn 320 instead. Materials: wood (hp 120, mass 1.5, planks 38x150 vertical / 150x38 horizontal), stone (hp 260, mass 3, 60x130 / 130x60), glass (hp 40, mass 1, 28x120 / 120x28), TNT (hp 30, 50x50, explodes on vn > 110 or hp <= 0: 160 radius, 40+160*falloff damage, 320*falloff impulse, smoke, screen shake, chain reactions). Pigs: small r22 hp80 mass1.2, medium r30 hp140 mass1.8, large r38 hp200 mass2.6, worth 5000 each. Blocks: wood 500, stone 800, glass 300, TNT 1000.\n\nSLINGSHOT: at x 150 on a ground line at y 700, pocket at (178, 616), prong tips at (160, 574) and (160, 658). Drag the waiting bird (grab radius 70 world units), constrain pull to 140 max with dy capped at 95 and dx capped at 30, release launches at power 940/140; pulls under 24 units cancel. Show trajectory dots while aiming (free-flight simulation of the launch vector). After launch the rubber band wobbles and decays. Camera: fit the whole level when wide; on portrait phones zoom so the full level height is visible and pan the camera to follow the flying bird, returning to the slingshot between shots. World ~1500-1550 wide, 800 tall, ground at 700.\n\nBIRDS: Red (r22, mass 5, hp 100, no special), Chuck (yellow triangle-dart body r24, tap after launch to dash to 1350 in the current direction, 0.4s invulnerable, double damage for 0.5s, yellow burst), Blues (r16, tap after launch to split into three r10 shards of mass 1.5 fanned at 0.14 rad, blue burst). Tap works on desktop and mobile. Birds poof with feathers after settling 1.4s below speed 30, leaving bounds, or 25s. Draw a "TAP!" indicator over special birds in flight.\n\nLEVELS: hand-built with builder helpers col(x, yBottom, mats) for vertical stacks, beam(x, yBottom, mats) for horizontal rows, pig(x, yBottom, size). Every beam box must have a column top overlapping its bottom so it stays supported. Six levels: 1) First Flight: two 2-plank wood columns with a 2-box wood beam, pig on top, pig inside, ground pig, 4 red birds. 2) Stone Cold: stone columns + 2-box stone beam with pig on top, glass shelter with pig on top and inside, 4 red birds. 3) TNT Trouble: wood tower with TNT on the beam and pig inside, stone+wood shelter with ground TNT, 5 pigs, red/chuck/chuck/red. 4) Glass House: three-storey glass tower, wood ground floor and two glass floors (2 boxes each), pigs on each floor, TNT underneath, red/blues/blues/red. 5) The Fortress: three stone columns, stone roof beam with wood beam above and a pig on top, TNT between the columns, plus a glass shelter, 5 pigs, red/chuck/blues/red/chuck. 6) Twin Towers: two fortresses with TNT on beams and inside, a stone pillar with pig on top and TNT beside it, 6 pigs, red/chuck/blues/chuck/red/blues. Stars: 2 for 60% and 3 for 88% of max potential score (pigs + blocks + 10000 per unused bird).\n\nPRESENTATION: bright sky gradient with sun glow, drifting procedural clouds, parallax hills, grass ground with dirt below and tufts. Slingshot drawn as a dark wood Y with wrap-around bands. Blocks with material-specific fills, grain/speckles/shine, and crack overlays below 66%/33% hp; TNT has a bomb emblem and spark. Pigs: green with ears, snout, nostrils, blinking eyes, crack/bruise states; they pop into green particles. Birds drawn with angry eyebrows, beaks, tail feathers, facing their velocity. Damage flash = brief white overlay. Score popups float and fade. HUD: SCORE top-left, LEVEL NAME top-center, bird queue icons bottom-left, DOM buttons top-right (PAUSE, RESTART, SOUND). DOM overlays: start screen with title "ANGRY BIRDS PRO" (PRO in amber), level progress and star total, play button; level complete screen with three animated stars, score, best, next/replay; failed screen; pause screen. All overlays match a chunky flat style: dark text #2f2a22 on white overlay, #8bc34a pill buttons with 5px hard shadow, Trebuchet MS.\n\nAUDIO: all synthesized with WebAudio, created lazily on first gesture: launch whoosh, stretch creaks, impact thuds pitched by speed, material break sounds (wood bandpass 1400, stone low thump, glass high tink), pig pop, TNT boom, Chuck zap, Blues triple chirp, win arpeggio, lose descent. Master gain 0.5, mute persisted in localStorage. Persist progress (highest unlocked level), stars per level, best scores per level, and mute, all under abp-* keys in try/catch.\n\nUnified Pointer Events for mouse and touch, touch-action none, no context menu, pointer capture on the canvas. Space/Enter to start or trigger the special, hints fade out after 4s per level.',
    file: "/arcade/angry-birds-pro.html",
    image: AngryBirdsPro,
    date: "2026-08",
  },
  {
    slug: "fruit-ninja-flash",
    title: "Fruit Ninja Flash",
    description:
      "Slice fruit into spinning halves, chain combos, and never touch a bomb. Juicy canvas rendering, synthesized sound, and multi-touch blades.",
    model: "DeepSeek V4 Flash 0731",
    prompt:
      'Write a Fruit Ninja clone as one self-contained HTML file, no dependencies and no sound files. Name it "Fruit Ninja Flash" and show that title on the start screen.\n\nCanvas, with the playfield resizing to fit any window, sharp on high-DPI displays. Fruit physics on a fixed 60Hz timestep so it feels identical on 60Hz and 120Hz screens, and the game pauses automatically when the tab loses focus and when the user presses P. Everything procedural, drawn in canvas: fruits, bombs, sliced halves, juice particles, blade trails, HUD. Game text uses system fonts only, no external assets of any kind.\n\nMostly-portrait canvas: fruits are launched from the bottom edge of the screen from three spawn zones (left, right, center), each aimed with an initial upward velocity so their parabolic apex lands at a random point in the upper third to half of the screen, with a random tumble rotation. Gravity scales with screen height. Fruit sizes scale with the smaller screen dimension.\n\nSix fruit types with visually distinct canvas rendering: a large striped watermelon, an orange with pored skin and a stem, a red apple with a leaf, an oval lemon, an oval fuzzy kiwi, plus a rare glowing golden star fruit. Each fruit gets a radial-gradient rind, a rim stroke, and a sheen highlight, and rotates while in flight.\n\nSlicing: the player\'s pointer draws a white blade trail that fades over about 140ms. Movement between the previous and current pointer position is tested as a line segment against each fruit\'s circle so fast swipes never skip over a fruit. Slicing requires at least 3px of movement; holding still cuts nothing. A sliced fruit is removed from the in-flight list instantly at the moment of the cut, so the falling body can never be mistaken for a miss and never costs a life; only an unsliced fruit that falls off the bottom does. On desktop the mouse is the blade and on mobile every finger is an independent blade via Pointer Events, with touch-action none so the page never scrolls or zooms.\n\nWhen a fruit is sliced it splits into two semicircular halves: each half is drawn as a rind-colored semicircle with a concentric smaller flesh-color semicircle so the cut face reads as a rind crescent around the flesh, with per-type interior details (watermelon seeds, apple pips, citrus segment lines, a kiwi seed ring). The halves fly apart along the cut normal, spin at random speeds, and fall under gravity. Each slice sprays a burst of flesh-colored juice droplets that arc down and shrink.\n\nBombs never spawn before the ninth fruit has been thrown, then appear at a rate climbing from 5% toward 18%: black spheres with a skull emblem, a fuse, and an ember spark particle. Slicing a bomb triggers a screen shake, a white flash, a shockwave ring, a "BOOM" popup, clears the field, plays a low boom sound, and ends the game immediately. A whole fruit that falls off the bottom costs one of three lives, shown as small watermelon-slice icons in the top-right; losing all three ends the game.\n\nScoring: fruits are worth 1 point, the golden star is worth 10, and chaining two or more slices within 0.9 seconds adds a combo bonus of 2 points per extra fruit, with a "COMBO xN" popup from three onwards; popups rise and fade with an overshoot ease. Best score and mute preference persist in localStorage wrapped in try/catch.\n\nKeep the pace friendly: fruits launch slightly slower than full speed so first-time players can actually hit them, the spawn interval starts at 0.75s and compresses toward 0.3s, and double throws only start after 40 seconds with triple throws after 65 seconds.\n\nThree screens as DOM overlays on the canvas: a start screen with the title "FRUIT NINJA FLASH" (FLASH in a gold gradient), a play button, instructions, and best score; a game over screen with score, best, a NEW BEST badge, and a play again button; and a pause banner. HUD during play: big score top-left with best beneath, a mute button top-right. A small hint line fades out during the first four seconds of play. Keyboard: Space or Enter start, P pauses, M toggles mute.\n\nSynthesize all sound with WebAudio, created lazily on first user gesture: a bandpass noise swish when a swipe moves during play, a slice splat pitched by fruit size, a rising arpeggio for combos, a sparkle run for the golden fruit, a descending thud for a miss, a low boom for bombs, and descending tones on game over. Mute toggle with a speaker icon button.',
    file: "/arcade/fruit-ninja-flash.html",
    image: FruitNinjaFlash,
    date: "2026-08",
  },
  {
    slug: "mini-golf",
    title: "Sky Links Mini Golf",
    description:
      "Six little holes on islands that float. Low-poly, unhurried, and the only game here you can play with one thumb without getting your heart rate up.",
    model: "Claude Opus 5",
    prompt:
      "Build a low-poly 3D mini golf game as one self-contained HTML file, using Three.js from a CDN. Cosy rather than twitchy, and it has to work properly on a phone, so no pointer lock and no keyboard requirement.\n\nSix hand-built holes on islands floating in a pastel sky, each one its own drifting rock with a grassy top, waterfalls spilling off the edges into nothing, low-poly trees, and slow clouds. Everything procedural, no model or texture files anywhere.\n\nOne drag does the whole shot: sideways swings the aim around the ball, pulling back charges the power, letting go putts, and releasing at almost no power just cancels so you can look around freely. Arrow keys aim and space charges on a desktop. A button eases the camera up to a top-down view so you can scout the hole before you commit.\n\nAuthor the holes as character grids, one letter per cell for green, fairway, rough, sand, water and empty, plus a second grid of digits for the height, so slopes and ramps fall out of the data. Corner heights get averaged from the neighbouring cells, which turns the grid into a smooth heightfield the ball can roll across. Rails go around the edges automatically, except where a capital letter marks an edge you are meant to be able to fall off.\n\nBall physics on a fixed 60Hz timestep: it rolls along the surface, accelerates down slopes, has different friction on each surface, goes airborne off ramps and ledges, and bounces off the rails. Substep the movement so a hard putt can never tunnel through a rail. A ball arriving at the cup too fast rims out and runs on rather than dropping, and the sideways nudge must not point back along the approach or it just brakes the ball into the hole. Water and falling off cost a stroke and put you back on dry land, and a hopeless hole gets picked up rather than looping forever.\n\nRamp the six holes: a straight uphill to learn power, a dogleg to learn banking, a bunker across the direct line, a raised bridge you can fall off next to a longer safe route, a windmill whose blades gate a narrow corridor, and a multi-tier finish with a water channel and the cup near an open edge. Par for each, a scorecard at the end naming birdies and bogeys, and the best round kept in localStorage.\n\nSynthesise all the sound with WebAudio so it stays one file: the tock of the putt pitched by power, rolling noise that tracks the ball's speed, a rattle and chime when it drops, a splash, and a bed of soft wind with the odd bird. Mute button, and pause when the tab loses focus.",
    file: "/arcade/mini-golf.html",
    image: MiniGolf,
    date: "2026-07",
  },
  {
    slug: "dx-ball",
    title: "DX-Ball Clone",
    description:
      "The brick breaker I lost hours to in the early 2000s. Beveled bricks over a starfield, a paddle that puts spin on the ball, and ten layouts that keep coming back faster.",
    model: "Claude Opus 5",
    prompt:
      "Write a simpler DX-Ball clone as one self-contained HTML file, no dependencies and no sound. It was my favourite brick breaker as a kid.\n\nCanvas, and the playfield has to adapt to whatever it is embedded in: keep a roughly constant play area but match the frame's aspect exactly, so it is wide like the original on a desktop and tall on a phone in portrait, never letterboxed and never stretched. Stay sharp on high-DPI displays.\n\nMouse or arrow keys move the paddle on desktop, drag anywhere to move and tap to launch on mobile. The ball rests on the paddle at the start of every life until you serve it. Where the ball lands on the paddle sets the deflection angle across about 60 degrees either way, the paddle's own movement adds a little english, and the ball is never allowed to travel perfectly vertically, otherwise a ball that has punched a tunnel bounces up and down through it forever.\n\nTen hand-built brick layouts: solid rows, a pyramid, a checkerboard, a tunnel, a diamond, an arch, a zigzag, a gold-framed fortress, a smiley and a wave. Coloured bricks die in one hit, silver ones take a few, gold ones never break and do not count toward clearing the level. After the tenth layout they repeat with a faster ball and tougher silver. Two power-ups fall from broken bricks, multi-ball and a wide paddle. Three lives, an extra one every 20,000 points, a combo multiplier for consecutive bricks without touching the paddle, and the best score kept in localStorage.\n\nGive it a 90s look: deep space background with a drifting starfield and a faint nebula, chunky beveled bricks with a light top edge and a dark bottom edge, a metallic blue paddle with a specular highlight, a glowing ball with a short trail, coloured shards when a brick breaks, a chunky pixel HUD, and a subtle CRT scanline and vignette pass over the whole thing. Run the physics on a fixed 60Hz timestep so it feels identical on 60Hz and 120Hz screens, and pause automatically when the tab loses focus.",
    file: "/arcade/dx-ball.html",
    image: DxBall,
    date: "2026-07",
  },
  {
    slug: "doodle-jump",
    title: "Doodle Jump Clone",
    description:
      "The endless vertical bouncer from the early smartphone days. Notebook paper, a green critter, moving and crumbling platforms, and one more try.",
    model: "Claude Opus 5",
    prompt:
      "Write a Doodle Jump clone as one self-contained HTML file, no dependencies and no sound. I loved that game as a kid.\n\nCanvas, portrait play area that scales to fit any screen and stays sharp on high-DPI displays. The jumper falls under constant gravity and bounces automatically off any platform it lands on, so the only input is horizontal: arrow keys or A/D on desktop, drag and device tilt on mobile. Walking off one edge wraps you around to the other.\n\nPlatforms are generated procedurally above the player and get harder the higher you climb, with wider gaps and more of the tricky kinds. Four types: normal, moving ones that slide side to side, breakable ones that give you the bounce and then crumble away underneath you, and springs that launch you far past a normal jump.\n\nThe camera follows once the player passes the upper third, score is your altitude, and the best score persists in localStorage. Falling off the bottom ends the run and shows a restart screen.\n\nGive it a hand-drawn notebook-paper look, ruled lines that scroll with the camera, a rounded green critter drawn entirely in canvas that squashes on each bounce and faces the way it is moving, and small particle puffs when a platform breaks or a spring fires. Run the physics on a fixed 60Hz timestep so it feels identical on 60Hz and 120Hz screens.",
    file: "/arcade/doodle-jump.html",
    image: DoodleJump,
    date: "2026-07",
  },
  {
    slug: "cs-fy-snow",
    title: "CS 1.6 Clone: fy_snow",
    description:
      "A browser take on the classic Counter-Strike 1.6 fun map: a blocky snowy arena, three weapons, bots that shoot back, and that green HUD.",
    model: "Gemini 3.1 Pro",
    prompt:
      "Build a browser version of the Counter-Strike 1.6 fun map fy_snow in one HTML file, using Three.js from a CDN. First person view with pointer lock mouse look, WASD movement and jumping, and a snowy blocked-out arena built from boxes and crates with procedurally generated brick and crate textures, fog and snowfall.\n\nGive me three weapons to switch between, an AK-47, an AWP with a scope overlay when you right click, and a Desert Eagle, each with its own damage, fire rate, recoil and reload. Enemy bots patrol the map, take damage by hitbox and shoot back. Round based: clear the enemies to win, with a kill feed and a red damage flash when you get hit.\n\nHUD in the classic green Counter-Strike style with health, ammo, enemies left and a round timer, plus a start menu with the controls.",
    file: "/arcade/cs-fy-snow.html",
    image: CsFySnow,
    date: "2026-07",
  },
  {
    slug: "whack-a-mole",
    title: "Cute Whack-a-Mole",
    description:
      "A grid of holes, a mole that will not sit still, and 30 seconds on the clock. Deceptively addictive.",
    model: "Gemini 3 Pro",
    prompt:
      "Create a cute whack-a-mole game in a single HTML file, built with plain DOM elements and CSS rather than canvas. A 3x3 grid of round holes on a grassy green background, and a mole that pops up in a random hole every 800ms, never the same hole twice in a row. Click a mole to score a point and make it disappear.\n\nDraw the mole as an inline SVG data URI, brown with big eyes and a pink nose, so the whole thing stays one file with no image assets. Give it a 30 second countdown, a live score, a start button, and a game over message when the timer runs out.",
    file: "/arcade/whack-a-mole.html",
    image: WhackAMole,
    date: "2026-07",
  },
  {
    slug: "flappy-bird",
    title: "Flappy Bird Clone",
    description:
      "The pipe-dodging classic, rebuilt on Phaser with generated pixel-art sprites, gravity, and pipes that never stop coming.",
    model: "Gemini 3 Pro",
    prompt:
      "Write a Flappy Bird clone in one HTML file using Phaser 3 from a CDN. Arcade physics with gravity, space or click to flap, pairs of green pipes spawning every 1.5 seconds with a 200px gap at a random height, and scrolling ground.\n\nDon't load any image files: generate the bird, pipes and background as textures at runtime with the graphics API, pixel-art style, yellow bird with an orange beak against a light blue sky. Score a point for each pipe you pass, show it on screen, and on collision freeze the game and show a restart button.",
    file: "/arcade/flappy-bird.html",
    image: FlappyBird,
    date: "2026-07",
  },
]
