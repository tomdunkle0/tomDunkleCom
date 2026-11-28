/*----------------------------------------------------------------------------*\
 | File: discography/tests/resources/testConstants.js                         |
 | Purpose: Defines common constants used by tests of the Discography module. |
\*----------------------------------------------------------------------------*/

// Constant includes:
const constants = require('../environment/constants');
const kPrefixPlayArrow     = constants.kPrefixPlayArrow;
const kPrefixTrack         = constants.kPrefixTrack;
const kPrefixTrackDuration = constants.kPrefixTrackDuration;
const kPrefixTrackNumber   = constants.kPrefixTrackNumber;
const kPrefixTrackTitle    = constants.kPrefixTrackTitle;

// Miscellaneous constants:
const kAudioElementNodeName = "AUDIO";
const kClosingParenthesis   = ")";
const kEventTypePlay        = "play";
const kListCounterSuffix    = ".)";
const kOpeningParenthesis   = "(";
const kTestTrackIdSuffix    = "RunThatTurkey";
const kVisibilityHidden     = "visibility: hidden;";
const kVisibilityVisible    = "visibility: visible;";

// Compound constants:
const kTestTrackDurationId  = kPrefixTrackDuration + kTestTrackIdSuffix;
const kTestTrackId          = kPrefixTrack + kTestTrackIdSuffix;
const kTestTrackNumberId    = kPrefixTrackNumber + kTestTrackIdSuffix;
const kTestTrackPlayArrowId = kPrefixPlayArrow + kTestTrackIdSuffix;
const kTestTrackTitleId     = kPrefixTrackTitle + kTestTrackIdSuffix;

module.exports =
{
    kAudioElementNodeName,
    kClosingParenthesis,
    kEventTypePlay,
    kListCounterSuffix,
    kOpeningParenthesis,
    kTestTrackDurationId,
    kTestTrackId,
    kTestTrackNumberId,
    kTestTrackPlayArrowId,
    kTestTrackTitleId,
    kVisibilityHidden,
    kVisibilityVisible
};
