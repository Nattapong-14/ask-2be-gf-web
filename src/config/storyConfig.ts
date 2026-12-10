export interface StoryScene {
  id: string;
  number: string;
  label: string;
  title: string;
  /** Highlighted line rendered with the cinematic typewriter effect */
  typewriterLine: string;
  /** Supporting storytelling prose */
  body: string;
  /** Optional path to a personal memory photo (e.g. "/images/first-date.jpg") */
  photoUrl?: string;
  photoCaption?: string;
}

export interface CatMemeItem {
  id: string;
  title: string;
  caption: string;
  /** Optional custom GIF/image path (e.g. "/images/scuba-cat.gif"). Falls back to custom illustration if empty or missing. */
  imageUrl?: string;
  variant: 'scuba' | 'heartEyes' | 'party';
}

export interface StoryConfig {
  herName: string;
  myName: string;
  siteTitle: string;
  siteSubtitle: string;
  intro: {
    kicker: string;
    title: string;
    subtitle: string;
    tapPrompt: string;
  };
  letter: {
    kicker: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subtext: string;
    envelopeTo: string;
    envelopeGreeting: string;
    postmarkText: string;
    paragraphs: string[];
    signOff: string;
    ctaOpen: string;
    ctaBegin: string;
  };
  story: {
    kicker: string;
    filmCardLabel: string;
    filmCardTitle: string;
    filmCardSubtitle: string;
    filmCardFooter: string;
    scenes: StoryScene[];
    closingMessage: string;
    ctaNext: string;
  };
  song: {
    kicker: string;
    title: string;
    subtitle: string;
    dedication: string;
    songTitle: string;
    artist: string;
    /** Put your MP3 file in /public/audio/ and set e.g. "/audio/our-song.mp3". Leave empty to use built-in melody or upload in player. */
    mp3Url: string;
    /** Optional album cover image path (e.g. "/images/album-cover.jpg"). Leave empty for the animated vinyl disc. */
    coverImageUrl?: string;
    vinylSideLabel: string;
    vinylCenterLabel: string;
    vinylFooterLabel: string;
    preEndMessage: string;
    fallbackCta: string;
  };
  question: {
    kicker: string;
    preTitle: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    yesLabel: string;
    noLabel: string;
    notReadyLabel: string;
    notReadyNote: string;
    noMessages: string[];
  };
  celebration: {
    kicker: string;
    headline: string;
    subheadline: string;
    personalNote: string;
    catMemes: CatMemeItem[];
    replayLabel: string;
    revisitStoryLabel: string;
  };
}

/**
 * ============================================================================
 * PERSONALIZE EVERYTHING HERE
 * Replace names, story scenes, photos, song MP3, and cat memes anytime
 * without touching any application logic.
 * ============================================================================
 */
