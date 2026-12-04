/* swoof generated movie */
globalThis.__swoof_swflib.mountMovie({
  ...{
  "stageWidth": 960,
  "stageHeight": 540,
  "frameRate": 30,
  "background": "#101b30",
  "swfVersion": 8,
  "swfBytesTotal": 3205623,
  "assets": [
    {
      "id": 32,
      "type": "bitmap",
      "mimeType": "image/jpeg",
      "path": "assets/bitmap_32.jpg"
    },
    {
      "id": 40,
      "type": "bitmap",
      "mimeType": "image/jpeg",
      "path": "assets/bitmap_40.jpg"
    },
    {
      "id": 48,
      "type": "bitmap",
      "mimeType": "image/jpeg",
      "path": "assets/bitmap_48.jpg"
    },
    {
      "id": 55,
      "type": "bitmap",
      "mimeType": "image/jpeg",
      "path": "assets/bitmap_55.jpg"
    },
    {
      "id": 63,
      "type": "bitmap",
      "mimeType": "image/jpeg",
      "path": "assets/bitmap_63.jpg"
    },
    {
      "id": 71,
      "type": "bitmap",
      "mimeType": "image/jpeg",
      "path": "assets/bitmap_71.jpg"
    },
    {
      "id": 102,
      "type": "bitmap",
      "mimeType": "image/jpeg",
      "path": "assets/bitmap_102.jpg",
      "alphaPath": "assets/bitmap_102.alpha.png",
      "width": 1024,
      "height": 1536
    },
    {
      "id": 129,
      "type": "bitmap",
      "mimeType": "image/jpeg",
      "path": "assets/bitmap_129.jpg"
    },
    {
      "id": 131,
      "type": "bitmap",
      "mimeType": "image/jpeg",
      "path": "assets/bitmap_131.jpg",
      "alphaPath": "assets/bitmap_131.alpha.png",
      "width": 1774,
      "height": 887
    },
    {
      "id": 159,
      "type": "bitmap",
      "mimeType": "image/jpeg",
      "path": "assets/bitmap_159.jpg"
    },
    {
      "id": 166,
      "type": "audio",
      "mimeType": "audio/wav",
      "path": "assets/sound_166.wav",
      "sampleRate": 22050,
      "sampleCount": 308700
    }
  ],
  "symbolClasses": [],
  "exportAssets": [],
  "linkedBinaryData": [],
  "embeddedMovies": [],
  "binaryPayloads": []
},
  timelineData: null,
}, function (connect) {
  'use strict';
  var { timeline, displayList, FRAMES, CHARACTERS, FRAME_COUNT, SCENES, FRAME_SCRIPTS, SPRITE_FRAME_SCRIPTS, spritePlay, ensureSpritePlay, syncSpriteChildren, runSpriteFrameScripts, normalizeSceneGotoArguments, authoredSpriteBounds, root, loaded, ctx, canvas,
    bindConstructingDocument, resolveLinkedClass, STAGE_WIDTH, STAGE_HEIGHT, FRAME_RATE, BACKGROUND,
    ASSETS, SYMBOL_CLASSES, EXPORT_ASSETS } = connect({
    get root() { return typeof root === 'undefined' ? undefined : root; },
    get globals() { return typeof globals === 'undefined' ? undefined : globals; },
    get MovieClip() { return typeof MovieClip === 'undefined' ? undefined : MovieClip; },
    get Sprite() { return typeof Sprite === 'undefined' ? undefined : Sprite; },
    get _clip() { return typeof _clip === 'undefined' ? undefined : _clip; },
    get _clipWorldMatrix() { return typeof _clipWorldMatrix === 'undefined' ? undefined : _clipWorldMatrix; },
    get _clipDepthPath() { return typeof _clipDepthPath === 'undefined' ? undefined : _clipDepthPath; },
    get _ensureNamedClip() { return typeof _ensureNamedClip === 'undefined' ? undefined : _ensureNamedClip; },
    get _avm1TextFocusChanged() { return typeof _avm1TextFocusChanged === 'undefined' ? undefined : _avm1TextFocusChanged; },
    get _avm1TextVariableBinding() { return typeof _avm1TextVariableBinding === 'undefined' ? undefined : _avm1TextVariableBinding; },
    get _avm1KeyboardFocusBounds() { return typeof _avm1KeyboardFocusBounds === 'undefined' ? undefined : _avm1KeyboardFocusBounds; },
    get _enterFrameAll() { return typeof _enterFrameAll === 'undefined' ? undefined : _enterFrameAll; },
    get _resolveClipFrame() { return typeof _resolveClipFrame === 'undefined' ? undefined : _resolveClipFrame; },
    get _spriteHead() { return typeof _spriteHead === 'undefined' ? undefined : _spriteHead; },
    get createMovieClip() { return typeof createMovieClip === 'undefined' ? undefined : createMovieClip; },
    get runClipScript() { return typeof runClipScript === 'undefined' ? undefined : runClipScript; },
    get callAvm1ClipScript() { return typeof callAvm1ClipScript === 'undefined' ? undefined : callAvm1ClipScript; },
    get _avm1ReportScriptError() { return typeof _avm1ReportScriptError === 'undefined' ? undefined : _avm1ReportScriptError; },
    get _avm1RetainSwappedClip() { return typeof _avm1RetainSwappedClip === 'undefined' ? undefined : _avm1RetainSwappedClip; },
    get _avm1PrepareAuthoredClass() { return typeof _avm1PrepareAuthoredClass === 'undefined' ? undefined : _avm1PrepareAuthoredClass; },
    get _avm1ConstructRootClasses() { return typeof _avm1ConstructRootClasses === 'undefined' ? undefined : _avm1ConstructRootClasses; },
    get _avm1ConstructAuthoredClass() { return typeof _avm1ConstructAuthoredClass === 'undefined' ? undefined : _avm1ConstructAuthoredClass; },
    get _avm1LoadAuthoredClass() { return typeof _avm1LoadAuthoredClass === 'undefined' ? undefined : _avm1LoadAuthoredClass; },
    get _removeMovieClipImpl() { return typeof _removeMovieClipImpl === 'undefined' ? undefined : _removeMovieClipImpl; },
    get _clipMatrix() { return typeof _clipMatrix === 'undefined' ? undefined : _clipMatrix; },
    get _avm1IsMask() { return typeof _avm1IsMask === 'undefined' ? undefined : _avm1IsMask; },
    get _avm1MaskContains() { return typeof _avm1MaskContains === 'undefined' ? undefined : _avm1MaskContains; },
    get _avm1PassesMasks() { return typeof _avm1PassesMasks === 'undefined' ? undefined : _avm1PassesMasks; },
    get _avm1HitAreaContains() { return typeof _avm1HitAreaContains === 'undefined' ? undefined : _avm1HitAreaContains; },
    get hitTestAvm1ClipGeometry() { return typeof hitTestAvm1ClipGeometry === 'undefined' ? undefined : hitTestAvm1ClipGeometry; },
    get getDefinition() { return typeof _getDefinition === 'function' ? _getDefinition : undefined; },
  }, {"170":{trackAsMenu:false,actions:[{conditions:{"idleToOverDown":false,"outDownToIdle":false,"outDownToOverDown":false,"overDownToOutDown":false,"overDownToOverUp":true,"overUpToOverDown":false,"overUpToIdle":false,"idleToOverUp":false,"keyPress":0,"overDownToIdle":false},run:function(){
var _constantPool = [];
var _avm1Locals = Object.create(null);
var _avm1CheckBudget = _avm1BudgetGuard();
_avm1CheckBudget(0);
this.gotoAndPlay("start");
}}]}});
  var __swoof_root = root;
  var SWF_VERSION = 8;

var { root, globals, Color, ContextMenu, ContextMenuItem, ASSetPropFlags, Selection, _clip, _clipMatrix, _clipWorldMatrix, _clipDepthPath, _ensureNamedClip, _avm1TextFocusChanged, _avm1TextVariableBinding, _avm1KeyboardFocusBounds, _enterFrameAll, _resolveClipFrame, _spriteHead, createMovieClip, runClipScript, callAvm1ClipScript, _removeMovieClipImpl, _avm1RetainSwappedClip, _avm1PrepareAuthoredClass, _avm1ConstructRootClasses, _avm1ConstructAuthoredClass, _avm1LoadAuthoredClass, _avm1IsMask, _avm1MaskContains, _avm1PassesMasks, _avm1HitAreaContains, hitTestAvm1ClipGeometry, _avm1DefineLocal, _avm1DefineLocalValue, _avm1DefineTimelineVariable, _avm1CreateLocalScope, _avm1CreateSpriteFrameScope, _avm1GetVariable, _avm1SetVariable, _avm1ResolveTarget, _avm1ClosureTargetBase, _avm1TargetPath, _avm1ToNumber, _avm1ObjectToNumber, _avm1Bitwise, _avm1Add2, _avm1LegacyCompare, _avm1Less2, _avm1Equals2, _avm1ToBoolean, _avm1Logical, _avm1Enumerate, _avm1Substring, _avm1RandomNumber, _avm1CharToCode, _avm1CodeToChar, _avm1FrameLoaded, _avm1ActionArgs, _avm1Implements, _avm1InstanceOf, _avm1Cast, _avm1MarkBytecodeFunction, _avm1NewObject, _avm1NewMethod, _avm1Extend, _avm1Super, _avm1ToggleQuality, _avm1FSCommand2, _avm1GetURL, _avm1CallFrame, _avm1EnterWith, _avm1CaptureWith, _avm1GetWithVariable, _avm1SetWithVariable, _avm1DefineWithLocal, _avm1DeleteWithVariable, _avm1DeleteMember, _avm1CallWithFunction, Avm1ThrownValue, _avm1ReportScriptError, _member, _setMember, _scope, _setScope, _callFunction, _callMethod, _avm1CloneSprite, _avm1StartDrag, _avm1StopDrag, _avm1RemoveSprite, _getProperty, _setProperty, _pkg, _avm1BudgetGuard, _avm1FrameScript, _avm1InitScript, _avm1ClipAction } = __swoof_swflib.createAvm1Runtime({
  global: globalThis, window: typeof window === 'undefined' ? undefined : window,
  document: typeof document === 'undefined' ? undefined : document,
  timeline: typeof timeline === 'undefined' ? undefined : timeline,
  swfVersion: typeof SWF_VERSION === 'undefined' ? undefined : SWF_VERSION,
  frameRate: typeof FRAME_RATE === 'undefined' ? undefined : FRAME_RATE,
  stageWidth: typeof STAGE_WIDTH === 'undefined' ? undefined : STAGE_WIDTH,
  stageHeight: typeof STAGE_HEIGHT === 'undefined' ? undefined : STAGE_HEIGHT,
  root: __swoof_root, runtime: __swoof_swflib, exportAssets: EXPORT_ASSETS,
  assets: typeof ASSETS === 'undefined' ? undefined : ASSETS,
  loaded: typeof loaded === 'undefined' ? undefined : loaded,
  characters: CHARACTERS, displayList: displayList, spritePlay: spritePlay,
  ensureSpritePlay: ensureSpritePlay, runSpriteFrameScripts: runSpriteFrameScripts,
  syncSpriteChildren: typeof syncSpriteChildren === 'function' ? syncSpriteChildren : undefined,
  authoredSpriteBounds: typeof authoredSpriteBounds === 'undefined' ? undefined : authoredSpriteBounds,
  frames: typeof FRAMES === 'undefined' ? undefined : FRAMES,
  frameScripts: FRAME_SCRIPTS, spriteFrameScripts: SPRITE_FRAME_SCRIPTS,
});
__swoof_root = root;
});
