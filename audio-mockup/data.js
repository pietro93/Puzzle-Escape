const OGA = 'https://opengameart.org/content/';
const KM = 'https://incompetech.com/music/royalty-free/music.html';
const KMBY = 'Kevin MacLeod (incompetech.com)';

const ZONES = [
  { id: 'prison', name: 'Prison Cell', first: 1, mentor: 'Skeleton Guard', portrait: 'skeleton', pitch: 0.7,
    brief: 'The design doc asks for wet stone and isolation: water drops over a low drone, no melody.',
    lines: [`"There's a secret message hidden somewhere in this cell," the guard rasps.`, `"Find it, if ya can."`] },
  { id: 'mansion', name: 'Mansion', first: 11, mentor: 'Butler', portrait: 'butler', pitch: 1.25,
    brief: 'The one zone the design doc gives a real melody: harpsichord or piano in a minor key, slightly off.',
    lines: [`"This belonged to the master's collection of culinary curiosities," the butler explains with a slight bow.`, `"Assemble the pieces to reveal the hidden message."`] },
  { id: 'forest', name: 'Forest', first: 21, mentor: 'Gypsy Teller', portrait: 'gypsy', pitch: 1.5,
    brief: 'Open and airy after the prison: night forest, soft wind, chimes as the sign of magic.',
    lines: [`The gypsy woman leans forward, her eyes gleaming with curiosity.`, `"Before I read your future, I must know what you are made of."`, `"Answer true. Cards see through lies. Also I do."`] },
  { id: 'desert', name: 'Desert', first: 31, mentor: 'Sphinx', portrait: 'sphinx', pitch: 0.9,
    brief: 'Wide, dry and echoing. The design doc warns against a strong rhythmic pulse here.',
    lines: [`Symbols are carved into the stone at the Sphinx's feet. She waits until you have looked at every one.`, `"These signs carry a message from a distant past. Perhaps from thine as well."`] },
  { id: 'hell', name: 'Hell', first: 41, mentor: 'Devil', portrait: 'devil', pitch: 0.55,
    brief: 'The only zone allowed to be unpleasant: fire, grinding metal, sub-bass drone.',
    lines: [`The Devil unrolls a map of Central Asia across a table that was not there a moment ago.`, `"Pins of the same color are related somehow," he muses.`] },
];

