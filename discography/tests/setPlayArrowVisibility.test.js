// Constant includes:
const constants = require('./environment/constants');
const kStyle = constants.kStyle;

// Test Constant includes:
const testConstants = require('./resources/testConstants');
const kTestTrackId          = testConstants.kTestTrackId;
const kTestTrackPlayArrowId = testConstants.kTestTrackPlayArrowId;
const kVisibilityHidden     = testConstants.kVisibilityHidden;
const kVisibilityVisible    = testConstants.kVisibilityVisible;

// Function includes:
const audioManager = require('./environment/audioManager');
const setPlayArrowVisibility = audioManager.setPlayArrowVisibility;
const getDiscographyContent = require('./environment/getDiscographyContent');
const getAllDiscographyContent = getDiscographyContent.getAllDiscographyContent;

// Miscellaneous constants:
const kShouldBeVisible    = true;
const kShouldNotBeVisible = false;

beforeEach(() => {
    document.body.innerHTML = getAllDiscographyContent();
}); // beforeEach()

test(`passing a null shouldBeVisible to setPlayArrowVisibility() performs no action on a visible
        play arrow`, () => {
    setPlayArrowVisibility(kTestTrackId, kShouldBeVisible);
    const playArrow = document.getElementById(kTestTrackPlayArrowId);
    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityVisible);

    setPlayArrowVisibility(kTestTrackId, null);

    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityVisible);
}); /* passing a null shouldBeVisible to setPlayArrowVisibility() performs no action on a visible
        play arrow */

test(`passing a null shouldBeVisible to setPlayArrowVisibility() performs no action on an
        invisible play arrow`, () => {
    const playArrow = document.getElementById(kTestTrackPlayArrowId);
    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityHidden);

    setPlayArrowVisibility(kTestTrackId, null);

    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityHidden);
}); /* passing a null shouldBeVisible to setPlayArrowVisibility() performs no action on an
        invisible play arrow */

test(`passing a null trackId to setPlayArrowVisibility() performs no action on a visible play
        arrow`, () => {
    setPlayArrowVisibility(kTestTrackId, kShouldBeVisible);
    const playArrow = document.getElementById(kTestTrackPlayArrowId);
    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityVisible);

    setPlayArrowVisibility(null, kShouldNotBeVisible);

    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityVisible);
}); /* passing a null trackId to setPlayArrowVisibility() performs no action on a visible play
        arrow */

test(`passing a null trackId to setPlayArrowVisibility() performs no action on an invisible play
        arrow`, () => {
    const playArrow = document.getElementById(kTestTrackPlayArrowId);
    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityHidden);

    setPlayArrowVisibility(null, kShouldBeVisible);

    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityHidden);
}); /* passing a null trackId to setPlayArrowVisibility() performs no action on an invisible play
        arrow */

test(`passing an undefined shouldBeVisible to setPlayArrowVisibility() performs no action on a
        visible play arrow`, () => {
    setPlayArrowVisibility(kTestTrackId, kShouldBeVisible);
    const playArrow = document.getElementById(kTestTrackPlayArrowId);
    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityVisible);

    setPlayArrowVisibility(kTestTrackId, undefined);

    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityVisible);
}); /* passing an undefined shouldBeVisible to setPlayArrowVisibility() performs no action on a
        visible play arrow */

test(`passing an undefined shouldBeVisible to setPlayArrowVisibility() performs no action on an
        invisible play arrow`, () => {
    const playArrow = document.getElementById(kTestTrackPlayArrowId);
    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityHidden);

    setPlayArrowVisibility(kTestTrackId, undefined);

    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityHidden);
}); /* passing an undefined shouldBeVisible to setPlayArrowVisibility() performs no action on an
        invisible play arrow */

test(`passing an undefined trackId to setPlayArrowVisibility() performs no action on a visible
        play arrow`, () => {
    setPlayArrowVisibility(kTestTrackId, kShouldBeVisible);
    const playArrow = document.getElementById(kTestTrackPlayArrowId);
    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityVisible);

    setPlayArrowVisibility(undefined, kShouldNotBeVisible);

    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityVisible);
}); /* passing an undefined trackId to setPlayArrowVisibility() performs no action on a visible
        play arrow */

test(`passing an undefined trackId to setPlayArrowVisibility() performs no action on an invisible
        play arrow`, () => {
    const playArrow = document.getElementById(kTestTrackPlayArrowId);
    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityHidden);

    setPlayArrowVisibility(undefined, kShouldBeVisible);

    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityHidden);
}); /* passing an undefined trackId to setPlayArrowVisibility() performs no action on an invisible
        play arrow */

test(`passing false to setPlayArrowVisibility() sets the play arrow of a track invisible`, () => {
    setPlayArrowVisibility(kTestTrackId, kShouldBeVisible);
    const playArrow = document.getElementById(kTestTrackPlayArrowId);
    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityVisible);

    setPlayArrowVisibility(kTestTrackId, kShouldNotBeVisible);

    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityHidden);
}); /* passing false to setPlayArrowVisibility() sets the play arrow of a track invisible */

test(`passing true to setPlayArrowVisibility() sets the play arrow of a track visible`, () => {
    const playArrow = document.getElementById(kTestTrackPlayArrowId);
    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityHidden);

    setPlayArrowVisibility(kTestTrackId, kShouldBeVisible);

    expect(playArrow.getAttribute(kStyle)).toBe(kVisibilityVisible);
}); /* passing true to setPlayArrowVisibility() sets the play arrow of a track visible */
