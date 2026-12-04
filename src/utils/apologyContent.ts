export type ExperienceStage = 'welcome' | 'reading' | 'closed';

export const APOLOGY_COPY = {
  title: 'For Someone Who Is 100/100 in My Eyes ❤️',
  welcome: {
    headline: 'Hey, I Have Something to Tell You...',
    subnote: 'No rush, no pressure — just a sincere note from the heart.',
    cta: 'Open My Heart ❤️',
  },
  mainMessageParagraphs: [
    "Once, I gave you a rating of 7.5/10 — I gave you this rating as a joke only. Maybe I thought it was just a number, but I didn't realize that it could hurt your feelings.",
    'I want to tell you something honestly...',
    'You are 100/100 in my eyes. But honestly, even 100 is just a number, and your beauty cannot be measured by numbers.',
    'I am sorry for making you feel bad. I should have chosen my words more carefully. I never wanted to hurt you, and I take responsibility for my mistake.',
  ] as const,
  highlight: {
    mistakePart: '7.5/10 was my mistake.',
    truthPart: '100/100 is how I see you. ❤️',
    fullStatement: '7.5/10 was my mistake. 100/100 is how I see you. ❤️',
    subtext: 'You deserve to feel appreciated, respected, and valued.',
  },
  giftBox: {
    sectionTitle: 'A Small Gift for You',
    closedIntro: 'Something heartfelt is waiting inside — tap the gift box to open it.',
    boxLabel: 'For You 🎁',
    boxClosedTitle: 'A Little Surprise',
    boxSubnote: 'Click the box to see what is inside',
    openCta: 'Open your gift box',
    closeCta: 'Close gift box',
    jokeNote: '7.5/10 — I gave you this rating as a joke only, and I am truly sorry for hurting you. 🥺🙏',
    rosesTitle: 'Roses for You 🌹💐',
    rosesCaption: 'Fresh velvet roses for someone whose beauty goes far beyond any number.',
    chocolatesTitle: 'Chocolates for You 🍫💝',
    chocolatesCaption: 'Sweet artisan chocolates to bring back your smile and soften my mistake.',
    sorryWithEmojis: [
      { emoji: '🥺', message: 'I am truly sorry' },
      { emoji: '💔', message: 'Sorry for hurting your heart' },
      { emoji: '🙏', message: 'Please forgive my silly joke' },
      { emoji: '❤️', message: 'Sorry from the bottom of my heart' },
      { emoji: '😔', message: 'Sorry for making you feel upset' },
      { emoji: '🌹', message: 'Sorry — these roses are for you' },
      { emoji: '🍫', message: 'Sorry — sweet chocolates for you' },
      { emoji: '😢', message: 'Sorry I ever made you feel sad' },
      { emoji: '💐', message: 'Sorry, with deep care and respect' },
      { emoji: '🤗', message: 'Sorry — sending warm apologies' },
      { emoji: '✨', message: 'Sorry — you are 100/100 always' },
      { emoji: '💌', message: 'Sorry — written honestly for you' },
      { emoji: '🌸', message: 'Sorry — hoping to see you smile' },
      { emoji: '👑', message: 'Sorry — you are truly priceless' },
      { emoji: '🌟', message: 'Sorry — you shine beyond ratings' },
      { emoji: '😊', message: 'Sorry — wishing you pure happiness' },
    ] as const,
  },
  finalApology:
    "Please don't feel that I take you for granted. I respect you and your feelings. You don't have to reply or forgive me. I simply wanted to express my genuine apology.",
  closing: {
    statement: 'Some people are beyond ratings. You are one of them. ❤️',
    cta: 'Close with a Smile',
  },
  farewell: {
    headline: 'Thank you for reading.',
    subtext: 'Wishing you a gentle, peaceful day — always with respect.',
    replayCta: 'Read again',
  },
} as const;

export interface TypedParagraphView {
  text: string;
  isComplete: boolean;
  isActive: boolean;
}

export interface TypedProgressState {
  paragraphs: TypedParagraphView[];
  revealedChars: number;
  totalChars: number;
  isDone: boolean;
  activeParagraphIndex: number;
}

export function getTotalCharacters(paragraphs: readonly string[]): number {
  return paragraphs.reduce((sum, p) => sum + p.length, 0);
}

/**
 * Pure projection of a flat revealed-character cursor onto multi-paragraph typed text.
 */
export function computeTypedState(
  paragraphs: readonly string[],
  revealedChars: number
): TypedProgressState {
  const totalChars = getTotalCharacters(paragraphs);
  const clamped = Math.max(0, Math.min(Math.floor(revealedChars), totalChars));
  const isDone = clamped >= totalChars;

  let remaining = clamped;
  let activeParagraphIndex = -1;

  const views: TypedParagraphView[] = paragraphs.map((paragraph, idx) => {
    if (remaining >= paragraph.length) {
      remaining -= paragraph.length;
      return {
        text: paragraph,
        isComplete: true,
        isActive: false,
      };
    }

    if (activeParagraphIndex === -1 && !isDone) {
      activeParagraphIndex = idx;
      const slice = paragraph.slice(0, remaining);
      remaining = 0;
      return {
        text: slice,
        isComplete: false,
        isActive: true,
      };
    }

    return {
      text: '',
      isComplete: false,
      isActive: false,
    };
  });

  return {
    paragraphs: views,
    revealedChars: clamped,
    totalChars,
    isDone,
    activeParagraphIndex,
  };
}

/**
 * Returns the natural typing cadence delay (ms) after revealing the character at `revealedIndex - 1`.
 */
export function getTypingDelayForChar(
  paragraphs: readonly string[],
  revealedChars: number
): number {
  const total = getTotalCharacters(paragraphs);
  if (revealedChars <= 0 || revealedChars >= total) {
    return 0;
  }

  let cursor = revealedChars;
  for (let i = 0; i < paragraphs.length; i += 1) {
    const p = paragraphs[i];
    if (cursor < p.length) {
      const lastChar = p[cursor - 1];
      if (lastChar === '.' || lastChar === '!' || lastChar === '?') {
        return 210;
      }
      if (lastChar === ',') {
        return 115;
      }
      return 24;
    }
    if (cursor === p.length) {
      // Natural breath at end of paragraph before starting the next one
      return 420;
    }
    cursor -= p.length;
  }

  return 24;
}

export function getInitialStageFromSearch(search: string): {
  stage: ExperienceStage;
  instantReveal: boolean;
} {
  const params = new URLSearchParams(search);
  if (params.get('autostart') === '1') {
    return { stage: 'reading', instantReveal: true };
  }
  return { stage: 'welcome', instantReveal: false };
}

export function transitionStage(
  current: ExperienceStage,
  event: 'OPEN_HEART' | 'CLOSE_WITH_SMILE' | 'READ_AGAIN'
): ExperienceStage {
  switch (event) {
    case 'OPEN_HEART':
      return 'reading';
    case 'CLOSE_WITH_SMILE':
      return 'closed';
    case 'READ_AGAIN':
      return 'welcome';
    default:
      return current;
  }
}

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const maxScrollable = scrollHeight - viewportHeight;
  if (maxScrollable <= 0) {
    return 0;
  }
  return Math.max(0, Math.min(1, scrollY / maxScrollable));
}