const BGM = {
  prison: [
    { id: 'a', title: 'Loopable Dungeon Ambience', by: 'JaggedStone', lic: 'CC0', kind: 'Ambience', len: '1:34 loop', src: OGA + 'loopable-dungeon-ambience', note: 'Cave room tone with low wind and water drips. Closest match to the design doc.' },
    { id: 'b', title: 'Dark Cavern Ambient', by: 'Paul Wortmann', lic: 'CC0', kind: 'Ambience', len: 'excerpt of 2:00', src: OGA + 'dark-cavern-ambient', note: 'Dark cavern bed. The page also offers a second variation.' },
    { id: 'c', title: 'Ossuary 6 - Air', by: KMBY, lic: 'CC BY 4.0', kind: 'Music', len: 'excerpt of 4:10', src: KM, note: 'Slow dark ambient composition, for a scored prison.' },
  ],
  mansion: [
    { id: 'a', title: 'Harpsichord', by: 'Alexandr Zhelanov', lic: 'CC BY 3.0', kind: 'Music', len: '0:51', src: OGA + 'harpsichord', note: 'Classical harpsichord theme, the instrument the design doc names.' },
    { id: 'b', title: 'Gymnopedie No. 1 (Satie)', by: KMBY, lic: 'CC BY 4.0', kind: 'Music', len: 'excerpt of 3:07', src: KM, note: 'Slow solo piano. The composition is public domain, the recording needs the credit.' },
    { id: 'c', title: 'Come Play with Me', by: KMBY, lic: 'CC BY 4.0', kind: 'Music', len: 'excerpt of 2:12', src: KM, note: 'From the Incompetech horror catalogue, for a more openly sinister house.' },
    { id: 'd', title: 'Haunting piano', by: 'Emma_MA', lic: 'CC0', kind: 'Music', len: '0:58', src: OGA + 'haunting-piano', note: 'Short ghostly piano piece. The only credit-free mansion option I found.' },
  ],
  forest: [
    { id: 'a', title: 'Forest Ambience', by: 'TinyWorlds', lic: 'CC0', kind: 'Ambient music', len: '0:45 loop', src: OGA + 'forest-ambience', note: 'Made for a game jam themed around the woods. Built to loop seamlessly.' },
    { id: 'b', title: 'Crickets Ambient Noise', by: 'Wolfgang_ (Ted Kerr)', lic: 'CC0', kind: 'Ambience', len: '0:11 loop', src: OGA + 'crickets-ambient-noise-loopable', note: 'Night crickets only, no music. A short loop, so it could tire over a long zone unless layered.' },
    { id: 'c', title: 'Magic Forest', by: KMBY, lic: 'CC BY 4.0', kind: 'Music', len: 'excerpt of 4:20', src: KM, note: 'Composed fantasy track, for a scored forest.' },
  ],
  desert: [
    { id: 'a', title: 'Desert theme (caravan)', by: 'yd', lic: 'CC0', kind: 'Music', len: '1:38', src: OGA + 'desert-theme', note: 'Minimal background music written for a desert setting.' },
    { id: 'b', title: 'Desert Loop', by: 'iamoneabe', lic: 'CC0', kind: 'Music', len: '1:04 loop', src: OGA + 'desert-loop', note: 'Loopable desert tune in a game-soundtrack style. Check whether it has more pulse than the design doc wants.' },
    { id: 'c', title: 'Desert City', by: KMBY, lic: 'CC BY 4.0', kind: 'Music', len: '1:29', src: KM, note: 'Composed Middle Eastern flavoured track, complete at this length.' },
  ],
  hell: [
    { id: 'a', title: 'The Depths of Hell', by: 'Joth', lic: 'CC0', kind: 'Ambience', len: '0:59 loop', src: OGA + 'ambience-pack-1-sci-fi-horror', note: 'Loopable dark ambience from a five-track horror pack. The other four are CC0 too.' },
    { id: 'b', title: 'Ambient horror', by: 'techiew', lic: 'CC0', kind: 'Ambience', len: '0:22 loop', src: OGA + 'ambient-horror', note: 'Short horror bed. At 22 seconds the repeat may become noticeable.' },
    { id: 'c', title: 'Darkest Child', by: KMBY, lic: 'CC BY 4.0', kind: 'Music', len: 'excerpt of 3:59', src: KM, note: 'Composed horror track, for a scored finale.' },
    { id: 'rot', title: 'Rotate the whole five-track pack', by: 'Joth', lic: 'CC0', kind: 'Ambience', len: 'new track every two levels', src: OGA + 'ambience-pack-1-sci-fi-horror', note: 'My suggestion for the long final zone: all five loops from the same pack, changing every second level so no single minute of audio carries ten hard levels.' },
    { id: 'd', title: 'Cage of the Cryptid', by: 'Joth', lic: 'CC0', kind: 'Ambience', len: '0:59 loop', src: OGA + 'ambience-pack-1-sci-fi-horror', note: 'Same pack as The Depths of Hell.' },
    { id: 'e', title: "Final Captain's Log", by: 'Joth', lic: 'CC0', kind: 'Ambience', len: '0:59 loop', src: OGA + 'ambience-pack-1-sci-fi-horror', note: 'Same pack as The Depths of Hell.' },
    { id: 'f', title: 'Infestation in the Control Room', by: 'Joth', lic: 'CC0', kind: 'Ambience', len: '0:48 loop', src: OGA + 'ambience-pack-1-sci-fi-horror', note: 'Same pack as The Depths of Hell.' },
    { id: 'g', title: 'The Surreal Truth', by: 'Joth', lic: 'CC0', kind: 'Ambience', len: '0:59 loop', src: OGA + 'ambience-pack-1-sci-fi-horror', note: 'Same pack as The Depths of Hell.' },
  ],
};

const PRESET_PICKS = {
  cc0: { prison: 'a', mansion: 'd', forest: 'a', desert: 'a', hell: 'a' },
  scored: { prison: 'c', mansion: 'b', forest: 'c', desert: 'c', hell: 'c' },
  doc: { prison: 'a', mansion: 'a', forest: 'a', desert: 'a', hell: 'a' },
};

const HELL_ROTATION = ['a', 'd', 'e', 'f', 'g'];
const DEFAULT_BGM = { prison: 'a', mansion: 'a', forest: 'a', desert: 'a', hell: 'rot' };