export const storyConfig: StoryConfig = {
  herName: 'you',
  myName: 'Me',
  siteTitle: 'A Little Love Story',
  siteSubtitle: 'A PRIVATE SCREENING',

  intro: {
    kicker: 'A LITTLE SOMETHING FOR YOU',
    title: 'Hey, you.',
    subtitle: "I made something small, but it's filled with a lot of love.",
    tapPrompt: 'Tap the envelope to open',
  },

  letter: {
    kicker: '01 / SPECIAL DELIVERY',
    headlinePrefix: 'You’ve got',
    headlineHighlight: 'love mail.',
    subtext: 'I wanted to tell you something in a way you could keep.',
    envelopeTo: 'TO: YOU',
    envelopeGreeting: 'Hey, you.',
    postmarkText: 'POSTMARKED / JUST FOR YOU',
    paragraphs: [
      'Dear You,',
      "I've been wanting to tell you something for a while. So, I made this little website just for you. I hope you'll stay until the end.",
    ],
    signOff: 'Always yours,',
    ctaOpen: 'Open my letter',
    ctaBegin: "Let's begin our story",
  },

  story: {
    kicker: '02 / THE STORY',
    filmCardLabel: 'A SHORT FILM IN FOUR SCENES',
    filmCardTitle: 'How it all started.',
    filmCardSubtitle: 'Starring you (and a very obvious me).',
    filmCardFooter: 'OPENING CREDITS',
    scenes: [
      {
        id: 'scene-1',
        number: 'SCENE 01',
        label: 'The Beginning',
        title: 'The opening shot',
        typewriterLine:
          "When I first met you, I didn't know you'd become my favorite part of the day.",
        body: 'What felt like an ordinary moment quietly turned into the beginning of something completely unexpected. I kept finding small excuses just to talk to you a little longer.',
        photoUrl: '',
        photoCaption: 'Frame 01 · Where everything quietly began',
      },
      {
        id: 'scene-2',
        number: 'SCENE 02',
        label: 'The Little Things',
        title: 'All the small details',
        typewriterLine:
          'It was never just one big thing — it was every little detail about you.',
        body: 'The way you light up when you talk about things you love, your laugh when something catches you off guard, and how effortless everything feels whenever you are around.',
        photoUrl: '',
        photoCaption: 'Frame 02 · Noticeably different from anyone else',
      },
      {
        id: 'scene-3',
        number: 'SCENE 03',
        label: 'Why Her?',
        title: 'The very obvious plot twist',
        typewriterLine:
          'I flirted because being around you felt like my favorite place to be.',
        body: 'Making you smile felt like getting away with something wonderful. Every little joke, every late conversation, and every shared glance made me realize I only wanted to get closer to you.',
        photoUrl: '',
        photoCaption: 'Frame 03 · Hoping you felt that spark too',
      },
      {
        id: 'scene-4',
        number: 'SCENE 04',
        label: 'What I Feel Now',
        title: 'Leading up to right now',
        typewriterLine:
          'Somewhere along the way, I stopped trying to play it cool.',
        body: "My feelings kept growing until keeping them quiet wasn't an option anymore. Now every story I imagine has you right beside me.",
        photoUrl: '',
        photoCaption: 'Frame 04 · The chapter I want to write with you',
      },
    ],
    closingMessage:
      "Well... that's how my little story began. But there's still one more thing I want to share with you.",
    ctaNext: 'Continue to the Next Chapter',
  },

  song: {
    kicker: '03 / THE SOUNDTRACK',
    title: 'A song for you.',
    subtitle: 'Some things sound better set to music.',
    dedication: 'Press play and listen until the end — there is something waiting for you right after the last note.',
    songTitle: 'Our soundtrack',
    artist: 'Dedicated to you',
    mp3Url: '',
    coverImageUrl: '',
    vinylSideLabel: 'SIDE A / 01',
    vinylCenterLabel: 'FOR YOU',
    vinylFooterLabel: 'THE PRIVATE PRESSING',
    preEndMessage: "There's something I've been wanting to ask you...",
    fallbackCta: "I'm ready",
  },

  question: {
    kicker: '04 / THE BIG QUESTION',
    preTitle: "There's one last thing I want to ask you...",
    titlePrefix: 'Will you be my',
    titleHighlight: 'girlfriend?',
    subtitle: 'My favorite part would be getting to call this our story.',
    yesLabel: 'Yes',
    noLabel: 'No',
    notReadyLabel: "I'm not ready",
    notReadyNote:
      'No rush at all. You can revisit our story anytime, and whenever you are ready, I will be right here.',
    noMessages: [
      'Are you sure? 🥺',
      'Wait, think about it again!',
      "You can't escape that easily! 😼",
      'Give me a chance? 💗',
      'Nice try — the pink button looks way cuter anyway!',
    ],
  },

  celebration: {
    kicker: 'FINALE / SHE SAID YES',
    headline: "YAYYYYY!! YOU'RE MY GIRLFRIEND NOW!! 💗",
    subheadline: "I'M SO LUCKY TO HAVE YOU. LET'S MAKE MORE MEMORIES TOGETHER!",
    personalNote:
      'Thank you for watching my little movie from start to finish. Here is to every chapter we get to write next.',
    catMemes: [
      {
        id: 'scuba-cat',
        title: 'The Scuba Cat',
        caption: 'Me diving straight into making you the happiest girl ever',
        imageUrl: '',
        variant: 'scuba',
      },
      {
        id: 'heart-eyes-cat',
        title: 'Heart-Eyes Cat',
        caption: 'Literally how I look at you every single day',
        imageUrl: '',
        variant: 'heartEyes',
      },
      {
        id: 'party-cat',
        title: 'Celebration Cat',
        caption: 'Official mood right this very second',
        imageUrl: '',
        variant: 'party',
      },
    ],
    replayLabel: 'Replay Celebration',
    revisitStoryLabel: 'Revisit Our Story',
  },
};
