import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APOLOGY_COPY,
  computeScrollProgress,
  computeTypedState,
  getInitialStageFromSearch,
  getTotalCharacters,
  getTypingDelayForChar,
  transitionStage,
} from './apologyContent';

test('canonical copy matches all required prompt messages verbatim', () => {
  assert.equal(APOLOGY_COPY.title, 'For Someone Who Is 100/100 in My Eyes ❤️');
  assert.equal(APOLOGY_COPY.welcome.headline, 'Hey, I Have Something to Tell You...');
  assert.equal(APOLOGY_COPY.welcome.cta, 'Open My Heart ❤️');
  assert.equal(APOLOGY_COPY.mainMessageParagraphs.length, 4);
  assert.match(APOLOGY_COPY.mainMessageParagraphs[0], /7\.5\/10/);
  assert.match(APOLOGY_COPY.mainMessageParagraphs[0], /as a joke only/i);
  assert.equal(APOLOGY_COPY.mainMessageParagraphs[1], 'I want to tell you something honestly...');
  assert.match(APOLOGY_COPY.mainMessageParagraphs[2], /100\/100 in my eyes/);
  assert.match(APOLOGY_COPY.mainMessageParagraphs[3], /take responsibility for my mistake/);
  assert.match(APOLOGY_COPY.giftBox.rosesTitle, /Roses/i);
  assert.match(APOLOGY_COPY.giftBox.chocolatesTitle, /Chocolates/i);
  assert.doesNotMatch(
    `${APOLOGY_COPY.giftBox.closedIntro} ${APOLOGY_COPY.giftBox.boxLabel} ${APOLOGY_COPY.giftBox.boxClosedTitle} ${APOLOGY_COPY.giftBox.boxSubnote}`,
    /rose|chocolate|🌹|🍫/i,
    'closed box labels must not spoil what is inside before opening'
  );
  assert.ok(APOLOGY_COPY.giftBox.sorryWithEmojis.length >= 12);
  assert.ok(
    APOLOGY_COPY.giftBox.sorryWithEmojis.every(
      (item) => item.emoji.length > 0 && /sorry|forgive/i.test(item.message)
    )
  );
  assert.equal(
    APOLOGY_COPY.highlight.fullStatement,
    '7.5/10 was my mistake. 100/100 is how I see you. ❤️'
  );
  assert.equal(
    APOLOGY_COPY.highlight.subtext,
    'You deserve to feel appreciated, respected, and valued.'
  );
  assert.equal(
    APOLOGY_COPY.closing.statement,
    'Some people are beyond ratings. You are one of them. ❤️'
  );
  assert.equal(APOLOGY_COPY.closing.cta, 'Close with a Smile');
});

test('computeTypedState handles start, mid-paragraph, paragraph boundary, and completion', () => {
  const paragraphs = ['Hello world.', 'Second line.'];
  const total = getTotalCharacters(paragraphs);
  assert.equal(total, 24);

  const start = computeTypedState(paragraphs, 0);
  assert.equal(start.isDone, false);
  assert.equal(start.activeParagraphIndex, 0);
  assert.equal(start.paragraphs[0].text, '');
  assert.equal(start.paragraphs[1].text, '');

  const midFirst = computeTypedState(paragraphs, 5);
  assert.equal(midFirst.paragraphs[0].text, 'Hello');
  assert.equal(midFirst.paragraphs[0].isActive, true);
  assert.equal(midFirst.paragraphs[1].text, '');

  const boundary = computeTypedState(paragraphs, 12);
  assert.equal(boundary.paragraphs[0].text, 'Hello world.');
  assert.equal(boundary.paragraphs[0].isComplete, true);
  assert.equal(boundary.activeParagraphIndex, 1);
  assert.equal(boundary.paragraphs[1].text, '');
  assert.equal(boundary.paragraphs[1].isActive, true);

  const complete = computeTypedState(paragraphs, 999);
  assert.equal(complete.isDone, true);
  assert.equal(complete.revealedChars, total);
  assert.equal(complete.paragraphs[1].text, 'Second line.');
  assert.equal(complete.activeParagraphIndex, -1);
});

test('getTypingDelayForChar pauses longer on punctuation and paragraph breaks', () => {
  const paragraphs = ['Hi, there.', 'Next'];
  const normalDelay = getTypingDelayForChar(paragraphs, 1);
  const commaDelay = getTypingDelayForChar(paragraphs, 3);
  const paragraphBreakDelay = getTypingDelayForChar(paragraphs, 10);
  const doneDelay = getTypingDelayForChar(paragraphs, 14);

  assert.ok(commaDelay > normalDelay);
  assert.ok(paragraphBreakDelay > commaDelay);
  assert.equal(doneDelay, 0);
});

test('stage machine and autostart query parsing behave deterministically', () => {
  assert.deepEqual(getInitialStageFromSearch(''), {
    stage: 'welcome',
    instantReveal: false,
  });
  assert.deepEqual(getInitialStageFromSearch('?autostart=1'), {
    stage: 'reading',
    instantReveal: true,
  });

  assert.equal(transitionStage('welcome', 'OPEN_HEART'), 'reading');
  assert.equal(transitionStage('reading', 'CLOSE_WITH_SMILE'), 'closed');
  assert.equal(transitionStage('closed', 'READ_AGAIN'), 'welcome');
});

test('computeScrollProgress clamps cleanly between 0 and 1', () => {
  assert.equal(computeScrollProgress(0, 900, 900), 0);
  assert.equal(computeScrollProgress(-50, 2000, 900), 0);
  assert.equal(computeScrollProgress(550, 2000, 900), 0.5);
  assert.equal(computeScrollProgress(5000, 2000, 900), 1);
});