const INDOOR_TRANSITIONS = [
  { id: 'door', title: 'Door opening', from: 'Kenney RPG Audio, doorOpen_1', len: '0.9 s', file: 'transition-b' },
  { id: 'creak', title: 'Creak', from: 'Kenney RPG Audio, creak2', len: '0.8 s', file: 'transition-c' },
  { id: 'page', title: 'Page turn', from: 'Kenney RPG Audio, bookFlip2', len: '0.4 s', file: 'transition-a' },
];
const TRANSITIONS = {
  prison: INDOOR_TRANSITIONS,
  mansion: INDOOR_TRANSITIONS,
  forest: [
    { id: 'steps', title: 'Footsteps on grass', from: 'Kenney Impact Sounds, three footstep_grass samples', len: '1.4 s', file: 'transition-forest-a' },
    { id: 'wind', title: 'Soft gust through leaves', from: 'Synthesised filtered noise, no license needed', len: '1.6 s', file: 'transition-forest-b' },
    { id: 'page', title: 'Page turn', from: 'Kenney RPG Audio, bookFlip2', len: '0.4 s', file: 'transition-a' },
  ],
  desert: [
    { id: 'wind', title: 'Low wind gust', from: 'Synthesised filtered noise, no license needed', len: '2.2 s', file: 'transition-desert-b' },
    { id: 'steps', title: 'Crunching footsteps', from: 'Kenney Impact Sounds, three footstep_snow samples standing in for sand', len: '1.2 s', file: 'transition-desert-a' },
    { id: 'page', title: 'Page turn', from: 'Kenney RPG Audio, bookFlip2', len: '0.4 s', file: 'transition-a' },
  ],
  hell: [
    { id: 'fire', title: 'Fire whoosh', from: 'Kenney Sci-fi Sounds, thrusterFire_000 trimmed', len: '1.4 s', file: 'transition-hell-a' },
    { id: 'boom', title: 'Low boom', from: 'Kenney Sci-fi Sounds, lowFrequency_explosion_001', len: '1.0 s', file: 'transition-hell-b' },
    { id: 'metal', title: 'Metal slam', from: 'Kenney Sci-fi Sounds, impactMetal_003', len: '0.8 s', file: 'transition-hell-c' },
  ],
};

const SCORES = {
  memory: { label: 'Memory beats', bg: null,
    when: 'Levels 5, 15, 25, 35 and 45. I suggest one recurring theme for all five, so the player learns to hear it as the memory coming back.',
    opts: [
      { id: 'a', title: 'Regret (short emotional piano)', by: 'Wolfgang_ (Ted Kerr)', lic: 'CC0', len: '0:49', src: OGA + 'regret-short-emotional-piano', note: 'Short solo piano.' },
      { id: 'b', title: "Vampire's Piano", by: 'TAD', lic: 'CC0', len: '1:29', src: OGA + 'vampires-piano', note: 'Solo piano from the CC0 sad-music collection.' },
      { id: 'c', title: 'Heartbreaking', by: KMBY, lic: 'CC BY 4.0', len: '1:36', src: KM, note: 'Composed sad piece, complete at this length.' },
      { id: 'd', title: 'Wounded', by: KMBY, lic: 'CC BY 4.0', len: 'excerpt of 3:21', src: KM, note: 'Longer composed piece, if the scenes run long.' },
    ] },
  hellend: { label: 'Hell ending', bg: 'hell',
    when: 'The Devil drops the mask and the crash loops forever. Heavy and unresolved.',
    opts: [
      { id: 'a', title: 'Aftermath', by: KMBY, lic: 'CC BY 4.0', len: 'excerpt of 3:13', src: KM, note: 'From the Incompetech dark catalogue.' },
      { id: 'b', title: 'The Descent', by: KMBY, lic: 'CC BY 4.0', len: 'excerpt of 3:12', src: KM, note: 'From the Incompetech dark catalogue.' },
    ] },
  heavenend: { label: 'Heaven ending', bg: 'hell',
    when: 'The player asks for Heaven and gets Limbo, a grey void. The audio design doc suggests a triumphant choir here, which would fight the scene as the narrative doc now describes it. These options are hollow instead.',
    opts: [
      { id: 'a', title: 'Colorless Aura', by: KMBY, lic: 'CC BY 4.0', len: 'excerpt of 2:38', src: KM, note: 'Chosen for an empty, drained mood.' },
      { id: 'b', title: 'Decline', by: KMBY, lic: 'CC BY 4.0', len: 'excerpt of 3:27', src: KM, note: 'Chosen for an empty, drained mood.' },
    ] },
  neitherend: { label: 'Neither ending', bg: 'hell',
    when: 'The second chance. The only ending that should resolve warmly.',
    opts: [
      { id: 'a', title: 'Reaching Out', by: KMBY, lic: 'CC BY 4.0', len: '1:01', src: KM, note: 'Short and complete at this length.' },
      { id: 'b', title: 'At Rest', by: KMBY, lic: 'CC BY 4.0', len: 'excerpt of 3:27', src: KM, note: 'Slower, quieter resolve.' },
    ] },
};
