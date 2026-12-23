// Auto-generated Godot 3.x QuickJS TypeScript definitions
// Regenerate from Godot Editor: Project -> Tools -> Generate TypeScript Definitions (godot.d.ts)

declare function tool(target: any): any;
declare function class_name(name: string): (target: any) => any;
declare function icon(path: string): (target: any) => any;
declare function export_(target: any, key?: string): void;
declare const _export: ((target: any, key?: string) => any) & ((typeOrDesc: number | Record<string, any>) => (target: any, key: string) => any);
declare function onready(path?: string): (target: any, key: string) => any;
declare function signal(...args: string[]): (target: any, key: string) => any;
declare function rpc(mode?: number): (target: any, key: string, desc?: any) => any;
declare function rset(mode?: number): (target: any, key: string) => any;

declare function setTimeout(callback: (...args: any[]) => void, ms?: number): number;
declare function clearTimeout(id: number): void;
declare function setInterval(callback: (...args: any[]) => void, ms?: number): number;
declare function clearInterval(id: number): void;
declare function queueMicrotask(callback: () => void): void;
declare const console: {
    log(...args: any[]): void;
    info(...args: any[]): void;
    debug(...args: any[]): void;
    warn(...args: any[]): void;
    error(...args: any[]): void;
};

declare function to_signal(object: GodotObject, signal_name: string): Promise<any>;
declare function preload(path: string): any;
declare function generate_dts(path?: string): number;

declare const PI: number;
declare const TAU: number;
declare const INF: number;
declare const NAN: number;
declare const RPC_MODE_DISABLED: number;
declare const RPC_MODE_REMOTE: number;
declare const RPC_MODE_MASTER: number;
declare const RPC_MODE_PUPPET: number;
declare const RPC_MODE_SLAVE: number;
declare const RPC_MODE_REMOTESYNC: number;
declare const RPC_MODE_SYNC: number;
declare const RPC_MODE_MASTERSYNC: number;
declare const RPC_MODE_PUPPETSYNC: number;

declare const MARGIN_LEFT: number;
declare const MARGIN_TOP: number;
declare const MARGIN_RIGHT: number;
declare const MARGIN_BOTTOM: number;
declare const CORNER_TOP_LEFT: number;
declare const CORNER_TOP_RIGHT: number;
declare const CORNER_BOTTOM_RIGHT: number;
declare const CORNER_BOTTOM_LEFT: number;
declare const VERTICAL: number;
declare const HORIZONTAL: number;
declare const HALIGN_LEFT: number;
declare const HALIGN_CENTER: number;
declare const HALIGN_RIGHT: number;
declare const VALIGN_TOP: number;
declare const VALIGN_CENTER: number;
declare const VALIGN_BOTTOM: number;
declare const SPKEY: number;
declare const KEY_ESCAPE: number;
declare const KEY_TAB: number;
declare const KEY_BACKTAB: number;
declare const KEY_BACKSPACE: number;
declare const KEY_ENTER: number;
declare const KEY_KP_ENTER: number;
declare const KEY_INSERT: number;
declare const KEY_DELETE: number;
declare const KEY_PAUSE: number;
declare const KEY_PRINT: number;
declare const KEY_SYSREQ: number;
declare const KEY_CLEAR: number;
declare const KEY_HOME: number;
declare const KEY_END: number;
declare const KEY_LEFT: number;
declare const KEY_UP: number;
declare const KEY_RIGHT: number;
declare const KEY_DOWN: number;
declare const KEY_PAGEUP: number;
declare const KEY_PAGEDOWN: number;
declare const KEY_SHIFT: number;
declare const KEY_CONTROL: number;
declare const KEY_META: number;
declare const KEY_ALT: number;
declare const KEY_CAPSLOCK: number;
declare const KEY_NUMLOCK: number;
declare const KEY_SCROLLLOCK: number;
declare const KEY_F1: number;
declare const KEY_F2: number;
declare const KEY_F3: number;
declare const KEY_F4: number;
declare const KEY_F5: number;
declare const KEY_F6: number;
declare const KEY_F7: number;
declare const KEY_F8: number;
declare const KEY_F9: number;
declare const KEY_F10: number;
declare const KEY_F11: number;
declare const KEY_F12: number;
declare const KEY_F13: number;
declare const KEY_F14: number;
declare const KEY_F15: number;
declare const KEY_F16: number;
declare const KEY_KP_MULTIPLY: number;
declare const KEY_KP_DIVIDE: number;
declare const KEY_KP_SUBTRACT: number;
declare const KEY_KP_PERIOD: number;
declare const KEY_KP_ADD: number;
declare const KEY_KP_0: number;
declare const KEY_KP_1: number;
declare const KEY_KP_2: number;
declare const KEY_KP_3: number;
declare const KEY_KP_4: number;
declare const KEY_KP_5: number;
declare const KEY_KP_6: number;
declare const KEY_KP_7: number;
declare const KEY_KP_8: number;
declare const KEY_KP_9: number;
declare const KEY_SUPER_L: number;
declare const KEY_SUPER_R: number;
declare const KEY_MENU: number;
declare const KEY_HYPER_L: number;
declare const KEY_HYPER_R: number;
declare const KEY_HELP: number;
declare const KEY_DIRECTION_L: number;
declare const KEY_DIRECTION_R: number;
declare const KEY_BACK: number;
declare const KEY_FORWARD: number;
declare const KEY_STOP: number;
declare const KEY_REFRESH: number;
declare const KEY_VOLUMEDOWN: number;
declare const KEY_VOLUMEMUTE: number;
declare const KEY_VOLUMEUP: number;
declare const KEY_BASSBOOST: number;
declare const KEY_BASSUP: number;
declare const KEY_BASSDOWN: number;
declare const KEY_TREBLEUP: number;
declare const KEY_TREBLEDOWN: number;
declare const KEY_MEDIAPLAY: number;
declare const KEY_MEDIASTOP: number;
declare const KEY_MEDIAPREVIOUS: number;
declare const KEY_MEDIANEXT: number;
declare const KEY_MEDIARECORD: number;
declare const KEY_HOMEPAGE: number;
declare const KEY_FAVORITES: number;
declare const KEY_SEARCH: number;
declare const KEY_STANDBY: number;
declare const KEY_OPENURL: number;
declare const KEY_LAUNCHMAIL: number;
declare const KEY_LAUNCHMEDIA: number;
declare const KEY_LAUNCH0: number;
declare const KEY_LAUNCH1: number;
declare const KEY_LAUNCH2: number;
declare const KEY_LAUNCH3: number;
declare const KEY_LAUNCH4: number;
declare const KEY_LAUNCH5: number;
declare const KEY_LAUNCH6: number;
declare const KEY_LAUNCH7: number;
declare const KEY_LAUNCH8: number;
declare const KEY_LAUNCH9: number;
declare const KEY_LAUNCHA: number;
declare const KEY_LAUNCHB: number;
declare const KEY_LAUNCHC: number;
declare const KEY_LAUNCHD: number;
declare const KEY_LAUNCHE: number;
declare const KEY_LAUNCHF: number;
declare const KEY_UNKNOWN: number;
declare const KEY_SPACE: number;
declare const KEY_EXCLAM: number;
declare const KEY_QUOTEDBL: number;
declare const KEY_NUMBERSIGN: number;
declare const KEY_DOLLAR: number;
declare const KEY_PERCENT: number;
declare const KEY_AMPERSAND: number;
declare const KEY_APOSTROPHE: number;
declare const KEY_PARENLEFT: number;
declare const KEY_PARENRIGHT: number;
declare const KEY_ASTERISK: number;
declare const KEY_PLUS: number;
declare const KEY_COMMA: number;
declare const KEY_MINUS: number;
declare const KEY_PERIOD: number;
declare const KEY_SLASH: number;
declare const KEY_0: number;
declare const KEY_1: number;
declare const KEY_2: number;
declare const KEY_3: number;
declare const KEY_4: number;
declare const KEY_5: number;
declare const KEY_6: number;
declare const KEY_7: number;
declare const KEY_8: number;
declare const KEY_9: number;
declare const KEY_COLON: number;
declare const KEY_SEMICOLON: number;
declare const KEY_LESS: number;
declare const KEY_EQUAL: number;
declare const KEY_GREATER: number;
declare const KEY_QUESTION: number;
declare const KEY_AT: number;
declare const KEY_A: number;
declare const KEY_B: number;
declare const KEY_C: number;
declare const KEY_D: number;
declare const KEY_E: number;
declare const KEY_F: number;
declare const KEY_G: number;
declare const KEY_H: number;
declare const KEY_I: number;
declare const KEY_J: number;
declare const KEY_K: number;
declare const KEY_L: number;
declare const KEY_M: number;
declare const KEY_N: number;
declare const KEY_O: number;
declare const KEY_P: number;
declare const KEY_Q: number;
declare const KEY_R: number;
declare const KEY_S: number;
declare const KEY_T: number;
declare const KEY_U: number;
declare const KEY_V: number;
declare const KEY_W: number;
declare const KEY_X: number;
declare const KEY_Y: number;
declare const KEY_Z: number;
declare const KEY_BRACKETLEFT: number;
declare const KEY_BACKSLASH: number;
declare const KEY_BRACKETRIGHT: number;
declare const KEY_ASCIICIRCUM: number;
declare const KEY_UNDERSCORE: number;
declare const KEY_QUOTELEFT: number;
declare const KEY_BRACELEFT: number;
declare const KEY_BAR: number;
declare const KEY_BRACERIGHT: number;
declare const KEY_ASCIITILDE: number;
declare const KEY_NOBREAKSPACE: number;
declare const KEY_EXCLAMDOWN: number;
declare const KEY_CENT: number;
declare const KEY_STERLING: number;
declare const KEY_CURRENCY: number;
declare const KEY_YEN: number;
declare const KEY_BROKENBAR: number;
declare const KEY_SECTION: number;
declare const KEY_DIAERESIS: number;
declare const KEY_COPYRIGHT: number;
declare const KEY_ORDFEMININE: number;
declare const KEY_GUILLEMOTLEFT: number;
declare const KEY_NOTSIGN: number;
declare const KEY_HYPHEN: number;
declare const KEY_REGISTERED: number;
declare const KEY_MACRON: number;
declare const KEY_DEGREE: number;
declare const KEY_PLUSMINUS: number;
declare const KEY_TWOSUPERIOR: number;
declare const KEY_THREESUPERIOR: number;
declare const KEY_ACUTE: number;
declare const KEY_MU: number;
declare const KEY_PARAGRAPH: number;
declare const KEY_PERIODCENTERED: number;
declare const KEY_CEDILLA: number;
declare const KEY_ONESUPERIOR: number;
declare const KEY_MASCULINE: number;
declare const KEY_GUILLEMOTRIGHT: number;
declare const KEY_ONEQUARTER: number;
declare const KEY_ONEHALF: number;
declare const KEY_THREEQUARTERS: number;
declare const KEY_QUESTIONDOWN: number;
declare const KEY_AGRAVE: number;
declare const KEY_AACUTE: number;
declare const KEY_ACIRCUMFLEX: number;
declare const KEY_ATILDE: number;
declare const KEY_ADIAERESIS: number;
declare const KEY_ARING: number;
declare const KEY_AE: number;
declare const KEY_CCEDILLA: number;
declare const KEY_EGRAVE: number;
declare const KEY_EACUTE: number;
declare const KEY_ECIRCUMFLEX: number;
declare const KEY_EDIAERESIS: number;
declare const KEY_IGRAVE: number;
declare const KEY_IACUTE: number;
declare const KEY_ICIRCUMFLEX: number;
declare const KEY_IDIAERESIS: number;
declare const KEY_ETH: number;
declare const KEY_NTILDE: number;
declare const KEY_OGRAVE: number;
declare const KEY_OACUTE: number;
declare const KEY_OCIRCUMFLEX: number;
declare const KEY_OTILDE: number;
declare const KEY_ODIAERESIS: number;
declare const KEY_MULTIPLY: number;
declare const KEY_OOBLIQUE: number;
declare const KEY_UGRAVE: number;
declare const KEY_UACUTE: number;
declare const KEY_UCIRCUMFLEX: number;
declare const KEY_UDIAERESIS: number;
declare const KEY_YACUTE: number;
declare const KEY_THORN: number;
declare const KEY_SSHARP: number;
declare const KEY_DIVISION: number;
declare const KEY_YDIAERESIS: number;
declare const KEY_CODE_MASK: number;
declare const KEY_MODIFIER_MASK: number;
declare const KEY_MASK_SHIFT: number;
declare const KEY_MASK_ALT: number;
declare const KEY_MASK_META: number;
declare const KEY_MASK_CTRL: number;
declare const KEY_MASK_CMD: number;
declare const KEY_MASK_KPAD: number;
declare const KEY_MASK_GROUP_SWITCH: number;
declare const BUTTON_LEFT: number;
declare const BUTTON_RIGHT: number;
declare const BUTTON_MIDDLE: number;
declare const BUTTON_XBUTTON1: number;
declare const BUTTON_XBUTTON2: number;
declare const BUTTON_WHEEL_UP: number;
declare const BUTTON_WHEEL_DOWN: number;
declare const BUTTON_WHEEL_LEFT: number;
declare const BUTTON_WHEEL_RIGHT: number;
declare const BUTTON_MASK_LEFT: number;
declare const BUTTON_MASK_RIGHT: number;
declare const BUTTON_MASK_MIDDLE: number;
declare const BUTTON_MASK_XBUTTON1: number;
declare const BUTTON_MASK_XBUTTON2: number;
declare const JOY_INVALID_OPTION: number;
declare const JOY_BUTTON_0: number;
declare const JOY_BUTTON_1: number;
declare const JOY_BUTTON_2: number;
declare const JOY_BUTTON_3: number;
declare const JOY_BUTTON_4: number;
declare const JOY_BUTTON_5: number;
declare const JOY_BUTTON_6: number;
declare const JOY_BUTTON_7: number;
declare const JOY_BUTTON_8: number;
declare const JOY_BUTTON_9: number;
declare const JOY_BUTTON_10: number;
declare const JOY_BUTTON_11: number;
declare const JOY_BUTTON_12: number;
declare const JOY_BUTTON_13: number;
declare const JOY_BUTTON_14: number;
declare const JOY_BUTTON_15: number;
declare const JOY_BUTTON_16: number;
declare const JOY_BUTTON_17: number;
declare const JOY_BUTTON_18: number;
declare const JOY_BUTTON_19: number;
declare const JOY_BUTTON_20: number;
declare const JOY_BUTTON_21: number;
declare const JOY_BUTTON_22: number;
declare const JOY_BUTTON_MAX: number;
declare const JOY_SONY_CIRCLE: number;
declare const JOY_SONY_X: number;
declare const JOY_SONY_SQUARE: number;
declare const JOY_SONY_TRIANGLE: number;
declare const JOY_XBOX_B: number;
declare const JOY_XBOX_A: number;
declare const JOY_XBOX_X: number;
declare const JOY_XBOX_Y: number;
declare const JOY_DS_A: number;
declare const JOY_DS_B: number;
declare const JOY_DS_X: number;
declare const JOY_DS_Y: number;
declare const JOY_VR_GRIP: number;
declare const JOY_VR_PAD: number;
declare const JOY_VR_TRIGGER: number;
declare const JOY_OCULUS_AX: number;
declare const JOY_OCULUS_BY: number;
declare const JOY_OCULUS_MENU: number;
declare const JOY_OPENVR_MENU: number;
declare const JOY_SELECT: number;
declare const JOY_START: number;
declare const JOY_DPAD_UP: number;
declare const JOY_DPAD_DOWN: number;
declare const JOY_DPAD_LEFT: number;
declare const JOY_DPAD_RIGHT: number;
declare const JOY_GUIDE: number;
declare const JOY_MISC1: number;
declare const JOY_PADDLE1: number;
declare const JOY_PADDLE2: number;
declare const JOY_PADDLE3: number;
declare const JOY_PADDLE4: number;
declare const JOY_TOUCHPAD: number;
declare const JOY_L: number;
declare const JOY_L2: number;
declare const JOY_L3: number;
declare const JOY_R: number;
declare const JOY_R2: number;
declare const JOY_R3: number;
declare const JOY_AXIS_0: number;
declare const JOY_AXIS_1: number;
declare const JOY_AXIS_2: number;
declare const JOY_AXIS_3: number;
declare const JOY_AXIS_4: number;
declare const JOY_AXIS_5: number;
declare const JOY_AXIS_6: number;
declare const JOY_AXIS_7: number;
declare const JOY_AXIS_8: number;
declare const JOY_AXIS_9: number;
declare const JOY_AXIS_MAX: number;
declare const JOY_ANALOG_LX: number;
declare const JOY_ANALOG_LY: number;
declare const JOY_ANALOG_RX: number;
declare const JOY_ANALOG_RY: number;
declare const JOY_ANALOG_L2: number;
declare const JOY_ANALOG_R2: number;
declare const JOY_VR_ANALOG_TRIGGER: number;
declare const JOY_VR_ANALOG_GRIP: number;
declare const JOY_OPENVR_TOUCHPADX: number;
declare const JOY_OPENVR_TOUCHPADY: number;
declare const MIDI_MESSAGE_NOTE_OFF: number;
declare const MIDI_MESSAGE_NOTE_ON: number;
declare const MIDI_MESSAGE_AFTERTOUCH: number;
declare const MIDI_MESSAGE_CONTROL_CHANGE: number;
declare const MIDI_MESSAGE_PROGRAM_CHANGE: number;
declare const MIDI_MESSAGE_CHANNEL_PRESSURE: number;
declare const MIDI_MESSAGE_PITCH_BEND: number;
declare const MIDI_MESSAGE_SYSTEM_EXCLUSIVE: number;
declare const MIDI_MESSAGE_QUARTER_FRAME: number;
declare const MIDI_MESSAGE_SONG_POSITION_POINTER: number;
declare const MIDI_MESSAGE_SONG_SELECT: number;
declare const MIDI_MESSAGE_TUNE_REQUEST: number;
declare const MIDI_MESSAGE_TIMING_CLOCK: number;
declare const MIDI_MESSAGE_START: number;
declare const MIDI_MESSAGE_CONTINUE: number;
declare const MIDI_MESSAGE_STOP: number;
declare const MIDI_MESSAGE_ACTIVE_SENSING: number;
declare const MIDI_MESSAGE_SYSTEM_RESET: number;
declare const OK: number;
declare const FAILED: number;
declare const ERR_UNAVAILABLE: number;
declare const ERR_UNCONFIGURED: number;
declare const ERR_UNAUTHORIZED: number;
declare const ERR_PARAMETER_RANGE_ERROR: number;
declare const ERR_OUT_OF_MEMORY: number;
declare const ERR_FILE_NOT_FOUND: number;
declare const ERR_FILE_BAD_DRIVE: number;
declare const ERR_FILE_BAD_PATH: number;
declare const ERR_FILE_NO_PERMISSION: number;
declare const ERR_FILE_ALREADY_IN_USE: number;
declare const ERR_FILE_CANT_OPEN: number;
declare const ERR_FILE_CANT_WRITE: number;
declare const ERR_FILE_CANT_READ: number;
declare const ERR_FILE_UNRECOGNIZED: number;
declare const ERR_FILE_CORRUPT: number;
declare const ERR_FILE_MISSING_DEPENDENCIES: number;
declare const ERR_FILE_EOF: number;
declare const ERR_CANT_OPEN: number;
declare const ERR_CANT_CREATE: number;
declare const ERR_QUERY_FAILED: number;
declare const ERR_ALREADY_IN_USE: number;
declare const ERR_LOCKED: number;
declare const ERR_TIMEOUT: number;
declare const ERR_CANT_CONNECT: number;
declare const ERR_CANT_RESOLVE: number;
declare const ERR_CONNECTION_ERROR: number;
declare const ERR_CANT_ACQUIRE_RESOURCE: number;
declare const ERR_CANT_FORK: number;
declare const ERR_INVALID_DATA: number;
declare const ERR_INVALID_PARAMETER: number;
declare const ERR_ALREADY_EXISTS: number;
declare const ERR_DOES_NOT_EXIST: number;
declare const ERR_DATABASE_CANT_READ: number;
declare const ERR_DATABASE_CANT_WRITE: number;
declare const ERR_COMPILATION_FAILED: number;
declare const ERR_METHOD_NOT_FOUND: number;
declare const ERR_LINK_FAILED: number;
declare const ERR_SCRIPT_FAILED: number;
declare const ERR_CYCLIC_LINK: number;
declare const ERR_INVALID_DECLARATION: number;
declare const ERR_DUPLICATE_SYMBOL: number;
declare const ERR_PARSE_ERROR: number;
declare const ERR_BUSY: number;
declare const ERR_SKIP: number;
declare const ERR_HELP: number;
declare const ERR_BUG: number;
declare const ERR_PRINTER_ON_FIRE: number;
declare const PROPERTY_HINT_NONE: number;
declare const PROPERTY_HINT_RANGE: number;
declare const PROPERTY_HINT_EXP_RANGE: number;
declare const PROPERTY_HINT_ENUM: number;
declare const PROPERTY_HINT_ENUM_SUGGESTION: number;
declare const PROPERTY_HINT_EXP_EASING: number;
declare const PROPERTY_HINT_LENGTH: number;
declare const PROPERTY_HINT_LINK: number;
declare const PROPERTY_HINT_KEY_ACCEL: number;
declare const PROPERTY_HINT_FLAGS: number;
declare const PROPERTY_HINT_LAYERS_2D_RENDER: number;
declare const PROPERTY_HINT_LAYERS_2D_PHYSICS: number;
declare const PROPERTY_HINT_LAYERS_2D_NAVIGATION: number;
declare const PROPERTY_HINT_LAYERS_3D_RENDER: number;
declare const PROPERTY_HINT_LAYERS_3D_PHYSICS: number;
declare const PROPERTY_HINT_LAYERS_3D_NAVIGATION: number;
declare const PROPERTY_HINT_FILE: number;
declare const PROPERTY_HINT_DIR: number;
declare const PROPERTY_HINT_GLOBAL_FILE: number;
declare const PROPERTY_HINT_GLOBAL_DIR: number;
declare const PROPERTY_HINT_RESOURCE_TYPE: number;
declare const PROPERTY_HINT_MULTILINE_TEXT: number;
declare const PROPERTY_HINT_PLACEHOLDER_TEXT: number;
declare const PROPERTY_HINT_COLOR_NO_ALPHA: number;
declare const PROPERTY_HINT_IMAGE_COMPRESS_LOSSY: number;
declare const PROPERTY_HINT_IMAGE_COMPRESS_LOSSLESS: number;
declare const PROPERTY_HINT_OBJECT_ID: number;
declare const PROPERTY_HINT_TYPE_STRING: number;
declare const PROPERTY_HINT_NODE_PATH_TO_EDITED_NODE: number;
declare const PROPERTY_HINT_METHOD_OF_VARIANT_TYPE: number;
declare const PROPERTY_HINT_METHOD_OF_BASE_TYPE: number;
declare const PROPERTY_HINT_METHOD_OF_INSTANCE: number;
declare const PROPERTY_HINT_METHOD_OF_SCRIPT: number;
declare const PROPERTY_HINT_PROPERTY_OF_VARIANT_TYPE: number;
declare const PROPERTY_HINT_PROPERTY_OF_BASE_TYPE: number;
declare const PROPERTY_HINT_PROPERTY_OF_INSTANCE: number;
declare const PROPERTY_HINT_PROPERTY_OF_SCRIPT: number;
declare const PROPERTY_HINT_OBJECT_TOO_BIG: number;
declare const PROPERTY_HINT_NODE_PATH_VALID_TYPES: number;
declare const PROPERTY_HINT_SAVE_FILE: number;
declare const PROPERTY_HINT_LOCALE_ID: number;
declare const PROPERTY_HINT_MAX: number;
declare const PROPERTY_USAGE_STORAGE: number;
declare const PROPERTY_USAGE_EDITOR: number;
declare const PROPERTY_USAGE_NETWORK: number;
declare const PROPERTY_USAGE_EDITOR_HELPER: number;
declare const PROPERTY_USAGE_CHECKABLE: number;
declare const PROPERTY_USAGE_CHECKED: number;
declare const PROPERTY_USAGE_INTERNATIONALIZED: number;
declare const PROPERTY_USAGE_GROUP: number;
declare const PROPERTY_USAGE_CATEGORY: number;
declare const PROPERTY_USAGE_NO_INSTANCE_STATE: number;
declare const PROPERTY_USAGE_RESTART_IF_CHANGED: number;
declare const PROPERTY_USAGE_SCRIPT_VARIABLE: number;
declare const PROPERTY_USAGE_DEFAULT: number;
declare const PROPERTY_USAGE_DEFAULT_INTL: number;
declare const PROPERTY_USAGE_NOEDITOR: number;
declare const METHOD_FLAG_NORMAL: number;
declare const METHOD_FLAG_EDITOR: number;
declare const METHOD_FLAG_NOSCRIPT: number;
declare const METHOD_FLAG_CONST: number;
declare const METHOD_FLAG_REVERSE: number;
declare const METHOD_FLAG_VIRTUAL: number;
declare const METHOD_FLAG_FROM_SCRIPT: number;
declare const METHOD_FLAG_VARARG: number;
declare const METHOD_FLAGS_DEFAULT: number;
declare const TYPE_NIL: number;
declare const TYPE_BOOL: number;
declare const TYPE_INT: number;
declare const TYPE_REAL: number;
declare const TYPE_STRING: number;
declare const TYPE_VECTOR2: number;
declare const TYPE_RECT2: number;
declare const TYPE_VECTOR3: number;
declare const TYPE_TRANSFORM2D: number;
declare const TYPE_PLANE: number;
declare const TYPE_QUAT: number;
declare const TYPE_AABB: number;
declare const TYPE_BASIS: number;
declare const TYPE_TRANSFORM: number;
declare const TYPE_COLOR: number;
declare const TYPE_NODE_PATH: number;
declare const TYPE_RID: number;
declare const TYPE_OBJECT: number;
declare const TYPE_DICTIONARY: number;
declare const TYPE_ARRAY: number;
declare const TYPE_RAW_ARRAY: number;
declare const TYPE_INT_ARRAY: number;
declare const TYPE_REAL_ARRAY: number;
declare const TYPE_STRING_ARRAY: number;
declare const TYPE_VECTOR2_ARRAY: number;
declare const TYPE_VECTOR3_ARRAY: number;
declare const TYPE_COLOR_ARRAY: number;
declare const TYPE_MAX: number;
declare const OP_EQUAL: number;
declare const OP_NOT_EQUAL: number;
declare const OP_LESS: number;
declare const OP_LESS_EQUAL: number;
declare const OP_GREATER: number;
declare const OP_GREATER_EQUAL: number;
declare const OP_ADD: number;
declare const OP_SUBTRACT: number;
declare const OP_MULTIPLY: number;
declare const OP_DIVIDE: number;
declare const OP_NEGATE: number;
declare const OP_POSITIVE: number;
declare const OP_MODULE: number;
declare const OP_STRING_CONCAT: number;
declare const OP_SHIFT_LEFT: number;
declare const OP_SHIFT_RIGHT: number;
declare const OP_BIT_AND: number;
declare const OP_BIT_OR: number;
declare const OP_BIT_XOR: number;
declare const OP_BIT_NEGATE: number;
declare const OP_AND: number;
declare const OP_OR: number;
declare const OP_XOR: number;
declare const OP_NOT: number;
declare const OP_IN: number;
declare const OP_MAX: number;

declare function sin(x: number): number;
declare function cos(x: number): number;
declare function tan(x: number): number;
declare function sinh(x: number): number;
declare function cosh(x: number): number;
declare function tanh(x: number): number;
declare function asin(x: number): number;
declare function acos(x: number): number;
declare function atan(x: number): number;
declare function atan2(y: number, x: number): number;
declare function sqrt(x: number): number;
declare function fmod(a: number, b: number): number;
declare function fposmod(a: number, b: number): number;
declare function posmod(a: number, b: number): number;
declare function floor(x: number): number;
declare function ceil(x: number): number;
declare function round(x: number): number;
declare function abs(s: number): number;
declare function sign(s: number): number;
declare function pow(a: number, b: number): number;
declare function log(x: number): number;
declare function exp(x: number): number;
declare function is_nan(s: number): boolean;
declare function is_inf(s: number): boolean;
declare function is_equal_approx(a: number, b: number): boolean;
declare function is_zero_approx(s: number): boolean;
declare function ease(a: number, b: number): number;
declare function decimals(step: number): number;
declare function step_decimals(step: number): number;
declare function stepify(a: number, b: number): number;
declare function lerp(from: any, to: any, weight: number): void;
declare function lerp_angle(a: number, b: number, c: number): number;
declare function inverse_lerp(a: number, b: number, c: number): number;
declare function range_lerp(value: number, istart: number, istop: number, ostart: number, ostop: number): number;
declare function smoothstep(a: number, b: number, c: number): number;
declare function move_toward(a: number, b: number, c: number): number;
declare function dectime(a: number, b: number, c: number): number;
declare function randomize(): void;
declare function randi(): number;
declare function randf(): number;
declare function rand_range(a: number, b: number): number;
declare function seed(seed: number): void;
declare function rand_seed(seed: number): any[];
declare function deg2rad(x: number): number;
declare function rad2deg(x: number): number;
declare function linear2db(x: number): number;
declare function db2linear(x: number): number;
declare function polar2cartesian(a: number, b: number): Vector2;
declare function cartesian2polar(a: number, b: number): Vector2;
declare function wrapi(value: number, min: number, max: number): number;
declare function wrapf(a: number, b: number, c: number): number;
declare function max(a: number, b: number): number;
declare function min(a: number, b: number): number;
declare function clamp(value: number, min: number, max: number): number;
declare function nearest_po2(value: number): number;
declare function weakref(...args: any[]): void;
declare function funcref(...args: any[]): void;
declare function convert(...args: any[]): void;
declare function typeof(what: any): number;
declare function type_exists(type: string): boolean;
declare function char(...args: any[]): void;
declare function ord(...args: any[]): void;
declare function str(...args: any[]): void;
declare function print(...args: any[]): void;
declare function printt(...args: any[]): void;
declare function prints(...args: any[]): void;
declare function printerr(...args: any[]): void;
declare function printraw(...args: any[]): void;
declare function print_debug(...args: any[]): void;
declare function push_error(...args: any[]): void;
declare function push_warning(...args: any[]): void;
declare function var2str(...args: any[]): void;
declare function str2var(...args: any[]): void;
declare function var2bytes(...args: any[]): void;
declare function bytes2var(...args: any[]): void;
declare function range(...args: any[]): void;
declare function load(path: string): Resource;
declare function inst2dict(...args: any[]): void;
declare function dict2inst(...args: any[]): void;
declare function validate_json(json: string): string;
declare function parse_json(json: string): void;
declare function to_json(value: any): string;
declare function hash(...args: any[]): void;
declare function Color8(...args: any[]): void;
declare function ColorN(...args: any[]): void;
declare function instance_from_id(...args: any[]): void;
declare function len(what: any): number;
declare function is_instance_valid(instance: GodotObject): boolean;
declare function deep_equal(...args: any[]): void;

declare class Vector2 {
    constructor(...args: any[]);
    x: number;
    y: number;
    length(): number;
    angle(): number;
    angle_to(to: Vector2): number;
    angle_to_point(to: Vector2): number;
    direction_to(b: Vector2): Vector2;
    distance_to(to: Vector2): number;
    distance_squared_to(to: Vector2): number;
    length_squared(): number;
    normalized(): Vector2;
    is_normalized(): boolean;
    is_equal_approx(v: Vector2): boolean;
    is_zero_approx(): boolean;
    posmod(mod: number): Vector2;
    posmodv(modv: Vector2): Vector2;
    project(b: Vector2): Vector2;
    linear_interpolate(to: Vector2, weight: number): Vector2;
    slerp(to: Vector2, weight: number): Vector2;
    cubic_interpolate(b: Vector2, pre_a: Vector2, post_b: Vector2, weight: number): Vector2;
    move_toward(to: Vector2, delta: number): Vector2;
    rotated(angle: number): Vector2;
    tangent(): Vector2;
    floor(): Vector2;
    ceil(): Vector2;
    round(): Vector2;
    snapped(by: Vector2): Vector2;
    aspect(): number;
    dot(_with: Vector2): number;
    slide(n: Vector2): Vector2;
    bounce(n: Vector2): Vector2;
    reflect(n: Vector2): Vector2;
    cross(_with: Vector2): number;
    abs(): Vector2;
    clamped(length: number): Vector2;
    limit_length(length?: number): Vector2;
    sign(): Vector2;
    add(other: Vector2 | number): Vector2;
    sub(other: Vector2 | number): Vector2;
    mul(other: Vector2 | number): Vector2;
    div(other: Vector2 | number): Vector2;
    neg(): Vector2;
    eq(other: Vector2): boolean;
    clone(): Vector2;
    toString(): string;
    static readonly AXIS_X: Vector2;
    static readonly AXIS_Y: Vector2;
    static readonly ZERO: Vector2;
    static readonly ONE: Vector2;
    static readonly INF: Vector2;
    static readonly LEFT: Vector2;
    static readonly RIGHT: Vector2;
    static readonly UP: Vector2;
    static readonly DOWN: Vector2;
}

declare class Rect2 {
    constructor(...args: any[]);
    position: Vector2;
    size: Vector2;
    end: Vector2;
    is_equal_approx(rect: Rect2): boolean;
    abs(): Rect2;
    get_area(): number;
    get_center(): Vector2;
    has_no_area(): boolean;
    has_point(point: Vector2): boolean;
    intersects(b: Rect2, include_borders?: boolean): boolean;
    encloses(b: Rect2): boolean;
    clip(b: Rect2): Rect2;
    merge(b: Rect2): Rect2;
    expand(to: Vector2): Rect2;
    grow(by: number): Rect2;
    grow_margin(margin: number, by: number): Rect2;
    grow_individual(left: number, top: number, right: number,  bottom: number): Rect2;
    add(other: Rect2 | number): Rect2;
    sub(other: Rect2 | number): Rect2;
    mul(other: Rect2 | number): Rect2;
    div(other: Rect2 | number): Rect2;
    neg(): Rect2;
    eq(other: Rect2): boolean;
    clone(): Rect2;
    toString(): string;
}

declare class Vector3 {
    constructor(...args: any[]);
    x: number;
    y: number;
    z: number;
    length(): number;
    angle_to(to: Vector3): number;
    direction_to(b: Vector3): Vector3;
    distance_to(b: Vector3): number;
    distance_squared_to(b: Vector3): number;
    length_squared(): number;
    normalized(): Vector3;
    is_normalized(): boolean;
    is_equal_approx(v: Vector3): boolean;
    is_zero_approx(): boolean;
    posmod(mod: number): Vector3;
    posmodv(modv: Vector3): Vector3;
    project(b: Vector3): Vector3;
    linear_interpolate(to: Vector3, weight: number): Vector3;
    slerp(to: Vector3, weight: number): Vector3;
    cubic_interpolate(b: Vector3, pre_a: Vector3, post_b: Vector3, weight: number): Vector3;
    move_toward(to: Vector3, delta: number): Vector3;
    rotated(axis: Vector3, angle: number): Vector3;
    floor(): Vector3;
    ceil(): Vector3;
    round(): Vector3;
    snapped(by: Vector3): Vector3;
    dot(b: Vector3): number;
    slide(n: Vector3): Vector3;
    bounce(n: Vector3): Vector3;
    reflect(n: Vector3): Vector3;
    cross(b: Vector3): Vector3;
    abs(): Vector3;
    limit_length(length?: number): Vector3;
    sign(): Vector3;
    min_axis(): number;
    max_axis(): number;
    signed_angle_to(to: Vector3, axis: Vector3): number;
    inverse(): Vector3;
    outer(b: Vector3): Basis;
    to_diagonal_matrix(): Basis;
    add(other: Vector3 | number): Vector3;
    sub(other: Vector3 | number): Vector3;
    mul(other: Vector3 | number): Vector3;
    div(other: Vector3 | number): Vector3;
    neg(): Vector3;
    eq(other: Vector3): boolean;
    clone(): Vector3;
    toString(): string;
    static readonly AXIS_X: Vector3;
    static readonly AXIS_Y: Vector3;
    static readonly AXIS_Z: Vector3;
    static readonly ZERO: Vector3;
    static readonly ONE: Vector3;
    static readonly INF: Vector3;
    static readonly LEFT: Vector3;
    static readonly RIGHT: Vector3;
    static readonly UP: Vector3;
    static readonly DOWN: Vector3;
    static readonly FORWARD: Vector3;
    static readonly BACK: Vector3;
}

declare class Transform2D {
    constructor(...args: any[]);
    x: Vector2;
    y: Vector2;
    origin: Vector2;
    is_equal_approx(transform: Transform2D): boolean;
    rotated(angle: number): Transform2D;
    inverse(): Transform2D;
    xform(v: any): void;
    affine_inverse(): Transform2D;
    get_rotation(): number;
    get_origin(): Vector2;
    get_scale(): Vector2;
    orthonormalized(): Transform2D;
    scaled(scale: Vector2): Transform2D;
    translated(offset: Vector2): Transform2D;
    xform_inv(v: any): void;
    determinant(): number;
    basis_xform(v: Vector2): Vector2;
    basis_xform_inv(v: Vector2): Vector2;
    interpolate_with(transform: Transform2D, weight: number): Transform2D;
    add(other: Transform2D | number): Transform2D;
    sub(other: Transform2D | number): Transform2D;
    mul(other: Transform2D | number): Transform2D;
    div(other: Transform2D | number): Transform2D;
    neg(): Transform2D;
    eq(other: Transform2D): boolean;
    clone(): Transform2D;
    toString(): string;
    static readonly IDENTITY: Transform2D;
    static readonly FLIP_X: Transform2D;
    static readonly FLIP_Y: Transform2D;
}

declare class Plane {
    constructor(...args: any[]);
    normal: Vector3;
    x: number;
    y: number;
    z: number;
    d: number;
    distance_to(point: Vector3): number;
    normalized(): Plane;
    is_equal_approx(plane: Plane): boolean;
    project(point: Vector3): Vector3;
    has_point(point: Vector3, epsilon?: number): boolean;
    center(): Vector3;
    get_any_point(): Vector3;
    is_point_over(point: Vector3): boolean;
    intersect_3(b: Plane, c: Plane): Vector3;
    intersects_ray(from: Vector3, dir: Vector3): Vector3;
    intersects_segment(begin: Vector3, end: Vector3): Vector3;
    add(other: Plane | number): Plane;
    sub(other: Plane | number): Plane;
    mul(other: Plane | number): Plane;
    div(other: Plane | number): Plane;
    neg(): Plane;
    eq(other: Plane): boolean;
    clone(): Plane;
    toString(): string;
    static readonly PLANE_YZ: Plane;
    static readonly PLANE_XZ: Plane;
    static readonly PLANE_XY: Plane;
}

declare class Quat {
    constructor(...args: any[]);
    x: number;
    y: number;
    z: number;
    w: number;
    length(): number;
    angle_to(to: Quat): number;
    length_squared(): number;
    normalized(): Quat;
    is_normalized(): boolean;
    is_equal_approx(quat: Quat): boolean;
    slerp(to: Quat, weight: number): Quat;
    dot(b: Quat): number;
    inverse(): Quat;
    xform(v: Vector3): Vector3;
    slerpni(to: Quat, weight: number): Quat;
    cubic_slerp(b: Quat, pre_a: Quat, post_b: Quat, weight: number): Quat;
    get_euler(): Vector3;
    set_euler(euler: Vector3): void;
    set_axis_angle(axis: Vector3, angle: number): void;
    set_shortest_arc(from: Vector3, to: Vector3): boolean;
    add(other: Quat | number): Quat;
    sub(other: Quat | number): Quat;
    mul(other: Quat | number): Quat;
    div(other: Quat | number): Quat;
    neg(): Quat;
    eq(other: Quat): boolean;
    clone(): Quat;
    toString(): string;
    static readonly IDENTITY: Quat;
}

declare class AABB {
    constructor(...args: any[]);
    position: Vector3;
    size: Vector3;
    end: Vector3;
    is_equal_approx(aabb: AABB): boolean;
    abs(): AABB;
    get_area(): number;
    get_center(): Vector3;
    has_no_area(): boolean;
    has_point(point: Vector3): boolean;
    intersects(_with: AABB): boolean;
    encloses(_with: AABB): boolean;
    merge(_with: AABB): AABB;
    expand(to_point: Vector3): AABB;
    grow(by: number): AABB;
    intersects_segment(from: Vector3, to: Vector3): boolean;
    has_no_surface(): boolean;
    intersects_plane(plane: Plane): boolean;
    intersection(_with: AABB): AABB;
    get_support(dir: Vector3): Vector3;
    get_longest_axis(): Vector3;
    get_longest_axis_index(): number;
    get_longest_axis_size(): number;
    get_shortest_axis(): Vector3;
    get_shortest_axis_index(): number;
    get_shortest_axis_size(): number;
    get_endpoint(idx: number): Vector3;
    add(other: AABB | number): AABB;
    sub(other: AABB | number): AABB;
    mul(other: AABB | number): AABB;
    div(other: AABB | number): AABB;
    neg(): AABB;
    eq(other: AABB): boolean;
    clone(): AABB;
    toString(): string;
}

declare class Basis {
    constructor(...args: any[]);
    x: Vector3;
    y: Vector3;
    z: Vector3;
    is_equal_approx(b: Basis, epsilon?: number): boolean;
    slerp(to: Basis, weight: number): Basis;
    rotated(axis: Vector3, angle: number): Basis;
    inverse(): Basis;
    xform(v: Vector3): Vector3;
    get_euler(): Vector3;
    get_scale(): Vector3;
    orthonormalized(): Basis;
    scaled(scale: Vector3): Basis;
    xform_inv(v: Vector3): Vector3;
    determinant(): number;
    transposed(): Basis;
    tdotx(_with: Vector3): number;
    tdoty(_with: Vector3): number;
    tdotz(_with: Vector3): number;
    get_orthogonal_index(): number;
    get_rotation_quat(): Quat;
    add(other: Basis | number): Basis;
    sub(other: Basis | number): Basis;
    mul(other: Basis | number): Basis;
    div(other: Basis | number): Basis;
    neg(): Basis;
    eq(other: Basis): boolean;
    clone(): Basis;
    toString(): string;
    static readonly IDENTITY: Basis;
    static readonly FLIP_X: Basis;
    static readonly FLIP_Y: Basis;
    static readonly FLIP_Z: Basis;
}

declare class Transform {
    constructor(...args: any[]);
    basis: Basis;
    origin: Vector3;
    is_equal_approx(transform: Transform): boolean;
    rotated(axis: Vector3, angle: number): Transform;
    inverse(): Transform;
    xform(v: any): void;
    affine_inverse(): Transform;
    orthonormalized(): Transform;
    scaled(scale: Vector3): Transform;
    translated(offset: Vector3): Transform;
    xform_inv(v: any): void;
    interpolate_with(transform: Transform, weight: number): Transform;
    looking_at(target: Vector3, up: Vector3): Transform;
    add(other: Transform | number): Transform;
    sub(other: Transform | number): Transform;
    mul(other: Transform | number): Transform;
    div(other: Transform | number): Transform;
    neg(): Transform;
    eq(other: Transform): boolean;
    clone(): Transform;
    toString(): string;
    static readonly IDENTITY: Transform;
    static readonly FLIP_X: Transform;
    static readonly FLIP_Y: Transform;
    static readonly FLIP_Z: Transform;
}

declare class Color {
    constructor(...args: any[]);
    r: number;
    g: number;
    b: number;
    a: number;
    h: number;
    s: number;
    v: number;
    r8: number;
    g8: number;
    b8: number;
    a8: number;
    is_equal_approx(color: Color): boolean;
    linear_interpolate(to: Color, weight: number): Color;
    to_argb32(): number;
    to_abgr32(): number;
    to_rgba32(): number;
    to_argb64(): number;
    to_abgr64(): number;
    to_rgba64(): number;
    gray(): number;
    get_luminance(): number;
    inverted(): Color;
    contrasted(): Color;
    blend(over: Color): Color;
    lightened(amount: number): Color;
    darkened(amount: number): Color;
    to_html(with_alpha?: boolean): string;
    from_hsv(h: number, s: number, v: number, a?: number): Color;
    add(other: Color | number): Color;
    sub(other: Color | number): Color;
    mul(other: Color | number): Color;
    div(other: Color | number): Color;
    neg(): Color;
    eq(other: Color): boolean;
    clone(): Color;
    toString(): string;
    static readonly aliceblue: Color;
    static readonly antiquewhite: Color;
    static readonly aqua: Color;
    static readonly aquamarine: Color;
    static readonly azure: Color;
    static readonly beige: Color;
    static readonly bisque: Color;
    static readonly black: Color;
    static readonly blanchedalmond: Color;
    static readonly blue: Color;
    static readonly blueviolet: Color;
    static readonly brown: Color;
    static readonly burlywood: Color;
    static readonly cadetblue: Color;
    static readonly chartreuse: Color;
    static readonly chocolate: Color;
    static readonly coral: Color;
    static readonly cornflower: Color;
    static readonly cornsilk: Color;
    static readonly crimson: Color;
    static readonly cyan: Color;
    static readonly darkblue: Color;
    static readonly darkcyan: Color;
    static readonly darkgoldenrod: Color;
    static readonly darkgray: Color;
    static readonly darkgreen: Color;
    static readonly darkkhaki: Color;
    static readonly darkmagenta: Color;
    static readonly darkolivegreen: Color;
    static readonly darkorange: Color;
    static readonly darkorchid: Color;
    static readonly darkred: Color;
    static readonly darksalmon: Color;
    static readonly darkseagreen: Color;
    static readonly darkslateblue: Color;
    static readonly darkslategray: Color;
    static readonly darkturquoise: Color;
    static readonly darkviolet: Color;
    static readonly deeppink: Color;
    static readonly deepskyblue: Color;
    static readonly dimgray: Color;
    static readonly dodgerblue: Color;
    static readonly firebrick: Color;
    static readonly floralwhite: Color;
    static readonly forestgreen: Color;
    static readonly fuchsia: Color;
    static readonly gainsboro: Color;
    static readonly ghostwhite: Color;
    static readonly gold: Color;
    static readonly goldenrod: Color;
    static readonly gray: Color;
    static readonly green: Color;
    static readonly greenyellow: Color;
    static readonly honeydew: Color;
    static readonly hotpink: Color;
    static readonly indianred: Color;
    static readonly indigo: Color;
    static readonly ivory: Color;
    static readonly khaki: Color;
    static readonly lavender: Color;
    static readonly lavenderblush: Color;
    static readonly lawngreen: Color;
    static readonly lemonchiffon: Color;
    static readonly lightblue: Color;
    static readonly lightcoral: Color;
    static readonly lightcyan: Color;
    static readonly lightgoldenrod: Color;
    static readonly lightgray: Color;
    static readonly lightgreen: Color;
    static readonly lightpink: Color;
    static readonly lightsalmon: Color;
    static readonly lightseagreen: Color;
    static readonly lightskyblue: Color;
    static readonly lightslategray: Color;
    static readonly lightsteelblue: Color;
    static readonly lightyellow: Color;
    static readonly lime: Color;
    static readonly limegreen: Color;
    static readonly linen: Color;
    static readonly magenta: Color;
    static readonly maroon: Color;
    static readonly mediumaquamarine: Color;
    static readonly mediumblue: Color;
    static readonly mediumorchid: Color;
    static readonly mediumpurple: Color;
    static readonly mediumseagreen: Color;
    static readonly mediumslateblue: Color;
    static readonly mediumspringgreen: Color;
    static readonly mediumturquoise: Color;
    static readonly mediumvioletred: Color;
    static readonly midnightblue: Color;
    static readonly mintcream: Color;
    static readonly mistyrose: Color;
    static readonly moccasin: Color;
    static readonly navajowhite: Color;
    static readonly navyblue: Color;
    static readonly oldlace: Color;
    static readonly olive: Color;
    static readonly olivedrab: Color;
    static readonly orange: Color;
    static readonly orangered: Color;
    static readonly orchid: Color;
    static readonly palegoldenrod: Color;
    static readonly palegreen: Color;
    static readonly paleturquoise: Color;
    static readonly palevioletred: Color;
    static readonly papayawhip: Color;
    static readonly peachpuff: Color;
    static readonly peru: Color;
    static readonly pink: Color;
    static readonly plum: Color;
    static readonly powderblue: Color;
    static readonly purple: Color;
    static readonly rebeccapurple: Color;
    static readonly red: Color;
    static readonly rosybrown: Color;
    static readonly royalblue: Color;
    static readonly saddlebrown: Color;
    static readonly salmon: Color;
    static readonly sandybrown: Color;
    static readonly seagreen: Color;
    static readonly seashell: Color;
    static readonly sienna: Color;
    static readonly silver: Color;
    static readonly skyblue: Color;
    static readonly slateblue: Color;
    static readonly slategray: Color;
    static readonly snow: Color;
    static readonly springgreen: Color;
    static readonly steelblue: Color;
    static readonly tan: Color;
    static readonly teal: Color;
    static readonly thistle: Color;
    static readonly tomato: Color;
    static readonly transparent: Color;
    static readonly turquoise: Color;
    static readonly violet: Color;
    static readonly webgray: Color;
    static readonly webgreen: Color;
    static readonly webmaroon: Color;
    static readonly webpurple: Color;
    static readonly wheat: Color;
    static readonly white: Color;
    static readonly whitesmoke: Color;
    static readonly yellow: Color;
    static readonly yellowgreen: Color;
}

declare class NodePath {
    constructor(...args: any[]);
    is_absolute(): boolean;
    get_name_count(): number;
    get_name(idx: number): string;
    get_subname_count(): number;
    get_subname(idx: number): string;
    get_concatenated_subnames(): string;
    get_as_property_path(): NodePath;
    is_empty(): boolean;
    add(other: NodePath | number): NodePath;
    sub(other: NodePath | number): NodePath;
    mul(other: NodePath | number): NodePath;
    div(other: NodePath | number): NodePath;
    neg(): NodePath;
    eq(other: NodePath): boolean;
    clone(): NodePath;
    toString(): string;
}

declare class RID {
    constructor(...args: any[]);
    get_id(): number;
    add(other: RID | number): RID;
    sub(other: RID | number): RID;
    mul(other: RID | number): RID;
    div(other: RID | number): RID;
    neg(): RID;
    eq(other: RID): boolean;
    clone(): RID;
    toString(): string;
}

declare function PoolByteArray(sizeOrArray?: number | ArrayLike<number>): Uint8Array;
declare function PoolIntArray(sizeOrArray?: number | ArrayLike<number>): Int32Array;
declare function PoolRealArray(sizeOrArray?: number | ArrayLike<number>): Float32Array;
declare function PoolStringArray(arr?: string[]): string[];
declare function PoolVector2Array(arr?: Vector2[]): Vector2[];
declare function PoolVector3Array(arr?: Vector3[]): Vector3[];
declare function PoolColorArray(arr?: Color[]): Color[];

declare class GodotObject {
    static new(): GodotObject;
    free(): void;
    once(signal_name: string): Promise<any>;
    toString(): string;
    free(): void;
    get_class(): string;
    is_class(_class: string): boolean;
    set(property: string, value: any): void;
    get(property: string): any;
    set_indexed(property_path: NodePath | string, value: any): void;
    get_indexed(property_path: NodePath | string): any;
    get_property_list(): any[];
    get_method_list(): any[];
    notification(what: number, reversed?: boolean): void;
    to_string(): string;
    get_instance_id(): number;
    set_script(script: Reference): void;
    get_script(): Reference;
    set_meta(name: string, value: any): void;
    remove_meta(name: string): void;
    get_meta(name: string, _default?: any): any;
    has_meta(name: string): boolean;
    get_meta_list(): string[];
    add_user_signal(signal: string, arguments?: any[]): void;
    has_user_signal(signal: string): boolean;
    emit_signal(signal: string, ...args: any[]): void;
    call(method: string, ...args: any[]): any;
    call_deferred(method: string, ...args: any[]): void;
    set_deferred(property: string, value: any): void;
    callv(method: string, arg_array: any[]): any;
    has_method(method: string): boolean;
    has_signal(signal: string): boolean;
    get_signal_list(): any[];
    get_signal_connection_list(signal: string): any[];
    get_incoming_connections(): any[];
    connect(signal: string, target: GodotObject, method: string, binds?: any[], flags?: number): number;
    disconnect(signal: string, target: GodotObject, method: string): void;
    is_connected(signal: string, target: GodotObject, method: string): boolean;
    set_block_signals(enable: boolean): void;
    is_blocking_signals(): boolean;
    property_list_changed_notify(): void;
    set_message_translation(enable: boolean): void;
    can_translate_messages(): boolean;
    tr(message: string): string;
    is_queued_for_deletion(): boolean;
    static readonly NOTIFICATION_POSTINITIALIZE: number;
    static readonly NOTIFICATION_PREDELETE: number;
    static readonly CONNECT_DEFERRED: number;
    static readonly CONNECT_PERSIST: number;
    static readonly CONNECT_ONESHOT: number;
    static readonly CONNECT_REFERENCE_COUNTED: number;
    static readonly ConnectFlags: { readonly CONNECT_DEFERRED: number; readonly CONNECT_PERSIST: number; readonly CONNECT_ONESHOT: number; readonly CONNECT_REFERENCE_COUNTED: number };
}

declare class Reference extends GodotObject {
    static new(): Reference;
    init_ref(): boolean;
    reference(): boolean;
    unreference(): boolean;
}

declare class ResourceFormatLoader extends Reference {
    static new(): ResourceFormatLoader;
    load(path: string, original_path: string, no_subresource_cache: boolean): any;
    get_recognized_extensions(): string[];
    handles_type(typename: string): boolean;
    get_resource_type(path: string): string;
    get_dependencies(path: string, add_types: string): void;
    rename_dependencies(path: string, renames: string): number;
}

declare class ResourceFormatSaver extends Reference {
    static new(): ResourceFormatSaver;
    save(path: string, resource: Resource, flags: number): number;
    get_recognized_extensions(resource: Resource): string[];
    recognize(resource: Resource): boolean;
}

declare class Resource extends Reference {
    static new(): Resource;
    set_path(path: string): void;
    take_over_path(path: string): void;
    get_path(): string;
    set_name(name: string): void;
    get_name(): string;
    get_rid(): RID;
    set_local_to_scene(enable: boolean): void;
    is_local_to_scene(): boolean;
    get_local_scene(): Node;
    setup_local_to_scene(): void;
    emit_changed(): void;
    duplicate(subresources?: boolean): Resource;
    resource_local_to_scene: boolean;
    resource_path: string;
    resource_name: string;
}

declare class Script extends Resource {
    static new(): Script;
    can_instance(): boolean;
    instance_has(base_object: GodotObject): boolean;
    has_source_code(): boolean;
    get_source_code(): string;
    set_source_code(source: string): void;
    reload(keep_state?: boolean): number;
    get_base_script(): Script;
    get_instance_base_type(): string;
    has_script_signal(signal_name: string): boolean;
    get_script_property_list(): any[];
    get_script_method_list(): any[];
    get_script_signal_list(): any[];
    get_script_constant_map(): Record<string, any>;
    get_property_default_value(property: string): any;
    is_tool(): boolean;
    source_code: string;
}

declare class WeakRef extends Reference {
    static new(): WeakRef;
    get_ref(): any;
}

declare class Image extends Resource {
    static new(): Image;
    get_width(): number;
    get_height(): number;
    get_size(): Vector2;
    has_mipmaps(): boolean;
    get_format(): number;
    get_data(): Uint8Array;
    convert(format: number): void;
    get_mipmap_offset(mipmap: number): number;
    resize_to_po2(square?: boolean, interpolation?: number): void;
    resize(width: number, height: number, interpolation?: number): void;
    shrink_x2(): void;
    expand_x2_hq2x(): void;
    crop(width: number, height: number): void;
    flip_x(): void;
    flip_y(): void;
    generate_mipmaps(renormalize?: boolean): number;
    clear_mipmaps(): void;
    create(width: number, height: number, use_mipmaps: boolean, format: number): void;
    create_from_data(width: number, height: number, use_mipmaps: boolean, format: number, data: Uint8Array): void;
    is_empty(): boolean;
    load(path: string): number;
    save_png(path: string): number;
    save_png_to_buffer(): Uint8Array;
    save_exr(path: string, grayscale?: boolean): number;
    detect_alpha(): number;
    is_invisible(): boolean;
    compress(mode: number, source: number, lossy_quality: number): number;
    decompress(): number;
    is_compressed(): boolean;
    fix_alpha_edges(): void;
    premultiply_alpha(): void;
    srgb_to_linear(): void;
    normalmap_to_xy(): void;
    rgbe_to_srgb(): Image;
    bumpmap_to_normalmap(bump_scale?: number): void;
    blit_rect(src: Image, src_rect: Rect2, dst: Vector2): void;
    blit_rect_mask(src: Image, mask: Image, src_rect: Rect2, dst: Vector2): void;
    blend_rect(src: Image, src_rect: Rect2, dst: Vector2): void;
    blend_rect_mask(src: Image, mask: Image, src_rect: Rect2, dst: Vector2): void;
    fill(color: Color): void;
    fill_rect(rect: Rect2, color: Color): void;
    get_used_rect(): Rect2;
    get_rect(rect: Rect2): Image;
    copy_from(src: Image): void;
    _set_data(data: Record<string, any>): void;
    _get_data(): Record<string, any>;
    lock(): void;
    unlock(): void;
    get_pixelv(src: Vector2): Color;
    get_pixel(x: number, y: number): Color;
    set_pixelv(dst: Vector2, color: Color): void;
    set_pixel(x: number, y: number, color: Color): void;
    load_png_from_buffer(buffer: Uint8Array): number;
    load_jpg_from_buffer(buffer: Uint8Array): number;
    load_webp_from_buffer(buffer: Uint8Array): number;
    load_tga_from_buffer(buffer: Uint8Array): number;
    load_bmp_from_buffer(buffer: Uint8Array): number;
    data: Record<string, any>;
    static readonly MAX_WIDTH: number;
    static readonly MAX_HEIGHT: number;
    static readonly FORMAT_L8: number;
    static readonly FORMAT_LA8: number;
    static readonly FORMAT_R8: number;
    static readonly FORMAT_RG8: number;
    static readonly FORMAT_RGB8: number;
    static readonly FORMAT_RGBA8: number;
    static readonly FORMAT_RGBA4444: number;
    static readonly FORMAT_RGBA5551: number;
    static readonly FORMAT_RF: number;
    static readonly FORMAT_RGF: number;
    static readonly FORMAT_RGBF: number;
    static readonly FORMAT_RGBAF: number;
    static readonly FORMAT_RH: number;
    static readonly FORMAT_RGH: number;
    static readonly FORMAT_RGBH: number;
    static readonly FORMAT_RGBAH: number;
    static readonly FORMAT_RGBE9995: number;
    static readonly FORMAT_DXT1: number;
    static readonly FORMAT_DXT3: number;
    static readonly FORMAT_DXT5: number;
    static readonly FORMAT_RGTC_R: number;
    static readonly FORMAT_RGTC_RG: number;
    static readonly FORMAT_BPTC_RGBA: number;
    static readonly FORMAT_BPTC_RGBF: number;
    static readonly FORMAT_BPTC_RGBFU: number;
    static readonly FORMAT_PVRTC2: number;
    static readonly FORMAT_PVRTC2A: number;
    static readonly FORMAT_PVRTC4: number;
    static readonly FORMAT_PVRTC4A: number;
    static readonly FORMAT_ETC: number;
    static readonly FORMAT_ETC2_R11: number;
    static readonly FORMAT_ETC2_R11S: number;
    static readonly FORMAT_ETC2_RG11: number;
    static readonly FORMAT_ETC2_RG11S: number;
    static readonly FORMAT_ETC2_RGB8: number;
    static readonly FORMAT_ETC2_RGBA8: number;
    static readonly FORMAT_ETC2_RGB8A1: number;
    static readonly FORMAT_MAX: number;
    static readonly INTERPOLATE_NEAREST: number;
    static readonly INTERPOLATE_BILINEAR: number;
    static readonly INTERPOLATE_CUBIC: number;
    static readonly INTERPOLATE_TRILINEAR: number;
    static readonly INTERPOLATE_LANCZOS: number;
    static readonly ALPHA_NONE: number;
    static readonly ALPHA_BIT: number;
    static readonly ALPHA_BLEND: number;
    static readonly COMPRESS_S3TC: number;
    static readonly COMPRESS_PVRTC2: number;
    static readonly COMPRESS_PVRTC4: number;
    static readonly COMPRESS_ETC: number;
    static readonly COMPRESS_ETC2: number;
    static readonly COMPRESS_BPTC: number;
    static readonly COMPRESS_MAX: number;
    static readonly COMPRESS_SOURCE_GENERIC: number;
    static readonly COMPRESS_SOURCE_SRGB: number;
    static readonly COMPRESS_SOURCE_NORMAL: number;
    static readonly COMPRESS_SOURCE_LAYERED: number;
    static readonly AlphaMode: { readonly ALPHA_NONE: number; readonly ALPHA_BIT: number; readonly ALPHA_BLEND: number };
    static readonly CompressSource: { readonly COMPRESS_SOURCE_GENERIC: number; readonly COMPRESS_SOURCE_SRGB: number; readonly COMPRESS_SOURCE_NORMAL: number; readonly COMPRESS_SOURCE_LAYERED: number };
    static readonly Interpolation: { readonly INTERPOLATE_NEAREST: number; readonly INTERPOLATE_BILINEAR: number; readonly INTERPOLATE_CUBIC: number; readonly INTERPOLATE_TRILINEAR: number; readonly INTERPOLATE_LANCZOS: number };
    static readonly CompressMode: { readonly COMPRESS_S3TC: number; readonly COMPRESS_PVRTC2: number; readonly COMPRESS_PVRTC4: number; readonly COMPRESS_ETC: number; readonly COMPRESS_ETC2: number; readonly COMPRESS_BPTC: number; readonly COMPRESS_MAX: number };
    static readonly Format: { readonly FORMAT_L8: number; readonly FORMAT_LA8: number; readonly FORMAT_R8: number; readonly FORMAT_RG8: number; readonly FORMAT_RGB8: number; readonly FORMAT_RGBA8: number; readonly FORMAT_RGBA4444: number; readonly FORMAT_RGBA5551: number; readonly FORMAT_RF: number; readonly FORMAT_RGF: number; readonly FORMAT_RGBF: number; readonly FORMAT_RGBAF: number; readonly FORMAT_RH: number; readonly FORMAT_RGH: number; readonly FORMAT_RGBH: number; readonly FORMAT_RGBAH: number; readonly FORMAT_RGBE9995: number; readonly FORMAT_DXT1: number; readonly FORMAT_DXT3: number; readonly FORMAT_DXT5: number; readonly FORMAT_RGTC_R: number; readonly FORMAT_RGTC_RG: number; readonly FORMAT_BPTC_RGBA: number; readonly FORMAT_BPTC_RGBF: number; readonly FORMAT_BPTC_RGBFU: number; readonly FORMAT_PVRTC2: number; readonly FORMAT_PVRTC2A: number; readonly FORMAT_PVRTC4: number; readonly FORMAT_PVRTC4A: number; readonly FORMAT_ETC: number; readonly FORMAT_ETC2_R11: number; readonly FORMAT_ETC2_R11S: number; readonly FORMAT_ETC2_RG11: number; readonly FORMAT_ETC2_RG11S: number; readonly FORMAT_ETC2_RGB8: number; readonly FORMAT_ETC2_RGBA8: number; readonly FORMAT_ETC2_RGB8A1: number; readonly FORMAT_MAX: number };
}

declare class InputEvent extends Resource {
    static new(): InputEvent;
    set_device(device: number): void;
    get_device(): number;
    is_action(action: string, exact_match?: boolean): boolean;
    is_action_pressed(action: string, allow_echo?: boolean, exact_match?: boolean): boolean;
    is_action_released(action: string, exact_match?: boolean): boolean;
    get_action_strength(action: string, exact_match?: boolean): number;
    is_canceled(): boolean;
    is_pressed(): boolean;
    is_released(): boolean;
    is_echo(): boolean;
    as_text(): string;
    shortcut_match(event: InputEvent, exact_match?: boolean): boolean;
    is_action_type(): boolean;
    accumulate(with_event: InputEvent): boolean;
    xformed_by(xform: Transform2D, local_ofs?: Vector2): InputEvent;
    device: number;
}

declare class InputEventWithModifiers extends InputEvent {
    static new(): InputEventWithModifiers;
    set_alt(enable: boolean): void;
    get_alt(): boolean;
    set_shift(enable: boolean): void;
    get_shift(): boolean;
    set_control(enable: boolean): void;
    get_control(): boolean;
    set_metakey(enable: boolean): void;
    get_metakey(): boolean;
    set_command(enable: boolean): void;
    get_command(): boolean;
    alt: boolean;
    shift: boolean;
    control: boolean;
    meta: boolean;
    command: boolean;
}

declare class InputEventKey extends InputEventWithModifiers {
    static new(): InputEventKey;
    set_pressed(pressed: boolean): void;
    set_scancode(scancode: number): void;
    get_scancode(): number;
    set_physical_scancode(scancode: number): void;
    get_physical_scancode(): number;
    set_unicode(unicode: number): void;
    get_unicode(): number;
    set_echo(echo: boolean): void;
    get_scancode_with_modifiers(): number;
    get_physical_scancode_with_modifiers(): number;
    pressed: boolean;
    scancode: number;
    physical_scancode: number;
    unicode: number;
    echo: boolean;
}

declare class InputEventMouse extends InputEventWithModifiers {
    static new(): InputEventMouse;
    set_button_mask(button_mask: number): void;
    get_button_mask(): number;
    set_position(position: Vector2): void;
    get_position(): Vector2;
    set_global_position(global_position: Vector2): void;
    get_global_position(): Vector2;
    button_mask: number;
    position: Vector2;
    global_position: Vector2;
}

declare class InputEventMouseButton extends InputEventMouse {
    static new(): InputEventMouseButton;
    set_factor(factor: number): void;
    get_factor(): number;
    set_button_index(button_index: number): void;
    get_button_index(): number;
    set_pressed(pressed: boolean): void;
    set_canceled(canceled: boolean): void;
    set_doubleclick(doubleclick: boolean): void;
    is_doubleclick(): boolean;
    factor: number;
    button_index: number;
    canceled: boolean;
    pressed: boolean;
    doubleclick: boolean;
}

declare class InputEventMouseMotion extends InputEventMouse {
    static new(): InputEventMouseMotion;
    set_tilt(tilt: Vector2): void;
    get_tilt(): Vector2;
    set_pressure(pressure: number): void;
    get_pressure(): number;
    set_pen_inverted(pen_inverted: boolean): void;
    get_pen_inverted(): boolean;
    set_relative(relative: Vector2): void;
    get_relative(): Vector2;
    set_speed(speed: Vector2): void;
    get_speed(): Vector2;
    tilt: Vector2;
    pressure: number;
    pen_inverted: boolean;
    relative: Vector2;
    speed: Vector2;
}

declare class InputEventJoypadButton extends InputEvent {
    static new(): InputEventJoypadButton;
    set_button_index(button_index: number): void;
    get_button_index(): number;
    set_pressure(pressure: number): void;
    get_pressure(): number;
    set_pressed(pressed: boolean): void;
    button_index: number;
    pressure: number;
    pressed: boolean;
}

declare class InputEventJoypadMotion extends InputEvent {
    static new(): InputEventJoypadMotion;
    set_axis(axis: number): void;
    get_axis(): number;
    set_axis_value(axis_value: number): void;
    get_axis_value(): number;
    axis: number;
    axis_value: number;
}

declare class InputEventScreenDrag extends InputEvent {
    static new(): InputEventScreenDrag;
    set_index(index: number): void;
    get_index(): number;
    set_position(position: Vector2): void;
    get_position(): Vector2;
    set_relative(relative: Vector2): void;
    get_relative(): Vector2;
    set_speed(speed: Vector2): void;
    get_speed(): Vector2;
    index: number;
    position: Vector2;
    relative: Vector2;
    speed: Vector2;
}

declare class InputEventScreenTouch extends InputEvent {
    static new(): InputEventScreenTouch;
    set_index(index: number): void;
    get_index(): number;
    set_position(position: Vector2): void;
    get_position(): Vector2;
    set_pressed(pressed: boolean): void;
    set_canceled(canceled: boolean): void;
    set_double_tap(double_tap: boolean): void;
    is_double_tap(): boolean;
    index: number;
    position: Vector2;
    canceled: boolean;
    pressed: boolean;
    double_tap: boolean;
}

declare class InputEventAction extends InputEvent {
    static new(): InputEventAction;
    set_action(action: string): void;
    get_action(): string;
    set_pressed(pressed: boolean): void;
    set_strength(strength: number): void;
    get_strength(): number;
    action: string;
    pressed: boolean;
    strength: number;
}

declare class InputEventGesture extends InputEventWithModifiers {
    static new(): InputEventGesture;
    set_position(position: Vector2): void;
    get_position(): Vector2;
    position: Vector2;
}

declare class InputEventMagnifyGesture extends InputEventGesture {
    static new(): InputEventMagnifyGesture;
    set_factor(factor: number): void;
    get_factor(): number;
    factor: number;
}

declare class InputEventPanGesture extends InputEventGesture {
    static new(): InputEventPanGesture;
    set_delta(delta: Vector2): void;
    get_delta(): Vector2;
    delta: Vector2;
}

declare class InputEventMIDI extends InputEvent {
    static new(): InputEventMIDI;
    set_channel(channel: number): void;
    get_channel(): number;
    set_message(message: number): void;
    get_message(): number;
    set_pitch(pitch: number): void;
    get_pitch(): number;
    set_velocity(velocity: number): void;
    get_velocity(): number;
    set_instrument(instrument: number): void;
    get_instrument(): number;
    set_pressure(pressure: number): void;
    get_pressure(): number;
    set_controller_number(controller_number: number): void;
    get_controller_number(): number;
    set_controller_value(controller_value: number): void;
    get_controller_value(): number;
    channel: number;
    message: number;
    pitch: number;
    velocity: number;
    instrument: number;
    pressure: number;
    controller_number: number;
    controller_value: number;
}

declare class FuncRef extends Reference {
    static new(): FuncRef;
    call_func(...args: any[]): any;
    call_funcv(arg_array: any[]): any;
    set_instance(instance: GodotObject): void;
    is_valid(): boolean;
    set_function(name: string): void;
    get_function(): string;
    _function: string;
}

declare class StreamPeer extends Reference {
    static new(): StreamPeer;
    put_data(data: Uint8Array): number;
    put_partial_data(data: Uint8Array): any[];
    get_data(bytes: number): any[];
    get_partial_data(bytes: number): any[];
    get_available_bytes(): number;
    set_big_endian(enable: boolean): void;
    is_big_endian_enabled(): boolean;
    put_8(value: number): void;
    put_u8(value: number): void;
    put_16(value: number): void;
    put_u16(value: number): void;
    put_32(value: number): void;
    put_u32(value: number): void;
    put_64(value: number): void;
    put_u64(value: number): void;
    put_float(value: number): void;
    put_double(value: number): void;
    put_string(value: string): void;
    put_utf8_string(value: string): void;
    put_var(value: any, full_objects?: boolean): void;
    get_8(): number;
    get_u8(): number;
    get_16(): number;
    get_u16(): number;
    get_32(): number;
    get_u32(): number;
    get_64(): number;
    get_u64(): number;
    get_float(): number;
    get_double(): number;
    get_string(bytes?: number): string;
    get_utf8_string(bytes?: number): string;
    get_var(allow_objects?: boolean): any;
    big_endian: boolean;
}

declare class StreamPeerBuffer extends StreamPeer {
    static new(): StreamPeerBuffer;
    seek(position: number): void;
    get_size(): number;
    get_position(): number;
    resize(size: number): void;
    set_data_array(data: Uint8Array): void;
    get_data_array(): Uint8Array;
    clear(): void;
    duplicate(): StreamPeerBuffer;
    data_array: Uint8Array;
}

declare class StreamPeerTCP extends StreamPeer {
    static new(): StreamPeerTCP;
    connect_to_host(host: string, port: number): number;
    is_connected_to_host(): boolean;
    get_status(): number;
    get_connected_host(): string;
    get_connected_port(): number;
    disconnect_from_host(): void;
    set_no_delay(enabled: boolean): void;
    static readonly STATUS_NONE: number;
    static readonly STATUS_CONNECTING: number;
    static readonly STATUS_CONNECTED: number;
    static readonly STATUS_ERROR: number;
    static readonly Status: { readonly STATUS_NONE: number; readonly STATUS_CONNECTING: number; readonly STATUS_CONNECTED: number; readonly STATUS_ERROR: number };
}

declare class TCP_Server extends Reference {
    static new(): TCP_Server;
    listen(port: number, bind_address?: string): number;
    is_connection_available(): boolean;
    is_listening(): boolean;
    take_connection(): StreamPeerTCP;
    stop(): void;
}

declare class PacketPeer extends Reference {
    static new(): PacketPeer;
    get_var(allow_objects?: boolean): any;
    put_var(_var: any, full_objects?: boolean): number;
    get_packet(): Uint8Array;
    put_packet(buffer: Uint8Array): number;
    get_packet_error(): number;
    get_available_packet_count(): number;
    set_allow_object_decoding(enable: boolean): void;
    is_object_decoding_allowed(): boolean;
    get_encode_buffer_max_size(): number;
    set_encode_buffer_max_size(max_size: number): void;
    encode_buffer_max_size: number;
    allow_object_decoding: boolean;
}

declare class PacketPeerUDP extends PacketPeer {
    static new(): PacketPeerUDP;
    listen(port: number, bind_address?: string, recv_buf_size?: number): number;
    close(): void;
    wait(): number;
    is_listening(): boolean;
    connect_to_host(host: string, port: number): number;
    is_connected_to_host(): boolean;
    get_packet_ip(): string;
    get_packet_port(): number;
    set_dest_address(host: string, port: number): number;
    set_broadcast_enabled(enabled: boolean): void;
    join_multicast_group(multicast_address: string, interface_name: string): number;
    leave_multicast_group(multicast_address: string, interface_name: string): number;
}

declare class UDPServer extends Reference {
    static new(): UDPServer;
    listen(port: number, bind_address?: string): number;
    poll(): number;
    is_connection_available(): boolean;
    is_listening(): boolean;
    take_connection(): PacketPeerUDP;
    stop(): void;
    set_max_pending_connections(max_pending_connections: number): void;
    get_max_pending_connections(): number;
    max_pending_connections: number;
}

declare class PacketPeerDTLS extends PacketPeer {
    static new(): PacketPeerDTLS;
    poll(): void;
    connect_to_peer(packet_peer: PacketPeerUDP, validate_certs?: boolean, for_hostname?: string, valid_certificate?: X509Certificate): number;
    get_status(): number;
    disconnect_from_peer(): void;
    static readonly STATUS_DISCONNECTED: number;
    static readonly STATUS_HANDSHAKING: number;
    static readonly STATUS_CONNECTED: number;
    static readonly STATUS_ERROR: number;
    static readonly STATUS_ERROR_HOSTNAME_MISMATCH: number;
    static readonly Status: { readonly STATUS_DISCONNECTED: number; readonly STATUS_HANDSHAKING: number; readonly STATUS_CONNECTED: number; readonly STATUS_ERROR: number; readonly STATUS_ERROR_HOSTNAME_MISMATCH: number };
}

declare class DTLSServer extends Reference {
    static new(): DTLSServer;
    setup(key: CryptoKey, certificate: X509Certificate, chain?: X509Certificate): number;
    take_connection(udp_peer: PacketPeerUDP): PacketPeerDTLS;
}

declare class HashingContext extends Reference {
    static new(): HashingContext;
    start(type: number): number;
    update(chunk: Uint8Array): number;
    finish(): Uint8Array;
    static readonly HASH_MD5: number;
    static readonly HASH_SHA1: number;
    static readonly HASH_SHA256: number;
    static readonly HashType: { readonly HASH_MD5: number; readonly HASH_SHA1: number; readonly HASH_SHA256: number };
}

declare class AESContext extends Reference {
    static new(): AESContext;
    start(mode: number, key: Uint8Array, iv?: Uint8Array): number;
    update(src: Uint8Array): Uint8Array;
    get_iv_state(): Uint8Array;
    finish(): void;
    static readonly MODE_ECB_ENCRYPT: number;
    static readonly MODE_ECB_DECRYPT: number;
    static readonly MODE_CBC_ENCRYPT: number;
    static readonly MODE_CBC_DECRYPT: number;
    static readonly MODE_MAX: number;
    static readonly Mode: { readonly MODE_ECB_ENCRYPT: number; readonly MODE_ECB_DECRYPT: number; readonly MODE_CBC_ENCRYPT: number; readonly MODE_CBC_DECRYPT: number; readonly MODE_MAX: number };
}

declare class X509Certificate extends Resource {
    static new(): X509Certificate;
    save(path: string): number;
    load(path: string): number;
}

declare class CryptoKey extends Resource {
    static new(): CryptoKey;
    save(path: string, public_only?: boolean): number;
    load(path: string, public_only?: boolean): number;
    is_public_only(): boolean;
    save_to_string(public_only?: boolean): string;
    load_from_string(string_key: string, public_only?: boolean): number;
}

declare class HMACContext extends Reference {
    static new(): HMACContext;
    start(hash_type: number, key: Uint8Array): number;
    update(data: Uint8Array): number;
    finish(): Uint8Array;
}

declare class Crypto extends Reference {
    static new(): Crypto;
    generate_random_bytes(size: number): Uint8Array;
    generate_rsa(size: number): CryptoKey;
    generate_self_signed_certificate(key: CryptoKey, issuer_name?: string, not_before?: string, not_after?: string): X509Certificate;
    sign(hash_type: number, hash: Uint8Array, key: CryptoKey): Uint8Array;
    verify(hash_type: number, hash: Uint8Array, signature: Uint8Array, key: CryptoKey): boolean;
    encrypt(key: CryptoKey, plaintext: Uint8Array): Uint8Array;
    decrypt(key: CryptoKey, ciphertext: Uint8Array): Uint8Array;
    hmac_digest(hash_type: number, key: Uint8Array, msg: Uint8Array): Uint8Array;
    constant_time_compare(trusted: Uint8Array, received: Uint8Array): boolean;
}

declare class StreamPeerSSL extends StreamPeer {
    static new(): StreamPeerSSL;
    poll(): void;
    accept_stream(stream: StreamPeer, private_key: CryptoKey, certificate: X509Certificate, chain?: X509Certificate): number;
    connect_to_stream(stream: StreamPeer, validate_certs?: boolean, for_hostname?: string, valid_certificate?: X509Certificate): number;
    get_status(): number;
    disconnect_from_stream(): void;
    set_blocking_handshake_enabled(enabled: boolean): void;
    is_blocking_handshake_enabled(): boolean;
    blocking_handshake: boolean;
    static readonly STATUS_DISCONNECTED: number;
    static readonly STATUS_HANDSHAKING: number;
    static readonly STATUS_CONNECTED: number;
    static readonly STATUS_ERROR: number;
    static readonly STATUS_ERROR_HOSTNAME_MISMATCH: number;
    static readonly Status: { readonly STATUS_DISCONNECTED: number; readonly STATUS_HANDSHAKING: number; readonly STATUS_CONNECTED: number; readonly STATUS_ERROR: number; readonly STATUS_ERROR_HOSTNAME_MISMATCH: number };
}

declare class IP extends GodotObject {
    static new(): IP;
    resolve_hostname(host: string, ip_type?: number): string;
    resolve_hostname_addresses(host: string, ip_type?: number): any[];
    resolve_hostname_queue_item(host: string, ip_type?: number): number;
    get_resolve_item_status(id: number): number;
    get_resolve_item_address(id: number): string;
    get_resolve_item_addresses(id: number): any[];
    erase_resolve_item(id: number): void;
    get_local_addresses(): any[];
    get_local_interfaces(): any[];
    clear_cache(hostname?: string): void;
    static readonly RESOLVER_STATUS_NONE: number;
    static readonly RESOLVER_STATUS_WAITING: number;
    static readonly RESOLVER_STATUS_DONE: number;
    static readonly RESOLVER_STATUS_ERROR: number;
    static readonly RESOLVER_MAX_QUERIES: number;
    static readonly RESOLVER_INVALID_ID: number;
    static readonly TYPE_NONE: number;
    static readonly TYPE_IPV4: number;
    static readonly TYPE_IPV6: number;
    static readonly TYPE_ANY: number;
    static readonly ResolverStatus: { readonly RESOLVER_STATUS_NONE: number; readonly RESOLVER_STATUS_WAITING: number; readonly RESOLVER_STATUS_DONE: number; readonly RESOLVER_STATUS_ERROR: number };
    static readonly Type: { readonly TYPE_NONE: number; readonly TYPE_IPV4: number; readonly TYPE_IPV6: number; readonly TYPE_ANY: number };
}

declare class PacketPeerStream extends PacketPeer {
    static new(): PacketPeerStream;
    set_stream_peer(peer: StreamPeer): void;
    get_stream_peer(): StreamPeer;
    set_input_buffer_max_size(max_size_bytes: number): void;
    set_output_buffer_max_size(max_size_bytes: number): void;
    get_input_buffer_max_size(): number;
    get_output_buffer_max_size(): number;
    input_buffer_max_size: number;
    output_buffer_max_size: number;
    stream_peer: StreamPeer;
}

declare class NetworkedMultiplayerPeer extends PacketPeer {
    static new(): NetworkedMultiplayerPeer;
    set_transfer_mode(mode: number): void;
    get_transfer_mode(): number;
    set_target_peer(id: number): void;
    get_packet_peer(): number;
    poll(): void;
    get_connection_status(): number;
    get_unique_id(): number;
    set_refuse_new_connections(enable: boolean): void;
    is_refusing_new_connections(): boolean;
    refuse_new_connections: boolean;
    transfer_mode: number;
    static readonly TRANSFER_MODE_UNRELIABLE: number;
    static readonly TRANSFER_MODE_UNRELIABLE_ORDERED: number;
    static readonly TRANSFER_MODE_RELIABLE: number;
    static readonly CONNECTION_DISCONNECTED: number;
    static readonly CONNECTION_CONNECTING: number;
    static readonly CONNECTION_CONNECTED: number;
    static readonly TARGET_PEER_BROADCAST: number;
    static readonly TARGET_PEER_SERVER: number;
    static readonly ConnectionStatus: { readonly CONNECTION_DISCONNECTED: number; readonly CONNECTION_CONNECTING: number; readonly CONNECTION_CONNECTED: number };
    static readonly TransferMode: { readonly TRANSFER_MODE_UNRELIABLE: number; readonly TRANSFER_MODE_UNRELIABLE_ORDERED: number; readonly TRANSFER_MODE_RELIABLE: number };
}

declare class NetworkedMultiplayerCustom extends NetworkedMultiplayerPeer {
    static new(): NetworkedMultiplayerCustom;
    initialize(self_peer_id: number): void;
    set_max_packet_size(max_packet_size: number): void;
    set_connection_status(connection_status: number): void;
    deliver_packet(buffer: Uint8Array, from_peer_id: number): void;
}

declare class MultiplayerAPI extends Reference {
    static new(): MultiplayerAPI;
    set_root_node(node: Node): void;
    get_root_node(): Node;
    send_bytes(bytes: Uint8Array, id?: number, mode?: number): number;
    has_network_peer(): boolean;
    get_network_peer(): NetworkedMultiplayerPeer;
    get_network_unique_id(): number;
    is_network_server(): boolean;
    get_rpc_sender_id(): number;
    _add_peer(id: number): void;
    _del_peer(id: number): void;
    set_network_peer(peer: NetworkedMultiplayerPeer): void;
    poll(): void;
    clear(): void;
    _connected_to_server(): void;
    _connection_failed(): void;
    _server_disconnected(): void;
    get_network_connected_peers(): Int32Array;
    set_refuse_new_network_connections(refuse: boolean): void;
    is_refusing_new_network_connections(): boolean;
    set_allow_object_decoding(enable: boolean): void;
    is_object_decoding_allowed(): boolean;
    allow_object_decoding: boolean;
    refuse_new_network_connections: boolean;
    network_peer: NetworkedMultiplayerPeer;
    root_node: Node;
    static readonly RPC_MODE_DISABLED: number;
    static readonly RPC_MODE_REMOTE: number;
    static readonly RPC_MODE_MASTER: number;
    static readonly RPC_MODE_PUPPET: number;
    static readonly RPC_MODE_SLAVE: number;
    static readonly RPC_MODE_REMOTESYNC: number;
    static readonly RPC_MODE_SYNC: number;
    static readonly RPC_MODE_MASTERSYNC: number;
    static readonly RPC_MODE_PUPPETSYNC: number;
    static readonly RPCMode: { readonly RPC_MODE_DISABLED: number; readonly RPC_MODE_REMOTE: number; readonly RPC_MODE_MASTER: number; readonly RPC_MODE_PUPPET: number; readonly RPC_MODE_SLAVE: number; readonly RPC_MODE_REMOTESYNC: number; readonly RPC_MODE_SYNC: number; readonly RPC_MODE_MASTERSYNC: number; readonly RPC_MODE_PUPPETSYNC: number };
}

declare class Node extends GodotObject {
    static new(): Node;
    $<T extends Node = Node>(path: string | NodePath): T;
    get_node<T extends Node = Node>(path: string | NodePath): T;
    add_child_below_node(node: Node, child_node: Node, force_readable_name?: boolean): void;
    set_name(name: string): void;
    get_name(): string;
    add_child(node: Node, force_readable_name?: boolean): void;
    remove_child(node: Node): void;
    get_child_count(): number;
    get_children(): any[];
    get_child(idx: number): Node;
    has_node(path: NodePath | string): boolean;
    get_node_or_null(path: NodePath | string): Node;
    get_parent(): Node;
    find_node(mask: string, recursive?: boolean, owned?: boolean): Node;
    find_parent(mask: string): Node;
    has_node_and_resource(path: NodePath | string): boolean;
    get_node_and_resource(path: NodePath | string): any[];
    is_inside_tree(): boolean;
    is_a_parent_of(node: Node): boolean;
    is_greater_than(node: Node): boolean;
    get_path(): NodePath;
    get_path_to(node: Node): NodePath;
    add_to_group(group: string, persistent?: boolean): void;
    remove_from_group(group: string): void;
    is_in_group(group: string): boolean;
    move_child(child_node: Node, to_position: number): void;
    get_groups(): any[];
    raise(): void;
    set_owner(owner: Node): void;
    get_owner(): Node;
    remove_and_skip(): void;
    get_index(): number;
    print_tree(): void;
    print_tree_pretty(): void;
    set_filename(filename: string): void;
    get_filename(): string;
    propagate_notification(what: number): void;
    propagate_call(method: string, args?: any[], parent_first?: boolean): void;
    set_physics_process(enable: boolean): void;
    get_physics_process_delta_time(): number;
    is_physics_processing(): boolean;
    get_process_delta_time(): number;
    set_process(enable: boolean): void;
    set_process_priority(priority: number): void;
    get_process_priority(): number;
    is_processing(): boolean;
    set_process_input(enable: boolean): void;
    is_processing_input(): boolean;
    set_process_unhandled_input(enable: boolean): void;
    is_processing_unhandled_input(): boolean;
    set_process_unhandled_key_input(enable: boolean): void;
    is_processing_unhandled_key_input(): boolean;
    set_pause_mode(mode: number): void;
    get_pause_mode(): number;
    can_process(): boolean;
    print_stray_nodes(): void;
    get_position_in_parent(): number;
    set_display_folded(fold: boolean): void;
    is_displayed_folded(): boolean;
    set_process_internal(enable: boolean): void;
    is_processing_internal(): boolean;
    set_physics_process_internal(enable: boolean): void;
    is_physics_processing_internal(): boolean;
    set_physics_interpolation_mode(mode: number): void;
    get_physics_interpolation_mode(): number;
    is_physics_interpolated(): boolean;
    is_physics_interpolated_and_enabled(): boolean;
    reset_physics_interpolation(): void;
    get_tree(): SceneTree;
    create_tween(): SceneTreeTween;
    duplicate(flags?: number): Node;
    replace_by(node: Node, keep_data?: boolean): void;
    set_scene_instance_load_placeholder(load_placeholder: boolean): void;
    get_scene_instance_load_placeholder(): boolean;
    set_editable_instance(node: Node, is_editable: boolean): void;
    is_editable_instance(node: Node): boolean;
    get_viewport(): Viewport;
    queue_free(): void;
    request_ready(): void;
    is_node_ready(): boolean;
    set_network_master(id: number, recursive?: boolean): void;
    get_network_master(): number;
    is_network_master(): boolean;
    get_multiplayer(): MultiplayerAPI;
    get_custom_multiplayer(): MultiplayerAPI;
    set_custom_multiplayer(api: MultiplayerAPI): void;
    rpc_config(method: string, mode: number): void;
    rset_config(property: string, mode: number): void;
    _set_editor_description(editor_description: string): void;
    _get_editor_description(): string;
    _set_import_path(import_path: NodePath | string): void;
    _get_import_path(): NodePath;
    set_unique_name_in_owner(enable: boolean): void;
    is_unique_name_in_owner(): boolean;
    rpc(method: string, ...args: any[]): any;
    rpc_unreliable(method: string, ...args: any[]): any;
    rpc_id(peer_id: number, method: string, ...args: any[]): any;
    rpc_unreliable_id(peer_id: number, method: string, ...args: any[]): any;
    rset(property: string, value: any): void;
    rset_id(peer_id: number, property: string, value: any): void;
    rset_unreliable(property: string, value: any): void;
    rset_unreliable_id(peer_id: number, property: string, value: any): void;
    update_configuration_warning(): void;
    editor_description: string;
    _import_path: NodePath | string;
    pause_mode: number;
    physics_interpolation_mode: number;
    name: string;
    unique_name_in_owner: boolean;
    filename: string;
    owner: Node;
    multiplayer: MultiplayerAPI;
    custom_multiplayer: MultiplayerAPI;
    process_priority: number;
    static readonly NOTIFICATION_ENTER_TREE: number;
    static readonly NOTIFICATION_EXIT_TREE: number;
    static readonly NOTIFICATION_MOVED_IN_PARENT: number;
    static readonly NOTIFICATION_READY: number;
    static readonly NOTIFICATION_PAUSED: number;
    static readonly NOTIFICATION_UNPAUSED: number;
    static readonly NOTIFICATION_PHYSICS_PROCESS: number;
    static readonly NOTIFICATION_PROCESS: number;
    static readonly NOTIFICATION_PARENTED: number;
    static readonly NOTIFICATION_UNPARENTED: number;
    static readonly NOTIFICATION_INSTANCED: number;
    static readonly NOTIFICATION_DRAG_BEGIN: number;
    static readonly NOTIFICATION_DRAG_END: number;
    static readonly NOTIFICATION_PATH_CHANGED: number;
    static readonly NOTIFICATION_CHILD_ORDER_CHANGED: number;
    static readonly NOTIFICATION_INTERNAL_PROCESS: number;
    static readonly NOTIFICATION_INTERNAL_PHYSICS_PROCESS: number;
    static readonly NOTIFICATION_POST_ENTER_TREE: number;
    static readonly NOTIFICATION_RESET_PHYSICS_INTERPOLATION: number;
    static readonly NOTIFICATION_WM_MOUSE_ENTER: number;
    static readonly NOTIFICATION_WM_MOUSE_EXIT: number;
    static readonly NOTIFICATION_WM_FOCUS_IN: number;
    static readonly NOTIFICATION_WM_FOCUS_OUT: number;
    static readonly NOTIFICATION_WM_QUIT_REQUEST: number;
    static readonly NOTIFICATION_WM_GO_BACK_REQUEST: number;
    static readonly NOTIFICATION_WM_UNFOCUS_REQUEST: number;
    static readonly NOTIFICATION_OS_MEMORY_WARNING: number;
    static readonly NOTIFICATION_TRANSLATION_CHANGED: number;
    static readonly NOTIFICATION_WM_ABOUT: number;
    static readonly NOTIFICATION_CRASH: number;
    static readonly NOTIFICATION_OS_IME_UPDATE: number;
    static readonly NOTIFICATION_APP_RESUMED: number;
    static readonly NOTIFICATION_APP_PAUSED: number;
    static readonly PAUSE_MODE_INHERIT: number;
    static readonly PAUSE_MODE_STOP: number;
    static readonly PAUSE_MODE_PROCESS: number;
    static readonly PHYSICS_INTERPOLATION_MODE_INHERIT: number;
    static readonly PHYSICS_INTERPOLATION_MODE_OFF: number;
    static readonly PHYSICS_INTERPOLATION_MODE_ON: number;
    static readonly DUPLICATE_SIGNALS: number;
    static readonly DUPLICATE_GROUPS: number;
    static readonly DUPLICATE_SCRIPTS: number;
    static readonly DUPLICATE_USE_INSTANCING: number;
    static readonly PauseMode: { readonly PAUSE_MODE_INHERIT: number; readonly PAUSE_MODE_STOP: number; readonly PAUSE_MODE_PROCESS: number };
    static readonly DuplicateFlags: { readonly DUPLICATE_SIGNALS: number; readonly DUPLICATE_GROUPS: number; readonly DUPLICATE_SCRIPTS: number; readonly DUPLICATE_USE_INSTANCING: number };
    static readonly PhysicsInterpolationMode: { readonly PHYSICS_INTERPOLATION_MODE_INHERIT: number; readonly PHYSICS_INTERPOLATION_MODE_OFF: number; readonly PHYSICS_INTERPOLATION_MODE_ON: number };
}

declare class MainLoop extends GodotObject {
    static new(): MainLoop;
    input_event(event: InputEvent): void;
    input_text(text: string): void;
    init(): void;
    iteration(delta: number): boolean;
    idle(delta: number): boolean;
    finish(): void;
    static readonly NOTIFICATION_WM_MOUSE_ENTER: number;
    static readonly NOTIFICATION_WM_MOUSE_EXIT: number;
    static readonly NOTIFICATION_WM_FOCUS_IN: number;
    static readonly NOTIFICATION_WM_FOCUS_OUT: number;
    static readonly NOTIFICATION_WM_QUIT_REQUEST: number;
    static readonly NOTIFICATION_WM_GO_BACK_REQUEST: number;
    static readonly NOTIFICATION_WM_UNFOCUS_REQUEST: number;
    static readonly NOTIFICATION_OS_MEMORY_WARNING: number;
    static readonly NOTIFICATION_TRANSLATION_CHANGED: number;
    static readonly NOTIFICATION_WM_ABOUT: number;
    static readonly NOTIFICATION_CRASH: number;
    static readonly NOTIFICATION_OS_IME_UPDATE: number;
    static readonly NOTIFICATION_APP_RESUMED: number;
    static readonly NOTIFICATION_APP_PAUSED: number;
}

declare class Translation extends Resource {
    static new(): Translation;
    set_locale(locale: string): void;
    get_locale(): string;
    add_message(src_message: string, xlated_message: string): void;
    get_message(src_message: string): string;
    erase_message(src_message: string): void;
    get_message_list(): string[];
    get_message_count(): number;
    _set_messages(arg0: string[]): void;
    _get_messages(): string[];
    messages: string[];
    locale: string;
}

declare class PHashTranslation extends Translation {
    static new(): PHashTranslation;
    generate(from: Translation): void;
}

declare class UndoRedo extends GodotObject {
    static new(): UndoRedo;
    create_action(name: string, merge_mode?: number): void;
    commit_action(): void;
    is_commiting_action(): boolean;
    add_do_method(object: GodotObject, method: string, ...args: any[]): void;
    add_undo_method(object: GodotObject, method: string, ...args: any[]): void;
    add_do_property(object: GodotObject, property: string, value: any): void;
    add_undo_property(object: GodotObject, property: string, value: any): void;
    add_do_reference(object: GodotObject): void;
    add_undo_reference(object: GodotObject): void;
    clear_history(increase_version?: boolean): void;
    get_current_action_name(): string;
    has_undo(): boolean;
    has_redo(): boolean;
    get_version(): number;
    redo(): boolean;
    undo(): boolean;
    static readonly MERGE_DISABLE: number;
    static readonly MERGE_ENDS: number;
    static readonly MERGE_ALL: number;
    static readonly MergeMode: { readonly MERGE_DISABLE: number; readonly MERGE_ENDS: number; readonly MERGE_ALL: number };
}

declare class HTTPClient extends Reference {
    static new(): HTTPClient;
    connect_to_host(host: string, port?: number, use_ssl?: boolean, verify_host?: boolean): number;
    set_connection(connection: StreamPeer): void;
    get_connection(): StreamPeer;
    request_raw(method: number, url: string, headers: string[], body: Uint8Array): number;
    request(method: number, url: string, headers: string[], body?: string): number;
    close(): void;
    has_response(): boolean;
    is_response_chunked(): boolean;
    get_response_code(): number;
    get_response_headers(): string[];
    get_response_headers_as_dictionary(): Record<string, any>;
    get_response_body_length(): number;
    read_response_body_chunk(): Uint8Array;
    set_read_chunk_size(bytes: number): void;
    get_read_chunk_size(): number;
    set_blocking_mode(enabled: boolean): void;
    is_blocking_mode_enabled(): boolean;
    get_status(): number;
    poll(): number;
    set_http_proxy(host: string, port: number): void;
    set_https_proxy(host: string, port: number): void;
    query_string_from_dict(fields: Record<string, any>): string;
    blocking_mode_enabled: boolean;
    connection: StreamPeer;
    read_chunk_size: number;
    static readonly METHOD_GET: number;
    static readonly METHOD_HEAD: number;
    static readonly METHOD_POST: number;
    static readonly METHOD_PUT: number;
    static readonly METHOD_DELETE: number;
    static readonly METHOD_OPTIONS: number;
    static readonly METHOD_TRACE: number;
    static readonly METHOD_CONNECT: number;
    static readonly METHOD_PATCH: number;
    static readonly METHOD_MAX: number;
    static readonly STATUS_DISCONNECTED: number;
    static readonly STATUS_RESOLVING: number;
    static readonly STATUS_CANT_RESOLVE: number;
    static readonly STATUS_CONNECTING: number;
    static readonly STATUS_CANT_CONNECT: number;
    static readonly STATUS_CONNECTED: number;
    static readonly STATUS_REQUESTING: number;
    static readonly STATUS_BODY: number;
    static readonly STATUS_CONNECTION_ERROR: number;
    static readonly STATUS_SSL_HANDSHAKE_ERROR: number;
    static readonly RESPONSE_CONTINUE: number;
    static readonly RESPONSE_SWITCHING_PROTOCOLS: number;
    static readonly RESPONSE_PROCESSING: number;
    static readonly RESPONSE_OK: number;
    static readonly RESPONSE_CREATED: number;
    static readonly RESPONSE_ACCEPTED: number;
    static readonly RESPONSE_NON_AUTHORITATIVE_INFORMATION: number;
    static readonly RESPONSE_NO_CONTENT: number;
    static readonly RESPONSE_RESET_CONTENT: number;
    static readonly RESPONSE_PARTIAL_CONTENT: number;
    static readonly RESPONSE_MULTI_STATUS: number;
    static readonly RESPONSE_ALREADY_REPORTED: number;
    static readonly RESPONSE_IM_USED: number;
    static readonly RESPONSE_MULTIPLE_CHOICES: number;
    static readonly RESPONSE_MOVED_PERMANENTLY: number;
    static readonly RESPONSE_FOUND: number;
    static readonly RESPONSE_SEE_OTHER: number;
    static readonly RESPONSE_NOT_MODIFIED: number;
    static readonly RESPONSE_USE_PROXY: number;
    static readonly RESPONSE_SWITCH_PROXY: number;
    static readonly RESPONSE_TEMPORARY_REDIRECT: number;
    static readonly RESPONSE_PERMANENT_REDIRECT: number;
    static readonly RESPONSE_BAD_REQUEST: number;
    static readonly RESPONSE_UNAUTHORIZED: number;
    static readonly RESPONSE_PAYMENT_REQUIRED: number;
    static readonly RESPONSE_FORBIDDEN: number;
    static readonly RESPONSE_NOT_FOUND: number;
    static readonly RESPONSE_METHOD_NOT_ALLOWED: number;
    static readonly RESPONSE_NOT_ACCEPTABLE: number;
    static readonly RESPONSE_PROXY_AUTHENTICATION_REQUIRED: number;
    static readonly RESPONSE_REQUEST_TIMEOUT: number;
    static readonly RESPONSE_CONFLICT: number;
    static readonly RESPONSE_GONE: number;
    static readonly RESPONSE_LENGTH_REQUIRED: number;
    static readonly RESPONSE_PRECONDITION_FAILED: number;
    static readonly RESPONSE_REQUEST_ENTITY_TOO_LARGE: number;
    static readonly RESPONSE_REQUEST_URI_TOO_LONG: number;
    static readonly RESPONSE_UNSUPPORTED_MEDIA_TYPE: number;
    static readonly RESPONSE_REQUESTED_RANGE_NOT_SATISFIABLE: number;
    static readonly RESPONSE_EXPECTATION_FAILED: number;
    static readonly RESPONSE_IM_A_TEAPOT: number;
    static readonly RESPONSE_MISDIRECTED_REQUEST: number;
    static readonly RESPONSE_UNPROCESSABLE_ENTITY: number;
    static readonly RESPONSE_LOCKED: number;
    static readonly RESPONSE_FAILED_DEPENDENCY: number;
    static readonly RESPONSE_UPGRADE_REQUIRED: number;
    static readonly RESPONSE_PRECONDITION_REQUIRED: number;
    static readonly RESPONSE_TOO_MANY_REQUESTS: number;
    static readonly RESPONSE_REQUEST_HEADER_FIELDS_TOO_LARGE: number;
    static readonly RESPONSE_UNAVAILABLE_FOR_LEGAL_REASONS: number;
    static readonly RESPONSE_INTERNAL_SERVER_ERROR: number;
    static readonly RESPONSE_NOT_IMPLEMENTED: number;
    static readonly RESPONSE_BAD_GATEWAY: number;
    static readonly RESPONSE_SERVICE_UNAVAILABLE: number;
    static readonly RESPONSE_GATEWAY_TIMEOUT: number;
    static readonly RESPONSE_HTTP_VERSION_NOT_SUPPORTED: number;
    static readonly RESPONSE_VARIANT_ALSO_NEGOTIATES: number;
    static readonly RESPONSE_INSUFFICIENT_STORAGE: number;
    static readonly RESPONSE_LOOP_DETECTED: number;
    static readonly RESPONSE_NOT_EXTENDED: number;
    static readonly RESPONSE_NETWORK_AUTH_REQUIRED: number;
    static readonly Status: { readonly STATUS_DISCONNECTED: number; readonly STATUS_RESOLVING: number; readonly STATUS_CANT_RESOLVE: number; readonly STATUS_CONNECTING: number; readonly STATUS_CANT_CONNECT: number; readonly STATUS_CONNECTED: number; readonly STATUS_REQUESTING: number; readonly STATUS_BODY: number; readonly STATUS_CONNECTION_ERROR: number; readonly STATUS_SSL_HANDSHAKE_ERROR: number };
    static readonly Method: { readonly METHOD_GET: number; readonly METHOD_HEAD: number; readonly METHOD_POST: number; readonly METHOD_PUT: number; readonly METHOD_DELETE: number; readonly METHOD_OPTIONS: number; readonly METHOD_TRACE: number; readonly METHOD_CONNECT: number; readonly METHOD_PATCH: number; readonly METHOD_MAX: number };
    static readonly ResponseCode: { readonly RESPONSE_CONTINUE: number; readonly RESPONSE_SWITCHING_PROTOCOLS: number; readonly RESPONSE_PROCESSING: number; readonly RESPONSE_OK: number; readonly RESPONSE_CREATED: number; readonly RESPONSE_ACCEPTED: number; readonly RESPONSE_NON_AUTHORITATIVE_INFORMATION: number; readonly RESPONSE_NO_CONTENT: number; readonly RESPONSE_RESET_CONTENT: number; readonly RESPONSE_PARTIAL_CONTENT: number; readonly RESPONSE_MULTI_STATUS: number; readonly RESPONSE_ALREADY_REPORTED: number; readonly RESPONSE_IM_USED: number; readonly RESPONSE_MULTIPLE_CHOICES: number; readonly RESPONSE_MOVED_PERMANENTLY: number; readonly RESPONSE_FOUND: number; readonly RESPONSE_SEE_OTHER: number; readonly RESPONSE_NOT_MODIFIED: number; readonly RESPONSE_USE_PROXY: number; readonly RESPONSE_SWITCH_PROXY: number; readonly RESPONSE_TEMPORARY_REDIRECT: number; readonly RESPONSE_PERMANENT_REDIRECT: number; readonly RESPONSE_BAD_REQUEST: number; readonly RESPONSE_UNAUTHORIZED: number; readonly RESPONSE_PAYMENT_REQUIRED: number; readonly RESPONSE_FORBIDDEN: number; readonly RESPONSE_NOT_FOUND: number; readonly RESPONSE_METHOD_NOT_ALLOWED: number; readonly RESPONSE_NOT_ACCEPTABLE: number; readonly RESPONSE_PROXY_AUTHENTICATION_REQUIRED: number; readonly RESPONSE_REQUEST_TIMEOUT: number; readonly RESPONSE_CONFLICT: number; readonly RESPONSE_GONE: number; readonly RESPONSE_LENGTH_REQUIRED: number; readonly RESPONSE_PRECONDITION_FAILED: number; readonly RESPONSE_REQUEST_ENTITY_TOO_LARGE: number; readonly RESPONSE_REQUEST_URI_TOO_LONG: number; readonly RESPONSE_UNSUPPORTED_MEDIA_TYPE: number; readonly RESPONSE_REQUESTED_RANGE_NOT_SATISFIABLE: number; readonly RESPONSE_EXPECTATION_FAILED: number; readonly RESPONSE_IM_A_TEAPOT: number; readonly RESPONSE_MISDIRECTED_REQUEST: number; readonly RESPONSE_UNPROCESSABLE_ENTITY: number; readonly RESPONSE_LOCKED: number; readonly RESPONSE_FAILED_DEPENDENCY: number; readonly RESPONSE_UPGRADE_REQUIRED: number; readonly RESPONSE_PRECONDITION_REQUIRED: number; readonly RESPONSE_TOO_MANY_REQUESTS: number; readonly RESPONSE_REQUEST_HEADER_FIELDS_TOO_LARGE: number; readonly RESPONSE_UNAVAILABLE_FOR_LEGAL_REASONS: number; readonly RESPONSE_INTERNAL_SERVER_ERROR: number; readonly RESPONSE_NOT_IMPLEMENTED: number; readonly RESPONSE_BAD_GATEWAY: number; readonly RESPONSE_SERVICE_UNAVAILABLE: number; readonly RESPONSE_GATEWAY_TIMEOUT: number; readonly RESPONSE_HTTP_VERSION_NOT_SUPPORTED: number; readonly RESPONSE_VARIANT_ALSO_NEGOTIATES: number; readonly RESPONSE_INSUFFICIENT_STORAGE: number; readonly RESPONSE_LOOP_DETECTED: number; readonly RESPONSE_NOT_EXTENDED: number; readonly RESPONSE_NETWORK_AUTH_REQUIRED: number };
}

declare class TriangleMesh extends Reference {
    static new(): TriangleMesh;
}

declare class ResourceInteractiveLoader extends Reference {
    static new(): ResourceInteractiveLoader;
    get_resource(): Resource;
    poll(): number;
    wait(): number;
    get_stage(): number;
    get_stage_count(): number;
    set_no_subresource_cache(no_subresource_cache: boolean): void;
    get_no_subresource_cache(): boolean;
    no_subresource_cache: boolean;
}

declare class File extends Reference {
    static new(): File;
    open_encrypted(path: string, mode_flags: number, key: Uint8Array): number;
    open_encrypted_with_pass(path: string, mode_flags: number, pass: string): number;
    open_compressed(path: string, mode_flags: number, compression_mode?: number): number;
    open(path: string, flags: number): number;
    flush(): void;
    close(): void;
    get_path(): string;
    get_path_absolute(): string;
    is_open(): boolean;
    seek(position: number): void;
    seek_end(position?: number): void;
    get_position(): number;
    get_len(): number;
    eof_reached(): boolean;
    get_8(): number;
    get_16(): number;
    get_32(): number;
    get_64(): number;
    get_float(): number;
    get_double(): number;
    get_real(): number;
    get_buffer(len: number): Uint8Array;
    get_line(): string;
    get_csv_line(delim?: string): string[];
    get_as_text(skip_cr?: boolean): string;
    get_md5(path: string): string;
    get_sha256(path: string): string;
    get_endian_swap(): boolean;
    set_endian_swap(enable: boolean): void;
    get_error(): number;
    get_var(allow_objects?: boolean): any;
    store_8(value: number): void;
    store_16(value: number): void;
    store_32(value: number): void;
    store_64(value: number): void;
    store_float(value: number): void;
    store_double(value: number): void;
    store_real(value: number): void;
    store_buffer(buffer: Uint8Array): void;
    store_line(line: string): void;
    store_csv_line(values: string[], delim?: string): void;
    store_string(string: string): void;
    store_var(value: any, full_objects?: boolean): void;
    store_pascal_string(string: string): void;
    get_pascal_string(): string;
    file_exists(path: string): boolean;
    get_modified_time(file: string): number;
    endian_swap: boolean;
    static readonly READ: number;
    static readonly WRITE: number;
    static readonly READ_WRITE: number;
    static readonly WRITE_READ: number;
    static readonly COMPRESSION_FASTLZ: number;
    static readonly COMPRESSION_DEFLATE: number;
    static readonly COMPRESSION_ZSTD: number;
    static readonly COMPRESSION_GZIP: number;
    static readonly CompressionMode: { readonly COMPRESSION_FASTLZ: number; readonly COMPRESSION_DEFLATE: number; readonly COMPRESSION_ZSTD: number; readonly COMPRESSION_GZIP: number };
    static readonly ModeFlags: { readonly READ: number; readonly WRITE: number; readonly READ_WRITE: number; readonly WRITE_READ: number };
}

declare class Directory extends Reference {
    static new(): Directory;
    open(path: string): number;
    list_dir_begin(skip_navigational?: boolean, skip_hidden?: boolean): number;
    get_next(): string;
    current_is_dir(): boolean;
    list_dir_end(): void;
    get_drive_count(): number;
    get_drive(idx: number): string;
    get_current_drive(): number;
    change_dir(todir: string): number;
    get_current_dir(): string;
    make_dir(path: string): number;
    make_dir_recursive(path: string): number;
    file_exists(path: string): boolean;
    dir_exists(path: string): boolean;
    get_space_left(): number;
    copy(from: string, to: string): number;
    rename(from: string, to: string): number;
    remove(path: string): number;
}

declare class Thread extends Reference {
    static new(): Thread;
    start(instance: GodotObject, method: string, userdata?: any, priority?: number): number;
    get_id(): string;
    is_active(): boolean;
    is_alive(): boolean;
    wait_to_finish(): any;
    static readonly PRIORITY_LOW: number;
    static readonly PRIORITY_NORMAL: number;
    static readonly PRIORITY_HIGH: number;
    static readonly Priority: { readonly PRIORITY_LOW: number; readonly PRIORITY_NORMAL: number; readonly PRIORITY_HIGH: number };
}

declare class Mutex extends Reference {
    static new(): Mutex;
    lock(): void;
    try_lock(): number;
    unlock(): void;
}

declare class Semaphore extends Reference {
    static new(): Semaphore;
    wait(): number;
    post(): number;
    try_wait(): number;
}

declare class XMLParser extends Reference {
    static new(): XMLParser;
    read(): number;
    get_node_type(): number;
    get_node_name(): string;
    get_node_data(): string;
    get_node_offset(): number;
    get_attribute_count(): number;
    get_attribute_name(idx: number): string;
    get_attribute_value(idx: number): string;
    has_attribute(name: string): boolean;
    get_named_attribute_value(name: string): string;
    get_named_attribute_value_safe(name: string): string;
    is_empty(): boolean;
    get_current_line(): number;
    skip_section(): void;
    seek(position: number): number;
    open(file: string): number;
    open_buffer(buffer: Uint8Array): number;
    static readonly NODE_NONE: number;
    static readonly NODE_ELEMENT: number;
    static readonly NODE_ELEMENT_END: number;
    static readonly NODE_TEXT: number;
    static readonly NODE_COMMENT: number;
    static readonly NODE_CDATA: number;
    static readonly NODE_UNKNOWN: number;
    static readonly NodeType: { readonly NODE_NONE: number; readonly NODE_ELEMENT: number; readonly NODE_ELEMENT_END: number; readonly NODE_TEXT: number; readonly NODE_COMMENT: number; readonly NODE_CDATA: number; readonly NODE_UNKNOWN: number };
}

declare class ConfigFile extends Reference {
    static new(): ConfigFile;
    set_value(section: string, key: string, value: any): void;
    get_value(section: string, key: string, _default?: any): any;
    has_section(section: string): boolean;
    has_section_key(section: string, key: string): boolean;
    get_sections(): string[];
    get_section_keys(section: string): string[];
    erase_section(section: string): void;
    erase_section_key(section: string, key: string): void;
    load(path: string): number;
    parse(data: string): number;
    save(path: string): number;
    load_encrypted(path: string, key: Uint8Array): number;
    load_encrypted_pass(path: string, password: string): number;
    save_encrypted(path: string, key: Uint8Array): number;
    save_encrypted_pass(path: string, password: string): number;
    clear(): void;
}

declare class PCKPacker extends Reference {
    static new(): PCKPacker;
    pck_start(pck_name: string, alignment?: number): number;
    add_file(pck_path: string, source_path: string): number;
    flush(verbose?: boolean): number;
}

declare class PackedDataContainer extends Resource {
    static new(): PackedDataContainer;
    _set_data(arg0: Uint8Array): void;
    _get_data(): Uint8Array;
    _iter_init(arg0: any[]): any;
    _iter_get(arg0: any): any;
    _iter_next(arg0: any[]): any;
    pack(value: any): number;
    size(): number;
    __data__: Uint8Array;
}

declare class PackedDataContainerRef extends Reference {
    static new(): PackedDataContainerRef;
    size(): number;
    _iter_init(arg0: any[]): any;
    _iter_get(arg0: any): any;
    _iter_next(arg0: any[]): any;
    _is_dictionary(): boolean;
}

declare class AStar extends Reference {
    static new(): AStar;
    get_available_point_id(): number;
    add_point(id: number, position: Vector3, weight_scale?: number): void;
    get_point_position(id: number): Vector3;
    set_point_position(id: number, position: Vector3): void;
    get_point_weight_scale(id: number): number;
    set_point_weight_scale(id: number, weight_scale: number): void;
    remove_point(id: number): void;
    has_point(id: number): boolean;
    get_point_connections(id: number): Int32Array;
    get_points(): any[];
    set_point_disabled(id: number, disabled?: boolean): void;
    is_point_disabled(id: number): boolean;
    connect_points(id: number, to_id: number, bidirectional?: boolean): void;
    disconnect_points(id: number, to_id: number, bidirectional?: boolean): void;
    are_points_connected(id: number, to_id: number, bidirectional?: boolean): boolean;
    get_point_count(): number;
    get_point_capacity(): number;
    reserve_space(num_nodes: number): void;
    clear(): void;
    get_closest_point(to_position: Vector3, include_disabled?: boolean): number;
    get_closest_position_in_segment(to_position: Vector3): Vector3;
    get_point_path(from_id: number, to_id: number): Vector3[];
    get_id_path(from_id: number, to_id: number): Int32Array;
}

declare class AStar2D extends Reference {
    static new(): AStar2D;
    get_available_point_id(): number;
    add_point(id: number, position: Vector2, weight_scale?: number): void;
    get_point_position(id: number): Vector2;
    set_point_position(id: number, position: Vector2): void;
    get_point_weight_scale(id: number): number;
    set_point_weight_scale(id: number, weight_scale: number): void;
    remove_point(id: number): void;
    has_point(id: number): boolean;
    get_point_connections(id: number): Int32Array;
    get_points(): any[];
    set_point_disabled(id: number, disabled?: boolean): void;
    is_point_disabled(id: number): boolean;
    connect_points(id: number, to_id: number, bidirectional?: boolean): void;
    disconnect_points(id: number, to_id: number, bidirectional?: boolean): void;
    are_points_connected(id: number, to_id: number, bidirectional?: boolean): boolean;
    get_point_count(): number;
    get_point_capacity(): number;
    reserve_space(num_nodes: number): void;
    clear(): void;
    get_closest_point(to_position: Vector2, include_disabled?: boolean): number;
    get_closest_position_in_segment(to_position: Vector2): Vector2;
    get_point_path(from_id: number, to_id: number): Vector2[];
    get_id_path(from_id: number, to_id: number): Int32Array;
}

declare class EncodedObjectAsID extends Reference {
    static new(): EncodedObjectAsID;
    set_object_id(id: number): void;
    get_object_id(): number;
    object_id: number;
}

declare class RandomNumberGenerator extends Reference {
    static new(): RandomNumberGenerator;
    set_seed(seed: number): void;
    get_seed(): number;
    set_state(state: number): void;
    get_state(): number;
    randi(): number;
    randf(): number;
    randfn(mean?: number, deviation?: number): number;
    randf_range(from: number, to: number): number;
    randi_range(from: number, to: number): number;
    randomize(): void;
    seed: number;
    state: number;
}

declare class JSONParseResult extends Reference {
    static new(): JSONParseResult;
    get_error(): number;
    get_error_string(): string;
    get_error_line(): number;
    get_result(): any;
    set_error(error: number): void;
    set_error_string(error_string: string): void;
    set_error_line(error_line: number): void;
    set_result(result: any): void;
    error: GodotObject;
    error_string: string;
    error_line: number;
    result: any;
}

declare class ResourceImporter extends Reference {
    static new(): ResourceImporter;
    static readonly IMPORT_ORDER_DEFAULT: number;
    static readonly IMPORT_ORDER_SCENE: number;
    static readonly ImportOrder: { readonly IMPORT_ORDER_DEFAULT: number; readonly IMPORT_ORDER_SCENE: number };
}

declare class IP_Unix extends IP {
    static new(): IP_Unix;
}

declare class _Geometry extends GodotObject {
    static new(): _Geometry;
    build_box_planes(extents: Vector3): any[];
    build_cylinder_planes(radius: number, height: number, sides: number, axis?: number): any[];
    build_capsule_planes(radius: number, height: number, sides: number, lats: number, axis?: number): any[];
    is_point_in_circle(point: Vector2, circle_position: Vector2, circle_radius: number): boolean;
    segment_intersects_circle(segment_from: Vector2, segment_to: Vector2, circle_position: Vector2, circle_radius: number): number;
    segment_intersects_segment_2d(from_a: Vector2, to_a: Vector2, from_b: Vector2, to_b: Vector2): any;
    line_intersects_line_2d(from_a: Vector2, dir_a: Vector2, from_b: Vector2, dir_b: Vector2): any;
    get_closest_points_between_segments_2d(p1: Vector2, q1: Vector2, p2: Vector2, q2: Vector2): Vector2[];
    get_closest_points_between_segments(p1: Vector3, p2: Vector3, q1: Vector3, q2: Vector3): Vector3[];
    get_closest_point_to_segment_2d(point: Vector2, s1: Vector2, s2: Vector2): Vector2;
    get_closest_point_to_segment(point: Vector3, s1: Vector3, s2: Vector3): Vector3;
    get_closest_point_to_segment_uncapped_2d(point: Vector2, s1: Vector2, s2: Vector2): Vector2;
    get_closest_point_to_segment_uncapped(point: Vector3, s1: Vector3, s2: Vector3): Vector3;
    get_uv84_normal_bit(normal: Vector3): number;
    ray_intersects_triangle(from: Vector3, dir: Vector3, a: Vector3, b: Vector3, c: Vector3): any;
    segment_intersects_triangle(from: Vector3, to: Vector3, a: Vector3, b: Vector3, c: Vector3): any;
    segment_intersects_sphere(from: Vector3, to: Vector3, sphere_position: Vector3, sphere_radius: number): Vector3[];
    segment_intersects_cylinder(from: Vector3, to: Vector3, height: number, radius: number): Vector3[];
    segment_intersects_convex(from: Vector3, to: Vector3, planes: any[]): Vector3[];
    point_is_inside_triangle(point: Vector2, a: Vector2, b: Vector2, c: Vector2): boolean;
    is_polygon_clockwise(polygon: Vector2[]): boolean;
    is_point_in_polygon(point: Vector2, polygon: Vector2[]): boolean;
    triangulate_polygon(polygon: Vector2[]): Int32Array;
    triangulate_delaunay_2d(points: Vector2[]): Int32Array;
    convex_hull_2d(points: Vector2[]): Vector2[];
    clip_polygon(points: Vector3[], plane: Plane): Vector3[];
    merge_polygons_2d(polygon_a: Vector2[], polygon_b: Vector2[]): any[];
    clip_polygons_2d(polygon_a: Vector2[], polygon_b: Vector2[]): any[];
    intersect_polygons_2d(polygon_a: Vector2[], polygon_b: Vector2[]): any[];
    exclude_polygons_2d(polygon_a: Vector2[], polygon_b: Vector2[]): any[];
    clip_polyline_with_polygon_2d(polyline: Vector2[], polygon: Vector2[]): any[];
    intersect_polyline_with_polygon_2d(polyline: Vector2[], polygon: Vector2[]): any[];
    offset_polygon_2d(polygon: Vector2[], delta: number, join_type?: number): any[];
    offset_polyline_2d(polyline: Vector2[], delta: number, join_type?: number, end_type?: number): any[];
    make_atlas(sizes: Vector2[]): Record<string, any>;
    static readonly OPERATION_UNION: number;
    static readonly OPERATION_DIFFERENCE: number;
    static readonly OPERATION_INTERSECTION: number;
    static readonly OPERATION_XOR: number;
    static readonly JOIN_SQUARE: number;
    static readonly JOIN_ROUND: number;
    static readonly JOIN_MITER: number;
    static readonly END_POLYGON: number;
    static readonly END_JOINED: number;
    static readonly END_BUTT: number;
    static readonly END_SQUARE: number;
    static readonly END_ROUND: number;
    static readonly PolyEndType: { readonly END_POLYGON: number; readonly END_JOINED: number; readonly END_BUTT: number; readonly END_SQUARE: number; readonly END_ROUND: number };
    static readonly PolyBooleanOperation: { readonly OPERATION_UNION: number; readonly OPERATION_DIFFERENCE: number; readonly OPERATION_INTERSECTION: number; readonly OPERATION_XOR: number };
    static readonly PolyJoinType: { readonly JOIN_SQUARE: number; readonly JOIN_ROUND: number; readonly JOIN_MITER: number };
}

declare class _ResourceLoader extends GodotObject {
    static new(): _ResourceLoader;
    load_interactive(path: string, type_hint?: string, no_cache?: boolean): ResourceInteractiveLoader;
    load(path: string, type_hint?: string, no_cache?: boolean): Resource;
    get_recognized_extensions_for_type(type: string): string[];
    set_abort_on_missing_resources(abort: boolean): void;
    get_dependencies(path: string): string[];
    has_cached(path: string): boolean;
    exists(path: string, type_hint?: string): boolean;
    has(path: string): boolean;
}

declare class _ResourceSaver extends GodotObject {
    static new(): _ResourceSaver;
    save(path: string, resource: Resource, flags?: number): number;
    get_recognized_extensions(type: Resource): string[];
    static readonly FLAG_RELATIVE_PATHS: number;
    static readonly FLAG_BUNDLE_RESOURCES: number;
    static readonly FLAG_CHANGE_PATH: number;
    static readonly FLAG_OMIT_EDITOR_PROPERTIES: number;
    static readonly FLAG_SAVE_BIG_ENDIAN: number;
    static readonly FLAG_COMPRESS: number;
    static readonly FLAG_REPLACE_SUBRESOURCE_PATHS: number;
    static readonly SaverFlags: { readonly FLAG_RELATIVE_PATHS: number; readonly FLAG_BUNDLE_RESOURCES: number; readonly FLAG_CHANGE_PATH: number; readonly FLAG_OMIT_EDITOR_PROPERTIES: number; readonly FLAG_SAVE_BIG_ENDIAN: number; readonly FLAG_COMPRESS: number; readonly FLAG_REPLACE_SUBRESOURCE_PATHS: number };
}

declare class _OS extends GodotObject {
    static new(): _OS;
    set_clipboard(clipboard: string): void;
    get_clipboard(): string;
    has_clipboard(): boolean;
    tts_is_speaking(): boolean;
    tts_is_paused(): boolean;
    tts_get_voices(): any[];
    tts_get_voices_for_language(language: string): string[];
    tts_speak(text: string, voice: string, volume?: number, pitch?: number, rate?: number, utterance_id?: number, interrupt?: boolean): void;
    tts_pause(): void;
    tts_resume(): void;
    tts_stop(): void;
    tts_set_utterance_callback(event: number, object: GodotObject, callback: string): void;
    global_menu_add_item(menu: string, label: string, id: any, meta: any): void;
    global_menu_add_separator(menu: string): void;
    global_menu_remove_item(menu: string, idx: number): void;
    global_menu_clear(menu: string): void;
    get_video_driver_count(): number;
    get_video_driver_name(driver: number): string;
    get_current_video_driver(): number;
    get_audio_driver_count(): number;
    get_audio_driver_name(driver: number): string;
    get_connected_midi_inputs(): string[];
    open_midi_inputs(): void;
    close_midi_inputs(): void;
    get_screen_count(): number;
    get_current_screen(): number;
    set_current_screen(screen: number): void;
    get_screen_position(screen?: number): Vector2;
    get_screen_size(screen?: number): Vector2;
    get_screen_dpi(screen?: number): number;
    get_screen_scale(screen?: number): number;
    get_screen_max_scale(): number;
    get_screen_refresh_rate(screen?: number): number;
    get_window_position(): Vector2;
    set_window_position(position: Vector2): void;
    get_window_size(): Vector2;
    get_max_window_size(): Vector2;
    get_min_window_size(): Vector2;
    set_max_window_size(size: Vector2): void;
    set_min_window_size(size: Vector2): void;
    set_window_size(size: Vector2): void;
    get_window_safe_area(): Rect2;
    get_display_cutouts(): any[];
    set_window_fullscreen(enabled: boolean): void;
    is_window_fullscreen(): boolean;
    set_window_use_nonexclusive_fullscreen(enabled: boolean): void;
    is_window_use_nonexclusive_fullscreen(): boolean;
    set_window_resizable(enabled: boolean): void;
    is_window_resizable(): boolean;
    set_window_minimized(enabled: boolean): void;
    is_window_minimized(): boolean;
    set_window_maximized(enabled: boolean): void;
    is_window_maximized(): boolean;
    set_window_always_on_top(enabled: boolean): void;
    is_window_always_on_top(): boolean;
    is_window_focused(): boolean;
    request_attention(): void;
    get_real_window_size(): Vector2;
    center_window(): void;
    move_window_to_foreground(): void;
    get_native_handle(handle_type: number): number;
    set_borderless_window(borderless: boolean): void;
    get_borderless_window(): boolean;
    get_window_per_pixel_transparency_enabled(): boolean;
    set_window_per_pixel_transparency_enabled(enabled: boolean): void;
    set_ime_active(active: boolean): void;
    set_ime_position(position: Vector2): void;
    get_ime_selection(): Vector2;
    get_ime_text(): string;
    set_screen_orientation(orientation: number): void;
    get_screen_orientation(): number;
    set_keep_screen_on(enabled: boolean): void;
    is_keep_screen_on(): boolean;
    has_touchscreen_ui_hint(): boolean;
    set_window_title(title: string): void;
    set_window_mouse_passthrough(region: Vector2[]): void;
    set_low_processor_usage_mode(enable: boolean): void;
    is_in_low_processor_usage_mode(): boolean;
    set_low_processor_usage_mode_sleep_usec(usec: number): void;
    get_low_processor_usage_mode_sleep_usec(): number;
    get_processor_count(): number;
    get_processor_name(): string;
    get_executable_path(): string;
    read_string_from_stdin(): string;
    execute(path: string, arguments: string[], blocking?: boolean, output?: any[], read_stderr?: boolean, open_console?: boolean): number;
    kill(pid: number): number;
    shell_open(uri: string): number;
    is_process_running(pid: number): boolean;
    get_process_id(): number;
    get_environment(variable: string): string;
    set_environment(variable: string, value: string): boolean;
    has_environment(variable: string): boolean;
    get_name(): string;
    get_cmdline_args(): string[];
    set_restart_on_exit(restart: boolean, arguments?: string[]): void;
    is_restart_on_exit_set(): boolean;
    get_restart_on_exit_arguments(): string[];
    get_datetime(utc?: boolean): Record<string, any>;
    get_date(utc?: boolean): Record<string, any>;
    get_time(utc?: boolean): Record<string, any>;
    get_time_zone_info(): Record<string, any>;
    get_unix_time(): number;
    get_datetime_from_unix_time(unix_time_val: number): Record<string, any>;
    get_unix_time_from_datetime(datetime: Record<string, any>): number;
    get_system_time_secs(): number;
    get_system_time_msecs(): number;
    set_native_icon(filename: string): void;
    set_icon(icon: Image): void;
    get_exit_code(): number;
    set_exit_code(code: number): void;
    delay_usec(usec: number): void;
    delay_msec(msec: number): void;
    get_ticks_msec(): number;
    get_ticks_usec(): number;
    get_splash_tick_msec(): number;
    get_locale(): string;
    get_locale_language(): string;
    get_latin_keyboard_variant(): string;
    get_model_name(): string;
    keyboard_get_layout_count(): number;
    keyboard_get_current_layout(): number;
    keyboard_set_current_layout(index: number): void;
    keyboard_get_layout_language(index: number): string;
    keyboard_get_layout_name(index: number): string;
    keyboard_get_scancode_from_physical(scancode: number): number;
    can_draw(): boolean;
    is_userfs_persistent(): boolean;
    is_stdout_verbose(): boolean;
    can_use_threads(): boolean;
    is_debug_build(): boolean;
    dump_memory_to_file(file: string): void;
    dump_resources_to_file(file: string): void;
    has_virtual_keyboard(): boolean;
    show_virtual_keyboard(existing_text?: string, multiline?: boolean): void;
    show_virtual_keyboard_type(existing_text?: string, type?: number): void;
    hide_virtual_keyboard(): void;
    get_virtual_keyboard_height(): number;
    print_resources_in_use(short?: boolean): void;
    print_all_resources(tofile?: string): void;
    get_static_memory_usage(): number;
    get_static_memory_peak_usage(): number;
    get_dynamic_memory_usage(): number;
    move_to_trash(path: string): number;
    get_user_data_dir(): string;
    get_system_dir(dir: number, shared_storage?: boolean): string;
    get_config_dir(): string;
    get_data_dir(): string;
    get_cache_dir(): string;
    get_unique_id(): string;
    is_ok_left_and_cancel_right(): boolean;
    print_all_textures_by_size(): void;
    print_resources_by_type(types: string[]): void;
    native_video_play(path: string, volume: number, audio_track: string, subtitle_track: string): number;
    native_video_is_playing(): boolean;
    native_video_stop(): void;
    native_video_pause(): void;
    native_video_unpause(): void;
    get_scancode_string(code: number): string;
    is_scancode_unicode(code: number): boolean;
    find_scancode_from_string(string: string): number;
    set_use_file_access_save_and_swap(enabled: boolean): void;
    alert(text: string, title?: string): void;
    crash(message: string): void;
    set_thread_name(name: string): number;
    get_thread_caller_id(): number;
    get_main_thread_id(): number;
    set_use_vsync(enable: boolean): void;
    is_vsync_enabled(): boolean;
    set_vsync_via_compositor(enable: boolean): void;
    is_vsync_via_compositor_enabled(): boolean;
    set_delta_smoothing(delta_smoothing_enabled: boolean): void;
    is_delta_smoothing_enabled(): boolean;
    has_feature(tag_name: string): boolean;
    get_power_state(): number;
    get_power_seconds_left(): number;
    get_power_percent_left(): number;
    request_permission(name: string): boolean;
    request_permissions(): boolean;
    get_granted_permissions(): string[];
    get_tablet_driver_count(): number;
    get_tablet_driver_name(idx: number): string;
    get_current_tablet_driver(): string;
    set_current_tablet_driver(name: string): void;
    tablet_driver: string;
    clipboard: string;
    current_screen: number;
    exit_code: number;
    vsync_enabled: boolean;
    vsync_via_compositor: boolean;
    delta_smoothing: boolean;
    low_processor_usage_mode: boolean;
    low_processor_usage_mode_sleep_usec: number;
    keep_screen_on: boolean;
    min_window_size: Vector2;
    max_window_size: Vector2;
    screen_orientation: number;
    window_borderless: boolean;
    window_per_pixel_transparency_enabled: boolean;
    window_fullscreen: boolean;
    window_use_nonexclusive_fullscreen: boolean;
    window_maximized: boolean;
    window_minimized: boolean;
    window_resizable: boolean;
    window_position: Vector2;
    window_size: Vector2;
    static readonly VIDEO_DRIVER_GLES2: number;
    static readonly VIDEO_DRIVER_GLES3: number;
    static readonly DAY_SUNDAY: number;
    static readonly DAY_MONDAY: number;
    static readonly DAY_TUESDAY: number;
    static readonly DAY_WEDNESDAY: number;
    static readonly DAY_THURSDAY: number;
    static readonly DAY_FRIDAY: number;
    static readonly DAY_SATURDAY: number;
    static readonly MONTH_JANUARY: number;
    static readonly MONTH_FEBRUARY: number;
    static readonly MONTH_MARCH: number;
    static readonly MONTH_APRIL: number;
    static readonly MONTH_MAY: number;
    static readonly MONTH_JUNE: number;
    static readonly MONTH_JULY: number;
    static readonly MONTH_AUGUST: number;
    static readonly MONTH_SEPTEMBER: number;
    static readonly MONTH_OCTOBER: number;
    static readonly MONTH_NOVEMBER: number;
    static readonly MONTH_DECEMBER: number;
    static readonly APPLICATION_HANDLE: number;
    static readonly DISPLAY_HANDLE: number;
    static readonly WINDOW_HANDLE: number;
    static readonly WINDOW_VIEW: number;
    static readonly OPENGL_CONTEXT: number;
    static readonly SCREEN_ORIENTATION_LANDSCAPE: number;
    static readonly SCREEN_ORIENTATION_PORTRAIT: number;
    static readonly SCREEN_ORIENTATION_REVERSE_LANDSCAPE: number;
    static readonly SCREEN_ORIENTATION_REVERSE_PORTRAIT: number;
    static readonly SCREEN_ORIENTATION_SENSOR_LANDSCAPE: number;
    static readonly SCREEN_ORIENTATION_SENSOR_PORTRAIT: number;
    static readonly SCREEN_ORIENTATION_SENSOR: number;
    static readonly KEYBOARD_TYPE_DEFAULT: number;
    static readonly KEYBOARD_TYPE_MULTILINE: number;
    static readonly KEYBOARD_TYPE_NUMBER: number;
    static readonly KEYBOARD_TYPE_NUMBER_DECIMAL: number;
    static readonly KEYBOARD_TYPE_PHONE: number;
    static readonly KEYBOARD_TYPE_EMAIL_ADDRESS: number;
    static readonly KEYBOARD_TYPE_PASSWORD: number;
    static readonly KEYBOARD_TYPE_URL: number;
    static readonly SYSTEM_DIR_DESKTOP: number;
    static readonly SYSTEM_DIR_DCIM: number;
    static readonly SYSTEM_DIR_DOCUMENTS: number;
    static readonly SYSTEM_DIR_DOWNLOADS: number;
    static readonly SYSTEM_DIR_MOVIES: number;
    static readonly SYSTEM_DIR_MUSIC: number;
    static readonly SYSTEM_DIR_PICTURES: number;
    static readonly SYSTEM_DIR_RINGTONES: number;
    static readonly POWERSTATE_UNKNOWN: number;
    static readonly POWERSTATE_ON_BATTERY: number;
    static readonly POWERSTATE_NO_BATTERY: number;
    static readonly POWERSTATE_CHARGING: number;
    static readonly POWERSTATE_CHARGED: number;
    static readonly TTS_UTTERANCE_STARTED: number;
    static readonly TTS_UTTERANCE_ENDED: number;
    static readonly TTS_UTTERANCE_CANCELED: number;
    static readonly TTS_UTTERANCE_BOUNDARY: number;
    static readonly VideoDriver: { readonly VIDEO_DRIVER_GLES2: number; readonly VIDEO_DRIVER_GLES3: number };
    static readonly SystemDir: { readonly SYSTEM_DIR_DESKTOP: number; readonly SYSTEM_DIR_DCIM: number; readonly SYSTEM_DIR_DOCUMENTS: number; readonly SYSTEM_DIR_DOWNLOADS: number; readonly SYSTEM_DIR_MOVIES: number; readonly SYSTEM_DIR_MUSIC: number; readonly SYSTEM_DIR_PICTURES: number; readonly SYSTEM_DIR_RINGTONES: number };
    static readonly ScreenOrientation: { readonly SCREEN_ORIENTATION_LANDSCAPE: number; readonly SCREEN_ORIENTATION_PORTRAIT: number; readonly SCREEN_ORIENTATION_REVERSE_LANDSCAPE: number; readonly SCREEN_ORIENTATION_REVERSE_PORTRAIT: number; readonly SCREEN_ORIENTATION_SENSOR_LANDSCAPE: number; readonly SCREEN_ORIENTATION_SENSOR_PORTRAIT: number; readonly SCREEN_ORIENTATION_SENSOR: number };
    static readonly PowerState: { readonly POWERSTATE_UNKNOWN: number; readonly POWERSTATE_ON_BATTERY: number; readonly POWERSTATE_NO_BATTERY: number; readonly POWERSTATE_CHARGING: number; readonly POWERSTATE_CHARGED: number };
    static readonly HandleType: { readonly APPLICATION_HANDLE: number; readonly DISPLAY_HANDLE: number; readonly WINDOW_HANDLE: number; readonly WINDOW_VIEW: number; readonly OPENGL_CONTEXT: number };
    static readonly Month: { readonly MONTH_JANUARY: number; readonly MONTH_FEBRUARY: number; readonly MONTH_MARCH: number; readonly MONTH_APRIL: number; readonly MONTH_MAY: number; readonly MONTH_JUNE: number; readonly MONTH_JULY: number; readonly MONTH_AUGUST: number; readonly MONTH_SEPTEMBER: number; readonly MONTH_OCTOBER: number; readonly MONTH_NOVEMBER: number; readonly MONTH_DECEMBER: number };
    static readonly TTSUtteranceEvent: { readonly TTS_UTTERANCE_STARTED: number; readonly TTS_UTTERANCE_ENDED: number; readonly TTS_UTTERANCE_CANCELED: number; readonly TTS_UTTERANCE_BOUNDARY: number };
    static readonly VirtualKeyboardType: { readonly KEYBOARD_TYPE_DEFAULT: number; readonly KEYBOARD_TYPE_MULTILINE: number; readonly KEYBOARD_TYPE_NUMBER: number; readonly KEYBOARD_TYPE_NUMBER_DECIMAL: number; readonly KEYBOARD_TYPE_PHONE: number; readonly KEYBOARD_TYPE_EMAIL_ADDRESS: number; readonly KEYBOARD_TYPE_PASSWORD: number; readonly KEYBOARD_TYPE_URL: number };
    static readonly Weekday: { readonly DAY_SUNDAY: number; readonly DAY_MONDAY: number; readonly DAY_TUESDAY: number; readonly DAY_WEDNESDAY: number; readonly DAY_THURSDAY: number; readonly DAY_FRIDAY: number; readonly DAY_SATURDAY: number };
}

declare class _Engine extends GodotObject {
    static new(): _Engine;
    set_iterations_per_second(iterations_per_second: number): void;
    get_iterations_per_second(): number;
    set_physics_jitter_fix(physics_jitter_fix: number): void;
    get_physics_jitter_fix(): number;
    get_physics_interpolation_fraction(): number;
    set_target_fps(target_fps: number): void;
    get_target_fps(): number;
    set_time_scale(time_scale: number): void;
    get_time_scale(): number;
    get_frames_drawn(): number;
    get_frames_per_second(): number;
    get_physics_frames(): number;
    get_idle_frames(): number;
    get_main_loop(): MainLoop;
    get_version_info(): Record<string, any>;
    get_author_info(): Record<string, any>;
    get_copyright_info(): any[];
    get_donor_info(): Record<string, any>;
    get_license_info(): Record<string, any>;
    get_license_text(): string;
    is_in_physics_frame(): boolean;
    has_singleton(name: string): boolean;
    get_singleton(name: string): GodotObject;
    set_editor_hint(enabled: boolean): void;
    is_editor_hint(): boolean;
    set_print_error_messages(enabled: boolean): void;
    is_printing_error_messages(): boolean;
    editor_hint: boolean;
    print_error_messages: boolean;
    iterations_per_second: number;
    target_fps: number;
    time_scale: number;
    physics_jitter_fix: number;
}

declare class _ClassDB extends GodotObject {
    static new(): _ClassDB;
    get_class_list(): string[];
    get_inheriters_from_class(_class: string): string[];
    get_parent_class(_class: string): string;
    class_exists(_class: string): boolean;
    is_parent_class(_class: string, inherits: string): boolean;
    can_instance(_class: string): boolean;
    instance(_class: string): any;
    class_has_signal(_class: string, signal: string): boolean;
    class_get_signal(_class: string, signal: string): Record<string, any>;
    class_get_signal_list(_class: string, no_inheritance?: boolean): any[];
    class_get_property_list(_class: string, no_inheritance?: boolean): any[];
    class_get_property(object: GodotObject, property: string): any;
    class_set_property(object: GodotObject, property: string, value: any): number;
    class_has_method(_class: string, method: string, no_inheritance?: boolean): boolean;
    class_get_method_list(_class: string, no_inheritance?: boolean): any[];
    class_get_integer_constant_list(_class: string, no_inheritance?: boolean): string[];
    class_has_integer_constant(_class: string, name: string): boolean;
    class_get_integer_constant(_class: string, name: string): number;
    class_has_enum(_class: string, name: string, no_inheritance?: boolean): boolean;
    class_get_enum_list(_class: string, no_inheritance?: boolean): string[];
    class_get_enum_constants(_class: string, _enum: string, no_inheritance?: boolean): string[];
    class_get_integer_constant_enum(_class: string, name: string, no_inheritance?: boolean): string;
    class_get_category(_class: string): string;
    is_class_enabled(_class: string): boolean;
}

declare class _Marshalls extends GodotObject {
    static new(): _Marshalls;
    variant_to_base64(variant: any, full_objects?: boolean): string;
    base64_to_variant(base64_str: string, allow_objects?: boolean): any;
    raw_to_base64(array: Uint8Array): string;
    base64_to_raw(base64_str: string): Uint8Array;
    utf8_to_base64(utf8_str: string): string;
    base64_to_utf8(base64_str: string): string;
}

declare class _JSON extends GodotObject {
    static new(): _JSON;
    print(value: any, indent?: string, sort_keys?: boolean): string;
    parse(json: string): JSONParseResult;
}

declare class ProjectSettings extends GodotObject {
    static new(): ProjectSettings;
    has_setting(name: string): boolean;
    set_setting(name: string, value: any): void;
    get_setting(name: string): any;
    set_order(name: string, position: number): void;
    get_order(name: string): number;
    set_initial_value(name: string, value: any): void;
    add_property_info(hint: Record<string, any>): void;
    clear(name: string): void;
    localize_path(path: string): string;
    globalize_path(path: string): string;
    save(): number;
    load_resource_pack(pack: string, replace_files?: boolean, offset?: number): boolean;
    property_can_revert(name: string): boolean;
    property_get_revert(name: string): any;
    save_custom(file: string): number;
}

declare class InputMap extends GodotObject {
    static new(): InputMap;
    has_action(action: string): boolean;
    get_actions(): any[];
    add_action(action: string, deadzone?: number): void;
    erase_action(action: string): void;
    action_set_deadzone(action: string, deadzone: number): void;
    action_get_deadzone(action: string): number;
    action_add_event(action: string, event: InputEvent): void;
    action_has_event(action: string, event: InputEvent): boolean;
    action_erase_event(action: string, event: InputEvent): void;
    action_erase_events(action: string): void;
    get_action_list(action: string): any[];
    event_is_action(event: InputEvent, action: string, exact_match?: boolean): boolean;
    load_from_globals(): void;
}

declare class Time extends GodotObject {
    static new(): Time;
    get_datetime_dict_from_unix_time(unix_time_val: number): Record<string, any>;
    get_date_dict_from_unix_time(unix_time_val: number): Record<string, any>;
    get_time_dict_from_unix_time(unix_time_val: number): Record<string, any>;
    get_datetime_string_from_unix_time(unix_time_val: number, use_space?: boolean): string;
    get_date_string_from_unix_time(unix_time_val: number): string;
    get_time_string_from_unix_time(unix_time_val: number): string;
    get_datetime_dict_from_datetime_string(datetime: string, weekday: boolean): Record<string, any>;
    get_datetime_string_from_datetime_dict(datetime: Record<string, any>, use_space: boolean): string;
    get_unix_time_from_datetime_dict(datetime: Record<string, any>): number;
    get_unix_time_from_datetime_string(datetime: string): number;
    get_offset_string_from_offset_minutes(offset_minutes: number): string;
    get_datetime_dict_from_system(utc?: boolean): Record<string, any>;
    get_date_dict_from_system(utc?: boolean): Record<string, any>;
    get_time_dict_from_system(utc?: boolean): Record<string, any>;
    get_datetime_string_from_system(utc?: boolean, use_space?: boolean): string;
    get_date_string_from_system(utc?: boolean): string;
    get_time_string_from_system(utc?: boolean): string;
    get_time_zone_from_system(): Record<string, any>;
    get_unix_time_from_system(): number;
    get_ticks_msec(): number;
    get_ticks_usec(): number;
    static readonly MONTH_JANUARY: number;
    static readonly MONTH_FEBRUARY: number;
    static readonly MONTH_MARCH: number;
    static readonly MONTH_APRIL: number;
    static readonly MONTH_MAY: number;
    static readonly MONTH_JUNE: number;
    static readonly MONTH_JULY: number;
    static readonly MONTH_AUGUST: number;
    static readonly MONTH_SEPTEMBER: number;
    static readonly MONTH_OCTOBER: number;
    static readonly MONTH_NOVEMBER: number;
    static readonly MONTH_DECEMBER: number;
    static readonly WEEKDAY_SUNDAY: number;
    static readonly WEEKDAY_MONDAY: number;
    static readonly WEEKDAY_TUESDAY: number;
    static readonly WEEKDAY_WEDNESDAY: number;
    static readonly WEEKDAY_THURSDAY: number;
    static readonly WEEKDAY_FRIDAY: number;
    static readonly WEEKDAY_SATURDAY: number;
    static readonly Month: { readonly MONTH_JANUARY: number; readonly MONTH_FEBRUARY: number; readonly MONTH_MARCH: number; readonly MONTH_APRIL: number; readonly MONTH_MAY: number; readonly MONTH_JUNE: number; readonly MONTH_JULY: number; readonly MONTH_AUGUST: number; readonly MONTH_SEPTEMBER: number; readonly MONTH_OCTOBER: number; readonly MONTH_NOVEMBER: number; readonly MONTH_DECEMBER: number };
    static readonly Weekday: { readonly WEEKDAY_SUNDAY: number; readonly WEEKDAY_MONDAY: number; readonly WEEKDAY_TUESDAY: number; readonly WEEKDAY_WEDNESDAY: number; readonly WEEKDAY_THURSDAY: number; readonly WEEKDAY_FRIDAY: number; readonly WEEKDAY_SATURDAY: number };
}

declare class TranslationServer extends GodotObject {
    static new(): TranslationServer;
    set_locale(locale: string): void;
    get_locale(): string;
    compare_locales(locale_a: string, locale_b: string): number;
    standardize_locale(locale: string): string;
    get_all_languages(): string[];
    get_language_name(language: string): string;
    get_all_scripts(): string[];
    get_script_name(script: string): string;
    get_all_countries(): string[];
    get_country_name(country: string): string;
    get_locale_name(locale: string): string;
    translate(message: string): string;
    add_translation(translation: Translation): void;
    remove_translation(translation: Translation): void;
    clear(): void;
    get_loaded_locales(): any[];
}

declare class Performance extends GodotObject {
    static new(): Performance;
    get_monitor(monitor: number): number;
    static readonly TIME_FPS: number;
    static readonly TIME_PROCESS: number;
    static readonly TIME_PHYSICS_PROCESS: number;
    static readonly MEMORY_STATIC: number;
    static readonly MEMORY_DYNAMIC: number;
    static readonly MEMORY_STATIC_MAX: number;
    static readonly MEMORY_DYNAMIC_MAX: number;
    static readonly MEMORY_MESSAGE_BUFFER_MAX: number;
    static readonly OBJECT_COUNT: number;
    static readonly OBJECT_RESOURCE_COUNT: number;
    static readonly OBJECT_NODE_COUNT: number;
    static readonly OBJECT_ORPHAN_NODE_COUNT: number;
    static readonly RENDER_OBJECTS_IN_FRAME: number;
    static readonly RENDER_VERTICES_IN_FRAME: number;
    static readonly RENDER_MATERIAL_CHANGES_IN_FRAME: number;
    static readonly RENDER_SHADER_CHANGES_IN_FRAME: number;
    static readonly RENDER_SURFACE_CHANGES_IN_FRAME: number;
    static readonly RENDER_DRAW_CALLS_IN_FRAME: number;
    static readonly RENDER_2D_ITEMS_IN_FRAME: number;
    static readonly RENDER_2D_DRAW_CALLS_IN_FRAME: number;
    static readonly RENDER_VIDEO_MEM_USED: number;
    static readonly RENDER_TEXTURE_MEM_USED: number;
    static readonly RENDER_VERTEX_MEM_USED: number;
    static readonly RENDER_USAGE_VIDEO_MEM_TOTAL: number;
    static readonly PHYSICS_2D_ACTIVE_OBJECTS: number;
    static readonly PHYSICS_2D_COLLISION_PAIRS: number;
    static readonly PHYSICS_2D_ISLAND_COUNT: number;
    static readonly PHYSICS_3D_ACTIVE_OBJECTS: number;
    static readonly PHYSICS_3D_COLLISION_PAIRS: number;
    static readonly PHYSICS_3D_ISLAND_COUNT: number;
    static readonly AUDIO_OUTPUT_LATENCY: number;
    static readonly MONITOR_MAX: number;
    static readonly Monitor: { readonly TIME_FPS: number; readonly TIME_PROCESS: number; readonly TIME_PHYSICS_PROCESS: number; readonly MEMORY_STATIC: number; readonly MEMORY_DYNAMIC: number; readonly MEMORY_STATIC_MAX: number; readonly MEMORY_DYNAMIC_MAX: number; readonly MEMORY_MESSAGE_BUFFER_MAX: number; readonly OBJECT_COUNT: number; readonly OBJECT_RESOURCE_COUNT: number; readonly OBJECT_NODE_COUNT: number; readonly OBJECT_ORPHAN_NODE_COUNT: number; readonly RENDER_OBJECTS_IN_FRAME: number; readonly RENDER_VERTICES_IN_FRAME: number; readonly RENDER_MATERIAL_CHANGES_IN_FRAME: number; readonly RENDER_SHADER_CHANGES_IN_FRAME: number; readonly RENDER_SURFACE_CHANGES_IN_FRAME: number; readonly RENDER_DRAW_CALLS_IN_FRAME: number; readonly RENDER_2D_ITEMS_IN_FRAME: number; readonly RENDER_2D_DRAW_CALLS_IN_FRAME: number; readonly RENDER_VIDEO_MEM_USED: number; readonly RENDER_TEXTURE_MEM_USED: number; readonly RENDER_VERTEX_MEM_USED: number; readonly RENDER_USAGE_VIDEO_MEM_TOTAL: number; readonly PHYSICS_2D_ACTIVE_OBJECTS: number; readonly PHYSICS_2D_COLLISION_PAIRS: number; readonly PHYSICS_2D_ISLAND_COUNT: number; readonly PHYSICS_3D_ACTIVE_OBJECTS: number; readonly PHYSICS_3D_COLLISION_PAIRS: number; readonly PHYSICS_3D_ISLAND_COUNT: number; readonly AUDIO_OUTPUT_LATENCY: number; readonly MONITOR_MAX: number };
}

declare class VisualServer extends GodotObject {
    static new(): VisualServer;
    force_sync(): void;
    force_draw(swap_buffers?: boolean, frame_step?: number): void;
    sync(): void;
    draw(swap_buffers?: boolean, frame_step?: number): void;
    texture_create(): RID;
    texture_create_from_image(image: Image, flags?: number): RID;
    texture_allocate(texture: RID, width: number, height: number, depth_3d: number, format: number, type: number, flags?: number): void;
    texture_set_data(texture: RID, image: Image, layer?: number): void;
    texture_set_data_partial(texture: RID, image: Image, src_x: number, src_y: number, src_w: number, src_h: number, dst_x: number, dst_y: number, dst_mip: number, layer?: number): void;
    texture_get_data(texture: RID, cube_side?: number): Image;
    texture_set_flags(texture: RID, flags: number): void;
    texture_get_flags(texture: RID): number;
    texture_get_format(texture: RID): number;
    texture_get_type(texture: RID): number;
    texture_get_texid(texture: RID): number;
    texture_get_width(texture: RID): number;
    texture_get_height(texture: RID): number;
    texture_get_depth(texture: RID): number;
    texture_set_size_override(texture: RID, width: number, height: number, depth: number): void;
    texture_set_path(texture: RID, path: string): void;
    texture_get_path(texture: RID): string;
    texture_set_shrink_all_x2_on_set_data(shrink: boolean): void;
    texture_set_proxy(proxy: RID, base: RID): void;
    texture_bind(texture: RID, number: number): void;
    texture_debug_usage(): any[];
    textures_keep_original(enable: boolean): void;
    sky_create(): RID;
    sky_set_texture(sky: RID, cube_map: RID, radiance_size: number): void;
    shader_create(): RID;
    shader_set_code(shader: RID, code: string): void;
    shader_get_code(shader: RID): string;
    shader_get_param_list(shader: RID): any[];
    shader_set_default_texture_param(shader: RID, name: string, texture: RID): void;
    shader_get_default_texture_param(shader: RID, name: string): RID;
    set_shader_async_hidden_forbidden(forbidden: boolean): void;
    material_create(): RID;
    material_set_shader(shader_material: RID, shader: RID): void;
    material_get_shader(shader_material: RID): RID;
    material_set_param(material: RID, parameter: string, value: any): void;
    material_get_param(material: RID, parameter: string): any;
    material_get_param_default(material: RID, parameter: string): any;
    material_set_render_priority(material: RID, priority: number): void;
    material_set_line_width(material: RID, width: number): void;
    material_set_next_pass(material: RID, next_material: RID): void;
    mesh_create(): RID;
    mesh_surface_get_format_offset(format: number, vertex_len: number, index_len: number, array_index: number): number;
    mesh_surface_get_format_stride(format: number, vertex_len: number, index_len: number, array_index: number): number;
    mesh_add_surface_from_arrays(mesh: RID, primitive: number, arrays: any[], blend_shapes?: any[], compress_format?: number): void;
    mesh_set_blend_shape_count(mesh: RID, amount: number): void;
    mesh_get_blend_shape_count(mesh: RID): number;
    mesh_set_blend_shape_mode(mesh: RID, mode: number): void;
    mesh_get_blend_shape_mode(mesh: RID): number;
    mesh_surface_update_region(mesh: RID, surface: number, offset: number, data: Uint8Array): void;
    mesh_surface_set_material(mesh: RID, surface: number, material: RID): void;
    mesh_surface_get_material(mesh: RID, surface: number): RID;
    mesh_surface_get_array_len(mesh: RID, surface: number): number;
    mesh_surface_get_array_index_len(mesh: RID, surface: number): number;
    mesh_surface_get_array(mesh: RID, surface: number): Uint8Array;
    mesh_surface_get_index_array(mesh: RID, surface: number): Uint8Array;
    mesh_surface_get_arrays(mesh: RID, surface: number): any[];
    mesh_surface_get_blend_shape_arrays(mesh: RID, surface: number): any[];
    mesh_surface_get_format(mesh: RID, surface: number): number;
    mesh_surface_get_primitive_type(mesh: RID, surface: number): number;
    mesh_surface_get_aabb(mesh: RID, surface: number): AABB;
    mesh_surface_get_skeleton_aabb(mesh: RID, surface: number): any[];
    mesh_remove_surface(mesh: RID, index: number): void;
    mesh_get_surface_count(mesh: RID): number;
    mesh_set_custom_aabb(mesh: RID, aabb: AABB): void;
    mesh_get_custom_aabb(mesh: RID): AABB;
    mesh_clear(mesh: RID): void;
    multimesh_create(): RID;
    multimesh_allocate(multimesh: RID, instances: number, transform_format: number, color_format: number, custom_data_format?: number): void;
    multimesh_get_instance_count(multimesh: RID): number;
    multimesh_set_mesh(multimesh: RID, mesh: RID): void;
    multimesh_instance_set_transform(multimesh: RID, index: number, transform: Transform): void;
    multimesh_instance_set_transform_2d(multimesh: RID, index: number, transform: Transform2D): void;
    multimesh_instance_set_color(multimesh: RID, index: number, color: Color): void;
    multimesh_instance_set_custom_data(multimesh: RID, index: number, custom_data: Color): void;
    multimesh_get_mesh(multimesh: RID): RID;
    multimesh_get_aabb(multimesh: RID): AABB;
    multimesh_instance_get_transform(multimesh: RID, index: number): Transform;
    multimesh_instance_get_transform_2d(multimesh: RID, index: number): Transform2D;
    multimesh_instance_get_color(multimesh: RID, index: number): Color;
    multimesh_instance_get_custom_data(multimesh: RID, index: number): Color;
    multimesh_set_visible_instances(multimesh: RID, visible: number): void;
    multimesh_get_visible_instances(multimesh: RID): number;
    multimesh_set_as_bulk_array(multimesh: RID, array: Float32Array): void;
    multimesh_set_as_bulk_array_interpolated(multimesh: RID, array: Float32Array, array_previous: Float32Array): void;
    multimesh_set_physics_interpolated(multimesh: RID, interpolated: boolean): void;
    multimesh_set_physics_interpolation_quality(multimesh: RID, quality: number): void;
    multimesh_instance_reset_physics_interpolation(multimesh: RID, index: number): void;
    multimesh_instances_reset_physics_interpolation(multimesh: RID): void;
    immediate_create(): RID;
    immediate_begin(immediate: RID, primitive: number, texture?: RID): void;
    immediate_vertex(immediate: RID, vertex: Vector3): void;
    immediate_vertex_2d(immediate: RID, vertex: Vector2): void;
    immediate_normal(immediate: RID, normal: Vector3): void;
    immediate_tangent(immediate: RID, tangent: Plane): void;
    immediate_color(immediate: RID, color: Color): void;
    immediate_uv(immediate: RID, tex_uv: Vector2): void;
    immediate_uv2(immediate: RID, tex_uv: Vector2): void;
    immediate_end(immediate: RID): void;
    immediate_clear(immediate: RID): void;
    immediate_set_material(immediate: RID, material: RID): void;
    immediate_get_material(immediate: RID): RID;
    skeleton_create(): RID;
    skeleton_allocate(skeleton: RID, bones: number, is_2d_skeleton?: boolean): void;
    skeleton_get_bone_count(skeleton: RID): number;
    skeleton_bone_set_transform(skeleton: RID, bone: number, transform: Transform): void;
    skeleton_bone_get_transform(skeleton: RID, bone: number): Transform;
    skeleton_bone_set_transform_2d(skeleton: RID, bone: number, transform: Transform2D): void;
    skeleton_bone_get_transform_2d(skeleton: RID, bone: number): Transform2D;
    directional_light_create(): RID;
    omni_light_create(): RID;
    spot_light_create(): RID;
    light_set_color(light: RID, color: Color): void;
    light_set_param(light: RID, param: number, value: number): void;
    light_set_shadow(light: RID, enabled: boolean): void;
    light_set_shadow_color(light: RID, color: Color): void;
    light_set_projector(light: RID, texture: RID): void;
    light_set_negative(light: RID, enable: boolean): void;
    light_set_cull_mask(light: RID, mask: number): void;
    light_set_reverse_cull_face_mode(light: RID, enabled: boolean): void;
    light_set_use_gi(light: RID, enabled: boolean): void;
    light_set_bake_mode(light: RID, bake_mode: number): void;
    light_omni_set_shadow_mode(light: RID, mode: number): void;
    light_omni_set_shadow_detail(light: RID, detail: number): void;
    light_directional_set_shadow_mode(light: RID, mode: number): void;
    light_directional_set_blend_splits(light: RID, enable: boolean): void;
    light_directional_set_shadow_depth_range_mode(light: RID, range_mode: number): void;
    reflection_probe_create(): RID;
    reflection_probe_set_update_mode(probe: RID, mode: number): void;
    reflection_probe_set_intensity(probe: RID, intensity: number): void;
    reflection_probe_set_interior_ambient(probe: RID, color: Color): void;
    reflection_probe_set_interior_ambient_energy(probe: RID, energy: number): void;
    reflection_probe_set_interior_ambient_probe_contribution(probe: RID, contrib: number): void;
    reflection_probe_set_max_distance(probe: RID, distance: number): void;
    reflection_probe_set_extents(probe: RID, extents: Vector3): void;
    reflection_probe_set_origin_offset(probe: RID, offset: Vector3): void;
    reflection_probe_set_as_interior(probe: RID, enable: boolean): void;
    reflection_probe_set_enable_box_projection(probe: RID, enable: boolean): void;
    reflection_probe_set_enable_shadows(probe: RID, enable: boolean): void;
    reflection_probe_set_cull_mask(probe: RID, layers: number): void;
    gi_probe_create(): RID;
    gi_probe_set_bounds(probe: RID, bounds: AABB): void;
    gi_probe_get_bounds(probe: RID): AABB;
    gi_probe_set_cell_size(probe: RID, range: number): void;
    gi_probe_get_cell_size(probe: RID): number;
    gi_probe_set_to_cell_xform(probe: RID, xform: Transform): void;
    gi_probe_get_to_cell_xform(probe: RID): Transform;
    gi_probe_set_dynamic_data(probe: RID, data: Int32Array): void;
    gi_probe_get_dynamic_data(probe: RID): Int32Array;
    gi_probe_set_dynamic_range(probe: RID, range: number): void;
    gi_probe_get_dynamic_range(probe: RID): number;
    gi_probe_set_energy(probe: RID, energy: number): void;
    gi_probe_get_energy(probe: RID): number;
    gi_probe_set_bias(probe: RID, bias: number): void;
    gi_probe_get_bias(probe: RID): number;
    gi_probe_set_normal_bias(probe: RID, bias: number): void;
    gi_probe_get_normal_bias(probe: RID): number;
    gi_probe_set_propagation(probe: RID, propagation: number): void;
    gi_probe_get_propagation(probe: RID): number;
    gi_probe_set_interior(probe: RID, enable: boolean): void;
    gi_probe_is_interior(probe: RID): boolean;
    gi_probe_set_compress(probe: RID, enable: boolean): void;
    gi_probe_is_compressed(probe: RID): boolean;
    lightmap_capture_create(): RID;
    lightmap_capture_set_bounds(capture: RID, bounds: AABB): void;
    lightmap_capture_get_bounds(capture: RID): AABB;
    lightmap_capture_set_octree(capture: RID, octree: Uint8Array): void;
    lightmap_capture_set_octree_cell_transform(capture: RID, xform: Transform): void;
    lightmap_capture_get_octree_cell_transform(capture: RID): Transform;
    lightmap_capture_set_octree_cell_subdiv(capture: RID, subdiv: number): void;
    lightmap_capture_get_octree_cell_subdiv(capture: RID): number;
    lightmap_capture_get_octree(capture: RID): Uint8Array;
    lightmap_capture_set_energy(capture: RID, energy: number): void;
    lightmap_capture_get_energy(capture: RID): number;
    lightmap_capture_set_interior(capture: RID, interior: boolean): void;
    lightmap_capture_is_interior(capture: RID): boolean;
    particles_create(): RID;
    particles_set_emitting(particles: RID, emitting: boolean): void;
    particles_get_emitting(particles: RID): boolean;
    particles_set_amount(particles: RID, amount: number): void;
    particles_set_lifetime(particles: RID, lifetime: number): void;
    particles_set_one_shot(particles: RID, one_shot: boolean): void;
    particles_set_pre_process_time(particles: RID, time: number): void;
    particles_set_explosiveness_ratio(particles: RID, ratio: number): void;
    particles_set_randomness_ratio(particles: RID, ratio: number): void;
    particles_set_custom_aabb(particles: RID, aabb: AABB): void;
    particles_set_speed_scale(particles: RID, scale: number): void;
    particles_set_use_local_coordinates(particles: RID, enable: boolean): void;
    particles_set_process_material(particles: RID, material: RID): void;
    particles_set_fixed_fps(particles: RID, fps: number): void;
    particles_set_fractional_delta(particles: RID, enable: boolean): void;
    particles_is_inactive(particles: RID): boolean;
    particles_request_process(particles: RID): void;
    particles_restart(particles: RID): void;
    particles_set_draw_order(particles: RID, order: number): void;
    particles_set_draw_passes(particles: RID, count: number): void;
    particles_set_draw_pass_mesh(particles: RID, pass: number, mesh: RID): void;
    particles_get_current_aabb(particles: RID): AABB;
    particles_set_emission_transform(particles: RID, transform: Transform): void;
    camera_create(): RID;
    camera_set_perspective(camera: RID, fovy_degrees: number, z_near: number, z_far: number): void;
    camera_set_orthogonal(camera: RID, size: number, z_near: number, z_far: number): void;
    camera_set_frustum(camera: RID, size: number, offset: Vector2, z_near: number, z_far: number): void;
    camera_set_transform(camera: RID, transform: Transform): void;
    camera_set_blob_focus_position(camera: RID, position: Vector3): void;
    camera_set_cull_mask(camera: RID, layers: number): void;
    camera_set_environment(camera: RID, env: RID): void;
    camera_set_use_vertical_aspect(camera: RID, enable: boolean): void;
    viewport_create(): RID;
    viewport_set_use_arvr(viewport: RID, use_arvr: boolean): void;
    viewport_set_size(viewport: RID, width: number, height: number): void;
    viewport_set_active(viewport: RID, active: boolean): void;
    viewport_set_parent_viewport(viewport: RID, parent_viewport: RID): void;
    viewport_attach_to_screen(viewport: RID, rect?: Rect2, screen?: number): void;
    viewport_set_render_direct_to_screen(viewport: RID, enabled: boolean): void;
    viewport_detach(viewport: RID): void;
    viewport_set_update_mode(viewport: RID, update_mode: number): void;
    viewport_set_vflip(viewport: RID, enabled: boolean): void;
    viewport_set_clear_mode(viewport: RID, clear_mode: number): void;
    viewport_get_texture(viewport: RID): RID;
    viewport_set_hide_scenario(viewport: RID, hidden: boolean): void;
    viewport_set_hide_canvas(viewport: RID, hidden: boolean): void;
    viewport_set_disable_environment(viewport: RID, disabled: boolean): void;
    viewport_set_disable_3d(viewport: RID, disabled: boolean): void;
    viewport_attach_camera(viewport: RID, camera: RID): void;
    viewport_set_scenario(viewport: RID, scenario: RID): void;
    viewport_attach_canvas(viewport: RID, canvas: RID): void;
    viewport_remove_canvas(viewport: RID, canvas: RID): void;
    viewport_set_canvas_transform(viewport: RID, canvas: RID, offset: Transform2D): void;
    viewport_set_transparent_background(viewport: RID, enabled: boolean): void;
    viewport_set_global_canvas_transform(viewport: RID, transform: Transform2D): void;
    viewport_set_canvas_stacking(viewport: RID, canvas: RID, layer: number, sublayer: number): void;
    viewport_set_shadow_atlas_size(viewport: RID, size: number): void;
    viewport_set_shadow_atlas_quadrant_subdivision(viewport: RID, quadrant: number, subdivision: number): void;
    viewport_set_msaa(viewport: RID, msaa: number): void;
    viewport_set_use_fxaa(viewport: RID, fxaa: boolean): void;
    viewport_set_use_debanding(viewport: RID, debanding: boolean): void;
    viewport_set_sharpen_intensity(viewport: RID, intensity: number): void;
    viewport_set_hdr(viewport: RID, enabled: boolean): void;
    viewport_set_use_32_bpc_depth(viewport: RID, enabled: boolean): void;
    viewport_set_usage(viewport: RID, usage: number): void;
    viewport_get_render_info(viewport: RID, info: number): number;
    viewport_set_debug_draw(viewport: RID, draw: number): void;
    environment_create(): RID;
    environment_set_background(env: RID, bg: number): void;
    environment_set_sky(env: RID, sky: RID): void;
    environment_set_sky_custom_fov(env: RID, scale: number): void;
    environment_set_sky_orientation(env: RID, orientation: Basis): void;
    environment_set_bg_color(env: RID, color: Color): void;
    environment_set_bg_energy(env: RID, energy: number): void;
    environment_set_canvas_max_layer(env: RID, max_layer: number): void;
    environment_set_ambient_light(env: RID, color: Color, energy?: number, sky_contibution?: number): void;
    environment_set_dof_blur_near(env: RID, enable: boolean, distance: number, transition: number, far_amount: number, quality: number): void;
    environment_set_dof_blur_far(env: RID, enable: boolean, distance: number, transition: number, far_amount: number, quality: number): void;
    environment_set_glow(env: RID, enable: boolean, level_flags: number, intensity: number, strength: number, bloom_threshold: number, blend_mode: number, hdr_bleed_threshold: number, hdr_bleed_scale: number, hdr_luminance_cap: number, bicubic_upscale: boolean, high_quality: boolean): void;
    environment_set_glow_map(env: RID, glow_map_strength: number, glow_map: RID): void;
    environment_set_tonemap(env: RID, tone_mapper: number, exposure: number, white: number, auto_exposure: boolean, min_luminance: number, max_luminance: number, auto_exp_speed: number, auto_exp_grey: number): void;
    environment_set_adjustment(env: RID, enable: boolean, brightness: number, contrast: number, saturation: number, ramp: RID): void;
    environment_set_ssr(env: RID, enable: boolean, max_steps: number, fade_in: number, fade_out: number, depth_tolerance: number, roughness: boolean): void;
    environment_set_ssao(env: RID, enable: boolean, radius: number, intensity: number, radius2: number, intensity2: number, bias: number, light_affect: number, ao_channel_affect: number, color: Color, quality: number, blur: number, bilateral_sharpness: number): void;
    environment_set_fog(env: RID, enable: boolean, color: Color, sun_color: Color, sun_amount: number): void;
    environment_set_fog_depth(env: RID, enable: boolean, depth_begin: number, depth_end: number, depth_curve: number, transmit: boolean, transmit_curve: number): void;
    environment_set_fog_height(env: RID, enable: boolean, min_height: number, max_height: number, height_curve: number): void;
    scenario_create(): RID;
    scenario_set_debug(scenario: RID, debug_mode: number): void;
    scenario_set_environment(scenario: RID, environment: RID): void;
    scenario_set_reflection_atlas_size(scenario: RID, size: number, subdiv: number): void;
    scenario_set_fallback_environment(scenario: RID, environment: RID): void;
    instance_create2(base: RID, scenario: RID): RID;
    instance_create(): RID;
    instance_set_base(instance: RID, base: RID): void;
    instance_set_scenario(instance: RID, scenario: RID): void;
    instance_set_layer_mask(instance: RID, mask: number): void;
    instance_set_transform(instance: RID, transform: Transform): void;
    instance_attach_object_instance_id(instance: RID, id: number): void;
    instance_set_blend_shape_weight(instance: RID, shape: number, weight: number): void;
    instance_set_surface_material(instance: RID, surface: number, material: RID): void;
    instance_set_visible(instance: RID, visible: boolean): void;
    instance_set_use_lightmap(instance: RID, lightmap_instance: RID, lightmap: RID, lightmap_slice?: number, lightmap_uv_rect?: Rect2): void;
    instance_set_custom_aabb(instance: RID, aabb: AABB): void;
    instance_attach_skeleton(instance: RID, skeleton: RID): void;
    instance_set_exterior(instance: RID, enabled: boolean): void;
    instance_set_extra_visibility_margin(instance: RID, margin: number): void;
    instance_geometry_set_flag(instance: RID, flag: number, enabled: boolean): void;
    instance_geometry_set_cast_shadows_setting(instance: RID, shadow_casting_setting: number): void;
    instance_geometry_set_material_override(instance: RID, material: RID): void;
    instance_geometry_set_material_overlay(instance: RID, material: RID): void;
    instances_cull_aabb(aabb: AABB, scenario?: RID): any[];
    instances_cull_ray(from: Vector3, to: Vector3, scenario?: RID): any[];
    instances_cull_convex(convex: any[], scenario?: RID): any[];
    blob_shadows_set_range(range: number): void;
    blob_shadows_set_gamma(gamma: number): void;
    blob_shadows_set_intensity(intensity: number): void;
    canvas_create(): RID;
    canvas_set_item_mirroring(canvas: RID, item: RID, mirroring: Vector2): void;
    canvas_set_modulate(canvas: RID, color: Color): void;
    canvas_item_create(): RID;
    canvas_item_set_parent(item: RID, parent: RID): void;
    canvas_item_set_visible(item: RID, visible: boolean): void;
    canvas_item_set_light_mask(item: RID, mask: number): void;
    canvas_item_set_transform(item: RID, transform: Transform2D): void;
    canvas_item_set_clip(item: RID, clip: boolean): void;
    canvas_item_set_distance_field_mode(item: RID, enabled: boolean): void;
    canvas_item_set_custom_rect(item: RID, use_custom_rect: boolean, rect?: Rect2): void;
    canvas_item_set_modulate(item: RID, color: Color): void;
    canvas_item_set_self_modulate(item: RID, color: Color): void;
    canvas_item_set_draw_behind_parent(item: RID, enabled: boolean): void;
    canvas_item_add_line(item: RID, from: Vector2, to: Vector2, color: Color, width?: number, antialiased?: boolean): void;
    canvas_item_add_polyline(item: RID, points: Vector2[], colors: Color[], width?: number, antialiased?: boolean): void;
    canvas_item_add_rect(item: RID, rect: Rect2, color: Color): void;
    canvas_item_add_circle(item: RID, pos: Vector2, radius: number, color: Color): void;
    canvas_item_add_texture_rect(item: RID, rect: Rect2, texture: RID, tile?: boolean, modulate?: Color, transpose?: boolean, normal_map?: RID): void;
    canvas_item_add_texture_rect_region(item: RID, rect: Rect2, texture: RID, src_rect: Rect2, modulate?: Color, transpose?: boolean, normal_map?: RID, clip_uv?: boolean): void;
    canvas_item_add_nine_patch(item: RID, rect: Rect2, source: Rect2, texture: RID, topleft: Vector2, bottomright: Vector2, x_axis_mode?: number, y_axis_mode?: number, draw_center?: boolean, modulate?: Color, normal_map?: RID): void;
    canvas_item_add_primitive(item: RID, points: Vector2[], colors: Color[], uvs: Vector2[], texture: RID, width?: number, normal_map?: RID): void;
    canvas_item_add_polygon(item: RID, points: Vector2[], colors: Color[], uvs?: Vector2[], texture?: RID, normal_map?: RID, antialiased?: boolean): void;
    canvas_item_add_triangle_array(item: RID, indices: Int32Array, points: Vector2[], colors: Color[], uvs?: Vector2[], bones?: Int32Array, weights?: Float32Array, texture?: RID, count?: number, normal_map?: RID, antialiased?: boolean, antialiasing_use_indices?: boolean): void;
    canvas_item_add_mesh(item: RID, mesh: RID, transform?: Transform2D, modulate?: Color, texture?: RID, normal_map?: RID): void;
    canvas_item_add_multimesh(item: RID, mesh: RID, texture: RID, normal_map?: RID): void;
    canvas_item_add_particles(item: RID, particles: RID, texture: RID, normal_map: RID): void;
    canvas_item_add_set_transform(item: RID, transform: Transform2D): void;
    canvas_item_add_clip_ignore(item: RID, ignore: boolean): void;
    canvas_item_set_sort_children_by_y(item: RID, enabled: boolean): void;
    canvas_item_set_z_index(item: RID, z_index: number): void;
    canvas_item_set_z_as_relative_to_parent(item: RID, enabled: boolean): void;
    canvas_item_set_copy_to_backbuffer(item: RID, enabled: boolean, rect: Rect2): void;
    canvas_item_set_interpolated(item: RID, interpolated: boolean): void;
    canvas_item_reset_physics_interpolation(item: RID): void;
    canvas_item_transform_physics_interpolation(item: RID, xform: Transform2D): void;
    canvas_item_clear(item: RID): void;
    canvas_item_set_draw_index(item: RID, index: number): void;
    canvas_item_set_material(item: RID, material: RID): void;
    canvas_item_set_use_parent_material(item: RID, enabled: boolean): void;
    debug_canvas_item_get_rect(item: RID): Rect2;
    debug_canvas_item_get_local_bound(item: RID): Rect2;
    canvas_light_create(): RID;
    canvas_light_attach_to_canvas(light: RID, canvas: RID): void;
    canvas_light_set_enabled(light: RID, enabled: boolean): void;
    canvas_light_set_scale(light: RID, scale: number): void;
    canvas_light_set_transform(light: RID, transform: Transform2D): void;
    canvas_light_set_texture(light: RID, texture: RID): void;
    canvas_light_set_texture_offset(light: RID, offset: Vector2): void;
    canvas_light_set_color(light: RID, color: Color): void;
    canvas_light_set_height(light: RID, height: number): void;
    canvas_light_set_energy(light: RID, energy: number): void;
    canvas_light_set_z_range(light: RID, min_z: number, max_z: number): void;
    canvas_light_set_layer_range(light: RID, min_layer: number, max_layer: number): void;
    canvas_light_set_item_cull_mask(light: RID, mask: number): void;
    canvas_light_set_item_shadow_cull_mask(light: RID, mask: number): void;
    canvas_light_set_mode(light: RID, mode: number): void;
    canvas_light_set_shadow_enabled(light: RID, enabled: boolean): void;
    canvas_light_set_shadow_buffer_size(light: RID, size: number): void;
    canvas_light_set_shadow_gradient_length(light: RID, length: number): void;
    canvas_light_set_shadow_filter(light: RID, filter: number): void;
    canvas_light_set_shadow_color(light: RID, color: Color): void;
    canvas_light_set_shadow_smooth(light: RID, smooth: number): void;
    canvas_light_set_interpolated(light: RID, interpolated: boolean): void;
    canvas_light_reset_physics_interpolation(light: RID): void;
    canvas_light_transform_physics_interpolation(light: RID, xform: Transform2D): void;
    canvas_light_occluder_create(): RID;
    canvas_light_occluder_attach_to_canvas(occluder: RID, canvas: RID): void;
    canvas_light_occluder_set_enabled(occluder: RID, enabled: boolean): void;
    canvas_light_occluder_set_polygon(occluder: RID, polygon: RID): void;
    canvas_light_occluder_set_transform(occluder: RID, transform: Transform2D): void;
    canvas_light_occluder_set_light_mask(occluder: RID, mask: number): void;
    canvas_light_occluder_set_interpolated(occluder: RID, interpolated: boolean): void;
    canvas_light_occluder_reset_physics_interpolation(occluder: RID): void;
    canvas_light_occluder_transform_physics_interpolation(occluder: RID, xform: Transform2D): void;
    canvas_occluder_polygon_create(): RID;
    canvas_occluder_polygon_set_shape(occluder_polygon: RID, shape: Vector2[], closed: boolean): void;
    canvas_occluder_polygon_set_shape_as_lines(occluder_polygon: RID, shape: Vector2[]): void;
    canvas_occluder_polygon_set_cull_mode(occluder_polygon: RID, mode: number): void;
    black_bars_set_margins(left: number, top: number, right: number, bottom: number): void;
    black_bars_set_images(left: RID, top: RID, right: RID, bottom: RID): void;
    free_rid(rid: RID): void;
    request_frame_drawn_callback(where: GodotObject, method: string, userdata: any): void;
    has_changed(queried_priority?: number): boolean;
    init(): void;
    finish(): void;
    get_render_info(info: number): number;
    get_video_adapter_name(): string;
    get_video_adapter_vendor(): string;
    make_sphere_mesh(latitudes: number, longitudes: number, radius: number): RID;
    get_test_cube(): RID;
    get_test_texture(): RID;
    get_white_texture(): RID;
    set_boot_image(image: Image, color: Color, scale: boolean, use_filter?: boolean): void;
    set_default_clear_color(color: Color): void;
    set_shader_time_scale(scale: number): void;
    has_feature(feature: number): boolean;
    has_os_feature(feature: string): boolean;
    set_debug_generate_wireframes(generate: boolean): void;
    set_use_occlusion_culling(enable: boolean): void;
    is_render_loop_enabled(): boolean;
    set_render_loop_enabled(enabled: boolean): void;
    render_loop_enabled: boolean;
    static readonly NO_INDEX_ARRAY: number;
    static readonly ARRAY_WEIGHTS_SIZE: number;
    static readonly CANVAS_ITEM_Z_MIN: number;
    static readonly CANVAS_ITEM_Z_MAX: number;
    static readonly MAX_GLOW_LEVELS: number;
    static readonly MAX_CURSORS: number;
    static readonly MATERIAL_RENDER_PRIORITY_MIN: number;
    static readonly MATERIAL_RENDER_PRIORITY_MAX: number;
    static readonly CUBEMAP_LEFT: number;
    static readonly CUBEMAP_RIGHT: number;
    static readonly CUBEMAP_BOTTOM: number;
    static readonly CUBEMAP_TOP: number;
    static readonly CUBEMAP_FRONT: number;
    static readonly CUBEMAP_BACK: number;
    static readonly TEXTURE_TYPE_2D: number;
    static readonly TEXTURE_TYPE_CUBEMAP: number;
    static readonly TEXTURE_TYPE_2D_ARRAY: number;
    static readonly TEXTURE_TYPE_3D: number;
    static readonly TEXTURE_FLAG_MIPMAPS: number;
    static readonly TEXTURE_FLAG_REPEAT: number;
    static readonly TEXTURE_FLAG_FILTER: number;
    static readonly TEXTURE_FLAG_ANISOTROPIC_FILTER: number;
    static readonly TEXTURE_FLAG_CONVERT_TO_LINEAR: number;
    static readonly TEXTURE_FLAG_MIRRORED_REPEAT: number;
    static readonly TEXTURE_FLAG_USED_FOR_STREAMING: number;
    static readonly TEXTURE_FLAGS_DEFAULT: number;
    static readonly SHADER_SPATIAL: number;
    static readonly SHADER_CANVAS_ITEM: number;
    static readonly SHADER_PARTICLES: number;
    static readonly SHADER_MAX: number;
    static readonly ARRAY_VERTEX: number;
    static readonly ARRAY_NORMAL: number;
    static readonly ARRAY_TANGENT: number;
    static readonly ARRAY_COLOR: number;
    static readonly ARRAY_TEX_UV: number;
    static readonly ARRAY_TEX_UV2: number;
    static readonly ARRAY_BONES: number;
    static readonly ARRAY_WEIGHTS: number;
    static readonly ARRAY_INDEX: number;
    static readonly ARRAY_MAX: number;
    static readonly ARRAY_FORMAT_VERTEX: number;
    static readonly ARRAY_FORMAT_NORMAL: number;
    static readonly ARRAY_FORMAT_TANGENT: number;
    static readonly ARRAY_FORMAT_COLOR: number;
    static readonly ARRAY_FORMAT_TEX_UV: number;
    static readonly ARRAY_FORMAT_TEX_UV2: number;
    static readonly ARRAY_FORMAT_BONES: number;
    static readonly ARRAY_FORMAT_WEIGHTS: number;
    static readonly ARRAY_FORMAT_INDEX: number;
    static readonly ARRAY_COMPRESS_VERTEX: number;
    static readonly ARRAY_COMPRESS_NORMAL: number;
    static readonly ARRAY_COMPRESS_TANGENT: number;
    static readonly ARRAY_COMPRESS_COLOR: number;
    static readonly ARRAY_COMPRESS_TEX_UV: number;
    static readonly ARRAY_COMPRESS_TEX_UV2: number;
    static readonly ARRAY_COMPRESS_BONES: number;
    static readonly ARRAY_COMPRESS_WEIGHTS: number;
    static readonly ARRAY_COMPRESS_INDEX: number;
    static readonly ARRAY_FLAG_USE_2D_VERTICES: number;
    static readonly ARRAY_FLAG_USE_16_BIT_BONES: number;
    static readonly ARRAY_FLAG_USE_OCTAHEDRAL_COMPRESSION: number;
    static readonly ARRAY_COMPRESS_DEFAULT: number;
    static readonly PRIMITIVE_POINTS: number;
    static readonly PRIMITIVE_LINES: number;
    static readonly PRIMITIVE_LINE_STRIP: number;
    static readonly PRIMITIVE_LINE_LOOP: number;
    static readonly PRIMITIVE_TRIANGLES: number;
    static readonly PRIMITIVE_TRIANGLE_STRIP: number;
    static readonly PRIMITIVE_TRIANGLE_FAN: number;
    static readonly PRIMITIVE_MAX: number;
    static readonly BLEND_SHAPE_MODE_NORMALIZED: number;
    static readonly BLEND_SHAPE_MODE_RELATIVE: number;
    static readonly LIGHT_DIRECTIONAL: number;
    static readonly LIGHT_OMNI: number;
    static readonly LIGHT_SPOT: number;
    static readonly LIGHT_PARAM_ENERGY: number;
    static readonly LIGHT_PARAM_INDIRECT_ENERGY: number;
    static readonly LIGHT_PARAM_SIZE: number;
    static readonly LIGHT_PARAM_SPECULAR: number;
    static readonly LIGHT_PARAM_RANGE: number;
    static readonly LIGHT_PARAM_ATTENUATION: number;
    static readonly LIGHT_PARAM_SPOT_ANGLE: number;
    static readonly LIGHT_PARAM_SPOT_ATTENUATION: number;
    static readonly LIGHT_PARAM_CONTACT_SHADOW_SIZE: number;
    static readonly LIGHT_PARAM_SHADOW_MAX_DISTANCE: number;
    static readonly LIGHT_PARAM_SHADOW_SPLIT_1_OFFSET: number;
    static readonly LIGHT_PARAM_SHADOW_SPLIT_2_OFFSET: number;
    static readonly LIGHT_PARAM_SHADOW_SPLIT_3_OFFSET: number;
    static readonly LIGHT_PARAM_SHADOW_NORMAL_BIAS: number;
    static readonly LIGHT_PARAM_SHADOW_BIAS: number;
    static readonly LIGHT_PARAM_SHADOW_BIAS_SPLIT_SCALE: number;
    static readonly LIGHT_PARAM_SHADOW_FADE_START: number;
    static readonly LIGHT_PARAM_MAX: number;
    static readonly LIGHT_BAKE_DISABLED: number;
    static readonly LIGHT_BAKE_INDIRECT: number;
    static readonly LIGHT_BAKE_ALL: number;
    static readonly LIGHT_OMNI_SHADOW_DUAL_PARABOLOID: number;
    static readonly LIGHT_OMNI_SHADOW_CUBE: number;
    static readonly LIGHT_OMNI_SHADOW_DETAIL_VERTICAL: number;
    static readonly LIGHT_OMNI_SHADOW_DETAIL_HORIZONTAL: number;
    static readonly LIGHT_DIRECTIONAL_SHADOW_ORTHOGONAL: number;
    static readonly LIGHT_DIRECTIONAL_SHADOW_PARALLEL_2_SPLITS: number;
    static readonly LIGHT_DIRECTIONAL_SHADOW_PARALLEL_3_SPLITS: number;
    static readonly LIGHT_DIRECTIONAL_SHADOW_PARALLEL_4_SPLITS: number;
    static readonly LIGHT_DIRECTIONAL_SHADOW_DEPTH_RANGE_STABLE: number;
    static readonly LIGHT_DIRECTIONAL_SHADOW_DEPTH_RANGE_OPTIMIZED: number;
    static readonly VIEWPORT_UPDATE_DISABLED: number;
    static readonly VIEWPORT_UPDATE_ONCE: number;
    static readonly VIEWPORT_UPDATE_WHEN_VISIBLE: number;
    static readonly VIEWPORT_UPDATE_ALWAYS: number;
    static readonly VIEWPORT_CLEAR_ALWAYS: number;
    static readonly VIEWPORT_CLEAR_NEVER: number;
    static readonly VIEWPORT_CLEAR_ONLY_NEXT_FRAME: number;
    static readonly VIEWPORT_MSAA_DISABLED: number;
    static readonly VIEWPORT_MSAA_2X: number;
    static readonly VIEWPORT_MSAA_4X: number;
    static readonly VIEWPORT_MSAA_8X: number;
    static readonly VIEWPORT_MSAA_16X: number;
    static readonly VIEWPORT_MSAA_EXT_2X: number;
    static readonly VIEWPORT_MSAA_EXT_4X: number;
    static readonly VIEWPORT_USAGE_2D: number;
    static readonly VIEWPORT_USAGE_2D_NO_SAMPLING: number;
    static readonly VIEWPORT_USAGE_3D: number;
    static readonly VIEWPORT_USAGE_3D_NO_EFFECTS: number;
    static readonly VIEWPORT_RENDER_INFO_OBJECTS_IN_FRAME: number;
    static readonly VIEWPORT_RENDER_INFO_VERTICES_IN_FRAME: number;
    static readonly VIEWPORT_RENDER_INFO_MATERIAL_CHANGES_IN_FRAME: number;
    static readonly VIEWPORT_RENDER_INFO_SHADER_CHANGES_IN_FRAME: number;
    static readonly VIEWPORT_RENDER_INFO_SURFACE_CHANGES_IN_FRAME: number;
    static readonly VIEWPORT_RENDER_INFO_DRAW_CALLS_IN_FRAME: number;
    static readonly VIEWPORT_RENDER_INFO_2D_ITEMS_IN_FRAME: number;
    static readonly VIEWPORT_RENDER_INFO_2D_DRAW_CALLS_IN_FRAME: number;
    static readonly VIEWPORT_RENDER_INFO_MAX: number;
    static readonly VIEWPORT_DEBUG_DRAW_DISABLED: number;
    static readonly VIEWPORT_DEBUG_DRAW_UNSHADED: number;
    static readonly VIEWPORT_DEBUG_DRAW_OVERDRAW: number;
    static readonly VIEWPORT_DEBUG_DRAW_WIREFRAME: number;
    static readonly SCENARIO_DEBUG_DISABLED: number;
    static readonly SCENARIO_DEBUG_WIREFRAME: number;
    static readonly SCENARIO_DEBUG_OVERDRAW: number;
    static readonly SCENARIO_DEBUG_SHADELESS: number;
    static readonly INSTANCE_NONE: number;
    static readonly INSTANCE_MESH: number;
    static readonly INSTANCE_MULTIMESH: number;
    static readonly INSTANCE_IMMEDIATE: number;
    static readonly INSTANCE_PARTICLES: number;
    static readonly INSTANCE_LIGHT: number;
    static readonly INSTANCE_REFLECTION_PROBE: number;
    static readonly INSTANCE_GI_PROBE: number;
    static readonly INSTANCE_LIGHTMAP_CAPTURE: number;
    static readonly INSTANCE_MAX: number;
    static readonly INSTANCE_GEOMETRY_MASK: number;
    static readonly INSTANCE_FLAG_USE_BAKED_LIGHT: number;
    static readonly INSTANCE_FLAG_DRAW_NEXT_FRAME_IF_VISIBLE: number;
    static readonly INSTANCE_FLAG_MAX: number;
    static readonly SHADOW_CASTING_SETTING_OFF: number;
    static readonly SHADOW_CASTING_SETTING_ON: number;
    static readonly SHADOW_CASTING_SETTING_DOUBLE_SIDED: number;
    static readonly SHADOW_CASTING_SETTING_SHADOWS_ONLY: number;
    static readonly NINE_PATCH_STRETCH: number;
    static readonly NINE_PATCH_TILE: number;
    static readonly NINE_PATCH_TILE_FIT: number;
    static readonly CANVAS_LIGHT_MODE_ADD: number;
    static readonly CANVAS_LIGHT_MODE_SUB: number;
    static readonly CANVAS_LIGHT_MODE_MIX: number;
    static readonly CANVAS_LIGHT_MODE_MASK: number;
    static readonly CANVAS_LIGHT_FILTER_NONE: number;
    static readonly CANVAS_LIGHT_FILTER_PCF3: number;
    static readonly CANVAS_LIGHT_FILTER_PCF5: number;
    static readonly CANVAS_LIGHT_FILTER_PCF7: number;
    static readonly CANVAS_LIGHT_FILTER_PCF9: number;
    static readonly CANVAS_LIGHT_FILTER_PCF13: number;
    static readonly CANVAS_OCCLUDER_POLYGON_CULL_DISABLED: number;
    static readonly CANVAS_OCCLUDER_POLYGON_CULL_CLOCKWISE: number;
    static readonly CANVAS_OCCLUDER_POLYGON_CULL_COUNTER_CLOCKWISE: number;
    static readonly INFO_OBJECTS_IN_FRAME: number;
    static readonly INFO_VERTICES_IN_FRAME: number;
    static readonly INFO_MATERIAL_CHANGES_IN_FRAME: number;
    static readonly INFO_SHADER_CHANGES_IN_FRAME: number;
    static readonly INFO_SHADER_COMPILES_IN_FRAME: number;
    static readonly INFO_SURFACE_CHANGES_IN_FRAME: number;
    static readonly INFO_DRAW_CALLS_IN_FRAME: number;
    static readonly INFO_2D_ITEMS_IN_FRAME: number;
    static readonly INFO_2D_DRAW_CALLS_IN_FRAME: number;
    static readonly INFO_USAGE_VIDEO_MEM_TOTAL: number;
    static readonly INFO_VIDEO_MEM_USED: number;
    static readonly INFO_TEXTURE_MEM_USED: number;
    static readonly INFO_VERTEX_MEM_USED: number;
    static readonly FEATURE_SHADERS: number;
    static readonly FEATURE_MULTITHREADED: number;
    static readonly MULTIMESH_TRANSFORM_2D: number;
    static readonly MULTIMESH_TRANSFORM_3D: number;
    static readonly MULTIMESH_COLOR_NONE: number;
    static readonly MULTIMESH_COLOR_8BIT: number;
    static readonly MULTIMESH_COLOR_FLOAT: number;
    static readonly MULTIMESH_CUSTOM_DATA_NONE: number;
    static readonly MULTIMESH_CUSTOM_DATA_8BIT: number;
    static readonly MULTIMESH_CUSTOM_DATA_FLOAT: number;
    static readonly MULTIMESH_INTERP_QUALITY_FAST: number;
    static readonly MULTIMESH_INTERP_QUALITY_HIGH: number;
    static readonly REFLECTION_PROBE_UPDATE_ONCE: number;
    static readonly REFLECTION_PROBE_UPDATE_ALWAYS: number;
    static readonly PARTICLES_DRAW_ORDER_INDEX: number;
    static readonly PARTICLES_DRAW_ORDER_LIFETIME: number;
    static readonly PARTICLES_DRAW_ORDER_VIEW_DEPTH: number;
    static readonly ENV_BG_CLEAR_COLOR: number;
    static readonly ENV_BG_COLOR: number;
    static readonly ENV_BG_SKY: number;
    static readonly ENV_BG_COLOR_SKY: number;
    static readonly ENV_BG_CANVAS: number;
    static readonly ENV_BG_KEEP: number;
    static readonly ENV_BG_MAX: number;
    static readonly ENV_DOF_BLUR_QUALITY_LOW: number;
    static readonly ENV_DOF_BLUR_QUALITY_MEDIUM: number;
    static readonly ENV_DOF_BLUR_QUALITY_HIGH: number;
    static readonly GLOW_BLEND_MODE_ADDITIVE: number;
    static readonly GLOW_BLEND_MODE_SCREEN: number;
    static readonly GLOW_BLEND_MODE_SOFTLIGHT: number;
    static readonly GLOW_BLEND_MODE_REPLACE: number;
    static readonly ENV_TONE_MAPPER_LINEAR: number;
    static readonly ENV_TONE_MAPPER_REINHARD: number;
    static readonly ENV_TONE_MAPPER_FILMIC: number;
    static readonly ENV_TONE_MAPPER_ACES: number;
    static readonly ENV_TONE_MAPPER_ACES_FITTED: number;
    static readonly ENV_SSAO_QUALITY_LOW: number;
    static readonly ENV_SSAO_QUALITY_MEDIUM: number;
    static readonly ENV_SSAO_QUALITY_HIGH: number;
    static readonly ENV_SSAO_BLUR_DISABLED: number;
    static readonly ENV_SSAO_BLUR_1x1: number;
    static readonly ENV_SSAO_BLUR_2x2: number;
    static readonly ENV_SSAO_BLUR_3x3: number;
    static readonly CHANGED_PRIORITY_ANY: number;
    static readonly CHANGED_PRIORITY_LOW: number;
    static readonly CHANGED_PRIORITY_HIGH: number;
    static readonly ReflectionProbeUpdateMode: { readonly REFLECTION_PROBE_UPDATE_ONCE: number; readonly REFLECTION_PROBE_UPDATE_ALWAYS: number };
    static readonly LightDirectionalShadowDepthRangeMode: { readonly LIGHT_DIRECTIONAL_SHADOW_DEPTH_RANGE_STABLE: number; readonly LIGHT_DIRECTIONAL_SHADOW_DEPTH_RANGE_OPTIMIZED: number };
    static readonly BlendShapeMode: { readonly BLEND_SHAPE_MODE_NORMALIZED: number; readonly BLEND_SHAPE_MODE_RELATIVE: number };
    static readonly PrimitiveType: { readonly PRIMITIVE_POINTS: number; readonly PRIMITIVE_LINES: number; readonly PRIMITIVE_LINE_STRIP: number; readonly PRIMITIVE_LINE_LOOP: number; readonly PRIMITIVE_TRIANGLES: number; readonly PRIMITIVE_TRIANGLE_STRIP: number; readonly PRIMITIVE_TRIANGLE_FAN: number; readonly PRIMITIVE_MAX: number };
    static readonly TextureType: { readonly TEXTURE_TYPE_2D: number; readonly TEXTURE_TYPE_CUBEMAP: number; readonly TEXTURE_TYPE_2D_ARRAY: number; readonly TEXTURE_TYPE_3D: number };
    static readonly ChangedPriority: { readonly CHANGED_PRIORITY_ANY: number; readonly CHANGED_PRIORITY_LOW: number; readonly CHANGED_PRIORITY_HIGH: number };
    static readonly EnvironmentSSAOQuality: { readonly ENV_SSAO_QUALITY_LOW: number; readonly ENV_SSAO_QUALITY_MEDIUM: number; readonly ENV_SSAO_QUALITY_HIGH: number };
    static readonly EnvironmentDOFBlurQuality: { readonly ENV_DOF_BLUR_QUALITY_LOW: number; readonly ENV_DOF_BLUR_QUALITY_MEDIUM: number; readonly ENV_DOF_BLUR_QUALITY_HIGH: number };
    static readonly MultimeshPhysicsInterpolationQuality: { readonly MULTIMESH_INTERP_QUALITY_FAST: number; readonly MULTIMESH_INTERP_QUALITY_HIGH: number };
    static readonly RenderInfo: { readonly INFO_OBJECTS_IN_FRAME: number; readonly INFO_VERTICES_IN_FRAME: number; readonly INFO_MATERIAL_CHANGES_IN_FRAME: number; readonly INFO_SHADER_CHANGES_IN_FRAME: number; readonly INFO_SHADER_COMPILES_IN_FRAME: number; readonly INFO_SURFACE_CHANGES_IN_FRAME: number; readonly INFO_DRAW_CALLS_IN_FRAME: number; readonly INFO_2D_ITEMS_IN_FRAME: number; readonly INFO_2D_DRAW_CALLS_IN_FRAME: number; readonly INFO_USAGE_VIDEO_MEM_TOTAL: number; readonly INFO_VIDEO_MEM_USED: number; readonly INFO_TEXTURE_MEM_USED: number; readonly INFO_VERTEX_MEM_USED: number };
    static readonly NinePatchAxisMode: { readonly NINE_PATCH_STRETCH: number; readonly NINE_PATCH_TILE: number; readonly NINE_PATCH_TILE_FIT: number };
    static readonly ViewportRenderInfo: { readonly VIEWPORT_RENDER_INFO_OBJECTS_IN_FRAME: number; readonly VIEWPORT_RENDER_INFO_VERTICES_IN_FRAME: number; readonly VIEWPORT_RENDER_INFO_MATERIAL_CHANGES_IN_FRAME: number; readonly VIEWPORT_RENDER_INFO_SHADER_CHANGES_IN_FRAME: number; readonly VIEWPORT_RENDER_INFO_SURFACE_CHANGES_IN_FRAME: number; readonly VIEWPORT_RENDER_INFO_DRAW_CALLS_IN_FRAME: number; readonly VIEWPORT_RENDER_INFO_2D_ITEMS_IN_FRAME: number; readonly VIEWPORT_RENDER_INFO_2D_DRAW_CALLS_IN_FRAME: number; readonly VIEWPORT_RENDER_INFO_MAX: number };
    static readonly ViewportClearMode: { readonly VIEWPORT_CLEAR_ALWAYS: number; readonly VIEWPORT_CLEAR_NEVER: number; readonly VIEWPORT_CLEAR_ONLY_NEXT_FRAME: number };
    static readonly LightOmniShadowDetail: { readonly LIGHT_OMNI_SHADOW_DETAIL_VERTICAL: number; readonly LIGHT_OMNI_SHADOW_DETAIL_HORIZONTAL: number };
    static readonly ShaderMode: { readonly SHADER_SPATIAL: number; readonly SHADER_CANVAS_ITEM: number; readonly SHADER_PARTICLES: number; readonly SHADER_MAX: number };
    static readonly MultimeshTransformFormat: { readonly MULTIMESH_TRANSFORM_2D: number; readonly MULTIMESH_TRANSFORM_3D: number };
    static readonly ShadowCastingSetting: { readonly SHADOW_CASTING_SETTING_OFF: number; readonly SHADOW_CASTING_SETTING_ON: number; readonly SHADOW_CASTING_SETTING_DOUBLE_SIDED: number; readonly SHADOW_CASTING_SETTING_SHADOWS_ONLY: number };
    static readonly ViewportDebugDraw: { readonly VIEWPORT_DEBUG_DRAW_DISABLED: number; readonly VIEWPORT_DEBUG_DRAW_UNSHADED: number; readonly VIEWPORT_DEBUG_DRAW_OVERDRAW: number; readonly VIEWPORT_DEBUG_DRAW_WIREFRAME: number };
    static readonly ViewportUsage: { readonly VIEWPORT_USAGE_2D: number; readonly VIEWPORT_USAGE_2D_NO_SAMPLING: number; readonly VIEWPORT_USAGE_3D: number; readonly VIEWPORT_USAGE_3D_NO_EFFECTS: number };
    static readonly EnvironmentBG: { readonly ENV_BG_CLEAR_COLOR: number; readonly ENV_BG_COLOR: number; readonly ENV_BG_SKY: number; readonly ENV_BG_COLOR_SKY: number; readonly ENV_BG_CANVAS: number; readonly ENV_BG_KEEP: number; readonly ENV_BG_MAX: number };
    static readonly MultimeshCustomDataFormat: { readonly MULTIMESH_CUSTOM_DATA_NONE: number; readonly MULTIMESH_CUSTOM_DATA_8BIT: number; readonly MULTIMESH_CUSTOM_DATA_FLOAT: number };
    static readonly LightOmniShadowMode: { readonly LIGHT_OMNI_SHADOW_DUAL_PARABOLOID: number; readonly LIGHT_OMNI_SHADOW_CUBE: number };
    static readonly TextureFlags: { readonly TEXTURE_FLAG_MIPMAPS: number; readonly TEXTURE_FLAG_REPEAT: number; readonly TEXTURE_FLAG_FILTER: number; readonly TEXTURE_FLAG_ANISOTROPIC_FILTER: number; readonly TEXTURE_FLAG_CONVERT_TO_LINEAR: number; readonly TEXTURE_FLAG_MIRRORED_REPEAT: number; readonly TEXTURE_FLAG_USED_FOR_STREAMING: number; readonly TEXTURE_FLAGS_DEFAULT: number };
    static readonly Features: { readonly FEATURE_SHADERS: number; readonly FEATURE_MULTITHREADED: number };
    static readonly InstanceType: { readonly INSTANCE_NONE: number; readonly INSTANCE_MESH: number; readonly INSTANCE_MULTIMESH: number; readonly INSTANCE_IMMEDIATE: number; readonly INSTANCE_PARTICLES: number; readonly INSTANCE_LIGHT: number; readonly INSTANCE_REFLECTION_PROBE: number; readonly INSTANCE_GI_PROBE: number; readonly INSTANCE_LIGHTMAP_CAPTURE: number; readonly INSTANCE_MAX: number; readonly INSTANCE_GEOMETRY_MASK: number };
    static readonly EnvironmentSSAOBlur: { readonly ENV_SSAO_BLUR_DISABLED: number; readonly ENV_SSAO_BLUR_1x1: number; readonly ENV_SSAO_BLUR_2x2: number; readonly ENV_SSAO_BLUR_3x3: number };
    static readonly EnvironmentToneMapper: { readonly ENV_TONE_MAPPER_LINEAR: number; readonly ENV_TONE_MAPPER_REINHARD: number; readonly ENV_TONE_MAPPER_FILMIC: number; readonly ENV_TONE_MAPPER_ACES: number; readonly ENV_TONE_MAPPER_ACES_FITTED: number };
    static readonly EnvironmentGlowBlendMode: { readonly GLOW_BLEND_MODE_ADDITIVE: number; readonly GLOW_BLEND_MODE_SCREEN: number; readonly GLOW_BLEND_MODE_SOFTLIGHT: number; readonly GLOW_BLEND_MODE_REPLACE: number };
    static readonly MultimeshColorFormat: { readonly MULTIMESH_COLOR_NONE: number; readonly MULTIMESH_COLOR_8BIT: number; readonly MULTIMESH_COLOR_FLOAT: number };
    static readonly CanvasLightShadowFilter: { readonly CANVAS_LIGHT_FILTER_NONE: number; readonly CANVAS_LIGHT_FILTER_PCF3: number; readonly CANVAS_LIGHT_FILTER_PCF5: number; readonly CANVAS_LIGHT_FILTER_PCF7: number; readonly CANVAS_LIGHT_FILTER_PCF9: number; readonly CANVAS_LIGHT_FILTER_PCF13: number };
    static readonly ScenarioDebugMode: { readonly SCENARIO_DEBUG_DISABLED: number; readonly SCENARIO_DEBUG_WIREFRAME: number; readonly SCENARIO_DEBUG_OVERDRAW: number; readonly SCENARIO_DEBUG_SHADELESS: number };
    static readonly ViewportUpdateMode: { readonly VIEWPORT_UPDATE_DISABLED: number; readonly VIEWPORT_UPDATE_ONCE: number; readonly VIEWPORT_UPDATE_WHEN_VISIBLE: number; readonly VIEWPORT_UPDATE_ALWAYS: number };
    static readonly LightBakeMode: { readonly LIGHT_BAKE_DISABLED: number; readonly LIGHT_BAKE_INDIRECT: number; readonly LIGHT_BAKE_ALL: number };
    static readonly ArrayFormat: { readonly ARRAY_FORMAT_VERTEX: number; readonly ARRAY_FORMAT_NORMAL: number; readonly ARRAY_FORMAT_TANGENT: number; readonly ARRAY_FORMAT_COLOR: number; readonly ARRAY_FORMAT_TEX_UV: number; readonly ARRAY_FORMAT_TEX_UV2: number; readonly ARRAY_FORMAT_BONES: number; readonly ARRAY_FORMAT_WEIGHTS: number; readonly ARRAY_FORMAT_INDEX: number; readonly ARRAY_COMPRESS_VERTEX: number; readonly ARRAY_COMPRESS_NORMAL: number; readonly ARRAY_COMPRESS_TANGENT: number; readonly ARRAY_COMPRESS_COLOR: number; readonly ARRAY_COMPRESS_TEX_UV: number; readonly ARRAY_COMPRESS_TEX_UV2: number; readonly ARRAY_COMPRESS_BONES: number; readonly ARRAY_COMPRESS_WEIGHTS: number; readonly ARRAY_COMPRESS_INDEX: number; readonly ARRAY_FLAG_USE_2D_VERTICES: number; readonly ARRAY_FLAG_USE_16_BIT_BONES: number; readonly ARRAY_FLAG_USE_OCTAHEDRAL_COMPRESSION: number; readonly ARRAY_COMPRESS_DEFAULT: number };
    static readonly ParticlesDrawOrder: { readonly PARTICLES_DRAW_ORDER_INDEX: number; readonly PARTICLES_DRAW_ORDER_LIFETIME: number; readonly PARTICLES_DRAW_ORDER_VIEW_DEPTH: number };
    static readonly CanvasLightMode: { readonly CANVAS_LIGHT_MODE_ADD: number; readonly CANVAS_LIGHT_MODE_SUB: number; readonly CANVAS_LIGHT_MODE_MIX: number; readonly CANVAS_LIGHT_MODE_MASK: number };
    static readonly LightDirectionalShadowMode: { readonly LIGHT_DIRECTIONAL_SHADOW_ORTHOGONAL: number; readonly LIGHT_DIRECTIONAL_SHADOW_PARALLEL_2_SPLITS: number; readonly LIGHT_DIRECTIONAL_SHADOW_PARALLEL_3_SPLITS: number; readonly LIGHT_DIRECTIONAL_SHADOW_PARALLEL_4_SPLITS: number };
    static readonly LightParam: { readonly LIGHT_PARAM_ENERGY: number; readonly LIGHT_PARAM_INDIRECT_ENERGY: number; readonly LIGHT_PARAM_SIZE: number; readonly LIGHT_PARAM_SPECULAR: number; readonly LIGHT_PARAM_RANGE: number; readonly LIGHT_PARAM_ATTENUATION: number; readonly LIGHT_PARAM_SPOT_ANGLE: number; readonly LIGHT_PARAM_SPOT_ATTENUATION: number; readonly LIGHT_PARAM_CONTACT_SHADOW_SIZE: number; readonly LIGHT_PARAM_SHADOW_MAX_DISTANCE: number; readonly LIGHT_PARAM_SHADOW_SPLIT_1_OFFSET: number; readonly LIGHT_PARAM_SHADOW_SPLIT_2_OFFSET: number; readonly LIGHT_PARAM_SHADOW_SPLIT_3_OFFSET: number; readonly LIGHT_PARAM_SHADOW_NORMAL_BIAS: number; readonly LIGHT_PARAM_SHADOW_BIAS: number; readonly LIGHT_PARAM_SHADOW_BIAS_SPLIT_SCALE: number; readonly LIGHT_PARAM_SHADOW_FADE_START: number; readonly LIGHT_PARAM_MAX: number };
    static readonly ArrayType: { readonly ARRAY_VERTEX: number; readonly ARRAY_NORMAL: number; readonly ARRAY_TANGENT: number; readonly ARRAY_COLOR: number; readonly ARRAY_TEX_UV: number; readonly ARRAY_TEX_UV2: number; readonly ARRAY_BONES: number; readonly ARRAY_WEIGHTS: number; readonly ARRAY_INDEX: number; readonly ARRAY_MAX: number };
    static readonly CanvasOccluderPolygonCullMode: { readonly CANVAS_OCCLUDER_POLYGON_CULL_DISABLED: number; readonly CANVAS_OCCLUDER_POLYGON_CULL_CLOCKWISE: number; readonly CANVAS_OCCLUDER_POLYGON_CULL_COUNTER_CLOCKWISE: number };
    static readonly InstanceFlags: { readonly INSTANCE_FLAG_USE_BAKED_LIGHT: number; readonly INSTANCE_FLAG_DRAW_NEXT_FRAME_IF_VISIBLE: number; readonly INSTANCE_FLAG_MAX: number };
    static readonly ViewportMSAA: { readonly VIEWPORT_MSAA_DISABLED: number; readonly VIEWPORT_MSAA_2X: number; readonly VIEWPORT_MSAA_4X: number; readonly VIEWPORT_MSAA_8X: number; readonly VIEWPORT_MSAA_16X: number; readonly VIEWPORT_MSAA_EXT_2X: number; readonly VIEWPORT_MSAA_EXT_4X: number };
    static readonly LightType: { readonly LIGHT_DIRECTIONAL: number; readonly LIGHT_OMNI: number; readonly LIGHT_SPOT: number };
    static readonly CubeMapSide: { readonly CUBEMAP_LEFT: number; readonly CUBEMAP_RIGHT: number; readonly CUBEMAP_BOTTOM: number; readonly CUBEMAP_TOP: number; readonly CUBEMAP_FRONT: number; readonly CUBEMAP_BACK: number };
}

declare class Input extends GodotObject {
    static new(): Input;
    is_key_pressed(scancode: number): boolean;
    is_physical_key_pressed(scancode: number): boolean;
    is_mouse_button_pressed(button: number): boolean;
    is_joy_button_pressed(device: number, button: number): boolean;
    is_action_pressed(action: string, exact?: boolean): boolean;
    is_action_just_pressed(action: string, exact?: boolean): boolean;
    is_action_just_released(action: string, exact?: boolean): boolean;
    get_action_strength(action: string, exact?: boolean): number;
    get_action_raw_strength(action: string, exact?: boolean): number;
    get_axis(negative_action: string, positive_action: string): number;
    get_vector(negative_x: string, positive_x: string, negative_y: string, positive_y: string, deadzone?: number): Vector2;
    add_joy_mapping(mapping: string, update_existing?: boolean): void;
    remove_joy_mapping(guid: string): void;
    joy_connection_changed(device: number, connected: boolean, name: string, guid: string): void;
    is_joy_known(device: number): boolean;
    get_joy_axis(device: number, axis: number): number;
    get_joy_name(device: number): string;
    get_joy_guid(device: number): string;
    should_ignore_device(vendor_id: number, product_id: number): boolean;
    get_connected_joypads(): any[];
    get_joy_vibration_strength(device: number): Vector2;
    get_joy_vibration_duration(device: number): number;
    get_joy_button_string(button_index: number): string;
    get_joy_button_index_from_string(button: string): number;
    get_joy_axis_string(axis_index: number): string;
    get_joy_axis_index_from_string(axis: string): number;
    start_joy_vibration(device: number, weak_magnitude: number, strong_magnitude: number, duration?: number): void;
    stop_joy_vibration(device: number): void;
    vibrate_handheld(duration_ms?: number): void;
    get_gravity(): Vector3;
    get_accelerometer(): Vector3;
    get_magnetometer(): Vector3;
    get_gyroscope(): Vector3;
    set_gravity(value: Vector3): void;
    set_accelerometer(value: Vector3): void;
    set_magnetometer(value: Vector3): void;
    set_gyroscope(value: Vector3): void;
    get_last_mouse_speed(): Vector2;
    get_mouse_button_mask(): number;
    set_mouse_mode(mode: number): void;
    get_mouse_mode(): number;
    warp_mouse_position(to: Vector2): void;
    action_press(action: string, strength?: number): void;
    action_release(action: string): void;
    set_default_cursor_shape(shape?: number): void;
    get_current_cursor_shape(): number;
    set_custom_mouse_cursor(image: Resource, shape?: number, hotspot?: Vector2): void;
    parse_input_event(event: InputEvent): void;
    set_use_accumulated_input(enable: boolean): void;
    is_using_accumulated_input(): boolean;
    flush_buffered_events(): void;
    mouse_mode: number;
    use_accumulated_input: boolean;
    static readonly MOUSE_MODE_VISIBLE: number;
    static readonly MOUSE_MODE_HIDDEN: number;
    static readonly MOUSE_MODE_CAPTURED: number;
    static readonly MOUSE_MODE_CONFINED: number;
    static readonly MOUSE_MODE_CONFINED_HIDDEN: number;
    static readonly CURSOR_ARROW: number;
    static readonly CURSOR_IBEAM: number;
    static readonly CURSOR_POINTING_HAND: number;
    static readonly CURSOR_CROSS: number;
    static readonly CURSOR_WAIT: number;
    static readonly CURSOR_BUSY: number;
    static readonly CURSOR_DRAG: number;
    static readonly CURSOR_CAN_DROP: number;
    static readonly CURSOR_FORBIDDEN: number;
    static readonly CURSOR_VSIZE: number;
    static readonly CURSOR_HSIZE: number;
    static readonly CURSOR_BDIAGSIZE: number;
    static readonly CURSOR_FDIAGSIZE: number;
    static readonly CURSOR_MOVE: number;
    static readonly CURSOR_VSPLIT: number;
    static readonly CURSOR_HSPLIT: number;
    static readonly CURSOR_HELP: number;
    static readonly MouseMode: { readonly MOUSE_MODE_VISIBLE: number; readonly MOUSE_MODE_HIDDEN: number; readonly MOUSE_MODE_CAPTURED: number; readonly MOUSE_MODE_CONFINED: number; readonly MOUSE_MODE_CONFINED_HIDDEN: number };
    static readonly CursorShape: { readonly CURSOR_ARROW: number; readonly CURSOR_IBEAM: number; readonly CURSOR_POINTING_HAND: number; readonly CURSOR_CROSS: number; readonly CURSOR_WAIT: number; readonly CURSOR_BUSY: number; readonly CURSOR_DRAG: number; readonly CURSOR_CAN_DROP: number; readonly CURSOR_FORBIDDEN: number; readonly CURSOR_VSIZE: number; readonly CURSOR_HSIZE: number; readonly CURSOR_BDIAGSIZE: number; readonly CURSOR_FDIAGSIZE: number; readonly CURSOR_MOVE: number; readonly CURSOR_VSPLIT: number; readonly CURSOR_HSPLIT: number; readonly CURSOR_HELP: number };
}

declare class InputDefault extends Input {
    static new(): InputDefault;
}

declare class Physics2DServer extends GodotObject {
    static new(): Physics2DServer;
    line_shape_create(): RID;
    ray_shape_create(): RID;
    segment_shape_create(): RID;
    circle_shape_create(): RID;
    rectangle_shape_create(): RID;
    capsule_shape_create(): RID;
    convex_polygon_shape_create(): RID;
    concave_polygon_shape_create(): RID;
    shape_set_data(shape: RID, data: any): void;
    shape_get_type(shape: RID): number;
    shape_get_data(shape: RID): any;
    space_create(): RID;
    space_set_active(space: RID, active: boolean): void;
    space_is_active(space: RID): boolean;
    space_set_param(space: RID, param: number, value: number): void;
    space_get_param(space: RID, param: number): number;
    space_get_direct_state(space: RID): Physics2DDirectSpaceState;
    area_create(): RID;
    area_set_space(area: RID, space: RID): void;
    area_get_space(area: RID): RID;
    area_set_space_override_mode(area: RID, mode: number): void;
    area_get_space_override_mode(area: RID): number;
    area_add_shape(area: RID, shape: RID, transform?: Transform2D, disabled?: boolean): void;
    area_set_shape(area: RID, shape_idx: number, shape: RID): void;
    area_set_shape_transform(area: RID, shape_idx: number, transform: Transform2D): void;
    area_set_shape_disabled(area: RID, shape_idx: number, disabled: boolean): void;
    area_get_shape_count(area: RID): number;
    area_get_shape(area: RID, shape_idx: number): RID;
    area_get_shape_transform(area: RID, shape_idx: number): Transform2D;
    area_remove_shape(area: RID, shape_idx: number): void;
    area_clear_shapes(area: RID): void;
    area_set_collision_layer(area: RID, layer: number): void;
    area_set_collision_mask(area: RID, mask: number): void;
    area_set_param(area: RID, param: number, value: any): void;
    area_set_transform(area: RID, transform: Transform2D): void;
    area_get_param(area: RID, param: number): any;
    area_get_transform(area: RID): Transform2D;
    area_attach_object_instance_id(area: RID, id: number): void;
    area_get_object_instance_id(area: RID): number;
    area_attach_canvas_instance_id(area: RID, id: number): void;
    area_get_canvas_instance_id(area: RID): number;
    area_set_monitor_callback(area: RID, receiver: GodotObject, method: string): void;
    area_set_area_monitor_callback(area: RID, receiver: GodotObject, method: string): void;
    area_set_monitorable(area: RID, monitorable: boolean): void;
    body_create(): RID;
    body_set_space(body: RID, space: RID): void;
    body_get_space(body: RID): RID;
    body_set_mode(body: RID, mode: number): void;
    body_get_mode(body: RID): number;
    body_add_shape(body: RID, shape: RID, transform?: Transform2D, disabled?: boolean): void;
    body_set_shape(body: RID, shape_idx: number, shape: RID): void;
    body_set_shape_transform(body: RID, shape_idx: number, transform: Transform2D): void;
    body_set_shape_metadata(body: RID, shape_idx: number, metadata: any): void;
    body_get_shape_count(body: RID): number;
    body_get_shape(body: RID, shape_idx: number): RID;
    body_get_shape_transform(body: RID, shape_idx: number): Transform2D;
    body_get_shape_metadata(body: RID, shape_idx: number): any;
    body_remove_shape(body: RID, shape_idx: number): void;
    body_clear_shapes(body: RID): void;
    body_set_shape_disabled(body: RID, shape_idx: number, disabled: boolean): void;
    body_set_shape_as_one_way_collision(body: RID, shape_idx: number, enable: boolean, margin: number): void;
    body_attach_object_instance_id(body: RID, id: number): void;
    body_get_object_instance_id(body: RID): number;
    body_attach_canvas_instance_id(body: RID, id: number): void;
    body_get_canvas_instance_id(body: RID): number;
    body_set_continuous_collision_detection_mode(body: RID, mode: number): void;
    body_get_continuous_collision_detection_mode(body: RID): number;
    body_set_collision_layer(body: RID, layer: number): void;
    body_get_collision_layer(body: RID): number;
    body_set_collision_mask(body: RID, mask: number): void;
    body_get_collision_mask(body: RID): number;
    body_set_param(body: RID, param: number, value: number): void;
    body_get_param(body: RID, param: number): number;
    body_set_state(body: RID, state: number, value: any): void;
    body_get_state(body: RID, state: number): any;
    body_apply_central_impulse(body: RID, impulse: Vector2): void;
    body_apply_torque_impulse(body: RID, impulse: number): void;
    body_apply_impulse(body: RID, position: Vector2, impulse: Vector2): void;
    body_add_central_force(body: RID, force: Vector2): void;
    body_add_force(body: RID, offset: Vector2, force: Vector2): void;
    body_add_torque(body: RID, torque: number): void;
    body_set_axis_velocity(body: RID, axis_velocity: Vector2): void;
    body_add_collision_exception(body: RID, excepted_body: RID): void;
    body_remove_collision_exception(body: RID, excepted_body: RID): void;
    body_set_max_contacts_reported(body: RID, amount: number): void;
    body_get_max_contacts_reported(body: RID): number;
    body_set_omit_force_integration(body: RID, enable: boolean): void;
    body_is_omitting_force_integration(body: RID): boolean;
    body_set_force_integration_callback(body: RID, receiver: GodotObject, method: string, userdata?: any): void;
    body_test_motion(body: RID, from: Transform2D, motion: Vector2, infinite_inertia: boolean, margin?: number, result?: Physics2DTestMotionResult, exclude_raycast_shapes?: boolean, exclude?: any[]): boolean;
    body_get_direct_state(body: RID): Physics2DDirectBodyState;
    joint_set_param(joint: RID, param: number, value: number): void;
    joint_get_param(joint: RID, param: number): number;
    pin_joint_create(anchor: Vector2, body_a: RID, body_b?: RID): RID;
    groove_joint_create(groove1_a: Vector2, groove2_a: Vector2, anchor_b: Vector2, body_a?: RID, body_b?: RID): RID;
    damped_spring_joint_create(anchor_a: Vector2, anchor_b: Vector2, body_a: RID, body_b?: RID): RID;
    damped_string_joint_set_param(joint: RID, param: number, value: number): void;
    damped_string_joint_get_param(joint: RID, param: number): number;
    joint_get_type(joint: RID): number;
    free_rid(rid: RID): void;
    set_active(active: boolean): void;
    set_collision_iterations(iterations: number): void;
    get_process_info(process_info: number): number;
    static readonly SPACE_PARAM_CONTACT_RECYCLE_RADIUS: number;
    static readonly SPACE_PARAM_CONTACT_MAX_SEPARATION: number;
    static readonly SPACE_PARAM_BODY_MAX_ALLOWED_PENETRATION: number;
    static readonly SPACE_PARAM_BODY_LINEAR_VELOCITY_SLEEP_THRESHOLD: number;
    static readonly SPACE_PARAM_BODY_ANGULAR_VELOCITY_SLEEP_THRESHOLD: number;
    static readonly SPACE_PARAM_BODY_TIME_TO_SLEEP: number;
    static readonly SPACE_PARAM_CONSTRAINT_DEFAULT_BIAS: number;
    static readonly SHAPE_LINE: number;
    static readonly SHAPE_RAY: number;
    static readonly SHAPE_SEGMENT: number;
    static readonly SHAPE_CIRCLE: number;
    static readonly SHAPE_RECTANGLE: number;
    static readonly SHAPE_CAPSULE: number;
    static readonly SHAPE_CONVEX_POLYGON: number;
    static readonly SHAPE_CONCAVE_POLYGON: number;
    static readonly SHAPE_CUSTOM: number;
    static readonly AREA_PARAM_GRAVITY: number;
    static readonly AREA_PARAM_GRAVITY_VECTOR: number;
    static readonly AREA_PARAM_GRAVITY_IS_POINT: number;
    static readonly AREA_PARAM_GRAVITY_DISTANCE_SCALE: number;
    static readonly AREA_PARAM_GRAVITY_POINT_ATTENUATION: number;
    static readonly AREA_PARAM_LINEAR_DAMP: number;
    static readonly AREA_PARAM_ANGULAR_DAMP: number;
    static readonly AREA_PARAM_PRIORITY: number;
    static readonly AREA_SPACE_OVERRIDE_DISABLED: number;
    static readonly AREA_SPACE_OVERRIDE_COMBINE: number;
    static readonly AREA_SPACE_OVERRIDE_COMBINE_REPLACE: number;
    static readonly AREA_SPACE_OVERRIDE_REPLACE: number;
    static readonly AREA_SPACE_OVERRIDE_REPLACE_COMBINE: number;
    static readonly BODY_MODE_STATIC: number;
    static readonly BODY_MODE_KINEMATIC: number;
    static readonly BODY_MODE_RIGID: number;
    static readonly BODY_MODE_CHARACTER: number;
    static readonly BODY_PARAM_BOUNCE: number;
    static readonly BODY_PARAM_FRICTION: number;
    static readonly BODY_PARAM_MASS: number;
    static readonly BODY_PARAM_INERTIA: number;
    static readonly BODY_PARAM_GRAVITY_SCALE: number;
    static readonly BODY_PARAM_LINEAR_DAMP: number;
    static readonly BODY_PARAM_ANGULAR_DAMP: number;
    static readonly BODY_PARAM_MAX: number;
    static readonly BODY_STATE_TRANSFORM: number;
    static readonly BODY_STATE_LINEAR_VELOCITY: number;
    static readonly BODY_STATE_ANGULAR_VELOCITY: number;
    static readonly BODY_STATE_SLEEPING: number;
    static readonly BODY_STATE_CAN_SLEEP: number;
    static readonly JOINT_PIN: number;
    static readonly JOINT_GROOVE: number;
    static readonly JOINT_DAMPED_SPRING: number;
    static readonly JOINT_PARAM_BIAS: number;
    static readonly JOINT_PARAM_MAX_BIAS: number;
    static readonly JOINT_PARAM_MAX_FORCE: number;
    static readonly DAMPED_STRING_REST_LENGTH: number;
    static readonly DAMPED_STRING_STIFFNESS: number;
    static readonly DAMPED_STRING_DAMPING: number;
    static readonly CCD_MODE_DISABLED: number;
    static readonly CCD_MODE_CAST_RAY: number;
    static readonly CCD_MODE_CAST_SHAPE: number;
    static readonly AREA_BODY_ADDED: number;
    static readonly AREA_BODY_REMOVED: number;
    static readonly INFO_ACTIVE_OBJECTS: number;
    static readonly INFO_COLLISION_PAIRS: number;
    static readonly INFO_ISLAND_COUNT: number;
    static readonly ProcessInfo: { readonly INFO_ACTIVE_OBJECTS: number; readonly INFO_COLLISION_PAIRS: number; readonly INFO_ISLAND_COUNT: number };
    static readonly AreaBodyStatus: { readonly AREA_BODY_ADDED: number; readonly AREA_BODY_REMOVED: number };
    static readonly DampedStringParam: { readonly DAMPED_STRING_REST_LENGTH: number; readonly DAMPED_STRING_STIFFNESS: number; readonly DAMPED_STRING_DAMPING: number };
    static readonly BodyMode: { readonly BODY_MODE_STATIC: number; readonly BODY_MODE_KINEMATIC: number; readonly BODY_MODE_RIGID: number; readonly BODY_MODE_CHARACTER: number };
    static readonly ShapeType: { readonly SHAPE_LINE: number; readonly SHAPE_RAY: number; readonly SHAPE_SEGMENT: number; readonly SHAPE_CIRCLE: number; readonly SHAPE_RECTANGLE: number; readonly SHAPE_CAPSULE: number; readonly SHAPE_CONVEX_POLYGON: number; readonly SHAPE_CONCAVE_POLYGON: number; readonly SHAPE_CUSTOM: number };
    static readonly JointParam: { readonly JOINT_PARAM_BIAS: number; readonly JOINT_PARAM_MAX_BIAS: number; readonly JOINT_PARAM_MAX_FORCE: number };
    static readonly SpaceParameter: { readonly SPACE_PARAM_CONTACT_RECYCLE_RADIUS: number; readonly SPACE_PARAM_CONTACT_MAX_SEPARATION: number; readonly SPACE_PARAM_BODY_MAX_ALLOWED_PENETRATION: number; readonly SPACE_PARAM_BODY_LINEAR_VELOCITY_SLEEP_THRESHOLD: number; readonly SPACE_PARAM_BODY_ANGULAR_VELOCITY_SLEEP_THRESHOLD: number; readonly SPACE_PARAM_BODY_TIME_TO_SLEEP: number; readonly SPACE_PARAM_CONSTRAINT_DEFAULT_BIAS: number };
    static readonly JointType: { readonly JOINT_PIN: number; readonly JOINT_GROOVE: number; readonly JOINT_DAMPED_SPRING: number };
    static readonly CCDMode: { readonly CCD_MODE_DISABLED: number; readonly CCD_MODE_CAST_RAY: number; readonly CCD_MODE_CAST_SHAPE: number };
    static readonly BodyState: { readonly BODY_STATE_TRANSFORM: number; readonly BODY_STATE_LINEAR_VELOCITY: number; readonly BODY_STATE_ANGULAR_VELOCITY: number; readonly BODY_STATE_SLEEPING: number; readonly BODY_STATE_CAN_SLEEP: number };
    static readonly BodyParameter: { readonly BODY_PARAM_BOUNCE: number; readonly BODY_PARAM_FRICTION: number; readonly BODY_PARAM_MASS: number; readonly BODY_PARAM_INERTIA: number; readonly BODY_PARAM_GRAVITY_SCALE: number; readonly BODY_PARAM_LINEAR_DAMP: number; readonly BODY_PARAM_ANGULAR_DAMP: number; readonly BODY_PARAM_MAX: number };
    static readonly AreaSpaceOverrideMode: { readonly AREA_SPACE_OVERRIDE_DISABLED: number; readonly AREA_SPACE_OVERRIDE_COMBINE: number; readonly AREA_SPACE_OVERRIDE_COMBINE_REPLACE: number; readonly AREA_SPACE_OVERRIDE_REPLACE: number; readonly AREA_SPACE_OVERRIDE_REPLACE_COMBINE: number };
    static readonly AreaParameter: { readonly AREA_PARAM_GRAVITY: number; readonly AREA_PARAM_GRAVITY_VECTOR: number; readonly AREA_PARAM_GRAVITY_IS_POINT: number; readonly AREA_PARAM_GRAVITY_DISTANCE_SCALE: number; readonly AREA_PARAM_GRAVITY_POINT_ATTENUATION: number; readonly AREA_PARAM_LINEAR_DAMP: number; readonly AREA_PARAM_ANGULAR_DAMP: number; readonly AREA_PARAM_PRIORITY: number };
}

declare class Physics2DServerSW extends Physics2DServer {
    static new(): Physics2DServerSW;
}

declare class AudioServer extends GodotObject {
    static new(): AudioServer;
    set_bus_count(amount: number): void;
    get_bus_count(): number;
    remove_bus(index: number): void;
    add_bus(at_position?: number): void;
    move_bus(index: number, to_index: number): void;
    set_bus_name(bus_idx: number, name: string): void;
    get_bus_name(bus_idx: number): string;
    get_bus_index(bus_name: string): number;
    get_bus_channels(bus_idx: number): number;
    set_bus_volume_db(bus_idx: number, volume_db: number): void;
    get_bus_volume_db(bus_idx: number): number;
    set_bus_send(bus_idx: number, send: string): void;
    get_bus_send(bus_idx: number): string;
    set_bus_solo(bus_idx: number, enable: boolean): void;
    is_bus_solo(bus_idx: number): boolean;
    set_bus_mute(bus_idx: number, enable: boolean): void;
    is_bus_mute(bus_idx: number): boolean;
    set_bus_bypass_effects(bus_idx: number, enable: boolean): void;
    is_bus_bypassing_effects(bus_idx: number): boolean;
    add_bus_effect(bus_idx: number, effect: AudioEffect, at_position?: number): void;
    remove_bus_effect(bus_idx: number, effect_idx: number): void;
    get_bus_effect_count(bus_idx: number): number;
    get_bus_effect(bus_idx: number, effect_idx: number): AudioEffect;
    get_bus_effect_instance(bus_idx: number, effect_idx: number, channel?: number): AudioEffectInstance;
    swap_bus_effects(bus_idx: number, effect_idx: number, by_effect_idx: number): void;
    set_bus_effect_enabled(bus_idx: number, effect_idx: number, enabled: boolean): void;
    is_bus_effect_enabled(bus_idx: number, effect_idx: number): boolean;
    get_bus_peak_volume_left_db(bus_idx: number, channel: number): number;
    get_bus_peak_volume_right_db(bus_idx: number, channel: number): number;
    set_global_rate_scale(scale: number): void;
    get_global_rate_scale(): number;
    lock(): void;
    unlock(): void;
    get_speaker_mode(): number;
    get_mix_rate(): number;
    get_device_list(): any[];
    get_device(): string;
    set_device(device: string): void;
    get_time_to_next_mix(): number;
    get_time_since_last_mix(): number;
    get_output_latency(): number;
    capture_get_device_list(): any[];
    capture_get_device(): string;
    capture_set_device(name: string): void;
    set_bus_layout(bus_layout: AudioBusLayout): void;
    generate_bus_layout(): AudioBusLayout;
    set_enabled(enabled: boolean): void;
    is_enabled(): boolean;
    bus_count: number;
    device: string;
    capture_device: string;
    global_rate_scale: number;
    static readonly SPEAKER_MODE_STEREO: number;
    static readonly SPEAKER_SURROUND_31: number;
    static readonly SPEAKER_SURROUND_51: number;
    static readonly SPEAKER_SURROUND_71: number;
    static readonly SpeakerMode: { readonly SPEAKER_MODE_STEREO: number; readonly SPEAKER_SURROUND_31: number; readonly SPEAKER_SURROUND_51: number; readonly SPEAKER_SURROUND_71: number };
}

declare class ARVRServer extends GodotObject {
    static new(): ARVRServer;
    get_world_scale(): number;
    set_world_scale(world_scale: number): void;
    get_reference_frame(): Transform;
    center_on_hmd(rotation_mode: number, keep_height: boolean): void;
    get_hmd_transform(): Transform;
    add_interface(_interface: ARVRInterface): void;
    clear_primary_interface_if(_interface: ARVRInterface): void;
    get_interface_count(): number;
    remove_interface(_interface: ARVRInterface): void;
    get_interface(idx: number): ARVRInterface;
    get_interfaces(): any[];
    find_interface(name: string): ARVRInterface;
    get_tracker_count(): number;
    get_tracker(idx: number): ARVRPositionalTracker;
    add_tracker(tracker: ARVRPositionalTracker): void;
    remove_tracker(tracker: ARVRPositionalTracker): void;
    get_primary_interface(): ARVRInterface;
    set_primary_interface(_interface: ARVRInterface): void;
    get_last_process_usec(): number;
    get_last_commit_usec(): number;
    get_last_frame_usec(): number;
    world_scale: number;
    primary_interface: GodotObject;
    static readonly TRACKER_CONTROLLER: number;
    static readonly TRACKER_BASESTATION: number;
    static readonly TRACKER_ANCHOR: number;
    static readonly TRACKER_ANY_KNOWN: number;
    static readonly TRACKER_UNKNOWN: number;
    static readonly TRACKER_ANY: number;
    static readonly RESET_FULL_ROTATION: number;
    static readonly RESET_BUT_KEEP_TILT: number;
    static readonly DONT_RESET_ROTATION: number;
    static readonly RotationMode: { readonly RESET_FULL_ROTATION: number; readonly RESET_BUT_KEEP_TILT: number; readonly DONT_RESET_ROTATION: number };
    static readonly TrackerType: { readonly TRACKER_CONTROLLER: number; readonly TRACKER_BASESTATION: number; readonly TRACKER_ANCHOR: number; readonly TRACKER_ANY_KNOWN: number; readonly TRACKER_UNKNOWN: number; readonly TRACKER_ANY: number };
}

declare class Expression extends Reference {
    static new(): Expression;
    parse(expression: string, input_names?: string[]): number;
    execute(inputs?: any[], base_instance?: GodotObject, show_error?: boolean): any;
    has_execute_failed(): boolean;
    get_error_text(): string;
}

declare class PhysicsServer extends GodotObject {
    static new(): PhysicsServer;
    shape_create(type: number): RID;
    shape_set_data(shape: RID, data: any): void;
    shape_get_type(shape: RID): number;
    shape_get_data(shape: RID): any;
    space_create(): RID;
    space_set_active(space: RID, active: boolean): void;
    space_is_active(space: RID): boolean;
    space_set_param(space: RID, param: number, value: number): void;
    space_get_param(space: RID, param: number): number;
    space_get_direct_state(space: RID): PhysicsDirectSpaceState;
    area_create(): RID;
    area_set_space(area: RID, space: RID): void;
    area_get_space(area: RID): RID;
    area_set_space_override_mode(area: RID, mode: number): void;
    area_get_space_override_mode(area: RID): number;
    area_add_shape(area: RID, shape: RID, transform?: Transform, disabled?: boolean): void;
    area_set_shape(area: RID, shape_idx: number, shape: RID): void;
    area_set_shape_transform(area: RID, shape_idx: number, transform: Transform): void;
    area_set_shape_disabled(area: RID, shape_idx: number, disabled: boolean): void;
    area_get_shape_count(area: RID): number;
    area_get_shape(area: RID, shape_idx: number): RID;
    area_get_shape_transform(area: RID, shape_idx: number): Transform;
    area_remove_shape(area: RID, shape_idx: number): void;
    area_clear_shapes(area: RID): void;
    area_set_collision_layer(area: RID, layer: number): void;
    area_set_collision_mask(area: RID, mask: number): void;
    area_set_param(area: RID, param: number, value: any): void;
    area_set_transform(area: RID, transform: Transform): void;
    area_get_param(area: RID, param: number): any;
    area_get_transform(area: RID): Transform;
    area_attach_object_instance_id(area: RID, id: number): void;
    area_get_object_instance_id(area: RID): number;
    area_set_monitor_callback(area: RID, receiver: GodotObject, method: string): void;
    area_set_area_monitor_callback(area: RID, receiver: GodotObject, method: string): void;
    area_set_monitorable(area: RID, monitorable: boolean): void;
    area_set_ray_pickable(area: RID, enable: boolean): void;
    area_is_ray_pickable(area: RID): boolean;
    body_create(mode?: number, init_sleeping?: boolean): RID;
    body_set_space(body: RID, space: RID): void;
    body_get_space(body: RID): RID;
    body_set_mode(body: RID, mode: number): void;
    body_get_mode(body: RID): number;
    body_set_collision_layer(body: RID, layer: number): void;
    body_get_collision_layer(body: RID): number;
    body_set_collision_mask(body: RID, mask: number): void;
    body_get_collision_mask(body: RID): number;
    body_add_shape(body: RID, shape: RID, transform?: Transform, disabled?: boolean): void;
    body_set_shape(body: RID, shape_idx: number, shape: RID): void;
    body_set_shape_transform(body: RID, shape_idx: number, transform: Transform): void;
    body_set_shape_disabled(body: RID, shape_idx: number, disabled: boolean): void;
    body_get_shape_count(body: RID): number;
    body_get_shape(body: RID, shape_idx: number): RID;
    body_get_shape_transform(body: RID, shape_idx: number): Transform;
    body_remove_shape(body: RID, shape_idx: number): void;
    body_clear_shapes(body: RID): void;
    body_attach_object_instance_id(body: RID, id: number): void;
    body_get_object_instance_id(body: RID): number;
    body_set_enable_continuous_collision_detection(body: RID, enable: boolean): void;
    body_is_continuous_collision_detection_enabled(body: RID): boolean;
    body_wake_neighbors(body: RID): void;
    body_set_param(body: RID, param: number, value: number): void;
    body_get_param(body: RID, param: number): number;
    body_set_kinematic_safe_margin(body: RID, margin: number): void;
    body_get_kinematic_safe_margin(body: RID): number;
    body_set_state(body: RID, state: number, value: any): void;
    body_get_state(body: RID, state: number): any;
    body_add_central_force(body: RID, force: Vector3): void;
    body_add_force(body: RID, force: Vector3, position: Vector3): void;
    body_add_torque(body: RID, torque: Vector3): void;
    body_apply_central_impulse(body: RID, impulse: Vector3): void;
    body_apply_impulse(body: RID, position: Vector3, impulse: Vector3): void;
    body_apply_torque_impulse(body: RID, impulse: Vector3): void;
    body_set_axis_velocity(body: RID, axis_velocity: Vector3): void;
    body_set_axis_lock(body: RID, axis: number, lock: boolean): void;
    body_is_axis_locked(body: RID, axis: number): boolean;
    body_add_collision_exception(body: RID, excepted_body: RID): void;
    body_remove_collision_exception(body: RID, excepted_body: RID): void;
    body_set_max_contacts_reported(body: RID, amount: number): void;
    body_get_max_contacts_reported(body: RID): number;
    body_set_omit_force_integration(body: RID, enable: boolean): void;
    body_is_omitting_force_integration(body: RID): boolean;
    body_set_force_integration_callback(body: RID, receiver: GodotObject, method: string, userdata?: any): void;
    body_set_ray_pickable(body: RID, enable: boolean): void;
    body_is_ray_pickable(body: RID): boolean;
    body_test_motion(body: RID, from: Transform, motion: Vector3, infinite_inertia: boolean, result?: PhysicsTestMotionResult, exclude_raycast_shapes?: boolean, exclude?: any[]): boolean;
    body_get_direct_state(body: RID): PhysicsDirectBodyState;
    joint_create_pin(body_A: RID, local_A: Vector3, body_B: RID, local_B: Vector3): RID;
    pin_joint_set_param(joint: RID, param: number, value: number): void;
    pin_joint_get_param(joint: RID, param: number): number;
    pin_joint_set_local_a(joint: RID, local_A: Vector3): void;
    pin_joint_get_local_a(joint: RID): Vector3;
    pin_joint_set_local_b(joint: RID, local_B: Vector3): void;
    pin_joint_get_local_b(joint: RID): Vector3;
    joint_create_hinge(body_A: RID, hinge_A: Transform, body_B: RID, hinge_B: Transform): RID;
    hinge_joint_set_param(joint: RID, param: number, value: number): void;
    hinge_joint_get_param(joint: RID, param: number): number;
    hinge_joint_set_flag(joint: RID, flag: number, enabled: boolean): void;
    hinge_joint_get_flag(joint: RID, flag: number): boolean;
    joint_create_slider(body_A: RID, local_ref_A: Transform, body_B: RID, local_ref_B: Transform): RID;
    slider_joint_set_param(joint: RID, param: number, value: number): void;
    slider_joint_get_param(joint: RID, param: number): number;
    joint_create_cone_twist(body_A: RID, local_ref_A: Transform, body_B: RID, local_ref_B: Transform): RID;
    cone_twist_joint_set_param(joint: RID, param: number, value: number): void;
    cone_twist_joint_get_param(joint: RID, param: number): number;
    joint_get_type(joint: RID): number;
    joint_set_solver_priority(joint: RID, priority: number): void;
    joint_get_solver_priority(joint: RID): number;
    joint_create_generic_6dof(body_A: RID, local_ref_A: Transform, body_B: RID, local_ref_B: Transform): RID;
    generic_6dof_joint_set_param(joint: RID, axis: number, param: number, value: number): void;
    generic_6dof_joint_get_param(joint: RID, axis: number, param: number): number;
    generic_6dof_joint_set_flag(joint: RID, axis: number, flag: number, enable: boolean): void;
    generic_6dof_joint_get_flag(joint: RID, axis: number, flag: number): boolean;
    free_rid(rid: RID): void;
    set_active(active: boolean): void;
    set_collision_iterations(iterations: number): void;
    get_process_info(process_info: number): number;
    static readonly JOINT_PIN: number;
    static readonly JOINT_HINGE: number;
    static readonly JOINT_SLIDER: number;
    static readonly JOINT_CONE_TWIST: number;
    static readonly JOINT_6DOF: number;
    static readonly PIN_JOINT_BIAS: number;
    static readonly PIN_JOINT_DAMPING: number;
    static readonly PIN_JOINT_IMPULSE_CLAMP: number;
    static readonly HINGE_JOINT_BIAS: number;
    static readonly HINGE_JOINT_LIMIT_UPPER: number;
    static readonly HINGE_JOINT_LIMIT_LOWER: number;
    static readonly HINGE_JOINT_LIMIT_BIAS: number;
    static readonly HINGE_JOINT_LIMIT_SOFTNESS: number;
    static readonly HINGE_JOINT_LIMIT_RELAXATION: number;
    static readonly HINGE_JOINT_MOTOR_TARGET_VELOCITY: number;
    static readonly HINGE_JOINT_MOTOR_MAX_IMPULSE: number;
    static readonly HINGE_JOINT_FLAG_USE_LIMIT: number;
    static readonly HINGE_JOINT_FLAG_ENABLE_MOTOR: number;
    static readonly SLIDER_JOINT_LINEAR_LIMIT_UPPER: number;
    static readonly SLIDER_JOINT_LINEAR_LIMIT_LOWER: number;
    static readonly SLIDER_JOINT_LINEAR_LIMIT_SOFTNESS: number;
    static readonly SLIDER_JOINT_LINEAR_LIMIT_RESTITUTION: number;
    static readonly SLIDER_JOINT_LINEAR_LIMIT_DAMPING: number;
    static readonly SLIDER_JOINT_LINEAR_MOTION_SOFTNESS: number;
    static readonly SLIDER_JOINT_LINEAR_MOTION_RESTITUTION: number;
    static readonly SLIDER_JOINT_LINEAR_MOTION_DAMPING: number;
    static readonly SLIDER_JOINT_LINEAR_ORTHOGONAL_SOFTNESS: number;
    static readonly SLIDER_JOINT_LINEAR_ORTHOGONAL_RESTITUTION: number;
    static readonly SLIDER_JOINT_LINEAR_ORTHOGONAL_DAMPING: number;
    static readonly SLIDER_JOINT_ANGULAR_LIMIT_UPPER: number;
    static readonly SLIDER_JOINT_ANGULAR_LIMIT_LOWER: number;
    static readonly SLIDER_JOINT_ANGULAR_LIMIT_SOFTNESS: number;
    static readonly SLIDER_JOINT_ANGULAR_LIMIT_RESTITUTION: number;
    static readonly SLIDER_JOINT_ANGULAR_LIMIT_DAMPING: number;
    static readonly SLIDER_JOINT_ANGULAR_MOTION_SOFTNESS: number;
    static readonly SLIDER_JOINT_ANGULAR_MOTION_RESTITUTION: number;
    static readonly SLIDER_JOINT_ANGULAR_MOTION_DAMPING: number;
    static readonly SLIDER_JOINT_ANGULAR_ORTHOGONAL_SOFTNESS: number;
    static readonly SLIDER_JOINT_ANGULAR_ORTHOGONAL_RESTITUTION: number;
    static readonly SLIDER_JOINT_ANGULAR_ORTHOGONAL_DAMPING: number;
    static readonly SLIDER_JOINT_MAX: number;
    static readonly CONE_TWIST_JOINT_SWING_SPAN: number;
    static readonly CONE_TWIST_JOINT_TWIST_SPAN: number;
    static readonly CONE_TWIST_JOINT_BIAS: number;
    static readonly CONE_TWIST_JOINT_SOFTNESS: number;
    static readonly CONE_TWIST_JOINT_RELAXATION: number;
    static readonly G6DOF_JOINT_LINEAR_LOWER_LIMIT: number;
    static readonly G6DOF_JOINT_LINEAR_UPPER_LIMIT: number;
    static readonly G6DOF_JOINT_LINEAR_LIMIT_SOFTNESS: number;
    static readonly G6DOF_JOINT_LINEAR_RESTITUTION: number;
    static readonly G6DOF_JOINT_LINEAR_DAMPING: number;
    static readonly G6DOF_JOINT_LINEAR_MOTOR_TARGET_VELOCITY: number;
    static readonly G6DOF_JOINT_LINEAR_MOTOR_FORCE_LIMIT: number;
    static readonly G6DOF_JOINT_ANGULAR_LOWER_LIMIT: number;
    static readonly G6DOF_JOINT_ANGULAR_UPPER_LIMIT: number;
    static readonly G6DOF_JOINT_ANGULAR_LIMIT_SOFTNESS: number;
    static readonly G6DOF_JOINT_ANGULAR_DAMPING: number;
    static readonly G6DOF_JOINT_ANGULAR_RESTITUTION: number;
    static readonly G6DOF_JOINT_ANGULAR_FORCE_LIMIT: number;
    static readonly G6DOF_JOINT_ANGULAR_ERP: number;
    static readonly G6DOF_JOINT_ANGULAR_MOTOR_TARGET_VELOCITY: number;
    static readonly G6DOF_JOINT_ANGULAR_MOTOR_FORCE_LIMIT: number;
    static readonly G6DOF_JOINT_FLAG_ENABLE_LINEAR_LIMIT: number;
    static readonly G6DOF_JOINT_FLAG_ENABLE_ANGULAR_LIMIT: number;
    static readonly G6DOF_JOINT_FLAG_ENABLE_MOTOR: number;
    static readonly G6DOF_JOINT_FLAG_ENABLE_LINEAR_MOTOR: number;
    static readonly SHAPE_PLANE: number;
    static readonly SHAPE_RAY: number;
    static readonly SHAPE_SPHERE: number;
    static readonly SHAPE_BOX: number;
    static readonly SHAPE_CAPSULE: number;
    static readonly SHAPE_CYLINDER: number;
    static readonly SHAPE_CONVEX_POLYGON: number;
    static readonly SHAPE_CONCAVE_POLYGON: number;
    static readonly SHAPE_HEIGHTMAP: number;
    static readonly SHAPE_CUSTOM: number;
    static readonly AREA_PARAM_GRAVITY: number;
    static readonly AREA_PARAM_GRAVITY_VECTOR: number;
    static readonly AREA_PARAM_GRAVITY_IS_POINT: number;
    static readonly AREA_PARAM_GRAVITY_DISTANCE_SCALE: number;
    static readonly AREA_PARAM_GRAVITY_POINT_ATTENUATION: number;
    static readonly AREA_PARAM_LINEAR_DAMP: number;
    static readonly AREA_PARAM_ANGULAR_DAMP: number;
    static readonly AREA_PARAM_PRIORITY: number;
    static readonly AREA_SPACE_OVERRIDE_DISABLED: number;
    static readonly AREA_SPACE_OVERRIDE_COMBINE: number;
    static readonly AREA_SPACE_OVERRIDE_COMBINE_REPLACE: number;
    static readonly AREA_SPACE_OVERRIDE_REPLACE: number;
    static readonly AREA_SPACE_OVERRIDE_REPLACE_COMBINE: number;
    static readonly BODY_MODE_STATIC: number;
    static readonly BODY_MODE_KINEMATIC: number;
    static readonly BODY_MODE_RIGID: number;
    static readonly BODY_MODE_CHARACTER: number;
    static readonly BODY_PARAM_BOUNCE: number;
    static readonly BODY_PARAM_FRICTION: number;
    static readonly BODY_PARAM_MASS: number;
    static readonly BODY_PARAM_GRAVITY_SCALE: number;
    static readonly BODY_PARAM_LINEAR_DAMP: number;
    static readonly BODY_PARAM_ANGULAR_DAMP: number;
    static readonly BODY_PARAM_MAX: number;
    static readonly BODY_STATE_TRANSFORM: number;
    static readonly BODY_STATE_LINEAR_VELOCITY: number;
    static readonly BODY_STATE_ANGULAR_VELOCITY: number;
    static readonly BODY_STATE_SLEEPING: number;
    static readonly BODY_STATE_CAN_SLEEP: number;
    static readonly AREA_BODY_ADDED: number;
    static readonly AREA_BODY_REMOVED: number;
    static readonly INFO_ACTIVE_OBJECTS: number;
    static readonly INFO_COLLISION_PAIRS: number;
    static readonly INFO_ISLAND_COUNT: number;
    static readonly SPACE_PARAM_CONTACT_RECYCLE_RADIUS: number;
    static readonly SPACE_PARAM_CONTACT_MAX_SEPARATION: number;
    static readonly SPACE_PARAM_BODY_MAX_ALLOWED_PENETRATION: number;
    static readonly SPACE_PARAM_BODY_LINEAR_VELOCITY_SLEEP_THRESHOLD: number;
    static readonly SPACE_PARAM_BODY_ANGULAR_VELOCITY_SLEEP_THRESHOLD: number;
    static readonly SPACE_PARAM_BODY_TIME_TO_SLEEP: number;
    static readonly SPACE_PARAM_BODY_ANGULAR_VELOCITY_DAMP_RATIO: number;
    static readonly SPACE_PARAM_CONSTRAINT_DEFAULT_BIAS: number;
    static readonly BODY_AXIS_LINEAR_X: number;
    static readonly BODY_AXIS_LINEAR_Y: number;
    static readonly BODY_AXIS_LINEAR_Z: number;
    static readonly BODY_AXIS_ANGULAR_X: number;
    static readonly BODY_AXIS_ANGULAR_Y: number;
    static readonly BODY_AXIS_ANGULAR_Z: number;
    static readonly BodyAxis: { readonly BODY_AXIS_LINEAR_X: number; readonly BODY_AXIS_LINEAR_Y: number; readonly BODY_AXIS_LINEAR_Z: number; readonly BODY_AXIS_ANGULAR_X: number; readonly BODY_AXIS_ANGULAR_Y: number; readonly BODY_AXIS_ANGULAR_Z: number };
    static readonly ProcessInfo: { readonly INFO_ACTIVE_OBJECTS: number; readonly INFO_COLLISION_PAIRS: number; readonly INFO_ISLAND_COUNT: number };
    static readonly AreaBodyStatus: { readonly AREA_BODY_ADDED: number; readonly AREA_BODY_REMOVED: number };
    static readonly BodyMode: { readonly BODY_MODE_STATIC: number; readonly BODY_MODE_KINEMATIC: number; readonly BODY_MODE_RIGID: number; readonly BODY_MODE_CHARACTER: number };
    static readonly ShapeType: { readonly SHAPE_PLANE: number; readonly SHAPE_RAY: number; readonly SHAPE_SPHERE: number; readonly SHAPE_BOX: number; readonly SHAPE_CAPSULE: number; readonly SHAPE_CYLINDER: number; readonly SHAPE_CONVEX_POLYGON: number; readonly SHAPE_CONCAVE_POLYGON: number; readonly SHAPE_HEIGHTMAP: number; readonly SHAPE_CUSTOM: number };
    static readonly PinJointParam: { readonly PIN_JOINT_BIAS: number; readonly PIN_JOINT_DAMPING: number; readonly PIN_JOINT_IMPULSE_CLAMP: number };
    static readonly SpaceParameter: { readonly SPACE_PARAM_CONTACT_RECYCLE_RADIUS: number; readonly SPACE_PARAM_CONTACT_MAX_SEPARATION: number; readonly SPACE_PARAM_BODY_MAX_ALLOWED_PENETRATION: number; readonly SPACE_PARAM_BODY_LINEAR_VELOCITY_SLEEP_THRESHOLD: number; readonly SPACE_PARAM_BODY_ANGULAR_VELOCITY_SLEEP_THRESHOLD: number; readonly SPACE_PARAM_BODY_TIME_TO_SLEEP: number; readonly SPACE_PARAM_BODY_ANGULAR_VELOCITY_DAMP_RATIO: number; readonly SPACE_PARAM_CONSTRAINT_DEFAULT_BIAS: number };
    static readonly ConeTwistJointParam: { readonly CONE_TWIST_JOINT_SWING_SPAN: number; readonly CONE_TWIST_JOINT_TWIST_SPAN: number; readonly CONE_TWIST_JOINT_BIAS: number; readonly CONE_TWIST_JOINT_SOFTNESS: number; readonly CONE_TWIST_JOINT_RELAXATION: number };
    static readonly JointType: { readonly JOINT_PIN: number; readonly JOINT_HINGE: number; readonly JOINT_SLIDER: number; readonly JOINT_CONE_TWIST: number; readonly JOINT_6DOF: number };
    static readonly BodyState: { readonly BODY_STATE_TRANSFORM: number; readonly BODY_STATE_LINEAR_VELOCITY: number; readonly BODY_STATE_ANGULAR_VELOCITY: number; readonly BODY_STATE_SLEEPING: number; readonly BODY_STATE_CAN_SLEEP: number };
    static readonly BodyParameter: { readonly BODY_PARAM_BOUNCE: number; readonly BODY_PARAM_FRICTION: number; readonly BODY_PARAM_MASS: number; readonly BODY_PARAM_GRAVITY_SCALE: number; readonly BODY_PARAM_LINEAR_DAMP: number; readonly BODY_PARAM_ANGULAR_DAMP: number; readonly BODY_PARAM_MAX: number };
    static readonly G6DOFJointAxisParam: { readonly G6DOF_JOINT_LINEAR_LOWER_LIMIT: number; readonly G6DOF_JOINT_LINEAR_UPPER_LIMIT: number; readonly G6DOF_JOINT_LINEAR_LIMIT_SOFTNESS: number; readonly G6DOF_JOINT_LINEAR_RESTITUTION: number; readonly G6DOF_JOINT_LINEAR_DAMPING: number; readonly G6DOF_JOINT_LINEAR_MOTOR_TARGET_VELOCITY: number; readonly G6DOF_JOINT_LINEAR_MOTOR_FORCE_LIMIT: number; readonly G6DOF_JOINT_ANGULAR_LOWER_LIMIT: number; readonly G6DOF_JOINT_ANGULAR_UPPER_LIMIT: number; readonly G6DOF_JOINT_ANGULAR_LIMIT_SOFTNESS: number; readonly G6DOF_JOINT_ANGULAR_DAMPING: number; readonly G6DOF_JOINT_ANGULAR_RESTITUTION: number; readonly G6DOF_JOINT_ANGULAR_FORCE_LIMIT: number; readonly G6DOF_JOINT_ANGULAR_ERP: number; readonly G6DOF_JOINT_ANGULAR_MOTOR_TARGET_VELOCITY: number; readonly G6DOF_JOINT_ANGULAR_MOTOR_FORCE_LIMIT: number };
    static readonly SliderJointParam: { readonly SLIDER_JOINT_LINEAR_LIMIT_UPPER: number; readonly SLIDER_JOINT_LINEAR_LIMIT_LOWER: number; readonly SLIDER_JOINT_LINEAR_LIMIT_SOFTNESS: number; readonly SLIDER_JOINT_LINEAR_LIMIT_RESTITUTION: number; readonly SLIDER_JOINT_LINEAR_LIMIT_DAMPING: number; readonly SLIDER_JOINT_LINEAR_MOTION_SOFTNESS: number; readonly SLIDER_JOINT_LINEAR_MOTION_RESTITUTION: number; readonly SLIDER_JOINT_LINEAR_MOTION_DAMPING: number; readonly SLIDER_JOINT_LINEAR_ORTHOGONAL_SOFTNESS: number; readonly SLIDER_JOINT_LINEAR_ORTHOGONAL_RESTITUTION: number; readonly SLIDER_JOINT_LINEAR_ORTHOGONAL_DAMPING: number; readonly SLIDER_JOINT_ANGULAR_LIMIT_UPPER: number; readonly SLIDER_JOINT_ANGULAR_LIMIT_LOWER: number; readonly SLIDER_JOINT_ANGULAR_LIMIT_SOFTNESS: number; readonly SLIDER_JOINT_ANGULAR_LIMIT_RESTITUTION: number; readonly SLIDER_JOINT_ANGULAR_LIMIT_DAMPING: number; readonly SLIDER_JOINT_ANGULAR_MOTION_SOFTNESS: number; readonly SLIDER_JOINT_ANGULAR_MOTION_RESTITUTION: number; readonly SLIDER_JOINT_ANGULAR_MOTION_DAMPING: number; readonly SLIDER_JOINT_ANGULAR_ORTHOGONAL_SOFTNESS: number; readonly SLIDER_JOINT_ANGULAR_ORTHOGONAL_RESTITUTION: number; readonly SLIDER_JOINT_ANGULAR_ORTHOGONAL_DAMPING: number; readonly SLIDER_JOINT_MAX: number };
    static readonly HingeJointParam: { readonly HINGE_JOINT_BIAS: number; readonly HINGE_JOINT_LIMIT_UPPER: number; readonly HINGE_JOINT_LIMIT_LOWER: number; readonly HINGE_JOINT_LIMIT_BIAS: number; readonly HINGE_JOINT_LIMIT_SOFTNESS: number; readonly HINGE_JOINT_LIMIT_RELAXATION: number; readonly HINGE_JOINT_MOTOR_TARGET_VELOCITY: number; readonly HINGE_JOINT_MOTOR_MAX_IMPULSE: number };
    static readonly G6DOFJointAxisFlag: { readonly G6DOF_JOINT_FLAG_ENABLE_LINEAR_LIMIT: number; readonly G6DOF_JOINT_FLAG_ENABLE_ANGULAR_LIMIT: number; readonly G6DOF_JOINT_FLAG_ENABLE_MOTOR: number; readonly G6DOF_JOINT_FLAG_ENABLE_LINEAR_MOTOR: number };
    static readonly HingeJointFlag: { readonly HINGE_JOINT_FLAG_USE_LIMIT: number; readonly HINGE_JOINT_FLAG_ENABLE_MOTOR: number };
    static readonly AreaSpaceOverrideMode: { readonly AREA_SPACE_OVERRIDE_DISABLED: number; readonly AREA_SPACE_OVERRIDE_COMBINE: number; readonly AREA_SPACE_OVERRIDE_COMBINE_REPLACE: number; readonly AREA_SPACE_OVERRIDE_REPLACE: number; readonly AREA_SPACE_OVERRIDE_REPLACE_COMBINE: number };
    static readonly AreaParameter: { readonly AREA_PARAM_GRAVITY: number; readonly AREA_PARAM_GRAVITY_VECTOR: number; readonly AREA_PARAM_GRAVITY_IS_POINT: number; readonly AREA_PARAM_GRAVITY_DISTANCE_SCALE: number; readonly AREA_PARAM_GRAVITY_POINT_ATTENUATION: number; readonly AREA_PARAM_LINEAR_DAMP: number; readonly AREA_PARAM_ANGULAR_DAMP: number; readonly AREA_PARAM_PRIORITY: number };
}

declare class NavigationServer extends GodotObject {
    static new(): NavigationServer;
    get_maps(): any[];
    map_create(): RID;
    map_set_active(map: RID, active: boolean): void;
    map_is_active(map: RID): boolean;
    map_set_up(map: RID, up: Vector3): void;
    map_get_up(map: RID): Vector3;
    map_set_cell_size(map: RID, cell_size: number): void;
    map_get_cell_size(map: RID): number;
    map_set_cell_height(map: RID, cell_height: number): void;
    map_get_cell_height(map: RID): number;
    map_set_edge_connection_margin(map: RID, margin: number): void;
    map_get_edge_connection_margin(map: RID): number;
    map_get_path(map: RID, origin: Vector3, destination: Vector3, optimize: boolean, navigation_layers?: number): Vector3[];
    map_get_closest_point_to_segment(map: RID, start: Vector3, end: Vector3, use_collision?: boolean): Vector3;
    map_get_closest_point(map: RID, to_point: Vector3): Vector3;
    map_get_closest_point_normal(map: RID, to_point: Vector3): Vector3;
    map_get_closest_point_owner(map: RID, to_point: Vector3): RID;
    map_get_regions(map: RID): any[];
    map_get_agents(map: RID): any[];
    map_force_update(map: RID): void;
    region_create(): RID;
    region_set_enter_cost(region: RID, enter_cost: number): void;
    region_get_enter_cost(region: RID): number;
    region_set_travel_cost(region: RID, travel_cost: number): void;
    region_get_travel_cost(region: RID): number;
    region_owns_point(region: RID, point: Vector3): boolean;
    region_set_map(region: RID, map: RID): void;
    region_get_map(region: RID): RID;
    region_set_navigation_layers(region: RID, navigation_layers: number): void;
    region_get_navigation_layers(region: RID): number;
    region_set_transform(region: RID, transform: Transform): void;
    region_set_navmesh(region: RID, nav_mesh: NavigationMesh): void;
    region_bake_navmesh(mesh: NavigationMesh, node: Node): void;
    region_get_connections_count(region: RID): number;
    region_get_connection_pathway_start(region: RID, connection: number): Vector3;
    region_get_connection_pathway_end(region: RID, connection: number): Vector3;
    agent_create(): RID;
    agent_set_map(agent: RID, map: RID): void;
    agent_get_map(agent: RID): RID;
    agent_set_neighbor_dist(agent: RID, dist: number): void;
    agent_set_max_neighbors(agent: RID, count: number): void;
    agent_set_time_horizon(agent: RID, time: number): void;
    agent_set_radius(agent: RID, radius: number): void;
    agent_set_max_speed(agent: RID, max_speed: number): void;
    agent_set_velocity(agent: RID, velocity: Vector3): void;
    agent_set_target_velocity(agent: RID, target_velocity: Vector3): void;
    agent_set_position(agent: RID, position: Vector3): void;
    agent_is_map_changed(agent: RID): boolean;
    agent_set_callback(agent: RID, object_id: number, method: string, userdata?: any): void;
    free_rid(rid: RID): void;
    set_active(active: boolean): void;
    process(delta_time: number): void;
}

declare class Navigation2DServer extends GodotObject {
    static new(): Navigation2DServer;
    get_maps(): any[];
    map_create(): RID;
    map_set_active(map: RID, active: boolean): void;
    map_is_active(map: RID): boolean;
    map_set_cell_size(map: RID, cell_size: number): void;
    map_get_cell_size(map: RID): number;
    map_set_cell_height(map: RID, cell_height: number): void;
    map_get_cell_height(map: RID): number;
    map_set_edge_connection_margin(map: RID, margin: number): void;
    map_get_edge_connection_margin(map: RID): number;
    map_get_path(map: RID, origin: Vector2, destination: Vector2, optimize: boolean, navigation_layers?: number): Vector2[];
    map_get_closest_point(map: RID, to_point: Vector2): Vector2;
    map_get_closest_point_owner(map: RID, to_point: Vector2): RID;
    map_get_regions(map: RID): any[];
    map_get_agents(map: RID): any[];
    map_force_update(map: RID): void;
    region_create(): RID;
    region_set_enter_cost(region: RID, enter_cost: number): void;
    region_get_enter_cost(region: RID): number;
    region_set_travel_cost(region: RID, travel_cost: number): void;
    region_get_travel_cost(region: RID): number;
    region_owns_point(region: RID, point: Vector2): boolean;
    region_set_map(region: RID, map: RID): void;
    region_get_map(region: RID): RID;
    region_set_navigation_layers(region: RID, navigation_layers: number): void;
    region_get_navigation_layers(region: RID): number;
    region_set_transform(region: RID, transform: Transform2D): void;
    region_set_navpoly(region: RID, nav_poly: NavigationPolygon): void;
    region_get_connections_count(region: RID): number;
    region_get_connection_pathway_start(region: RID, connection: number): Vector2;
    region_get_connection_pathway_end(region: RID, connection: number): Vector2;
    agent_create(): RID;
    agent_set_map(agent: RID, map: RID): void;
    agent_get_map(agent: RID): RID;
    agent_set_neighbor_dist(agent: RID, dist: number): void;
    agent_set_max_neighbors(agent: RID, count: number): void;
    agent_set_time_horizon(agent: RID, time: number): void;
    agent_set_radius(agent: RID, radius: number): void;
    agent_set_max_speed(agent: RID, max_speed: number): void;
    agent_set_velocity(agent: RID, velocity: Vector2): void;
    agent_set_target_velocity(agent: RID, target_velocity: Vector2): void;
    agent_set_position(agent: RID, position: Vector2): void;
    agent_is_map_changed(agent: RID): boolean;
    agent_set_callback(agent: RID, object_id: number, method: string, userdata?: any): void;
    free_rid(rid: RID): void;
    _emit_map_changed(arg0: RID): void;
}

declare class CameraServer extends GodotObject {
    static new(): CameraServer;
    get_feed(index: number): CameraFeed;
    get_feed_count(): number;
    feeds(): any[];
    add_feed(feed: CameraFeed): void;
    remove_feed(feed: CameraFeed): void;
    static readonly FEED_RGBA_IMAGE: number;
    static readonly FEED_YCBCR_IMAGE: number;
    static readonly FEED_Y_IMAGE: number;
    static readonly FEED_CBCR_IMAGE: number;
    static readonly FeedImage: { readonly FEED_RGBA_IMAGE: number; readonly FEED_YCBCR_IMAGE: number; readonly FEED_Y_IMAGE: number; readonly FEED_CBCR_IMAGE: number };
}

declare class ARVRInterface extends Reference {
    static new(): ARVRInterface;
    get_name(): string;
    get_capabilities(): number;
    is_primary(): boolean;
    set_is_primary(enable: boolean): void;
    is_initialized(): boolean;
    set_is_initialized(initialized: boolean): void;
    initialize(): boolean;
    uninitialize(): void;
    get_tracking_status(): number;
    get_render_targetsize(): Vector2;
    is_stereo(): boolean;
    get_transform_for_eye(eye: number, transform: Transform): Transform;
    get_anchor_detection_is_enabled(): boolean;
    set_anchor_detection_is_enabled(enable: boolean): void;
    get_camera_feed_id(): number;
    interface_is_primary: boolean;
    interface_is_initialized: boolean;
    ar_is_anchor_detection_enabled: boolean;
    static readonly ARVR_NONE: number;
    static readonly ARVR_MONO: number;
    static readonly ARVR_STEREO: number;
    static readonly ARVR_AR: number;
    static readonly ARVR_EXTERNAL: number;
    static readonly EYE_MONO: number;
    static readonly EYE_LEFT: number;
    static readonly EYE_RIGHT: number;
    static readonly ARVR_NORMAL_TRACKING: number;
    static readonly ARVR_EXCESSIVE_MOTION: number;
    static readonly ARVR_INSUFFICIENT_FEATURES: number;
    static readonly ARVR_UNKNOWN_TRACKING: number;
    static readonly ARVR_NOT_TRACKING: number;
    static readonly Tracking_status: { readonly ARVR_NORMAL_TRACKING: number; readonly ARVR_EXCESSIVE_MOTION: number; readonly ARVR_INSUFFICIENT_FEATURES: number; readonly ARVR_UNKNOWN_TRACKING: number; readonly ARVR_NOT_TRACKING: number };
    static readonly Eyes: { readonly EYE_MONO: number; readonly EYE_LEFT: number; readonly EYE_RIGHT: number };
    static readonly Capabilities: { readonly ARVR_NONE: number; readonly ARVR_MONO: number; readonly ARVR_STEREO: number; readonly ARVR_AR: number; readonly ARVR_EXTERNAL: number };
}

declare class ARVRPositionalTracker extends Reference {
    static new(): ARVRPositionalTracker;
    get_type(): number;
    get_tracker_id(): number;
    get_name(): string;
    get_joy_id(): number;
    get_tracks_orientation(): boolean;
    get_orientation(): Basis;
    get_tracks_position(): boolean;
    get_position(): Vector3;
    get_hand(): number;
    get_transform(adjust_by_reference_frame: boolean): Transform;
    get_mesh(): Mesh;
    _set_type(type: number): void;
    _set_name(name: string): void;
    _set_joy_id(joy_id: number): void;
    _set_orientation(orientation: Basis): void;
    _set_rw_position(rw_position: Vector3): void;
    _set_mesh(mesh: Mesh): void;
    get_rumble(): number;
    set_rumble(rumble: number): void;
    rumble: number;
    static readonly TRACKER_HAND_UNKNOWN: number;
    static readonly TRACKER_LEFT_HAND: number;
    static readonly TRACKER_RIGHT_HAND: number;
    static readonly TrackerHand: { readonly TRACKER_HAND_UNKNOWN: number; readonly TRACKER_LEFT_HAND: number; readonly TRACKER_RIGHT_HAND: number };
}

declare class AudioStream extends Resource {
    static new(): AudioStream;
    get_length(): number;
}

declare class AudioStreamPlayback extends Reference {
    static new(): AudioStreamPlayback;
}

declare class AudioStreamPlaybackResampled extends AudioStreamPlayback {
    static new(): AudioStreamPlaybackResampled;
}

declare class AudioStreamMicrophone extends AudioStream {
    static new(): AudioStreamMicrophone;
}

declare class AudioStreamRandomPitch extends AudioStream {
    static new(): AudioStreamRandomPitch;
    set_audio_stream(stream: AudioStream): void;
    get_audio_stream(): AudioStream;
    set_random_pitch(scale: number): void;
    get_random_pitch(): number;
    audio_stream: AudioStream;
    random_pitch: number;
}

declare class AudioEffect extends Resource {
    static new(): AudioEffect;
}

declare class AudioEffectInstance extends Reference {
    static new(): AudioEffectInstance;
}

declare class AudioEffectEQ extends AudioEffect {
    static new(): AudioEffectEQ;
    set_band_gain_db(band_idx: number, volume_db: number): void;
    get_band_gain_db(band_idx: number): number;
    get_band_count(): number;
}

declare class AudioEffectFilter extends AudioEffect {
    static new(): AudioEffectFilter;
    set_cutoff(freq: number): void;
    get_cutoff(): number;
    set_resonance(amount: number): void;
    get_resonance(): number;
    set_gain(amount: number): void;
    get_gain(): number;
    set_db(amount: number): void;
    get_db(): number;
    cutoff_hz: number;
    resonance: number;
    gain: number;
    db: number;
    static readonly FILTER_6DB: number;
    static readonly FILTER_12DB: number;
    static readonly FILTER_18DB: number;
    static readonly FILTER_24DB: number;
    static readonly FilterDB: { readonly FILTER_6DB: number; readonly FILTER_12DB: number; readonly FILTER_18DB: number; readonly FILTER_24DB: number };
}

declare class AudioBusLayout extends Resource {
    static new(): AudioBusLayout;
}

declare class AudioStreamGenerator extends AudioStream {
    static new(): AudioStreamGenerator;
    set_mix_rate(hz: number): void;
    get_mix_rate(): number;
    set_buffer_length(seconds: number): void;
    get_buffer_length(): number;
    mix_rate: number;
    buffer_length: number;
}

declare class AudioStreamGeneratorPlayback extends AudioStreamPlaybackResampled {
    static new(): AudioStreamGeneratorPlayback;
    push_frame(frame: Vector2): boolean;
    can_push_buffer(amount: number): boolean;
    push_buffer(frames: Vector2[]): boolean;
    get_frames_available(): number;
    get_skips(): number;
    clear_buffer(): void;
}

declare class AudioEffectAmplify extends AudioEffect {
    static new(): AudioEffectAmplify;
    set_volume_db(volume: number): void;
    get_volume_db(): number;
    volume_db: number;
}

declare class AudioEffectReverb extends AudioEffect {
    static new(): AudioEffectReverb;
    set_predelay_msec(msec: number): void;
    get_predelay_msec(): number;
    set_predelay_feedback(feedback: number): void;
    get_predelay_feedback(): number;
    set_room_size(size: number): void;
    get_room_size(): number;
    set_damping(amount: number): void;
    get_damping(): number;
    set_spread(amount: number): void;
    get_spread(): number;
    set_dry(amount: number): void;
    get_dry(): number;
    set_wet(amount: number): void;
    get_wet(): number;
    set_hpf(amount: number): void;
    get_hpf(): number;
    predelay_msec: number;
    predelay_feedback: number;
    room_size: number;
    damping: number;
    spread: number;
    hipass: number;
    dry: number;
    wet: number;
}

declare class AudioEffectLowPassFilter extends AudioEffectFilter {
    static new(): AudioEffectLowPassFilter;
}

declare class AudioEffectHighPassFilter extends AudioEffectFilter {
    static new(): AudioEffectHighPassFilter;
}

declare class AudioEffectBandPassFilter extends AudioEffectFilter {
    static new(): AudioEffectBandPassFilter;
}

declare class AudioEffectNotchFilter extends AudioEffectFilter {
    static new(): AudioEffectNotchFilter;
}

declare class AudioEffectBandLimitFilter extends AudioEffectFilter {
    static new(): AudioEffectBandLimitFilter;
}

declare class AudioEffectLowShelfFilter extends AudioEffectFilter {
    static new(): AudioEffectLowShelfFilter;
}

declare class AudioEffectHighShelfFilter extends AudioEffectFilter {
    static new(): AudioEffectHighShelfFilter;
}

declare class AudioEffectEQ6 extends AudioEffectEQ {
    static new(): AudioEffectEQ6;
}

declare class AudioEffectEQ10 extends AudioEffectEQ {
    static new(): AudioEffectEQ10;
}

declare class AudioEffectEQ21 extends AudioEffectEQ {
    static new(): AudioEffectEQ21;
}

declare class AudioEffectDistortion extends AudioEffect {
    static new(): AudioEffectDistortion;
    set_mode(mode: number): void;
    get_mode(): number;
    set_pre_gain(pre_gain: number): void;
    get_pre_gain(): number;
    set_keep_hf_hz(keep_hf_hz: number): void;
    get_keep_hf_hz(): number;
    set_drive(drive: number): void;
    get_drive(): number;
    set_post_gain(post_gain: number): void;
    get_post_gain(): number;
    mode: number;
    pre_gain: number;
    keep_hf_hz: number;
    drive: number;
    post_gain: number;
    static readonly MODE_CLIP: number;
    static readonly MODE_ATAN: number;
    static readonly MODE_LOFI: number;
    static readonly MODE_OVERDRIVE: number;
    static readonly MODE_WAVESHAPE: number;
    static readonly Mode: { readonly MODE_CLIP: number; readonly MODE_ATAN: number; readonly MODE_LOFI: number; readonly MODE_OVERDRIVE: number; readonly MODE_WAVESHAPE: number };
}

declare class AudioEffectStereoEnhance extends AudioEffect {
    static new(): AudioEffectStereoEnhance;
    set_pan_pullout(amount: number): void;
    get_pan_pullout(): number;
    set_time_pullout(amount: number): void;
    get_time_pullout(): number;
    set_surround(amount: number): void;
    get_surround(): number;
    pan_pullout: number;
    time_pullout_ms: number;
    surround: number;
}

declare class AudioEffectPanner extends AudioEffect {
    static new(): AudioEffectPanner;
    set_pan(cpanume: number): void;
    get_pan(): number;
    pan: number;
}

declare class AudioEffectChorus extends AudioEffect {
    static new(): AudioEffectChorus;
    set_voice_count(voices: number): void;
    get_voice_count(): number;
    set_voice_delay_ms(voice_idx: number, delay_ms: number): void;
    get_voice_delay_ms(voice_idx: number): number;
    set_voice_rate_hz(voice_idx: number, rate_hz: number): void;
    get_voice_rate_hz(voice_idx: number): number;
    set_voice_depth_ms(voice_idx: number, depth_ms: number): void;
    get_voice_depth_ms(voice_idx: number): number;
    set_voice_level_db(voice_idx: number, level_db: number): void;
    get_voice_level_db(voice_idx: number): number;
    set_voice_cutoff_hz(voice_idx: number, cutoff_hz: number): void;
    get_voice_cutoff_hz(voice_idx: number): number;
    set_voice_pan(voice_idx: number, pan: number): void;
    get_voice_pan(voice_idx: number): number;
    set_wet(amount: number): void;
    get_wet(): number;
    set_dry(amount: number): void;
    get_dry(): number;
    voice_count: number;
    dry: number;
    wet: number;
}

declare class AudioEffectDelay extends AudioEffect {
    static new(): AudioEffectDelay;
    set_dry(amount: number): void;
    get_dry(): number;
    set_tap1_active(amount: boolean): void;
    is_tap1_active(): boolean;
    set_tap1_delay_ms(amount: number): void;
    get_tap1_delay_ms(): number;
    set_tap1_level_db(amount: number): void;
    get_tap1_level_db(): number;
    set_tap1_pan(amount: number): void;
    get_tap1_pan(): number;
    set_tap2_active(amount: boolean): void;
    is_tap2_active(): boolean;
    set_tap2_delay_ms(amount: number): void;
    get_tap2_delay_ms(): number;
    set_tap2_level_db(amount: number): void;
    get_tap2_level_db(): number;
    set_tap2_pan(amount: number): void;
    get_tap2_pan(): number;
    set_feedback_active(amount: boolean): void;
    is_feedback_active(): boolean;
    set_feedback_delay_ms(amount: number): void;
    get_feedback_delay_ms(): number;
    set_feedback_level_db(amount: number): void;
    get_feedback_level_db(): number;
    set_feedback_lowpass(amount: number): void;
    get_feedback_lowpass(): number;
    dry: number;
}

declare class AudioEffectCompressor extends AudioEffect {
    static new(): AudioEffectCompressor;
    set_threshold(threshold: number): void;
    get_threshold(): number;
    set_ratio(ratio: number): void;
    get_ratio(): number;
    set_gain(gain: number): void;
    get_gain(): number;
    set_attack_us(attack_us: number): void;
    get_attack_us(): number;
    set_release_ms(release_ms: number): void;
    get_release_ms(): number;
    set_mix(mix: number): void;
    get_mix(): number;
    set_sidechain(sidechain: string): void;
    get_sidechain(): string;
    threshold: number;
    ratio: number;
    gain: number;
    attack_us: number;
    release_ms: number;
    mix: number;
    sidechain: string;
}

declare class AudioEffectLimiter extends AudioEffect {
    static new(): AudioEffectLimiter;
    set_ceiling_db(ceiling: number): void;
    get_ceiling_db(): number;
    set_threshold_db(threshold: number): void;
    get_threshold_db(): number;
    set_soft_clip_db(soft_clip: number): void;
    get_soft_clip_db(): number;
    set_soft_clip_ratio(soft_clip: number): void;
    get_soft_clip_ratio(): number;
    ceiling_db: number;
    threshold_db: number;
    soft_clip_db: number;
    soft_clip_ratio: number;
}

declare class AudioEffectPitchShift extends AudioEffect {
    static new(): AudioEffectPitchShift;
    set_pitch_scale(rate: number): void;
    get_pitch_scale(): number;
    set_oversampling(amount: number): void;
    get_oversampling(): number;
    set_fft_size(size: number): void;
    get_fft_size(): number;
    pitch_scale: number;
    oversampling: number;
    fft_size: number;
    static readonly FFT_SIZE_256: number;
    static readonly FFT_SIZE_512: number;
    static readonly FFT_SIZE_1024: number;
    static readonly FFT_SIZE_2048: number;
    static readonly FFT_SIZE_4096: number;
    static readonly FFT_SIZE_MAX: number;
    static readonly FFT_Size: { readonly FFT_SIZE_256: number; readonly FFT_SIZE_512: number; readonly FFT_SIZE_1024: number; readonly FFT_SIZE_2048: number; readonly FFT_SIZE_4096: number; readonly FFT_SIZE_MAX: number };
}

declare class AudioEffectPhaser extends AudioEffect {
    static new(): AudioEffectPhaser;
    set_range_min_hz(hz: number): void;
    get_range_min_hz(): number;
    set_range_max_hz(hz: number): void;
    get_range_max_hz(): number;
    set_rate_hz(hz: number): void;
    get_rate_hz(): number;
    set_feedback(fbk: number): void;
    get_feedback(): number;
    set_depth(depth: number): void;
    get_depth(): number;
    range_min_hz: number;
    range_max_hz: number;
    rate_hz: number;
    feedback: number;
    depth: number;
}

declare class AudioEffectRecord extends AudioEffect {
    static new(): AudioEffectRecord;
    set_recording_active(record: boolean): void;
    is_recording_active(): boolean;
    set_format(format: number): void;
    get_format(): number;
    get_recording(): AudioStreamSample;
    format: number;
}

declare class AudioEffectSpectrumAnalyzer extends AudioEffect {
    static new(): AudioEffectSpectrumAnalyzer;
    set_buffer_length(seconds: number): void;
    get_buffer_length(): number;
    set_tap_back_pos(seconds: number): void;
    get_tap_back_pos(): number;
    set_fft_size(size: number): void;
    get_fft_size(): number;
    buffer_length: number;
    tap_back_pos: number;
    fft_size: number;
    static readonly FFT_SIZE_256: number;
    static readonly FFT_SIZE_512: number;
    static readonly FFT_SIZE_1024: number;
    static readonly FFT_SIZE_2048: number;
    static readonly FFT_SIZE_4096: number;
    static readonly FFT_SIZE_MAX: number;
    static readonly FFT_Size: { readonly FFT_SIZE_256: number; readonly FFT_SIZE_512: number; readonly FFT_SIZE_1024: number; readonly FFT_SIZE_2048: number; readonly FFT_SIZE_4096: number; readonly FFT_SIZE_MAX: number };
}

declare class AudioEffectSpectrumAnalyzerInstance extends AudioEffectInstance {
    static new(): AudioEffectSpectrumAnalyzerInstance;
    get_magnitude_for_frequency_range(from_hz: number, to_hz: number, mode?: number): Vector2;
    static readonly MAGNITUDE_AVERAGE: number;
    static readonly MAGNITUDE_MAX: number;
    static readonly MagnitudeMode: { readonly MAGNITUDE_AVERAGE: number; readonly MAGNITUDE_MAX: number };
}

declare class AudioEffectCapture extends AudioEffect {
    static new(): AudioEffectCapture;
    can_get_buffer(frames: number): boolean;
    get_buffer(frames: number): Vector2[];
    clear_buffer(): void;
    set_buffer_length(buffer_length_seconds: number): void;
    get_buffer_length(): number;
    get_frames_available(): number;
    get_discarded_frames(): number;
    get_buffer_length_frames(): number;
    get_pushed_frames(): number;
    buffer_length: number;
}

declare class CameraFeed extends Reference {
    static new(): CameraFeed;
    get_id(): number;
    get_name(): string;
    _set_name(name: string): void;
    is_active(): boolean;
    set_active(active: boolean): void;
    get_position(): number;
    _set_position(position: number): void;
    get_transform(): Transform2D;
    set_transform(transform: Transform2D): void;
    _set_RGB_img(rgb_img: Image): void;
    _set_YCbCr_img(ycbcr_img: Image): void;
    _set_YCbCr_imgs(y_img: Image, cbcr_img: Image): void;
    _allocate_texture(width: number, height: number, format: number, texture_type: number, data_type: number): void;
    feed_is_active: boolean;
    feed_transform: Transform2D;
    static readonly FEED_NOIMAGE: number;
    static readonly FEED_RGB: number;
    static readonly FEED_YCBCR: number;
    static readonly FEED_YCBCR_SEP: number;
    static readonly FEED_UNSPECIFIED: number;
    static readonly FEED_FRONT: number;
    static readonly FEED_BACK: number;
    static readonly FeedDataType: { readonly FEED_NOIMAGE: number; readonly FEED_RGB: number; readonly FEED_YCBCR: number; readonly FEED_YCBCR_SEP: number };
    static readonly FeedPosition: { readonly FEED_UNSPECIFIED: number; readonly FEED_FRONT: number; readonly FEED_BACK: number };
}

declare class Physics2DDirectBodyState extends GodotObject {
    static new(): Physics2DDirectBodyState;
    get_total_gravity(): Vector2;
    get_total_linear_damp(): number;
    get_total_angular_damp(): number;
    get_inverse_mass(): number;
    get_inverse_inertia(): number;
    set_linear_velocity(velocity: Vector2): void;
    get_linear_velocity(): Vector2;
    set_angular_velocity(velocity: number): void;
    get_angular_velocity(): number;
    set_transform(transform: Transform2D): void;
    get_transform(): Transform2D;
    get_velocity_at_local_position(local_position: Vector2): Vector2;
    add_central_force(force: Vector2): void;
    add_force(offset: Vector2, force: Vector2): void;
    add_torque(torque: number): void;
    apply_central_impulse(impulse: Vector2): void;
    apply_torque_impulse(impulse: number): void;
    apply_impulse(offset: Vector2, impulse: Vector2): void;
    set_sleep_state(enabled: boolean): void;
    is_sleeping(): boolean;
    get_contact_count(): number;
    get_contact_local_position(contact_idx: number): Vector2;
    get_contact_local_normal(contact_idx: number): Vector2;
    get_contact_local_shape(contact_idx: number): number;
    get_contact_collider(contact_idx: number): RID;
    get_contact_collider_position(contact_idx: number): Vector2;
    get_contact_collider_id(contact_idx: number): number;
    get_contact_collider_object(contact_idx: number): GodotObject;
    get_contact_collider_shape(contact_idx: number): number;
    get_contact_collider_shape_metadata(contact_idx: number): any;
    get_contact_collider_velocity_at_position(contact_idx: number): Vector2;
    get_step(): number;
    integrate_forces(): void;
    get_space_state(): Physics2DDirectSpaceState;
    step: number;
    inverse_mass: number;
    inverse_inertia: number;
    total_angular_damp: number;
    total_linear_damp: number;
    total_gravity: Vector2;
    angular_velocity: number;
    linear_velocity: Vector2;
    sleeping: boolean;
    transform: Transform2D;
}

declare class Physics2DDirectSpaceState extends GodotObject {
    static new(): Physics2DDirectSpaceState;
    intersect_point(point: Vector2, max_results?: number, exclude?: any[], collision_layer?: number, collide_with_bodies?: boolean, collide_with_areas?: boolean): any[];
    intersect_point_on_canvas(point: Vector2, canvas_instance_id: number, max_results?: number, exclude?: any[], collision_layer?: number, collide_with_bodies?: boolean, collide_with_areas?: boolean): any[];
    intersect_ray(from: Vector2, to: Vector2, exclude?: any[], collision_layer?: number, collide_with_bodies?: boolean, collide_with_areas?: boolean): Record<string, any>;
    intersect_shape(shape: Physics2DShapeQueryParameters, max_results?: number): any[];
    cast_motion(shape: Physics2DShapeQueryParameters): any[];
    collide_shape(shape: Physics2DShapeQueryParameters, max_results?: number): any[];
    get_rest_info(shape: Physics2DShapeQueryParameters): Record<string, any>;
}

declare class Physics2DTestMotionResult extends Reference {
    static new(): Physics2DTestMotionResult;
    get_motion(): Vector2;
    get_motion_remainder(): Vector2;
    get_collision_point(): Vector2;
    get_collision_normal(): Vector2;
    get_collider_velocity(): Vector2;
    get_collider_id(): number;
    get_collider_rid(): RID;
    get_collider(): GodotObject;
    get_collider_shape(): number;
    get_collision_depth(): number;
    get_collision_safe_fraction(): number;
    get_collision_unsafe_fraction(): number;
    motion: Vector2;
    motion_remainder: Vector2;
    collision_point: Vector2;
    collision_normal: Vector2;
    collider_velocity: Vector2;
    collider_id: number;
    collider_rid: RID;
    collider: GodotObject;
    collider_shape: number;
    collision_depth: number;
    collision_safe_fraction: number;
    collision_unsafe_fraction: number;
}

declare class Physics2DShapeQueryParameters extends Reference {
    static new(): Physics2DShapeQueryParameters;
    set_shape(shape: Resource): void;
    set_shape_rid(shape: RID): void;
    get_shape_rid(): RID;
    set_transform(transform: Transform2D): void;
    get_transform(): Transform2D;
    set_motion(motion: Vector2): void;
    get_motion(): Vector2;
    set_margin(margin: number): void;
    get_margin(): number;
    set_collision_layer(collision_layer: number): void;
    get_collision_layer(): number;
    set_exclude(exclude: any[]): void;
    get_exclude(): any[];
    set_collide_with_bodies(enable: boolean): void;
    is_collide_with_bodies_enabled(): boolean;
    set_collide_with_areas(enable: boolean): void;
    is_collide_with_areas_enabled(): boolean;
    collision_layer: number;
    exclude: any[];
    margin: number;
    motion: Vector2;
    shape_rid: RID;
    transform: Transform2D;
    collide_with_bodies: boolean;
    collide_with_areas: boolean;
}

declare class PhysicsShapeQueryParameters extends Reference {
    static new(): PhysicsShapeQueryParameters;
    set_shape(shape: Resource): void;
    set_shape_rid(shape: RID): void;
    get_shape_rid(): RID;
    set_transform(transform: Transform): void;
    get_transform(): Transform;
    set_margin(margin: number): void;
    get_margin(): number;
    set_collision_mask(collision_mask: number): void;
    get_collision_mask(): number;
    set_exclude(exclude: any[]): void;
    get_exclude(): any[];
    set_collide_with_bodies(enable: boolean): void;
    is_collide_with_bodies_enabled(): boolean;
    set_collide_with_areas(enable: boolean): void;
    is_collide_with_areas_enabled(): boolean;
    collision_mask: number;
    exclude: any[];
    margin: number;
    shape_rid: RID;
    transform: Transform;
    collide_with_bodies: boolean;
    collide_with_areas: boolean;
}

declare class PhysicsDirectBodyState extends GodotObject {
    static new(): PhysicsDirectBodyState;
    get_total_gravity(): Vector3;
    get_total_linear_damp(): number;
    get_total_angular_damp(): number;
    get_center_of_mass(): Vector3;
    get_principal_inertia_axes(): Basis;
    get_inverse_mass(): number;
    get_inverse_inertia(): Vector3;
    set_linear_velocity(velocity: Vector3): void;
    get_linear_velocity(): Vector3;
    set_angular_velocity(velocity: Vector3): void;
    get_angular_velocity(): Vector3;
    set_transform(transform: Transform): void;
    get_transform(): Transform;
    get_velocity_at_local_position(local_position: Vector3): Vector3;
    add_central_force(force: Vector3): void;
    add_force(force: Vector3, position: Vector3): void;
    add_torque(torque: Vector3): void;
    apply_central_impulse(j: Vector3): void;
    apply_impulse(position: Vector3, j: Vector3): void;
    apply_torque_impulse(j: Vector3): void;
    set_sleep_state(enabled: boolean): void;
    is_sleeping(): boolean;
    get_contact_count(): number;
    get_contact_local_position(contact_idx: number): Vector3;
    get_contact_local_normal(contact_idx: number): Vector3;
    get_contact_impulse(contact_idx: number): number;
    get_contact_local_shape(contact_idx: number): number;
    get_contact_collider(contact_idx: number): RID;
    get_contact_collider_position(contact_idx: number): Vector3;
    get_contact_collider_id(contact_idx: number): number;
    get_contact_collider_object(contact_idx: number): GodotObject;
    get_contact_collider_shape(contact_idx: number): number;
    get_contact_collider_velocity_at_position(contact_idx: number): Vector3;
    get_step(): number;
    integrate_forces(): void;
    get_space_state(): PhysicsDirectSpaceState;
    step: number;
    inverse_mass: number;
    total_angular_damp: number;
    total_linear_damp: number;
    inverse_inertia: Vector3;
    total_gravity: Vector3;
    center_of_mass: Vector3;
    principal_inertia_axes: Basis;
    angular_velocity: Vector3;
    linear_velocity: Vector3;
    sleeping: boolean;
    transform: Transform2D;
}

declare class PhysicsDirectSpaceState extends GodotObject {
    static new(): PhysicsDirectSpaceState;
    intersect_point(point: Vector3, max_results?: number, exclude?: any[], collision_layer?: number, collide_with_bodies?: boolean, collide_with_areas?: boolean): any[];
    intersect_ray(from: Vector3, to: Vector3, exclude?: any[], collision_mask?: number, collide_with_bodies?: boolean, collide_with_areas?: boolean): Record<string, any>;
    intersect_shape(shape: PhysicsShapeQueryParameters, max_results?: number): any[];
    cast_motion(shape: PhysicsShapeQueryParameters, motion: Vector3): any[];
    collide_shape(shape: PhysicsShapeQueryParameters, max_results?: number): any[];
    get_rest_info(shape: PhysicsShapeQueryParameters): Record<string, any>;
}

declare class PhysicsTestMotionResult extends Reference {
    static new(): PhysicsTestMotionResult;
    get_motion(): Vector3;
    get_motion_remainder(): Vector3;
    get_collision_point(): Vector3;
    get_collision_normal(): Vector3;
    get_collider_velocity(): Vector3;
    get_collider_id(): number;
    get_collider_rid(): RID;
    get_collider(): GodotObject;
    get_collider_shape(): number;
    get_collision_depth(): number;
    get_collision_safe_fraction(): number;
    get_collision_unsafe_fraction(): number;
    motion: Vector3;
    motion_remainder: Vector3;
    collision_point: Vector3;
    collision_normal: Vector3;
    collider_velocity: Vector3;
    collider_id: number;
    collider_rid: RID;
    collider: GodotObject;
    collider_shape: number;
    collision_depth: number;
    collision_safe_fraction: number;
    collision_unsafe_fraction: number;
}

declare class CanvasItem extends Node {
    static new(): CanvasItem;
    _toplevel_visibility_changed(visible: boolean): void;
    _toplevel_raise_self(): void;
    _update_callback(): void;
    get_canvas_item(): RID;
    set_visible(visible: boolean): void;
    is_visible(): boolean;
    is_visible_in_tree(): boolean;
    show(): void;
    hide(): void;
    update(): void;
    set_as_toplevel(enable: boolean): void;
    is_set_as_toplevel(): boolean;
    set_light_mask(light_mask: number): void;
    get_light_mask(): number;
    set_modulate(modulate: Color): void;
    get_modulate(): Color;
    set_self_modulate(self_modulate: Color): void;
    get_self_modulate(): Color;
    set_draw_behind_parent(enable: boolean): void;
    is_draw_behind_parent_enabled(): boolean;
    _set_on_top(on_top: boolean): void;
    _is_on_top(): boolean;
    draw_line(from: Vector2, to: Vector2, color: Color, width?: number, antialiased?: boolean): void;
    draw_polyline(points: Vector2[], color: Color, width?: number, antialiased?: boolean): void;
    draw_polyline_colors(points: Vector2[], colors: Color[], width?: number, antialiased?: boolean): void;
    draw_arc(center: Vector2, radius: number, start_angle: number, end_angle: number, point_count: number, color: Color, width?: number, antialiased?: boolean): void;
    draw_multiline(points: Vector2[], color: Color, width?: number, antialiased?: boolean): void;
    draw_multiline_colors(points: Vector2[], colors: Color[], width?: number, antialiased?: boolean): void;
    draw_rect(rect: Rect2, color: Color, filled?: boolean, width?: number, antialiased?: boolean): void;
    draw_circle(position: Vector2, radius: number, color: Color): void;
    draw_texture(texture: Texture, position: Vector2, modulate?: Color, normal_map?: Texture): void;
    draw_texture_rect(texture: Texture, rect: Rect2, tile: boolean, modulate?: Color, transpose?: boolean, normal_map?: Texture): void;
    draw_texture_rect_region(texture: Texture, rect: Rect2, src_rect: Rect2, modulate?: Color, transpose?: boolean, normal_map?: Texture, clip_uv?: boolean): void;
    draw_style_box(style_box: StyleBox, rect: Rect2): void;
    draw_primitive(points: Vector2[], colors: Color[], uvs: Vector2[], texture?: Texture, width?: number, normal_map?: Texture): void;
    draw_polygon(points: Vector2[], colors: Color[], uvs?: Vector2[], texture?: Texture, normal_map?: Texture, antialiased?: boolean): void;
    draw_colored_polygon(points: Vector2[], color: Color, uvs?: Vector2[], texture?: Texture, normal_map?: Texture, antialiased?: boolean): void;
    draw_string(font: Font, position: Vector2, text: string, modulate?: Color, clip_w?: number): void;
    draw_char(font: Font, position: Vector2, char: string, next: string, modulate?: Color): number;
    draw_mesh(mesh: Mesh, texture: Texture, normal_map?: Texture, transform?: Transform2D, modulate?: Color): void;
    draw_multimesh(multimesh: MultiMesh, texture: Texture, normal_map?: Texture): void;
    draw_set_transform(position: Vector2, rotation: number, scale: Vector2): void;
    draw_set_transform_matrix(xform: Transform2D): void;
    get_transform(): Transform2D;
    get_global_transform(): Transform2D;
    get_global_transform_with_canvas(): Transform2D;
    get_viewport_transform(): Transform2D;
    get_viewport_rect(): Rect2;
    get_canvas_transform(): Transform2D;
    get_local_mouse_position(): Vector2;
    get_global_mouse_position(): Vector2;
    get_canvas(): RID;
    get_world_2d(): World2D;
    set_material(material: Material): void;
    get_material(): Material;
    set_use_parent_material(enable: boolean): void;
    get_use_parent_material(): boolean;
    set_notify_local_transform(enable: boolean): void;
    is_local_transform_notification_enabled(): boolean;
    set_notify_transform(enable: boolean): void;
    is_transform_notification_enabled(): boolean;
    force_update_transform(): void;
    make_canvas_position_local(screen_point: Vector2): Vector2;
    make_input_local(event: InputEvent): InputEvent;
    visible: boolean;
    modulate: Color;
    self_modulate: Color;
    show_behind_parent: boolean;
    show_on_top: boolean;
    light_mask: number;
    material: GodotObject;
    use_parent_material: boolean;
    static readonly BLEND_MODE_MIX: number;
    static readonly BLEND_MODE_ADD: number;
    static readonly BLEND_MODE_SUB: number;
    static readonly BLEND_MODE_MUL: number;
    static readonly BLEND_MODE_PREMULT_ALPHA: number;
    static readonly BLEND_MODE_DISABLED: number;
    static readonly NOTIFICATION_TRANSFORM_CHANGED: number;
    static readonly NOTIFICATION_LOCAL_TRANSFORM_CHANGED: number;
    static readonly NOTIFICATION_DRAW: number;
    static readonly NOTIFICATION_VISIBILITY_CHANGED: number;
    static readonly NOTIFICATION_ENTER_CANVAS: number;
    static readonly NOTIFICATION_EXIT_CANVAS: number;
    static readonly BlendMode: { readonly BLEND_MODE_MIX: number; readonly BLEND_MODE_ADD: number; readonly BLEND_MODE_SUB: number; readonly BLEND_MODE_MUL: number; readonly BLEND_MODE_PREMULT_ALPHA: number; readonly BLEND_MODE_DISABLED: number };
}

declare class Control extends CanvasItem {
    static new(): Control;
    _size_changed(): void;
    _update_minimum_size(): void;
    accept_event(): void;
    get_minimum_size(): Vector2;
    get_combined_minimum_size(): Vector2;
    set_anchors_preset(preset: number, keep_margins?: boolean): void;
    set_margins_preset(preset: number, resize_mode?: number, margin?: number): void;
    set_anchors_and_margins_preset(preset: number, resize_mode?: number, margin?: number): void;
    _set_anchor(margin: number, anchor: number): void;
    set_anchor(margin: number, anchor: number, keep_margin?: boolean, push_opposite_anchor?: boolean): void;
    get_anchor(margin: number): number;
    set_margin(margin: number, offset: number): void;
    set_anchor_and_margin(margin: number, anchor: number, offset: number, push_opposite_anchor?: boolean): void;
    set_begin(position: Vector2): void;
    set_end(position: Vector2): void;
    set_position(position: Vector2, keep_margins?: boolean): void;
    _set_position(margin: Vector2): void;
    set_size(size: Vector2, keep_margins?: boolean): void;
    _set_size(size: Vector2): void;
    set_custom_minimum_size(size: Vector2): void;
    set_global_position(position: Vector2, keep_margins?: boolean): void;
    _set_global_position(position: Vector2): void;
    set_rotation(radians: number): void;
    set_rotation_degrees(degrees: number): void;
    set_scale(scale: Vector2): void;
    set_pivot_offset(pivot_offset: Vector2): void;
    get_margin(margin: number): number;
    get_begin(): Vector2;
    get_end(): Vector2;
    get_position(): Vector2;
    get_size(): Vector2;
    get_rotation(): number;
    get_rotation_degrees(): number;
    get_scale(): Vector2;
    get_pivot_offset(): Vector2;
    get_custom_minimum_size(): Vector2;
    get_parent_area_size(): Vector2;
    get_global_position(): Vector2;
    get_rect(): Rect2;
    get_global_rect(): Rect2;
    show_modal(exclusive?: boolean): void;
    set_focus_mode(mode: number): void;
    get_focus_mode(): number;
    has_focus(): boolean;
    grab_focus(): void;
    release_focus(): void;
    find_prev_valid_focus(): Control;
    find_next_valid_focus(): Control;
    get_focus_owner(): Control;
    set_h_size_flags(flags: number): void;
    get_h_size_flags(): number;
    set_stretch_ratio(ratio: number): void;
    get_stretch_ratio(): number;
    set_v_size_flags(flags: number): void;
    get_v_size_flags(): number;
    set_theme(theme: Theme): void;
    get_theme(): Theme;
    set_theme_type_variation(theme_type: string): void;
    get_theme_type_variation(): string;
    add_icon_override(name: string, texture: Texture): void;
    add_shader_override(name: string, shader: Shader): void;
    add_stylebox_override(name: string, stylebox: StyleBox): void;
    add_font_override(name: string, font: Font): void;
    add_color_override(name: string, color: Color): void;
    add_constant_override(name: string, constant: number): void;
    remove_icon_override(name: string): void;
    remove_shader_override(name: string): void;
    remove_stylebox_override(name: string): void;
    remove_font_override(name: string): void;
    remove_color_override(name: string): void;
    remove_constant_override(name: string): void;
    get_icon(name: string, theme_type?: string): Texture;
    get_stylebox(name: string, theme_type?: string): StyleBox;
    get_font(name: string, theme_type?: string): Font;
    get_color(name: string, theme_type?: string): Color;
    get_constant(name: string, theme_type?: string): number;
    has_icon_override(name: string): boolean;
    has_shader_override(name: string): boolean;
    has_stylebox_override(name: string): boolean;
    has_font_override(name: string): boolean;
    has_color_override(name: string): boolean;
    has_constant_override(name: string): boolean;
    has_icon(name: string, theme_type?: string): boolean;
    has_stylebox(name: string, theme_type?: string): boolean;
    has_font(name: string, theme_type?: string): boolean;
    has_color(name: string, theme_type?: string): boolean;
    has_constant(name: string, theme_type?: string): boolean;
    get_theme_default_font(): Font;
    get_parent_control(): Control;
    set_h_grow_direction(direction: number): void;
    get_h_grow_direction(): number;
    set_v_grow_direction(direction: number): void;
    get_v_grow_direction(): number;
    set_tooltip(tooltip: string): void;
    get_tooltip(at_position?: Vector2): string;
    _get_tooltip(): string;
    set_default_cursor_shape(shape: number): void;
    get_default_cursor_shape(): number;
    get_cursor_shape(position?: Vector2): number;
    set_focus_neighbour(margin: number, neighbour: NodePath | string): void;
    get_focus_neighbour(margin: number): NodePath;
    set_focus_next(next: NodePath | string): void;
    get_focus_next(): NodePath;
    set_focus_previous(previous: NodePath | string): void;
    get_focus_previous(): NodePath;
    force_drag(data: any, preview: Control): void;
    set_mouse_filter(filter: number): void;
    get_mouse_filter(): number;
    set_pass_on_modal_close_click(enabled: boolean): void;
    get_pass_on_modal_close_click(): boolean;
    set_clip_contents(enable: boolean): void;
    is_clipping_contents(): boolean;
    grab_click_focus(): void;
    set_drag_forwarding(target: Control): void;
    set_drag_preview(control: Control): void;
    is_drag_successful(): boolean;
    warp_mouse(to_position: Vector2): void;
    minimum_size_changed(): void;
    _theme_changed(): void;
    _override_changed(): void;
    anchor_left: number;
    anchor_top: number;
    anchor_right: number;
    anchor_bottom: number;
    margin_left: number;
    margin_top: number;
    margin_right: number;
    margin_bottom: number;
    grow_horizontal: number;
    grow_vertical: number;
    rect_position: Vector2;
    rect_global_position: Vector2;
    rect_size: Vector2;
    rect_min_size: Vector2;
    rect_rotation: number;
    rect_scale: Vector2;
    rect_pivot_offset: Vector2;
    rect_clip_content: boolean;
    hint_tooltip: string;
    focus_neighbour_left: NodePath | string;
    focus_neighbour_top: NodePath | string;
    focus_neighbour_right: NodePath | string;
    focus_neighbour_bottom: NodePath | string;
    focus_next: NodePath | string;
    focus_previous: NodePath | string;
    focus_mode: number;
    mouse_filter: number;
    mouse_default_cursor_shape: number;
    input_pass_on_modal_close_click: boolean;
    size_flags_horizontal: number;
    size_flags_vertical: number;
    size_flags_stretch_ratio: number;
    theme: Theme;
    theme_type_variation: string;
    static readonly FOCUS_NONE: number;
    static readonly FOCUS_CLICK: number;
    static readonly FOCUS_ALL: number;
    static readonly NOTIFICATION_RESIZED: number;
    static readonly NOTIFICATION_MOUSE_ENTER: number;
    static readonly NOTIFICATION_MOUSE_EXIT: number;
    static readonly NOTIFICATION_FOCUS_ENTER: number;
    static readonly NOTIFICATION_FOCUS_EXIT: number;
    static readonly NOTIFICATION_THEME_CHANGED: number;
    static readonly NOTIFICATION_MODAL_CLOSE: number;
    static readonly NOTIFICATION_SCROLL_BEGIN: number;
    static readonly NOTIFICATION_SCROLL_END: number;
    static readonly CURSOR_ARROW: number;
    static readonly CURSOR_IBEAM: number;
    static readonly CURSOR_POINTING_HAND: number;
    static readonly CURSOR_CROSS: number;
    static readonly CURSOR_WAIT: number;
    static readonly CURSOR_BUSY: number;
    static readonly CURSOR_DRAG: number;
    static readonly CURSOR_CAN_DROP: number;
    static readonly CURSOR_FORBIDDEN: number;
    static readonly CURSOR_VSIZE: number;
    static readonly CURSOR_HSIZE: number;
    static readonly CURSOR_BDIAGSIZE: number;
    static readonly CURSOR_FDIAGSIZE: number;
    static readonly CURSOR_MOVE: number;
    static readonly CURSOR_VSPLIT: number;
    static readonly CURSOR_HSPLIT: number;
    static readonly CURSOR_HELP: number;
    static readonly PRESET_TOP_LEFT: number;
    static readonly PRESET_TOP_RIGHT: number;
    static readonly PRESET_BOTTOM_LEFT: number;
    static readonly PRESET_BOTTOM_RIGHT: number;
    static readonly PRESET_CENTER_LEFT: number;
    static readonly PRESET_CENTER_TOP: number;
    static readonly PRESET_CENTER_RIGHT: number;
    static readonly PRESET_CENTER_BOTTOM: number;
    static readonly PRESET_CENTER: number;
    static readonly PRESET_LEFT_WIDE: number;
    static readonly PRESET_TOP_WIDE: number;
    static readonly PRESET_RIGHT_WIDE: number;
    static readonly PRESET_BOTTOM_WIDE: number;
    static readonly PRESET_VCENTER_WIDE: number;
    static readonly PRESET_HCENTER_WIDE: number;
    static readonly PRESET_WIDE: number;
    static readonly PRESET_MODE_MINSIZE: number;
    static readonly PRESET_MODE_KEEP_WIDTH: number;
    static readonly PRESET_MODE_KEEP_HEIGHT: number;
    static readonly PRESET_MODE_KEEP_SIZE: number;
    static readonly SIZE_FILL: number;
    static readonly SIZE_EXPAND: number;
    static readonly SIZE_EXPAND_FILL: number;
    static readonly SIZE_SHRINK_CENTER: number;
    static readonly SIZE_SHRINK_END: number;
    static readonly MOUSE_FILTER_STOP: number;
    static readonly MOUSE_FILTER_PASS: number;
    static readonly MOUSE_FILTER_IGNORE: number;
    static readonly GROW_DIRECTION_BEGIN: number;
    static readonly GROW_DIRECTION_END: number;
    static readonly GROW_DIRECTION_BOTH: number;
    static readonly ANCHOR_BEGIN: number;
    static readonly ANCHOR_END: number;
    static readonly Anchor: { readonly ANCHOR_BEGIN: number; readonly ANCHOR_END: number };
    static readonly FocusMode: { readonly FOCUS_NONE: number; readonly FOCUS_CLICK: number; readonly FOCUS_ALL: number };
    static readonly LayoutPresetMode: { readonly PRESET_MODE_MINSIZE: number; readonly PRESET_MODE_KEEP_WIDTH: number; readonly PRESET_MODE_KEEP_HEIGHT: number; readonly PRESET_MODE_KEEP_SIZE: number };
    static readonly MouseFilter: { readonly MOUSE_FILTER_STOP: number; readonly MOUSE_FILTER_PASS: number; readonly MOUSE_FILTER_IGNORE: number };
    static readonly CursorShape: { readonly CURSOR_ARROW: number; readonly CURSOR_IBEAM: number; readonly CURSOR_POINTING_HAND: number; readonly CURSOR_CROSS: number; readonly CURSOR_WAIT: number; readonly CURSOR_BUSY: number; readonly CURSOR_DRAG: number; readonly CURSOR_CAN_DROP: number; readonly CURSOR_FORBIDDEN: number; readonly CURSOR_VSIZE: number; readonly CURSOR_HSIZE: number; readonly CURSOR_BDIAGSIZE: number; readonly CURSOR_FDIAGSIZE: number; readonly CURSOR_MOVE: number; readonly CURSOR_VSPLIT: number; readonly CURSOR_HSPLIT: number; readonly CURSOR_HELP: number };
    static readonly GrowDirection: { readonly GROW_DIRECTION_BEGIN: number; readonly GROW_DIRECTION_END: number; readonly GROW_DIRECTION_BOTH: number };
    static readonly SizeFlags: { readonly SIZE_FILL: number; readonly SIZE_EXPAND: number; readonly SIZE_EXPAND_FILL: number; readonly SIZE_SHRINK_CENTER: number; readonly SIZE_SHRINK_END: number };
    static readonly LayoutPreset: { readonly PRESET_TOP_LEFT: number; readonly PRESET_TOP_RIGHT: number; readonly PRESET_BOTTOM_LEFT: number; readonly PRESET_BOTTOM_RIGHT: number; readonly PRESET_CENTER_LEFT: number; readonly PRESET_CENTER_TOP: number; readonly PRESET_CENTER_RIGHT: number; readonly PRESET_CENTER_BOTTOM: number; readonly PRESET_CENTER: number; readonly PRESET_LEFT_WIDE: number; readonly PRESET_TOP_WIDE: number; readonly PRESET_RIGHT_WIDE: number; readonly PRESET_BOTTOM_WIDE: number; readonly PRESET_VCENTER_WIDE: number; readonly PRESET_HCENTER_WIDE: number; readonly PRESET_WIDE: number };
}

declare class Viewport extends Node {
    static new(): Viewport;
    set_use_arvr(use: boolean): void;
    use_arvr(): boolean;
    set_size(size: Vector2): void;
    get_size(): Vector2;
    set_world_2d(world_2d: World2D): void;
    get_world_2d(): World2D;
    find_world_2d(): World2D;
    set_world(world: World): void;
    get_world(): World;
    find_world(): World;
    set_canvas_transform(xform: Transform2D): void;
    get_canvas_transform(): Transform2D;
    set_global_canvas_transform(xform: Transform2D): void;
    get_global_canvas_transform(): Transform2D;
    get_final_transform(): Transform2D;
    get_visible_rect(): Rect2;
    set_transparent_background(enable: boolean): void;
    has_transparent_background(): boolean;
    _vp_input(arg0: InputEvent): void;
    _vp_input_text(text: string): void;
    _vp_unhandled_input(arg0: InputEvent): void;
    set_size_override(enable: boolean, size?: Vector2, margin?: Vector2): void;
    get_size_override(): Vector2;
    is_size_override_enabled(): boolean;
    set_size_override_stretch(enabled: boolean): void;
    is_size_override_stretch_enabled(): boolean;
    set_vflip(enable: boolean): void;
    get_vflip(): boolean;
    set_clear_mode(mode: number): void;
    get_clear_mode(): number;
    set_update_mode(mode: number): void;
    get_update_mode(): number;
    set_msaa(msaa: number): void;
    get_msaa(): number;
    set_use_fxaa(enable: boolean): void;
    get_use_fxaa(): boolean;
    set_use_debanding(enable: boolean): void;
    get_use_debanding(): boolean;
    set_sharpen_intensity(intensity: number): void;
    get_sharpen_intensity(): number;
    set_hdr(enable: boolean): void;
    get_hdr(): boolean;
    set_use_32_bpc_depth(enable: boolean): void;
    get_use_32_bpc_depth(): boolean;
    set_usage(usage: number): void;
    get_usage(): number;
    set_debug_draw(debug_draw: number): void;
    get_debug_draw(): number;
    get_render_info(info: number): number;
    get_texture(): ViewportTexture;
    set_physics_object_picking(enable: boolean): void;
    get_physics_object_picking(): boolean;
    get_viewport_rid(): RID;
    input(local_event: InputEvent): void;
    unhandled_input(local_event: InputEvent): void;
    update_worlds(): void;
    set_use_own_world(enable: boolean): void;
    is_using_own_world(): boolean;
    get_camera(): Camera;
    set_as_audio_listener(enable: boolean): void;
    is_audio_listener(): boolean;
    set_as_audio_listener_2d(enable: boolean): void;
    is_audio_listener_2d(): boolean;
    set_attach_to_screen_rect(rect: Rect2): void;
    set_use_render_direct_to_screen(enable: boolean): void;
    is_using_render_direct_to_screen(): boolean;
    get_mouse_position(): Vector2;
    warp_mouse(to_position: Vector2): void;
    gui_has_modal_stack(): boolean;
    gui_get_drag_data(): any;
    gui_is_dragging(): boolean;
    gui_is_drag_successful(): boolean;
    gui_release_focus(): void;
    gui_get_focus_owner(): Control;
    gui_get_hovered_control(): Control;
    get_modal_stack_top(): Control;
    set_disable_input(disable: boolean): void;
    is_input_disabled(): boolean;
    set_disable_3d(disable: boolean): void;
    is_3d_disabled(): boolean;
    set_keep_3d_linear(keep_3d_linear: boolean): void;
    get_keep_3d_linear(): boolean;
    _gui_show_tooltip(): void;
    _post_gui_grab_click_focus(): void;
    set_shadow_atlas_size(size: number): void;
    get_shadow_atlas_size(): number;
    set_snap_controls_to_pixels(enabled: boolean): void;
    is_snap_controls_to_pixels_enabled(): boolean;
    set_shadow_atlas_quadrant_subdiv(quadrant: number, subdiv: number): void;
    get_shadow_atlas_quadrant_subdiv(quadrant: number): number;
    set_input_as_handled(): void;
    is_input_handled(): boolean;
    set_handle_input_locally(enable: boolean): void;
    is_handling_input_locally(): boolean;
    _subwindow_visibility_changed(): void;
    _own_world_changed(): void;
    _process_picking(ignore_paused: boolean): void;
    arvr: boolean;
    size: Vector2;
    size_override_stretch: boolean;
    own_world: boolean;
    world: World;
    world_2d: World2D;
    transparent_bg: boolean;
    handle_input_locally: boolean;
    msaa: number;
    fxaa: boolean;
    debanding: boolean;
    sharpen_intensity: number;
    hdr: boolean;
    use_32_bpc_depth: boolean;
    disable_3d: boolean;
    keep_3d_linear: boolean;
    usage: number;
    render_direct_to_screen: boolean;
    debug_draw: number;
    render_target_v_flip: boolean;
    render_target_clear_mode: number;
    render_target_update_mode: number;
    audio_listener_enable_2d: boolean;
    audio_listener_enable_3d: boolean;
    physics_object_picking: boolean;
    gui_disable_input: boolean;
    gui_snap_controls_to_pixels: boolean;
    shadow_atlas_size: number;
    shadow_atlas_quad_0: number;
    shadow_atlas_quad_1: number;
    shadow_atlas_quad_2: number;
    shadow_atlas_quad_3: number;
    canvas_transform: Transform2D;
    global_canvas_transform: Transform2D;
    static readonly UPDATE_DISABLED: number;
    static readonly UPDATE_ONCE: number;
    static readonly UPDATE_WHEN_VISIBLE: number;
    static readonly UPDATE_ALWAYS: number;
    static readonly SHADOW_ATLAS_QUADRANT_SUBDIV_DISABLED: number;
    static readonly SHADOW_ATLAS_QUADRANT_SUBDIV_1: number;
    static readonly SHADOW_ATLAS_QUADRANT_SUBDIV_4: number;
    static readonly SHADOW_ATLAS_QUADRANT_SUBDIV_16: number;
    static readonly SHADOW_ATLAS_QUADRANT_SUBDIV_64: number;
    static readonly SHADOW_ATLAS_QUADRANT_SUBDIV_256: number;
    static readonly SHADOW_ATLAS_QUADRANT_SUBDIV_1024: number;
    static readonly SHADOW_ATLAS_QUADRANT_SUBDIV_MAX: number;
    static readonly RENDER_INFO_OBJECTS_IN_FRAME: number;
    static readonly RENDER_INFO_VERTICES_IN_FRAME: number;
    static readonly RENDER_INFO_MATERIAL_CHANGES_IN_FRAME: number;
    static readonly RENDER_INFO_SHADER_CHANGES_IN_FRAME: number;
    static readonly RENDER_INFO_SURFACE_CHANGES_IN_FRAME: number;
    static readonly RENDER_INFO_DRAW_CALLS_IN_FRAME: number;
    static readonly RENDER_INFO_2D_ITEMS_IN_FRAME: number;
    static readonly RENDER_INFO_2D_DRAW_CALLS_IN_FRAME: number;
    static readonly RENDER_INFO_MAX: number;
    static readonly DEBUG_DRAW_DISABLED: number;
    static readonly DEBUG_DRAW_UNSHADED: number;
    static readonly DEBUG_DRAW_OVERDRAW: number;
    static readonly DEBUG_DRAW_WIREFRAME: number;
    static readonly MSAA_DISABLED: number;
    static readonly MSAA_2X: number;
    static readonly MSAA_4X: number;
    static readonly MSAA_8X: number;
    static readonly MSAA_16X: number;
    static readonly USAGE_2D: number;
    static readonly USAGE_2D_NO_SAMPLING: number;
    static readonly USAGE_3D: number;
    static readonly USAGE_3D_NO_EFFECTS: number;
    static readonly CLEAR_MODE_ALWAYS: number;
    static readonly CLEAR_MODE_NEVER: number;
    static readonly CLEAR_MODE_ONLY_NEXT_FRAME: number;
    static readonly ClearMode: { readonly CLEAR_MODE_ALWAYS: number; readonly CLEAR_MODE_NEVER: number; readonly CLEAR_MODE_ONLY_NEXT_FRAME: number };
    static readonly RenderInfo: { readonly RENDER_INFO_OBJECTS_IN_FRAME: number; readonly RENDER_INFO_VERTICES_IN_FRAME: number; readonly RENDER_INFO_MATERIAL_CHANGES_IN_FRAME: number; readonly RENDER_INFO_SHADER_CHANGES_IN_FRAME: number; readonly RENDER_INFO_SURFACE_CHANGES_IN_FRAME: number; readonly RENDER_INFO_DRAW_CALLS_IN_FRAME: number; readonly RENDER_INFO_2D_ITEMS_IN_FRAME: number; readonly RENDER_INFO_2D_DRAW_CALLS_IN_FRAME: number; readonly RENDER_INFO_MAX: number };
    static readonly Usage: { readonly USAGE_2D: number; readonly USAGE_2D_NO_SAMPLING: number; readonly USAGE_3D: number; readonly USAGE_3D_NO_EFFECTS: number };
    static readonly DebugDraw: { readonly DEBUG_DRAW_DISABLED: number; readonly DEBUG_DRAW_UNSHADED: number; readonly DEBUG_DRAW_OVERDRAW: number; readonly DEBUG_DRAW_WIREFRAME: number };
    static readonly ShadowAtlasQuadrantSubdiv: { readonly SHADOW_ATLAS_QUADRANT_SUBDIV_DISABLED: number; readonly SHADOW_ATLAS_QUADRANT_SUBDIV_1: number; readonly SHADOW_ATLAS_QUADRANT_SUBDIV_4: number; readonly SHADOW_ATLAS_QUADRANT_SUBDIV_16: number; readonly SHADOW_ATLAS_QUADRANT_SUBDIV_64: number; readonly SHADOW_ATLAS_QUADRANT_SUBDIV_256: number; readonly SHADOW_ATLAS_QUADRANT_SUBDIV_1024: number; readonly SHADOW_ATLAS_QUADRANT_SUBDIV_MAX: number };
    static readonly UpdateMode: { readonly UPDATE_DISABLED: number; readonly UPDATE_ONCE: number; readonly UPDATE_WHEN_VISIBLE: number; readonly UPDATE_ALWAYS: number };
    static readonly MSAA: { readonly MSAA_DISABLED: number; readonly MSAA_2X: number; readonly MSAA_4X: number; readonly MSAA_8X: number; readonly MSAA_16X: number };
}

declare class ItemList extends Control {
    static new(): ItemList;
    add_item(text: string, icon?: Texture, selectable?: boolean): void;
    add_icon_item(icon: Texture, selectable?: boolean): void;
    set_item_text(idx: number, text: string): void;
    get_item_text(idx: number): string;
    set_item_icon(idx: number, icon: Texture): void;
    get_item_icon(idx: number): Texture;
    set_item_icon_transposed(idx: number, transposed: boolean): void;
    is_item_icon_transposed(idx: number): boolean;
    set_item_icon_region(idx: number, rect: Rect2): void;
    get_item_icon_region(idx: number): Rect2;
    set_item_icon_modulate(idx: number, modulate: Color): void;
    get_item_icon_modulate(idx: number): Color;
    set_item_selectable(idx: number, selectable: boolean): void;
    is_item_selectable(idx: number): boolean;
    set_item_disabled(idx: number, disabled: boolean): void;
    is_item_disabled(idx: number): boolean;
    set_item_metadata(idx: number, metadata: any): void;
    get_item_metadata(idx: number): any;
    set_item_custom_bg_color(idx: number, custom_bg_color: Color): void;
    get_item_custom_bg_color(idx: number): Color;
    set_item_custom_fg_color(idx: number, custom_fg_color: Color): void;
    get_item_custom_fg_color(idx: number): Color;
    set_item_tooltip_enabled(idx: number, enable: boolean): void;
    is_item_tooltip_enabled(idx: number): boolean;
    set_item_tooltip(idx: number, tooltip: string): void;
    get_item_tooltip(idx: number): string;
    select(idx: number, single?: boolean): void;
    unselect(idx: number): void;
    unselect_all(): void;
    is_selected(idx: number): boolean;
    get_selected_items(): Int32Array;
    move_item(from_idx: number, to_idx: number): void;
    get_item_count(): number;
    remove_item(idx: number): void;
    clear(): void;
    sort_items_by_text(): void;
    set_fixed_column_width(width: number): void;
    get_fixed_column_width(): number;
    set_same_column_width(enable: boolean): void;
    is_same_column_width(): boolean;
    set_max_text_lines(lines: number): void;
    get_max_text_lines(): number;
    set_max_columns(amount: number): void;
    get_max_columns(): number;
    set_select_mode(mode: number): void;
    get_select_mode(): number;
    set_icon_mode(mode: number): void;
    get_icon_mode(): number;
    set_fixed_icon_size(size: Vector2): void;
    get_fixed_icon_size(): Vector2;
    set_icon_scale(scale: number): void;
    get_icon_scale(): number;
    set_allow_rmb_select(allow: boolean): void;
    get_allow_rmb_select(): boolean;
    set_allow_reselect(allow: boolean): void;
    get_allow_reselect(): boolean;
    set_allow_search(allow: boolean): void;
    get_allow_search(): boolean;
    set_auto_height(enable: boolean): void;
    has_auto_height(): boolean;
    is_anything_selected(): boolean;
    get_item_at_position(position: Vector2, exact?: boolean): number;
    ensure_current_is_visible(): void;
    get_v_scroll(): VScrollBar;
    _scroll_changed(arg0: number): void;
    _gui_input(arg0: InputEvent): void;
    _set_items(arg0: any[]): void;
    _get_items(): any[];
    items: any[];
    select_mode: number;
    allow_reselect: boolean;
    allow_rmb_select: boolean;
    allow_search: boolean;
    max_text_lines: number;
    auto_height: boolean;
    max_columns: number;
    same_column_width: boolean;
    fixed_column_width: number;
    icon_mode: number;
    icon_scale: number;
    fixed_icon_size: Vector2;
    static readonly ICON_MODE_TOP: number;
    static readonly ICON_MODE_LEFT: number;
    static readonly SELECT_SINGLE: number;
    static readonly SELECT_MULTI: number;
    static readonly SelectMode: { readonly SELECT_SINGLE: number; readonly SELECT_MULTI: number };
    static readonly IconMode: { readonly ICON_MODE_TOP: number; readonly ICON_MODE_LEFT: number };
}

declare class LineEdit extends Control {
    static new(): LineEdit;
    _text_changed(): void;
    _toggle_draw_caret(): void;
    _editor_settings_changed(): void;
    set_align(align: number): void;
    get_align(): number;
    _gui_input(arg0: InputEvent): void;
    clear(): void;
    select(from?: number, to?: number): void;
    select_all(): void;
    deselect(): void;
    has_selection(): boolean;
    get_selection_from_column(): number;
    get_selection_to_column(): number;
    set_text(text: string): void;
    get_text(): string;
    set_placeholder(text: string): void;
    get_placeholder(): string;
    set_placeholder_alpha(alpha: number): void;
    get_placeholder_alpha(): number;
    set_cursor_position(position: number): void;
    get_cursor_position(): number;
    get_scroll_offset(): number;
    set_expand_to_text_length(enabled: boolean): void;
    get_expand_to_text_length(): boolean;
    cursor_set_blink_enabled(enabled: boolean): void;
    cursor_get_blink_enabled(): boolean;
    cursor_set_blink_speed(blink_speed: number): void;
    cursor_get_blink_speed(): number;
    set_max_length(chars: number): void;
    get_max_length(): number;
    append_at_cursor(text: string): void;
    delete_char_at_cursor(): void;
    delete_text(from_column: number, to_column: number): void;
    set_editable(enabled: boolean): void;
    is_editable(): boolean;
    set_secret(enabled: boolean): void;
    is_secret(): boolean;
    set_secret_character(character: string): void;
    get_secret_character(): string;
    menu_option(option: number): void;
    get_menu(): PopupMenu;
    set_context_menu_enabled(enable: boolean): void;
    is_context_menu_enabled(): boolean;
    set_virtual_keyboard_enabled(enable: boolean): void;
    is_virtual_keyboard_enabled(): boolean;
    set_virtual_keyboard_type(type: number): void;
    get_virtual_keyboard_type(): number;
    set_clear_button_enabled(enable: boolean): void;
    is_clear_button_enabled(): boolean;
    set_shortcut_keys_enabled(enable: boolean): void;
    is_shortcut_keys_enabled(): boolean;
    set_middle_mouse_paste_enabled(enable: boolean): void;
    is_middle_mouse_paste_enabled(): boolean;
    set_selecting_enabled(enable: boolean): void;
    is_selecting_enabled(): boolean;
    set_deselect_on_focus_loss_enabled(enable: boolean): void;
    is_deselect_on_focus_loss_enabled(): boolean;
    set_right_icon(icon: Texture): void;
    get_right_icon(): Texture;
    text: string;
    align: number;
    max_length: number;
    editable: boolean;
    secret: boolean;
    secret_character: string;
    expand_to_text_length: boolean;
    context_menu_enabled: boolean;
    virtual_keyboard_enabled: boolean;
    virtual_keyboard_type: number;
    clear_button_enabled: boolean;
    shortcut_keys_enabled: boolean;
    middle_mouse_paste_enabled: boolean;
    selecting_enabled: boolean;
    deselect_on_focus_loss_enabled: boolean;
    right_icon: Texture;
    placeholder_text: string;
    placeholder_alpha: number;
    caret_blink: boolean;
    caret_blink_speed: number;
    caret_position: number;
    static readonly ALIGN_LEFT: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_RIGHT: number;
    static readonly ALIGN_FILL: number;
    static readonly MENU_CUT: number;
    static readonly MENU_COPY: number;
    static readonly MENU_PASTE: number;
    static readonly MENU_CLEAR: number;
    static readonly MENU_SELECT_ALL: number;
    static readonly MENU_UNDO: number;
    static readonly MENU_REDO: number;
    static readonly MENU_MAX: number;
    static readonly KEYBOARD_TYPE_DEFAULT: number;
    static readonly KEYBOARD_TYPE_MULTILINE: number;
    static readonly KEYBOARD_TYPE_NUMBER: number;
    static readonly KEYBOARD_TYPE_NUMBER_DECIMAL: number;
    static readonly KEYBOARD_TYPE_PHONE: number;
    static readonly KEYBOARD_TYPE_EMAIL_ADDRESS: number;
    static readonly KEYBOARD_TYPE_PASSWORD: number;
    static readonly KEYBOARD_TYPE_URL: number;
    static readonly Align: { readonly ALIGN_LEFT: number; readonly ALIGN_CENTER: number; readonly ALIGN_RIGHT: number; readonly ALIGN_FILL: number };
    static readonly MenuItems: { readonly MENU_CUT: number; readonly MENU_COPY: number; readonly MENU_PASTE: number; readonly MENU_CLEAR: number; readonly MENU_SELECT_ALL: number; readonly MENU_UNDO: number; readonly MENU_REDO: number; readonly MENU_MAX: number };
    static readonly VirtualKeyboardType: { readonly KEYBOARD_TYPE_DEFAULT: number; readonly KEYBOARD_TYPE_MULTILINE: number; readonly KEYBOARD_TYPE_NUMBER: number; readonly KEYBOARD_TYPE_NUMBER_DECIMAL: number; readonly KEYBOARD_TYPE_PHONE: number; readonly KEYBOARD_TYPE_EMAIL_ADDRESS: number; readonly KEYBOARD_TYPE_PASSWORD: number; readonly KEYBOARD_TYPE_URL: number };
}

declare class VideoPlayer extends Control {
    static new(): VideoPlayer;
    set_stream(stream: VideoStream): void;
    get_stream(): VideoStream;
    play(): void;
    stop(): void;
    is_playing(): boolean;
    set_paused(paused: boolean): void;
    is_paused(): boolean;
    set_loop(loop: boolean): void;
    has_loop(): boolean;
    set_volume(volume: number): void;
    get_volume(): number;
    set_volume_db(db: number): void;
    get_volume_db(): number;
    set_audio_track(track: number): void;
    get_audio_track(): number;
    get_stream_name(): string;
    set_stream_position(position: number): void;
    get_stream_position(): number;
    set_autoplay(enabled: boolean): void;
    has_autoplay(): boolean;
    set_expand(enable: boolean): void;
    has_expand(): boolean;
    set_buffering_msec(msec: number): void;
    get_buffering_msec(): number;
    set_bus(bus: string): void;
    get_bus(): string;
    get_video_texture(): Texture;
    audio_track: number;
    stream: VideoStream;
    volume_db: number;
    volume: number;
    autoplay: boolean;
    paused: boolean;
    expand: boolean;
    loop: boolean;
    buffering_msec: number;
    stream_position: number;
    bus: string;
}

declare class VideoStream extends Resource {
    static new(): VideoStream;
}

declare class Popup extends Control {
    static new(): Popup;
    set_as_minsize(): void;
    popup_centered(size?: Vector2): void;
    popup_centered_ratio(ratio?: number): void;
    popup_centered_minsize(minsize?: Vector2): void;
    popup_centered_clamped(size?: Vector2, fallback_ratio?: number): void;
    popup(bounds?: Rect2): void;
    set_exclusive(enable: boolean): void;
    is_exclusive(): boolean;
    popup_exclusive: boolean;
    static readonly NOTIFICATION_POST_POPUP: number;
    static readonly NOTIFICATION_POPUP_HIDE: number;
}

declare class WindowDialog extends Popup {
    static new(): WindowDialog;
    _gui_input(arg0: InputEvent): void;
    set_title(title: string): void;
    get_title(): string;
    set_resizable(resizable: boolean): void;
    get_resizable(): boolean;
    _closed(): void;
    get_close_button(): TextureButton;
    window_title: string;
    resizable: boolean;
}

declare class AcceptDialog extends WindowDialog {
    static new(): AcceptDialog;
    _ok(): void;
    get_ok(): Button;
    get_label(): Label;
    set_hide_on_ok(enabled: boolean): void;
    get_hide_on_ok(): boolean;
    add_button(text: string, right?: boolean, action?: string): Button;
    add_cancel(name: string): Button;
    remove_button(button: Control): void;
    _builtin_text_entered(arg0: string): void;
    register_text_enter(line_edit: Node): void;
    _custom_action(arg0: string): void;
    set_text(text: string): void;
    get_text(): string;
    set_autowrap(autowrap: boolean): void;
    has_autowrap(): boolean;
    dialog_text: string;
    dialog_hide_on_ok: boolean;
    dialog_autowrap: boolean;
}

declare class ConfirmationDialog extends AcceptDialog {
    static new(): ConfirmationDialog;
    get_cancel(): Button;
}

declare class FileDialog extends ConfirmationDialog {
    static new(): FileDialog;
    _unhandled_input(arg0: InputEvent): void;
    _tree_multi_selected(arg0: GodotObject, arg1: number, arg2: boolean): void;
    _tree_selected(): void;
    _tree_item_activated(): void;
    _dir_entered(arg0: string): void;
    _file_entered(arg0: string): void;
    _action_pressed(): void;
    _cancel_pressed(): void;
    _filter_selected(arg0: number): void;
    _save_confirm_pressed(): void;
    clear_filters(): void;
    add_filter(filter: string): void;
    set_filters(filters: string[]): void;
    get_filters(): string[];
    get_current_dir(): string;
    get_current_file(): string;
    get_current_path(): string;
    set_current_dir(dir: string): void;
    set_current_file(file: string): void;
    set_current_path(path: string): void;
    set_mode_overrides_title(override: boolean): void;
    is_mode_overriding_title(): boolean;
    set_mode(mode: number): void;
    get_mode(): number;
    get_vbox(): VBoxContainer;
    get_line_edit(): LineEdit;
    set_access(access: number): void;
    get_access(): number;
    set_root_subfolder(dir: string): void;
    get_root_subfolder(): string;
    set_show_hidden_files(show: boolean): void;
    is_showing_hidden_files(): boolean;
    _select_drive(arg0: number): void;
    _make_dir(): void;
    _make_dir_confirm(): void;
    _update_file_name(): void;
    _update_file_list(): void;
    _update_dir(): void;
    _go_up(): void;
    deselect_items(): void;
    invalidate(): void;
    mode_overrides_title: boolean;
    mode: number;
    access: number;
    root_subfolder: string;
    filters: string[];
    show_hidden_files: boolean;
    current_dir: string;
    current_file: string;
    current_path: string;
    static readonly MODE_OPEN_FILE: number;
    static readonly MODE_OPEN_FILES: number;
    static readonly MODE_OPEN_DIR: number;
    static readonly MODE_OPEN_ANY: number;
    static readonly MODE_SAVE_FILE: number;
    static readonly ACCESS_RESOURCES: number;
    static readonly ACCESS_USERDATA: number;
    static readonly ACCESS_FILESYSTEM: number;
    static readonly Mode: { readonly MODE_OPEN_FILE: number; readonly MODE_OPEN_FILES: number; readonly MODE_OPEN_DIR: number; readonly MODE_OPEN_ANY: number; readonly MODE_SAVE_FILE: number };
    static readonly Access: { readonly ACCESS_RESOURCES: number; readonly ACCESS_USERDATA: number; readonly ACCESS_FILESYSTEM: number };
}

declare class PopupMenu extends Popup {
    static new(): PopupMenu;
    _gui_input(arg0: InputEvent): void;
    add_item(label: string, id?: number, accel?: number): void;
    add_icon_item(texture: Texture, label: string, id?: number, accel?: number): void;
    add_check_item(label: string, id?: number, accel?: number): void;
    add_icon_check_item(texture: Texture, label: string, id?: number, accel?: number): void;
    add_radio_check_item(label: string, id?: number, accel?: number): void;
    add_icon_radio_check_item(texture: Texture, label: string, id?: number, accel?: number): void;
    add_multistate_item(label: string, max_states: number, default_state?: number, id?: number, accel?: number): void;
    add_shortcut(shortcut: ShortCut, id?: number, global?: boolean): void;
    add_icon_shortcut(texture: Texture, shortcut: ShortCut, id?: number, global?: boolean): void;
    add_check_shortcut(shortcut: ShortCut, id?: number, global?: boolean): void;
    add_icon_check_shortcut(texture: Texture, shortcut: ShortCut, id?: number, global?: boolean): void;
    add_radio_check_shortcut(shortcut: ShortCut, id?: number, global?: boolean): void;
    add_icon_radio_check_shortcut(texture: Texture, shortcut: ShortCut, id?: number, global?: boolean): void;
    add_submenu_item(label: string, submenu: string, id?: number): void;
    set_item_text(idx: number, text: string): void;
    set_item_icon(idx: number, icon: Texture): void;
    set_item_checked(idx: number, checked: boolean): void;
    set_item_id(idx: number, id: number): void;
    set_item_accelerator(idx: number, accel: number): void;
    set_item_metadata(idx: number, metadata: any): void;
    set_item_disabled(idx: number, disabled: boolean): void;
    set_item_submenu(idx: number, submenu: string): void;
    set_item_as_separator(idx: number, enable: boolean): void;
    set_item_as_checkable(idx: number, enable: boolean): void;
    set_item_as_radio_checkable(idx: number, enable: boolean): void;
    set_item_tooltip(idx: number, tooltip: string): void;
    set_item_shortcut(idx: number, shortcut: ShortCut, global?: boolean): void;
    set_item_multistate(idx: number, state: number): void;
    set_item_shortcut_disabled(idx: number, disabled: boolean): void;
    toggle_item_checked(idx: number): void;
    toggle_item_multistate(idx: number): void;
    get_item_text(idx: number): string;
    get_item_icon(idx: number): Texture;
    is_item_checked(idx: number): boolean;
    get_item_id(idx: number): number;
    get_item_index(id: number): number;
    get_item_accelerator(idx: number): number;
    get_item_metadata(idx: number): any;
    is_item_disabled(idx: number): boolean;
    get_item_submenu(idx: number): string;
    is_item_separator(idx: number): boolean;
    is_item_checkable(idx: number): boolean;
    is_item_radio_checkable(idx: number): boolean;
    is_item_shortcut_disabled(idx: number): boolean;
    get_item_tooltip(idx: number): string;
    get_item_shortcut(idx: number): ShortCut;
    set_current_index(index: number): void;
    get_current_index(): number;
    get_item_count(): number;
    remove_item(idx: number): void;
    add_separator(label?: string, id?: number): void;
    clear(): void;
    _set_items(arg0: any[]): void;
    _get_items(): any[];
    set_hide_on_item_selection(enable: boolean): void;
    is_hide_on_item_selection(): boolean;
    set_hide_on_checkable_item_selection(enable: boolean): void;
    is_hide_on_checkable_item_selection(): boolean;
    set_hide_on_state_item_selection(enable: boolean): void;
    is_hide_on_state_item_selection(): boolean;
    set_submenu_popup_delay(seconds: number): void;
    get_submenu_popup_delay(): number;
    set_hide_on_window_lose_focus(enable: boolean): void;
    is_hide_on_window_lose_focus(): boolean;
    set_allow_search(allow: boolean): void;
    get_allow_search(): boolean;
    _submenu_timeout(): void;
    _draw_items(): void;
    _draw_background(): void;
    set_max_height(max_height: number): void;
    get_max_height(): number;
    items: any[];
    hide_on_item_selection: boolean;
    hide_on_checkable_item_selection: boolean;
    hide_on_state_item_selection: boolean;
    submenu_popup_delay: number;
    allow_search: boolean;
    max_height: number;
}

declare class Range extends Control {
    static new(): Range;
    get_value(): number;
    get_min(): number;
    get_max(): number;
    get_step(): number;
    get_page(): number;
    get_as_ratio(): number;
    set_value(value: number): void;
    set_value_no_signal(value: number): void;
    set_min(minimum: number): void;
    set_max(maximum: number): void;
    set_step(step: number): void;
    set_page(pagesize: number): void;
    set_as_ratio(value: number): void;
    set_use_rounded_values(enabled: boolean): void;
    is_using_rounded_values(): boolean;
    set_exp_ratio(enabled: boolean): void;
    is_ratio_exp(): boolean;
    set_allow_greater(allow: boolean): void;
    is_greater_allowed(): boolean;
    set_allow_lesser(allow: boolean): void;
    is_lesser_allowed(): boolean;
    share(_with: Node): void;
    unshare(): void;
    min_value: number;
    max_value: number;
    step: number;
    page: number;
    value: number;
    ratio: number;
    exp_edit: boolean;
    rounded: boolean;
    allow_greater: boolean;
    allow_lesser: boolean;
}

declare class ScrollBar extends Range {
    static new(): ScrollBar;
    _gui_input(arg0: InputEvent): void;
    set_custom_step(step: number): void;
    get_custom_step(): number;
    _drag_node_input(arg0: InputEvent): void;
    _drag_node_exit(): void;
    custom_step: number;
}

declare class HScrollBar extends ScrollBar {
    static new(): HScrollBar;
}

declare class VScrollBar extends ScrollBar {
    static new(): VScrollBar;
}

declare class ProgressBar extends Range {
    static new(): ProgressBar;
    set_percent_visible(visible: boolean): void;
    is_percent_visible(): boolean;
    percent_visible: boolean;
}

declare class Slider extends Range {
    static new(): Slider;
    _gui_input(arg0: InputEvent): void;
    set_ticks(count: number): void;
    get_ticks(): number;
    get_ticks_on_borders(): boolean;
    set_ticks_on_borders(ticks_on_border: boolean): void;
    set_editable(editable: boolean): void;
    is_editable(): boolean;
    set_scrollable(scrollable: boolean): void;
    is_scrollable(): boolean;
    editable: boolean;
    scrollable: boolean;
    tick_count: number;
    ticks_on_borders: boolean;
}

declare class HSlider extends Slider {
    static new(): HSlider;
}

declare class VSlider extends Slider {
    static new(): VSlider;
}

declare class PopupPanel extends Popup {
    static new(): PopupPanel;
}

declare class BaseButton extends Control {
    static new(): BaseButton;
    _gui_input(arg0: InputEvent): void;
    _unhandled_input(arg0: InputEvent): void;
    set_pressed(pressed: boolean): void;
    is_pressed(): boolean;
    set_pressed_no_signal(pressed: boolean): void;
    is_hovered(): boolean;
    set_toggle_mode(enabled: boolean): void;
    is_toggle_mode(): boolean;
    set_shortcut_in_tooltip(enabled: boolean): void;
    is_shortcut_in_tooltip_enabled(): boolean;
    set_disabled(disabled: boolean): void;
    is_disabled(): boolean;
    set_action_mode(mode: number): void;
    get_action_mode(): number;
    set_button_mask(mask: number): void;
    get_button_mask(): number;
    get_draw_mode(): number;
    set_enabled_focus_mode(mode: number): void;
    get_enabled_focus_mode(): number;
    set_keep_pressed_outside(enabled: boolean): void;
    is_keep_pressed_outside(): boolean;
    set_shortcut(shortcut: ShortCut): void;
    get_shortcut(): ShortCut;
    set_button_group(button_group: ButtonGroup): void;
    get_button_group(): ButtonGroup;
    disabled: boolean;
    toggle_mode: boolean;
    shortcut_in_tooltip: boolean;
    pressed: boolean;
    action_mode: number;
    button_mask: number;
    enabled_focus_mode: number;
    keep_pressed_outside: boolean;
    shortcut: ShortCut;
    group: ButtonGroup;
    static readonly DRAW_NORMAL: number;
    static readonly DRAW_PRESSED: number;
    static readonly DRAW_HOVER: number;
    static readonly DRAW_DISABLED: number;
    static readonly DRAW_HOVER_PRESSED: number;
    static readonly ACTION_MODE_BUTTON_PRESS: number;
    static readonly ACTION_MODE_BUTTON_RELEASE: number;
    static readonly ActionMode: { readonly ACTION_MODE_BUTTON_PRESS: number; readonly ACTION_MODE_BUTTON_RELEASE: number };
    static readonly DrawMode: { readonly DRAW_NORMAL: number; readonly DRAW_PRESSED: number; readonly DRAW_HOVER: number; readonly DRAW_DISABLED: number; readonly DRAW_HOVER_PRESSED: number };
}

declare class Button extends BaseButton {
    static new(): Button;
    set_text(text: string): void;
    get_text(): string;
    set_button_icon(texture: Texture): void;
    get_button_icon(): Texture;
    set_flat(enabled: boolean): void;
    is_flat(): boolean;
    set_clip_text(enabled: boolean): void;
    get_clip_text(): boolean;
    set_text_align(align: number): void;
    get_text_align(): number;
    set_icon_align(icon_align: number): void;
    get_icon_align(): number;
    set_expand_icon(enabled: boolean): void;
    is_expand_icon(): boolean;
    _texture_changed(): void;
    text: string;
    icon: Texture;
    flat: boolean;
    clip_text: boolean;
    align: number;
    icon_align: number;
    expand_icon: boolean;
    static readonly ALIGN_LEFT: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_RIGHT: number;
    static readonly TextAlign: { readonly ALIGN_LEFT: number; readonly ALIGN_CENTER: number; readonly ALIGN_RIGHT: number };
}

declare class MenuButton extends Button {
    static new(): MenuButton;
    get_popup(): PopupMenu;
    _unhandled_key_input(arg0: InputEvent): void;
    _set_items(arg0: any[]): void;
    _get_items(): any[];
    set_switch_on_hover(enable: boolean): void;
    is_switch_on_hover(): boolean;
    set_disable_shortcuts(disabled: boolean): void;
    items: any[];
    switch_on_hover: boolean;
}

declare class CheckBox extends Button {
    static new(): CheckBox;
}

declare class CheckButton extends Button {
    static new(): CheckButton;
}

declare class ToolButton extends Button {
    static new(): ToolButton;
}

declare class LinkButton extends BaseButton {
    static new(): LinkButton;
    set_text(text: string): void;
    get_text(): string;
    set_uri(uri: string): void;
    get_uri(): string;
    set_underline_mode(underline_mode: number): void;
    get_underline_mode(): number;
    text: string;
    underline: number;
    uri: string;
    static readonly UNDERLINE_MODE_ALWAYS: number;
    static readonly UNDERLINE_MODE_ON_HOVER: number;
    static readonly UNDERLINE_MODE_NEVER: number;
    static readonly UnderlineMode: { readonly UNDERLINE_MODE_ALWAYS: number; readonly UNDERLINE_MODE_ON_HOVER: number; readonly UNDERLINE_MODE_NEVER: number };
}

declare class Panel extends Control {
    static new(): Panel;
}

declare class TextureRect extends Control {
    static new(): TextureRect;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_expand(enable: boolean): void;
    has_expand(): boolean;
    set_flip_h(enable: boolean): void;
    is_flipped_h(): boolean;
    set_flip_v(enable: boolean): void;
    is_flipped_v(): boolean;
    set_stretch_mode(stretch_mode: number): void;
    get_stretch_mode(): number;
    _texture_changed(): void;
    texture: Texture;
    expand: boolean;
    stretch_mode: number;
    flip_h: boolean;
    flip_v: boolean;
    static readonly STRETCH_SCALE_ON_EXPAND: number;
    static readonly STRETCH_SCALE: number;
    static readonly STRETCH_TILE: number;
    static readonly STRETCH_KEEP: number;
    static readonly STRETCH_KEEP_CENTERED: number;
    static readonly STRETCH_KEEP_ASPECT: number;
    static readonly STRETCH_KEEP_ASPECT_CENTERED: number;
    static readonly STRETCH_KEEP_ASPECT_COVERED: number;
    static readonly StretchMode: { readonly STRETCH_SCALE_ON_EXPAND: number; readonly STRETCH_SCALE: number; readonly STRETCH_TILE: number; readonly STRETCH_KEEP: number; readonly STRETCH_KEEP_CENTERED: number; readonly STRETCH_KEEP_ASPECT: number; readonly STRETCH_KEEP_ASPECT_CENTERED: number; readonly STRETCH_KEEP_ASPECT_COVERED: number };
}

declare class ColorRect extends Control {
    static new(): ColorRect;
    set_frame_color(color: Color): void;
    get_frame_color(): Color;
    color: Color;
}

declare class NinePatchRect extends Control {
    static new(): NinePatchRect;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_patch_margin(margin: number, value: number): void;
    get_patch_margin(margin: number): number;
    set_region_rect(rect: Rect2): void;
    get_region_rect(): Rect2;
    set_draw_center(draw_center: boolean): void;
    is_draw_center_enabled(): boolean;
    set_h_axis_stretch_mode(mode: number): void;
    get_h_axis_stretch_mode(): number;
    set_v_axis_stretch_mode(mode: number): void;
    get_v_axis_stretch_mode(): number;
    texture: Texture;
    draw_center: boolean;
    region_rect: Rect2;
    patch_margin_left: number;
    patch_margin_top: number;
    patch_margin_right: number;
    patch_margin_bottom: number;
    axis_stretch_horizontal: number;
    axis_stretch_vertical: number;
    static readonly AXIS_STRETCH_MODE_STRETCH: number;
    static readonly AXIS_STRETCH_MODE_TILE: number;
    static readonly AXIS_STRETCH_MODE_TILE_FIT: number;
    static readonly AxisStretchMode: { readonly AXIS_STRETCH_MODE_STRETCH: number; readonly AXIS_STRETCH_MODE_TILE: number; readonly AXIS_STRETCH_MODE_TILE_FIT: number };
}

declare class ReferenceRect extends Control {
    static new(): ReferenceRect;
    get_border_color(): Color;
    set_border_color(color: Color): void;
    get_border_width(): number;
    set_border_width(width: number): void;
    get_editor_only(): boolean;
    set_editor_only(enabled: boolean): void;
    border_color: Color;
    border_width: number;
    editor_only: boolean;
}

declare class Container extends Control {
    static new(): Container;
    _sort_children(): void;
    _child_minsize_changed(): void;
    queue_sort(): void;
    fit_child_in_rect(child: Control, rect: Rect2): void;
    static readonly NOTIFICATION_SORT_CHILDREN: number;
}

declare class AspectRatioContainer extends Container {
    static new(): AspectRatioContainer;
    set_ratio(ratio: number): void;
    get_ratio(): number;
    set_stretch_mode(stretch_mode: number): void;
    get_stretch_mode(): number;
    set_alignment_horizontal(alignment_horizontal: number): void;
    get_alignment_horizontal(): number;
    set_alignment_vertical(alignment_vertical: number): void;
    get_alignment_vertical(): number;
    ratio: number;
    stretch_mode: number;
    alignment_horizontal: number;
    alignment_vertical: number;
    static readonly STRETCH_WIDTH_CONTROLS_HEIGHT: number;
    static readonly STRETCH_HEIGHT_CONTROLS_WIDTH: number;
    static readonly STRETCH_FIT: number;
    static readonly STRETCH_COVER: number;
    static readonly ALIGN_BEGIN: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_END: number;
    static readonly AlignMode: { readonly ALIGN_BEGIN: number; readonly ALIGN_CENTER: number; readonly ALIGN_END: number };
    static readonly StretchMode: { readonly STRETCH_WIDTH_CONTROLS_HEIGHT: number; readonly STRETCH_HEIGHT_CONTROLS_WIDTH: number; readonly STRETCH_FIT: number; readonly STRETCH_COVER: number };
}

declare class TabContainer extends Container {
    static new(): TabContainer;
    _gui_input(arg0: InputEvent): void;
    get_tab_count(): number;
    set_current_tab(tab_idx: number): void;
    get_current_tab(): number;
    get_previous_tab(): number;
    get_current_tab_control(): Control;
    get_tab_control(tab_idx: number): Control;
    set_tab_align(align: number): void;
    get_tab_align(): number;
    set_tabs_visible(visible: boolean): void;
    are_tabs_visible(): boolean;
    set_all_tabs_in_front(is_front: boolean): void;
    is_all_tabs_in_front(): boolean;
    set_tab_title(tab_idx: number, title: string): void;
    get_tab_title(tab_idx: number): string;
    set_tab_icon(tab_idx: number, icon: Texture): void;
    get_tab_icon(tab_idx: number): Texture;
    set_tab_disabled(tab_idx: number, disabled: boolean): void;
    get_tab_disabled(tab_idx: number): boolean;
    set_tab_hidden(tab_idx: number, hidden: boolean): void;
    get_tab_hidden(tab_idx: number): boolean;
    set_tab_metadata(tab_idx: number, metadata: any): void;
    get_tab_metadata(tab_idx: number): any;
    get_tab_idx_at_point(point: Vector2): number;
    set_popup(popup: Node): void;
    get_popup(): Popup;
    set_drag_to_rearrange_enabled(enabled: boolean): void;
    get_drag_to_rearrange_enabled(): boolean;
    set_tabs_rearrange_group(group_id: number): void;
    get_tabs_rearrange_group(): number;
    set_use_hidden_tabs_for_min_size(enabled: boolean): void;
    get_use_hidden_tabs_for_min_size(): boolean;
    _child_renamed_callback(): void;
    _repaint(): void;
    _on_theme_changed(): void;
    _on_mouse_exited(): void;
    _update_current_tab(): void;
    tab_align: number;
    current_tab: number;
    tabs_visible: boolean;
    all_tabs_in_front: boolean;
    drag_to_rearrange_enabled: boolean;
    use_hidden_tabs_for_min_size: boolean;
    static readonly ALIGN_LEFT: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_RIGHT: number;
    static readonly TabAlign: { readonly ALIGN_LEFT: number; readonly ALIGN_CENTER: number; readonly ALIGN_RIGHT: number };
}

declare class Tabs extends Control {
    static new(): Tabs;
    _gui_input(arg0: InputEvent): void;
    _update_hover(): void;
    _on_mouse_exited(): void;
    get_tab_count(): number;
    set_current_tab(tab_idx: number): void;
    get_current_tab(): number;
    get_previous_tab(): number;
    set_tab_title(tab_idx: number, title: string): void;
    get_tab_title(tab_idx: number): string;
    set_tab_icon(tab_idx: number, icon: Texture): void;
    get_tab_icon(tab_idx: number): Texture;
    set_tab_button_icon(tab_idx: number, icon: Texture): void;
    get_tab_button_icon(tab_idx: number): Texture;
    set_tab_disabled(tab_idx: number, disabled: boolean): void;
    get_tab_disabled(tab_idx: number): boolean;
    set_tab_metadata(tab_idx: number, metadata: any): void;
    get_tab_metadata(tab_idx: number): any;
    remove_tab(tab_idx: number): void;
    add_tab(title?: string, icon?: Texture): void;
    set_tab_align(align: number): void;
    get_tab_align(): number;
    get_tab_offset(): number;
    get_offset_buttons_visible(): boolean;
    ensure_tab_visible(idx: number): void;
    get_tab_rect(tab_idx: number): Rect2;
    move_tab(from: number, to: number): void;
    set_tab_close_display_policy(policy: number): void;
    get_tab_close_display_policy(): number;
    set_scrolling_enabled(enabled: boolean): void;
    get_scrolling_enabled(): boolean;
    set_drag_to_rearrange_enabled(enabled: boolean): void;
    get_drag_to_rearrange_enabled(): boolean;
    set_tabs_rearrange_group(group_id: number): void;
    get_tabs_rearrange_group(): number;
    set_select_with_rmb(enabled: boolean): void;
    get_select_with_rmb(): boolean;
    current_tab: number;
    tab_align: number;
    tab_close_display_policy: number;
    scrolling_enabled: boolean;
    drag_to_rearrange_enabled: boolean;
    static readonly ALIGN_LEFT: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_RIGHT: number;
    static readonly ALIGN_MAX: number;
    static readonly CLOSE_BUTTON_SHOW_NEVER: number;
    static readonly CLOSE_BUTTON_SHOW_ACTIVE_ONLY: number;
    static readonly CLOSE_BUTTON_SHOW_ALWAYS: number;
    static readonly CLOSE_BUTTON_MAX: number;
    static readonly CloseButtonDisplayPolicy: { readonly CLOSE_BUTTON_SHOW_NEVER: number; readonly CLOSE_BUTTON_SHOW_ACTIVE_ONLY: number; readonly CLOSE_BUTTON_SHOW_ALWAYS: number; readonly CLOSE_BUTTON_MAX: number };
    static readonly TabAlign: { readonly ALIGN_LEFT: number; readonly ALIGN_CENTER: number; readonly ALIGN_RIGHT: number; readonly ALIGN_MAX: number };
}

declare class Separator extends Control {
    static new(): Separator;
}

declare class HSeparator extends Separator {
    static new(): HSeparator;
}

declare class VSeparator extends Separator {
    static new(): VSeparator;
}

declare class TextureButton extends BaseButton {
    static new(): TextureButton;
    set_normal_texture(texture: Texture): void;
    set_pressed_texture(texture: Texture): void;
    set_hover_texture(texture: Texture): void;
    set_disabled_texture(texture: Texture): void;
    set_focused_texture(texture: Texture): void;
    set_click_mask(mask: BitMap): void;
    set_expand(p_expand: boolean): void;
    set_stretch_mode(p_mode: number): void;
    set_flip_h(enable: boolean): void;
    is_flipped_h(): boolean;
    set_flip_v(enable: boolean): void;
    is_flipped_v(): boolean;
    get_normal_texture(): Texture;
    get_pressed_texture(): Texture;
    get_hover_texture(): Texture;
    get_disabled_texture(): Texture;
    get_focused_texture(): Texture;
    get_click_mask(): BitMap;
    get_expand(): boolean;
    get_stretch_mode(): number;
    _texture_changed(): void;
    texture_normal: Texture;
    texture_pressed: Texture;
    texture_hover: Texture;
    texture_disabled: Texture;
    texture_focused: Texture;
    texture_click_mask: BitMap;
    expand: boolean;
    stretch_mode: number;
    flip_h: boolean;
    flip_v: boolean;
    static readonly STRETCH_SCALE: number;
    static readonly STRETCH_TILE: number;
    static readonly STRETCH_KEEP: number;
    static readonly STRETCH_KEEP_CENTERED: number;
    static readonly STRETCH_KEEP_ASPECT: number;
    static readonly STRETCH_KEEP_ASPECT_CENTERED: number;
    static readonly STRETCH_KEEP_ASPECT_COVERED: number;
    static readonly StretchMode: { readonly STRETCH_SCALE: number; readonly STRETCH_TILE: number; readonly STRETCH_KEEP: number; readonly STRETCH_KEEP_CENTERED: number; readonly STRETCH_KEEP_ASPECT: number; readonly STRETCH_KEEP_ASPECT_CENTERED: number; readonly STRETCH_KEEP_ASPECT_COVERED: number };
}

declare class BitMap extends Resource {
    static new(): BitMap;
    create(size: Vector2): void;
    create_from_image_alpha(image: Image, threshold?: number): void;
    set_bit(position: Vector2, bit: boolean): void;
    get_bit(position: Vector2): boolean;
    set_bit_rect(rect: Rect2, bit: boolean): void;
    get_true_bit_count(): number;
    get_size(): Vector2;
    resize(new_size: Vector2): void;
    _set_data(arg0: Record<string, any>): void;
    _get_data(): Record<string, any>;
    grow_mask(pixels: number, rect: Rect2): void;
    convert_to_image(): Image;
    opaque_to_polygons(rect: Rect2, epsilon?: number): any[];
    data: Record<string, any>;
}

declare class BoxContainer extends Container {
    static new(): BoxContainer;
    add_spacer(begin: boolean): void;
    get_alignment(): number;
    set_alignment(alignment: number): void;
    alignment: number;
    static readonly ALIGN_BEGIN: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_END: number;
    static readonly AlignMode: { readonly ALIGN_BEGIN: number; readonly ALIGN_CENTER: number; readonly ALIGN_END: number };
}

declare class HBoxContainer extends BoxContainer {
    static new(): HBoxContainer;
}

declare class VBoxContainer extends BoxContainer {
    static new(): VBoxContainer;
}

declare class GridContainer extends Container {
    static new(): GridContainer;
    set_columns(columns: number): void;
    get_columns(): number;
    columns: number;
}

declare class CenterContainer extends Container {
    static new(): CenterContainer;
    set_use_top_left(enable: boolean): void;
    is_using_top_left(): boolean;
    use_top_left: boolean;
}

declare class ScrollContainer extends Container {
    static new(): ScrollContainer;
    _scroll_moved(arg0: number): void;
    _gui_input(arg0: InputEvent): void;
    _gui_focus_changed(arg0: Control): void;
    set_enable_h_scroll(enable: boolean): void;
    is_h_scroll_enabled(): boolean;
    set_enable_v_scroll(enable: boolean): void;
    is_v_scroll_enabled(): boolean;
    _update_scrollbar_position(): void;
    set_h_scroll(value: number): void;
    get_h_scroll(): number;
    set_v_scroll(value: number): void;
    get_v_scroll(): number;
    set_deadzone(deadzone: number): void;
    get_deadzone(): number;
    set_follow_focus(enabled: boolean): void;
    is_following_focus(): boolean;
    get_h_scrollbar(): HScrollBar;
    get_v_scrollbar(): VScrollBar;
    ensure_control_visible(control: Control): void;
    follow_focus: boolean;
    scroll_horizontal_enabled: boolean;
    scroll_horizontal: number;
    scroll_vertical_enabled: boolean;
    scroll_vertical: number;
    scroll_deadzone: number;
}

declare class PanelContainer extends Container {
    static new(): PanelContainer;
}

declare class FlowContainer extends Container {
    static new(): FlowContainer;
    get_line_count(): number;
    get_alignment(): number;
    set_alignment(alignment: number): void;
    alignment: number;
    static readonly ALIGN_BEGIN: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_END: number;
    static readonly AlignMode: { readonly ALIGN_BEGIN: number; readonly ALIGN_CENTER: number; readonly ALIGN_END: number };
}

declare class HFlowContainer extends FlowContainer {
    static new(): HFlowContainer;
}

declare class VFlowContainer extends FlowContainer {
    static new(): VFlowContainer;
}

declare class TextureProgress extends Range {
    static new(): TextureProgress;
    set_under_texture(tex: Texture): void;
    get_under_texture(): Texture;
    set_progress_texture(tex: Texture): void;
    get_progress_texture(): Texture;
    set_over_texture(tex: Texture): void;
    get_over_texture(): Texture;
    set_fill_mode(mode: number): void;
    get_fill_mode(): number;
    set_tint_under(tint: Color): void;
    get_tint_under(): Color;
    set_tint_progress(tint: Color): void;
    get_tint_progress(): Color;
    set_tint_over(tint: Color): void;
    get_tint_over(): Color;
    set_texture_progress_offset(offset: Vector2): void;
    get_texture_progress_offset(): Vector2;
    set_radial_initial_angle(mode: number): void;
    get_radial_initial_angle(): number;
    set_radial_center_offset(mode: Vector2): void;
    get_radial_center_offset(): Vector2;
    set_fill_degrees(mode: number): void;
    get_fill_degrees(): number;
    set_stretch_margin(margin: number, value: number): void;
    get_stretch_margin(margin: number): number;
    set_nine_patch_stretch(stretch: boolean): void;
    get_nine_patch_stretch(): boolean;
    texture_under: Texture;
    texture_over: Texture;
    texture_progress: Texture;
    texture_progress_offset: Vector2;
    fill_mode: number;
    tint_under: Color;
    tint_over: Color;
    tint_progress: Color;
    radial_initial_angle: number;
    radial_fill_degrees: number;
    radial_center_offset: Vector2;
    nine_patch_stretch: boolean;
    stretch_margin_left: number;
    stretch_margin_top: number;
    stretch_margin_right: number;
    stretch_margin_bottom: number;
    static readonly FILL_LEFT_TO_RIGHT: number;
    static readonly FILL_RIGHT_TO_LEFT: number;
    static readonly FILL_TOP_TO_BOTTOM: number;
    static readonly FILL_BOTTOM_TO_TOP: number;
    static readonly FILL_CLOCKWISE: number;
    static readonly FILL_COUNTER_CLOCKWISE: number;
    static readonly FILL_BILINEAR_LEFT_AND_RIGHT: number;
    static readonly FILL_BILINEAR_TOP_AND_BOTTOM: number;
    static readonly FILL_CLOCKWISE_AND_COUNTER_CLOCKWISE: number;
    static readonly FillMode: { readonly FILL_LEFT_TO_RIGHT: number; readonly FILL_RIGHT_TO_LEFT: number; readonly FILL_TOP_TO_BOTTOM: number; readonly FILL_BOTTOM_TO_TOP: number; readonly FILL_CLOCKWISE: number; readonly FILL_COUNTER_CLOCKWISE: number; readonly FILL_BILINEAR_LEFT_AND_RIGHT: number; readonly FILL_BILINEAR_TOP_AND_BOTTOM: number; readonly FILL_CLOCKWISE_AND_COUNTER_CLOCKWISE: number };
}

declare class World extends Resource {
    static new(): World;
    get_space(): RID;
    get_scenario(): RID;
    get_navigation_map(): RID;
    set_environment(env: Environment): void;
    get_environment(): Environment;
    set_fallback_environment(env: Environment): void;
    get_fallback_environment(): Environment;
    get_direct_space_state(): PhysicsDirectSpaceState;
    environment: Environment;
    fallback_environment: Environment;
    space: RID;
    scenario: RID;
    navigation_map: RID;
    direct_space_state: PhysicsDirectSpaceState;
}

declare class World2D extends Resource {
    static new(): World2D;
    get_canvas(): RID;
    get_space(): RID;
    get_navigation_map(): RID;
    get_direct_space_state(): Physics2DDirectSpaceState;
    canvas: RID;
    space: RID;
    navigation_map: RID;
    direct_space_state: Physics2DDirectSpaceState;
}

declare class Timer extends Node {
    static new(): Timer;
    set_wait_time(time_sec: number): void;
    get_wait_time(): number;
    set_one_shot(enable: boolean): void;
    is_one_shot(): boolean;
    set_autostart(enable: boolean): void;
    has_autostart(): boolean;
    start(time_sec?: number): void;
    stop(): void;
    set_paused(paused: boolean): void;
    is_paused(): boolean;
    is_stopped(): boolean;
    get_time_left(): number;
    set_timer_process_mode(mode: number): void;
    get_timer_process_mode(): number;
    process_mode: number;
    wait_time: number;
    one_shot: boolean;
    autostart: boolean;
    paused: boolean;
    time_left: number;
    static readonly TIMER_PROCESS_PHYSICS: number;
    static readonly TIMER_PROCESS_IDLE: number;
    static readonly TimerProcessMode: { readonly TIMER_PROCESS_PHYSICS: number; readonly TIMER_PROCESS_IDLE: number };
}

declare class CanvasLayer extends Node {
    static new(): CanvasLayer;
    set_layer(layer: number): void;
    get_layer(): number;
    set_visible(visible: boolean): void;
    is_visible(): boolean;
    show(): void;
    hide(): void;
    set_transform(transform: Transform2D): void;
    get_transform(): Transform2D;
    get_final_transform(): Transform2D;
    set_offset(offset: Vector2): void;
    get_offset(): Vector2;
    set_rotation(radians: number): void;
    get_rotation(): number;
    set_rotation_degrees(degrees: number): void;
    get_rotation_degrees(): number;
    set_scale(scale: Vector2): void;
    get_scale(): Vector2;
    set_follow_viewport(enable: boolean): void;
    is_following_viewport(): boolean;
    set_follow_viewport_scale(scale: number): void;
    get_follow_viewport_scale(): number;
    set_custom_viewport(viewport: Node): void;
    get_custom_viewport(): Node;
    get_canvas(): RID;
    layer: number;
    visible: boolean;
    offset: Vector2;
    rotation_degrees: number;
    rotation: number;
    scale: Vector2;
    transform: Transform2D;
    custom_viewport: Viewport;
    follow_viewport_enable: boolean;
    follow_viewport_scale: number;
}

declare class Texture extends Resource {
    static new(): Texture;
    get_width(): number;
    get_height(): number;
    get_size(): Vector2;
    has_alpha(): boolean;
    set_flags(flags: number): void;
    get_flags(): number;
    draw(canvas_item: RID, position: Vector2, modulate?: Color, transpose?: boolean, normal_map?: Texture): void;
    draw_rect(canvas_item: RID, rect: Rect2, tile: boolean, modulate?: Color, transpose?: boolean, normal_map?: Texture): void;
    draw_rect_region(canvas_item: RID, rect: Rect2, src_rect: Rect2, modulate?: Color, transpose?: boolean, normal_map?: Texture, clip_uv?: boolean): void;
    get_data(): Image;
    flags: number;
    static readonly FLAGS_DEFAULT: number;
    static readonly FLAG_MIPMAPS: number;
    static readonly FLAG_REPEAT: number;
    static readonly FLAG_FILTER: number;
    static readonly FLAG_ANISOTROPIC_FILTER: number;
    static readonly FLAG_CONVERT_TO_LINEAR: number;
    static readonly FLAG_MIRRORED_REPEAT: number;
    static readonly FLAG_VIDEO_SURFACE: number;
    static readonly Flags: { readonly FLAGS_DEFAULT: number; readonly FLAG_MIPMAPS: number; readonly FLAG_REPEAT: number; readonly FLAG_FILTER: number; readonly FLAG_ANISOTROPIC_FILTER: number; readonly FLAG_CONVERT_TO_LINEAR: number; readonly FLAG_MIRRORED_REPEAT: number; readonly FLAG_VIDEO_SURFACE: number };
}

declare class Theme extends Resource {
    static new(): Theme;
    set_icon(name: string, theme_type: string, texture: Texture): void;
    get_icon(name: string, theme_type: string): Texture;
    has_icon(name: string, theme_type: string): boolean;
    rename_icon(old_name: string, name: string, theme_type: string): void;
    clear_icon(name: string, theme_type: string): void;
    get_icon_list(theme_type: string): string[];
    get_icon_types(): string[];
    set_stylebox(name: string, theme_type: string, texture: StyleBox): void;
    get_stylebox(name: string, theme_type: string): StyleBox;
    has_stylebox(name: string, theme_type: string): boolean;
    rename_stylebox(old_name: string, name: string, theme_type: string): void;
    clear_stylebox(name: string, theme_type: string): void;
    get_stylebox_list(theme_type: string): string[];
    get_stylebox_types(): string[];
    set_font(name: string, theme_type: string, font: Font): void;
    get_font(name: string, theme_type: string): Font;
    has_font(name: string, theme_type: string): boolean;
    rename_font(old_name: string, name: string, theme_type: string): void;
    clear_font(name: string, theme_type: string): void;
    get_font_list(theme_type: string): string[];
    get_font_types(): string[];
    set_color(name: string, theme_type: string, color: Color): void;
    get_color(name: string, theme_type: string): Color;
    has_color(name: string, theme_type: string): boolean;
    rename_color(old_name: string, name: string, theme_type: string): void;
    clear_color(name: string, theme_type: string): void;
    get_color_list(theme_type: string): string[];
    get_color_types(): string[];
    set_constant(name: string, theme_type: string, constant: number): void;
    get_constant(name: string, theme_type: string): number;
    has_constant(name: string, theme_type: string): boolean;
    rename_constant(old_name: string, name: string, theme_type: string): void;
    clear_constant(name: string, theme_type: string): void;
    get_constant_list(theme_type: string): string[];
    get_constant_types(): string[];
    set_default_font(font: Font): void;
    get_default_font(): Font;
    has_default_font(): boolean;
    set_theme_item(data_type: number, name: string, theme_type: string, value: any): void;
    get_theme_item(data_type: number, name: string, theme_type: string): any;
    has_theme_item(data_type: number, name: string, theme_type: string): boolean;
    rename_theme_item(data_type: number, old_name: string, name: string, theme_type: string): void;
    clear_theme_item(data_type: number, name: string, theme_type: string): void;
    get_theme_item_list(data_type: number, theme_type: string): string[];
    get_theme_item_types(data_type: number): string[];
    set_type_variation(theme_type: string, base_type: string): void;
    is_type_variation(theme_type: string, base_type: string): boolean;
    clear_type_variation(theme_type: string): void;
    get_type_variation_base(theme_type: string): string;
    get_type_variation_list(base_type: string): string[];
    add_type(theme_type: string): void;
    remove_type(theme_type: string): void;
    get_type_list(theme_type: string): string[];
    _emit_theme_changed(notify_list_changed?: boolean): void;
    copy_default_theme(): void;
    copy_theme(other: Theme): void;
    merge_with(other: Theme): void;
    clear(): void;
    default_font: Font;
    static readonly DATA_TYPE_COLOR: number;
    static readonly DATA_TYPE_CONSTANT: number;
    static readonly DATA_TYPE_FONT: number;
    static readonly DATA_TYPE_ICON: number;
    static readonly DATA_TYPE_STYLEBOX: number;
    static readonly DATA_TYPE_MAX: number;
    static readonly DataType: { readonly DATA_TYPE_COLOR: number; readonly DATA_TYPE_CONSTANT: number; readonly DATA_TYPE_FONT: number; readonly DATA_TYPE_ICON: number; readonly DATA_TYPE_STYLEBOX: number; readonly DATA_TYPE_MAX: number };
}

declare class InstancePlaceholder extends Node {
    static new(): InstancePlaceholder;
    get_stored_values(with_order?: boolean): Record<string, any>;
    create_instance(replace?: boolean, custom_scene?: PackedScene): Node;
    replace_by_instance(custom_scene?: PackedScene): void;
    get_instance_path(): string;
}

declare class Node2D extends CanvasItem {
    static new(): Node2D;
    set_position(position: Vector2): void;
    set_rotation(radians: number): void;
    set_rotation_degrees(degrees: number): void;
    set_scale(scale: Vector2): void;
    get_position(): Vector2;
    get_rotation(): number;
    get_rotation_degrees(): number;
    get_scale(): Vector2;
    rotate(radians: number): void;
    move_local_x(delta: number, scaled?: boolean): void;
    move_local_y(delta: number, scaled?: boolean): void;
    translate(offset: Vector2): void;
    global_translate(offset: Vector2): void;
    apply_scale(ratio: Vector2): void;
    set_global_position(position: Vector2): void;
    get_global_position(): Vector2;
    set_global_rotation(radians: number): void;
    get_global_rotation(): number;
    set_global_rotation_degrees(degrees: number): void;
    get_global_rotation_degrees(): number;
    set_global_scale(scale: Vector2): void;
    get_global_scale(): Vector2;
    set_transform(xform: Transform2D): void;
    set_global_transform(xform: Transform2D): void;
    look_at(point: Vector2): void;
    get_angle_to(point: Vector2): number;
    to_local(global_point: Vector2): Vector2;
    to_global(local_point: Vector2): Vector2;
    set_z_index(z_index: number): void;
    get_z_index(): number;
    set_z_as_relative(enable: boolean): void;
    is_z_relative(): boolean;
    get_relative_transform_to_parent(parent: Node): Transform2D;
    position: Vector2;
    rotation: number;
    rotation_degrees: number;
    scale: Vector2;
    transform: Transform2D;
    global_position: Vector2;
    global_rotation: number;
    global_rotation_degrees: number;
    global_scale: Vector2;
    global_transform: Transform2D;
    z_index: number;
    z_as_relative: boolean;
}

declare class ViewportTexture extends Texture {
    static new(): ViewportTexture;
    set_viewport_path_in_scene(path: NodePath | string): void;
    get_viewport_path_in_scene(): NodePath;
    viewport_path: NodePath | string;
}

declare class HTTPRequest extends Node {
    static new(): HTTPRequest;
    request_raw(url: string, custom_headers?: string[], ssl_validate_domain?: boolean, method?: number, request_data_raw?: Uint8Array): number;
    request(url: string, custom_headers?: string[], ssl_validate_domain?: boolean, method?: number, request_data?: string): number;
    cancel_request(): void;
    get_http_client_status(): number;
    set_use_threads(enable: boolean): void;
    is_using_threads(): boolean;
    set_body_size_limit(bytes: number): void;
    get_body_size_limit(): number;
    set_max_redirects(amount: number): void;
    get_max_redirects(): number;
    set_download_file(path: string): void;
    get_download_file(): string;
    get_downloaded_bytes(): number;
    get_body_size(): number;
    _redirect_request(arg0: string): void;
    _request_done(arg0: number, arg1: number, arg2: string[], arg3: Uint8Array): void;
    set_timeout(timeout: number): void;
    get_timeout(): number;
    set_download_chunk_size(chunk_size: number): void;
    get_download_chunk_size(): number;
    set_http_proxy(host: string, port: number): void;
    set_https_proxy(host: string, port: number): void;
    _timeout(): void;
    download_file: string;
    download_chunk_size: number;
    use_threads: boolean;
    body_size_limit: number;
    max_redirects: number;
    timeout: number;
    static readonly RESULT_SUCCESS: number;
    static readonly RESULT_CHUNKED_BODY_SIZE_MISMATCH: number;
    static readonly RESULT_CANT_CONNECT: number;
    static readonly RESULT_CANT_RESOLVE: number;
    static readonly RESULT_CONNECTION_ERROR: number;
    static readonly RESULT_SSL_HANDSHAKE_ERROR: number;
    static readonly RESULT_NO_RESPONSE: number;
    static readonly RESULT_BODY_SIZE_LIMIT_EXCEEDED: number;
    static readonly RESULT_REQUEST_FAILED: number;
    static readonly RESULT_DOWNLOAD_FILE_CANT_OPEN: number;
    static readonly RESULT_DOWNLOAD_FILE_WRITE_ERROR: number;
    static readonly RESULT_REDIRECT_LIMIT_REACHED: number;
    static readonly RESULT_TIMEOUT: number;
    static readonly Result: { readonly RESULT_SUCCESS: number; readonly RESULT_CHUNKED_BODY_SIZE_MISMATCH: number; readonly RESULT_CANT_CONNECT: number; readonly RESULT_CANT_RESOLVE: number; readonly RESULT_CONNECTION_ERROR: number; readonly RESULT_SSL_HANDSHAKE_ERROR: number; readonly RESULT_NO_RESPONSE: number; readonly RESULT_BODY_SIZE_LIMIT_EXCEEDED: number; readonly RESULT_REQUEST_FAILED: number; readonly RESULT_DOWNLOAD_FILE_CANT_OPEN: number; readonly RESULT_DOWNLOAD_FILE_WRITE_ERROR: number; readonly RESULT_REDIRECT_LIMIT_REACHED: number; readonly RESULT_TIMEOUT: number };
}

declare class ResourcePreloader extends Node {
    static new(): ResourcePreloader;
    _set_resources(arg0: any[]): void;
    _get_resources(): any[];
    add_resource(name: string, resource: Resource): void;
    remove_resource(name: string): void;
    rename_resource(name: string, newname: string): void;
    has_resource(name: string): boolean;
    get_resource(name: string): Resource;
    get_resource_list(): string[];
    resources: any[];
}

declare class ButtonGroup extends Resource {
    static new(): ButtonGroup;
    get_pressed_button(): BaseButton;
    get_buttons(): any[];
}

declare class ShortCut extends Resource {
    static new(): ShortCut;
    set_shortcut(event: InputEvent): void;
    get_shortcut(): InputEvent;
    is_valid(): boolean;
    is_shortcut(event: InputEvent): boolean;
    get_as_text(): string;
    shortcut: InputEvent;
}

declare class CanvasModulate extends Node2D {
    static new(): CanvasModulate;
    set_color(color: Color): void;
    get_color(): Color;
    color: Color;
}

declare class Label extends Control {
    static new(): Label;
    set_align(align: number): void;
    get_align(): number;
    set_valign(valign: number): void;
    get_valign(): number;
    set_text(text: string): void;
    get_text(): string;
    set_autowrap(enable: boolean): void;
    has_autowrap(): boolean;
    set_clip_text(enable: boolean): void;
    is_clipping_text(): boolean;
    set_uppercase(enable: boolean): void;
    is_uppercase(): boolean;
    get_line_height(): number;
    get_line_count(): number;
    get_visible_line_count(): number;
    get_total_character_count(): number;
    set_visible_characters(amount: number): void;
    get_visible_characters(): number;
    set_percent_visible(percent_visible: number): void;
    get_percent_visible(): number;
    set_lines_skipped(lines_skipped: number): void;
    get_lines_skipped(): number;
    set_max_lines_visible(lines_visible: number): void;
    get_max_lines_visible(): number;
    text: string;
    align: number;
    valign: number;
    autowrap: boolean;
    clip_text: boolean;
    uppercase: boolean;
    visible_characters: number;
    percent_visible: number;
    lines_skipped: number;
    max_lines_visible: number;
    static readonly ALIGN_LEFT: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_RIGHT: number;
    static readonly ALIGN_FILL: number;
    static readonly VALIGN_TOP: number;
    static readonly VALIGN_CENTER: number;
    static readonly VALIGN_BOTTOM: number;
    static readonly VALIGN_FILL: number;
    static readonly Align: { readonly ALIGN_LEFT: number; readonly ALIGN_CENTER: number; readonly ALIGN_RIGHT: number; readonly ALIGN_FILL: number };
    static readonly VAlign: { readonly VALIGN_TOP: number; readonly VALIGN_CENTER: number; readonly VALIGN_BOTTOM: number; readonly VALIGN_FILL: number };
}

declare class Tree extends Control {
    static new(): Tree;
    _range_click_timeout(): void;
    _gui_input(arg0: InputEvent): void;
    _popup_select(arg0: number): void;
    _text_editor_enter(arg0: string): void;
    _text_editor_modal_close(): void;
    _value_editor_changed(arg0: number): void;
    _scroll_moved(arg0: number): void;
    clear(): void;
    create_item(parent?: GodotObject, idx?: number): TreeItem;
    get_root(): TreeItem;
    set_column_min_width(column: number, min_width: number): void;
    set_column_expand(column: number, expand: boolean): void;
    get_column_width(column: number): number;
    set_hide_root(enable: boolean): void;
    is_root_hidden(): boolean;
    get_next_selected(from: GodotObject): TreeItem;
    get_selected(): TreeItem;
    set_selected(item: GodotObject, column: number): void;
    get_selected_column(): number;
    get_pressed_button(): number;
    set_select_mode(mode: number): void;
    get_select_mode(): number;
    set_columns(amount: number): void;
    get_columns(): number;
    get_edited(): TreeItem;
    get_edited_column(): number;
    edit_selected(): boolean;
    get_custom_popup_rect(): Rect2;
    get_item_area_rect(item: GodotObject, column?: number): Rect2;
    get_item_at_position(position: Vector2): TreeItem;
    get_column_at_position(position: Vector2): number;
    get_drop_section_at_position(position: Vector2): number;
    get_button_id_at_position(position: Vector2): number;
    ensure_cursor_is_visible(): void;
    set_column_titles_visible(visible: boolean): void;
    are_column_titles_visible(): boolean;
    set_column_title(column: number, title: string): void;
    get_column_title(column: number): string;
    get_scroll(): Vector2;
    scroll_to_item(item: GodotObject): void;
    set_hide_folding(hide: boolean): void;
    is_folding_hidden(): boolean;
    set_drop_mode_flags(flags: number): void;
    get_drop_mode_flags(): number;
    set_allow_rmb_select(allow: boolean): void;
    get_allow_rmb_select(): boolean;
    set_allow_reselect(allow: boolean): void;
    get_allow_reselect(): boolean;
    set_allow_search(allow: boolean): void;
    get_allow_search(): boolean;
    columns: number;
    column_titles_visible: boolean;
    allow_reselect: boolean;
    allow_rmb_select: boolean;
    allow_search: boolean;
    hide_folding: boolean;
    hide_root: boolean;
    drop_mode_flags: number;
    select_mode: number;
    static readonly SELECT_SINGLE: number;
    static readonly SELECT_ROW: number;
    static readonly SELECT_MULTI: number;
    static readonly DROP_MODE_DISABLED: number;
    static readonly DROP_MODE_ON_ITEM: number;
    static readonly DROP_MODE_INBETWEEN: number;
    static readonly SelectMode: { readonly SELECT_SINGLE: number; readonly SELECT_ROW: number; readonly SELECT_MULTI: number };
    static readonly DropModeFlags: { readonly DROP_MODE_DISABLED: number; readonly DROP_MODE_ON_ITEM: number; readonly DROP_MODE_INBETWEEN: number };
}

declare class TreeItem extends GodotObject {
    static new(): TreeItem;
    set_cell_mode(column: number, mode: number): void;
    get_cell_mode(column: number): number;
    set_checked(column: number, checked: boolean): void;
    is_checked(column: number): boolean;
    set_text(column: number, text: string): void;
    get_text(column: number): string;
    set_suffix(column: number, text: string): void;
    get_suffix(column: number): string;
    set_icon(column: number, texture: Texture): void;
    get_icon(column: number): Texture;
    set_icon_region(column: number, region: Rect2): void;
    get_icon_region(column: number): Rect2;
    set_icon_max_width(column: number, width: number): void;
    get_icon_max_width(column: number): number;
    set_icon_modulate(column: number, modulate: Color): void;
    get_icon_modulate(column: number): Color;
    set_range(column: number, value: number): void;
    get_range(column: number): number;
    set_range_config(column: number, min: number, max: number, step: number, expr?: boolean): void;
    get_range_config(column: number): Record<string, any>;
    set_metadata(column: number, meta: any): void;
    get_metadata(column: number): any;
    set_custom_draw(column: number, object: GodotObject, callback: string): void;
    set_collapsed(enable: boolean): void;
    is_collapsed(): boolean;
    set_custom_minimum_height(height: number): void;
    get_custom_minimum_height(): number;
    get_next(): TreeItem;
    get_prev(): TreeItem;
    get_parent(): TreeItem;
    get_children(): TreeItem;
    get_next_visible(wrap?: boolean): TreeItem;
    get_prev_visible(wrap?: boolean): TreeItem;
    remove_child(child: GodotObject): void;
    set_selectable(column: number, selectable: boolean): void;
    is_selectable(column: number): boolean;
    is_selected(column: number): boolean;
    select(column: number): void;
    deselect(column: number): void;
    set_editable(column: number, enabled: boolean): void;
    is_editable(column: number): boolean;
    set_custom_color(column: number, color: Color): void;
    clear_custom_color(column: number): void;
    get_custom_color(column: number): Color;
    set_custom_bg_color(column: number, color: Color, just_outline?: boolean): void;
    clear_custom_bg_color(column: number): void;
    get_custom_bg_color(column: number): Color;
    set_custom_as_button(column: number, enable: boolean): void;
    is_custom_set_as_button(column: number): boolean;
    add_button(column: number, button: Texture, id?: number, disabled?: boolean, tooltip?: string): void;
    get_button_count(column: number): number;
    get_button_tooltip(column: number, button_idx: number): string;
    get_button_id(column: number, button_idx: number): number;
    get_button_by_id(column: number, id: number): number;
    get_button(column: number, button_idx: number): Texture;
    set_button(column: number, button_idx: number, button: Texture): void;
    erase_button(column: number, button_idx: number): void;
    set_button_disabled(column: number, button_idx: number, disabled: boolean): void;
    is_button_disabled(column: number, button_idx: number): boolean;
    set_expand_right(column: number, enable: boolean): void;
    get_expand_right(column: number): boolean;
    set_tooltip(column: number, tooltip: string): void;
    get_tooltip(column: number): string;
    set_text_align(column: number, text_align: number): void;
    get_text_align(column: number): number;
    move_to_top(): void;
    move_to_bottom(): void;
    set_disable_folding(disable: boolean): void;
    is_folding_disabled(): boolean;
    call_recursive(method: string, ...args: any[]): any;
    collapsed: boolean;
    disable_folding: boolean;
    custom_minimum_height: number;
    static readonly CELL_MODE_STRING: number;
    static readonly CELL_MODE_CHECK: number;
    static readonly CELL_MODE_RANGE: number;
    static readonly CELL_MODE_ICON: number;
    static readonly CELL_MODE_CUSTOM: number;
    static readonly ALIGN_LEFT: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_RIGHT: number;
    static readonly TreeCellMode: { readonly CELL_MODE_STRING: number; readonly CELL_MODE_CHECK: number; readonly CELL_MODE_RANGE: number; readonly CELL_MODE_ICON: number; readonly CELL_MODE_CUSTOM: number };
    static readonly TextAlign: { readonly ALIGN_LEFT: number; readonly ALIGN_CENTER: number; readonly ALIGN_RIGHT: number };
}

declare class TextEdit extends Control {
    static new(): TextEdit;
    _gui_input(arg0: InputEvent): void;
    _scroll_moved(arg0: number): void;
    _cursor_changed_emit(): void;
    _text_changed_emit(): void;
    _push_current_op(): void;
    _click_selection_held(): void;
    _toggle_draw_caret(): void;
    _v_scroll_input(): void;
    _update_wrap_at(): void;
    set_text(text: string): void;
    insert_text_at_cursor(text: string): void;
    get_line_count(): number;
    get_text(): string;
    get_line(line: number): string;
    set_line(line: number, new_text: string): void;
    get_line_wrapped_text(line: number): string[];
    get_line_width(line: number, wrap_index?: number): number;
    get_line_height(): number;
    is_line_wrapped(line: number): boolean;
    get_line_wrap_count(line: number): number;
    center_viewport_to_cursor(): void;
    cursor_set_column(column: number, adjust_viewport?: boolean): void;
    cursor_set_line(line: number, adjust_viewport?: boolean, can_be_hidden?: boolean, wrap_index?: number): void;
    cursor_get_column(): number;
    cursor_get_line(): number;
    cursor_set_blink_enabled(enable: boolean): void;
    cursor_get_blink_enabled(): boolean;
    cursor_set_blink_speed(blink_speed: number): void;
    cursor_get_blink_speed(): number;
    cursor_set_block_mode(enable: boolean): void;
    cursor_is_block_mode(): boolean;
    set_right_click_moves_caret(enable: boolean): void;
    is_right_click_moving_caret(): boolean;
    get_pos_at_line_column(line: number, column: number): Vector2;
    get_rect_at_line_column(line: number, column: number): Rect2;
    get_line_column_at_pos(position: Vector2): Vector2;
    set_readonly(enable: boolean): void;
    is_readonly(): boolean;
    set_wrap_enabled(enable: boolean): void;
    is_wrap_enabled(): boolean;
    set_context_menu_enabled(enable: boolean): void;
    is_context_menu_enabled(): boolean;
    set_shortcut_keys_enabled(enable: boolean): void;
    is_shortcut_keys_enabled(): boolean;
    set_virtual_keyboard_enabled(enable: boolean): void;
    is_virtual_keyboard_enabled(): boolean;
    set_middle_mouse_paste_enabled(enable: boolean): void;
    is_middle_mouse_paste_enabled(): boolean;
    set_selecting_enabled(enable: boolean): void;
    is_selecting_enabled(): boolean;
    set_deselect_on_focus_loss_enabled(enable: boolean): void;
    is_deselect_on_focus_loss_enabled(): boolean;
    set_drag_and_drop_selection_enabled(enable: boolean): void;
    is_drag_and_drop_selection_enabled(): boolean;
    is_line_set_as_safe(line: number): boolean;
    set_line_as_safe(line: number, safe: boolean): void;
    is_line_set_as_bookmark(line: number): boolean;
    set_line_as_bookmark(line: number, bookmark: boolean): void;
    set_line_as_breakpoint(line: number, breakpoint: boolean): void;
    is_line_set_as_breakpoint(line: number): boolean;
    cut(): void;
    copy(): void;
    paste(): void;
    select(from_line: number, from_column: number, to_line: number, to_column: number): void;
    select_all(): void;
    deselect(): void;
    is_selection_active(): boolean;
    get_selection_from_line(): number;
    get_selection_from_column(): number;
    get_selection_to_line(): number;
    get_selection_to_column(): number;
    get_selection_text(): string;
    is_mouse_over_selection(edges: boolean): boolean;
    get_word_under_cursor(): string;
    search(key: string, flags: number, from_line: number, from_column: number): Int32Array;
    has_undo(): boolean;
    has_redo(): boolean;
    undo(): void;
    redo(): void;
    clear_undo_history(): void;
    set_show_line_numbers(enable: boolean): void;
    is_show_line_numbers_enabled(): boolean;
    set_draw_tabs(enable: boolean): void;
    is_drawing_tabs(): boolean;
    set_draw_spaces(enable: boolean): void;
    is_drawing_spaces(): boolean;
    set_bookmark_gutter_enabled(enable: boolean): void;
    is_bookmark_gutter_enabled(): boolean;
    set_breakpoint_gutter_enabled(enable: boolean): void;
    is_breakpoint_gutter_enabled(): boolean;
    set_draw_fold_gutter(enable: boolean): void;
    is_drawing_fold_gutter(): boolean;
    get_total_gutter_width(): number;
    get_visible_rows(): number;
    get_total_visible_rows(): number;
    set_hiding_enabled(enable: boolean): void;
    is_hiding_enabled(): boolean;
    set_line_as_hidden(line: number, enable: boolean): void;
    is_line_hidden(line: number): boolean;
    fold_all_lines(): void;
    unhide_all_lines(): void;
    fold_line(line: number): void;
    unfold_line(line: number): void;
    toggle_fold_line(line: number): void;
    can_fold(line: number): boolean;
    is_folded(line: number): boolean;
    set_highlight_all_occurrences(enable: boolean): void;
    is_highlight_all_occurrences_enabled(): boolean;
    set_override_selected_font_color(override: boolean): void;
    is_overriding_selected_font_color(): boolean;
    set_syntax_coloring(enable: boolean): void;
    is_syntax_coloring_enabled(): boolean;
    set_highlight_current_line(enabled: boolean): void;
    is_highlight_current_line_enabled(): boolean;
    set_smooth_scroll_enable(enable: boolean): void;
    is_smooth_scroll_enabled(): boolean;
    set_v_scroll_speed(speed: number): void;
    get_v_scroll_speed(): number;
    set_v_scroll(value: number): void;
    get_v_scroll(): number;
    set_h_scroll(value: number): void;
    get_h_scroll(): number;
    add_keyword_color(keyword: string, color: Color): void;
    has_keyword_color(keyword: string): boolean;
    get_keyword_color(keyword: string): Color;
    add_color_region(begin_key: string, end_key: string, color: Color, line_only?: boolean): void;
    clear_colors(): void;
    menu_option(option: number): void;
    get_menu(): PopupMenu;
    get_breakpoints(): any[];
    remove_breakpoints(): void;
    draw_minimap(draw: boolean): void;
    is_drawing_minimap(): boolean;
    set_minimap_width(width: number): void;
    get_minimap_width(): number;
    text: string;
    readonly: boolean;
    highlight_current_line: boolean;
    syntax_highlighting: boolean;
    show_line_numbers: boolean;
    draw_tabs: boolean;
    draw_spaces: boolean;
    bookmark_gutter: boolean;
    breakpoint_gutter: boolean;
    fold_gutter: boolean;
    highlight_all_occurrences: boolean;
    override_selected_font_color: boolean;
    context_menu_enabled: boolean;
    shortcut_keys_enabled: boolean;
    virtual_keyboard_enabled: boolean;
    middle_mouse_paste_enabled: boolean;
    selecting_enabled: boolean;
    deselect_on_focus_loss_enabled: boolean;
    drag_and_drop_selection_enabled: boolean;
    smooth_scrolling: boolean;
    v_scroll_speed: number;
    hiding_enabled: boolean;
    wrap_enabled: boolean;
    scroll_vertical: number;
    scroll_horizontal: number;
    minimap_draw: boolean;
    minimap_width: number;
    caret_block_mode: boolean;
    caret_blink: boolean;
    caret_blink_speed: number;
    caret_moving_by_right_click: boolean;
    static readonly SEARCH_MATCH_CASE: number;
    static readonly SEARCH_WHOLE_WORDS: number;
    static readonly SEARCH_BACKWARDS: number;
    static readonly SEARCH_RESULT_COLUMN: number;
    static readonly SEARCH_RESULT_LINE: number;
    static readonly MENU_CUT: number;
    static readonly MENU_COPY: number;
    static readonly MENU_PASTE: number;
    static readonly MENU_CLEAR: number;
    static readonly MENU_SELECT_ALL: number;
    static readonly MENU_UNDO: number;
    static readonly MENU_REDO: number;
    static readonly MENU_MAX: number;
    static readonly SearchFlags: { readonly SEARCH_MATCH_CASE: number; readonly SEARCH_WHOLE_WORDS: number; readonly SEARCH_BACKWARDS: number };
    static readonly SearchResult: { readonly SEARCH_RESULT_COLUMN: number; readonly SEARCH_RESULT_LINE: number };
    static readonly MenuItems: { readonly MENU_CUT: number; readonly MENU_COPY: number; readonly MENU_PASTE: number; readonly MENU_CLEAR: number; readonly MENU_SELECT_ALL: number; readonly MENU_UNDO: number; readonly MENU_REDO: number; readonly MENU_MAX: number };
}

declare class OptionButton extends Button {
    static new(): OptionButton;
    _selected(arg0: number): void;
    _focused(arg0: number): void;
    add_item(label: string, id?: number): void;
    add_icon_item(texture: Texture, label: string, id?: number): void;
    set_item_text(idx: number, text: string): void;
    set_item_icon(idx: number, texture: Texture): void;
    set_item_disabled(idx: number, disabled: boolean): void;
    set_item_id(idx: number, id: number): void;
    set_item_metadata(idx: number, metadata: any): void;
    set_item_tooltip(idx: number, tooltip: string): void;
    get_item_text(idx: number): string;
    get_item_icon(idx: number): Texture;
    get_item_id(idx: number): number;
    get_item_index(id: number): number;
    get_item_metadata(idx: number): any;
    get_item_tooltip(idx: number): string;
    is_item_disabled(idx: number): boolean;
    get_item_count(): number;
    add_separator(): void;
    clear(): void;
    select(idx: number): void;
    get_selected(): number;
    get_selected_id(): number;
    get_selected_metadata(): any;
    remove_item(idx: number): void;
    _select_int(arg0: number): void;
    get_popup(): PopupMenu;
    _set_items(arg0: any[]): void;
    _get_items(): any[];
    items: any[];
    selected: number;
}

declare class SpinBox extends Range {
    static new(): SpinBox;
    _gui_input(arg0: InputEvent): void;
    _text_entered(arg0: string): void;
    set_align(align: number): void;
    get_align(): number;
    set_suffix(suffix: string): void;
    get_suffix(): string;
    set_prefix(prefix: string): void;
    get_prefix(): string;
    set_editable(enabled: boolean): void;
    is_editable(): boolean;
    set_custom_arrow_step(arrow_step: number): void;
    get_custom_arrow_step(): number;
    apply(): void;
    _line_edit_focus_enter(): void;
    _line_edit_focus_exit(): void;
    get_line_edit(): LineEdit;
    _line_edit_input(arg0: InputEvent): void;
    _range_click_timeout(): void;
    align: number;
    editable: boolean;
    prefix: string;
    suffix: string;
    custom_arrow_step: number;
}

declare class ColorPicker extends BoxContainer {
    static new(): ColorPicker;
    set_pick_color(color: Color): void;
    get_pick_color(): Color;
    set_hsv_mode(mode: boolean): void;
    is_hsv_mode(): boolean;
    set_raw_mode(mode: boolean): void;
    is_raw_mode(): boolean;
    set_deferred_mode(mode: boolean): void;
    is_deferred_mode(): boolean;
    set_edit_alpha(show: boolean): void;
    is_editing_alpha(): boolean;
    set_presets_enabled(enabled: boolean): void;
    are_presets_enabled(): boolean;
    set_presets_visible(visible: boolean): void;
    are_presets_visible(): boolean;
    add_preset(color: Color): void;
    erase_preset(color: Color): void;
    get_presets(): Color[];
    _value_changed(arg0: number): void;
    _html_entered(arg0: string): void;
    _text_type_toggled(): void;
    _add_preset_pressed(): void;
    _screen_pick_pressed(): void;
    _sample_input(arg0: InputEvent): void;
    _sample_draw(): void;
    _update_presets(): void;
    _hsv_draw(arg0: number, arg1: Control): void;
    _uv_input(arg0: InputEvent): void;
    _w_input(arg0: InputEvent): void;
    _preset_input(arg0: InputEvent, arg1: Color): void;
    _screen_input(arg0: InputEvent): void;
    _focus_enter(): void;
    _focus_exit(): void;
    _html_focus_exit(): void;
    color: Color;
    edit_alpha: boolean;
    hsv_mode: boolean;
    raw_mode: boolean;
    deferred_mode: boolean;
    presets_enabled: boolean;
    presets_visible: boolean;
}

declare class ColorPickerButton extends Button {
    static new(): ColorPickerButton;
    set_pick_color(color: Color): void;
    get_pick_color(): Color;
    get_picker(): ColorPicker;
    get_popup(): PopupPanel;
    set_edit_alpha(show: boolean): void;
    is_editing_alpha(): boolean;
    _about_to_show(): void;
    _color_changed(arg0: Color): void;
    _modal_closed(): void;
    color: Color;
    edit_alpha: boolean;
}

declare class RichTextLabel extends Control {
    static new(): RichTextLabel;
    _gui_input(arg0: InputEvent): void;
    _scroll_changed(arg0: number): void;
    get_text(): string;
    add_text(text: string): void;
    set_text(text: string): void;
    add_image(image: Texture, width?: number, height?: number, align?: number): void;
    newline(): void;
    remove_line(line: number): boolean;
    push_font(font: Font): void;
    push_normal(): void;
    push_bold(): void;
    push_bold_italics(): void;
    push_italics(): void;
    push_mono(): void;
    push_color(color: Color): void;
    push_align(align: number): void;
    push_indent(level: number): void;
    push_list(type: number): void;
    push_meta(data: any): void;
    push_underline(): void;
    push_strikethrough(): void;
    push_table(columns: number): void;
    set_table_column_expand(column: number, expand: boolean, ratio: number): void;
    push_cell(): void;
    pop(): void;
    clear(): void;
    get_selected_text(): string;
    deselect(): void;
    set_meta_underline(enable: boolean): void;
    is_meta_underlined(): boolean;
    set_override_selected_font_color(override: boolean): void;
    is_overriding_selected_font_color(): boolean;
    set_scroll_active(active: boolean): void;
    is_scroll_active(): boolean;
    set_scroll_follow(follow: boolean): void;
    is_scroll_following(): boolean;
    get_v_scroll(): VScrollBar;
    scroll_to_line(line: number): void;
    set_tab_size(spaces: number): void;
    get_tab_size(): number;
    set_fit_content_height(enabled: boolean): void;
    is_fit_content_height_enabled(): boolean;
    set_selection_enabled(enabled: boolean): void;
    is_selection_enabled(): boolean;
    set_deselect_on_focus_loss_enabled(enable: boolean): void;
    is_deselect_on_focus_loss_enabled(): boolean;
    parse_bbcode(bbcode: string): number;
    append_bbcode(bbcode: string): number;
    set_bbcode(text: string): void;
    get_bbcode(): string;
    set_visible_characters(amount: number): void;
    get_visible_characters(): number;
    set_percent_visible(percent_visible: number): void;
    get_percent_visible(): number;
    get_total_character_count(): number;
    set_use_bbcode(enable: boolean): void;
    is_using_bbcode(): boolean;
    get_line_count(): number;
    get_visible_line_count(): number;
    get_content_height(): number;
    parse_expressions_for_values(expressions: string[]): Record<string, any>;
    set_effects(effects: any[]): void;
    get_effects(): any[];
    install_effect(effect: any): void;
    _invalidate_fonts(): void;
    bbcode_enabled: boolean;
    bbcode_text: string;
    visible_characters: number;
    percent_visible: number;
    meta_underlined: boolean;
    tab_size: number;
    text: string;
    fit_content_height: boolean;
    scroll_active: boolean;
    scroll_following: boolean;
    selection_enabled: boolean;
    override_selected_font_color: boolean;
    deselect_on_focus_loss_enabled: boolean;
    custom_effects: any[];
    static readonly ALIGN_LEFT: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_RIGHT: number;
    static readonly ALIGN_FILL: number;
    static readonly INLINE_ALIGN_TOP: number;
    static readonly INLINE_ALIGN_CENTER: number;
    static readonly INLINE_ALIGN_BASELINE: number;
    static readonly INLINE_ALIGN_BOTTOM: number;
    static readonly LIST_NUMBERS: number;
    static readonly LIST_LETTERS: number;
    static readonly LIST_DOTS: number;
    static readonly ITEM_FRAME: number;
    static readonly ITEM_TEXT: number;
    static readonly ITEM_IMAGE: number;
    static readonly ITEM_NEWLINE: number;
    static readonly ITEM_FONT: number;
    static readonly ITEM_COLOR: number;
    static readonly ITEM_UNDERLINE: number;
    static readonly ITEM_STRIKETHROUGH: number;
    static readonly ITEM_ALIGN: number;
    static readonly ITEM_INDENT: number;
    static readonly ITEM_LIST: number;
    static readonly ITEM_TABLE: number;
    static readonly ITEM_FADE: number;
    static readonly ITEM_SHAKE: number;
    static readonly ITEM_WAVE: number;
    static readonly ITEM_TORNADO: number;
    static readonly ITEM_RAINBOW: number;
    static readonly ITEM_CUSTOMFX: number;
    static readonly ITEM_META: number;
    static readonly Align: { readonly ALIGN_LEFT: number; readonly ALIGN_CENTER: number; readonly ALIGN_RIGHT: number; readonly ALIGN_FILL: number };
    static readonly ListType: { readonly LIST_NUMBERS: number; readonly LIST_LETTERS: number; readonly LIST_DOTS: number };
    static readonly ItemType: { readonly ITEM_FRAME: number; readonly ITEM_TEXT: number; readonly ITEM_IMAGE: number; readonly ITEM_NEWLINE: number; readonly ITEM_FONT: number; readonly ITEM_COLOR: number; readonly ITEM_UNDERLINE: number; readonly ITEM_STRIKETHROUGH: number; readonly ITEM_ALIGN: number; readonly ITEM_INDENT: number; readonly ITEM_LIST: number; readonly ITEM_TABLE: number; readonly ITEM_FADE: number; readonly ITEM_SHAKE: number; readonly ITEM_WAVE: number; readonly ITEM_TORNADO: number; readonly ITEM_RAINBOW: number; readonly ITEM_CUSTOMFX: number; readonly ITEM_META: number };
    static readonly InlineAlign: { readonly INLINE_ALIGN_TOP: number; readonly INLINE_ALIGN_CENTER: number; readonly INLINE_ALIGN_BASELINE: number; readonly INLINE_ALIGN_BOTTOM: number };
}

declare class CharFXTransform extends Reference {
    static new(): CharFXTransform;
    get_relative_index(): number;
    set_relative_index(index: number): void;
    get_absolute_index(): number;
    set_absolute_index(index: number): void;
    get_elapsed_time(): number;
    set_elapsed_time(time: number): void;
    is_visible(): boolean;
    set_visibility(visibility: boolean): void;
    get_offset(): Vector2;
    set_offset(offset: Vector2): void;
    get_color(): Color;
    set_color(color: Color): void;
    get_environment(): Record<string, any>;
    set_environment(environment: Record<string, any>): void;
    get_character(): number;
    set_character(character: number): void;
    relative_index: number;
    absolute_index: number;
    elapsed_time: number;
    visible: boolean;
    offset: Vector2;
    color: Color;
    env: Record<string, any>;
    character: number;
}

declare class RichTextEffect extends Resource {
    static new(): RichTextEffect;
}

declare class PopupDialog extends Popup {
    static new(): PopupDialog;
}

declare class MarginContainer extends Container {
    static new(): MarginContainer;
}

declare class ViewportContainer extends Container {
    static new(): ViewportContainer;
    _unhandled_input(event: InputEvent): void;
    _input(event: InputEvent): void;
    set_stretch(enable: boolean): void;
    is_stretch_enabled(): boolean;
    set_stretch_shrink(amount: number): void;
    get_stretch_shrink(): number;
    stretch: boolean;
    stretch_shrink: number;
}

declare class SplitContainer extends Container {
    static new(): SplitContainer;
    _gui_input(arg0: InputEvent): void;
    set_split_offset(offset: number): void;
    get_split_offset(): number;
    clamp_split_offset(): void;
    set_collapsed(collapsed: boolean): void;
    is_collapsed(): boolean;
    set_dragger_visibility(mode: number): void;
    get_dragger_visibility(): number;
    split_offset: number;
    collapsed: boolean;
    dragger_visibility: number;
    static readonly DRAGGER_VISIBLE: number;
    static readonly DRAGGER_HIDDEN: number;
    static readonly DRAGGER_HIDDEN_COLLAPSED: number;
    static readonly DraggerVisibility: { readonly DRAGGER_VISIBLE: number; readonly DRAGGER_HIDDEN: number; readonly DRAGGER_HIDDEN_COLLAPSED: number };
}

declare class HSplitContainer extends SplitContainer {
    static new(): HSplitContainer;
}

declare class VSplitContainer extends SplitContainer {
    static new(): VSplitContainer;
}

declare class GraphNode extends Container {
    static new(): GraphNode;
    set_title(title: string): void;
    get_title(): string;
    _gui_input(arg0: InputEvent): void;
    set_slot(idx: number, enable_left: boolean, type_left: number, color_left: Color, enable_right: boolean, type_right: number, color_right: Color, custom_left?: Texture, custom_right?: Texture): void;
    clear_slot(idx: number): void;
    clear_all_slots(): void;
    is_slot_enabled_left(idx: number): boolean;
    set_slot_enabled_left(idx: number, enable_left: boolean): void;
    set_slot_type_left(idx: number, type_left: number): void;
    get_slot_type_left(idx: number): number;
    set_slot_color_left(idx: number, color_left: Color): void;
    get_slot_color_left(idx: number): Color;
    is_slot_enabled_right(idx: number): boolean;
    set_slot_enabled_right(idx: number, enable_right: boolean): void;
    set_slot_type_right(idx: number, type_right: number): void;
    get_slot_type_right(idx: number): number;
    set_slot_color_right(idx: number, color_right: Color): void;
    get_slot_color_right(idx: number): Color;
    set_offset(offset: Vector2): void;
    get_offset(): Vector2;
    set_comment(comment: boolean): void;
    is_comment(): boolean;
    set_resizable(resizable: boolean): void;
    is_resizable(): boolean;
    set_selected(selected: boolean): void;
    is_selected(): boolean;
    get_connection_output_count(): number;
    get_connection_input_count(): number;
    get_connection_output_position(idx: number): Vector2;
    get_connection_output_type(idx: number): number;
    get_connection_output_color(idx: number): Color;
    get_connection_input_position(idx: number): Vector2;
    get_connection_input_type(idx: number): number;
    get_connection_input_color(idx: number): Color;
    set_show_close_button(show: boolean): void;
    is_close_button_visible(): boolean;
    set_overlay(overlay: number): void;
    get_overlay(): number;
    title: string;
    offset: Vector2;
    show_close: boolean;
    resizable: boolean;
    selected: boolean;
    comment: boolean;
    overlay: number;
    static readonly OVERLAY_DISABLED: number;
    static readonly OVERLAY_BREAKPOINT: number;
    static readonly OVERLAY_POSITION: number;
    static readonly Overlay: { readonly OVERLAY_DISABLED: number; readonly OVERLAY_BREAKPOINT: number; readonly OVERLAY_POSITION: number };
}

declare class GraphEdit extends Control {
    static new(): GraphEdit;
    connect_node(from: string, from_port: number, to: string, to_port: number): number;
    is_node_connected(from: string, from_port: number, to: string, to_port: number): boolean;
    disconnect_node(from: string, from_port: number, to: string, to_port: number): void;
    set_connection_activity(from: string, from_port: number, to: string, to_port: number, amount: number): void;
    get_connection_list(): any[];
    clear_connections(): void;
    get_scroll_ofs(): Vector2;
    set_scroll_ofs(ofs: Vector2): void;
    add_valid_right_disconnect_type(type: number): void;
    remove_valid_right_disconnect_type(type: number): void;
    add_valid_left_disconnect_type(type: number): void;
    remove_valid_left_disconnect_type(type: number): void;
    add_valid_connection_type(from_type: number, to_type: number): void;
    remove_valid_connection_type(from_type: number, to_type: number): void;
    is_valid_connection_type(from_type: number, to_type: number): boolean;
    set_zoom(p_zoom: number): void;
    get_zoom(): number;
    set_zoom_min(zoom_min: number): void;
    get_zoom_min(): number;
    set_zoom_max(zoom_max: number): void;
    get_zoom_max(): number;
    set_zoom_step(zoom_step: number): void;
    get_zoom_step(): number;
    set_show_zoom_label(enable: boolean): void;
    is_showing_zoom_label(): boolean;
    set_snap(pixels: number): void;
    get_snap(): number;
    set_use_snap(enable: boolean): void;
    is_using_snap(): boolean;
    set_minimap_size(p_size: Vector2): void;
    get_minimap_size(): Vector2;
    set_minimap_opacity(p_opacity: number): void;
    get_minimap_opacity(): number;
    set_minimap_enabled(enable: boolean): void;
    is_minimap_enabled(): boolean;
    _minimap_toggled(): void;
    _minimap_draw(): void;
    set_right_disconnects(enable: boolean): void;
    is_right_disconnects_enabled(): boolean;
    _graph_node_moved(arg0: Node): void;
    _graph_node_selected(arg0: Node): void;
    _graph_node_unselected(arg0: Node): void;
    _graph_node_raised(arg0: Node): void;
    _graph_node_slot_updated(arg0: number, arg1: Node): void;
    _top_layer_input(arg0: InputEvent): void;
    _top_layer_draw(): void;
    _scroll_moved(arg0: number): void;
    _zoom_minus(): void;
    _zoom_reset(): void;
    _zoom_plus(): void;
    _snap_toggled(): void;
    _snap_value_changed(arg0: number): void;
    _gui_input(arg0: InputEvent): void;
    _update_scroll_offset(): void;
    _connections_layer_draw(): void;
    get_zoom_hbox(): HBoxContainer;
    set_selected(node: Node): void;
    right_disconnects: boolean;
    scroll_offset: Vector2;
    snap_distance: number;
    use_snap: boolean;
    zoom: number;
    zoom_min: number;
    zoom_max: number;
    zoom_step: number;
    show_zoom_label: boolean;
    minimap_enabled: boolean;
    minimap_size: Vector2;
    minimap_opacity: number;
}

declare class Skin extends Resource {
    static new(): Skin;
    set_bind_count(bind_count: number): void;
    get_bind_count(): number;
    add_bind(bone: number, pose: Transform): void;
    set_bind_pose(bind_index: number, pose: Transform): void;
    get_bind_pose(bind_index: number): Transform;
    set_bind_name(bind_index: number, name: string): void;
    get_bind_name(bind_index: number): string;
    set_bind_bone(bind_index: number, bone: number): void;
    get_bind_bone(bind_index: number): number;
    clear_binds(): void;
}

declare class SkinReference extends Reference {
    static new(): SkinReference;
    _skin_changed(): void;
    get_skeleton(): RID;
    get_skin(): Skin;
}

declare class Spatial extends Node {
    static new(): Spatial;
    set_transform(local: Transform): void;
    get_transform(): Transform;
    set_translation(translation: Vector3): void;
    get_translation(): Vector3;
    set_rotation(euler: Vector3): void;
    get_rotation(): Vector3;
    set_rotation_degrees(euler_degrees: Vector3): void;
    get_rotation_degrees(): Vector3;
    set_scale(scale: Vector3): void;
    get_scale(): Vector3;
    set_global_transform(global: Transform): void;
    get_global_transform(): Transform;
    set_global_translation(translation: Vector3): void;
    get_global_translation(): Vector3;
    set_global_rotation(radians: Vector3): void;
    get_global_rotation(): Vector3;
    get_global_transform_interpolated(): Transform;
    get_parent_spatial(): Spatial;
    set_ignore_transform_notification(enabled: boolean): void;
    set_as_toplevel(enable: boolean): void;
    is_set_as_toplevel(): boolean;
    set_disable_scale(disable: boolean): void;
    is_scale_disabled(): boolean;
    get_world(): World;
    force_update_transform(): void;
    _update_gizmo(): void;
    update_gizmo(): void;
    set_gizmo(gizmo: SpatialGizmo): void;
    get_gizmo(): SpatialGizmo;
    set_visible(visible: boolean): void;
    is_visible(): boolean;
    is_visible_in_tree(): boolean;
    show(): void;
    hide(): void;
    set_notify_local_transform(enable: boolean): void;
    is_local_transform_notification_enabled(): boolean;
    set_notify_transform(enable: boolean): void;
    is_transform_notification_enabled(): boolean;
    rotate(axis: Vector3, angle: number): void;
    global_rotate(axis: Vector3, angle: number): void;
    global_scale(scale: Vector3): void;
    global_translate(offset: Vector3): void;
    rotate_object_local(axis: Vector3, angle: number): void;
    scale_object_local(scale: Vector3): void;
    translate_object_local(offset: Vector3): void;
    rotate_x(angle: number): void;
    rotate_y(angle: number): void;
    rotate_z(angle: number): void;
    translate(offset: Vector3): void;
    orthonormalize(): void;
    set_identity(): void;
    look_at(target: Vector3, up: Vector3): void;
    look_at_from_position(position: Vector3, target: Vector3, up: Vector3): void;
    set_merging_mode(mode: number): void;
    get_merging_mode(): number;
    set_lod_range(range: number): void;
    get_lod_range(): number;
    to_local(global_point: Vector3): Vector3;
    to_global(local_point: Vector3): Vector3;
    position: Vector3;
    translation: Vector3;
    rotation_degrees: Vector3;
    rotation: Vector3;
    scale: Vector3;
    global_transform: Transform;
    global_position: Vector3;
    global_translation: Vector3;
    global_rotation: Vector3;
    transform: Transform;
    visible: boolean;
    gizmo: SpatialGizmo;
    lod_range: number;
    merging_mode: number;
    static readonly NOTIFICATION_TRANSFORM_CHANGED: number;
    static readonly NOTIFICATION_ENTER_WORLD: number;
    static readonly NOTIFICATION_EXIT_WORLD: number;
    static readonly NOTIFICATION_VISIBILITY_CHANGED: number;
    static readonly NOTIFICATION_ENTER_GAMEPLAY: number;
    static readonly NOTIFICATION_EXIT_GAMEPLAY: number;
    static readonly MERGING_MODE_INHERIT: number;
    static readonly MERGING_MODE_OFF: number;
    static readonly MERGING_MODE_ON: number;
    static readonly MergingMode: { readonly MERGING_MODE_INHERIT: number; readonly MERGING_MODE_OFF: number; readonly MERGING_MODE_ON: number };
}

declare class SpatialGizmo extends Reference {
    static new(): SpatialGizmo;
}

declare class Skeleton extends Spatial {
    static new(): Skeleton;
    add_bone(name: string): void;
    find_bone(name: string): number;
    get_bone_name(bone_idx: number): string;
    set_bone_name(bone_idx: number, name: string): void;
    get_bone_parent(bone_idx: number): number;
    set_bone_parent(bone_idx: number, parent_idx: number): void;
    get_bone_count(): number;
    unparent_bone_and_rest(bone_idx: number): void;
    get_bone_rest(bone_idx: number): Transform;
    set_bone_rest(bone_idx: number, rest: Transform): void;
    register_skin(skin: Skin): SkinReference;
    localize_rests(): void;
    set_bone_disable_rest(bone_idx: number, disable: boolean): void;
    is_bone_rest_disabled(bone_idx: number): boolean;
    bind_child_node_to_bone(bone_idx: number, node: Node): void;
    unbind_child_node_from_bone(bone_idx: number, node: Node): void;
    get_bound_child_nodes_to_bone(bone_idx: number): any[];
    clear_bones(): void;
    get_bone_pose(bone_idx: number): Transform;
    set_bone_pose(bone_idx: number, pose: Transform): void;
    clear_bones_global_pose_override(): void;
    set_bone_global_pose_override(bone_idx: number, pose: Transform, amount: number, persistent?: boolean): void;
    get_bone_global_pose(bone_idx: number): Transform;
    get_bone_global_pose_no_override(bone_idx: number): Transform;
    get_bone_custom_pose(bone_idx: number): Transform;
    set_bone_custom_pose(bone_idx: number, custom_pose: Transform): void;
    physical_bones_stop_simulation(): void;
    physical_bones_start_simulation(bones?: any[]): void;
    physical_bones_add_collision_exception(exception: RID): void;
    physical_bones_remove_collision_exception(exception: RID): void;
    static readonly NOTIFICATION_UPDATE_SKELETON: number;
}

declare class AnimationPlayer extends Node {
    static new(): AnimationPlayer;
    _node_removed(arg0: Node): void;
    _animation_changed(): void;
    add_animation(name: string, animation: Animation): number;
    remove_animation(name: string): void;
    rename_animation(name: string, newname: string): void;
    has_animation(name: string): boolean;
    get_animation(name: string): Animation;
    get_animation_list(): string[];
    animation_set_next(anim_from: string, anim_to: string): void;
    animation_get_next(anim_from: string): string;
    set_blend_time(anim_from: string, anim_to: string, sec: number): void;
    get_blend_time(anim_from: string, anim_to: string): number;
    set_default_blend_time(sec: number): void;
    get_default_blend_time(): number;
    play(name?: string, custom_blend?: number, custom_speed?: number, from_end?: boolean): void;
    play_backwards(name?: string, custom_blend?: number): void;
    stop(reset?: boolean): void;
    is_playing(): boolean;
    set_current_animation(anim: string): void;
    get_current_animation(): string;
    set_assigned_animation(anim: string): void;
    get_assigned_animation(): string;
    queue(name: string): void;
    get_queue(): string[];
    clear_queue(): void;
    set_active(active: boolean): void;
    is_active(): boolean;
    set_speed_scale(speed: number): void;
    get_speed_scale(): number;
    get_playing_speed(): number;
    set_autoplay(name: string): void;
    get_autoplay(): string;
    set_reset_on_save_enabled(enabled: boolean): void;
    is_reset_on_save_enabled(): boolean;
    set_root(path: NodePath | string): void;
    get_root(): NodePath;
    find_animation(animation: Animation): string;
    clear_caches(): void;
    set_animation_process_mode(mode: number): void;
    get_animation_process_mode(): number;
    set_method_call_mode(mode: number): void;
    get_method_call_mode(): number;
    get_current_animation_position(): number;
    get_current_animation_length(): number;
    seek(seconds: number, update?: boolean): void;
    advance(delta: number): void;
    root_node: NodePath | string;
    current_animation: string;
    assigned_animation: string;
    autoplay: string;
    reset_on_save: boolean;
    current_animation_length: number;
    current_animation_position: number;
    playback_process_mode: number;
    playback_default_blend_time: number;
    playback_active: boolean;
    playback_speed: number;
    method_call_mode: number;
    static readonly ANIMATION_PROCESS_PHYSICS: number;
    static readonly ANIMATION_PROCESS_IDLE: number;
    static readonly ANIMATION_PROCESS_MANUAL: number;
    static readonly ANIMATION_METHOD_CALL_DEFERRED: number;
    static readonly ANIMATION_METHOD_CALL_IMMEDIATE: number;
    static readonly AnimationProcessMode: { readonly ANIMATION_PROCESS_PHYSICS: number; readonly ANIMATION_PROCESS_IDLE: number; readonly ANIMATION_PROCESS_MANUAL: number };
    static readonly AnimationMethodCallMode: { readonly ANIMATION_METHOD_CALL_DEFERRED: number; readonly ANIMATION_METHOD_CALL_IMMEDIATE: number };
}

declare class Tween extends Node {
    static new(): Tween;
    is_active(): boolean;
    set_active(active: boolean): void;
    is_repeat(): boolean;
    set_repeat(repeat: boolean): void;
    set_speed_scale(speed: number): void;
    get_speed_scale(): number;
    set_tween_process_mode(mode: number): void;
    get_tween_process_mode(): number;
    start(): boolean;
    reset(object: GodotObject, key?: string): boolean;
    reset_all(): boolean;
    stop(object: GodotObject, key?: string): boolean;
    stop_all(): boolean;
    resume(object: GodotObject, key?: string): boolean;
    resume_all(): boolean;
    remove(object: GodotObject, key?: string): boolean;
    _remove_by_uid(uid: number): void;
    remove_all(): boolean;
    seek(time: number): boolean;
    tell(): number;
    get_runtime(): number;
    interpolate_property(object: GodotObject, property: NodePath | string, initial_val: any, final_val: any, duration: number, trans_type?: number, ease_type?: number, delay?: number): boolean;
    interpolate_method(object: GodotObject, method: string, initial_val: any, final_val: any, duration: number, trans_type?: number, ease_type?: number, delay?: number): boolean;
    interpolate_callback(object: GodotObject, duration: number, callback: string, arg1?: any, arg2?: any, arg3?: any, arg4?: any, arg5?: any, arg6?: any, arg7?: any, arg8?: any): boolean;
    interpolate_deferred_callback(object: GodotObject, duration: number, callback: string, arg1?: any, arg2?: any, arg3?: any, arg4?: any, arg5?: any, arg6?: any, arg7?: any, arg8?: any): boolean;
    follow_property(object: GodotObject, property: NodePath | string, initial_val: any, target: GodotObject, target_property: NodePath | string, duration: number, trans_type?: number, ease_type?: number, delay?: number): boolean;
    follow_method(object: GodotObject, method: string, initial_val: any, target: GodotObject, target_method: string, duration: number, trans_type?: number, ease_type?: number, delay?: number): boolean;
    targeting_property(object: GodotObject, property: NodePath | string, initial: GodotObject, initial_val: NodePath | string, final_val: any, duration: number, trans_type?: number, ease_type?: number, delay?: number): boolean;
    targeting_method(object: GodotObject, method: string, initial: GodotObject, initial_method: string, final_val: any, duration: number, trans_type?: number, ease_type?: number, delay?: number): boolean;
    repeat: boolean;
    playback_process_mode: number;
    playback_speed: number;
    static readonly TWEEN_PROCESS_PHYSICS: number;
    static readonly TWEEN_PROCESS_IDLE: number;
    static readonly TRANS_LINEAR: number;
    static readonly TRANS_SINE: number;
    static readonly TRANS_QUINT: number;
    static readonly TRANS_QUART: number;
    static readonly TRANS_QUAD: number;
    static readonly TRANS_EXPO: number;
    static readonly TRANS_ELASTIC: number;
    static readonly TRANS_CUBIC: number;
    static readonly TRANS_CIRC: number;
    static readonly TRANS_BOUNCE: number;
    static readonly TRANS_BACK: number;
    static readonly EASE_IN: number;
    static readonly EASE_OUT: number;
    static readonly EASE_IN_OUT: number;
    static readonly EASE_OUT_IN: number;
    static readonly TransitionType: { readonly TRANS_LINEAR: number; readonly TRANS_SINE: number; readonly TRANS_QUINT: number; readonly TRANS_QUART: number; readonly TRANS_QUAD: number; readonly TRANS_EXPO: number; readonly TRANS_ELASTIC: number; readonly TRANS_CUBIC: number; readonly TRANS_CIRC: number; readonly TRANS_BOUNCE: number; readonly TRANS_BACK: number };
    static readonly TweenProcessMode: { readonly TWEEN_PROCESS_PHYSICS: number; readonly TWEEN_PROCESS_IDLE: number };
    static readonly EaseType: { readonly EASE_IN: number; readonly EASE_OUT: number; readonly EASE_IN_OUT: number; readonly EASE_OUT_IN: number };
}

declare class SceneTreeTween extends Reference {
    static new(): SceneTreeTween;
    tween_property(object: GodotObject, property: NodePath | string, final_val: any, duration: number): PropertyTweener;
    tween_interval(time: number): IntervalTweener;
    tween_callback(object: GodotObject, method: string, binds?: any[]): CallbackTweener;
    tween_method(object: GodotObject, method: string, from: any, to: any, duration: number, binds?: any[]): MethodTweener;
    custom_step(delta: number): boolean;
    stop(): void;
    pause(): void;
    play(): void;
    kill(): void;
    get_total_elapsed_time(): number;
    is_running(): boolean;
    is_valid(): boolean;
    bind_node(node: Node): SceneTreeTween;
    set_process_mode(mode: number): SceneTreeTween;
    set_pause_mode(mode: number): SceneTreeTween;
    set_parallel(parallel?: boolean): SceneTreeTween;
    set_loops(loops?: number): SceneTreeTween;
    set_speed_scale(speed: number): SceneTreeTween;
    set_trans(trans: number): SceneTreeTween;
    set_ease(ease: number): SceneTreeTween;
    parallel(): SceneTreeTween;
    chain(): SceneTreeTween;
    interpolate_value(initial_value: any, delta_value: any, elapsed_time: number, duration: number, trans_type: number, ease_type: number): any;
    static readonly TWEEN_PAUSE_BOUND: number;
    static readonly TWEEN_PAUSE_STOP: number;
    static readonly TWEEN_PAUSE_PROCESS: number;
    static readonly TweenPauseMode: { readonly TWEEN_PAUSE_BOUND: number; readonly TWEEN_PAUSE_STOP: number; readonly TWEEN_PAUSE_PROCESS: number };
}

declare class Tweener extends Reference {
    static new(): Tweener;
}

declare class PropertyTweener extends Tweener {
    static new(): PropertyTweener;
    from(value: any): PropertyTweener;
    from_current(): PropertyTweener;
    as_relative(): PropertyTweener;
    set_trans(trans: number): PropertyTweener;
    set_ease(ease: number): PropertyTweener;
    set_delay(delay: number): PropertyTweener;
}

declare class IntervalTweener extends Tweener {
    static new(): IntervalTweener;
}

declare class CallbackTweener extends Tweener {
    static new(): CallbackTweener;
    set_delay(delay: number): CallbackTweener;
}

declare class MethodTweener extends Tweener {
    static new(): MethodTweener;
    set_delay(delay: number): MethodTweener;
    set_trans(trans: number): MethodTweener;
    set_ease(ease: number): MethodTweener;
}

declare class AnimationTreePlayer extends Node {
    static new(): AnimationTreePlayer;
    add_node(type: number, id: string): void;
    node_exists(node: string): boolean;
    node_rename(node: string, new_name: string): number;
    node_get_type(id: string): number;
    node_get_input_count(id: string): number;
    node_get_input_source(id: string, idx: number): string;
    animation_node_set_animation(id: string, animation: Animation): void;
    animation_node_get_animation(id: string): Animation;
    animation_node_set_master_animation(id: string, source: string): void;
    animation_node_get_master_animation(id: string): string;
    animation_node_get_position(id: string): number;
    animation_node_set_filter_path(id: string, path: NodePath | string, enable: boolean): void;
    oneshot_node_set_fadein_time(id: string, time_sec: number): void;
    oneshot_node_get_fadein_time(id: string): number;
    oneshot_node_set_fadeout_time(id: string, time_sec: number): void;
    oneshot_node_get_fadeout_time(id: string): number;
    oneshot_node_set_autorestart(id: string, enable: boolean): void;
    oneshot_node_set_autorestart_delay(id: string, delay_sec: number): void;
    oneshot_node_set_autorestart_random_delay(id: string, rand_sec: number): void;
    oneshot_node_has_autorestart(id: string): boolean;
    oneshot_node_get_autorestart_delay(id: string): number;
    oneshot_node_get_autorestart_random_delay(id: string): number;
    oneshot_node_start(id: string): void;
    oneshot_node_stop(id: string): void;
    oneshot_node_is_active(id: string): boolean;
    oneshot_node_set_filter_path(id: string, path: NodePath | string, enable: boolean): void;
    mix_node_set_amount(id: string, ratio: number): void;
    mix_node_get_amount(id: string): number;
    blend2_node_set_amount(id: string, blend: number): void;
    blend2_node_get_amount(id: string): number;
    blend2_node_set_filter_path(id: string, path: NodePath | string, enable: boolean): void;
    blend3_node_set_amount(id: string, blend: number): void;
    blend3_node_get_amount(id: string): number;
    blend4_node_set_amount(id: string, blend: Vector2): void;
    blend4_node_get_amount(id: string): Vector2;
    timescale_node_set_scale(id: string, scale: number): void;
    timescale_node_get_scale(id: string): number;
    timeseek_node_seek(id: string, seconds: number): void;
    transition_node_set_input_count(id: string, count: number): void;
    transition_node_get_input_count(id: string): number;
    transition_node_delete_input(id: string, input_idx: number): void;
    transition_node_set_input_auto_advance(id: string, input_idx: number, enable: boolean): void;
    transition_node_has_input_auto_advance(id: string, input_idx: number): boolean;
    transition_node_set_xfade_time(id: string, time_sec: number): void;
    transition_node_get_xfade_time(id: string): number;
    transition_node_set_current(id: string, input_idx: number): void;
    transition_node_get_current(id: string): number;
    node_set_position(id: string, screen_position: Vector2): void;
    node_get_position(id: string): Vector2;
    remove_node(id: string): void;
    connect_nodes(id: string, dst_id: string, dst_input_idx: number): number;
    are_nodes_connected(id: string, dst_id: string, dst_input_idx: number): boolean;
    disconnect_nodes(id: string, dst_input_idx: number): void;
    set_active(enabled: boolean): void;
    is_active(): boolean;
    set_base_path(path: NodePath | string): void;
    get_base_path(): NodePath;
    set_master_player(nodepath: NodePath | string): void;
    get_master_player(): NodePath;
    get_node_list(): string[];
    set_animation_process_mode(mode: number): void;
    get_animation_process_mode(): number;
    advance(delta: number): void;
    reset(): void;
    recompute_caches(): void;
    playback_process_mode: number;
    master_player: NodePath | string;
    base_path: NodePath | string;
    active: boolean;
    static readonly NODE_OUTPUT: number;
    static readonly NODE_ANIMATION: number;
    static readonly NODE_ONESHOT: number;
    static readonly NODE_MIX: number;
    static readonly NODE_BLEND2: number;
    static readonly NODE_BLEND3: number;
    static readonly NODE_BLEND4: number;
    static readonly NODE_TIMESCALE: number;
    static readonly NODE_TIMESEEK: number;
    static readonly NODE_TRANSITION: number;
    static readonly ANIMATION_PROCESS_PHYSICS: number;
    static readonly ANIMATION_PROCESS_IDLE: number;
    static readonly AnimationProcessMode: { readonly ANIMATION_PROCESS_PHYSICS: number; readonly ANIMATION_PROCESS_IDLE: number };
    static readonly NodeType: { readonly NODE_OUTPUT: number; readonly NODE_ANIMATION: number; readonly NODE_ONESHOT: number; readonly NODE_MIX: number; readonly NODE_BLEND2: number; readonly NODE_BLEND3: number; readonly NODE_BLEND4: number; readonly NODE_TIMESCALE: number; readonly NODE_TIMESEEK: number; readonly NODE_TRANSITION: number };
}

declare class AnimationTree extends Node {
    static new(): AnimationTree;
    set_active(active: boolean): void;
    is_active(): boolean;
    set_tree_root(root: AnimationNode): void;
    get_tree_root(): AnimationNode;
    set_process_mode(mode: number): void;
    get_process_mode(): number;
    set_animation_player(root: NodePath | string): void;
    get_animation_player(): NodePath;
    set_root_motion_track(path: NodePath | string): void;
    get_root_motion_track(): NodePath;
    get_root_motion_transform(): Transform;
    _tree_changed(): void;
    _update_properties(): void;
    rename_parameter(old_name: string, new_name: string): void;
    advance(delta: number): void;
    _node_removed(arg0: Node): void;
    _clear_caches(): void;
    tree_root: AnimationRootNode;
    anim_player: NodePath | string;
    active: boolean;
    process_mode: number;
    root_motion_track: NodePath | string;
    static readonly ANIMATION_PROCESS_PHYSICS: number;
    static readonly ANIMATION_PROCESS_IDLE: number;
    static readonly ANIMATION_PROCESS_MANUAL: number;
    static readonly AnimationProcessMode: { readonly ANIMATION_PROCESS_PHYSICS: number; readonly ANIMATION_PROCESS_IDLE: number; readonly ANIMATION_PROCESS_MANUAL: number };
}

declare class AnimationNode extends Resource {
    static new(): AnimationNode;
    get_input_count(): number;
    get_input_name(input: number): string;
    add_input(name: string): void;
    remove_input(index: number): void;
    set_filter_path(path: NodePath | string, enable: boolean): void;
    is_path_filtered(path: NodePath | string): boolean;
    set_filter_enabled(enable: boolean): void;
    is_filter_enabled(): boolean;
    _set_filters(filters: any[]): void;
    _get_filters(): any[];
    blend_animation(animation: string, time: number, delta: number, seeked: boolean, blend: number): void;
    blend_node(name: string, node: AnimationNode, time: number, seek: boolean, blend: number, filter?: number, optimize?: boolean): number;
    blend_input(input_index: number, time: number, seek: boolean, blend: number, filter?: number, optimize?: boolean): number;
    set_parameter(name: string, value: any): void;
    get_parameter(name: string): any;
    filter_enabled: boolean;
    filters: any[];
    static readonly FILTER_IGNORE: number;
    static readonly FILTER_PASS: number;
    static readonly FILTER_STOP: number;
    static readonly FILTER_BLEND: number;
    static readonly FilterAction: { readonly FILTER_IGNORE: number; readonly FILTER_PASS: number; readonly FILTER_STOP: number; readonly FILTER_BLEND: number };
}

declare class AnimationRootNode extends AnimationNode {
    static new(): AnimationRootNode;
}

declare class AnimationNodeBlendTree extends AnimationRootNode {
    static new(): AnimationNodeBlendTree;
    add_node(name: string, node: AnimationNode, position?: Vector2): void;
    get_node(name: string): AnimationNode;
    remove_node(name: string): void;
    rename_node(name: string, new_name: string): void;
    has_node(name: string): boolean;
    connect_node(input_node: string, input_index: number, output_node: string): void;
    disconnect_node(input_node: string, input_index: number): void;
    set_node_position(name: string, position: Vector2): void;
    get_node_position(name: string): Vector2;
    set_graph_offset(offset: Vector2): void;
    get_graph_offset(): Vector2;
    _tree_changed(): void;
    _node_changed(node: string): void;
    graph_offset: Vector2;
    static readonly CONNECTION_OK: number;
    static readonly CONNECTION_ERROR_NO_INPUT: number;
    static readonly CONNECTION_ERROR_NO_INPUT_INDEX: number;
    static readonly CONNECTION_ERROR_NO_OUTPUT: number;
    static readonly CONNECTION_ERROR_SAME_NODE: number;
    static readonly CONNECTION_ERROR_CONNECTION_EXISTS: number;
}

declare class AnimationNodeBlendSpace1D extends AnimationRootNode {
    static new(): AnimationNodeBlendSpace1D;
    add_blend_point(node: AnimationRootNode, pos: number, at_index?: number): void;
    set_blend_point_position(point: number, pos: number): void;
    get_blend_point_position(point: number): number;
    set_blend_point_node(point: number, node: AnimationRootNode): void;
    get_blend_point_node(point: number): AnimationRootNode;
    remove_blend_point(point: number): void;
    get_blend_point_count(): number;
    set_min_space(min_space: number): void;
    get_min_space(): number;
    set_max_space(max_space: number): void;
    get_max_space(): number;
    set_snap(snap: number): void;
    get_snap(): number;
    set_value_label(text: string): void;
    get_value_label(): string;
    _add_blend_point(index: number, node: AnimationRootNode): void;
    _tree_changed(): void;
    min_space: number;
    max_space: number;
    snap: number;
    value_label: string;
}

declare class AnimationNodeBlendSpace2D extends AnimationRootNode {
    static new(): AnimationNodeBlendSpace2D;
    add_blend_point(node: AnimationRootNode, pos: Vector2, at_index?: number): void;
    set_blend_point_position(point: number, pos: Vector2): void;
    get_blend_point_position(point: number): Vector2;
    set_blend_point_node(point: number, node: AnimationRootNode): void;
    get_blend_point_node(point: number): AnimationRootNode;
    remove_blend_point(point: number): void;
    get_blend_point_count(): number;
    add_triangle(x: number, y: number, z: number, at_index?: number): void;
    get_triangle_point(triangle: number, point: number): number;
    remove_triangle(triangle: number): void;
    get_triangle_count(): number;
    set_min_space(min_space: Vector2): void;
    get_min_space(): Vector2;
    set_max_space(max_space: Vector2): void;
    get_max_space(): Vector2;
    set_snap(snap: Vector2): void;
    get_snap(): Vector2;
    set_x_label(text: string): void;
    get_x_label(): string;
    set_y_label(text: string): void;
    get_y_label(): string;
    _add_blend_point(index: number, node: AnimationRootNode): void;
    _set_triangles(triangles: Int32Array): void;
    _get_triangles(): Int32Array;
    set_auto_triangles(enable: boolean): void;
    get_auto_triangles(): boolean;
    set_blend_mode(mode: number): void;
    get_blend_mode(): number;
    _tree_changed(): void;
    _update_triangles(): void;
    auto_triangles: boolean;
    triangles: Int32Array;
    min_space: Vector2;
    max_space: Vector2;
    snap: Vector2;
    x_label: string;
    y_label: string;
    blend_mode: number;
    static readonly BLEND_MODE_INTERPOLATED: number;
    static readonly BLEND_MODE_DISCRETE: number;
    static readonly BLEND_MODE_DISCRETE_CARRY: number;
    static readonly BlendMode: { readonly BLEND_MODE_INTERPOLATED: number; readonly BLEND_MODE_DISCRETE: number; readonly BLEND_MODE_DISCRETE_CARRY: number };
}

declare class AnimationNodeStateMachine extends AnimationRootNode {
    static new(): AnimationNodeStateMachine;
    add_node(name: string, node: AnimationNode, position?: Vector2): void;
    replace_node(name: string, node: AnimationNode): void;
    get_node(name: string): AnimationNode;
    remove_node(name: string): void;
    rename_node(name: string, new_name: string): void;
    has_node(name: string): boolean;
    get_node_name(node: AnimationNode): string;
    set_node_position(name: string, position: Vector2): void;
    get_node_position(name: string): Vector2;
    has_transition(from: string, to: string): boolean;
    add_transition(from: string, to: string, transition: AnimationNodeStateMachineTransition): void;
    get_transition(idx: number): AnimationNodeStateMachineTransition;
    get_transition_from(idx: number): string;
    get_transition_to(idx: number): string;
    get_transition_count(): number;
    remove_transition_by_index(idx: number): void;
    remove_transition(from: string, to: string): void;
    set_start_node(name: string): void;
    get_start_node(): string;
    set_end_node(name: string): void;
    get_end_node(): string;
    set_graph_offset(offset: Vector2): void;
    get_graph_offset(): Vector2;
    _tree_changed(): void;
}

declare class AnimationNodeStateMachinePlayback extends Resource {
    static new(): AnimationNodeStateMachinePlayback;
    travel(to_node: string): void;
    start(node: string): void;
    stop(): void;
    is_playing(): boolean;
    get_current_node(): string;
    get_current_play_position(): number;
    get_current_length(): number;
    get_travel_path(): string[];
}

declare class AnimationNodeStateMachineTransition extends Resource {
    static new(): AnimationNodeStateMachineTransition;
    set_switch_mode(mode: number): void;
    get_switch_mode(): number;
    set_auto_advance(auto_advance: boolean): void;
    has_auto_advance(): boolean;
    set_advance_condition(name: string): void;
    get_advance_condition(): string;
    set_xfade_time(secs: number): void;
    get_xfade_time(): number;
    set_disabled(disabled: boolean): void;
    is_disabled(): boolean;
    set_priority(priority: number): void;
    get_priority(): number;
    switch_mode: number;
    auto_advance: boolean;
    advance_condition: string;
    xfade_time: number;
    priority: number;
    disabled: boolean;
    static readonly SWITCH_MODE_IMMEDIATE: number;
    static readonly SWITCH_MODE_SYNC: number;
    static readonly SWITCH_MODE_AT_END: number;
    static readonly SwitchMode: { readonly SWITCH_MODE_IMMEDIATE: number; readonly SWITCH_MODE_SYNC: number; readonly SWITCH_MODE_AT_END: number };
}

declare class AnimationNodeOutput extends AnimationNode {
    static new(): AnimationNodeOutput;
}

declare class AnimationNodeOneShot extends AnimationNode {
    static new(): AnimationNodeOneShot;
    set_fadein_time(time: number): void;
    get_fadein_time(): number;
    set_fadeout_time(time: number): void;
    get_fadeout_time(): number;
    set_autorestart(enable: boolean): void;
    has_autorestart(): boolean;
    set_autorestart_delay(enable: number): void;
    get_autorestart_delay(): number;
    set_autorestart_random_delay(enable: number): void;
    get_autorestart_random_delay(): number;
    set_mix_mode(mode: number): void;
    get_mix_mode(): number;
    set_use_sync(enable: boolean): void;
    is_using_sync(): boolean;
    mix_mode: number;
    fadein_time: number;
    fadeout_time: number;
    autorestart: boolean;
    autorestart_delay: number;
    autorestart_random_delay: number;
    sync: boolean;
    static readonly MIX_MODE_BLEND: number;
    static readonly MIX_MODE_ADD: number;
    static readonly MixMode: { readonly MIX_MODE_BLEND: number; readonly MIX_MODE_ADD: number };
}

declare class AnimationNodeAnimation extends AnimationRootNode {
    static new(): AnimationNodeAnimation;
    set_animation(name: string): void;
    get_animation(): string;
    animation: string;
}

declare class AnimationNodeAdd2 extends AnimationNode {
    static new(): AnimationNodeAdd2;
    set_use_sync(enable: boolean): void;
    is_using_sync(): boolean;
    sync: boolean;
}

declare class AnimationNodeAdd3 extends AnimationNode {
    static new(): AnimationNodeAdd3;
    set_use_sync(enable: boolean): void;
    is_using_sync(): boolean;
    sync: boolean;
}

declare class AnimationNodeBlend2 extends AnimationNode {
    static new(): AnimationNodeBlend2;
    set_use_sync(enable: boolean): void;
    is_using_sync(): boolean;
    sync: boolean;
}

declare class AnimationNodeBlend3 extends AnimationNode {
    static new(): AnimationNodeBlend3;
    set_use_sync(enable: boolean): void;
    is_using_sync(): boolean;
    sync: boolean;
}

declare class AnimationNodeTimeScale extends AnimationNode {
    static new(): AnimationNodeTimeScale;
}

declare class AnimationNodeTimeSeek extends AnimationNode {
    static new(): AnimationNodeTimeSeek;
}

declare class AnimationNodeTransition extends AnimationNode {
    static new(): AnimationNodeTransition;
    set_enabled_inputs(amount: number): void;
    get_enabled_inputs(): number;
    set_input_as_auto_advance(input: number, enable: boolean): void;
    is_input_set_as_auto_advance(input: number): boolean;
    set_input_caption(input: number, caption: string): void;
    get_input_caption(input: number): string;
    set_cross_fade_time(time: number): void;
    get_cross_fade_time(): number;
    input_count: number;
    xfade_time: number;
}

declare class CullInstance extends Spatial {
    static new(): CullInstance;
    set_portal_mode(mode: number): void;
    get_portal_mode(): number;
    set_include_in_bound(enabled: boolean): void;
    get_include_in_bound(): boolean;
    set_allow_merging(enabled: boolean): void;
    get_allow_merging(): boolean;
    set_portal_autoplace_priority(priority: number): void;
    get_portal_autoplace_priority(): number;
    portal_mode: number;
    include_in_bound: boolean;
    allow_merging: boolean;
    autoplace_priority: number;
    static readonly PORTAL_MODE_STATIC: number;
    static readonly PORTAL_MODE_DYNAMIC: number;
    static readonly PORTAL_MODE_ROAMING: number;
    static readonly PORTAL_MODE_GLOBAL: number;
    static readonly PORTAL_MODE_IGNORE: number;
    static readonly PortalMode: { readonly PORTAL_MODE_STATIC: number; readonly PORTAL_MODE_DYNAMIC: number; readonly PORTAL_MODE_ROAMING: number; readonly PORTAL_MODE_GLOBAL: number; readonly PORTAL_MODE_IGNORE: number };
}

declare class VisualInstance extends CullInstance {
    static new(): VisualInstance;
    _get_visual_instance_rid(): RID;
    set_base(base: RID): void;
    get_base(): RID;
    get_instance(): RID;
    set_layer_mask(mask: number): void;
    get_layer_mask(): number;
    set_layer_mask_bit(layer: number, enabled: boolean): void;
    get_layer_mask_bit(layer: number): boolean;
    get_transformed_aabb(): AABB;
    set_sorting_offset(offset: number): void;
    get_sorting_offset(): number;
    set_sorting_use_aabb_center(enabled: boolean): void;
    is_sorting_use_aabb_center(): boolean;
    get_aabb(): AABB;
    layers: number;
    sorting_offset: number;
    sorting_use_aabb_center: boolean;
}

declare class GeometryInstance extends VisualInstance {
    static new(): GeometryInstance;
    set_material_override(material: Material): void;
    get_material_override(): Material;
    set_material_overlay(material: Material): void;
    get_material_overlay(): Material;
    set_flag(flag: number, value: boolean): void;
    get_flag(flag: number): boolean;
    set_cast_shadows_setting(shadow_casting_setting: number): void;
    get_cast_shadows_setting(): number;
    set_generate_lightmap(enabled: boolean): void;
    get_generate_lightmap(): boolean;
    set_lightmap_scale(scale: number): void;
    get_lightmap_scale(): number;
    set_extra_cull_margin(margin: number): void;
    get_extra_cull_margin(): number;
    set_custom_aabb(aabb: AABB): void;
    material_override: GodotObject;
    material_overlay: GodotObject;
    cast_shadow: number;
    extra_cull_margin: number;
    use_in_baked_light: boolean;
    generate_lightmap: boolean;
    lightmap_scale: number;
    static readonly LIGHTMAP_SCALE_1X: number;
    static readonly LIGHTMAP_SCALE_2X: number;
    static readonly LIGHTMAP_SCALE_4X: number;
    static readonly LIGHTMAP_SCALE_8X: number;
    static readonly LIGHTMAP_SCALE_MAX: number;
    static readonly SHADOW_CASTING_SETTING_OFF: number;
    static readonly SHADOW_CASTING_SETTING_ON: number;
    static readonly SHADOW_CASTING_SETTING_DOUBLE_SIDED: number;
    static readonly SHADOW_CASTING_SETTING_SHADOWS_ONLY: number;
    static readonly FLAG_USE_BAKED_LIGHT: number;
    static readonly FLAG_DRAW_NEXT_FRAME_IF_VISIBLE: number;
    static readonly FLAG_MAX: number;
    static readonly Flags: { readonly FLAG_USE_BAKED_LIGHT: number; readonly FLAG_DRAW_NEXT_FRAME_IF_VISIBLE: number; readonly FLAG_MAX: number };
    static readonly ShadowCastingSetting: { readonly SHADOW_CASTING_SETTING_OFF: number; readonly SHADOW_CASTING_SETTING_ON: number; readonly SHADOW_CASTING_SETTING_DOUBLE_SIDED: number; readonly SHADOW_CASTING_SETTING_SHADOWS_ONLY: number };
    static readonly LightmapScale: { readonly LIGHTMAP_SCALE_1X: number; readonly LIGHTMAP_SCALE_2X: number; readonly LIGHTMAP_SCALE_4X: number; readonly LIGHTMAP_SCALE_8X: number; readonly LIGHTMAP_SCALE_MAX: number };
}

declare class Camera extends Spatial {
    static new(): Camera;
    project_ray_normal(screen_point: Vector2): Vector3;
    project_local_ray_normal(screen_point: Vector2): Vector3;
    project_ray_origin(screen_point: Vector2): Vector3;
    unproject_position(world_point: Vector3): Vector2;
    is_position_behind(world_point: Vector3): boolean;
    project_position(screen_point: Vector2, z_depth: number): Vector3;
    set_perspective(fov: number, z_near: number, z_far: number): void;
    set_orthogonal(size: number, z_near: number, z_far: number): void;
    set_frustum(size: number, offset: Vector2, z_near: number, z_far: number): void;
    make_current(): void;
    clear_current(enable_next?: boolean): void;
    set_current(enable: boolean): void;
    is_current(): boolean;
    get_camera_transform(): Transform;
    get_fov(): number;
    get_frustum_offset(): Vector2;
    get_size(): number;
    get_zfar(): number;
    get_znear(): number;
    set_fov(fov: number): void;
    set_frustum_offset(frustum_offset: Vector2): void;
    set_size(size: number): void;
    set_zfar(zfar: number): void;
    set_znear(znear: number): void;
    get_projection(): number;
    set_projection(projection: number): void;
    set_h_offset(ofs: number): void;
    get_h_offset(): number;
    set_v_offset(ofs: number): void;
    get_v_offset(): number;
    set_cull_mask(mask: number): void;
    get_cull_mask(): number;
    set_environment(env: Environment): void;
    get_environment(): Environment;
    set_keep_aspect_mode(mode: number): void;
    get_keep_aspect_mode(): number;
    set_doppler_tracking(mode: number): void;
    get_doppler_tracking(): number;
    get_frustum(): any[];
    get_camera_rid(): RID;
    set_affect_lod(enable: boolean): void;
    get_affect_lod(): boolean;
    set_cull_mask_bit(layer: number, enable: boolean): void;
    get_cull_mask_bit(layer: number): boolean;
    keep_aspect: number;
    cull_mask: number;
    environment: Environment;
    h_offset: number;
    v_offset: number;
    doppler_tracking: number;
    projection: number;
    current: boolean;
    fov: number;
    size: number;
    frustum_offset: Vector2;
    near: number;
    far: number;
    affect_lod: boolean;
    static readonly PROJECTION_PERSPECTIVE: number;
    static readonly PROJECTION_ORTHOGONAL: number;
    static readonly PROJECTION_FRUSTUM: number;
    static readonly KEEP_WIDTH: number;
    static readonly KEEP_HEIGHT: number;
    static readonly DOPPLER_TRACKING_DISABLED: number;
    static readonly DOPPLER_TRACKING_IDLE_STEP: number;
    static readonly DOPPLER_TRACKING_PHYSICS_STEP: number;
    static readonly KeepAspect: { readonly KEEP_WIDTH: number; readonly KEEP_HEIGHT: number };
    static readonly Projection: { readonly PROJECTION_PERSPECTIVE: number; readonly PROJECTION_ORTHOGONAL: number; readonly PROJECTION_FRUSTUM: number };
    static readonly DopplerTracking: { readonly DOPPLER_TRACKING_DISABLED: number; readonly DOPPLER_TRACKING_IDLE_STEP: number; readonly DOPPLER_TRACKING_PHYSICS_STEP: number };
}

declare class Environment extends Resource {
    static new(): Environment;
    set_background(mode: number): void;
    set_sky(sky: Sky): void;
    set_sky_custom_fov(scale: number): void;
    set_sky_orientation(orientation: Basis): void;
    set_sky_rotation(euler_radians: Vector3): void;
    set_sky_rotation_degrees(euler_degrees: Vector3): void;
    set_bg_color(color: Color): void;
    set_bg_energy(energy: number): void;
    set_canvas_max_layer(layer: number): void;
    set_ambient_light_color(color: Color): void;
    set_ambient_light_energy(energy: number): void;
    set_ambient_light_sky_contribution(energy: number): void;
    set_camera_feed_id(camera_feed_id: number): void;
    get_background(): number;
    get_sky(): Sky;
    get_sky_custom_fov(): number;
    get_sky_orientation(): Basis;
    get_sky_rotation(): Vector3;
    get_sky_rotation_degrees(): Vector3;
    get_bg_color(): Color;
    get_bg_energy(): number;
    get_canvas_max_layer(): number;
    get_ambient_light_color(): Color;
    get_ambient_light_energy(): number;
    get_ambient_light_sky_contribution(): number;
    get_camera_feed_id(): number;
    set_fog_enabled(enabled: boolean): void;
    is_fog_enabled(): boolean;
    set_fog_color(color: Color): void;
    get_fog_color(): Color;
    set_fog_sun_color(color: Color): void;
    get_fog_sun_color(): Color;
    set_fog_sun_amount(amount: number): void;
    get_fog_sun_amount(): number;
    set_fog_depth_enabled(enabled: boolean): void;
    is_fog_depth_enabled(): boolean;
    set_fog_depth_begin(distance: number): void;
    get_fog_depth_begin(): number;
    set_fog_depth_end(distance: number): void;
    get_fog_depth_end(): number;
    set_fog_depth_curve(curve: number): void;
    get_fog_depth_curve(): number;
    set_fog_transmit_enabled(enabled: boolean): void;
    is_fog_transmit_enabled(): boolean;
    set_fog_transmit_curve(curve: number): void;
    get_fog_transmit_curve(): number;
    set_fog_height_enabled(enabled: boolean): void;
    is_fog_height_enabled(): boolean;
    set_fog_height_min(height: number): void;
    get_fog_height_min(): number;
    set_fog_height_max(height: number): void;
    get_fog_height_max(): number;
    set_fog_height_curve(curve: number): void;
    get_fog_height_curve(): number;
    set_tonemapper(mode: number): void;
    get_tonemapper(): number;
    set_tonemap_exposure(exposure: number): void;
    get_tonemap_exposure(): number;
    set_tonemap_white(white: number): void;
    get_tonemap_white(): number;
    set_tonemap_auto_exposure(auto_exposure: boolean): void;
    get_tonemap_auto_exposure(): boolean;
    set_tonemap_auto_exposure_max(exposure_max: number): void;
    get_tonemap_auto_exposure_max(): number;
    set_tonemap_auto_exposure_min(exposure_min: number): void;
    get_tonemap_auto_exposure_min(): number;
    set_tonemap_auto_exposure_speed(exposure_speed: number): void;
    get_tonemap_auto_exposure_speed(): number;
    set_tonemap_auto_exposure_grey(exposure_grey: number): void;
    get_tonemap_auto_exposure_grey(): number;
    set_ssr_enabled(enabled: boolean): void;
    is_ssr_enabled(): boolean;
    set_ssr_max_steps(max_steps: number): void;
    get_ssr_max_steps(): number;
    set_ssr_fade_in(fade_in: number): void;
    get_ssr_fade_in(): number;
    set_ssr_fade_out(fade_out: number): void;
    get_ssr_fade_out(): number;
    set_ssr_depth_tolerance(depth_tolerance: number): void;
    get_ssr_depth_tolerance(): number;
    set_ssr_rough(rough: boolean): void;
    is_ssr_rough(): boolean;
    set_ssao_enabled(enabled: boolean): void;
    is_ssao_enabled(): boolean;
    set_ssao_radius(radius: number): void;
    get_ssao_radius(): number;
    set_ssao_intensity(intensity: number): void;
    get_ssao_intensity(): number;
    set_ssao_radius2(radius: number): void;
    get_ssao_radius2(): number;
    set_ssao_intensity2(intensity: number): void;
    get_ssao_intensity2(): number;
    set_ssao_bias(bias: number): void;
    get_ssao_bias(): number;
    set_ssao_direct_light_affect(amount: number): void;
    get_ssao_direct_light_affect(): number;
    set_ssao_ao_channel_affect(amount: number): void;
    get_ssao_ao_channel_affect(): number;
    set_ssao_color(color: Color): void;
    get_ssao_color(): Color;
    set_ssao_blur(mode: number): void;
    get_ssao_blur(): number;
    set_ssao_quality(quality: number): void;
    get_ssao_quality(): number;
    set_ssao_edge_sharpness(edge_sharpness: number): void;
    get_ssao_edge_sharpness(): number;
    set_dof_blur_far_enabled(enabled: boolean): void;
    is_dof_blur_far_enabled(): boolean;
    set_dof_blur_far_distance(intensity: number): void;
    get_dof_blur_far_distance(): number;
    set_dof_blur_far_transition(intensity: number): void;
    get_dof_blur_far_transition(): number;
    set_dof_blur_far_amount(intensity: number): void;
    get_dof_blur_far_amount(): number;
    set_dof_blur_far_quality(intensity: number): void;
    get_dof_blur_far_quality(): number;
    set_dof_blur_near_enabled(enabled: boolean): void;
    is_dof_blur_near_enabled(): boolean;
    set_dof_blur_near_distance(intensity: number): void;
    get_dof_blur_near_distance(): number;
    set_dof_blur_near_transition(intensity: number): void;
    get_dof_blur_near_transition(): number;
    set_dof_blur_near_amount(intensity: number): void;
    get_dof_blur_near_amount(): number;
    set_dof_blur_near_quality(level: number): void;
    get_dof_blur_near_quality(): number;
    set_glow_enabled(enabled: boolean): void;
    is_glow_enabled(): boolean;
    set_glow_level(idx: number, enabled: boolean): void;
    is_glow_level_enabled(idx: number): boolean;
    set_glow_intensity(intensity: number): void;
    get_glow_intensity(): number;
    set_glow_strength(strength: number): void;
    get_glow_strength(): number;
    set_glow_bloom(amount: number): void;
    get_glow_bloom(): number;
    set_glow_blend_mode(mode: number): void;
    get_glow_blend_mode(): number;
    set_glow_hdr_bleed_threshold(threshold: number): void;
    get_glow_hdr_bleed_threshold(): number;
    set_glow_hdr_luminance_cap(amount: number): void;
    get_glow_hdr_luminance_cap(): number;
    set_glow_hdr_bleed_scale(scale: number): void;
    get_glow_hdr_bleed_scale(): number;
    set_glow_bicubic_upscale(enabled: boolean): void;
    is_glow_bicubic_upscale_enabled(): boolean;
    set_glow_high_quality(enabled: boolean): void;
    is_glow_high_quality_enabled(): boolean;
    set_glow_map_strength(strength: number): void;
    get_glow_map_strength(): number;
    set_glow_map(mode: Texture): void;
    get_glow_map(): Texture;
    set_adjustment_enable(enabled: boolean): void;
    is_adjustment_enabled(): boolean;
    set_adjustment_brightness(brightness: number): void;
    get_adjustment_brightness(): number;
    set_adjustment_contrast(contrast: number): void;
    get_adjustment_contrast(): number;
    set_adjustment_saturation(saturation: number): void;
    get_adjustment_saturation(): number;
    set_adjustment_color_correction(color_correction: Texture): void;
    get_adjustment_color_correction(): Texture;
    background_mode: number;
    background_sky: Sky;
    background_sky_custom_fov: number;
    background_sky_orientation: Basis;
    background_sky_rotation: Vector3;
    background_sky_rotation_degrees: Vector3;
    background_color: Color;
    background_energy: number;
    background_canvas_max_layer: number;
    background_camera_feed_id: number;
    ambient_light_color: Color;
    ambient_light_energy: number;
    ambient_light_sky_contribution: number;
    fog_enabled: boolean;
    fog_color: Color;
    fog_sun_color: Color;
    fog_sun_amount: number;
    fog_depth_enabled: boolean;
    fog_depth_begin: number;
    fog_depth_end: number;
    fog_depth_curve: number;
    fog_transmit_enabled: boolean;
    fog_transmit_curve: number;
    fog_height_enabled: boolean;
    fog_height_min: number;
    fog_height_max: number;
    fog_height_curve: number;
    tonemap_mode: number;
    tonemap_exposure: number;
    tonemap_white: number;
    auto_exposure_enabled: boolean;
    auto_exposure_scale: number;
    auto_exposure_min_luma: number;
    auto_exposure_max_luma: number;
    auto_exposure_speed: number;
    ss_reflections_enabled: boolean;
    ss_reflections_max_steps: number;
    ss_reflections_fade_in: number;
    ss_reflections_fade_out: number;
    ss_reflections_depth_tolerance: number;
    ss_reflections_roughness: boolean;
    ssao_enabled: boolean;
    ssao_radius: number;
    ssao_intensity: number;
    ssao_radius2: number;
    ssao_intensity2: number;
    ssao_bias: number;
    ssao_light_affect: number;
    ssao_ao_channel_affect: number;
    ssao_color: Color;
    ssao_quality: number;
    ssao_blur: number;
    ssao_edge_sharpness: number;
    dof_blur_far_enabled: boolean;
    dof_blur_far_distance: number;
    dof_blur_far_transition: number;
    dof_blur_far_amount: number;
    dof_blur_far_quality: number;
    dof_blur_near_enabled: boolean;
    dof_blur_near_distance: number;
    dof_blur_near_transition: number;
    dof_blur_near_amount: number;
    dof_blur_near_quality: number;
    glow_enabled: boolean;
    glow_intensity: number;
    glow_strength: number;
    glow_bloom: number;
    glow_blend_mode: number;
    glow_hdr_threshold: number;
    glow_hdr_luminance_cap: number;
    glow_hdr_scale: number;
    glow_bicubic_upscale: boolean;
    glow_high_quality: boolean;
    glow_map_strength: number;
    glow_map: Texture;
    adjustment_enabled: boolean;
    adjustment_brightness: number;
    adjustment_contrast: number;
    adjustment_saturation: number;
    adjustment_color_correction: Texture;
    static readonly BG_KEEP: number;
    static readonly BG_CLEAR_COLOR: number;
    static readonly BG_COLOR: number;
    static readonly BG_SKY: number;
    static readonly BG_COLOR_SKY: number;
    static readonly BG_CANVAS: number;
    static readonly BG_CAMERA_FEED: number;
    static readonly BG_MAX: number;
    static readonly GLOW_BLEND_MODE_ADDITIVE: number;
    static readonly GLOW_BLEND_MODE_SCREEN: number;
    static readonly GLOW_BLEND_MODE_SOFTLIGHT: number;
    static readonly GLOW_BLEND_MODE_REPLACE: number;
    static readonly TONE_MAPPER_LINEAR: number;
    static readonly TONE_MAPPER_REINHARDT: number;
    static readonly TONE_MAPPER_FILMIC: number;
    static readonly TONE_MAPPER_ACES: number;
    static readonly TONE_MAPPER_ACES_FITTED: number;
    static readonly DOF_BLUR_QUALITY_LOW: number;
    static readonly DOF_BLUR_QUALITY_MEDIUM: number;
    static readonly DOF_BLUR_QUALITY_HIGH: number;
    static readonly SSAO_BLUR_DISABLED: number;
    static readonly SSAO_BLUR_1x1: number;
    static readonly SSAO_BLUR_2x2: number;
    static readonly SSAO_BLUR_3x3: number;
    static readonly SSAO_QUALITY_LOW: number;
    static readonly SSAO_QUALITY_MEDIUM: number;
    static readonly SSAO_QUALITY_HIGH: number;
    static readonly SSAOBlur: { readonly SSAO_BLUR_DISABLED: number; readonly SSAO_BLUR_1x1: number; readonly SSAO_BLUR_2x2: number; readonly SSAO_BLUR_3x3: number };
    static readonly ToneMapper: { readonly TONE_MAPPER_LINEAR: number; readonly TONE_MAPPER_REINHARDT: number; readonly TONE_MAPPER_FILMIC: number; readonly TONE_MAPPER_ACES: number; readonly TONE_MAPPER_ACES_FITTED: number };
    static readonly GlowBlendMode: { readonly GLOW_BLEND_MODE_ADDITIVE: number; readonly GLOW_BLEND_MODE_SCREEN: number; readonly GLOW_BLEND_MODE_SOFTLIGHT: number; readonly GLOW_BLEND_MODE_REPLACE: number };
    static readonly BGMode: { readonly BG_KEEP: number; readonly BG_CLEAR_COLOR: number; readonly BG_COLOR: number; readonly BG_SKY: number; readonly BG_COLOR_SKY: number; readonly BG_CANVAS: number; readonly BG_CAMERA_FEED: number; readonly BG_MAX: number };
    static readonly SSAOQuality: { readonly SSAO_QUALITY_LOW: number; readonly SSAO_QUALITY_MEDIUM: number; readonly SSAO_QUALITY_HIGH: number };
    static readonly DOFBlurQuality: { readonly DOF_BLUR_QUALITY_LOW: number; readonly DOF_BLUR_QUALITY_MEDIUM: number; readonly DOF_BLUR_QUALITY_HIGH: number };
}

declare class ClippedCamera extends Camera {
    static new(): ClippedCamera;
    set_margin(margin: number): void;
    get_margin(): number;
    set_process_mode(process_mode: number): void;
    get_process_mode(): number;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_collision_mask_bit(bit: number, value: boolean): void;
    get_collision_mask_bit(bit: number): boolean;
    add_exception_rid(rid: RID): void;
    add_exception(node: GodotObject): void;
    remove_exception_rid(rid: RID): void;
    remove_exception(node: GodotObject): void;
    set_clip_to_areas(enable: boolean): void;
    is_clip_to_areas_enabled(): boolean;
    get_clip_offset(): number;
    set_clip_to_bodies(enable: boolean): void;
    is_clip_to_bodies_enabled(): boolean;
    clear_exceptions(): void;
    margin: number;
    process_mode: number;
    collision_mask: number;
    clip_to_areas: boolean;
    clip_to_bodies: boolean;
    static readonly CLIP_PROCESS_PHYSICS: number;
    static readonly CLIP_PROCESS_IDLE: number;
    static readonly ProcessMode: { readonly CLIP_PROCESS_PHYSICS: number; readonly CLIP_PROCESS_IDLE: number };
}

declare class Listener extends Spatial {
    static new(): Listener;
    make_current(): void;
    clear_current(): void;
    is_current(): boolean;
    get_listener_transform(): Transform;
}

declare class ARVRCamera extends Camera {
    static new(): ARVRCamera;
}

declare class ARVRController extends Spatial {
    static new(): ARVRController;
    set_controller_id(controller_id: number): void;
    get_controller_id(): number;
    get_controller_name(): string;
    get_joystick_id(): number;
    is_button_pressed(button: number): number;
    get_joystick_axis(axis: number): number;
    get_is_active(): boolean;
    get_hand(): number;
    get_rumble(): number;
    set_rumble(rumble: number): void;
    get_mesh(): Mesh;
    controller_id: number;
    rumble: number;
}

declare class Mesh extends Resource {
    static new(): Mesh;
    set_lightmap_size_hint(size: Vector2): void;
    get_lightmap_size_hint(): Vector2;
    get_aabb(): AABB;
    get_surface_count(): number;
    surface_get_arrays(surf_idx: number): any[];
    surface_get_blend_shape_arrays(surf_idx: number): any[];
    surface_set_material(surf_idx: number, material: Material): void;
    surface_get_material(surf_idx: number): Material;
    create_trimesh_shape(): Shape;
    create_convex_shape(clean?: boolean, simplify?: boolean): Shape;
    create_outline(margin: number): Mesh;
    get_faces(): Vector3[];
    generate_triangle_mesh(): TriangleMesh;
    lightmap_size_hint: Vector2;
    static readonly PRIMITIVE_POINTS: number;
    static readonly PRIMITIVE_LINES: number;
    static readonly PRIMITIVE_LINE_STRIP: number;
    static readonly PRIMITIVE_LINE_LOOP: number;
    static readonly PRIMITIVE_TRIANGLES: number;
    static readonly PRIMITIVE_TRIANGLE_STRIP: number;
    static readonly PRIMITIVE_TRIANGLE_FAN: number;
    static readonly BLEND_SHAPE_MODE_NORMALIZED: number;
    static readonly BLEND_SHAPE_MODE_RELATIVE: number;
    static readonly ARRAY_FORMAT_VERTEX: number;
    static readonly ARRAY_FORMAT_NORMAL: number;
    static readonly ARRAY_FORMAT_TANGENT: number;
    static readonly ARRAY_FORMAT_COLOR: number;
    static readonly ARRAY_FORMAT_TEX_UV: number;
    static readonly ARRAY_FORMAT_TEX_UV2: number;
    static readonly ARRAY_FORMAT_BONES: number;
    static readonly ARRAY_FORMAT_WEIGHTS: number;
    static readonly ARRAY_FORMAT_INDEX: number;
    static readonly ARRAY_COMPRESS_BASE: number;
    static readonly ARRAY_COMPRESS_VERTEX: number;
    static readonly ARRAY_COMPRESS_NORMAL: number;
    static readonly ARRAY_COMPRESS_TANGENT: number;
    static readonly ARRAY_COMPRESS_COLOR: number;
    static readonly ARRAY_COMPRESS_TEX_UV: number;
    static readonly ARRAY_COMPRESS_TEX_UV2: number;
    static readonly ARRAY_COMPRESS_BONES: number;
    static readonly ARRAY_COMPRESS_WEIGHTS: number;
    static readonly ARRAY_COMPRESS_INDEX: number;
    static readonly ARRAY_FLAG_USE_2D_VERTICES: number;
    static readonly ARRAY_FLAG_USE_16_BIT_BONES: number;
    static readonly ARRAY_FLAG_USE_OCTAHEDRAL_COMPRESSION: number;
    static readonly ARRAY_FLAG_USE_VERTEX_CACHE_OPTIMIZATION: number;
    static readonly ARRAY_COMPRESS_DEFAULT: number;
    static readonly ARRAY_VERTEX: number;
    static readonly ARRAY_NORMAL: number;
    static readonly ARRAY_TANGENT: number;
    static readonly ARRAY_COLOR: number;
    static readonly ARRAY_TEX_UV: number;
    static readonly ARRAY_TEX_UV2: number;
    static readonly ARRAY_BONES: number;
    static readonly ARRAY_WEIGHTS: number;
    static readonly ARRAY_INDEX: number;
    static readonly ARRAY_MAX: number;
    static readonly BlendShapeMode: { readonly BLEND_SHAPE_MODE_NORMALIZED: number; readonly BLEND_SHAPE_MODE_RELATIVE: number };
    static readonly PrimitiveType: { readonly PRIMITIVE_POINTS: number; readonly PRIMITIVE_LINES: number; readonly PRIMITIVE_LINE_STRIP: number; readonly PRIMITIVE_LINE_LOOP: number; readonly PRIMITIVE_TRIANGLES: number; readonly PRIMITIVE_TRIANGLE_STRIP: number; readonly PRIMITIVE_TRIANGLE_FAN: number };
    static readonly ArrayFormat: { readonly ARRAY_FORMAT_VERTEX: number; readonly ARRAY_FORMAT_NORMAL: number; readonly ARRAY_FORMAT_TANGENT: number; readonly ARRAY_FORMAT_COLOR: number; readonly ARRAY_FORMAT_TEX_UV: number; readonly ARRAY_FORMAT_TEX_UV2: number; readonly ARRAY_FORMAT_BONES: number; readonly ARRAY_FORMAT_WEIGHTS: number; readonly ARRAY_FORMAT_INDEX: number; readonly ARRAY_COMPRESS_BASE: number; readonly ARRAY_COMPRESS_VERTEX: number; readonly ARRAY_COMPRESS_NORMAL: number; readonly ARRAY_COMPRESS_TANGENT: number; readonly ARRAY_COMPRESS_COLOR: number; readonly ARRAY_COMPRESS_TEX_UV: number; readonly ARRAY_COMPRESS_TEX_UV2: number; readonly ARRAY_COMPRESS_BONES: number; readonly ARRAY_COMPRESS_WEIGHTS: number; readonly ARRAY_COMPRESS_INDEX: number; readonly ARRAY_FLAG_USE_2D_VERTICES: number; readonly ARRAY_FLAG_USE_16_BIT_BONES: number; readonly ARRAY_FLAG_USE_OCTAHEDRAL_COMPRESSION: number; readonly ARRAY_FLAG_USE_VERTEX_CACHE_OPTIMIZATION: number; readonly ARRAY_COMPRESS_DEFAULT: number };
    static readonly ArrayType: { readonly ARRAY_VERTEX: number; readonly ARRAY_NORMAL: number; readonly ARRAY_TANGENT: number; readonly ARRAY_COLOR: number; readonly ARRAY_TEX_UV: number; readonly ARRAY_TEX_UV2: number; readonly ARRAY_BONES: number; readonly ARRAY_WEIGHTS: number; readonly ARRAY_INDEX: number; readonly ARRAY_MAX: number };
}

declare class ARVRAnchor extends Spatial {
    static new(): ARVRAnchor;
    set_anchor_id(anchor_id: number): void;
    get_anchor_id(): number;
    get_anchor_name(): string;
    get_is_active(): boolean;
    get_size(): Vector3;
    get_plane(): Plane;
    get_mesh(): Mesh;
    anchor_id: number;
}

declare class ARVROrigin extends Spatial {
    static new(): ARVROrigin;
    set_world_scale(world_scale: number): void;
    get_world_scale(): number;
    world_scale: number;
}

declare class InterpolatedCamera extends Camera {
    static new(): InterpolatedCamera;
    set_target_path(target_path: NodePath | string): void;
    get_target_path(): NodePath;
    set_target(target: GodotObject): void;
    set_speed(speed: number): void;
    get_speed(): number;
    set_interpolation_enabled(target_path: boolean): void;
    is_interpolation_enabled(): boolean;
    set_process_mode(mode: number): void;
    get_process_mode(): number;
    target: NodePath | string;
    speed: number;
    enabled: boolean;
    process_mode: number;
    static readonly INTERPOLATED_CAMERA_PROCESS_PHYSICS: number;
    static readonly INTERPOLATED_CAMERA_PROCESS_IDLE: number;
    static readonly InterpolatedCameraProcessMode: { readonly INTERPOLATED_CAMERA_PROCESS_PHYSICS: number; readonly INTERPOLATED_CAMERA_PROCESS_IDLE: number };
}

declare class MeshInstance extends GeometryInstance {
    static new(): MeshInstance;
    set_mesh(mesh: Mesh): void;
    get_mesh(): Mesh;
    set_skeleton_path(skeleton_path: NodePath | string): void;
    get_skeleton_path(): NodePath;
    set_skin(skin: Skin): void;
    get_skin(): Skin;
    get_surface_material_count(): number;
    set_surface_material(surface: number, material: Material): void;
    get_surface_material(surface: number): Material;
    get_active_material(surface: number): Material;
    set_software_skinning_transform_normals(enabled: boolean): void;
    is_software_skinning_transform_normals_enabled(): boolean;
    create_trimesh_collision(): void;
    create_multiple_convex_collisions(): void;
    create_convex_collision(clean?: boolean, simplify?: boolean): void;
    _mesh_changed(): void;
    _update_skinning(): void;
    create_debug_tangents(): void;
    is_mergeable_with(other_mesh_instance: Node, shadows_only?: boolean): boolean;
    merge_meshes(mesh_instances: any[], use_global_space?: boolean, check_compatibility?: boolean, shadows_only?: boolean): boolean;
    mesh: Mesh;
    skin: Skin;
    skeleton: NodePath | string;
    software_skinning_transform_normals: boolean;
}

declare class LOD extends Spatial {
    static new(): LOD;
    set_hysteresis(distance: number): void;
    get_hysteresis(): number;
    set_lod_priority(priority: number): void;
    get_lod_priority(): number;
    hysteresis: number;
    lod_priority: number;
}

declare class ImmediateGeometry extends GeometryInstance {
    static new(): ImmediateGeometry;
    begin(primitive: number, texture?: Texture): void;
    set_normal(normal: Vector3): void;
    set_tangent(tangent: Plane): void;
    set_color(color: Color): void;
    set_uv(uv: Vector2): void;
    set_uv2(uv: Vector2): void;
    add_vertex(position: Vector3): void;
    add_sphere(lats: number, lons: number, radius: number, add_uv?: boolean): void;
    end(): void;
    clear(): void;
}

declare class SpriteBase3D extends GeometryInstance {
    static new(): SpriteBase3D;
    set_centered(centered: boolean): void;
    is_centered(): boolean;
    set_offset(offset: Vector2): void;
    get_offset(): Vector2;
    set_flip_h(flip_h: boolean): void;
    is_flipped_h(): boolean;
    set_flip_v(flip_v: boolean): void;
    is_flipped_v(): boolean;
    set_modulate(modulate: Color): void;
    get_modulate(): Color;
    set_opacity(opacity: number): void;
    get_opacity(): number;
    set_render_priority(priority: number): void;
    get_render_priority(): number;
    set_pixel_size(pixel_size: number): void;
    get_pixel_size(): number;
    set_axis(axis: number): void;
    get_axis(): number;
    set_draw_flag(flag: number, enabled: boolean): void;
    get_draw_flag(flag: number): boolean;
    set_alpha_cut_mode(mode: number): void;
    get_alpha_cut_mode(): number;
    set_billboard_mode(mode: number): void;
    get_billboard_mode(): number;
    get_item_rect(): Rect2;
    generate_triangle_mesh(): TriangleMesh;
    _queue_update(): void;
    _im_update(): void;
    centered: boolean;
    offset: Vector2;
    flip_h: boolean;
    flip_v: boolean;
    modulate: Color;
    opacity: number;
    pixel_size: number;
    axis: number;
    billboard: number;
    transparent: boolean;
    shaded: boolean;
    double_sided: boolean;
    no_depth_test: boolean;
    fixed_size: boolean;
    alpha_cut: number;
    render_priority: number;
    static readonly FLAG_TRANSPARENT: number;
    static readonly FLAG_SHADED: number;
    static readonly FLAG_DOUBLE_SIDED: number;
    static readonly FLAG_DISABLE_DEPTH_TEST: number;
    static readonly FLAG_FIXED_SIZE: number;
    static readonly FLAG_MAX: number;
    static readonly ALPHA_CUT_DISABLED: number;
    static readonly ALPHA_CUT_DISCARD: number;
    static readonly ALPHA_CUT_OPAQUE_PREPASS: number;
    static readonly DrawFlags: { readonly FLAG_TRANSPARENT: number; readonly FLAG_SHADED: number; readonly FLAG_DOUBLE_SIDED: number; readonly FLAG_DISABLE_DEPTH_TEST: number; readonly FLAG_FIXED_SIZE: number; readonly FLAG_MAX: number };
    static readonly AlphaCutMode: { readonly ALPHA_CUT_DISABLED: number; readonly ALPHA_CUT_DISCARD: number; readonly ALPHA_CUT_OPAQUE_PREPASS: number };
}

declare class Sprite3D extends SpriteBase3D {
    static new(): Sprite3D;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_region(enabled: boolean): void;
    is_region(): boolean;
    set_region_rect(rect: Rect2): void;
    get_region_rect(): Rect2;
    set_frame(frame: number): void;
    get_frame(): number;
    set_frame_coords(coords: Vector2): void;
    get_frame_coords(): Vector2;
    set_vframes(vframes: number): void;
    get_vframes(): number;
    set_hframes(hframes: number): void;
    get_hframes(): number;
    texture: Texture;
    hframes: number;
    vframes: number;
    frame: number;
    frame_coords: Vector2;
    region_enabled: boolean;
    region_rect: Rect2;
}

declare class AnimatedSprite3D extends SpriteBase3D {
    static new(): AnimatedSprite3D;
    set_sprite_frames(sprite_frames: SpriteFrames): void;
    get_sprite_frames(): SpriteFrames;
    set_animation(animation: string): void;
    get_animation(): string;
    _set_playing(playing: boolean): void;
    _is_playing(): boolean;
    play(anim?: string): void;
    stop(): void;
    is_playing(): boolean;
    set_frame(frame: number): void;
    get_frame(): number;
    _res_changed(): void;
    frames: SpriteFrames;
    animation: string;
    frame: number;
    playing: boolean;
}

declare class SpriteFrames extends Resource {
    static new(): SpriteFrames;
    add_animation(anim: string): void;
    has_animation(anim: string): boolean;
    remove_animation(anim: string): void;
    rename_animation(anim: string, newname: string): void;
    get_animation_names(): string[];
    set_animation_speed(anim: string, speed: number): void;
    get_animation_speed(anim: string): number;
    set_animation_loop(anim: string, loop: boolean): void;
    get_animation_loop(anim: string): boolean;
    add_frame(anim: string, frame: Texture, at_position?: number): void;
    get_frame_count(anim: string): number;
    get_frame(anim: string, idx: number): Texture;
    set_frame(anim: string, idx: number, txt: Texture): void;
    remove_frame(anim: string, idx: number): void;
    clear(anim: string): void;
    clear_all(): void;
    _set_frames(arg0: any[]): void;
    _get_frames(): any[];
    _set_animations(arg0: any[]): void;
    _get_animations(): any[];
    frames: any[];
    animations: any[];
}

declare class Label3D extends GeometryInstance {
    static new(): Label3D;
    set_horizontal_alignment(alignment: number): void;
    get_horizontal_alignment(): number;
    set_vertical_alignment(alignment: number): void;
    get_vertical_alignment(): number;
    set_modulate(modulate: Color): void;
    get_modulate(): Color;
    set_outline_modulate(modulate: Color): void;
    get_outline_modulate(): Color;
    set_text(text: string): void;
    get_text(): string;
    set_uppercase(enable: boolean): void;
    is_uppercase(): boolean;
    set_render_priority(priority: number): void;
    get_render_priority(): number;
    set_outline_render_priority(priority: number): void;
    get_outline_render_priority(): number;
    set_font(font: Font): void;
    get_font(): Font;
    set_line_spacing(line_spacing: number): void;
    get_line_spacing(): number;
    set_autowrap(autowrap_mode: boolean): void;
    get_autowrap(): boolean;
    set_width(width: number): void;
    get_width(): number;
    set_pixel_size(pixel_size: number): void;
    get_pixel_size(): number;
    set_offset(offset: Vector2): void;
    get_offset(): Vector2;
    set_draw_flag(flag: number, enabled: boolean): void;
    get_draw_flag(flag: number): boolean;
    set_billboard_mode(mode: number): void;
    get_billboard_mode(): number;
    set_alpha_cut_mode(mode: number): void;
    get_alpha_cut_mode(): number;
    set_alpha_scissor_threshold(threshold: number): void;
    get_alpha_scissor_threshold(): number;
    generate_triangle_mesh(): TriangleMesh;
    _queue_update(): void;
    _font_changed(): void;
    _im_update(): void;
    pixel_size: number;
    offset: Vector2;
    billboard: number;
    shaded: boolean;
    double_sided: boolean;
    no_depth_test: boolean;
    fixed_size: boolean;
    alpha_cut: number;
    alpha_scissor_threshold: number;
    render_priority: number;
    outline_render_priority: number;
    modulate: Color;
    outline_modulate: Color;
    text: string;
    font: Font;
    horizontal_alignment: number;
    vertical_alignment: number;
    uppercase: boolean;
    line_spacing: number;
    autowrap: boolean;
    width: number;
    static readonly FLAG_SHADED: number;
    static readonly FLAG_DOUBLE_SIDED: number;
    static readonly FLAG_DISABLE_DEPTH_TEST: number;
    static readonly FLAG_FIXED_SIZE: number;
    static readonly FLAG_MAX: number;
    static readonly ALPHA_CUT_DISABLED: number;
    static readonly ALPHA_CUT_DISCARD: number;
    static readonly ALPHA_CUT_OPAQUE_PREPASS: number;
    static readonly ALIGN_LEFT: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_RIGHT: number;
    static readonly ALIGN_FILL: number;
    static readonly VALIGN_TOP: number;
    static readonly VALIGN_CENTER: number;
    static readonly VALIGN_BOTTOM: number;
    static readonly VALIGN_FILL: number;
    static readonly Align: { readonly ALIGN_LEFT: number; readonly ALIGN_CENTER: number; readonly ALIGN_RIGHT: number; readonly ALIGN_FILL: number };
    static readonly DrawFlags: { readonly FLAG_SHADED: number; readonly FLAG_DOUBLE_SIDED: number; readonly FLAG_DISABLE_DEPTH_TEST: number; readonly FLAG_FIXED_SIZE: number; readonly FLAG_MAX: number };
    static readonly AlphaCutMode: { readonly ALPHA_CUT_DISABLED: number; readonly ALPHA_CUT_DISCARD: number; readonly ALPHA_CUT_OPAQUE_PREPASS: number };
    static readonly VAlign: { readonly VALIGN_TOP: number; readonly VALIGN_CENTER: number; readonly VALIGN_BOTTOM: number; readonly VALIGN_FILL: number };
}

declare class Font extends Resource {
    static new(): Font;
    draw(canvas_item: RID, position: Vector2, string: string, modulate?: Color, clip_w?: number, outline_modulate?: Color): void;
    get_ascent(): number;
    get_descent(): number;
    get_height(): number;
    is_distance_field_hint(): boolean;
    get_char_size(char: number, next?: number): Vector2;
    get_string_size(string: string): Vector2;
    get_wordwrap_string_size(string: string, width: number): Vector2;
    has_outline(): boolean;
    draw_char(canvas_item: RID, position: Vector2, char: number, next?: number, modulate?: Color, outline?: boolean): number;
    get_char_texture(char: number, next?: number, outline?: boolean): RID;
    get_char_texture_size(char: number, next?: number, outline?: boolean): Vector2;
    get_char_tx_offset(char: number, next?: number, outline?: boolean): Vector2;
    get_char_tx_size(char: number, next?: number, outline?: boolean): Vector2;
    get_char_tx_uv_rect(char: number, next?: number, outline?: boolean): Rect2;
    update_changes(): void;
    get_char_contours(char: number, next?: number): Record<string, any>;
    static readonly CONTOUR_CURVE_TAG_ON: number;
    static readonly CONTOUR_CURVE_TAG_OFF_CONIC: number;
    static readonly CONTOUR_CURVE_TAG_OFF_CUBIC: number;
    static readonly ContourPointTag: { readonly CONTOUR_CURVE_TAG_ON: number; readonly CONTOUR_CURVE_TAG_OFF_CONIC: number; readonly CONTOUR_CURVE_TAG_OFF_CUBIC: number };
}

declare class Light extends VisualInstance {
    static new(): Light;
    set_editor_only(editor_only: boolean): void;
    is_editor_only(): boolean;
    set_param(param: number, value: number): void;
    get_param(param: number): number;
    set_shadow(enabled: boolean): void;
    has_shadow(): boolean;
    set_negative(enabled: boolean): void;
    is_negative(): boolean;
    set_cull_mask(cull_mask: number): void;
    get_cull_mask(): number;
    set_color(color: Color): void;
    get_color(): Color;
    set_shadow_reverse_cull_face(enable: boolean): void;
    get_shadow_reverse_cull_face(): boolean;
    set_shadow_color(shadow_color: Color): void;
    get_shadow_color(): Color;
    set_bake_mode(bake_mode: number): void;
    get_bake_mode(): number;
    set_blob_shadow(enabled: boolean): void;
    has_blob_shadow(): boolean;
    set_blob_shadow_param(parameter: number, value: number): void;
    get_blob_shadow_param(arg0: number): number;
    set_blob_shadow_shadow_only(enabled: boolean): void;
    is_blob_shadow_shadow_only(): boolean;
    light_color: Color;
    light_energy: number;
    light_indirect_energy: number;
    light_size: number;
    light_negative: boolean;
    light_specular: number;
    light_bake_mode: number;
    light_cull_mask: number;
    shadow_enabled: boolean;
    shadow_color: Color;
    shadow_bias: number;
    shadow_contact: number;
    shadow_reverse_cull_face: boolean;
    blob_shadow_enabled: boolean;
    blob_shadow_shadow_only: boolean;
    blob_shadow_intensity: number;
    blob_shadow_range_max: number;
    blob_shadow_range_hardness: number;
    editor_only: boolean;
    static readonly PARAM_ENERGY: number;
    static readonly PARAM_INDIRECT_ENERGY: number;
    static readonly PARAM_SIZE: number;
    static readonly PARAM_SPECULAR: number;
    static readonly PARAM_RANGE: number;
    static readonly PARAM_ATTENUATION: number;
    static readonly PARAM_SPOT_ANGLE: number;
    static readonly PARAM_SPOT_ATTENUATION: number;
    static readonly PARAM_CONTACT_SHADOW_SIZE: number;
    static readonly PARAM_SHADOW_MAX_DISTANCE: number;
    static readonly PARAM_SHADOW_SPLIT_1_OFFSET: number;
    static readonly PARAM_SHADOW_SPLIT_2_OFFSET: number;
    static readonly PARAM_SHADOW_SPLIT_3_OFFSET: number;
    static readonly PARAM_SHADOW_NORMAL_BIAS: number;
    static readonly PARAM_SHADOW_BIAS: number;
    static readonly PARAM_SHADOW_BIAS_SPLIT_SCALE: number;
    static readonly PARAM_SHADOW_FADE_START: number;
    static readonly PARAM_MAX: number;
    static readonly BLOB_SHADOW_PARAM_RANGE_HARDNESS: number;
    static readonly BLOB_SHADOW_PARAM_RANGE_MAX: number;
    static readonly BLOB_SHADOW_PARAM_INTENSITY: number;
    static readonly BLOB_SHADOW_PARAM_MAX: number;
    static readonly BAKE_DISABLED: number;
    static readonly BAKE_INDIRECT: number;
    static readonly BAKE_ALL: number;
    static readonly BlobShadowParam: { readonly BLOB_SHADOW_PARAM_RANGE_HARDNESS: number; readonly BLOB_SHADOW_PARAM_RANGE_MAX: number; readonly BLOB_SHADOW_PARAM_INTENSITY: number; readonly BLOB_SHADOW_PARAM_MAX: number };
    static readonly BakeMode: { readonly BAKE_DISABLED: number; readonly BAKE_INDIRECT: number; readonly BAKE_ALL: number };
    static readonly Param: { readonly PARAM_ENERGY: number; readonly PARAM_INDIRECT_ENERGY: number; readonly PARAM_SIZE: number; readonly PARAM_SPECULAR: number; readonly PARAM_RANGE: number; readonly PARAM_ATTENUATION: number; readonly PARAM_SPOT_ANGLE: number; readonly PARAM_SPOT_ATTENUATION: number; readonly PARAM_CONTACT_SHADOW_SIZE: number; readonly PARAM_SHADOW_MAX_DISTANCE: number; readonly PARAM_SHADOW_SPLIT_1_OFFSET: number; readonly PARAM_SHADOW_SPLIT_2_OFFSET: number; readonly PARAM_SHADOW_SPLIT_3_OFFSET: number; readonly PARAM_SHADOW_NORMAL_BIAS: number; readonly PARAM_SHADOW_BIAS: number; readonly PARAM_SHADOW_BIAS_SPLIT_SCALE: number; readonly PARAM_SHADOW_FADE_START: number; readonly PARAM_MAX: number };
}

declare class DirectionalLight extends Light {
    static new(): DirectionalLight;
    set_shadow_mode(mode: number): void;
    get_shadow_mode(): number;
    set_shadow_depth_range(mode: number): void;
    get_shadow_depth_range(): number;
    set_blend_splits(enabled: boolean): void;
    is_blend_splits_enabled(): boolean;
    directional_shadow_mode: number;
    directional_shadow_split_1: number;
    directional_shadow_split_2: number;
    directional_shadow_split_3: number;
    directional_shadow_blend_splits: boolean;
    directional_shadow_fade_start: number;
    directional_shadow_normal_bias: number;
    directional_shadow_bias_split_scale: number;
    directional_shadow_depth_range: number;
    directional_shadow_max_distance: number;
    static readonly SHADOW_ORTHOGONAL: number;
    static readonly SHADOW_PARALLEL_2_SPLITS: number;
    static readonly SHADOW_PARALLEL_3_SPLITS: number;
    static readonly SHADOW_PARALLEL_4_SPLITS: number;
    static readonly SHADOW_DEPTH_RANGE_STABLE: number;
    static readonly SHADOW_DEPTH_RANGE_OPTIMIZED: number;
    static readonly ShadowMode: { readonly SHADOW_ORTHOGONAL: number; readonly SHADOW_PARALLEL_2_SPLITS: number; readonly SHADOW_PARALLEL_3_SPLITS: number; readonly SHADOW_PARALLEL_4_SPLITS: number };
    static readonly ShadowDepthRange: { readonly SHADOW_DEPTH_RANGE_STABLE: number; readonly SHADOW_DEPTH_RANGE_OPTIMIZED: number };
}

declare class OmniLight extends Light {
    static new(): OmniLight;
    set_shadow_mode(mode: number): void;
    get_shadow_mode(): number;
    set_shadow_detail(detail: number): void;
    get_shadow_detail(): number;
    omni_range: number;
    omni_attenuation: number;
    omni_shadow_mode: number;
    omni_shadow_detail: number;
    static readonly SHADOW_DUAL_PARABOLOID: number;
    static readonly SHADOW_CUBE: number;
    static readonly SHADOW_DETAIL_VERTICAL: number;
    static readonly SHADOW_DETAIL_HORIZONTAL: number;
    static readonly ShadowMode: { readonly SHADOW_DUAL_PARABOLOID: number; readonly SHADOW_CUBE: number };
    static readonly ShadowDetail: { readonly SHADOW_DETAIL_VERTICAL: number; readonly SHADOW_DETAIL_HORIZONTAL: number };
}

declare class SpotLight extends Light {
    static new(): SpotLight;
    spot_range: number;
    spot_attenuation: number;
    spot_angle: number;
    spot_angle_attenuation: number;
}

declare class ReflectionProbe extends VisualInstance {
    static new(): ReflectionProbe;
    set_intensity(intensity: number): void;
    get_intensity(): number;
    set_interior_ambient(ambient: Color): void;
    get_interior_ambient(): Color;
    set_interior_ambient_energy(ambient_energy: number): void;
    get_interior_ambient_energy(): number;
    set_interior_ambient_probe_contribution(ambient_probe_contribution: number): void;
    get_interior_ambient_probe_contribution(): number;
    set_max_distance(max_distance: number): void;
    get_max_distance(): number;
    set_extents(extents: Vector3): void;
    get_extents(): Vector3;
    set_origin_offset(origin_offset: Vector3): void;
    get_origin_offset(): Vector3;
    set_as_interior(enable: boolean): void;
    is_set_as_interior(): boolean;
    set_enable_box_projection(enable: boolean): void;
    is_box_projection_enabled(): boolean;
    set_enable_shadows(enable: boolean): void;
    are_shadows_enabled(): boolean;
    set_cull_mask(layers: number): void;
    get_cull_mask(): number;
    set_update_mode(mode: number): void;
    get_update_mode(): number;
    update_mode: number;
    intensity: number;
    max_distance: number;
    extents: Vector3;
    origin_offset: Vector3;
    box_projection: boolean;
    enable_shadows: boolean;
    cull_mask: number;
    interior_enable: boolean;
    interior_ambient_color: Color;
    interior_ambient_energy: number;
    interior_ambient_contrib: number;
    static readonly UPDATE_ONCE: number;
    static readonly UPDATE_ALWAYS: number;
    static readonly UpdateMode: { readonly UPDATE_ONCE: number; readonly UPDATE_ALWAYS: number };
}

declare class GIProbe extends VisualInstance {
    static new(): GIProbe;
    set_probe_data(data: GIProbeData): void;
    get_probe_data(): GIProbeData;
    set_subdiv(subdiv: number): void;
    get_subdiv(): number;
    set_extents(extents: Vector3): void;
    get_extents(): Vector3;
    set_dynamic_range(max: number): void;
    get_dynamic_range(): number;
    set_energy(max: number): void;
    get_energy(): number;
    set_bias(max: number): void;
    get_bias(): number;
    set_normal_bias(max: number): void;
    get_normal_bias(): number;
    set_propagation(max: number): void;
    get_propagation(): number;
    set_interior(enable: boolean): void;
    is_interior(): boolean;
    set_compress(enable: boolean): void;
    is_compressed(): boolean;
    bake(from_node?: Node, create_visual_debug?: boolean): void;
    debug_bake(): void;
    subdiv: number;
    extents: Vector3;
    dynamic_range: number;
    energy: number;
    propagation: number;
    bias: number;
    normal_bias: number;
    interior: boolean;
    compress: boolean;
    data: GIProbeData;
    static readonly SUBDIV_64: number;
    static readonly SUBDIV_128: number;
    static readonly SUBDIV_256: number;
    static readonly SUBDIV_512: number;
    static readonly SUBDIV_MAX: number;
    static readonly Subdiv: { readonly SUBDIV_64: number; readonly SUBDIV_128: number; readonly SUBDIV_256: number; readonly SUBDIV_512: number; readonly SUBDIV_MAX: number };
}

declare class GIProbeData extends Resource {
    static new(): GIProbeData;
    set_bounds(bounds: AABB): void;
    get_bounds(): AABB;
    set_cell_size(cell_size: number): void;
    get_cell_size(): number;
    set_to_cell_xform(to_cell_xform: Transform): void;
    get_to_cell_xform(): Transform;
    set_dynamic_data(dynamic_data: Int32Array): void;
    get_dynamic_data(): Int32Array;
    set_dynamic_range(dynamic_range: number): void;
    get_dynamic_range(): number;
    set_energy(energy: number): void;
    get_energy(): number;
    set_bias(bias: number): void;
    get_bias(): number;
    set_normal_bias(bias: number): void;
    get_normal_bias(): number;
    set_propagation(propagation: number): void;
    get_propagation(): number;
    set_interior(interior: boolean): void;
    is_interior(): boolean;
    set_compress(compress: boolean): void;
    is_compressed(): boolean;
    bounds: AABB;
    cell_size: number;
    to_cell_xform: Transform;
    dynamic_data: Int32Array;
    dynamic_range: number;
    energy: number;
    bias: number;
    normal_bias: number;
    propagation: number;
    interior: boolean;
    compress: boolean;
}

declare class BakedLightmap extends VisualInstance {
    static new(): BakedLightmap;
    set_light_data(data: BakedLightmapData): void;
    get_light_data(): BakedLightmapData;
    set_bake_quality(quality: number): void;
    get_bake_quality(): number;
    set_bounces(bounces: number): void;
    get_bounces(): number;
    set_bounce_indirect_energy(bounce_indirect_energy: number): void;
    get_bounce_indirect_energy(): number;
    set_bias(bias: number): void;
    get_bias(): number;
    set_environment_mode(mode: number): void;
    get_environment_mode(): number;
    set_environment_custom_sky(sky: Sky): void;
    get_environment_custom_sky(): Sky;
    set_environment_custom_sky_rotation_degrees(rotation: Vector3): void;
    get_environment_custom_sky_rotation_degrees(): Vector3;
    set_environment_custom_color(color: Color): void;
    get_environment_custom_color(): Color;
    set_environment_custom_energy(energy: number): void;
    get_environment_custom_energy(): number;
    set_environment_min_light(min_light: Color): void;
    get_environment_min_light(): Color;
    set_use_denoiser(use_denoiser: boolean): void;
    is_using_denoiser(): boolean;
    set_use_hdr(use_denoiser: boolean): void;
    is_using_hdr(): boolean;
    set_use_color(use_denoiser: boolean): void;
    is_using_color(): boolean;
    set_generate_atlas(enabled: boolean): void;
    is_generate_atlas_enabled(): boolean;
    set_max_atlas_size(max_atlas_size: number): void;
    get_max_atlas_size(): number;
    set_capture_quality(capture_quality: number): void;
    get_capture_quality(): number;
    set_extents(extents: Vector3): void;
    get_extents(): Vector3;
    set_default_texels_per_unit(texels: number): void;
    get_default_texels_per_unit(): number;
    set_capture_propagation(propagation: number): void;
    get_capture_propagation(): number;
    set_capture_enabled(enabled: boolean): void;
    get_capture_enabled(): boolean;
    set_capture_cell_size(capture_cell_size: number): void;
    get_capture_cell_size(): number;
    set_image_path(image_path: string): void;
    get_image_path(): string;
    bake(from_node?: Node, data_save_path?: string): number;
    extents: Vector3;
    quality: number;
    bounces: number;
    bounce_indirect_energy: number;
    use_denoiser: boolean;
    use_hdr: boolean;
    use_color: boolean;
    bias: number;
    default_texels_per_unit: number;
    atlas_generate: boolean;
    atlas_max_size: number;
    environment_mode: number;
    environment_custom_sky: Sky;
    environment_custom_sky_rotation_degrees: Vector3;
    environment_custom_color: Color;
    environment_custom_energy: number;
    environment_min_light: Color;
    capture_enabled: boolean;
    capture_cell_size: number;
    capture_quality: number;
    capture_propagation: number;
    image_path: string;
    light_data: BakedLightmapData;
    static readonly BAKE_QUALITY_LOW: number;
    static readonly BAKE_QUALITY_MEDIUM: number;
    static readonly BAKE_QUALITY_HIGH: number;
    static readonly BAKE_QUALITY_ULTRA: number;
    static readonly BAKE_ERROR_OK: number;
    static readonly BAKE_ERROR_NO_SAVE_PATH: number;
    static readonly BAKE_ERROR_NO_MESHES: number;
    static readonly BAKE_ERROR_CANT_CREATE_IMAGE: number;
    static readonly BAKE_ERROR_LIGHTMAP_SIZE: number;
    static readonly BAKE_ERROR_INVALID_MESH: number;
    static readonly BAKE_ERROR_USER_ABORTED: number;
    static readonly BAKE_ERROR_NO_LIGHTMAPPER: number;
    static readonly BAKE_ERROR_NO_ROOT: number;
    static readonly ENVIRONMENT_MODE_DISABLED: number;
    static readonly ENVIRONMENT_MODE_SCENE: number;
    static readonly ENVIRONMENT_MODE_CUSTOM_SKY: number;
    static readonly ENVIRONMENT_MODE_CUSTOM_COLOR: number;
    static readonly BakeQuality: { readonly BAKE_QUALITY_LOW: number; readonly BAKE_QUALITY_MEDIUM: number; readonly BAKE_QUALITY_HIGH: number; readonly BAKE_QUALITY_ULTRA: number };
    static readonly BakeError: { readonly BAKE_ERROR_OK: number; readonly BAKE_ERROR_NO_SAVE_PATH: number; readonly BAKE_ERROR_NO_MESHES: number; readonly BAKE_ERROR_CANT_CREATE_IMAGE: number; readonly BAKE_ERROR_LIGHTMAP_SIZE: number; readonly BAKE_ERROR_INVALID_MESH: number; readonly BAKE_ERROR_USER_ABORTED: number; readonly BAKE_ERROR_NO_LIGHTMAPPER: number; readonly BAKE_ERROR_NO_ROOT: number };
    static readonly EnvironmentMode: { readonly ENVIRONMENT_MODE_DISABLED: number; readonly ENVIRONMENT_MODE_SCENE: number; readonly ENVIRONMENT_MODE_CUSTOM_SKY: number; readonly ENVIRONMENT_MODE_CUSTOM_COLOR: number };
}

declare class Sky extends Resource {
    static new(): Sky;
    set_radiance_size(size: number): void;
    get_radiance_size(): number;
    radiance_size: number;
    static readonly RADIANCE_SIZE_32: number;
    static readonly RADIANCE_SIZE_64: number;
    static readonly RADIANCE_SIZE_128: number;
    static readonly RADIANCE_SIZE_256: number;
    static readonly RADIANCE_SIZE_512: number;
    static readonly RADIANCE_SIZE_1024: number;
    static readonly RADIANCE_SIZE_2048: number;
    static readonly RADIANCE_SIZE_MAX: number;
    static readonly RadianceSize: { readonly RADIANCE_SIZE_32: number; readonly RADIANCE_SIZE_64: number; readonly RADIANCE_SIZE_128: number; readonly RADIANCE_SIZE_256: number; readonly RADIANCE_SIZE_512: number; readonly RADIANCE_SIZE_1024: number; readonly RADIANCE_SIZE_2048: number; readonly RADIANCE_SIZE_MAX: number };
}

declare class BakedLightmapData extends Resource {
    static new(): BakedLightmapData;
    _set_user_data(data: any[]): void;
    _get_user_data(): any[];
    set_bounds(bounds: AABB): void;
    get_bounds(): AABB;
    set_cell_space_transform(xform: Transform): void;
    get_cell_space_transform(): Transform;
    set_cell_subdiv(cell_subdiv: number): void;
    get_cell_subdiv(): number;
    set_octree(octree: Uint8Array): void;
    get_octree(): Uint8Array;
    set_energy(energy: number): void;
    get_energy(): number;
    set_interior(interior: boolean): void;
    is_interior(): boolean;
    add_user(path: NodePath | string, lightmap: Resource, lightmap_slice: number, lightmap_uv_rect: Rect2, instance: number): void;
    get_user_count(): number;
    get_user_path(user_idx: number): NodePath;
    get_user_lightmap(user_idx: number): Resource;
    clear_users(): void;
    clear_data(): void;
    bounds: AABB;
    cell_space_transform: Transform;
    cell_subdiv: number;
    energy: number;
    interior: boolean;
    octree: Uint8Array;
    user_data: any[];
}

declare class Particles extends GeometryInstance {
    static new(): Particles;
    set_emitting(emitting: boolean): void;
    set_amount(amount: number): void;
    set_lifetime(secs: number): void;
    set_one_shot(enable: boolean): void;
    set_pre_process_time(secs: number): void;
    set_explosiveness_ratio(ratio: number): void;
    set_randomness_ratio(ratio: number): void;
    set_visibility_aabb(aabb: AABB): void;
    set_use_local_coordinates(enable: boolean): void;
    set_fixed_fps(fps: number): void;
    set_fractional_delta(enable: boolean): void;
    set_process_material(material: Material): void;
    set_speed_scale(scale: number): void;
    is_emitting(): boolean;
    get_amount(): number;
    get_lifetime(): number;
    get_one_shot(): boolean;
    get_pre_process_time(): number;
    get_explosiveness_ratio(): number;
    get_randomness_ratio(): number;
    get_visibility_aabb(): AABB;
    get_use_local_coordinates(): boolean;
    get_fixed_fps(): number;
    get_fractional_delta(): boolean;
    get_process_material(): Material;
    get_speed_scale(): number;
    set_draw_order(order: number): void;
    get_draw_order(): number;
    set_draw_passes(passes: number): void;
    set_draw_pass_mesh(pass: number, mesh: Mesh): void;
    get_draw_passes(): number;
    get_draw_pass_mesh(pass: number): Mesh;
    restart(): void;
    capture_aabb(): AABB;
    emitting: boolean;
    amount: number;
    lifetime: number;
    one_shot: boolean;
    preprocess: number;
    speed_scale: number;
    explosiveness: number;
    randomness: number;
    fixed_fps: number;
    fract_delta: boolean;
    visibility_aabb: AABB;
    local_coords: boolean;
    draw_order: number;
    process_material: GodotObject;
    draw_passes: number;
    draw_pass_1: Mesh;
    draw_pass_2: Mesh;
    draw_pass_3: Mesh;
    draw_pass_4: Mesh;
    static readonly DRAW_ORDER_INDEX: number;
    static readonly DRAW_ORDER_LIFETIME: number;
    static readonly DRAW_ORDER_VIEW_DEPTH: number;
    static readonly MAX_DRAW_PASSES: number;
    static readonly DrawOrder: { readonly DRAW_ORDER_INDEX: number; readonly DRAW_ORDER_LIFETIME: number; readonly DRAW_ORDER_VIEW_DEPTH: number };
}

declare class CPUParticles extends GeometryInstance {
    static new(): CPUParticles;
    set_emitting(emitting: boolean): void;
    set_amount(amount: number): void;
    set_lifetime(secs: number): void;
    set_one_shot(enable: boolean): void;
    set_pre_process_time(secs: number): void;
    set_explosiveness_ratio(ratio: number): void;
    set_randomness_ratio(ratio: number): void;
    set_lifetime_randomness(random: number): void;
    set_use_local_coordinates(enable: boolean): void;
    set_fixed_fps(fps: number): void;
    set_fractional_delta(enable: boolean): void;
    set_speed_scale(scale: number): void;
    is_emitting(): boolean;
    get_amount(): number;
    get_lifetime(): number;
    get_one_shot(): boolean;
    get_pre_process_time(): number;
    get_explosiveness_ratio(): number;
    get_randomness_ratio(): number;
    get_lifetime_randomness(): number;
    get_use_local_coordinates(): boolean;
    get_fixed_fps(): number;
    get_fractional_delta(): boolean;
    get_speed_scale(): number;
    set_draw_order(order: number): void;
    get_draw_order(): number;
    set_mesh(mesh: Mesh): void;
    get_mesh(): Mesh;
    restart(): void;
    set_direction(direction: Vector3): void;
    get_direction(): Vector3;
    set_spread(degrees: number): void;
    get_spread(): number;
    set_flatness(amount: number): void;
    get_flatness(): number;
    set_param(param: number, value: number): void;
    get_param(param: number): number;
    set_param_randomness(param: number, randomness: number): void;
    get_param_randomness(param: number): number;
    set_param_curve(param: number, curve: Curve): void;
    get_param_curve(param: number): Curve;
    set_color(color: Color): void;
    get_color(): Color;
    set_color_ramp(ramp: Gradient): void;
    get_color_ramp(): Gradient;
    set_color_initial_ramp(ramp: Gradient): void;
    get_color_initial_ramp(): Gradient;
    set_particle_flag(flag: number, enable: boolean): void;
    get_particle_flag(flag: number): boolean;
    set_emission_shape(shape: number): void;
    get_emission_shape(): number;
    set_emission_sphere_radius(radius: number): void;
    get_emission_sphere_radius(): number;
    set_emission_box_extents(extents: Vector3): void;
    get_emission_box_extents(): Vector3;
    set_emission_points(array: Vector3[]): void;
    get_emission_points(): Vector3[];
    set_emission_normals(array: Vector3[]): void;
    get_emission_normals(): Vector3[];
    set_emission_colors(array: Color[]): void;
    get_emission_colors(): Color[];
    set_emission_ring_radius(radius: number): void;
    get_emission_ring_radius(): number;
    set_emission_ring_inner_radius(offset: number): void;
    get_emission_ring_inner_radius(): number;
    set_emission_ring_height(height: number): void;
    get_emission_ring_height(): number;
    set_emission_ring_axis(axis: Vector3): void;
    get_emission_ring_axis(): Vector3;
    get_gravity(): Vector3;
    set_gravity(accel_vec: Vector3): void;
    convert_from_particles(particles: Node): void;
    _update_render_thread(): void;
    emitting: boolean;
    amount: number;
    lifetime: number;
    one_shot: boolean;
    preprocess: number;
    speed_scale: number;
    explosiveness: number;
    randomness: number;
    lifetime_randomness: number;
    fixed_fps: number;
    fract_delta: boolean;
    local_coords: boolean;
    draw_order: number;
    mesh: Mesh;
    emission_shape: number;
    emission_sphere_radius: number;
    emission_box_extents: Vector3;
    emission_points: Vector3[];
    emission_normals: Vector3[];
    emission_colors: Color[];
    emission_ring_radius: number;
    emission_ring_inner_radius: number;
    emission_ring_height: number;
    emission_ring_axis: Vector3;
    flag_align_y: boolean;
    flag_rotate_y: boolean;
    flag_disable_z: boolean;
    direction: Vector3;
    spread: number;
    flatness: number;
    gravity: Vector3;
    initial_velocity: number;
    initial_velocity_random: number;
    angular_velocity: number;
    angular_velocity_random: number;
    angular_velocity_curve: Curve;
    orbit_velocity: number;
    orbit_velocity_random: number;
    orbit_velocity_curve: Curve;
    linear_accel: number;
    linear_accel_random: number;
    linear_accel_curve: Curve;
    radial_accel: number;
    radial_accel_random: number;
    radial_accel_curve: Curve;
    tangential_accel: number;
    tangential_accel_random: number;
    tangential_accel_curve: Curve;
    damping: number;
    damping_random: number;
    damping_curve: Curve;
    angle: number;
    angle_random: number;
    angle_curve: Curve;
    scale_amount: number;
    scale_amount_random: number;
    scale_amount_curve: Curve;
    color: Color;
    color_ramp: Gradient;
    color_initial_ramp: Gradient;
    hue_variation: number;
    hue_variation_random: number;
    hue_variation_curve: Curve;
    anim_speed: number;
    anim_speed_random: number;
    anim_speed_curve: Curve;
    anim_offset: number;
    anim_offset_random: number;
    anim_offset_curve: Curve;
    static readonly DRAW_ORDER_INDEX: number;
    static readonly DRAW_ORDER_LIFETIME: number;
    static readonly DRAW_ORDER_VIEW_DEPTH: number;
    static readonly PARAM_INITIAL_LINEAR_VELOCITY: number;
    static readonly PARAM_ANGULAR_VELOCITY: number;
    static readonly PARAM_ORBIT_VELOCITY: number;
    static readonly PARAM_LINEAR_ACCEL: number;
    static readonly PARAM_RADIAL_ACCEL: number;
    static readonly PARAM_TANGENTIAL_ACCEL: number;
    static readonly PARAM_DAMPING: number;
    static readonly PARAM_ANGLE: number;
    static readonly PARAM_SCALE: number;
    static readonly PARAM_HUE_VARIATION: number;
    static readonly PARAM_ANIM_SPEED: number;
    static readonly PARAM_ANIM_OFFSET: number;
    static readonly PARAM_MAX: number;
    static readonly FLAG_ALIGN_Y_TO_VELOCITY: number;
    static readonly FLAG_ROTATE_Y: number;
    static readonly FLAG_DISABLE_Z: number;
    static readonly FLAG_MAX: number;
    static readonly EMISSION_SHAPE_POINT: number;
    static readonly EMISSION_SHAPE_SPHERE: number;
    static readonly EMISSION_SHAPE_BOX: number;
    static readonly EMISSION_SHAPE_POINTS: number;
    static readonly EMISSION_SHAPE_DIRECTED_POINTS: number;
    static readonly EMISSION_SHAPE_RING: number;
    static readonly EMISSION_SHAPE_MAX: number;
    static readonly Flags: { readonly FLAG_ALIGN_Y_TO_VELOCITY: number; readonly FLAG_ROTATE_Y: number; readonly FLAG_DISABLE_Z: number; readonly FLAG_MAX: number };
    static readonly EmissionShape: { readonly EMISSION_SHAPE_POINT: number; readonly EMISSION_SHAPE_SPHERE: number; readonly EMISSION_SHAPE_BOX: number; readonly EMISSION_SHAPE_POINTS: number; readonly EMISSION_SHAPE_DIRECTED_POINTS: number; readonly EMISSION_SHAPE_RING: number; readonly EMISSION_SHAPE_MAX: number };
    static readonly Parameter: { readonly PARAM_INITIAL_LINEAR_VELOCITY: number; readonly PARAM_ANGULAR_VELOCITY: number; readonly PARAM_ORBIT_VELOCITY: number; readonly PARAM_LINEAR_ACCEL: number; readonly PARAM_RADIAL_ACCEL: number; readonly PARAM_TANGENTIAL_ACCEL: number; readonly PARAM_DAMPING: number; readonly PARAM_ANGLE: number; readonly PARAM_SCALE: number; readonly PARAM_HUE_VARIATION: number; readonly PARAM_ANIM_SPEED: number; readonly PARAM_ANIM_OFFSET: number; readonly PARAM_MAX: number };
    static readonly DrawOrder: { readonly DRAW_ORDER_INDEX: number; readonly DRAW_ORDER_LIFETIME: number; readonly DRAW_ORDER_VIEW_DEPTH: number };
}

declare class Curve extends Resource {
    static new(): Curve;
    get_point_count(): number;
    add_point(position: Vector2, left_tangent?: number, right_tangent?: number, left_mode?: number, right_mode?: number): number;
    remove_point(index: number): void;
    clear_points(): void;
    get_point_position(index: number): Vector2;
    set_point_value(index: number, y: number): void;
    set_point_offset(index: number, offset: number): number;
    interpolate(offset: number): number;
    interpolate_baked(offset: number): number;
    get_point_left_tangent(index: number): number;
    get_point_right_tangent(index: number): number;
    get_point_left_mode(index: number): number;
    get_point_right_mode(index: number): number;
    set_point_left_tangent(index: number, tangent: number): void;
    set_point_right_tangent(index: number, tangent: number): void;
    set_point_left_mode(index: number, mode: number): void;
    set_point_right_mode(index: number, mode: number): void;
    get_min_value(): number;
    set_min_value(min: number): void;
    get_max_value(): number;
    set_max_value(max: number): void;
    clean_dupes(): void;
    bake(): void;
    get_bake_resolution(): number;
    set_bake_resolution(resolution: number): void;
    _get_data(): any[];
    _set_data(data: any[]): void;
    min_value: number;
    max_value: number;
    bake_resolution: number;
    _data: number;
    static readonly TANGENT_FREE: number;
    static readonly TANGENT_LINEAR: number;
    static readonly TANGENT_MODE_COUNT: number;
    static readonly TangentMode: { readonly TANGENT_FREE: number; readonly TANGENT_LINEAR: number; readonly TANGENT_MODE_COUNT: number };
}

declare class Gradient extends Resource {
    static new(): Gradient;
    add_point(offset: number, color: Color): void;
    remove_point(point: number): void;
    set_offset(point: number, offset: number): void;
    get_offset(point: number): number;
    set_color(point: number, color: Color): void;
    get_color(point: number): Color;
    interpolate(offset: number): Color;
    get_point_count(): number;
    set_offsets(offsets: Float32Array): void;
    get_offsets(): Float32Array;
    set_colors(colors: Color[]): void;
    get_colors(): Color[];
    set_interpolation_mode(interpolation_mode: number): void;
    get_interpolation_mode(): number;
    interpolation_mode: number;
    offsets: Float32Array;
    colors: Color[];
    static readonly GRADIENT_INTERPOLATE_LINEAR: number;
    static readonly GRADIENT_INTERPOLATE_CONSTANT: number;
    static readonly GRADIENT_INTERPOLATE_CUBIC: number;
    static readonly InterpolationMode: { readonly GRADIENT_INTERPOLATE_LINEAR: number; readonly GRADIENT_INTERPOLATE_CONSTANT: number; readonly GRADIENT_INTERPOLATE_CUBIC: number };
}

declare class Position3D extends Spatial {
    static new(): Position3D;
}

declare class NavigationMeshInstance extends Spatial {
    static new(): NavigationMeshInstance;
    set_navigation_mesh(navmesh: NavigationMesh): void;
    get_navigation_mesh(): NavigationMesh;
    set_enabled(enabled: boolean): void;
    is_enabled(): boolean;
    set_navigation_layers(navigation_layers: number): void;
    get_navigation_layers(): number;
    get_region_rid(): RID;
    set_enter_cost(enter_cost: number): void;
    get_enter_cost(): number;
    set_travel_cost(travel_cost: number): void;
    get_travel_cost(): number;
    bake_navigation_mesh(on_thread?: boolean): void;
    _bake_finished(nav_mesh: NavigationMesh): void;
    navmesh: NavigationMesh;
    enabled: boolean;
    navigation_layers: number;
    enter_cost: number;
    travel_cost: number;
}

declare class NavigationMesh extends Resource {
    static new(): NavigationMesh;
    set_sample_partition_type(sample_partition_type: number): void;
    get_sample_partition_type(): number;
    set_parsed_geometry_type(geometry_type: number): void;
    get_parsed_geometry_type(): number;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_collision_mask_bit(bit: number, value: boolean): void;
    get_collision_mask_bit(bit: number): boolean;
    set_source_geometry_mode(mask: number): void;
    get_source_geometry_mode(): number;
    set_source_group_name(mask: string): void;
    get_source_group_name(): string;
    set_cell_size(cell_size: number): void;
    get_cell_size(): number;
    set_cell_height(cell_height: number): void;
    get_cell_height(): number;
    set_agent_height(agent_height: number): void;
    get_agent_height(): number;
    set_agent_radius(agent_radius: number): void;
    get_agent_radius(): number;
    set_agent_max_climb(agent_max_climb: number): void;
    get_agent_max_climb(): number;
    set_agent_max_slope(agent_max_slope: number): void;
    get_agent_max_slope(): number;
    set_region_min_size(region_min_size: number): void;
    get_region_min_size(): number;
    set_region_merge_size(region_merge_size: number): void;
    get_region_merge_size(): number;
    set_edge_max_length(edge_max_length: number): void;
    get_edge_max_length(): number;
    set_edge_max_error(edge_max_error: number): void;
    get_edge_max_error(): number;
    set_verts_per_poly(verts_per_poly: number): void;
    get_verts_per_poly(): number;
    set_detail_sample_distance(detail_sample_dist: number): void;
    get_detail_sample_distance(): number;
    set_detail_sample_max_error(detail_sample_max_error: number): void;
    get_detail_sample_max_error(): number;
    set_filter_low_hanging_obstacles(filter_low_hanging_obstacles: boolean): void;
    get_filter_low_hanging_obstacles(): boolean;
    set_filter_ledge_spans(filter_ledge_spans: boolean): void;
    get_filter_ledge_spans(): boolean;
    set_filter_walkable_low_height_spans(filter_walkable_low_height_spans: boolean): void;
    get_filter_walkable_low_height_spans(): boolean;
    set_filter_baking_aabb(baking_aabb: AABB): void;
    get_filter_baking_aabb(): AABB;
    set_filter_baking_aabb_offset(baking_aabb_offset: Vector3): void;
    get_filter_baking_aabb_offset(): Vector3;
    set_vertices(vertices: Vector3[]): void;
    get_vertices(): Vector3[];
    add_polygon(polygon: Int32Array): void;
    get_polygon_count(): number;
    get_polygon(idx: number): Int32Array;
    clear_polygons(): void;
    create_from_mesh(mesh: Mesh): void;
    _set_polygons(polygons: any[]): void;
    _get_polygons(): any[];
    vertices: Vector3[];
    polygons: any[];
    sample_partition_type: number;
    geometry_parsed_geometry_type: number;
    geometry_collision_mask: number;
    geometry_source_geometry_mode: number;
    geometry_source_group_name: string;
    cell_size: number;
    cell_height: number;
    agent_height: number;
    agent_radius: number;
    agent_max_climb: number;
    agent_max_slope: number;
    region_min_size: number;
    region_merge_size: number;
    edge_max_length: number;
    edge_max_error: number;
    polygon_verts_per_poly: number;
    detail_sample_distance: number;
    detail_sample_max_error: number;
    filter_low_hanging_obstacles: boolean;
    filter_ledge_spans: boolean;
    filter_walkable_low_height_spans: boolean;
    filter_baking_aabb: AABB;
    filter_baking_aabb_offset: Vector3;
    static readonly SAMPLE_PARTITION_WATERSHED: number;
    static readonly SAMPLE_PARTITION_MONOTONE: number;
    static readonly SAMPLE_PARTITION_LAYERS: number;
    static readonly SAMPLE_PARTITION_MAX: number;
    static readonly PARSED_GEOMETRY_MESH_INSTANCES: number;
    static readonly PARSED_GEOMETRY_STATIC_COLLIDERS: number;
    static readonly PARSED_GEOMETRY_BOTH: number;
    static readonly PARSED_GEOMETRY_MAX: number;
    static readonly SOURCE_GEOMETRY_NAVMESH_CHILDREN: number;
    static readonly SOURCE_GEOMETRY_GROUPS_WITH_CHILDREN: number;
    static readonly SOURCE_GEOMETRY_GROUPS_EXPLICIT: number;
    static readonly SOURCE_GEOMETRY_MAX: number;
    static readonly ParsedGeometryType: { readonly PARSED_GEOMETRY_MESH_INSTANCES: number; readonly PARSED_GEOMETRY_STATIC_COLLIDERS: number; readonly PARSED_GEOMETRY_BOTH: number; readonly PARSED_GEOMETRY_MAX: number };
    static readonly SamplePartitionType: { readonly SAMPLE_PARTITION_WATERSHED: number; readonly SAMPLE_PARTITION_MONOTONE: number; readonly SAMPLE_PARTITION_LAYERS: number; readonly SAMPLE_PARTITION_MAX: number };
    static readonly SourceGeometryMode: { readonly SOURCE_GEOMETRY_NAVMESH_CHILDREN: number; readonly SOURCE_GEOMETRY_GROUPS_WITH_CHILDREN: number; readonly SOURCE_GEOMETRY_GROUPS_EXPLICIT: number; readonly SOURCE_GEOMETRY_MAX: number };
}

declare class Navigation extends Spatial {
    static new(): Navigation;
    get_rid(): RID;
    get_simple_path(start: Vector3, end: Vector3, optimize?: boolean): Vector3[];
    get_closest_point_to_segment(start: Vector3, end: Vector3, use_collision?: boolean): Vector3;
    get_closest_point(to_point: Vector3): Vector3;
    get_closest_point_normal(to_point: Vector3): Vector3;
    get_closest_point_owner(to_point: Vector3): RID;
    set_up_vector(up: Vector3): void;
    get_up_vector(): Vector3;
    set_cell_size(cell_size: number): void;
    get_cell_size(): number;
    set_cell_height(cell_height: number): void;
    get_cell_height(): number;
    set_edge_connection_margin(margin: number): void;
    get_edge_connection_margin(): number;
    set_navigation_layers(navigation_layers: number): void;
    get_navigation_layers(): number;
    up_vector: Vector3;
    cell_size: number;
    cell_height: number;
    edge_connection_margin: number;
    navigation_layers: number;
}

declare class Room extends Spatial {
    static new(): Room;
    set_use_default_simplify(p_use: boolean): void;
    get_use_default_simplify(): boolean;
    set_room_simplify(p_value: number): void;
    get_room_simplify(): number;
    set_points(points: Vector3[]): void;
    get_points(): Vector3[];
    set_point(index: number, position: Vector3): void;
    use_default_simplify: boolean;
    room_simplify: number;
    points: Vector3[];
}

declare class RoomGroup extends Spatial {
    static new(): RoomGroup;
    set_roomgroup_priority(p_priority: number): void;
    get_roomgroup_priority(): number;
    roomgroup_priority: number;
}

declare class RoomManager extends Spatial {
    static new(): RoomManager;
    rooms_convert(): void;
    rooms_clear(): void;
    set_pvs_mode(pvs_mode: number): void;
    get_pvs_mode(): number;
    set_roomlist_path(p_path: NodePath | string): void;
    get_roomlist_path(): NodePath;
    rooms_set_active(active: boolean): void;
    rooms_get_active(): boolean;
    set_gameplay_monitor_enabled(gameplay_monitor: boolean): void;
    get_gameplay_monitor_enabled(): boolean;
    set_use_secondary_pvs(use_secondary_pvs: boolean): void;
    get_use_secondary_pvs(): boolean;
    set_merge_meshes(merge_meshes: boolean): void;
    get_merge_meshes(): boolean;
    set_show_margins(show_margins: boolean): void;
    get_show_margins(): boolean;
    set_debug_sprawl(debug_sprawl: boolean): void;
    get_debug_sprawl(): boolean;
    set_overlap_warning_threshold(overlap_warning_threshold: number): void;
    get_overlap_warning_threshold(): number;
    set_preview_camera_path(preview_camera: NodePath | string): void;
    get_preview_camera_path(): NodePath;
    set_portal_depth_limit(portal_depth_limit: number): void;
    get_portal_depth_limit(): number;
    set_room_simplify(room_simplify: number): void;
    get_room_simplify(): number;
    set_default_portal_margin(default_portal_margin: number): void;
    get_default_portal_margin(): number;
    set_roaming_expansion_margin(roaming_expansion_margin: number): void;
    get_roaming_expansion_margin(): number;
    active: boolean;
    roomlist: NodePath | string;
    pvs_mode: number;
    gameplay_monitor: boolean;
    use_secondary_pvs: boolean;
    merge_meshes: boolean;
    show_margins: boolean;
    debug_sprawl: boolean;
    overlap_warning_threshold: number;
    preview_camera: NodePath | string;
    portal_depth_limit: number;
    room_simplify: number;
    default_portal_margin: number;
    roaming_expansion_margin: number;
    static readonly PVS_MODE_DISABLED: number;
    static readonly PVS_MODE_PARTIAL: number;
    static readonly PVS_MODE_FULL: number;
    static readonly PVSMode: { readonly PVS_MODE_DISABLED: number; readonly PVS_MODE_PARTIAL: number; readonly PVS_MODE_FULL: number };
}

declare class Occluder extends Spatial {
    static new(): Occluder;
    resource_changed(resource: Resource): void;
    set_shape(shape: OccluderShape): void;
    get_shape(): OccluderShape;
    shape: OccluderShape;
}

declare class OccluderShape extends Resource {
    static new(): OccluderShape;
}

declare class Portal extends Spatial {
    static new(): Portal;
    set_portal_active(p_active: boolean): void;
    get_portal_active(): boolean;
    set_two_way(p_two_way: boolean): void;
    is_two_way(): boolean;
    set_use_default_margin(p_use: boolean): void;
    get_use_default_margin(): boolean;
    set_portal_margin(p_margin: number): void;
    get_portal_margin(): number;
    set_linked_room(p_room: NodePath | string): void;
    get_linked_room(): NodePath;
    set_points(points: Vector2[]): void;
    get_points(): Vector2[];
    set_point(index: number, position: Vector2): void;
    set_include_in_bound(p_enabled: boolean): void;
    get_include_in_bound(): boolean;
    portal_active: boolean;
    two_way: boolean;
    include_in_bound: boolean;
    linked_room: NodePath | string;
    use_default_margin: boolean;
    portal_margin: number;
    points: Vector2[];
}

declare class MergeGroup extends Spatial {
    static new(): MergeGroup;
    merge_meshes(): void;
    set_param(param: number, value: number): void;
    get_param(param: number): number;
    set_param_enabled(param: number, value: boolean): void;
    get_param_enabled(param: number): boolean;
    auto_merge: boolean;
    shadow_proxy: boolean;
    static readonly PARAM_ENABLED_AUTO_MERGE: number;
    static readonly PARAM_ENABLED_SHADOW_PROXY: number;
    static readonly PARAM_ENABLED_CONVERT_CSGS: number;
    static readonly PARAM_ENABLED_CONVERT_GRIDMAPS: number;
    static readonly PARAM_ENABLED_COMBINE_SURFACES: number;
    static readonly PARAM_ENABLED_CLEAN_MESHES: number;
    static readonly PARAM_GROUP_SIZE: number;
    static readonly PARAM_SPLITS_HORIZONTAL: number;
    static readonly PARAM_SPLITS_VERTICAL: number;
    static readonly PARAM_MIN_SPLIT_POLY_COUNT: number;
    static readonly ParamEnabled: { readonly PARAM_ENABLED_AUTO_MERGE: number; readonly PARAM_ENABLED_SHADOW_PROXY: number; readonly PARAM_ENABLED_CONVERT_CSGS: number; readonly PARAM_ENABLED_CONVERT_GRIDMAPS: number; readonly PARAM_ENABLED_COMBINE_SURFACES: number; readonly PARAM_ENABLED_CLEAN_MESHES: number };
    static readonly Param: { readonly PARAM_GROUP_SIZE: number; readonly PARAM_SPLITS_HORIZONTAL: number; readonly PARAM_SPLITS_VERTICAL: number; readonly PARAM_MIN_SPLIT_POLY_COUNT: number };
}

declare class BlobShadow extends Spatial {
    static new(): BlobShadow;
    set_radius(index: number, radius: number): void;
    get_radius(index: number): number;
    set_offset(offset: Vector3): void;
    get_offset(): Vector3;
    set_shadow_type(type: number): void;
    get_shadow_type(): number;
    type: number;
    radius: number;
    offset_radius: number;
    offset: Vector3;
    static readonly BLOB_SHADOW_SPHERE: number;
    static readonly BLOB_SHADOW_CAPSULE: number;
    static readonly BlobShadowType: { readonly BLOB_SHADOW_SPHERE: number; readonly BLOB_SHADOW_CAPSULE: number };
}

declare class BlobFocus extends Spatial {
    static new(): BlobFocus;
}

declare class RootMotionView extends VisualInstance {
    static new(): RootMotionView;
    animation_path: NodePath | string;
    color: Color;
    cell_size: number;
    radius: number;
    zero_y: boolean;
}

declare class CollisionObject extends Spatial {
    static new(): CollisionObject;
    set_collision_layer(layer: number): void;
    get_collision_layer(): number;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_collision_layer_bit(bit: number, value: boolean): void;
    get_collision_layer_bit(bit: number): boolean;
    set_collision_mask_bit(bit: number, value: boolean): void;
    get_collision_mask_bit(bit: number): boolean;
    set_ray_pickable(ray_pickable: boolean): void;
    is_ray_pickable(): boolean;
    set_capture_input_on_drag(enable: boolean): void;
    get_capture_input_on_drag(): boolean;
    get_rid(): RID;
    create_shape_owner(owner: GodotObject): number;
    remove_shape_owner(owner_id: number): void;
    get_shape_owners(): any[];
    shape_owner_set_transform(owner_id: number, transform: Transform): void;
    shape_owner_get_transform(owner_id: number): Transform;
    shape_owner_get_owner(owner_id: number): GodotObject;
    shape_owner_set_disabled(owner_id: number, disabled: boolean): void;
    is_shape_owner_disabled(owner_id: number): boolean;
    shape_owner_add_shape(owner_id: number, shape: Shape): void;
    shape_owner_get_shape_count(owner_id: number): number;
    shape_owner_get_shape(owner_id: number, shape_id: number): Shape;
    shape_owner_get_shape_index(owner_id: number, shape_id: number): number;
    shape_owner_remove_shape(owner_id: number, shape_id: number): void;
    shape_owner_clear_shapes(owner_id: number): void;
    shape_find_owner(shape_index: number): number;
    _update_debug_shapes(): void;
    _shape_changed(shape: Shape): void;
    collision_layer: number;
    collision_mask: number;
    input_ray_pickable: boolean;
    input_capture_on_drag: boolean;
}

declare class PhysicsBody extends CollisionObject {
    static new(): PhysicsBody;
    _set_layers(mask: number): void;
    _get_layers(): number;
    wake_neighbors(): void;
    get_collision_exceptions(): any[];
    add_collision_exception_with(body: Node): void;
    remove_collision_exception_with(body: Node): void;
}

declare class StaticBody extends PhysicsBody {
    static new(): StaticBody;
    set_constant_linear_velocity(vel: Vector3): void;
    set_constant_angular_velocity(vel: Vector3): void;
    get_constant_linear_velocity(): Vector3;
    get_constant_angular_velocity(): Vector3;
    set_friction(friction: number): void;
    get_friction(): number;
    set_bounce(bounce: number): void;
    get_bounce(): number;
    set_physics_material_override(physics_material_override: PhysicsMaterial): void;
    get_physics_material_override(): PhysicsMaterial;
    _reload_physics_characteristics(): void;
    friction: number;
    bounce: number;
    physics_material_override: PhysicsMaterial;
    constant_linear_velocity: Vector3;
    constant_angular_velocity: Vector3;
}

declare class PhysicsMaterial extends Resource {
    static new(): PhysicsMaterial;
    set_friction(friction: number): void;
    get_friction(): number;
    set_rough(rough: boolean): void;
    is_rough(): boolean;
    set_bounce(bounce: number): void;
    get_bounce(): number;
    set_absorbent(absorbent: boolean): void;
    is_absorbent(): boolean;
    friction: number;
    rough: boolean;
    bounce: number;
    absorbent: boolean;
}

declare class RigidBody extends PhysicsBody {
    static new(): RigidBody;
    set_mode(mode: number): void;
    get_mode(): number;
    set_mass(mass: number): void;
    get_mass(): number;
    set_weight(weight: number): void;
    get_weight(): number;
    set_friction(friction: number): void;
    get_friction(): number;
    set_bounce(bounce: number): void;
    get_bounce(): number;
    set_physics_material_override(physics_material_override: PhysicsMaterial): void;
    get_physics_material_override(): PhysicsMaterial;
    _reload_physics_characteristics(): void;
    set_linear_velocity(linear_velocity: Vector3): void;
    get_linear_velocity(): Vector3;
    set_angular_velocity(angular_velocity: Vector3): void;
    get_angular_velocity(): Vector3;
    get_inverse_inertia_tensor(): Basis;
    set_gravity_scale(gravity_scale: number): void;
    get_gravity_scale(): number;
    set_linear_damp(linear_damp: number): void;
    get_linear_damp(): number;
    set_angular_damp(angular_damp: number): void;
    get_angular_damp(): number;
    set_max_contacts_reported(amount: number): void;
    get_max_contacts_reported(): number;
    set_use_custom_integrator(enable: boolean): void;
    is_using_custom_integrator(): boolean;
    set_contact_monitor(enabled: boolean): void;
    is_contact_monitor_enabled(): boolean;
    set_use_continuous_collision_detection(enable: boolean): void;
    is_using_continuous_collision_detection(): boolean;
    set_axis_velocity(axis_velocity: Vector3): void;
    add_central_force(force: Vector3): void;
    add_force(force: Vector3, position: Vector3): void;
    add_torque(torque: Vector3): void;
    apply_central_impulse(impulse: Vector3): void;
    apply_impulse(position: Vector3, impulse: Vector3): void;
    apply_torque_impulse(impulse: Vector3): void;
    set_sleeping(sleeping: boolean): void;
    is_sleeping(): boolean;
    set_can_sleep(able_to_sleep: boolean): void;
    is_able_to_sleep(): boolean;
    _direct_state_changed(arg0: GodotObject): void;
    _body_enter_tree(arg0: number): void;
    _body_exit_tree(arg0: number): void;
    set_axis_lock(axis: number, lock: boolean): void;
    get_axis_lock(axis: number): boolean;
    get_colliding_bodies(): any[];
    mode: number;
    mass: number;
    weight: number;
    friction: number;
    bounce: number;
    physics_material_override: PhysicsMaterial;
    gravity_scale: number;
    custom_integrator: boolean;
    continuous_cd: boolean;
    contacts_reported: number;
    contact_monitor: boolean;
    sleeping: boolean;
    can_sleep: boolean;
    axis_lock_linear_x: boolean;
    axis_lock_linear_y: boolean;
    axis_lock_linear_z: boolean;
    axis_lock_angular_x: boolean;
    axis_lock_angular_y: boolean;
    axis_lock_angular_z: boolean;
    linear_velocity: Vector3;
    linear_damp: number;
    angular_velocity: Vector3;
    angular_damp: number;
    static readonly MODE_RIGID: number;
    static readonly MODE_STATIC: number;
    static readonly MODE_CHARACTER: number;
    static readonly MODE_KINEMATIC: number;
    static readonly Mode: { readonly MODE_RIGID: number; readonly MODE_STATIC: number; readonly MODE_CHARACTER: number; readonly MODE_KINEMATIC: number };
}

declare class KinematicCollision extends Reference {
    static new(): KinematicCollision;
    get_position(): Vector3;
    get_normal(): Vector3;
    get_travel(): Vector3;
    get_remainder(): Vector3;
    get_angle(up_direction?: Vector3): number;
    get_local_shape(): GodotObject;
    get_collider(): GodotObject;
    get_collider_id(): number;
    get_collider_rid(): RID;
    get_collider_shape(): GodotObject;
    get_collider_shape_index(): number;
    get_collider_velocity(): Vector3;
    get_collider_metadata(): any;
    position: Vector3;
    normal: Vector3;
    travel: Vector3;
    remainder: Vector3;
    local_shape: GodotObject;
    collider: GodotObject;
    collider_id: number;
    collider_rid: RID;
    collider_shape: GodotObject;
    collider_shape_index: number;
    collider_velocity: Vector3;
    collider_metadata: any;
}

declare class KinematicBody extends PhysicsBody {
    static new(): KinematicBody;
    move_and_collide(rel_vec: Vector3, infinite_inertia?: boolean, exclude_raycast_shapes?: boolean, test_only?: boolean): KinematicCollision;
    move_and_slide(linear_velocity: Vector3, up_direction?: Vector3, stop_on_slope?: boolean, max_slides?: number, floor_max_angle?: number, infinite_inertia?: boolean): Vector3;
    move_and_slide_with_snap(linear_velocity: Vector3, snap: Vector3, up_direction?: Vector3, stop_on_slope?: boolean, max_slides?: number, floor_max_angle?: number, infinite_inertia?: boolean): Vector3;
    test_move(from: Transform, rel_vec: Vector3, infinite_inertia?: boolean): boolean;
    is_on_floor(): boolean;
    is_on_ceiling(): boolean;
    is_on_wall(): boolean;
    get_floor_normal(): Vector3;
    get_floor_angle(up_direction?: Vector3): number;
    get_floor_velocity(): Vector3;
    set_axis_lock(axis: number, lock: boolean): void;
    get_axis_lock(axis: number): boolean;
    set_safe_margin(pixels: number): void;
    get_safe_margin(): number;
    set_moving_platform_apply_velocity_on_leave(on_leave_apply_velocity: number): void;
    get_moving_platform_apply_velocity_on_leave(): number;
    get_slide_count(): number;
    get_slide_collision(slide_idx: number): KinematicCollision;
    get_last_slide_collision(): KinematicCollision;
    set_sync_to_physics(enable: boolean): void;
    is_sync_to_physics_enabled(): boolean;
    _direct_state_changed(arg0: GodotObject): void;
    axis_lock_motion_x: boolean;
    axis_lock_motion_y: boolean;
    axis_lock_motion_z: boolean;
    move_lock_x: boolean;
    move_lock_y: boolean;
    move_lock_z: boolean;
    moving_platform_apply_velocity_on_leave: number;
    static readonly PLATFORM_VEL_ON_LEAVE_ALWAYS: number;
    static readonly PLATFORM_VEL_ON_LEAVE_UPWARD_ONLY: number;
    static readonly PLATFORM_VEL_ON_LEAVE_NEVER: number;
    static readonly MovingPlatformApplyVelocityOnLeave: { readonly PLATFORM_VEL_ON_LEAVE_ALWAYS: number; readonly PLATFORM_VEL_ON_LEAVE_UPWARD_ONLY: number; readonly PLATFORM_VEL_ON_LEAVE_NEVER: number };
}

declare class SpringArm extends Spatial {
    static new(): SpringArm;
    get_hit_length(): number;
    set_length(length: number): void;
    get_length(): number;
    set_shape(shape: Shape): void;
    get_shape(): Shape;
    add_excluded_object(RID: RID): void;
    remove_excluded_object(RID: RID): boolean;
    clear_excluded_objects(): void;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_margin(margin: number): void;
    get_margin(): number;
    collision_mask: number;
    shape: Shape;
    spring_length: number;
    margin: number;
}

declare class Shape extends Resource {
    static new(): Shape;
    set_margin(margin: number): void;
    get_margin(): number;
    get_debug_mesh(): ArrayMesh;
    margin: number;
}

declare class PhysicalBone extends PhysicsBody {
    static new(): PhysicalBone;
    apply_central_impulse(impulse: Vector3): void;
    apply_impulse(position: Vector3, impulse: Vector3): void;
    _direct_state_changed(arg0: GodotObject): void;
    set_joint_type(joint_type: number): void;
    get_joint_type(): number;
    set_joint_offset(offset: Transform): void;
    get_joint_offset(): Transform;
    set_body_offset(offset: Transform): void;
    get_body_offset(): Transform;
    is_static_body(): boolean;
    get_simulate_physics(): boolean;
    is_simulating_physics(): boolean;
    get_bone_id(): number;
    set_mass(mass: number): void;
    get_mass(): number;
    set_weight(weight: number): void;
    get_weight(): number;
    set_friction(friction: number): void;
    get_friction(): number;
    set_bounce(bounce: number): void;
    get_bounce(): number;
    set_gravity_scale(gravity_scale: number): void;
    get_gravity_scale(): number;
    joint_type: number;
    joint_offset: Transform;
    body_offset: Transform;
    mass: number;
    weight: number;
    friction: number;
    bounce: number;
    gravity_scale: number;
    static readonly JOINT_TYPE_NONE: number;
    static readonly JOINT_TYPE_PIN: number;
    static readonly JOINT_TYPE_CONE: number;
    static readonly JOINT_TYPE_HINGE: number;
    static readonly JOINT_TYPE_SLIDER: number;
    static readonly JOINT_TYPE_6DOF: number;
    static readonly JointType: { readonly JOINT_TYPE_NONE: number; readonly JOINT_TYPE_PIN: number; readonly JOINT_TYPE_CONE: number; readonly JOINT_TYPE_HINGE: number; readonly JOINT_TYPE_SLIDER: number; readonly JOINT_TYPE_6DOF: number };
}

declare class SoftBody extends MeshInstance {
    static new(): SoftBody;
    _draw_soft_mesh(): void;
    set_physics_enabled(enabled: boolean): void;
    is_physics_enabled(): boolean;
    set_collision_mask(collision_mask: number): void;
    get_collision_mask(): number;
    set_collision_layer(collision_layer: number): void;
    get_collision_layer(): number;
    set_collision_mask_bit(bit: number, value: boolean): void;
    get_collision_mask_bit(bit: number): boolean;
    set_collision_layer_bit(bit: number, value: boolean): void;
    get_collision_layer_bit(bit: number): boolean;
    set_parent_collision_ignore(parent_collision_ignore: NodePath | string): void;
    get_parent_collision_ignore(): NodePath;
    get_collision_exceptions(): any[];
    add_collision_exception_with(body: Node): void;
    remove_collision_exception_with(body: Node): void;
    set_simulation_precision(simulation_precision: number): void;
    get_simulation_precision(): number;
    set_total_mass(mass: number): void;
    get_total_mass(): number;
    set_linear_stiffness(linear_stiffness: number): void;
    get_linear_stiffness(): number;
    set_areaAngular_stiffness(areaAngular_stiffness: number): void;
    get_areaAngular_stiffness(): number;
    set_volume_stiffness(volume_stiffness: number): void;
    get_volume_stiffness(): number;
    set_pressure_coefficient(pressure_coefficient: number): void;
    get_pressure_coefficient(): number;
    set_pose_matching_coefficient(pose_matching_coefficient: number): void;
    get_pose_matching_coefficient(): number;
    set_damping_coefficient(damping_coefficient: number): void;
    get_damping_coefficient(): number;
    set_drag_coefficient(drag_coefficient: number): void;
    get_drag_coefficient(): number;
    get_point_transform(point_index: number): Vector3;
    set_point_pinned(point_index: number, pinned: boolean, attachment_path?: NodePath | string): void;
    is_point_pinned(point_index: number): boolean;
    set_ray_pickable(ray_pickable: boolean): void;
    is_ray_pickable(): boolean;
    physics_enabled: boolean;
    collision_layer: number;
    collision_mask: number;
    parent_collision_ignore: NodePath | string;
    simulation_precision: number;
    total_mass: number;
    linear_stiffness: number;
    areaAngular_stiffness: number;
    volume_stiffness: number;
    pressure_coefficient: number;
    damping_coefficient: number;
    drag_coefficient: number;
    pose_matching_coefficient: number;
    ray_pickable: boolean;
}

declare class SkeletonIK extends Node {
    static new(): SkeletonIK;
    set_root_bone(root_bone: string): void;
    get_root_bone(): string;
    set_tip_bone(tip_bone: string): void;
    get_tip_bone(): string;
    set_interpolation(interpolation: number): void;
    get_interpolation(): number;
    set_target_transform(target: Transform): void;
    get_target_transform(): Transform;
    set_target_node(node: NodePath | string): void;
    get_target_node(): NodePath;
    set_override_tip_basis(override: boolean): void;
    is_override_tip_basis(): boolean;
    set_use_magnet(use: boolean): void;
    is_using_magnet(): boolean;
    set_magnet_position(local_position: Vector3): void;
    get_magnet_position(): Vector3;
    get_parent_skeleton(): Skeleton;
    is_running(): boolean;
    set_min_distance(min_distance: number): void;
    get_min_distance(): number;
    set_max_iterations(iterations: number): void;
    get_max_iterations(): number;
    start(one_time?: boolean): void;
    stop(): void;
    root_bone: string;
    tip_bone: string;
    interpolation: number;
    target: Transform;
    override_tip_basis: boolean;
    use_magnet: boolean;
    magnet: Vector3;
    target_node: NodePath | string;
    min_distance: number;
    max_iterations: number;
}

declare class BoneAttachment extends Spatial {
    static new(): BoneAttachment;
    set_bone_name(bone_name: string): void;
    get_bone_name(): string;
    bone_name: string;
}

declare class VehicleBody extends RigidBody {
    static new(): VehicleBody;
    set_engine_force(engine_force: number): void;
    get_engine_force(): number;
    set_brake(brake: number): void;
    get_brake(): number;
    set_steering(steering: number): void;
    get_steering(): number;
    engine_force: number;
    brake: number;
    steering: number;
}

declare class VehicleWheel extends Spatial {
    static new(): VehicleWheel;
    set_radius(length: number): void;
    get_radius(): number;
    set_suspension_rest_length(length: number): void;
    get_suspension_rest_length(): number;
    set_suspension_travel(length: number): void;
    get_suspension_travel(): number;
    set_suspension_stiffness(length: number): void;
    get_suspension_stiffness(): number;
    set_suspension_max_force(length: number): void;
    get_suspension_max_force(): number;
    set_damping_compression(length: number): void;
    get_damping_compression(): number;
    set_damping_relaxation(length: number): void;
    get_damping_relaxation(): number;
    set_use_as_traction(enable: boolean): void;
    is_used_as_traction(): boolean;
    set_use_as_steering(enable: boolean): void;
    is_used_as_steering(): boolean;
    set_friction_slip(length: number): void;
    get_friction_slip(): number;
    is_in_contact(): boolean;
    get_contact_body(): Spatial;
    set_roll_influence(roll_influence: number): void;
    get_roll_influence(): number;
    get_skidinfo(): number;
    get_rpm(): number;
    set_engine_force(engine_force: number): void;
    get_engine_force(): number;
    set_brake(brake: number): void;
    get_brake(): number;
    set_steering(steering: number): void;
    get_steering(): number;
    engine_force: number;
    brake: number;
    steering: number;
    use_as_traction: boolean;
    use_as_steering: boolean;
    wheel_roll_influence: number;
    wheel_radius: number;
    wheel_rest_length: number;
    wheel_friction_slip: number;
    suspension_travel: number;
    suspension_stiffness: number;
    suspension_max_force: number;
    damping_compression: number;
    damping_relaxation: number;
}

declare class Area extends CollisionObject {
    static new(): Area;
    _body_enter_tree(id: number): void;
    _body_exit_tree(id: number): void;
    _area_enter_tree(id: number): void;
    _area_exit_tree(id: number): void;
    set_space_override_mode(enable: number): void;
    get_space_override_mode(): number;
    set_gravity_is_point(enable: boolean): void;
    is_gravity_a_point(): boolean;
    set_gravity_distance_scale(distance_scale: number): void;
    get_gravity_distance_scale(): number;
    set_gravity_vector(vector: Vector3): void;
    get_gravity_vector(): Vector3;
    set_gravity(gravity: number): void;
    get_gravity(): number;
    set_angular_damp(angular_damp: number): void;
    get_angular_damp(): number;
    set_linear_damp(linear_damp: number): void;
    get_linear_damp(): number;
    set_priority(priority: number): void;
    get_priority(): number;
    set_monitorable(enable: boolean): void;
    is_monitorable(): boolean;
    set_monitoring(enable: boolean): void;
    is_monitoring(): boolean;
    get_overlapping_bodies(): any[];
    get_overlapping_areas(): any[];
    overlaps_body(body: Node): boolean;
    overlaps_area(area: Node): boolean;
    _body_inout(arg0: number, arg1: RID, arg2: number, arg3: number, arg4: number): void;
    _area_inout(arg0: number, arg1: RID, arg2: number, arg3: number, arg4: number): void;
    set_audio_bus_override(enable: boolean): void;
    is_overriding_audio_bus(): boolean;
    set_audio_bus(name: string): void;
    get_audio_bus(): string;
    set_use_reverb_bus(enable: boolean): void;
    is_using_reverb_bus(): boolean;
    set_reverb_bus(name: string): void;
    get_reverb_bus(): string;
    set_reverb_amount(amount: number): void;
    get_reverb_amount(): number;
    set_reverb_uniformity(amount: number): void;
    get_reverb_uniformity(): number;
    monitoring: boolean;
    monitorable: boolean;
    priority: number;
    space_override: number;
    gravity_point: boolean;
    gravity_distance_scale: number;
    gravity_vec: Vector3;
    gravity: number;
    linear_damp: number;
    angular_damp: number;
    audio_bus_override: boolean;
    audio_bus_name: string;
    reverb_bus_enable: boolean;
    reverb_bus_name: string;
    reverb_bus_amount: number;
    reverb_bus_uniformity: number;
    static readonly SPACE_OVERRIDE_DISABLED: number;
    static readonly SPACE_OVERRIDE_COMBINE: number;
    static readonly SPACE_OVERRIDE_COMBINE_REPLACE: number;
    static readonly SPACE_OVERRIDE_REPLACE: number;
    static readonly SPACE_OVERRIDE_REPLACE_COMBINE: number;
    static readonly SpaceOverride: { readonly SPACE_OVERRIDE_DISABLED: number; readonly SPACE_OVERRIDE_COMBINE: number; readonly SPACE_OVERRIDE_COMBINE_REPLACE: number; readonly SPACE_OVERRIDE_REPLACE: number; readonly SPACE_OVERRIDE_REPLACE_COMBINE: number };
}

declare class ProximityGroup extends Spatial {
    static new(): ProximityGroup;
    set_group_name(name: string): void;
    get_group_name(): string;
    set_dispatch_mode(mode: number): void;
    get_dispatch_mode(): number;
    set_grid_radius(radius: Vector3): void;
    get_grid_radius(): Vector3;
    broadcast(method: string, parameters: any): void;
    _proximity_group_broadcast(method: string, parameters: any): void;
    group_name: string;
    dispatch_mode: number;
    grid_radius: Vector3;
    static readonly MODE_PROXY: number;
    static readonly MODE_SIGNAL: number;
    static readonly DispatchMode: { readonly MODE_PROXY: number; readonly MODE_SIGNAL: number };
}

declare class CollisionShape extends Spatial {
    static new(): CollisionShape;
    resource_changed(resource: Resource): void;
    set_shape(shape: Shape): void;
    get_shape(): Shape;
    set_disabled(enable: boolean): void;
    is_disabled(): boolean;
    make_convex_from_brothers(): void;
    shape: Shape;
    disabled: boolean;
}

declare class CollisionPolygon extends Spatial {
    static new(): CollisionPolygon;
    set_depth(depth: number): void;
    get_depth(): number;
    set_polygon(polygon: Vector2[]): void;
    get_polygon(): Vector2[];
    set_disabled(disabled: boolean): void;
    is_disabled(): boolean;
    set_margin(margin: number): void;
    get_margin(): number;
    _is_editable_3d_polygon(): boolean;
    depth: number;
    disabled: boolean;
    polygon: Vector2[];
    margin: number;
}

declare class RayCast extends Spatial {
    static new(): RayCast;
    set_enabled(enabled: boolean): void;
    is_enabled(): boolean;
    set_cast_to(local_point: Vector3): void;
    get_cast_to(): Vector3;
    is_colliding(): boolean;
    force_raycast_update(): void;
    get_collider(): GodotObject;
    get_collider_shape(): number;
    get_collision_point(): Vector3;
    get_collision_normal(): Vector3;
    add_exception_rid(rid: RID): void;
    add_exception(node: GodotObject): void;
    remove_exception_rid(rid: RID): void;
    remove_exception(node: GodotObject): void;
    clear_exceptions(): void;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_collision_mask_bit(bit: number, value: boolean): void;
    get_collision_mask_bit(bit: number): boolean;
    set_exclude_parent_body(mask: boolean): void;
    get_exclude_parent_body(): boolean;
    set_collide_with_areas(enable: boolean): void;
    is_collide_with_areas_enabled(): boolean;
    set_collide_with_bodies(enable: boolean): void;
    is_collide_with_bodies_enabled(): boolean;
    set_debug_shape_custom_color(debug_shape_custom_color: Color): void;
    get_debug_shape_custom_color(): Color;
    set_debug_shape_thickness(debug_shape_thickness: number): void;
    get_debug_shape_thickness(): number;
    enabled: boolean;
    exclude_parent: boolean;
    cast_to: Vector3;
    collision_mask: number;
    collide_with_areas: boolean;
    collide_with_bodies: boolean;
    debug_shape_custom_color: Color;
    debug_shape_thickness: number;
}

declare class ShapeCast extends Spatial {
    static new(): ShapeCast;
    resource_changed(resource: Resource): void;
    set_enabled(enabled: boolean): void;
    is_enabled(): boolean;
    set_shape(shape: Shape): void;
    get_shape(): Shape;
    set_target_position(local_point: Vector3): void;
    get_target_position(): Vector3;
    set_margin(margin: number): void;
    get_margin(): number;
    set_max_results(max_results: number): void;
    get_max_results(): number;
    is_colliding(): boolean;
    get_collision_count(): number;
    force_shapecast_update(): void;
    get_collider(index: number): GodotObject;
    get_collider_rid(index: number): RID;
    get_collider_shape(index: number): number;
    get_collision_point(index: number): Vector3;
    get_collision_normal(index: number): Vector3;
    get_closest_collision_safe_fraction(): number;
    get_closest_collision_unsafe_fraction(): number;
    add_exception_rid(rid: RID): void;
    add_exception(node: GodotObject): void;
    remove_exception_rid(rid: RID): void;
    remove_exception(node: GodotObject): void;
    clear_exceptions(): void;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_collision_mask_value(layer_number: number, value: boolean): void;
    get_collision_mask_value(layer_number: number): boolean;
    set_exclude_parent_body(mask: boolean): void;
    get_exclude_parent_body(): boolean;
    set_collide_with_areas(enable: boolean): void;
    is_collide_with_areas_enabled(): boolean;
    set_collide_with_bodies(enable: boolean): void;
    is_collide_with_bodies_enabled(): boolean;
    _get_collision_result(): any[];
    set_debug_shape_custom_color(debug_shape_custom_color: Color): void;
    get_debug_shape_custom_color(): Color;
    enabled: boolean;
    shape: Shape;
    exclude_parent: boolean;
    target_position: Vector3;
    margin: number;
    max_results: number;
    collision_mask: number;
    collision_result: any[];
    collide_with_areas: boolean;
    collide_with_bodies: boolean;
    debug_shape_custom_color: Color;
}

declare class MultiMeshInstance extends GeometryInstance {
    static new(): MultiMeshInstance;
    set_multimesh(multimesh: MultiMesh): void;
    get_multimesh(): MultiMesh;
    multimesh: MultiMesh;
}

declare class MultiMesh extends Resource {
    static new(): MultiMesh;
    set_mesh(mesh: Mesh): void;
    get_mesh(): Mesh;
    set_color_format(format: number): void;
    get_color_format(): number;
    set_custom_data_format(format: number): void;
    get_custom_data_format(): number;
    set_transform_format(format: number): void;
    get_transform_format(): number;
    set_instance_count(count: number): void;
    get_instance_count(): number;
    set_visible_instance_count(count: number): void;
    get_visible_instance_count(): number;
    set_physics_interpolation_quality(quality: number): void;
    get_physics_interpolation_quality(): number;
    set_instance_transform(instance: number, transform: Transform): void;
    set_instance_transform_2d(instance: number, transform: Transform2D): void;
    get_instance_transform(instance: number): Transform;
    get_instance_transform_2d(instance: number): Transform2D;
    set_instance_color(instance: number, color: Color): void;
    get_instance_color(instance: number): Color;
    set_instance_custom_data(instance: number, custom_data: Color): void;
    get_instance_custom_data(instance: number): Color;
    reset_instance_physics_interpolation(instance: number): void;
    reset_instances_physics_interpolation(): void;
    set_as_bulk_array(array: Float32Array): void;
    set_as_bulk_array_interpolated(array_current: Float32Array, array_previous: Float32Array): void;
    get_aabb(): AABB;
    _set_transform_array(arg0: Vector3[]): void;
    _get_transform_array(): Vector3[];
    _set_transform_2d_array(arg0: Vector2[]): void;
    _get_transform_2d_array(): Vector2[];
    _set_color_array(arg0: Color[]): void;
    _get_color_array(): Color[];
    _set_custom_data_array(arg0: Color[]): void;
    _get_custom_data_array(): Color[];
    color_format: number;
    transform_format: number;
    custom_data_format: number;
    instance_count: number;
    visible_instance_count: number;
    mesh: Mesh;
    transform_array: Vector3[];
    transform_2d_array: Vector2[];
    color_array: Color[];
    custom_data_array: Color[];
    physics_interpolation_quality: number;
    static readonly TRANSFORM_2D: number;
    static readonly TRANSFORM_3D: number;
    static readonly COLOR_NONE: number;
    static readonly COLOR_8BIT: number;
    static readonly COLOR_FLOAT: number;
    static readonly CUSTOM_DATA_NONE: number;
    static readonly CUSTOM_DATA_8BIT: number;
    static readonly CUSTOM_DATA_FLOAT: number;
    static readonly INTERP_QUALITY_FAST: number;
    static readonly INTERP_QUALITY_HIGH: number;
    static readonly PhysicsInterpolationQuality: { readonly INTERP_QUALITY_FAST: number; readonly INTERP_QUALITY_HIGH: number };
    static readonly TransformFormat: { readonly TRANSFORM_2D: number; readonly TRANSFORM_3D: number };
    static readonly CustomDataFormat: { readonly CUSTOM_DATA_NONE: number; readonly CUSTOM_DATA_8BIT: number; readonly CUSTOM_DATA_FLOAT: number };
    static readonly ColorFormat: { readonly COLOR_NONE: number; readonly COLOR_8BIT: number; readonly COLOR_FLOAT: number };
}

declare class Curve3D extends Resource {
    static new(): Curve3D;
    get_point_count(): number;
    add_point(position: Vector3, _in?: Vector3, out?: Vector3, index?: number): void;
    set_point_position(idx: number, position: Vector3): void;
    get_point_position(idx: number): Vector3;
    set_point_tilt(idx: number, tilt: number): void;
    get_point_tilt(idx: number): number;
    set_point_in(idx: number, position: Vector3): void;
    get_point_in(idx: number): Vector3;
    set_point_out(idx: number, position: Vector3): void;
    get_point_out(idx: number): Vector3;
    remove_point(idx: number): void;
    clear_points(): void;
    interpolate(idx: number, t: number): Vector3;
    interpolatef(fofs: number): Vector3;
    set_bake_interval(distance: number): void;
    get_bake_interval(): number;
    set_up_vector_enabled(enable: boolean): void;
    is_up_vector_enabled(): boolean;
    get_baked_length(): number;
    interpolate_baked(offset: number, cubic?: boolean): Vector3;
    interpolate_baked_up_vector(offset: number, apply_tilt?: boolean): Vector3;
    get_baked_points(): Vector3[];
    get_baked_tilts(): Float32Array;
    get_baked_up_vectors(): Vector3[];
    get_closest_point(to_point: Vector3): Vector3;
    get_closest_offset(to_point: Vector3): number;
    tessellate(max_stages?: number, tolerance_degrees?: number): Vector3[];
    _get_data(): Record<string, any>;
    _set_data(arg0: Record<string, any>): void;
    bake_interval: number;
    _data: number;
    up_vector_enabled: boolean;
}

declare class Path extends Spatial {
    static new(): Path;
    set_curve(curve: Curve3D): void;
    get_curve(): Curve3D;
    _curve_changed(): void;
    curve: Curve3D;
}

declare class PathFollow extends Spatial {
    static new(): PathFollow;
    set_offset(offset: number): void;
    get_offset(): number;
    set_h_offset(h_offset: number): void;
    get_h_offset(): number;
    set_v_offset(v_offset: number): void;
    get_v_offset(): number;
    set_unit_offset(unit_offset: number): void;
    get_unit_offset(): number;
    set_rotation_mode(rotation_mode: number): void;
    get_rotation_mode(): number;
    set_cubic_interpolation(enable: boolean): void;
    get_cubic_interpolation(): boolean;
    set_loop(loop: boolean): void;
    has_loop(): boolean;
    offset: number;
    unit_offset: number;
    h_offset: number;
    v_offset: number;
    rotation_mode: number;
    cubic_interp: boolean;
    loop: boolean;
    static readonly ROTATION_NONE: number;
    static readonly ROTATION_Y: number;
    static readonly ROTATION_XY: number;
    static readonly ROTATION_XYZ: number;
    static readonly ROTATION_ORIENTED: number;
    static readonly RotationMode: { readonly ROTATION_NONE: number; readonly ROTATION_Y: number; readonly ROTATION_XY: number; readonly ROTATION_XYZ: number; readonly ROTATION_ORIENTED: number };
}

declare class VisibilityNotifier extends CullInstance {
    static new(): VisibilityNotifier;
    set_aabb(rect: AABB): void;
    get_aabb(): AABB;
    is_on_screen(): boolean;
    set_max_distance(distance: number): void;
    get_max_distance(): number;
    aabb: AABB;
    max_distance: number;
}

declare class VisibilityEnabler extends VisibilityNotifier {
    static new(): VisibilityEnabler;
    set_enabler(enabler: number, enabled: boolean): void;
    is_enabler_enabled(enabler: number): boolean;
    _node_removed(arg0: Node): void;
    pause_animations: boolean;
    freeze_bodies: boolean;
    static readonly ENABLER_PAUSE_ANIMATIONS: number;
    static readonly ENABLER_FREEZE_BODIES: number;
    static readonly ENABLER_MAX: number;
    static readonly Enabler: { readonly ENABLER_PAUSE_ANIMATIONS: number; readonly ENABLER_FREEZE_BODIES: number; readonly ENABLER_MAX: number };
}

declare class WorldEnvironment extends Node {
    static new(): WorldEnvironment;
    set_environment(env: Environment): void;
    get_environment(): Environment;
    environment: Environment;
}

declare class RemoteTransform extends Spatial {
    static new(): RemoteTransform;
    set_remote_node(path: NodePath | string): void;
    get_remote_node(): NodePath;
    force_update_cache(): void;
    set_use_global_coordinates(use_global_coordinates: boolean): void;
    get_use_global_coordinates(): boolean;
    set_update_position(update_remote_position: boolean): void;
    get_update_position(): boolean;
    set_update_rotation(update_remote_rotation: boolean): void;
    get_update_rotation(): boolean;
    set_update_scale(update_remote_scale: boolean): void;
    get_update_scale(): boolean;
    remote_path: NodePath | string;
    use_global_coordinates: boolean;
    update_position: boolean;
    update_rotation: boolean;
    update_scale: boolean;
}

declare class Joint extends Spatial {
    static new(): Joint;
    _body_exit_tree(): void;
    set_node_a(node: NodePath | string): void;
    get_node_a(): NodePath;
    set_node_b(node: NodePath | string): void;
    get_node_b(): NodePath;
    set_solver_priority(priority: number): void;
    get_solver_priority(): number;
    set_exclude_nodes_from_collision(enable: boolean): void;
    get_exclude_nodes_from_collision(): boolean;
}

declare class PinJoint extends Joint {
    static new(): PinJoint;
    set_param(param: number, value: number): void;
    get_param(param: number): number;
    static readonly PARAM_BIAS: number;
    static readonly PARAM_DAMPING: number;
    static readonly PARAM_IMPULSE_CLAMP: number;
    static readonly Param: { readonly PARAM_BIAS: number; readonly PARAM_DAMPING: number; readonly PARAM_IMPULSE_CLAMP: number };
}

declare class HingeJoint extends Joint {
    static new(): HingeJoint;
    set_param(param: number, value: number): void;
    get_param(param: number): number;
    set_flag(flag: number, enabled: boolean): void;
    get_flag(flag: number): boolean;
    _set_upper_limit(upper_limit: number): void;
    _get_upper_limit(): number;
    _set_lower_limit(lower_limit: number): void;
    _get_lower_limit(): number;
    static readonly PARAM_BIAS: number;
    static readonly PARAM_LIMIT_UPPER: number;
    static readonly PARAM_LIMIT_LOWER: number;
    static readonly PARAM_LIMIT_BIAS: number;
    static readonly PARAM_LIMIT_SOFTNESS: number;
    static readonly PARAM_LIMIT_RELAXATION: number;
    static readonly PARAM_MOTOR_TARGET_VELOCITY: number;
    static readonly PARAM_MOTOR_MAX_IMPULSE: number;
    static readonly PARAM_MAX: number;
    static readonly FLAG_USE_LIMIT: number;
    static readonly FLAG_ENABLE_MOTOR: number;
    static readonly FLAG_MAX: number;
    static readonly Param: { readonly PARAM_BIAS: number; readonly PARAM_LIMIT_UPPER: number; readonly PARAM_LIMIT_LOWER: number; readonly PARAM_LIMIT_BIAS: number; readonly PARAM_LIMIT_SOFTNESS: number; readonly PARAM_LIMIT_RELAXATION: number; readonly PARAM_MOTOR_TARGET_VELOCITY: number; readonly PARAM_MOTOR_MAX_IMPULSE: number; readonly PARAM_MAX: number };
    static readonly Flag: { readonly FLAG_USE_LIMIT: number; readonly FLAG_ENABLE_MOTOR: number; readonly FLAG_MAX: number };
}

declare class SliderJoint extends Joint {
    static new(): SliderJoint;
    set_param(param: number, value: number): void;
    get_param(param: number): number;
    _set_upper_limit_angular(upper_limit_angular: number): void;
    _get_upper_limit_angular(): number;
    _set_lower_limit_angular(lower_limit_angular: number): void;
    _get_lower_limit_angular(): number;
    static readonly PARAM_LINEAR_LIMIT_UPPER: number;
    static readonly PARAM_LINEAR_LIMIT_LOWER: number;
    static readonly PARAM_LINEAR_LIMIT_SOFTNESS: number;
    static readonly PARAM_LINEAR_LIMIT_RESTITUTION: number;
    static readonly PARAM_LINEAR_LIMIT_DAMPING: number;
    static readonly PARAM_LINEAR_MOTION_SOFTNESS: number;
    static readonly PARAM_LINEAR_MOTION_RESTITUTION: number;
    static readonly PARAM_LINEAR_MOTION_DAMPING: number;
    static readonly PARAM_LINEAR_ORTHOGONAL_SOFTNESS: number;
    static readonly PARAM_LINEAR_ORTHOGONAL_RESTITUTION: number;
    static readonly PARAM_LINEAR_ORTHOGONAL_DAMPING: number;
    static readonly PARAM_ANGULAR_LIMIT_UPPER: number;
    static readonly PARAM_ANGULAR_LIMIT_LOWER: number;
    static readonly PARAM_ANGULAR_LIMIT_SOFTNESS: number;
    static readonly PARAM_ANGULAR_LIMIT_RESTITUTION: number;
    static readonly PARAM_ANGULAR_LIMIT_DAMPING: number;
    static readonly PARAM_ANGULAR_MOTION_SOFTNESS: number;
    static readonly PARAM_ANGULAR_MOTION_RESTITUTION: number;
    static readonly PARAM_ANGULAR_MOTION_DAMPING: number;
    static readonly PARAM_ANGULAR_ORTHOGONAL_SOFTNESS: number;
    static readonly PARAM_ANGULAR_ORTHOGONAL_RESTITUTION: number;
    static readonly PARAM_ANGULAR_ORTHOGONAL_DAMPING: number;
    static readonly PARAM_MAX: number;
    static readonly Param: { readonly PARAM_LINEAR_LIMIT_UPPER: number; readonly PARAM_LINEAR_LIMIT_LOWER: number; readonly PARAM_LINEAR_LIMIT_SOFTNESS: number; readonly PARAM_LINEAR_LIMIT_RESTITUTION: number; readonly PARAM_LINEAR_LIMIT_DAMPING: number; readonly PARAM_LINEAR_MOTION_SOFTNESS: number; readonly PARAM_LINEAR_MOTION_RESTITUTION: number; readonly PARAM_LINEAR_MOTION_DAMPING: number; readonly PARAM_LINEAR_ORTHOGONAL_SOFTNESS: number; readonly PARAM_LINEAR_ORTHOGONAL_RESTITUTION: number; readonly PARAM_LINEAR_ORTHOGONAL_DAMPING: number; readonly PARAM_ANGULAR_LIMIT_UPPER: number; readonly PARAM_ANGULAR_LIMIT_LOWER: number; readonly PARAM_ANGULAR_LIMIT_SOFTNESS: number; readonly PARAM_ANGULAR_LIMIT_RESTITUTION: number; readonly PARAM_ANGULAR_LIMIT_DAMPING: number; readonly PARAM_ANGULAR_MOTION_SOFTNESS: number; readonly PARAM_ANGULAR_MOTION_RESTITUTION: number; readonly PARAM_ANGULAR_MOTION_DAMPING: number; readonly PARAM_ANGULAR_ORTHOGONAL_SOFTNESS: number; readonly PARAM_ANGULAR_ORTHOGONAL_RESTITUTION: number; readonly PARAM_ANGULAR_ORTHOGONAL_DAMPING: number; readonly PARAM_MAX: number };
}

declare class ConeTwistJoint extends Joint {
    static new(): ConeTwistJoint;
    set_param(param: number, value: number): void;
    get_param(param: number): number;
    _set_swing_span(swing_span: number): void;
    _get_swing_span(): number;
    _set_twist_span(twist_span: number): void;
    _get_twist_span(): number;
    swing_span: number;
    twist_span: number;
    bias: number;
    softness: number;
    relaxation: number;
    static readonly PARAM_SWING_SPAN: number;
    static readonly PARAM_TWIST_SPAN: number;
    static readonly PARAM_BIAS: number;
    static readonly PARAM_SOFTNESS: number;
    static readonly PARAM_RELAXATION: number;
    static readonly PARAM_MAX: number;
    static readonly Param: { readonly PARAM_SWING_SPAN: number; readonly PARAM_TWIST_SPAN: number; readonly PARAM_BIAS: number; readonly PARAM_SOFTNESS: number; readonly PARAM_RELAXATION: number; readonly PARAM_MAX: number };
}

declare class Generic6DOFJoint extends Joint {
    static new(): Generic6DOFJoint;
    _set_angular_hi_limit_x(angle: number): void;
    _get_angular_hi_limit_x(): number;
    _set_angular_lo_limit_x(angle: number): void;
    _get_angular_lo_limit_x(): number;
    _set_angular_hi_limit_y(angle: number): void;
    _get_angular_hi_limit_y(): number;
    _set_angular_lo_limit_y(angle: number): void;
    _get_angular_lo_limit_y(): number;
    _set_angular_hi_limit_z(angle: number): void;
    _get_angular_hi_limit_z(): number;
    _set_angular_lo_limit_z(angle: number): void;
    _get_angular_lo_limit_z(): number;
    set_param_x(param: number, value: number): void;
    get_param_x(param: number): number;
    set_param_y(param: number, value: number): void;
    get_param_y(param: number): number;
    set_param_z(param: number, value: number): void;
    get_param_z(param: number): number;
    set_flag_x(flag: number, value: boolean): void;
    get_flag_x(flag: number): boolean;
    set_flag_y(flag: number, value: boolean): void;
    get_flag_y(flag: number): boolean;
    set_flag_z(flag: number, value: boolean): void;
    get_flag_z(flag: number): boolean;
    static readonly PARAM_LINEAR_LOWER_LIMIT: number;
    static readonly PARAM_LINEAR_UPPER_LIMIT: number;
    static readonly PARAM_LINEAR_LIMIT_SOFTNESS: number;
    static readonly PARAM_LINEAR_RESTITUTION: number;
    static readonly PARAM_LINEAR_DAMPING: number;
    static readonly PARAM_LINEAR_MOTOR_TARGET_VELOCITY: number;
    static readonly PARAM_LINEAR_MOTOR_FORCE_LIMIT: number;
    static readonly PARAM_LINEAR_SPRING_STIFFNESS: number;
    static readonly PARAM_LINEAR_SPRING_DAMPING: number;
    static readonly PARAM_LINEAR_SPRING_EQUILIBRIUM_POINT: number;
    static readonly PARAM_ANGULAR_LOWER_LIMIT: number;
    static readonly PARAM_ANGULAR_UPPER_LIMIT: number;
    static readonly PARAM_ANGULAR_LIMIT_SOFTNESS: number;
    static readonly PARAM_ANGULAR_DAMPING: number;
    static readonly PARAM_ANGULAR_RESTITUTION: number;
    static readonly PARAM_ANGULAR_FORCE_LIMIT: number;
    static readonly PARAM_ANGULAR_ERP: number;
    static readonly PARAM_ANGULAR_MOTOR_TARGET_VELOCITY: number;
    static readonly PARAM_ANGULAR_MOTOR_FORCE_LIMIT: number;
    static readonly PARAM_ANGULAR_SPRING_STIFFNESS: number;
    static readonly PARAM_ANGULAR_SPRING_DAMPING: number;
    static readonly PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT: number;
    static readonly PARAM_MAX: number;
    static readonly FLAG_ENABLE_LINEAR_LIMIT: number;
    static readonly FLAG_ENABLE_ANGULAR_LIMIT: number;
    static readonly FLAG_ENABLE_LINEAR_SPRING: number;
    static readonly FLAG_ENABLE_ANGULAR_SPRING: number;
    static readonly FLAG_ENABLE_MOTOR: number;
    static readonly FLAG_ENABLE_LINEAR_MOTOR: number;
    static readonly FLAG_MAX: number;
    static readonly Param: { readonly PARAM_LINEAR_LOWER_LIMIT: number; readonly PARAM_LINEAR_UPPER_LIMIT: number; readonly PARAM_LINEAR_LIMIT_SOFTNESS: number; readonly PARAM_LINEAR_RESTITUTION: number; readonly PARAM_LINEAR_DAMPING: number; readonly PARAM_LINEAR_MOTOR_TARGET_VELOCITY: number; readonly PARAM_LINEAR_MOTOR_FORCE_LIMIT: number; readonly PARAM_LINEAR_SPRING_STIFFNESS: number; readonly PARAM_LINEAR_SPRING_DAMPING: number; readonly PARAM_LINEAR_SPRING_EQUILIBRIUM_POINT: number; readonly PARAM_ANGULAR_LOWER_LIMIT: number; readonly PARAM_ANGULAR_UPPER_LIMIT: number; readonly PARAM_ANGULAR_LIMIT_SOFTNESS: number; readonly PARAM_ANGULAR_DAMPING: number; readonly PARAM_ANGULAR_RESTITUTION: number; readonly PARAM_ANGULAR_FORCE_LIMIT: number; readonly PARAM_ANGULAR_ERP: number; readonly PARAM_ANGULAR_MOTOR_TARGET_VELOCITY: number; readonly PARAM_ANGULAR_MOTOR_FORCE_LIMIT: number; readonly PARAM_ANGULAR_SPRING_STIFFNESS: number; readonly PARAM_ANGULAR_SPRING_DAMPING: number; readonly PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT: number; readonly PARAM_MAX: number };
    static readonly Flag: { readonly FLAG_ENABLE_LINEAR_LIMIT: number; readonly FLAG_ENABLE_ANGULAR_LIMIT: number; readonly FLAG_ENABLE_LINEAR_SPRING: number; readonly FLAG_ENABLE_ANGULAR_SPRING: number; readonly FLAG_ENABLE_MOTOR: number; readonly FLAG_ENABLE_LINEAR_MOTOR: number; readonly FLAG_MAX: number };
}

declare class NavigationAgent extends Node {
    static new(): NavigationAgent;
    get_rid(): RID;
    set_avoidance_enabled(enabled: boolean): void;
    get_avoidance_enabled(): boolean;
    set_path_desired_distance(desired_distance: number): void;
    get_path_desired_distance(): number;
    set_target_desired_distance(desired_distance: number): void;
    get_target_desired_distance(): number;
    set_radius(radius: number): void;
    get_radius(): number;
    set_agent_height_offset(agent_height_offset: number): void;
    get_agent_height_offset(): number;
    set_ignore_y(ignore: boolean): void;
    get_ignore_y(): boolean;
    set_navigation(navigation: Node): void;
    get_navigation(): Node;
    set_neighbor_dist(neighbor_dist: number): void;
    get_neighbor_dist(): number;
    set_max_neighbors(max_neighbors: number): void;
    get_max_neighbors(): number;
    set_time_horizon(time_horizon: number): void;
    get_time_horizon(): number;
    set_max_speed(max_speed: number): void;
    get_max_speed(): number;
    set_path_max_distance(max_speed: number): void;
    get_path_max_distance(): number;
    set_navigation_layers(navigation_layers: number): void;
    get_navigation_layers(): number;
    set_navigation_map(navigation_map: RID): void;
    get_navigation_map(): RID;
    set_target_location(location: Vector3): void;
    get_target_location(): Vector3;
    get_next_location(): Vector3;
    distance_to_target(): number;
    set_velocity(velocity: Vector3): void;
    get_nav_path(): Vector3[];
    get_nav_path_index(): number;
    is_target_reached(): boolean;
    is_target_reachable(): boolean;
    is_navigation_finished(): boolean;
    get_final_location(): Vector3;
    _avoidance_done(new_velocity: Vector3): void;
    target_location: Vector3;
    path_desired_distance: number;
    target_desired_distance: number;
    agent_height_offset: number;
    path_max_distance: number;
    navigation_layers: number;
    avoidance_enabled: boolean;
    radius: number;
    neighbor_dist: number;
    max_neighbors: number;
    time_horizon: number;
    max_speed: number;
    ignore_y: boolean;
}

declare class NavigationObstacle extends Node {
    static new(): NavigationObstacle;
    get_rid(): RID;
    set_navigation(navigation: Node): void;
    get_navigation(): Node;
    is_radius_estimated(): boolean;
    set_estimate_radius(estimate_radius: boolean): void;
    set_radius(radius: number): void;
    get_radius(): number;
    estimate_radius: boolean;
    radius: number;
}

declare class Shader extends Resource {
    static new(): Shader;
    get_mode(): number;
    set_code(code: string): void;
    get_code(): string;
    set_default_texture_param(param: string, texture: Texture): void;
    get_default_texture_param(param: string): Texture;
    set_custom_defines(custom_defines: string): void;
    get_custom_defines(): string;
    has_param(name: string): boolean;
    code: string;
    custom_defines: string;
    static readonly MODE_SPATIAL: number;
    static readonly MODE_CANVAS_ITEM: number;
    static readonly MODE_PARTICLES: number;
    static readonly Mode: { readonly MODE_SPATIAL: number; readonly MODE_CANVAS_ITEM: number; readonly MODE_PARTICLES: number };
}

declare class VisualShader extends Shader {
    static new(): VisualShader;
    set_mode(mode: number): void;
    add_node(type: number, node: VisualShaderNode, position: Vector2, id: number): void;
    get_node(type: number, id: number): VisualShaderNode;
    set_node_position(type: number, id: number, position: Vector2): void;
    get_node_position(type: number, id: number): Vector2;
    get_node_list(type: number): Int32Array;
    get_valid_node_id(type: number): number;
    remove_node(type: number, id: number): void;
    is_node_connection(type: number, from_node: number, from_port: number, to_node: number, to_port: number): boolean;
    can_connect_nodes(type: number, from_node: number, from_port: number, to_node: number, to_port: number): boolean;
    connect_nodes(type: number, from_node: number, from_port: number, to_node: number, to_port: number): number;
    disconnect_nodes(type: number, from_node: number, from_port: number, to_node: number, to_port: number): void;
    connect_nodes_forced(type: number, from_node: number, from_port: number, to_node: number, to_port: number): void;
    get_node_connections(type: number): any[];
    set_graph_offset(offset: Vector2): void;
    get_graph_offset(): Vector2;
    _queue_update(): void;
    _update_shader(): void;
    _input_type_changed(arg0: number, arg1: number): void;
    graph_offset: Vector2;
    static readonly TYPE_VERTEX: number;
    static readonly TYPE_FRAGMENT: number;
    static readonly TYPE_LIGHT: number;
    static readonly TYPE_MAX: number;
    static readonly NODE_ID_INVALID: number;
    static readonly NODE_ID_OUTPUT: number;
    static readonly Type: { readonly TYPE_VERTEX: number; readonly TYPE_FRAGMENT: number; readonly TYPE_LIGHT: number; readonly TYPE_MAX: number };
}

declare class VisualShaderNode extends Resource {
    static new(): VisualShaderNode;
    set_output_port_for_preview(port: number): void;
    get_output_port_for_preview(): number;
    set_input_port_default_value(port: number, value: any): void;
    get_input_port_default_value(port: number): any;
    set_default_input_values(values: any[]): void;
    get_default_input_values(): any[];
    output_port_for_preview: number;
    default_input_values: any[];
    static readonly PORT_TYPE_SCALAR: number;
    static readonly PORT_TYPE_VECTOR: number;
    static readonly PORT_TYPE_BOOLEAN: number;
    static readonly PORT_TYPE_TRANSFORM: number;
    static readonly PORT_TYPE_SAMPLER: number;
    static readonly PORT_TYPE_MAX: number;
    static readonly PortType: { readonly PORT_TYPE_SCALAR: number; readonly PORT_TYPE_VECTOR: number; readonly PORT_TYPE_BOOLEAN: number; readonly PORT_TYPE_TRANSFORM: number; readonly PORT_TYPE_SAMPLER: number; readonly PORT_TYPE_MAX: number };
}

declare class VisualShaderNodeCustom extends VisualShaderNode {
    static new(): VisualShaderNodeCustom;
    _set_initialized(enabled: boolean): void;
    _is_initialized(): boolean;
    _set_input_port_default_value(port: number, value: any): void;
    initialized: boolean;
}

declare class VisualShaderNodeInput extends VisualShaderNode {
    static new(): VisualShaderNodeInput;
    set_input_name(name: string): void;
    get_input_name(): string;
    get_input_real_name(): string;
    input_name: string;
}

declare class VisualShaderNodeOutput extends VisualShaderNode {
    static new(): VisualShaderNodeOutput;
}

declare class VisualShaderNodeGroupBase extends VisualShaderNode {
    static new(): VisualShaderNodeGroupBase;
    set_size(size: Vector2): void;
    get_size(): Vector2;
    set_inputs(inputs: string): void;
    get_inputs(): string;
    set_outputs(outputs: string): void;
    get_outputs(): string;
    is_valid_port_name(name: string): boolean;
    add_input_port(id: number, type: number, name: string): void;
    remove_input_port(id: number): void;
    get_input_port_count(): number;
    has_input_port(id: number): boolean;
    clear_input_ports(): void;
    add_output_port(id: number, type: number, name: string): void;
    remove_output_port(id: number): void;
    get_output_port_count(): number;
    has_output_port(id: number): boolean;
    clear_output_ports(): void;
    set_input_port_name(id: number, name: string): void;
    set_input_port_type(id: number, type: number): void;
    set_output_port_name(id: number, name: string): void;
    set_output_port_type(id: number, type: number): void;
    get_free_input_port_id(): number;
    get_free_output_port_id(): number;
    size: Vector2;
}

declare class VisualShaderNodeScalarConstant extends VisualShaderNode {
    static new(): VisualShaderNodeScalarConstant;
    set_constant(value: number): void;
    get_constant(): number;
    constant: number;
}

declare class VisualShaderNodeBooleanConstant extends VisualShaderNode {
    static new(): VisualShaderNodeBooleanConstant;
    set_constant(value: boolean): void;
    get_constant(): boolean;
    constant: boolean;
}

declare class VisualShaderNodeColorConstant extends VisualShaderNode {
    static new(): VisualShaderNodeColorConstant;
    set_constant(value: Color): void;
    get_constant(): Color;
    constant: Color;
}

declare class VisualShaderNodeVec3Constant extends VisualShaderNode {
    static new(): VisualShaderNodeVec3Constant;
    set_constant(value: Vector3): void;
    get_constant(): Vector3;
    constant: Vector3;
}

declare class VisualShaderNodeTransformConstant extends VisualShaderNode {
    static new(): VisualShaderNodeTransformConstant;
    set_constant(value: Transform): void;
    get_constant(): Transform;
    constant: Transform;
}

declare class VisualShaderNodeScalarOp extends VisualShaderNode {
    static new(): VisualShaderNodeScalarOp;
    set_operator(op: number): void;
    get_operator(): number;
    operator: number;
    static readonly OP_ADD: number;
    static readonly OP_SUB: number;
    static readonly OP_MUL: number;
    static readonly OP_DIV: number;
    static readonly OP_MOD: number;
    static readonly OP_POW: number;
    static readonly OP_MAX: number;
    static readonly OP_MIN: number;
    static readonly OP_ATAN2: number;
    static readonly OP_STEP: number;
    static readonly Operator: { readonly OP_ADD: number; readonly OP_SUB: number; readonly OP_MUL: number; readonly OP_DIV: number; readonly OP_MOD: number; readonly OP_POW: number; readonly OP_MAX: number; readonly OP_MIN: number; readonly OP_ATAN2: number; readonly OP_STEP: number };
}

declare class VisualShaderNodeVectorOp extends VisualShaderNode {
    static new(): VisualShaderNodeVectorOp;
    set_operator(op: number): void;
    get_operator(): number;
    operator: number;
    static readonly OP_ADD: number;
    static readonly OP_SUB: number;
    static readonly OP_MUL: number;
    static readonly OP_DIV: number;
    static readonly OP_MOD: number;
    static readonly OP_POW: number;
    static readonly OP_MAX: number;
    static readonly OP_MIN: number;
    static readonly OP_CROSS: number;
    static readonly OP_ATAN2: number;
    static readonly OP_REFLECT: number;
    static readonly OP_STEP: number;
    static readonly Operator: { readonly OP_ADD: number; readonly OP_SUB: number; readonly OP_MUL: number; readonly OP_DIV: number; readonly OP_MOD: number; readonly OP_POW: number; readonly OP_MAX: number; readonly OP_MIN: number; readonly OP_CROSS: number; readonly OP_ATAN2: number; readonly OP_REFLECT: number; readonly OP_STEP: number };
}

declare class VisualShaderNodeColorOp extends VisualShaderNode {
    static new(): VisualShaderNodeColorOp;
    set_operator(op: number): void;
    get_operator(): number;
    operator: number;
    static readonly OP_SCREEN: number;
    static readonly OP_DIFFERENCE: number;
    static readonly OP_DARKEN: number;
    static readonly OP_LIGHTEN: number;
    static readonly OP_OVERLAY: number;
    static readonly OP_DODGE: number;
    static readonly OP_BURN: number;
    static readonly OP_SOFT_LIGHT: number;
    static readonly OP_HARD_LIGHT: number;
    static readonly Operator: { readonly OP_SCREEN: number; readonly OP_DIFFERENCE: number; readonly OP_DARKEN: number; readonly OP_LIGHTEN: number; readonly OP_OVERLAY: number; readonly OP_DODGE: number; readonly OP_BURN: number; readonly OP_SOFT_LIGHT: number; readonly OP_HARD_LIGHT: number };
}

declare class VisualShaderNodeTransformMult extends VisualShaderNode {
    static new(): VisualShaderNodeTransformMult;
    set_operator(op: number): void;
    get_operator(): number;
    operator: number;
    static readonly OP_AxB: number;
    static readonly OP_BxA: number;
    static readonly OP_AxB_COMP: number;
    static readonly OP_BxA_COMP: number;
    static readonly Operator: { readonly OP_AxB: number; readonly OP_BxA: number; readonly OP_AxB_COMP: number; readonly OP_BxA_COMP: number };
}

declare class VisualShaderNodeTransformVecMult extends VisualShaderNode {
    static new(): VisualShaderNodeTransformVecMult;
    set_operator(op: number): void;
    get_operator(): number;
    operator: number;
    static readonly OP_AxB: number;
    static readonly OP_BxA: number;
    static readonly OP_3x3_AxB: number;
    static readonly OP_3x3_BxA: number;
    static readonly Operator: { readonly OP_AxB: number; readonly OP_BxA: number; readonly OP_3x3_AxB: number; readonly OP_3x3_BxA: number };
}

declare class VisualShaderNodeScalarFunc extends VisualShaderNode {
    static new(): VisualShaderNodeScalarFunc;
    set_function(func: number): void;
    get_function(): number;
    _function: number;
    static readonly FUNC_SIN: number;
    static readonly FUNC_COS: number;
    static readonly FUNC_TAN: number;
    static readonly FUNC_ASIN: number;
    static readonly FUNC_ACOS: number;
    static readonly FUNC_ATAN: number;
    static readonly FUNC_SINH: number;
    static readonly FUNC_COSH: number;
    static readonly FUNC_TANH: number;
    static readonly FUNC_LOG: number;
    static readonly FUNC_EXP: number;
    static readonly FUNC_SQRT: number;
    static readonly FUNC_ABS: number;
    static readonly FUNC_SIGN: number;
    static readonly FUNC_FLOOR: number;
    static readonly FUNC_ROUND: number;
    static readonly FUNC_CEIL: number;
    static readonly FUNC_FRAC: number;
    static readonly FUNC_SATURATE: number;
    static readonly FUNC_NEGATE: number;
    static readonly FUNC_ACOSH: number;
    static readonly FUNC_ASINH: number;
    static readonly FUNC_ATANH: number;
    static readonly FUNC_DEGREES: number;
    static readonly FUNC_EXP2: number;
    static readonly FUNC_INVERSE_SQRT: number;
    static readonly FUNC_LOG2: number;
    static readonly FUNC_RADIANS: number;
    static readonly FUNC_RECIPROCAL: number;
    static readonly FUNC_ROUNDEVEN: number;
    static readonly FUNC_TRUNC: number;
    static readonly FUNC_ONEMINUS: number;
    static readonly Function: { readonly FUNC_SIN: number; readonly FUNC_COS: number; readonly FUNC_TAN: number; readonly FUNC_ASIN: number; readonly FUNC_ACOS: number; readonly FUNC_ATAN: number; readonly FUNC_SINH: number; readonly FUNC_COSH: number; readonly FUNC_TANH: number; readonly FUNC_LOG: number; readonly FUNC_EXP: number; readonly FUNC_SQRT: number; readonly FUNC_ABS: number; readonly FUNC_SIGN: number; readonly FUNC_FLOOR: number; readonly FUNC_ROUND: number; readonly FUNC_CEIL: number; readonly FUNC_FRAC: number; readonly FUNC_SATURATE: number; readonly FUNC_NEGATE: number; readonly FUNC_ACOSH: number; readonly FUNC_ASINH: number; readonly FUNC_ATANH: number; readonly FUNC_DEGREES: number; readonly FUNC_EXP2: number; readonly FUNC_INVERSE_SQRT: number; readonly FUNC_LOG2: number; readonly FUNC_RADIANS: number; readonly FUNC_RECIPROCAL: number; readonly FUNC_ROUNDEVEN: number; readonly FUNC_TRUNC: number; readonly FUNC_ONEMINUS: number };
}

declare class VisualShaderNodeVectorFunc extends VisualShaderNode {
    static new(): VisualShaderNodeVectorFunc;
    set_function(func: number): void;
    get_function(): number;
    _function: number;
    static readonly FUNC_NORMALIZE: number;
    static readonly FUNC_SATURATE: number;
    static readonly FUNC_NEGATE: number;
    static readonly FUNC_RECIPROCAL: number;
    static readonly FUNC_RGB2HSV: number;
    static readonly FUNC_HSV2RGB: number;
    static readonly FUNC_ABS: number;
    static readonly FUNC_ACOS: number;
    static readonly FUNC_ACOSH: number;
    static readonly FUNC_ASIN: number;
    static readonly FUNC_ASINH: number;
    static readonly FUNC_ATAN: number;
    static readonly FUNC_ATANH: number;
    static readonly FUNC_CEIL: number;
    static readonly FUNC_COS: number;
    static readonly FUNC_COSH: number;
    static readonly FUNC_DEGREES: number;
    static readonly FUNC_EXP: number;
    static readonly FUNC_EXP2: number;
    static readonly FUNC_FLOOR: number;
    static readonly FUNC_FRAC: number;
    static readonly FUNC_INVERSE_SQRT: number;
    static readonly FUNC_LOG: number;
    static readonly FUNC_LOG2: number;
    static readonly FUNC_RADIANS: number;
    static readonly FUNC_ROUND: number;
    static readonly FUNC_ROUNDEVEN: number;
    static readonly FUNC_SIGN: number;
    static readonly FUNC_SIN: number;
    static readonly FUNC_SINH: number;
    static readonly FUNC_SQRT: number;
    static readonly FUNC_TAN: number;
    static readonly FUNC_TANH: number;
    static readonly FUNC_TRUNC: number;
    static readonly FUNC_ONEMINUS: number;
    static readonly Function: { readonly FUNC_NORMALIZE: number; readonly FUNC_SATURATE: number; readonly FUNC_NEGATE: number; readonly FUNC_RECIPROCAL: number; readonly FUNC_RGB2HSV: number; readonly FUNC_HSV2RGB: number; readonly FUNC_ABS: number; readonly FUNC_ACOS: number; readonly FUNC_ACOSH: number; readonly FUNC_ASIN: number; readonly FUNC_ASINH: number; readonly FUNC_ATAN: number; readonly FUNC_ATANH: number; readonly FUNC_CEIL: number; readonly FUNC_COS: number; readonly FUNC_COSH: number; readonly FUNC_DEGREES: number; readonly FUNC_EXP: number; readonly FUNC_EXP2: number; readonly FUNC_FLOOR: number; readonly FUNC_FRAC: number; readonly FUNC_INVERSE_SQRT: number; readonly FUNC_LOG: number; readonly FUNC_LOG2: number; readonly FUNC_RADIANS: number; readonly FUNC_ROUND: number; readonly FUNC_ROUNDEVEN: number; readonly FUNC_SIGN: number; readonly FUNC_SIN: number; readonly FUNC_SINH: number; readonly FUNC_SQRT: number; readonly FUNC_TAN: number; readonly FUNC_TANH: number; readonly FUNC_TRUNC: number; readonly FUNC_ONEMINUS: number };
}

declare class VisualShaderNodeColorFunc extends VisualShaderNode {
    static new(): VisualShaderNodeColorFunc;
    set_function(func: number): void;
    get_function(): number;
    _function: number;
    static readonly FUNC_GRAYSCALE: number;
    static readonly FUNC_SEPIA: number;
    static readonly Function: { readonly FUNC_GRAYSCALE: number; readonly FUNC_SEPIA: number };
}

declare class VisualShaderNodeTransformFunc extends VisualShaderNode {
    static new(): VisualShaderNodeTransformFunc;
    set_function(func: number): void;
    get_function(): number;
    _function: number;
    static readonly FUNC_INVERSE: number;
    static readonly FUNC_TRANSPOSE: number;
    static readonly Function: { readonly FUNC_INVERSE: number; readonly FUNC_TRANSPOSE: number };
}

declare class VisualShaderNodeDotProduct extends VisualShaderNode {
    static new(): VisualShaderNodeDotProduct;
}

declare class VisualShaderNodeVectorLen extends VisualShaderNode {
    static new(): VisualShaderNodeVectorLen;
}

declare class VisualShaderNodeDeterminant extends VisualShaderNode {
    static new(): VisualShaderNodeDeterminant;
}

declare class VisualShaderNodeScalarDerivativeFunc extends VisualShaderNode {
    static new(): VisualShaderNodeScalarDerivativeFunc;
    set_function(func: number): void;
    get_function(): number;
    _function: number;
    static readonly FUNC_SUM: number;
    static readonly FUNC_X: number;
    static readonly FUNC_Y: number;
    static readonly Function: { readonly FUNC_SUM: number; readonly FUNC_X: number; readonly FUNC_Y: number };
}

declare class VisualShaderNodeVectorDerivativeFunc extends VisualShaderNode {
    static new(): VisualShaderNodeVectorDerivativeFunc;
    set_function(func: number): void;
    get_function(): number;
    _function: number;
    static readonly FUNC_SUM: number;
    static readonly FUNC_X: number;
    static readonly FUNC_Y: number;
    static readonly Function: { readonly FUNC_SUM: number; readonly FUNC_X: number; readonly FUNC_Y: number };
}

declare class VisualShaderNodeScalarClamp extends VisualShaderNode {
    static new(): VisualShaderNodeScalarClamp;
}

declare class VisualShaderNodeVectorClamp extends VisualShaderNode {
    static new(): VisualShaderNodeVectorClamp;
}

declare class VisualShaderNodeFaceForward extends VisualShaderNode {
    static new(): VisualShaderNodeFaceForward;
}

declare class VisualShaderNodeOuterProduct extends VisualShaderNode {
    static new(): VisualShaderNodeOuterProduct;
}

declare class VisualShaderNodeVectorScalarStep extends VisualShaderNode {
    static new(): VisualShaderNodeVectorScalarStep;
}

declare class VisualShaderNodeScalarSmoothStep extends VisualShaderNode {
    static new(): VisualShaderNodeScalarSmoothStep;
}

declare class VisualShaderNodeVectorSmoothStep extends VisualShaderNode {
    static new(): VisualShaderNodeVectorSmoothStep;
}

declare class VisualShaderNodeVectorScalarSmoothStep extends VisualShaderNode {
    static new(): VisualShaderNodeVectorScalarSmoothStep;
}

declare class VisualShaderNodeVectorDistance extends VisualShaderNode {
    static new(): VisualShaderNodeVectorDistance;
}

declare class VisualShaderNodeVectorRefract extends VisualShaderNode {
    static new(): VisualShaderNodeVectorRefract;
}

declare class VisualShaderNodeScalarInterp extends VisualShaderNode {
    static new(): VisualShaderNodeScalarInterp;
}

declare class VisualShaderNodeVectorInterp extends VisualShaderNode {
    static new(): VisualShaderNodeVectorInterp;
}

declare class VisualShaderNodeVectorScalarMix extends VisualShaderNode {
    static new(): VisualShaderNodeVectorScalarMix;
}

declare class VisualShaderNodeVectorCompose extends VisualShaderNode {
    static new(): VisualShaderNodeVectorCompose;
}

declare class VisualShaderNodeTransformCompose extends VisualShaderNode {
    static new(): VisualShaderNodeTransformCompose;
}

declare class VisualShaderNodeVectorDecompose extends VisualShaderNode {
    static new(): VisualShaderNodeVectorDecompose;
}

declare class VisualShaderNodeTransformDecompose extends VisualShaderNode {
    static new(): VisualShaderNodeTransformDecompose;
}

declare class VisualShaderNodeTexture extends VisualShaderNode {
    static new(): VisualShaderNodeTexture;
    set_source(value: number): void;
    get_source(): number;
    set_texture(value: Texture): void;
    get_texture(): Texture;
    set_texture_type(value: number): void;
    get_texture_type(): number;
    source: number;
    texture: Texture;
    texture_type: number;
    static readonly SOURCE_TEXTURE: number;
    static readonly SOURCE_SCREEN: number;
    static readonly SOURCE_2D_TEXTURE: number;
    static readonly SOURCE_2D_NORMAL: number;
    static readonly SOURCE_DEPTH: number;
    static readonly SOURCE_PORT: number;
    static readonly TYPE_DATA: number;
    static readonly TYPE_COLOR: number;
    static readonly TYPE_NORMALMAP: number;
    static readonly TextureType: { readonly TYPE_DATA: number; readonly TYPE_COLOR: number; readonly TYPE_NORMALMAP: number };
    static readonly Source: { readonly SOURCE_TEXTURE: number; readonly SOURCE_SCREEN: number; readonly SOURCE_2D_TEXTURE: number; readonly SOURCE_2D_NORMAL: number; readonly SOURCE_DEPTH: number; readonly SOURCE_PORT: number };
}

declare class VisualShaderNodeCubeMap extends VisualShaderNode {
    static new(): VisualShaderNodeCubeMap;
    set_source(value: number): void;
    get_source(): number;
    set_cube_map(value: CubeMap): void;
    get_cube_map(): CubeMap;
    set_texture_type(value: number): void;
    get_texture_type(): number;
    source: number;
    cube_map: CubeMap;
    texture_type: number;
    static readonly SOURCE_TEXTURE: number;
    static readonly SOURCE_PORT: number;
    static readonly TYPE_DATA: number;
    static readonly TYPE_COLOR: number;
    static readonly TYPE_NORMALMAP: number;
    static readonly TextureType: { readonly TYPE_DATA: number; readonly TYPE_COLOR: number; readonly TYPE_NORMALMAP: number };
    static readonly Source: { readonly SOURCE_TEXTURE: number; readonly SOURCE_PORT: number };
}

declare class CubeMap extends Resource {
    static new(): CubeMap;
    get_width(): number;
    get_height(): number;
    set_flags(flags: number): void;
    get_flags(): number;
    set_side(side: number, image: Image): void;
    get_side(side: number): Image;
    set_storage(mode: number): void;
    get_storage(): number;
    set_lossy_storage_quality(quality: number): void;
    get_lossy_storage_quality(): number;
    flags: number;
    storage_mode: number;
    lossy_storage_quality: number;
    static readonly STORAGE_RAW: number;
    static readonly STORAGE_COMPRESS_LOSSY: number;
    static readonly STORAGE_COMPRESS_LOSSLESS: number;
    static readonly SIDE_LEFT: number;
    static readonly SIDE_RIGHT: number;
    static readonly SIDE_BOTTOM: number;
    static readonly SIDE_TOP: number;
    static readonly SIDE_FRONT: number;
    static readonly SIDE_BACK: number;
    static readonly FLAG_MIPMAPS: number;
    static readonly FLAG_REPEAT: number;
    static readonly FLAG_FILTER: number;
    static readonly FLAGS_DEFAULT: number;
    static readonly Flags: { readonly FLAG_MIPMAPS: number; readonly FLAG_REPEAT: number; readonly FLAG_FILTER: number; readonly FLAGS_DEFAULT: number };
    static readonly Side: { readonly SIDE_LEFT: number; readonly SIDE_RIGHT: number; readonly SIDE_BOTTOM: number; readonly SIDE_TOP: number; readonly SIDE_FRONT: number; readonly SIDE_BACK: number };
    static readonly Storage: { readonly STORAGE_RAW: number; readonly STORAGE_COMPRESS_LOSSY: number; readonly STORAGE_COMPRESS_LOSSLESS: number };
}

declare class VisualShaderNodeUniform extends VisualShaderNode {
    static new(): VisualShaderNodeUniform;
    set_uniform_name(name: string): void;
    get_uniform_name(): string;
    uniform_name: string;
}

declare class VisualShaderNodeUniformRef extends VisualShaderNode {
    static new(): VisualShaderNodeUniformRef;
    set_uniform_name(name: string): void;
    get_uniform_name(): string;
    uniform_name: string;
}

declare class VisualShaderNodeScalarUniform extends VisualShaderNodeUniform {
    static new(): VisualShaderNodeScalarUniform;
    set_hint(hint: number): void;
    get_hint(): number;
    set_min(value: number): void;
    get_min(): number;
    set_max(value: number): void;
    get_max(): number;
    set_step(value: number): void;
    get_step(): number;
    set_default_value_enabled(enabled: boolean): void;
    is_default_value_enabled(): boolean;
    set_default_value(value: number): void;
    get_default_value(): number;
    hint: number;
    min: number;
    max: number;
    step: number;
    default_value_enabled: boolean;
    default_value: number;
    static readonly HINT_NONE: number;
    static readonly HINT_RANGE: number;
    static readonly HINT_RANGE_STEP: number;
    static readonly HINT_MAX: number;
    static readonly Hint: { readonly HINT_NONE: number; readonly HINT_RANGE: number; readonly HINT_RANGE_STEP: number; readonly HINT_MAX: number };
}

declare class VisualShaderNodeBooleanUniform extends VisualShaderNodeUniform {
    static new(): VisualShaderNodeBooleanUniform;
    set_default_value_enabled(enabled: boolean): void;
    is_default_value_enabled(): boolean;
    set_default_value(value: boolean): void;
    get_default_value(): boolean;
    default_value_enabled: boolean;
    default_value: boolean;
}

declare class VisualShaderNodeColorUniform extends VisualShaderNodeUniform {
    static new(): VisualShaderNodeColorUniform;
    set_default_value_enabled(enabled: boolean): void;
    is_default_value_enabled(): boolean;
    set_default_value(value: Color): void;
    get_default_value(): Color;
    default_value_enabled: boolean;
    default_value: Color;
}

declare class VisualShaderNodeVec3Uniform extends VisualShaderNodeUniform {
    static new(): VisualShaderNodeVec3Uniform;
    set_default_value_enabled(enabled: boolean): void;
    is_default_value_enabled(): boolean;
    set_default_value(value: Vector3): void;
    get_default_value(): Vector3;
    default_value_enabled: boolean;
    default_value: Vector3;
}

declare class VisualShaderNodeTransformUniform extends VisualShaderNodeUniform {
    static new(): VisualShaderNodeTransformUniform;
    set_default_value_enabled(enabled: boolean): void;
    is_default_value_enabled(): boolean;
    set_default_value(value: Transform): void;
    get_default_value(): Transform;
    default_value_enabled: boolean;
    default_value: Transform;
}

declare class VisualShaderNodeTextureUniform extends VisualShaderNodeUniform {
    static new(): VisualShaderNodeTextureUniform;
    set_texture_type(type: number): void;
    get_texture_type(): number;
    set_color_default(type: number): void;
    get_color_default(): number;
    texture_type: number;
    color_default: number;
    static readonly TYPE_DATA: number;
    static readonly TYPE_COLOR: number;
    static readonly TYPE_NORMALMAP: number;
    static readonly TYPE_ANISO: number;
    static readonly COLOR_DEFAULT_WHITE: number;
    static readonly COLOR_DEFAULT_BLACK: number;
    static readonly TextureType: { readonly TYPE_DATA: number; readonly TYPE_COLOR: number; readonly TYPE_NORMALMAP: number; readonly TYPE_ANISO: number };
    static readonly ColorDefault: { readonly COLOR_DEFAULT_WHITE: number; readonly COLOR_DEFAULT_BLACK: number };
}

declare class VisualShaderNodeTextureUniformTriplanar extends VisualShaderNodeTextureUniform {
    static new(): VisualShaderNodeTextureUniformTriplanar;
}

declare class VisualShaderNodeCubeMapUniform extends VisualShaderNodeTextureUniform {
    static new(): VisualShaderNodeCubeMapUniform;
}

declare class VisualShaderNodeIf extends VisualShaderNode {
    static new(): VisualShaderNodeIf;
}

declare class VisualShaderNodeSwitch extends VisualShaderNode {
    static new(): VisualShaderNodeSwitch;
}

declare class VisualShaderNodeScalarSwitch extends VisualShaderNodeSwitch {
    static new(): VisualShaderNodeScalarSwitch;
}

declare class VisualShaderNodeFresnel extends VisualShaderNode {
    static new(): VisualShaderNodeFresnel;
}

declare class VisualShaderNodeExpression extends VisualShaderNodeGroupBase {
    static new(): VisualShaderNodeExpression;
    set_expression(expression: string): void;
    get_expression(): string;
    expression: string;
}

declare class VisualShaderNodeGlobalExpression extends VisualShaderNodeExpression {
    static new(): VisualShaderNodeGlobalExpression;
}

declare class VisualShaderNodeIs extends VisualShaderNode {
    static new(): VisualShaderNodeIs;
    set_function(func: number): void;
    get_function(): number;
    _function: number;
    static readonly FUNC_IS_INF: number;
    static readonly FUNC_IS_NAN: number;
    static readonly Function: { readonly FUNC_IS_INF: number; readonly FUNC_IS_NAN: number };
}

declare class VisualShaderNodeCompare extends VisualShaderNode {
    static new(): VisualShaderNodeCompare;
    set_comparison_type(type: number): void;
    get_comparison_type(): number;
    set_function(func: number): void;
    get_function(): number;
    set_condition(condition: number): void;
    get_condition(): number;
    type: number;
    _function: number;
    condition: number;
    static readonly CTYPE_SCALAR: number;
    static readonly CTYPE_VECTOR: number;
    static readonly CTYPE_BOOLEAN: number;
    static readonly CTYPE_TRANSFORM: number;
    static readonly FUNC_EQUAL: number;
    static readonly FUNC_NOT_EQUAL: number;
    static readonly FUNC_GREATER_THAN: number;
    static readonly FUNC_GREATER_THAN_EQUAL: number;
    static readonly FUNC_LESS_THAN: number;
    static readonly FUNC_LESS_THAN_EQUAL: number;
    static readonly COND_ALL: number;
    static readonly COND_ANY: number;
    static readonly ComparisonType: { readonly CTYPE_SCALAR: number; readonly CTYPE_VECTOR: number; readonly CTYPE_BOOLEAN: number; readonly CTYPE_TRANSFORM: number };
    static readonly Function: { readonly FUNC_EQUAL: number; readonly FUNC_NOT_EQUAL: number; readonly FUNC_GREATER_THAN: number; readonly FUNC_GREATER_THAN_EQUAL: number; readonly FUNC_LESS_THAN: number; readonly FUNC_LESS_THAN_EQUAL: number };
    static readonly Condition: { readonly COND_ALL: number; readonly COND_ANY: number };
}

declare class Material extends Resource {
    static new(): Material;
    set_next_pass(next_pass: Material): void;
    get_next_pass(): Material;
    set_render_priority(priority: number): void;
    get_render_priority(): number;
    render_priority: number;
    next_pass: Material;
    static readonly RENDER_PRIORITY_MAX: number;
    static readonly RENDER_PRIORITY_MIN: number;
}

declare class ShaderMaterial extends Material {
    static new(): ShaderMaterial;
    set_shader(shader: Shader): void;
    get_shader(): Shader;
    set_shader_param(param: string, value: any): void;
    get_shader_param(param: string): any;
    _shader_changed(): void;
    property_can_revert(name: string): boolean;
    property_get_revert(name: string): any;
    shader: Shader;
}

declare class CanvasItemMaterial extends Material {
    static new(): CanvasItemMaterial;
    set_blend_mode(blend_mode: number): void;
    get_blend_mode(): number;
    set_light_mode(light_mode: number): void;
    get_light_mode(): number;
    set_particles_animation(particles_anim: boolean): void;
    get_particles_animation(): boolean;
    set_particles_anim_h_frames(frames: number): void;
    get_particles_anim_h_frames(): number;
    set_particles_anim_v_frames(frames: number): void;
    get_particles_anim_v_frames(): number;
    set_particles_anim_loop(loop: boolean): void;
    get_particles_anim_loop(): boolean;
    blend_mode: number;
    light_mode: number;
    particles_animation: boolean;
    particles_anim_h_frames: number;
    particles_anim_v_frames: number;
    particles_anim_loop: boolean;
    static readonly BLEND_MODE_MIX: number;
    static readonly BLEND_MODE_ADD: number;
    static readonly BLEND_MODE_SUB: number;
    static readonly BLEND_MODE_MUL: number;
    static readonly BLEND_MODE_PREMULT_ALPHA: number;
    static readonly LIGHT_MODE_NORMAL: number;
    static readonly LIGHT_MODE_UNSHADED: number;
    static readonly LIGHT_MODE_LIGHT_ONLY: number;
    static readonly LightMode: { readonly LIGHT_MODE_NORMAL: number; readonly LIGHT_MODE_UNSHADED: number; readonly LIGHT_MODE_LIGHT_ONLY: number };
    static readonly BlendMode: { readonly BLEND_MODE_MIX: number; readonly BLEND_MODE_ADD: number; readonly BLEND_MODE_SUB: number; readonly BLEND_MODE_MUL: number; readonly BLEND_MODE_PREMULT_ALPHA: number };
}

declare class CPUParticles2D extends Node2D {
    static new(): CPUParticles2D;
    set_emitting(emitting: boolean): void;
    set_amount(amount: number): void;
    set_lifetime(secs: number): void;
    set_one_shot(enable: boolean): void;
    set_pre_process_time(secs: number): void;
    set_explosiveness_ratio(ratio: number): void;
    set_randomness_ratio(ratio: number): void;
    set_lifetime_randomness(random: number): void;
    set_use_local_coordinates(enable: boolean): void;
    set_fixed_fps(fps: number): void;
    set_fractional_delta(enable: boolean): void;
    set_speed_scale(scale: number): void;
    is_emitting(): boolean;
    get_amount(): number;
    get_lifetime(): number;
    get_one_shot(): boolean;
    get_pre_process_time(): number;
    get_explosiveness_ratio(): number;
    get_randomness_ratio(): number;
    get_lifetime_randomness(): number;
    get_use_local_coordinates(): boolean;
    get_fixed_fps(): number;
    get_fractional_delta(): boolean;
    get_speed_scale(): number;
    set_draw_order(order: number): void;
    get_draw_order(): number;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_normalmap(normalmap: Texture): void;
    get_normalmap(): Texture;
    restart(): void;
    set_direction(direction: Vector2): void;
    get_direction(): Vector2;
    set_spread(degrees: number): void;
    get_spread(): number;
    set_param(param: number, value: number): void;
    get_param(param: number): number;
    set_param_randomness(param: number, randomness: number): void;
    get_param_randomness(param: number): number;
    set_param_curve(param: number, curve: Curve): void;
    get_param_curve(param: number): Curve;
    set_color(color: Color): void;
    get_color(): Color;
    set_color_ramp(ramp: Gradient): void;
    get_color_ramp(): Gradient;
    set_color_initial_ramp(ramp: Gradient): void;
    get_color_initial_ramp(): Gradient;
    set_particle_flag(flag: number, enable: boolean): void;
    get_particle_flag(flag: number): boolean;
    set_emission_shape(shape: number): void;
    get_emission_shape(): number;
    set_emission_sphere_radius(radius: number): void;
    get_emission_sphere_radius(): number;
    set_emission_rect_extents(extents: Vector2): void;
    get_emission_rect_extents(): Vector2;
    set_emission_points(array: Vector2[]): void;
    get_emission_points(): Vector2[];
    set_emission_normals(array: Vector2[]): void;
    get_emission_normals(): Vector2[];
    set_emission_colors(array: Color[]): void;
    get_emission_colors(): Color[];
    get_gravity(): Vector2;
    set_gravity(accel_vec: Vector2): void;
    convert_from_particles(particles: Node): void;
    _update_render_thread(): void;
    _texture_changed(): void;
    emitting: boolean;
    amount: number;
    lifetime: number;
    one_shot: boolean;
    preprocess: number;
    speed_scale: number;
    explosiveness: number;
    randomness: number;
    lifetime_randomness: number;
    fixed_fps: number;
    fract_delta: boolean;
    local_coords: boolean;
    draw_order: number;
    texture: Texture;
    normalmap: Texture;
    emission_shape: number;
    emission_sphere_radius: number;
    emission_rect_extents: Vector2;
    emission_points: Vector2[];
    emission_normals: Vector2[];
    emission_colors: Color[];
    flag_align_y: boolean;
    direction: Vector2;
    spread: number;
    gravity: Vector2;
    initial_velocity: number;
    initial_velocity_random: number;
    angular_velocity: number;
    angular_velocity_random: number;
    angular_velocity_curve: Curve;
    orbit_velocity: number;
    orbit_velocity_random: number;
    orbit_velocity_curve: Curve;
    linear_accel: number;
    linear_accel_random: number;
    linear_accel_curve: Curve;
    radial_accel: number;
    radial_accel_random: number;
    radial_accel_curve: Curve;
    tangential_accel: number;
    tangential_accel_random: number;
    tangential_accel_curve: Curve;
    damping: number;
    damping_random: number;
    damping_curve: Curve;
    angle: number;
    angle_random: number;
    angle_curve: Curve;
    scale_amount: number;
    scale_amount_random: number;
    scale_amount_curve: Curve;
    color: Color;
    color_ramp: Gradient;
    color_initial_ramp: Gradient;
    hue_variation: number;
    hue_variation_random: number;
    hue_variation_curve: Curve;
    anim_speed: number;
    anim_speed_random: number;
    anim_speed_curve: Curve;
    anim_offset: number;
    anim_offset_random: number;
    anim_offset_curve: Curve;
    static readonly DRAW_ORDER_INDEX: number;
    static readonly DRAW_ORDER_LIFETIME: number;
    static readonly PARAM_INITIAL_LINEAR_VELOCITY: number;
    static readonly PARAM_ANGULAR_VELOCITY: number;
    static readonly PARAM_ORBIT_VELOCITY: number;
    static readonly PARAM_LINEAR_ACCEL: number;
    static readonly PARAM_RADIAL_ACCEL: number;
    static readonly PARAM_TANGENTIAL_ACCEL: number;
    static readonly PARAM_DAMPING: number;
    static readonly PARAM_ANGLE: number;
    static readonly PARAM_SCALE: number;
    static readonly PARAM_HUE_VARIATION: number;
    static readonly PARAM_ANIM_SPEED: number;
    static readonly PARAM_ANIM_OFFSET: number;
    static readonly PARAM_MAX: number;
    static readonly FLAG_ALIGN_Y_TO_VELOCITY: number;
    static readonly FLAG_ROTATE_Y: number;
    static readonly FLAG_DISABLE_Z: number;
    static readonly FLAG_MAX: number;
    static readonly EMISSION_SHAPE_POINT: number;
    static readonly EMISSION_SHAPE_SPHERE: number;
    static readonly EMISSION_SHAPE_RECTANGLE: number;
    static readonly EMISSION_SHAPE_POINTS: number;
    static readonly EMISSION_SHAPE_DIRECTED_POINTS: number;
    static readonly EMISSION_SHAPE_MAX: number;
    static readonly Flags: { readonly FLAG_ALIGN_Y_TO_VELOCITY: number; readonly FLAG_ROTATE_Y: number; readonly FLAG_DISABLE_Z: number; readonly FLAG_MAX: number };
    static readonly EmissionShape: { readonly EMISSION_SHAPE_POINT: number; readonly EMISSION_SHAPE_SPHERE: number; readonly EMISSION_SHAPE_RECTANGLE: number; readonly EMISSION_SHAPE_POINTS: number; readonly EMISSION_SHAPE_DIRECTED_POINTS: number; readonly EMISSION_SHAPE_MAX: number };
    static readonly Parameter: { readonly PARAM_INITIAL_LINEAR_VELOCITY: number; readonly PARAM_ANGULAR_VELOCITY: number; readonly PARAM_ORBIT_VELOCITY: number; readonly PARAM_LINEAR_ACCEL: number; readonly PARAM_RADIAL_ACCEL: number; readonly PARAM_TANGENTIAL_ACCEL: number; readonly PARAM_DAMPING: number; readonly PARAM_ANGLE: number; readonly PARAM_SCALE: number; readonly PARAM_HUE_VARIATION: number; readonly PARAM_ANIM_SPEED: number; readonly PARAM_ANIM_OFFSET: number; readonly PARAM_MAX: number };
    static readonly DrawOrder: { readonly DRAW_ORDER_INDEX: number; readonly DRAW_ORDER_LIFETIME: number };
}

declare class Particles2D extends Node2D {
    static new(): Particles2D;
    set_emitting(emitting: boolean): void;
    set_amount(amount: number): void;
    set_lifetime(secs: number): void;
    set_one_shot(secs: boolean): void;
    set_pre_process_time(secs: number): void;
    set_explosiveness_ratio(ratio: number): void;
    set_randomness_ratio(ratio: number): void;
    set_visibility_rect(visibility_rect: Rect2): void;
    set_use_local_coordinates(enable: boolean): void;
    set_fixed_fps(fps: number): void;
    set_fractional_delta(enable: boolean): void;
    set_process_material(material: Material): void;
    set_speed_scale(scale: number): void;
    is_emitting(): boolean;
    get_amount(): number;
    get_lifetime(): number;
    get_one_shot(): boolean;
    get_pre_process_time(): number;
    get_explosiveness_ratio(): number;
    get_randomness_ratio(): number;
    get_visibility_rect(): Rect2;
    get_use_local_coordinates(): boolean;
    get_fixed_fps(): number;
    get_fractional_delta(): boolean;
    get_process_material(): Material;
    get_speed_scale(): number;
    set_draw_order(order: number): void;
    get_draw_order(): number;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_normal_map(texture: Texture): void;
    get_normal_map(): Texture;
    capture_rect(): Rect2;
    restart(): void;
    emitting: boolean;
    amount: number;
    lifetime: number;
    one_shot: boolean;
    preprocess: number;
    speed_scale: number;
    explosiveness: number;
    randomness: number;
    fixed_fps: number;
    fract_delta: boolean;
    visibility_rect: Rect2;
    local_coords: boolean;
    draw_order: number;
    process_material: GodotObject;
    texture: Texture;
    normal_map: Texture;
    static readonly DRAW_ORDER_INDEX: number;
    static readonly DRAW_ORDER_LIFETIME: number;
    static readonly DrawOrder: { readonly DRAW_ORDER_INDEX: number; readonly DRAW_ORDER_LIFETIME: number };
}

declare class Sprite extends Node2D {
    static new(): Sprite;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_normal_map(normal_map: Texture): void;
    get_normal_map(): Texture;
    set_centered(centered: boolean): void;
    is_centered(): boolean;
    set_offset(offset: Vector2): void;
    get_offset(): Vector2;
    set_flip_h(flip_h: boolean): void;
    is_flipped_h(): boolean;
    set_flip_v(flip_v: boolean): void;
    is_flipped_v(): boolean;
    set_region(enabled: boolean): void;
    is_region(): boolean;
    is_pixel_opaque(pos: Vector2): boolean;
    set_region_rect(rect: Rect2): void;
    get_region_rect(): Rect2;
    set_region_filter_clip(enabled: boolean): void;
    is_region_filter_clip_enabled(): boolean;
    set_frame(frame: number): void;
    get_frame(): number;
    set_frame_coords(coords: Vector2): void;
    get_frame_coords(): Vector2;
    set_vframes(vframes: number): void;
    get_vframes(): number;
    set_hframes(hframes: number): void;
    get_hframes(): number;
    get_rect(): Rect2;
    _texture_changed(): void;
    texture: Texture;
    normal_map: Texture;
    centered: boolean;
    offset: Vector2;
    flip_h: boolean;
    flip_v: boolean;
    hframes: number;
    vframes: number;
    frame: number;
    frame_coords: Vector2;
    region_enabled: boolean;
    region_rect: Rect2;
    region_filter_clip: boolean;
}

declare class AnimatedSprite extends Node2D {
    static new(): AnimatedSprite;
    set_sprite_frames(sprite_frames: SpriteFrames): void;
    get_sprite_frames(): SpriteFrames;
    set_animation(animation: string): void;
    get_animation(): string;
    set_playing(playing: boolean): void;
    is_playing(): boolean;
    play(anim?: string, backwards?: boolean): void;
    stop(): void;
    set_centered(centered: boolean): void;
    is_centered(): boolean;
    set_offset(offset: Vector2): void;
    get_offset(): Vector2;
    set_flip_h(flip_h: boolean): void;
    is_flipped_h(): boolean;
    set_flip_v(flip_v: boolean): void;
    is_flipped_v(): boolean;
    set_frame(frame: number): void;
    get_frame(): number;
    set_speed_scale(speed_scale: number): void;
    get_speed_scale(): number;
    _res_changed(): void;
    frames: SpriteFrames;
    animation: string;
    frame: number;
    speed_scale: number;
    playing: boolean;
    centered: boolean;
    offset: Vector2;
    flip_h: boolean;
    flip_v: boolean;
}

declare class Position2D extends Node2D {
    static new(): Position2D;
    _set_gizmo_extents(extents: number): void;
    _get_gizmo_extents(): number;
    gizmo_extents: number;
}

declare class Line2D extends Node2D {
    static new(): Line2D;
    set_points(points: Vector2[]): void;
    get_points(): Vector2[];
    set_point_position(index: number, position: Vector2): void;
    get_point_position(index: number): Vector2;
    get_point_count(): number;
    add_point(position: Vector2, index?: number): void;
    remove_point(index: number): void;
    clear_points(): void;
    set_width(width: number): void;
    get_width(): number;
    set_curve(curve: Curve): void;
    get_curve(): Curve;
    set_default_color(color: Color): void;
    get_default_color(): Color;
    set_gradient(color: Gradient): void;
    get_gradient(): Gradient;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_texture_mode(mode: number): void;
    get_texture_mode(): number;
    set_joint_mode(mode: number): void;
    get_joint_mode(): number;
    set_begin_cap_mode(mode: number): void;
    get_begin_cap_mode(): number;
    set_end_cap_mode(mode: number): void;
    get_end_cap_mode(): number;
    set_sharp_limit(limit: number): void;
    get_sharp_limit(): number;
    set_round_precision(precision: number): void;
    get_round_precision(): number;
    set_antialiased(antialiased: boolean): void;
    get_antialiased(): boolean;
    _gradient_changed(): void;
    _curve_changed(): void;
    points: Vector2[];
    width: number;
    width_curve: Curve;
    default_color: Color;
    gradient: Gradient;
    texture: Texture;
    texture_mode: number;
    joint_mode: number;
    begin_cap_mode: number;
    end_cap_mode: number;
    sharp_limit: number;
    round_precision: number;
    antialiased: boolean;
    static readonly LINE_JOINT_SHARP: number;
    static readonly LINE_JOINT_BEVEL: number;
    static readonly LINE_JOINT_ROUND: number;
    static readonly LINE_CAP_NONE: number;
    static readonly LINE_CAP_BOX: number;
    static readonly LINE_CAP_ROUND: number;
    static readonly LINE_TEXTURE_NONE: number;
    static readonly LINE_TEXTURE_TILE: number;
    static readonly LINE_TEXTURE_STRETCH: number;
    static readonly LineTextureMode: { readonly LINE_TEXTURE_NONE: number; readonly LINE_TEXTURE_TILE: number; readonly LINE_TEXTURE_STRETCH: number };
    static readonly LineCapMode: { readonly LINE_CAP_NONE: number; readonly LINE_CAP_BOX: number; readonly LINE_CAP_ROUND: number };
    static readonly LineJointMode: { readonly LINE_JOINT_SHARP: number; readonly LINE_JOINT_BEVEL: number; readonly LINE_JOINT_ROUND: number };
}

declare class MeshInstance2D extends Node2D {
    static new(): MeshInstance2D;
    set_mesh(mesh: Mesh): void;
    get_mesh(): Mesh;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_normal_map(normal_map: Texture): void;
    get_normal_map(): Texture;
    mesh: Mesh;
    texture: Texture;
    normal_map: Texture;
}

declare class MultiMeshInstance2D extends Node2D {
    static new(): MultiMeshInstance2D;
    set_multimesh(multimesh: MultiMesh): void;
    get_multimesh(): MultiMesh;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_normal_map(normal_map: Texture): void;
    get_normal_map(): Texture;
    multimesh: MultiMesh;
    texture: Texture;
    normal_map: Texture;
}

declare class CollisionObject2D extends Node2D {
    static new(): CollisionObject2D;
    get_rid(): RID;
    set_collision_layer(layer: number): void;
    get_collision_layer(): number;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_collision_layer_bit(bit: number, value: boolean): void;
    get_collision_layer_bit(bit: number): boolean;
    set_collision_mask_bit(bit: number, value: boolean): void;
    get_collision_mask_bit(bit: number): boolean;
    set_pickable(enabled: boolean): void;
    is_pickable(): boolean;
    create_shape_owner(owner: GodotObject): number;
    remove_shape_owner(owner_id: number): void;
    get_shape_owners(): any[];
    shape_owner_set_transform(owner_id: number, transform: Transform2D): void;
    shape_owner_get_transform(owner_id: number): Transform2D;
    shape_owner_get_owner(owner_id: number): GodotObject;
    shape_owner_set_disabled(owner_id: number, disabled: boolean): void;
    is_shape_owner_disabled(owner_id: number): boolean;
    shape_owner_set_one_way_collision(owner_id: number, enable: boolean): void;
    is_shape_owner_one_way_collision_enabled(owner_id: number): boolean;
    shape_owner_set_one_way_collision_margin(owner_id: number, margin: number): void;
    get_shape_owner_one_way_collision_margin(owner_id: number): number;
    shape_owner_add_shape(owner_id: number, shape: Shape2D): void;
    shape_owner_get_shape_count(owner_id: number): number;
    shape_owner_get_shape(owner_id: number, shape_id: number): Shape2D;
    shape_owner_get_shape_index(owner_id: number, shape_id: number): number;
    shape_owner_remove_shape(owner_id: number, shape_id: number): void;
    shape_owner_clear_shapes(owner_id: number): void;
    shape_find_owner(shape_index: number): number;
    collision_layer: number;
    collision_mask: number;
    input_pickable: boolean;
}

declare class PhysicsBody2D extends CollisionObject2D {
    static new(): PhysicsBody2D;
    _set_layers(mask: number): void;
    _get_layers(): number;
    get_collision_exceptions(): any[];
    add_collision_exception_with(body: Node): void;
    remove_collision_exception_with(body: Node): void;
    layers: number;
}

declare class StaticBody2D extends PhysicsBody2D {
    static new(): StaticBody2D;
    set_constant_linear_velocity(vel: Vector2): void;
    set_constant_angular_velocity(vel: number): void;
    get_constant_linear_velocity(): Vector2;
    get_constant_angular_velocity(): number;
    set_friction(friction: number): void;
    get_friction(): number;
    set_bounce(bounce: number): void;
    get_bounce(): number;
    set_physics_material_override(physics_material_override: PhysicsMaterial): void;
    get_physics_material_override(): PhysicsMaterial;
    _reload_physics_characteristics(): void;
    constant_linear_velocity: Vector2;
    constant_angular_velocity: number;
    friction: number;
    bounce: number;
    physics_material_override: PhysicsMaterial;
}

declare class RigidBody2D extends PhysicsBody2D {
    static new(): RigidBody2D;
    set_mode(mode: number): void;
    get_mode(): number;
    set_mass(mass: number): void;
    get_mass(): number;
    get_inertia(): number;
    set_inertia(inertia: number): void;
    set_weight(weight: number): void;
    get_weight(): number;
    set_friction(friction: number): void;
    get_friction(): number;
    set_bounce(bounce: number): void;
    get_bounce(): number;
    set_physics_material_override(physics_material_override: PhysicsMaterial): void;
    get_physics_material_override(): PhysicsMaterial;
    _reload_physics_characteristics(): void;
    set_gravity_scale(gravity_scale: number): void;
    get_gravity_scale(): number;
    set_linear_damp(linear_damp: number): void;
    get_linear_damp(): number;
    set_angular_damp(angular_damp: number): void;
    get_angular_damp(): number;
    set_linear_velocity(linear_velocity: Vector2): void;
    get_linear_velocity(): Vector2;
    set_angular_velocity(angular_velocity: number): void;
    get_angular_velocity(): number;
    set_max_contacts_reported(amount: number): void;
    get_max_contacts_reported(): number;
    set_use_custom_integrator(enable: boolean): void;
    is_using_custom_integrator(): boolean;
    set_contact_monitor(enabled: boolean): void;
    is_contact_monitor_enabled(): boolean;
    set_continuous_collision_detection_mode(mode: number): void;
    get_continuous_collision_detection_mode(): number;
    set_axis_velocity(axis_velocity: Vector2): void;
    apply_central_impulse(impulse: Vector2): void;
    apply_impulse(offset: Vector2, impulse: Vector2): void;
    apply_torque_impulse(torque: number): void;
    set_applied_force(force: Vector2): void;
    get_applied_force(): Vector2;
    set_applied_torque(torque: number): void;
    get_applied_torque(): number;
    add_central_force(force: Vector2): void;
    add_force(offset: Vector2, force: Vector2): void;
    add_torque(torque: number): void;
    set_sleeping(sleeping: boolean): void;
    is_sleeping(): boolean;
    set_can_sleep(able_to_sleep: boolean): void;
    is_able_to_sleep(): boolean;
    test_motion(motion: Vector2, infinite_inertia?: boolean, margin?: number, result?: Physics2DTestMotionResult): boolean;
    _direct_state_changed(arg0: GodotObject): void;
    _body_enter_tree(arg0: number): void;
    _body_exit_tree(arg0: number): void;
    get_colliding_bodies(): any[];
    mode: number;
    mass: number;
    inertia: number;
    weight: number;
    friction: number;
    bounce: number;
    physics_material_override: PhysicsMaterial;
    gravity_scale: number;
    custom_integrator: boolean;
    continuous_cd: number;
    contacts_reported: number;
    contact_monitor: boolean;
    sleeping: boolean;
    can_sleep: boolean;
    linear_velocity: Vector2;
    linear_damp: number;
    angular_velocity: number;
    angular_damp: number;
    applied_force: Vector2;
    applied_torque: number;
    static readonly MODE_RIGID: number;
    static readonly MODE_STATIC: number;
    static readonly MODE_CHARACTER: number;
    static readonly MODE_KINEMATIC: number;
    static readonly CCD_MODE_DISABLED: number;
    static readonly CCD_MODE_CAST_RAY: number;
    static readonly CCD_MODE_CAST_SHAPE: number;
    static readonly Mode: { readonly MODE_RIGID: number; readonly MODE_STATIC: number; readonly MODE_CHARACTER: number; readonly MODE_KINEMATIC: number };
    static readonly CCDMode: { readonly CCD_MODE_DISABLED: number; readonly CCD_MODE_CAST_RAY: number; readonly CCD_MODE_CAST_SHAPE: number };
}

declare class KinematicBody2D extends PhysicsBody2D {
    static new(): KinematicBody2D;
    move_and_collide(rel_vec: Vector2, infinite_inertia?: boolean, exclude_raycast_shapes?: boolean, test_only?: boolean): KinematicCollision2D;
    move_and_slide(linear_velocity: Vector2, up_direction?: Vector2, stop_on_slope?: boolean, max_slides?: number, floor_max_angle?: number, infinite_inertia?: boolean): Vector2;
    move_and_slide_with_snap(linear_velocity: Vector2, snap: Vector2, up_direction?: Vector2, stop_on_slope?: boolean, max_slides?: number, floor_max_angle?: number, infinite_inertia?: boolean): Vector2;
    test_move(from: Transform2D, rel_vec: Vector2, infinite_inertia?: boolean): boolean;
    is_on_floor(): boolean;
    is_on_ceiling(): boolean;
    is_on_wall(): boolean;
    get_floor_normal(): Vector2;
    get_floor_angle(up_direction?: Vector2): number;
    get_floor_velocity(): Vector2;
    set_safe_margin(pixels: number): void;
    get_safe_margin(): number;
    set_moving_platform_apply_velocity_on_leave(on_leave_apply_velocity: number): void;
    get_moving_platform_apply_velocity_on_leave(): number;
    get_slide_count(): number;
    get_slide_collision(slide_idx: number): KinematicCollision2D;
    get_last_slide_collision(): KinematicCollision2D;
    set_sync_to_physics(enable: boolean): void;
    is_sync_to_physics_enabled(): boolean;
    _direct_state_changed(arg0: GodotObject): void;
    moving_platform_apply_velocity_on_leave: number;
    static readonly PLATFORM_VEL_ON_LEAVE_ALWAYS: number;
    static readonly PLATFORM_VEL_ON_LEAVE_UPWARD_ONLY: number;
    static readonly PLATFORM_VEL_ON_LEAVE_NEVER: number;
    static readonly MovingPlatformApplyVelocityOnLeave: { readonly PLATFORM_VEL_ON_LEAVE_ALWAYS: number; readonly PLATFORM_VEL_ON_LEAVE_UPWARD_ONLY: number; readonly PLATFORM_VEL_ON_LEAVE_NEVER: number };
}

declare class KinematicCollision2D extends Reference {
    static new(): KinematicCollision2D;
    get_position(): Vector2;
    get_normal(): Vector2;
    get_travel(): Vector2;
    get_remainder(): Vector2;
    get_angle(up_direction?: Vector2): number;
    get_local_shape(): GodotObject;
    get_collider(): GodotObject;
    get_collider_id(): number;
    get_collider_rid(): RID;
    get_collider_shape(): GodotObject;
    get_collider_shape_index(): number;
    get_collider_velocity(): Vector2;
    get_collider_metadata(): any;
    position: Vector2;
    normal: Vector2;
    travel: Vector2;
    remainder: Vector2;
    local_shape: GodotObject;
    collider: GodotObject;
    collider_id: number;
    collider_rid: RID;
    collider_shape: GodotObject;
    collider_shape_index: number;
    collider_velocity: Vector2;
    collider_metadata: any;
}

declare class Area2D extends CollisionObject2D {
    static new(): Area2D;
    _body_enter_tree(id: number): void;
    _body_exit_tree(id: number): void;
    _area_enter_tree(id: number): void;
    _area_exit_tree(id: number): void;
    set_space_override_mode(space_override_mode: number): void;
    get_space_override_mode(): number;
    set_gravity_is_point(enable: boolean): void;
    is_gravity_a_point(): boolean;
    set_gravity_distance_scale(distance_scale: number): void;
    get_gravity_distance_scale(): number;
    set_gravity_vector(vector: Vector2): void;
    get_gravity_vector(): Vector2;
    set_gravity(gravity: number): void;
    get_gravity(): number;
    set_linear_damp(linear_damp: number): void;
    get_linear_damp(): number;
    set_angular_damp(angular_damp: number): void;
    get_angular_damp(): number;
    set_priority(priority: number): void;
    get_priority(): number;
    set_monitoring(enable: boolean): void;
    is_monitoring(): boolean;
    set_monitorable(enable: boolean): void;
    is_monitorable(): boolean;
    get_overlapping_bodies(): any[];
    get_overlapping_areas(): any[];
    overlaps_body(body: Node): boolean;
    overlaps_area(area: Node): boolean;
    set_audio_bus_name(name: string): void;
    get_audio_bus_name(): string;
    set_audio_bus_override(enable: boolean): void;
    is_overriding_audio_bus(): boolean;
    _body_inout(arg0: number, arg1: RID, arg2: number, arg3: number, arg4: number): void;
    _area_inout(arg0: number, arg1: RID, arg2: number, arg3: number, arg4: number): void;
    monitoring: boolean;
    monitorable: boolean;
    priority: number;
    space_override: number;
    gravity_point: boolean;
    gravity_distance_scale: number;
    gravity_vec: Vector2;
    gravity: number;
    linear_damp: number;
    angular_damp: number;
    audio_bus_override: boolean;
    audio_bus_name: string;
    static readonly SPACE_OVERRIDE_DISABLED: number;
    static readonly SPACE_OVERRIDE_COMBINE: number;
    static readonly SPACE_OVERRIDE_COMBINE_REPLACE: number;
    static readonly SPACE_OVERRIDE_REPLACE: number;
    static readonly SPACE_OVERRIDE_REPLACE_COMBINE: number;
    static readonly SpaceOverride: { readonly SPACE_OVERRIDE_DISABLED: number; readonly SPACE_OVERRIDE_COMBINE: number; readonly SPACE_OVERRIDE_COMBINE_REPLACE: number; readonly SPACE_OVERRIDE_REPLACE: number; readonly SPACE_OVERRIDE_REPLACE_COMBINE: number };
}

declare class CollisionShape2D extends Node2D {
    static new(): CollisionShape2D;
    set_shape(shape: Shape2D): void;
    get_shape(): Shape2D;
    set_disabled(disabled: boolean): void;
    is_disabled(): boolean;
    set_one_way_collision(enabled: boolean): void;
    is_one_way_collision_enabled(): boolean;
    set_one_way_collision_margin(margin: number): void;
    get_one_way_collision_margin(): number;
    _shape_changed(): void;
    shape: Shape2D;
    disabled: boolean;
    one_way_collision: boolean;
    one_way_collision_margin: number;
}

declare class Shape2D extends Resource {
    static new(): Shape2D;
    set_custom_solver_bias(bias: number): void;
    get_custom_solver_bias(): number;
    collide(local_xform: Transform2D, with_shape: Shape2D, shape_xform: Transform2D): boolean;
    collide_with_motion(local_xform: Transform2D, local_motion: Vector2, with_shape: Shape2D, shape_xform: Transform2D, shape_motion: Vector2): boolean;
    collide_and_get_contacts(local_xform: Transform2D, with_shape: Shape2D, shape_xform: Transform2D): any[];
    collide_with_motion_and_get_contacts(local_xform: Transform2D, local_motion: Vector2, with_shape: Shape2D, shape_xform: Transform2D, shape_motion: Vector2): any[];
    draw(canvas_item: RID, color: Color): void;
    custom_solver_bias: number;
}

declare class CollisionPolygon2D extends Node2D {
    static new(): CollisionPolygon2D;
    set_polygon(polygon: Vector2[]): void;
    get_polygon(): Vector2[];
    set_build_mode(build_mode: number): void;
    get_build_mode(): number;
    set_disabled(disabled: boolean): void;
    is_disabled(): boolean;
    set_one_way_collision(enabled: boolean): void;
    is_one_way_collision_enabled(): boolean;
    set_one_way_collision_margin(margin: number): void;
    get_one_way_collision_margin(): number;
    build_mode: number;
    polygon: Vector2[];
    disabled: boolean;
    one_way_collision: boolean;
    one_way_collision_margin: number;
    static readonly BUILD_SOLIDS: number;
    static readonly BUILD_SEGMENTS: number;
    static readonly BuildMode: { readonly BUILD_SOLIDS: number; readonly BUILD_SEGMENTS: number };
}

declare class RayCast2D extends Node2D {
    static new(): RayCast2D;
    set_enabled(enabled: boolean): void;
    is_enabled(): boolean;
    set_cast_to(local_point: Vector2): void;
    get_cast_to(): Vector2;
    is_colliding(): boolean;
    force_raycast_update(): void;
    get_collider(): GodotObject;
    get_collider_shape(): number;
    get_collision_point(): Vector2;
    get_collision_normal(): Vector2;
    add_exception_rid(rid: RID): void;
    add_exception(node: GodotObject): void;
    remove_exception_rid(rid: RID): void;
    remove_exception(node: GodotObject): void;
    clear_exceptions(): void;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_collision_mask_bit(bit: number, value: boolean): void;
    get_collision_mask_bit(bit: number): boolean;
    set_exclude_parent_body(mask: boolean): void;
    get_exclude_parent_body(): boolean;
    set_collide_with_areas(enable: boolean): void;
    is_collide_with_areas_enabled(): boolean;
    set_collide_with_bodies(enable: boolean): void;
    is_collide_with_bodies_enabled(): boolean;
    enabled: boolean;
    exclude_parent: boolean;
    cast_to: Vector2;
    collision_mask: number;
    collide_with_areas: boolean;
    collide_with_bodies: boolean;
}

declare class ShapeCast2D extends Node2D {
    static new(): ShapeCast2D;
    set_enabled(enabled: boolean): void;
    is_enabled(): boolean;
    set_shape(shape: Shape2D): void;
    get_shape(): Shape2D;
    set_target_position(local_point: Vector2): void;
    get_target_position(): Vector2;
    set_margin(margin: number): void;
    get_margin(): number;
    set_max_results(max_results: number): void;
    get_max_results(): number;
    is_colliding(): boolean;
    get_collision_count(): number;
    force_shapecast_update(): void;
    get_collider(index: number): GodotObject;
    get_collider_rid(index: number): RID;
    get_collider_shape(index: number): number;
    get_collision_point(index: number): Vector2;
    get_collision_normal(index: number): Vector2;
    get_closest_collision_safe_fraction(): number;
    get_closest_collision_unsafe_fraction(): number;
    add_exception_rid(rid: RID): void;
    add_exception(node: GodotObject): void;
    remove_exception_rid(rid: RID): void;
    remove_exception(node: GodotObject): void;
    clear_exceptions(): void;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_collision_mask_value(layer_number: number, value: boolean): void;
    get_collision_mask_value(layer_number: number): boolean;
    set_exclude_parent_body(mask: boolean): void;
    get_exclude_parent_body(): boolean;
    set_collide_with_areas(enable: boolean): void;
    is_collide_with_areas_enabled(): boolean;
    set_collide_with_bodies(enable: boolean): void;
    is_collide_with_bodies_enabled(): boolean;
    _get_collision_result(): any[];
    _redraw_shape(): void;
    enabled: boolean;
    shape: Shape2D;
    exclude_parent: boolean;
    target_position: Vector2;
    margin: number;
    max_results: number;
    collision_mask: number;
    collision_result: any[];
    collide_with_areas: boolean;
    collide_with_bodies: boolean;
}

declare class VisibilityNotifier2D extends Node2D {
    static new(): VisibilityNotifier2D;
    set_rect(rect: Rect2): void;
    get_rect(): Rect2;
    is_on_screen(): boolean;
    rect: Rect2;
}

declare class VisibilityEnabler2D extends VisibilityNotifier2D {
    static new(): VisibilityEnabler2D;
    set_enabler(enabler: number, enabled: boolean): void;
    is_enabler_enabled(enabler: number): boolean;
    _node_removed(arg0: Node): void;
    pause_animations: boolean;
    freeze_bodies: boolean;
    pause_particles: boolean;
    pause_animated_sprites: boolean;
    process_parent: boolean;
    physics_process_parent: boolean;
    static readonly ENABLER_PAUSE_ANIMATIONS: number;
    static readonly ENABLER_FREEZE_BODIES: number;
    static readonly ENABLER_PAUSE_PARTICLES: number;
    static readonly ENABLER_PARENT_PROCESS: number;
    static readonly ENABLER_PARENT_PHYSICS_PROCESS: number;
    static readonly ENABLER_PAUSE_ANIMATED_SPRITES: number;
    static readonly ENABLER_MAX: number;
    static readonly Enabler: { readonly ENABLER_PAUSE_ANIMATIONS: number; readonly ENABLER_FREEZE_BODIES: number; readonly ENABLER_PAUSE_PARTICLES: number; readonly ENABLER_PARENT_PROCESS: number; readonly ENABLER_PARENT_PHYSICS_PROCESS: number; readonly ENABLER_PAUSE_ANIMATED_SPRITES: number; readonly ENABLER_MAX: number };
}

declare class Polygon2D extends Node2D {
    static new(): Polygon2D;
    set_polygon(polygon: Vector2[]): void;
    get_polygon(): Vector2[];
    set_uv(uv: Vector2[]): void;
    get_uv(): Vector2[];
    set_color(color: Color): void;
    get_color(): Color;
    set_polygons(polygons: any[]): void;
    get_polygons(): any[];
    set_vertex_colors(vertex_colors: Color[]): void;
    get_vertex_colors(): Color[];
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_texture_offset(texture_offset: Vector2): void;
    get_texture_offset(): Vector2;
    set_texture_rotation(texture_rotation: number): void;
    get_texture_rotation(): number;
    set_texture_rotation_degrees(texture_rotation: number): void;
    get_texture_rotation_degrees(): number;
    set_texture_scale(texture_scale: Vector2): void;
    get_texture_scale(): Vector2;
    set_invert(invert: boolean): void;
    get_invert(): boolean;
    set_antialiased(antialiased: boolean): void;
    get_antialiased(): boolean;
    set_invert_border(invert_border: number): void;
    get_invert_border(): number;
    set_offset(offset: Vector2): void;
    get_offset(): Vector2;
    add_bone(path: NodePath | string, weights: Float32Array): void;
    get_bone_count(): number;
    get_bone_path(index: number): NodePath;
    get_bone_weights(index: number): Float32Array;
    erase_bone(index: number): void;
    clear_bones(): void;
    set_bone_path(index: number, path: NodePath | string): void;
    set_bone_weights(index: number, weights: Float32Array): void;
    set_skeleton(skeleton: NodePath | string): void;
    get_skeleton(): NodePath;
    set_internal_vertex_count(internal_vertex_count: number): void;
    get_internal_vertex_count(): number;
    _set_bones(bones: any[]): void;
    _get_bones(): any[];
    _skeleton_bone_setup_changed(): void;
    color: Color;
    offset: Vector2;
    antialiased: boolean;
    texture: Texture;
    texture_offset: Vector2;
    texture_scale: Vector2;
    texture_rotation_degrees: number;
    texture_rotation: number;
    skeleton: NodePath | string;
    invert_enable: boolean;
    invert_border: number;
    polygon: Vector2[];
    uv: Vector2[];
    vertex_colors: Color[];
    polygons: any[];
    bones: any[];
    internal_vertex_count: number;
}

declare class Skeleton2D extends Node2D {
    static new(): Skeleton2D;
    _update_bone_setup(): void;
    _update_transform(): void;
    get_bone_count(): number;
    get_bone(idx: number): Bone2D;
    get_skeleton(): RID;
}

declare class Bone2D extends Node2D {
    static new(): Bone2D;
    set_rest(rest: Transform2D): void;
    get_rest(): Transform2D;
    apply_rest(): void;
    get_skeleton_rest(): Transform2D;
    get_index_in_skeleton(): number;
    set_default_length(default_length: number): void;
    get_default_length(): number;
    _order_changed_in_parent(): void;
    rest: Transform2D;
    default_length: number;
}

declare class Light2D extends Node2D {
    static new(): Light2D;
    set_enabled(enabled: boolean): void;
    is_enabled(): boolean;
    set_editor_only(editor_only: boolean): void;
    is_editor_only(): boolean;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_texture_offset(texture_offset: Vector2): void;
    get_texture_offset(): Vector2;
    set_color(color: Color): void;
    get_color(): Color;
    set_height(height: number): void;
    get_height(): number;
    set_energy(energy: number): void;
    get_energy(): number;
    set_texture_scale(texture_scale: number): void;
    get_texture_scale(): number;
    set_z_range_min(z: number): void;
    get_z_range_min(): number;
    set_z_range_max(z: number): void;
    get_z_range_max(): number;
    set_layer_range_min(layer: number): void;
    get_layer_range_min(): number;
    set_layer_range_max(layer: number): void;
    get_layer_range_max(): number;
    set_item_cull_mask(item_cull_mask: number): void;
    get_item_cull_mask(): number;
    set_item_shadow_cull_mask(item_shadow_cull_mask: number): void;
    get_item_shadow_cull_mask(): number;
    set_mode(mode: number): void;
    get_mode(): number;
    set_shadow_enabled(enabled: boolean): void;
    is_shadow_enabled(): boolean;
    set_shadow_buffer_size(size: number): void;
    get_shadow_buffer_size(): number;
    set_shadow_smooth(smooth: number): void;
    get_shadow_smooth(): number;
    set_shadow_gradient_length(multiplier: number): void;
    get_shadow_gradient_length(): number;
    set_shadow_filter(filter: number): void;
    get_shadow_filter(): number;
    set_shadow_color(shadow_color: Color): void;
    get_shadow_color(): Color;
    enabled: boolean;
    editor_only: boolean;
    texture: Texture;
    offset: Vector2;
    texture_scale: number;
    color: Color;
    energy: number;
    mode: number;
    range_height: number;
    range_z_min: number;
    range_z_max: number;
    range_layer_min: number;
    range_layer_max: number;
    range_item_cull_mask: number;
    shadow_enabled: boolean;
    shadow_color: Color;
    shadow_buffer_size: number;
    shadow_gradient_length: number;
    shadow_filter: number;
    shadow_filter_smooth: number;
    shadow_item_cull_mask: number;
    static readonly MODE_ADD: number;
    static readonly MODE_SUB: number;
    static readonly MODE_MIX: number;
    static readonly MODE_MASK: number;
    static readonly SHADOW_FILTER_NONE: number;
    static readonly SHADOW_FILTER_PCF3: number;
    static readonly SHADOW_FILTER_PCF5: number;
    static readonly SHADOW_FILTER_PCF7: number;
    static readonly SHADOW_FILTER_PCF9: number;
    static readonly SHADOW_FILTER_PCF13: number;
    static readonly ShadowFilter: { readonly SHADOW_FILTER_NONE: number; readonly SHADOW_FILTER_PCF3: number; readonly SHADOW_FILTER_PCF5: number; readonly SHADOW_FILTER_PCF7: number; readonly SHADOW_FILTER_PCF9: number; readonly SHADOW_FILTER_PCF13: number };
    static readonly Mode: { readonly MODE_ADD: number; readonly MODE_SUB: number; readonly MODE_MIX: number; readonly MODE_MASK: number };
}

declare class LightOccluder2D extends Node2D {
    static new(): LightOccluder2D;
    set_occluder_polygon(polygon: OccluderPolygon2D): void;
    get_occluder_polygon(): OccluderPolygon2D;
    set_occluder_light_mask(mask: number): void;
    get_occluder_light_mask(): number;
    _poly_changed(): void;
    occluder: OccluderPolygon2D;
    light_mask: number;
}

declare class OccluderPolygon2D extends Resource {
    static new(): OccluderPolygon2D;
    set_closed(closed: boolean): void;
    is_closed(): boolean;
    set_cull_mode(cull_mode: number): void;
    get_cull_mode(): number;
    set_polygon(polygon: Vector2[]): void;
    get_polygon(): Vector2[];
    closed: boolean;
    cull_mode: number;
    polygon: Vector2[];
    static readonly CULL_DISABLED: number;
    static readonly CULL_CLOCKWISE: number;
    static readonly CULL_COUNTER_CLOCKWISE: number;
    static readonly CullMode: { readonly CULL_DISABLED: number; readonly CULL_CLOCKWISE: number; readonly CULL_COUNTER_CLOCKWISE: number };
}

declare class YSort extends Node2D {
    static new(): YSort;
    set_sort_enabled(enabled: boolean): void;
    is_sort_enabled(): boolean;
    sort_enabled: boolean;
}

declare class BackBufferCopy extends Node2D {
    static new(): BackBufferCopy;
    set_rect(rect: Rect2): void;
    get_rect(): Rect2;
    set_copy_mode(copy_mode: number): void;
    get_copy_mode(): number;
    copy_mode: number;
    rect: Rect2;
    static readonly COPY_MODE_DISABLED: number;
    static readonly COPY_MODE_RECT: number;
    static readonly COPY_MODE_VIEWPORT: number;
    static readonly CopyMode: { readonly COPY_MODE_DISABLED: number; readonly COPY_MODE_RECT: number; readonly COPY_MODE_VIEWPORT: number };
}

declare class Camera2D extends Node2D {
    static new(): Camera2D;
    set_offset(offset: Vector2): void;
    get_offset(): Vector2;
    set_anchor_mode(anchor_mode: number): void;
    get_anchor_mode(): number;
    set_rotating(rotating: boolean): void;
    is_rotating(): boolean;
    make_current(): void;
    clear_current(): void;
    _make_current(arg0: GodotObject): void;
    _update_scroll(): void;
    set_process_mode(mode: number): void;
    get_process_mode(): number;
    _set_current(current: boolean): void;
    is_current(): boolean;
    set_limit(margin: number, limit: number): void;
    get_limit(margin: number): number;
    set_limit_smoothing_enabled(limit_smoothing_enabled: boolean): void;
    is_limit_smoothing_enabled(): boolean;
    set_v_drag_enabled(enabled: boolean): void;
    is_v_drag_enabled(): boolean;
    set_h_drag_enabled(enabled: boolean): void;
    is_h_drag_enabled(): boolean;
    set_v_offset(ofs: number): void;
    get_v_offset(): number;
    set_h_offset(ofs: number): void;
    get_h_offset(): number;
    set_drag_margin(margin: number, drag_margin: number): void;
    get_drag_margin(margin: number): number;
    get_camera_position(): Vector2;
    get_camera_screen_center(): Vector2;
    set_zoom(zoom: Vector2): void;
    get_zoom(): Vector2;
    set_custom_viewport(viewport: Node): void;
    get_custom_viewport(): Node;
    set_follow_smoothing(follow_smoothing: number): void;
    get_follow_smoothing(): number;
    set_enable_follow_smoothing(follow_smoothing: boolean): void;
    is_follow_smoothing_enabled(): boolean;
    force_update_scroll(): void;
    reset_smoothing(): void;
    align(): void;
    set_screen_drawing_enabled(screen_drawing_enabled: boolean): void;
    is_screen_drawing_enabled(): boolean;
    set_limit_drawing_enabled(limit_drawing_enabled: boolean): void;
    is_limit_drawing_enabled(): boolean;
    set_margin_drawing_enabled(margin_drawing_enabled: boolean): void;
    is_margin_drawing_enabled(): boolean;
    offset: Vector2;
    anchor_mode: number;
    rotating: boolean;
    current: boolean;
    zoom: Vector2;
    custom_viewport: Viewport;
    process_mode: number;
    limit_left: number;
    limit_top: number;
    limit_right: number;
    limit_bottom: number;
    limit_smoothed: boolean;
    drag_margin_h_enabled: boolean;
    drag_margin_v_enabled: boolean;
    smoothing_enabled: boolean;
    smoothing_speed: number;
    offset_h: number;
    offset_v: number;
    drag_margin_left: number;
    drag_margin_top: number;
    drag_margin_right: number;
    drag_margin_bottom: number;
    editor_draw_screen: boolean;
    editor_draw_limits: boolean;
    editor_draw_drag_margin: boolean;
    static readonly ANCHOR_MODE_FIXED_TOP_LEFT: number;
    static readonly ANCHOR_MODE_DRAG_CENTER: number;
    static readonly CAMERA2D_PROCESS_PHYSICS: number;
    static readonly CAMERA2D_PROCESS_IDLE: number;
    static readonly Camera2DProcessMode: { readonly CAMERA2D_PROCESS_PHYSICS: number; readonly CAMERA2D_PROCESS_IDLE: number };
    static readonly AnchorMode: { readonly ANCHOR_MODE_FIXED_TOP_LEFT: number; readonly ANCHOR_MODE_DRAG_CENTER: number };
}

declare class Listener2D extends Node2D {
    static new(): Listener2D;
    make_current(): void;
    clear_current(): void;
    is_current(): boolean;
}

declare class Joint2D extends Node2D {
    static new(): Joint2D;
    _body_exit_tree(): void;
    set_node_a(node: NodePath | string): void;
    get_node_a(): NodePath;
    set_node_b(node: NodePath | string): void;
    get_node_b(): NodePath;
    set_bias(bias: number): void;
    get_bias(): number;
    set_exclude_nodes_from_collision(enable: boolean): void;
    get_exclude_nodes_from_collision(): boolean;
    node_a: NodePath | string;
    node_b: NodePath | string;
    bias: number;
    disable_collision: boolean;
}

declare class PinJoint2D extends Joint2D {
    static new(): PinJoint2D;
    set_softness(softness: number): void;
    get_softness(): number;
    softness: number;
}

declare class GrooveJoint2D extends Joint2D {
    static new(): GrooveJoint2D;
    set_length(length: number): void;
    get_length(): number;
    set_initial_offset(offset: number): void;
    get_initial_offset(): number;
    length: number;
    initial_offset: number;
}

declare class DampedSpringJoint2D extends Joint2D {
    static new(): DampedSpringJoint2D;
    set_length(length: number): void;
    get_length(): number;
    set_rest_length(rest_length: number): void;
    get_rest_length(): number;
    set_stiffness(stiffness: number): void;
    get_stiffness(): number;
    set_damping(damping: number): void;
    get_damping(): number;
    length: number;
    rest_length: number;
    stiffness: number;
    damping: number;
}

declare class TileSet extends Resource {
    static new(): TileSet;
    create_tile(id: number): void;
    autotile_clear_bitmask_map(id: number): void;
    autotile_set_icon_coordinate(id: number, coord: Vector2): void;
    autotile_get_icon_coordinate(id: number): Vector2;
    autotile_set_subtile_priority(id: number, coord: Vector2, priority: number): void;
    autotile_get_subtile_priority(id: number, coord: Vector2): number;
    autotile_set_z_index(id: number, coord: Vector2, z_index: number): void;
    autotile_get_z_index(id: number, coord: Vector2): number;
    autotile_set_light_occluder(id: number, light_occluder: OccluderPolygon2D, coord: Vector2): void;
    autotile_get_light_occluder(id: number, coord: Vector2): OccluderPolygon2D;
    autotile_set_navigation_polygon(id: number, navigation_polygon: NavigationPolygon, coord: Vector2): void;
    autotile_get_navigation_polygon(id: number, coord: Vector2): NavigationPolygon;
    autotile_set_bitmask(id: number, bitmask: Vector2, flag: number): void;
    autotile_get_bitmask(id: number, coord: Vector2): number;
    autotile_set_bitmask_mode(id: number, mode: number): void;
    autotile_get_bitmask_mode(id: number): number;
    autotile_set_spacing(id: number, spacing: number): void;
    autotile_get_spacing(id: number): number;
    autotile_set_size(id: number, size: Vector2): void;
    autotile_get_size(id: number): Vector2;
    autotile_set_fallback_mode(id: number, mode: number): void;
    autotile_get_fallback_mode(id: number): number;
    tile_set_name(id: number, name: string): void;
    tile_get_name(id: number): string;
    tile_set_texture(id: number, texture: Texture): void;
    tile_get_texture(id: number): Texture;
    tile_set_normal_map(id: number, normal_map: Texture): void;
    tile_get_normal_map(id: number): Texture;
    tile_set_material(id: number, material: ShaderMaterial): void;
    tile_get_material(id: number): ShaderMaterial;
    tile_set_modulate(id: number, color: Color): void;
    tile_get_modulate(id: number): Color;
    tile_set_texture_offset(id: number, texture_offset: Vector2): void;
    tile_get_texture_offset(id: number): Vector2;
    tile_set_region(id: number, region: Rect2): void;
    tile_get_region(id: number): Rect2;
    tile_set_shape(id: number, shape_id: number, shape: Shape2D): void;
    tile_get_shape(id: number, shape_id: number): Shape2D;
    tile_set_shape_offset(id: number, shape_id: number, shape_offset: Vector2): void;
    tile_get_shape_offset(id: number, shape_id: number): Vector2;
    tile_set_shape_transform(id: number, shape_id: number, shape_transform: Transform2D): void;
    tile_get_shape_transform(id: number, shape_id: number): Transform2D;
    tile_set_shape_one_way(id: number, shape_id: number, one_way: boolean): void;
    tile_get_shape_one_way(id: number, shape_id: number): boolean;
    tile_set_shape_one_way_margin(id: number, shape_id: number, one_way: number): void;
    tile_get_shape_one_way_margin(id: number, shape_id: number): number;
    tile_add_shape(id: number, shape: Shape2D, shape_transform: Transform2D, one_way?: boolean, autotile_coord?: Vector2): void;
    tile_get_shape_count(id: number): number;
    tile_set_shapes(id: number, shapes: any[]): void;
    tile_get_shapes(id: number): any[];
    tile_set_tile_mode(id: number, tilemode: number): void;
    tile_get_tile_mode(id: number): number;
    tile_set_navigation_polygon(id: number, navigation_polygon: NavigationPolygon): void;
    tile_get_navigation_polygon(id: number): NavigationPolygon;
    tile_set_navigation_polygon_offset(id: number, navigation_polygon_offset: Vector2): void;
    tile_get_navigation_polygon_offset(id: number): Vector2;
    tile_set_light_occluder(id: number, light_occluder: OccluderPolygon2D): void;
    tile_get_light_occluder(id: number): OccluderPolygon2D;
    tile_set_occluder_offset(id: number, occluder_offset: Vector2): void;
    tile_get_occluder_offset(id: number): Vector2;
    tile_set_z_index(id: number, z_index: number): void;
    tile_get_z_index(id: number): number;
    remove_tile(id: number): void;
    clear(): void;
    get_last_unused_tile_id(): number;
    find_tile_by_name(name: string): number;
    get_tiles_ids(): any[];
    static readonly BITMASK_2X2: number;
    static readonly BITMASK_3X3_MINIMAL: number;
    static readonly BITMASK_3X3: number;
    static readonly FALLBACK_AUTO: number;
    static readonly FALLBACK_ICON: number;
    static readonly BIND_TOPLEFT: number;
    static readonly BIND_TOP: number;
    static readonly BIND_TOPRIGHT: number;
    static readonly BIND_LEFT: number;
    static readonly BIND_CENTER: number;
    static readonly BIND_RIGHT: number;
    static readonly BIND_BOTTOMLEFT: number;
    static readonly BIND_BOTTOM: number;
    static readonly BIND_BOTTOMRIGHT: number;
    static readonly SINGLE_TILE: number;
    static readonly AUTO_TILE: number;
    static readonly ATLAS_TILE: number;
    static readonly TileMode: { readonly SINGLE_TILE: number; readonly AUTO_TILE: number; readonly ATLAS_TILE: number };
    static readonly AutotileBindings: { readonly BIND_TOPLEFT: number; readonly BIND_TOP: number; readonly BIND_TOPRIGHT: number; readonly BIND_LEFT: number; readonly BIND_CENTER: number; readonly BIND_RIGHT: number; readonly BIND_BOTTOMLEFT: number; readonly BIND_BOTTOM: number; readonly BIND_BOTTOMRIGHT: number };
    static readonly FallbackMode: { readonly FALLBACK_AUTO: number; readonly FALLBACK_ICON: number };
    static readonly BitmaskMode: { readonly BITMASK_2X2: number; readonly BITMASK_3X3_MINIMAL: number; readonly BITMASK_3X3: number };
}

declare class TileMap extends Node2D {
    static new(): TileMap;
    set_tileset(tileset: TileSet): void;
    get_tileset(): TileSet;
    set_mode(mode: number): void;
    get_mode(): number;
    set_half_offset(half_offset: number): void;
    get_half_offset(): number;
    set_custom_transform(custom_transform: Transform2D): void;
    get_custom_transform(): Transform2D;
    set_cell_size(size: Vector2): void;
    get_cell_size(): Vector2;
    _set_old_cell_size(size: number): void;
    _get_old_cell_size(): number;
    set_quadrant_size(size: number): void;
    get_quadrant_size(): number;
    set_tile_origin(origin: number): void;
    get_tile_origin(): number;
    set_clip_uv(enable: boolean): void;
    get_clip_uv(): boolean;
    set_y_sort_mode(enable: boolean): void;
    is_y_sort_mode_enabled(): boolean;
    set_compatibility_mode(enable: boolean): void;
    is_compatibility_mode_enabled(): boolean;
    set_show_collision(enable: boolean): void;
    is_show_collision_enabled(): boolean;
    set_centered_textures(enable: boolean): void;
    is_centered_textures_enabled(): boolean;
    set_collision_use_kinematic(use_kinematic: boolean): void;
    get_collision_use_kinematic(): boolean;
    set_collision_use_parent(use_parent: boolean): void;
    get_collision_use_parent(): boolean;
    set_collision_layer(layer: number): void;
    get_collision_layer(): number;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_collision_layer_bit(bit: number, value: boolean): void;
    get_collision_layer_bit(bit: number): boolean;
    set_collision_mask_bit(bit: number, value: boolean): void;
    get_collision_mask_bit(bit: number): boolean;
    set_collision_friction(value: number): void;
    get_collision_friction(): number;
    set_collision_bounce(value: number): void;
    get_collision_bounce(): number;
    set_bake_navigation(bake_navigation: boolean): void;
    is_baking_navigation(): boolean;
    set_navigation_layers(navigation_layers: number): void;
    get_navigation_layers(): number;
    set_occluder_light_mask(mask: number): void;
    get_occluder_light_mask(): number;
    set_cell(x: number, y: number, tile: number, flip_x?: boolean, flip_y?: boolean, transpose?: boolean, autotile_coord?: Vector2): void;
    set_cellv(position: Vector2, tile: number, flip_x?: boolean, flip_y?: boolean, transpose?: boolean, autotile_coord?: Vector2): void;
    _set_celld(position: Vector2, data: Record<string, any>): void;
    get_cell(x: number, y: number): number;
    get_cellv(position: Vector2): number;
    is_cell_x_flipped(x: number, y: number): boolean;
    is_cell_y_flipped(x: number, y: number): boolean;
    is_cell_transposed(x: number, y: number): boolean;
    get_cell_autotile_coord(x: number, y: number): Vector2;
    fix_invalid_tiles(): void;
    clear(): void;
    get_used_cells(): any[];
    get_used_cells_by_id(id: number): any[];
    get_used_rect(): Rect2;
    map_to_world(map_position: Vector2, ignore_half_ofs?: boolean): Vector2;
    world_to_map(world_position: Vector2): Vector2;
    _clear_quadrants(): void;
    _recreate_quadrants(): void;
    update_dirty_quadrants(): void;
    update_bitmask_area(position: Vector2): void;
    update_bitmask_region(start?: Vector2, end?: Vector2): void;
    _set_tile_data(arg0: Int32Array): void;
    _get_tile_data(): Int32Array;
    mode: number;
    tile_set: TileSet;
    cell_size: Vector2;
    cell_quadrant_size: number;
    cell_custom_transform: Transform2D;
    cell_half_offset: number;
    cell_tile_origin: number;
    cell_y_sort: boolean;
    show_collision: boolean;
    compatibility_mode: boolean;
    centered_textures: boolean;
    cell_clip_uv: boolean;
    collision_use_parent: boolean;
    collision_use_kinematic: boolean;
    collision_friction: number;
    collision_bounce: number;
    collision_layer: number;
    collision_mask: number;
    bake_navigation: boolean;
    navigation_layers: number;
    occluder_light_mask: number;
    static readonly INVALID_CELL: number;
    static readonly MODE_SQUARE: number;
    static readonly MODE_ISOMETRIC: number;
    static readonly MODE_CUSTOM: number;
    static readonly HALF_OFFSET_X: number;
    static readonly HALF_OFFSET_Y: number;
    static readonly HALF_OFFSET_DISABLED: number;
    static readonly HALF_OFFSET_NEGATIVE_X: number;
    static readonly HALF_OFFSET_NEGATIVE_Y: number;
    static readonly TILE_ORIGIN_TOP_LEFT: number;
    static readonly TILE_ORIGIN_CENTER: number;
    static readonly TILE_ORIGIN_BOTTOM_LEFT: number;
    static readonly Mode: { readonly MODE_SQUARE: number; readonly MODE_ISOMETRIC: number; readonly MODE_CUSTOM: number };
    static readonly TileOrigin: { readonly TILE_ORIGIN_TOP_LEFT: number; readonly TILE_ORIGIN_CENTER: number; readonly TILE_ORIGIN_BOTTOM_LEFT: number };
    static readonly HalfOffset: { readonly HALF_OFFSET_X: number; readonly HALF_OFFSET_Y: number; readonly HALF_OFFSET_DISABLED: number; readonly HALF_OFFSET_NEGATIVE_X: number; readonly HALF_OFFSET_NEGATIVE_Y: number };
}

declare class ParallaxBackground extends CanvasLayer {
    static new(): ParallaxBackground;
    _camera_moved(arg0: Transform2D, arg1: Vector2): void;
    set_scroll_offset(ofs: Vector2): void;
    get_scroll_offset(): Vector2;
    set_scroll_base_offset(ofs: Vector2): void;
    get_scroll_base_offset(): Vector2;
    set_scroll_base_scale(scale: Vector2): void;
    get_scroll_base_scale(): Vector2;
    set_limit_begin(ofs: Vector2): void;
    get_limit_begin(): Vector2;
    set_limit_end(ofs: Vector2): void;
    get_limit_end(): Vector2;
    set_ignore_camera_zoom(ignore: boolean): void;
    is_ignore_camera_zoom(): boolean;
    scroll_offset: Vector2;
    scroll_base_offset: Vector2;
    scroll_base_scale: Vector2;
    scroll_limit_begin: Vector2;
    scroll_limit_end: Vector2;
    scroll_ignore_camera_zoom: boolean;
}

declare class ParallaxLayer extends Node2D {
    static new(): ParallaxLayer;
    set_motion_scale(scale: Vector2): void;
    get_motion_scale(): Vector2;
    set_motion_offset(offset: Vector2): void;
    get_motion_offset(): Vector2;
    set_mirroring(mirror: Vector2): void;
    get_mirroring(): Vector2;
    motion_scale: Vector2;
    motion_offset: Vector2;
    motion_mirroring: Vector2;
}

declare class TouchScreenButton extends Node2D {
    static new(): TouchScreenButton;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_texture_pressed(texture_pressed: Texture): void;
    get_texture_pressed(): Texture;
    set_bitmask(bitmask: BitMap): void;
    get_bitmask(): BitMap;
    set_shape(shape: Shape2D): void;
    get_shape(): Shape2D;
    set_shape_centered(bool: boolean): void;
    is_shape_centered(): boolean;
    set_shape_visible(bool: boolean): void;
    is_shape_visible(): boolean;
    set_action(action: string): void;
    get_action(): string;
    set_visibility_mode(mode: number): void;
    get_visibility_mode(): number;
    set_passby_press(enabled: boolean): void;
    is_passby_press_enabled(): boolean;
    is_pressed(): boolean;
    _input(arg0: InputEvent): void;
    normal: Texture;
    pressed: Texture;
    bitmask: BitMap;
    shape: Shape2D;
    shape_centered: boolean;
    shape_visible: boolean;
    passby_press: boolean;
    action: string;
    visibility_mode: number;
    static readonly VISIBILITY_ALWAYS: number;
    static readonly VISIBILITY_TOUCHSCREEN_ONLY: number;
    static readonly VisibilityMode: { readonly VISIBILITY_ALWAYS: number; readonly VISIBILITY_TOUCHSCREEN_ONLY: number };
}

declare class RemoteTransform2D extends Node2D {
    static new(): RemoteTransform2D;
    set_remote_node(path: NodePath | string): void;
    get_remote_node(): NodePath;
    force_update_cache(): void;
    set_use_global_coordinates(use_global_coordinates: boolean): void;
    get_use_global_coordinates(): boolean;
    set_update_position(update_remote_position: boolean): void;
    get_update_position(): boolean;
    set_update_rotation(update_remote_rotation: boolean): void;
    get_update_rotation(): boolean;
    set_update_scale(update_remote_scale: boolean): void;
    get_update_scale(): boolean;
    remote_path: NodePath | string;
    use_global_coordinates: boolean;
    update_position: boolean;
    update_rotation: boolean;
    update_scale: boolean;
}

declare class ParticlesMaterial extends Material {
    static new(): ParticlesMaterial;
    set_direction(degrees: Vector3): void;
    get_direction(): Vector3;
    set_spread(degrees: number): void;
    get_spread(): number;
    set_flatness(amount: number): void;
    get_flatness(): number;
    set_param(param: number, value: number): void;
    get_param(param: number): number;
    set_param_randomness(param: number, randomness: number): void;
    get_param_randomness(param: number): number;
    set_param_texture(param: number, texture: Texture): void;
    get_param_texture(param: number): Texture;
    set_color(color: Color): void;
    get_color(): Color;
    set_color_ramp(ramp: Texture): void;
    get_color_ramp(): Texture;
    set_color_initial_ramp(ramp: Texture): void;
    get_color_initial_ramp(): Texture;
    set_flag(flag: number, enable: boolean): void;
    get_flag(flag: number): boolean;
    set_emission_shape(shape: number): void;
    get_emission_shape(): number;
    set_emission_sphere_radius(radius: number): void;
    get_emission_sphere_radius(): number;
    set_emission_box_extents(extents: Vector3): void;
    get_emission_box_extents(): Vector3;
    set_emission_point_texture(texture: Texture): void;
    get_emission_point_texture(): Texture;
    set_emission_normal_texture(texture: Texture): void;
    get_emission_normal_texture(): Texture;
    set_emission_color_texture(texture: Texture): void;
    get_emission_color_texture(): Texture;
    set_emission_point_count(point_count: number): void;
    get_emission_point_count(): number;
    set_emission_ring_radius(radius: number): void;
    get_emission_ring_radius(): number;
    set_emission_ring_inner_radius(offset: number): void;
    get_emission_ring_inner_radius(): number;
    set_emission_ring_height(height: number): void;
    get_emission_ring_height(): number;
    set_emission_ring_axis(axis: Vector3): void;
    get_emission_ring_axis(): Vector3;
    set_trail_divisor(divisor: number): void;
    get_trail_divisor(): number;
    set_trail_size_modifier(texture: CurveTexture): void;
    get_trail_size_modifier(): CurveTexture;
    set_trail_color_modifier(texture: GradientTexture): void;
    get_trail_color_modifier(): GradientTexture;
    get_gravity(): Vector3;
    set_gravity(accel_vec: Vector3): void;
    set_lifetime_randomness(randomness: number): void;
    get_lifetime_randomness(): number;
    lifetime_randomness: number;
    trail_divisor: number;
    trail_size_modifier: CurveTexture;
    trail_color_modifier: GradientTexture;
    emission_shape: number;
    emission_sphere_radius: number;
    emission_box_extents: Vector3;
    emission_point_texture: Texture;
    emission_normal_texture: Texture;
    emission_color_texture: Texture;
    emission_point_count: number;
    emission_ring_radius: number;
    emission_ring_inner_radius: number;
    emission_ring_height: number;
    emission_ring_axis: Vector3;
    flag_align_y: boolean;
    flag_rotate_y: boolean;
    flag_disable_z: boolean;
    direction: Vector3;
    spread: number;
    flatness: number;
    gravity: Vector3;
    initial_velocity: number;
    initial_velocity_random: number;
    angular_velocity: number;
    angular_velocity_random: number;
    angular_velocity_curve: CurveTexture;
    orbit_velocity: number;
    orbit_velocity_random: number;
    orbit_velocity_curve: CurveTexture;
    linear_accel: number;
    linear_accel_random: number;
    linear_accel_curve: CurveTexture;
    radial_accel: number;
    radial_accel_random: number;
    radial_accel_curve: CurveTexture;
    tangential_accel: number;
    tangential_accel_random: number;
    tangential_accel_curve: CurveTexture;
    damping: number;
    damping_random: number;
    damping_curve: CurveTexture;
    angle: number;
    angle_random: number;
    angle_curve: CurveTexture;
    scale: number;
    scale_random: number;
    scale_curve: CurveTexture;
    color: Color;
    color_ramp: GradientTexture;
    color_initial_ramp: GradientTexture;
    hue_variation: number;
    hue_variation_random: number;
    hue_variation_curve: CurveTexture;
    anim_speed: number;
    anim_speed_random: number;
    anim_speed_curve: CurveTexture;
    anim_offset: number;
    anim_offset_random: number;
    anim_offset_curve: CurveTexture;
    static readonly PARAM_INITIAL_LINEAR_VELOCITY: number;
    static readonly PARAM_ANGULAR_VELOCITY: number;
    static readonly PARAM_ORBIT_VELOCITY: number;
    static readonly PARAM_LINEAR_ACCEL: number;
    static readonly PARAM_RADIAL_ACCEL: number;
    static readonly PARAM_TANGENTIAL_ACCEL: number;
    static readonly PARAM_DAMPING: number;
    static readonly PARAM_ANGLE: number;
    static readonly PARAM_SCALE: number;
    static readonly PARAM_HUE_VARIATION: number;
    static readonly PARAM_ANIM_SPEED: number;
    static readonly PARAM_ANIM_OFFSET: number;
    static readonly PARAM_MAX: number;
    static readonly FLAG_ALIGN_Y_TO_VELOCITY: number;
    static readonly FLAG_ROTATE_Y: number;
    static readonly FLAG_DISABLE_Z: number;
    static readonly FLAG_MAX: number;
    static readonly EMISSION_SHAPE_POINT: number;
    static readonly EMISSION_SHAPE_SPHERE: number;
    static readonly EMISSION_SHAPE_BOX: number;
    static readonly EMISSION_SHAPE_POINTS: number;
    static readonly EMISSION_SHAPE_DIRECTED_POINTS: number;
    static readonly EMISSION_SHAPE_RING: number;
    static readonly EMISSION_SHAPE_MAX: number;
    static readonly Flags: { readonly FLAG_ALIGN_Y_TO_VELOCITY: number; readonly FLAG_ROTATE_Y: number; readonly FLAG_DISABLE_Z: number; readonly FLAG_MAX: number };
    static readonly EmissionShape: { readonly EMISSION_SHAPE_POINT: number; readonly EMISSION_SHAPE_SPHERE: number; readonly EMISSION_SHAPE_BOX: number; readonly EMISSION_SHAPE_POINTS: number; readonly EMISSION_SHAPE_DIRECTED_POINTS: number; readonly EMISSION_SHAPE_RING: number; readonly EMISSION_SHAPE_MAX: number };
    static readonly Parameter: { readonly PARAM_INITIAL_LINEAR_VELOCITY: number; readonly PARAM_ANGULAR_VELOCITY: number; readonly PARAM_ORBIT_VELOCITY: number; readonly PARAM_LINEAR_ACCEL: number; readonly PARAM_RADIAL_ACCEL: number; readonly PARAM_TANGENTIAL_ACCEL: number; readonly PARAM_DAMPING: number; readonly PARAM_ANGLE: number; readonly PARAM_SCALE: number; readonly PARAM_HUE_VARIATION: number; readonly PARAM_ANIM_SPEED: number; readonly PARAM_ANIM_OFFSET: number; readonly PARAM_MAX: number };
}

declare class CurveTexture extends Texture {
    static new(): CurveTexture;
    set_width(width: number): void;
    set_curve(curve: Curve): void;
    get_curve(): Curve;
    _update(): void;
    width: number;
    curve: Curve;
}

declare class GradientTexture extends Texture {
    static new(): GradientTexture;
    set_gradient(gradient: Gradient): void;
    get_gradient(): Gradient;
    set_width(width: number): void;
    set_use_hdr(enabled: boolean): void;
    is_using_hdr(): boolean;
    _update(): void;
    gradient: Gradient;
    width: number;
    use_hdr: boolean;
}

declare class ArrayMesh extends Mesh {
    static new(): ArrayMesh;
    add_blend_shape(name: string): void;
    get_blend_shape_count(): number;
    get_blend_shape_name(index: number): string;
    set_blend_shape_name(index: number, name: string): void;
    clear_blend_shapes(): void;
    set_blend_shape_mode(mode: number): void;
    get_blend_shape_mode(): number;
    add_surface_from_arrays(primitive: number, arrays: any[], blend_shapes?: any[], compress_flags?: number): void;
    clear_surfaces(): void;
    surface_remove(surf_idx: number): void;
    surface_update_region(surf_idx: number, offset: number, data: Uint8Array): void;
    surface_get_array_len(surf_idx: number): number;
    surface_get_array_index_len(surf_idx: number): number;
    surface_get_format(surf_idx: number): number;
    surface_get_primitive_type(surf_idx: number): number;
    surface_find_by_name(name: string): number;
    surface_set_name(surf_idx: number, name: string): void;
    surface_get_name(surf_idx: number): string;
    regen_normalmaps(): void;
    lightmap_unwrap(transform: Transform, texel_size: number): number;
    set_custom_aabb(aabb: AABB): void;
    get_custom_aabb(): AABB;
    blend_shape_mode: number;
    custom_aabb: AABB;
    static readonly NO_INDEX_ARRAY: number;
    static readonly ARRAY_WEIGHTS_SIZE: number;
    static readonly ARRAY_VERTEX: number;
    static readonly ARRAY_NORMAL: number;
    static readonly ARRAY_TANGENT: number;
    static readonly ARRAY_COLOR: number;
    static readonly ARRAY_TEX_UV: number;
    static readonly ARRAY_TEX_UV2: number;
    static readonly ARRAY_BONES: number;
    static readonly ARRAY_WEIGHTS: number;
    static readonly ARRAY_INDEX: number;
    static readonly ARRAY_MAX: number;
    static readonly ARRAY_FORMAT_VERTEX: number;
    static readonly ARRAY_FORMAT_NORMAL: number;
    static readonly ARRAY_FORMAT_TANGENT: number;
    static readonly ARRAY_FORMAT_COLOR: number;
    static readonly ARRAY_FORMAT_TEX_UV: number;
    static readonly ARRAY_FORMAT_TEX_UV2: number;
    static readonly ARRAY_FORMAT_BONES: number;
    static readonly ARRAY_FORMAT_WEIGHTS: number;
    static readonly ARRAY_FORMAT_INDEX: number;
    static readonly ArrayFormat: { readonly ARRAY_FORMAT_VERTEX: number; readonly ARRAY_FORMAT_NORMAL: number; readonly ARRAY_FORMAT_TANGENT: number; readonly ARRAY_FORMAT_COLOR: number; readonly ARRAY_FORMAT_TEX_UV: number; readonly ARRAY_FORMAT_TEX_UV2: number; readonly ARRAY_FORMAT_BONES: number; readonly ARRAY_FORMAT_WEIGHTS: number; readonly ARRAY_FORMAT_INDEX: number };
    static readonly ArrayType: { readonly ARRAY_VERTEX: number; readonly ARRAY_NORMAL: number; readonly ARRAY_TANGENT: number; readonly ARRAY_COLOR: number; readonly ARRAY_TEX_UV: number; readonly ARRAY_TEX_UV2: number; readonly ARRAY_BONES: number; readonly ARRAY_WEIGHTS: number; readonly ARRAY_INDEX: number; readonly ARRAY_MAX: number };
}

declare class SurfaceTool extends Reference {
    static new(): SurfaceTool;
    begin(primitive: number): void;
    add_vertex(vertex: Vector3): void;
    add_color(color: Color): void;
    add_normal(normal: Vector3): void;
    add_tangent(tangent: Plane): void;
    add_uv(uv: Vector2): void;
    add_uv2(uv2: Vector2): void;
    add_bones(bones: Int32Array): void;
    add_weights(weights: Float32Array): void;
    add_smooth_group(smooth: boolean): void;
    add_triangle_fan(vertices: Vector3[], uvs?: Vector2[], colors?: Color[], uv2s?: Vector2[], normals?: Vector3[], tangents?: any[]): void;
    add_index(index: number): void;
    index(): void;
    deindex(): void;
    generate_normals(flip?: boolean): void;
    generate_tangents(): void;
    set_material(material: Material): void;
    clear(): void;
    create_from(existing: Mesh, surface: number): void;
    create_from_blend_shape(existing: Mesh, surface: number, blend_shape: string): void;
    append_from(existing: Mesh, surface: number, transform: Transform): void;
    commit(existing?: ArrayMesh, flags?: number): ArrayMesh;
    commit_to_arrays(): any[];
}

declare class MeshDataTool extends Reference {
    static new(): MeshDataTool;
    clear(): void;
    create_from_surface(mesh: ArrayMesh, surface: number): number;
    commit_to_surface(mesh: ArrayMesh): number;
    get_format(): number;
    get_vertex_count(): number;
    get_edge_count(): number;
    get_face_count(): number;
    set_vertex(idx: number, vertex: Vector3): void;
    get_vertex(idx: number): Vector3;
    set_vertex_normal(idx: number, normal: Vector3): void;
    get_vertex_normal(idx: number): Vector3;
    set_vertex_tangent(idx: number, tangent: Plane): void;
    get_vertex_tangent(idx: number): Plane;
    set_vertex_uv(idx: number, uv: Vector2): void;
    get_vertex_uv(idx: number): Vector2;
    set_vertex_uv2(idx: number, uv2: Vector2): void;
    get_vertex_uv2(idx: number): Vector2;
    set_vertex_color(idx: number, color: Color): void;
    get_vertex_color(idx: number): Color;
    set_vertex_bones(idx: number, bones: Int32Array): void;
    get_vertex_bones(idx: number): Int32Array;
    set_vertex_weights(idx: number, weights: Float32Array): void;
    get_vertex_weights(idx: number): Float32Array;
    set_vertex_meta(idx: number, meta: any): void;
    get_vertex_meta(idx: number): any;
    get_vertex_edges(idx: number): Int32Array;
    get_vertex_faces(idx: number): Int32Array;
    get_edge_vertex(idx: number, vertex: number): number;
    get_edge_faces(idx: number): Int32Array;
    set_edge_meta(idx: number, meta: any): void;
    get_edge_meta(idx: number): any;
    get_face_vertex(idx: number, vertex: number): number;
    get_face_edge(idx: number, edge: number): number;
    set_face_meta(idx: number, meta: any): void;
    get_face_meta(idx: number): any;
    get_face_normal(idx: number): Vector3;
    set_material(material: Material): void;
    get_material(): Material;
}

declare class PrimitiveMesh extends Mesh {
    static new(): PrimitiveMesh;
    _update(): void;
    set_material(material: Material): void;
    get_material(): Material;
    get_mesh_arrays(): any[];
    set_custom_aabb(aabb: AABB): void;
    get_custom_aabb(): AABB;
    set_flip_faces(flip_faces: boolean): void;
    get_flip_faces(): boolean;
    _request_update(): void;
    material: GodotObject;
    custom_aabb: AABB;
    flip_faces: boolean;
}

declare class CapsuleMesh extends PrimitiveMesh {
    static new(): CapsuleMesh;
    set_radius(radius: number): void;
    get_radius(): number;
    set_mid_height(mid_height: number): void;
    get_mid_height(): number;
    set_radial_segments(segments: number): void;
    get_radial_segments(): number;
    set_rings(rings: number): void;
    get_rings(): number;
    radius: number;
    mid_height: number;
    radial_segments: number;
    rings: number;
}

declare class CubeMesh extends PrimitiveMesh {
    static new(): CubeMesh;
    set_size(size: Vector3): void;
    get_size(): Vector3;
    set_subdivide_width(subdivide: number): void;
    get_subdivide_width(): number;
    set_subdivide_height(divisions: number): void;
    get_subdivide_height(): number;
    set_subdivide_depth(divisions: number): void;
    get_subdivide_depth(): number;
    size: Vector3;
    subdivide_width: number;
    subdivide_height: number;
    subdivide_depth: number;
}

declare class CylinderMesh extends PrimitiveMesh {
    static new(): CylinderMesh;
    set_top_radius(radius: number): void;
    get_top_radius(): number;
    set_bottom_radius(radius: number): void;
    get_bottom_radius(): number;
    set_height(height: number): void;
    get_height(): number;
    set_radial_segments(segments: number): void;
    get_radial_segments(): number;
    set_rings(rings: number): void;
    get_rings(): number;
    top_radius: number;
    bottom_radius: number;
    height: number;
    radial_segments: number;
    rings: number;
}

declare class PlaneMesh extends PrimitiveMesh {
    static new(): PlaneMesh;
    set_size(size: Vector2): void;
    get_size(): Vector2;
    set_subdivide_width(subdivide: number): void;
    get_subdivide_width(): number;
    set_subdivide_depth(subdivide: number): void;
    get_subdivide_depth(): number;
    set_center_offset(offset: Vector3): void;
    get_center_offset(): Vector3;
    size: Vector2;
    subdivide_width: number;
    subdivide_depth: number;
    center_offset: Vector3;
}

declare class PrismMesh extends PrimitiveMesh {
    static new(): PrismMesh;
    set_left_to_right(left_to_right: number): void;
    get_left_to_right(): number;
    set_size(size: Vector3): void;
    get_size(): Vector3;
    set_subdivide_width(segments: number): void;
    get_subdivide_width(): number;
    set_subdivide_height(segments: number): void;
    get_subdivide_height(): number;
    set_subdivide_depth(segments: number): void;
    get_subdivide_depth(): number;
    left_to_right: number;
    size: Vector3;
    subdivide_width: number;
    subdivide_height: number;
    subdivide_depth: number;
}

declare class QuadMesh extends PrimitiveMesh {
    static new(): QuadMesh;
    set_size(size: Vector2): void;
    get_size(): Vector2;
    set_center_offset(center_offset: Vector3): void;
    get_center_offset(): Vector3;
    size: Vector2;
    center_offset: Vector3;
}

declare class SphereMesh extends PrimitiveMesh {
    static new(): SphereMesh;
    set_radius(radius: number): void;
    get_radius(): number;
    set_height(height: number): void;
    get_height(): number;
    set_radial_segments(radial_segments: number): void;
    get_radial_segments(): number;
    set_rings(rings: number): void;
    get_rings(): number;
    set_is_hemisphere(is_hemisphere: boolean): void;
    get_is_hemisphere(): boolean;
    radius: number;
    height: number;
    radial_segments: number;
    rings: number;
    is_hemisphere: boolean;
}

declare class TextMesh extends PrimitiveMesh {
    static new(): TextMesh;
    set_horizontal_alignment(alignment: number): void;
    get_horizontal_alignment(): number;
    set_text(text: string): void;
    get_text(): string;
    set_font(font: Font): void;
    get_font(): Font;
    set_depth(depth: number): void;
    get_depth(): number;
    set_pixel_size(pixel_size: number): void;
    get_pixel_size(): number;
    set_curve_step(curve_step: number): void;
    get_curve_step(): number;
    set_uppercase(enable: boolean): void;
    is_uppercase(): boolean;
    _font_changed(): void;
    text: string;
    font: Font;
    horizontal_alignment: number;
    uppercase: boolean;
    pixel_size: number;
    curve_step: number;
    depth: number;
    static readonly ALIGN_LEFT: number;
    static readonly ALIGN_CENTER: number;
    static readonly ALIGN_RIGHT: number;
    static readonly Align: { readonly ALIGN_LEFT: number; readonly ALIGN_CENTER: number; readonly ALIGN_RIGHT: number };
}

declare class TorusMesh extends PrimitiveMesh {
    static new(): TorusMesh;
    set_inner_radius(radius: number): void;
    get_inner_radius(): number;
    set_outer_radius(radius: number): void;
    get_outer_radius(): number;
    set_rings(rings: number): void;
    get_rings(): number;
    set_ring_segments(rings: number): void;
    get_ring_segments(): number;
    inner_radius: number;
    outer_radius: number;
    rings: number;
    ring_segments: number;
}

declare class PointMesh extends PrimitiveMesh {
    static new(): PointMesh;
}

declare class Material3D extends Material {
    static new(): Material3D;
    set_albedo(albedo: Color): void;
    get_albedo(): Color;
    set_specular(specular: number): void;
    get_specular(): number;
    set_metallic(metallic: number): void;
    get_metallic(): number;
    set_roughness(roughness: number): void;
    get_roughness(): number;
    set_emission(emission: Color): void;
    get_emission(): Color;
    set_emission_energy(emission_energy: number): void;
    get_emission_energy(): number;
    set_normal_scale(normal_scale: number): void;
    get_normal_scale(): number;
    set_rim(rim: number): void;
    get_rim(): number;
    set_rim_tint(rim_tint: number): void;
    get_rim_tint(): number;
    set_clearcoat(clearcoat: number): void;
    get_clearcoat(): number;
    set_clearcoat_gloss(clearcoat_gloss: number): void;
    get_clearcoat_gloss(): number;
    set_anisotropy(anisotropy: number): void;
    get_anisotropy(): number;
    set_depth_scale(depth_scale: number): void;
    get_depth_scale(): number;
    set_subsurface_scattering_strength(strength: number): void;
    get_subsurface_scattering_strength(): number;
    set_transmission(transmission: Color): void;
    get_transmission(): Color;
    set_refraction(refraction: number): void;
    get_refraction(): number;
    set_line_width(line_width: number): void;
    get_line_width(): number;
    set_point_size(point_size: number): void;
    get_point_size(): number;
    set_detail_uv(detail_uv: number): void;
    get_detail_uv(): number;
    set_blend_mode(blend_mode: number): void;
    get_blend_mode(): number;
    set_depth_draw_mode(depth_draw_mode: number): void;
    get_depth_draw_mode(): number;
    set_cull_mode(cull_mode: number): void;
    get_cull_mode(): number;
    set_diffuse_mode(diffuse_mode: number): void;
    get_diffuse_mode(): number;
    set_specular_mode(specular_mode: number): void;
    get_specular_mode(): number;
    set_flag(flag: number, enable: boolean): void;
    get_flag(flag: number): boolean;
    set_feature(feature: number, enable: boolean): void;
    get_feature(feature: number): boolean;
    set_texture(param: number, texture: Texture): void;
    get_texture(param: number): Texture;
    set_detail_blend_mode(detail_blend_mode: number): void;
    get_detail_blend_mode(): number;
    set_uv1_scale(scale: Vector3): void;
    get_uv1_scale(): Vector3;
    set_uv1_offset(offset: Vector3): void;
    get_uv1_offset(): Vector3;
    set_uv1_triplanar_blend_sharpness(sharpness: number): void;
    get_uv1_triplanar_blend_sharpness(): number;
    set_uv2_scale(scale: Vector3): void;
    get_uv2_scale(): Vector3;
    set_uv2_offset(offset: Vector3): void;
    get_uv2_offset(): Vector3;
    set_uv2_triplanar_blend_sharpness(sharpness: number): void;
    get_uv2_triplanar_blend_sharpness(): number;
    set_billboard_mode(mode: number): void;
    get_billboard_mode(): number;
    set_particles_anim_h_frames(frames: number): void;
    get_particles_anim_h_frames(): number;
    set_particles_anim_v_frames(frames: number): void;
    get_particles_anim_v_frames(): number;
    set_particles_anim_loop(loop: boolean): void;
    get_particles_anim_loop(): boolean;
    set_depth_deep_parallax(enable: boolean): void;
    is_depth_deep_parallax_enabled(): boolean;
    set_depth_deep_parallax_min_layers(layer: number): void;
    get_depth_deep_parallax_min_layers(): number;
    set_depth_deep_parallax_max_layers(layer: number): void;
    get_depth_deep_parallax_max_layers(): number;
    set_depth_deep_parallax_flip_tangent(flip: boolean): void;
    get_depth_deep_parallax_flip_tangent(): boolean;
    set_depth_deep_parallax_flip_binormal(flip: boolean): void;
    get_depth_deep_parallax_flip_binormal(): boolean;
    set_grow(amount: number): void;
    get_grow(): number;
    set_emission_operator(operator: number): void;
    get_emission_operator(): number;
    set_ao_light_affect(amount: number): void;
    get_ao_light_affect(): number;
    set_alpha_scissor_threshold(threshold: number): void;
    get_alpha_scissor_threshold(): number;
    set_grow_enabled(enable: boolean): void;
    is_grow_enabled(): boolean;
    set_metallic_texture_channel(channel: number): void;
    get_metallic_texture_channel(): number;
    set_roughness_texture_channel(channel: number): void;
    get_roughness_texture_channel(): number;
    set_ao_texture_channel(channel: number): void;
    get_ao_texture_channel(): number;
    set_refraction_texture_channel(channel: number): void;
    get_refraction_texture_channel(): number;
    set_proximity_fade(enabled: boolean): void;
    is_proximity_fade_enabled(): boolean;
    set_proximity_fade_distance(distance: number): void;
    get_proximity_fade_distance(): number;
    set_distance_fade(mode: number): void;
    get_distance_fade(): number;
    set_distance_fade_max_distance(distance: number): void;
    get_distance_fade_max_distance(): number;
    set_distance_fade_min_distance(distance: number): void;
    get_distance_fade_min_distance(): number;
    set_async_mode(mode: number): void;
    get_async_mode(): number;
    flags_transparent: boolean;
    flags_use_shadow_to_opacity: boolean;
    flags_unshaded: boolean;
    flags_vertex_lighting: boolean;
    flags_no_depth_test: boolean;
    flags_use_point_size: boolean;
    flags_world_triplanar: boolean;
    flags_fixed_size: boolean;
    flags_albedo_tex_force_srgb: boolean;
    flags_do_not_receive_shadows: boolean;
    flags_do_not_receive_blob_shadows: boolean;
    flags_disable_ambient_light: boolean;
    flags_ensure_correct_normals: boolean;
    flags_albedo_tex_msdf: boolean;
    vertex_color_use_as_albedo: boolean;
    vertex_color_is_srgb: boolean;
    params_diffuse_mode: number;
    params_specular_mode: number;
    params_blend_mode: number;
    params_cull_mode: number;
    params_depth_draw_mode: number;
    params_line_width: number;
    params_point_size: number;
    params_billboard_mode: number;
    params_billboard_keep_scale: boolean;
    params_grow: boolean;
    params_grow_amount: number;
    params_use_alpha_scissor: boolean;
    params_alpha_scissor_threshold: number;
    particles_anim_h_frames: number;
    particles_anim_v_frames: number;
    particles_anim_loop: boolean;
    albedo_color: Color;
    albedo_texture: Texture;
    orm_texture: Texture;
    metallic: number;
    metallic_specular: number;
    metallic_texture: Texture;
    metallic_texture_channel: number;
    roughness: number;
    roughness_texture: Texture;
    roughness_texture_channel: number;
    emission_enabled: boolean;
    emission: Color;
    emission_energy: number;
    emission_operator: number;
    emission_on_uv2: boolean;
    emission_texture: Texture;
    normal_enabled: boolean;
    normal_scale: number;
    normal_texture: Texture;
    rim_enabled: boolean;
    rim: number;
    rim_tint: number;
    rim_texture: Texture;
    clearcoat_enabled: boolean;
    clearcoat: number;
    clearcoat_gloss: number;
    clearcoat_texture: Texture;
    anisotropy_enabled: boolean;
    anisotropy: number;
    anisotropy_flowmap: Texture;
    ao_enabled: boolean;
    ao_light_affect: number;
    ao_texture: Texture;
    ao_on_uv2: boolean;
    ao_texture_channel: number;
    depth_enabled: boolean;
    depth_scale: number;
    depth_deep_parallax: boolean;
    depth_min_layers: number;
    depth_max_layers: number;
    depth_flip_tangent: boolean;
    depth_flip_binormal: boolean;
    depth_texture: Texture;
    subsurf_scatter_enabled: boolean;
    subsurf_scatter_strength: number;
    subsurf_scatter_texture: Texture;
    transmission_enabled: boolean;
    transmission: Color;
    transmission_texture: Texture;
    refraction_enabled: boolean;
    refraction_scale: number;
    refraction_texture: Texture;
    refraction_texture_channel: number;
    detail_enabled: boolean;
    detail_mask: Texture;
    detail_blend_mode: number;
    detail_uv_layer: number;
    detail_albedo: Texture;
    detail_normal: Texture;
    uv1_scale: Vector3;
    uv1_offset: Vector3;
    uv1_triplanar: boolean;
    uv1_triplanar_sharpness: number;
    uv2_scale: Vector3;
    uv2_offset: Vector3;
    uv2_triplanar: boolean;
    uv2_triplanar_sharpness: number;
    proximity_fade_enable: boolean;
    proximity_fade_distance: number;
    distance_fade_mode: number;
    distance_fade_min_distance: number;
    distance_fade_max_distance: number;
    async_mode: number;
    static readonly TEXTURE_ALBEDO: number;
    static readonly TEXTURE_METALLIC: number;
    static readonly TEXTURE_ROUGHNESS: number;
    static readonly TEXTURE_EMISSION: number;
    static readonly TEXTURE_NORMAL: number;
    static readonly TEXTURE_RIM: number;
    static readonly TEXTURE_CLEARCOAT: number;
    static readonly TEXTURE_FLOWMAP: number;
    static readonly TEXTURE_AMBIENT_OCCLUSION: number;
    static readonly TEXTURE_DEPTH: number;
    static readonly TEXTURE_SUBSURFACE_SCATTERING: number;
    static readonly TEXTURE_TRANSMISSION: number;
    static readonly TEXTURE_REFRACTION: number;
    static readonly TEXTURE_DETAIL_MASK: number;
    static readonly TEXTURE_DETAIL_ALBEDO: number;
    static readonly TEXTURE_DETAIL_NORMAL: number;
    static readonly TEXTURE_MAX: number;
    static readonly DETAIL_UV_1: number;
    static readonly DETAIL_UV_2: number;
    static readonly FEATURE_TRANSPARENT: number;
    static readonly FEATURE_EMISSION: number;
    static readonly FEATURE_NORMAL_MAPPING: number;
    static readonly FEATURE_RIM: number;
    static readonly FEATURE_CLEARCOAT: number;
    static readonly FEATURE_ANISOTROPY: number;
    static readonly FEATURE_AMBIENT_OCCLUSION: number;
    static readonly FEATURE_DEPTH_MAPPING: number;
    static readonly FEATURE_SUBSURACE_SCATTERING: number;
    static readonly FEATURE_TRANSMISSION: number;
    static readonly FEATURE_REFRACTION: number;
    static readonly FEATURE_DETAIL: number;
    static readonly FEATURE_MAX: number;
    static readonly BLEND_MODE_MIX: number;
    static readonly BLEND_MODE_ADD: number;
    static readonly BLEND_MODE_SUB: number;
    static readonly BLEND_MODE_MUL: number;
    static readonly DEPTH_DRAW_OPAQUE_ONLY: number;
    static readonly DEPTH_DRAW_ALWAYS: number;
    static readonly DEPTH_DRAW_DISABLED: number;
    static readonly DEPTH_DRAW_ALPHA_OPAQUE_PREPASS: number;
    static readonly CULL_BACK: number;
    static readonly CULL_FRONT: number;
    static readonly CULL_DISABLED: number;
    static readonly FLAG_UNSHADED: number;
    static readonly FLAG_USE_VERTEX_LIGHTING: number;
    static readonly FLAG_DISABLE_DEPTH_TEST: number;
    static readonly FLAG_ALBEDO_FROM_VERTEX_COLOR: number;
    static readonly FLAG_SRGB_VERTEX_COLOR: number;
    static readonly FLAG_USE_POINT_SIZE: number;
    static readonly FLAG_FIXED_SIZE: number;
    static readonly FLAG_BILLBOARD_KEEP_SCALE: number;
    static readonly FLAG_UV1_USE_TRIPLANAR: number;
    static readonly FLAG_UV2_USE_TRIPLANAR: number;
    static readonly FLAG_AO_ON_UV2: number;
    static readonly FLAG_EMISSION_ON_UV2: number;
    static readonly FLAG_USE_ALPHA_SCISSOR: number;
    static readonly FLAG_TRIPLANAR_USE_WORLD: number;
    static readonly FLAG_ALBEDO_TEXTURE_FORCE_SRGB: number;
    static readonly FLAG_DONT_RECEIVE_SHADOWS: number;
    static readonly FLAG_DONT_RECEIVE_BLOB_SHADOWS: number;
    static readonly FLAG_DISABLE_AMBIENT_LIGHT: number;
    static readonly FLAG_ENSURE_CORRECT_NORMALS: number;
    static readonly FLAG_USE_SHADOW_TO_OPACITY: number;
    static readonly FLAG_ALBEDO_TEXTURE_SDF: number;
    static readonly FLAG_MAX: number;
    static readonly DIFFUSE_BURLEY: number;
    static readonly DIFFUSE_LAMBERT: number;
    static readonly DIFFUSE_LAMBERT_WRAP: number;
    static readonly DIFFUSE_OREN_NAYAR: number;
    static readonly DIFFUSE_TOON: number;
    static readonly SPECULAR_SCHLICK_GGX: number;
    static readonly SPECULAR_BLINN: number;
    static readonly SPECULAR_PHONG: number;
    static readonly SPECULAR_TOON: number;
    static readonly SPECULAR_DISABLED: number;
    static readonly BILLBOARD_DISABLED: number;
    static readonly BILLBOARD_ENABLED: number;
    static readonly BILLBOARD_FIXED_Y: number;
    static readonly BILLBOARD_PARTICLES: number;
    static readonly TEXTURE_CHANNEL_RED: number;
    static readonly TEXTURE_CHANNEL_GREEN: number;
    static readonly TEXTURE_CHANNEL_BLUE: number;
    static readonly TEXTURE_CHANNEL_ALPHA: number;
    static readonly TEXTURE_CHANNEL_GRAYSCALE: number;
    static readonly EMISSION_OP_ADD: number;
    static readonly EMISSION_OP_MULTIPLY: number;
    static readonly DISTANCE_FADE_DISABLED: number;
    static readonly DISTANCE_FADE_PIXEL_ALPHA: number;
    static readonly DISTANCE_FADE_PIXEL_DITHER: number;
    static readonly DISTANCE_FADE_OBJECT_DITHER: number;
    static readonly ASYNC_MODE_VISIBLE: number;
    static readonly ASYNC_MODE_HIDDEN: number;
    static readonly AsyncMode: { readonly ASYNC_MODE_VISIBLE: number; readonly ASYNC_MODE_HIDDEN: number };
    static readonly EmissionOperator: { readonly EMISSION_OP_ADD: number; readonly EMISSION_OP_MULTIPLY: number };
    static readonly DiffuseMode: { readonly DIFFUSE_BURLEY: number; readonly DIFFUSE_LAMBERT: number; readonly DIFFUSE_LAMBERT_WRAP: number; readonly DIFFUSE_OREN_NAYAR: number; readonly DIFFUSE_TOON: number };
    static readonly SpecularMode: { readonly SPECULAR_SCHLICK_GGX: number; readonly SPECULAR_BLINN: number; readonly SPECULAR_PHONG: number; readonly SPECULAR_TOON: number; readonly SPECULAR_DISABLED: number };
    static readonly Feature: { readonly FEATURE_TRANSPARENT: number; readonly FEATURE_EMISSION: number; readonly FEATURE_NORMAL_MAPPING: number; readonly FEATURE_RIM: number; readonly FEATURE_CLEARCOAT: number; readonly FEATURE_ANISOTROPY: number; readonly FEATURE_AMBIENT_OCCLUSION: number; readonly FEATURE_DEPTH_MAPPING: number; readonly FEATURE_SUBSURACE_SCATTERING: number; readonly FEATURE_TRANSMISSION: number; readonly FEATURE_REFRACTION: number; readonly FEATURE_DETAIL: number; readonly FEATURE_MAX: number };
    static readonly Flags: { readonly FLAG_UNSHADED: number; readonly FLAG_USE_VERTEX_LIGHTING: number; readonly FLAG_DISABLE_DEPTH_TEST: number; readonly FLAG_ALBEDO_FROM_VERTEX_COLOR: number; readonly FLAG_SRGB_VERTEX_COLOR: number; readonly FLAG_USE_POINT_SIZE: number; readonly FLAG_FIXED_SIZE: number; readonly FLAG_BILLBOARD_KEEP_SCALE: number; readonly FLAG_UV1_USE_TRIPLANAR: number; readonly FLAG_UV2_USE_TRIPLANAR: number; readonly FLAG_AO_ON_UV2: number; readonly FLAG_EMISSION_ON_UV2: number; readonly FLAG_USE_ALPHA_SCISSOR: number; readonly FLAG_TRIPLANAR_USE_WORLD: number; readonly FLAG_ALBEDO_TEXTURE_FORCE_SRGB: number; readonly FLAG_DONT_RECEIVE_SHADOWS: number; readonly FLAG_DONT_RECEIVE_BLOB_SHADOWS: number; readonly FLAG_DISABLE_AMBIENT_LIGHT: number; readonly FLAG_ENSURE_CORRECT_NORMALS: number; readonly FLAG_USE_SHADOW_TO_OPACITY: number; readonly FLAG_ALBEDO_TEXTURE_SDF: number; readonly FLAG_MAX: number };
    static readonly CullMode: { readonly CULL_BACK: number; readonly CULL_FRONT: number; readonly CULL_DISABLED: number };
    static readonly DetailUV: { readonly DETAIL_UV_1: number; readonly DETAIL_UV_2: number };
    static readonly DistanceFadeMode: { readonly DISTANCE_FADE_DISABLED: number; readonly DISTANCE_FADE_PIXEL_ALPHA: number; readonly DISTANCE_FADE_PIXEL_DITHER: number; readonly DISTANCE_FADE_OBJECT_DITHER: number };
    static readonly BillboardMode: { readonly BILLBOARD_DISABLED: number; readonly BILLBOARD_ENABLED: number; readonly BILLBOARD_FIXED_Y: number; readonly BILLBOARD_PARTICLES: number };
    static readonly DepthDrawMode: { readonly DEPTH_DRAW_OPAQUE_ONLY: number; readonly DEPTH_DRAW_ALWAYS: number; readonly DEPTH_DRAW_DISABLED: number; readonly DEPTH_DRAW_ALPHA_OPAQUE_PREPASS: number };
    static readonly TextureChannel: { readonly TEXTURE_CHANNEL_RED: number; readonly TEXTURE_CHANNEL_GREEN: number; readonly TEXTURE_CHANNEL_BLUE: number; readonly TEXTURE_CHANNEL_ALPHA: number; readonly TEXTURE_CHANNEL_GRAYSCALE: number };
    static readonly BlendMode: { readonly BLEND_MODE_MIX: number; readonly BLEND_MODE_ADD: number; readonly BLEND_MODE_SUB: number; readonly BLEND_MODE_MUL: number };
    static readonly TextureParam: { readonly TEXTURE_ALBEDO: number; readonly TEXTURE_METALLIC: number; readonly TEXTURE_ROUGHNESS: number; readonly TEXTURE_EMISSION: number; readonly TEXTURE_NORMAL: number; readonly TEXTURE_RIM: number; readonly TEXTURE_CLEARCOAT: number; readonly TEXTURE_FLOWMAP: number; readonly TEXTURE_AMBIENT_OCCLUSION: number; readonly TEXTURE_DEPTH: number; readonly TEXTURE_SUBSURFACE_SCATTERING: number; readonly TEXTURE_TRANSMISSION: number; readonly TEXTURE_REFRACTION: number; readonly TEXTURE_DETAIL_MASK: number; readonly TEXTURE_DETAIL_ALBEDO: number; readonly TEXTURE_DETAIL_NORMAL: number; readonly TEXTURE_MAX: number };
}

declare class SpatialMaterial extends Material3D {
    static new(): SpatialMaterial;
}

declare class ORMSpatialMaterial extends Material3D {
    static new(): ORMSpatialMaterial;
}

declare class MeshLibrary extends Resource {
    static new(): MeshLibrary;
    create_item(id: number): void;
    set_item_name(id: number, name: string): void;
    set_item_mesh(id: number, mesh: Mesh): void;
    set_item_mesh_transform(id: number, mesh_transform: Transform): void;
    set_item_navmesh(id: number, navmesh: NavigationMesh): void;
    set_item_navmesh_transform(id: number, navmesh: Transform): void;
    set_item_shapes(id: number, shapes: any[]): void;
    set_item_preview(id: number, texture: Texture): void;
    get_item_name(id: number): string;
    get_item_mesh(id: number): Mesh;
    get_item_mesh_transform(id: number): Transform;
    get_item_navmesh(id: number): NavigationMesh;
    get_item_navmesh_transform(id: number): Transform;
    get_item_shapes(id: number): any[];
    get_item_preview(id: number): Texture;
    remove_item(id: number): void;
    find_item_by_name(name: string): number;
    clear(): void;
    get_item_list(): Int32Array;
    get_last_unused_item_id(): number;
}

declare class RayShape extends Shape {
    static new(): RayShape;
    set_length(length: number): void;
    get_length(): number;
    set_slips_on_slope(active: boolean): void;
    get_slips_on_slope(): boolean;
    length: number;
    slips_on_slope: boolean;
}

declare class SphereShape extends Shape {
    static new(): SphereShape;
    set_radius(radius: number): void;
    get_radius(): number;
    radius: number;
}

declare class BoxShape extends Shape {
    static new(): BoxShape;
    set_extents(extents: Vector3): void;
    get_extents(): Vector3;
    extents: Vector3;
}

declare class CapsuleShape extends Shape {
    static new(): CapsuleShape;
    set_radius(radius: number): void;
    get_radius(): number;
    set_height(height: number): void;
    get_height(): number;
    radius: number;
    height: number;
}

declare class CylinderShape extends Shape {
    static new(): CylinderShape;
    set_radius(radius: number): void;
    get_radius(): number;
    set_height(height: number): void;
    get_height(): number;
    height: number;
    radius: number;
}

declare class HeightMapShape extends Shape {
    static new(): HeightMapShape;
    set_map_width(width: number): void;
    get_map_width(): number;
    set_map_depth(height: number): void;
    get_map_depth(): number;
    set_map_data(data: Float32Array): void;
    get_map_data(): Float32Array;
    map_width: number;
    map_depth: number;
    map_data: Float32Array;
}

declare class PlaneShape extends Shape {
    static new(): PlaneShape;
    set_plane(plane: Plane): void;
    get_plane(): Plane;
    plane: Plane;
}

declare class ConvexPolygonShape extends Shape {
    static new(): ConvexPolygonShape;
    set_points(points: Vector3[]): void;
    get_points(): Vector3[];
    points: any[];
}

declare class ConcavePolygonShape extends Shape {
    static new(): ConcavePolygonShape;
    set_faces(faces: Vector3[]): void;
    get_faces(): Vector3[];
    data: Vector3[];
}

declare class OccluderShapeSphere extends OccluderShape {
    static new(): OccluderShapeSphere;
    set_spheres(spheres: any[]): void;
    get_spheres(): any[];
    set_sphere_position(index: number, position: Vector3): void;
    set_sphere_radius(index: number, radius: number): void;
    spheres: any[];
}

declare class OccluderShapePolygon extends OccluderShape {
    static new(): OccluderShapePolygon;
    set_two_way(two_way: boolean): void;
    is_two_way(): boolean;
    set_polygon_points(points: Vector2[]): void;
    get_polygon_points(): Vector2[];
    set_polygon_point(index: number, position: Vector2): void;
    set_hole_points(points: Vector2[]): void;
    get_hole_points(): Vector2[];
    set_hole_point(index: number, position: Vector2): void;
    two_way: boolean;
    polygon_points: Vector2[];
    hole_points: Vector2[];
}

declare class SpatialVelocityTracker extends Reference {
    static new(): SpatialVelocityTracker;
    set_track_physics_step(enable: boolean): void;
    is_tracking_physics_step(): boolean;
    update_position(position: Vector3): void;
    get_tracked_linear_velocity(): Vector3;
    reset(position: Vector3): void;
    track_physics_step: boolean;
}

declare class PanoramaSky extends Sky {
    static new(): PanoramaSky;
    set_panorama(texture: Texture): void;
    get_panorama(): Texture;
    panorama: Texture;
}

declare class ProceduralSky extends Sky {
    static new(): ProceduralSky;
    _update_sky(): void;
    set_sky_top_color(color: Color): void;
    get_sky_top_color(): Color;
    set_sky_horizon_color(color: Color): void;
    get_sky_horizon_color(): Color;
    set_sky_curve(curve: number): void;
    get_sky_curve(): number;
    set_sky_energy(energy: number): void;
    get_sky_energy(): number;
    set_ground_bottom_color(color: Color): void;
    get_ground_bottom_color(): Color;
    set_ground_horizon_color(color: Color): void;
    get_ground_horizon_color(): Color;
    set_ground_curve(curve: number): void;
    get_ground_curve(): number;
    set_ground_energy(energy: number): void;
    get_ground_energy(): number;
    set_sun_color(color: Color): void;
    get_sun_color(): Color;
    set_sun_latitude(degrees: number): void;
    get_sun_latitude(): number;
    set_sun_longitude(degrees: number): void;
    get_sun_longitude(): number;
    set_sun_angle_min(degrees: number): void;
    get_sun_angle_min(): number;
    set_sun_angle_max(degrees: number): void;
    get_sun_angle_max(): number;
    set_sun_curve(curve: number): void;
    get_sun_curve(): number;
    set_sun_energy(energy: number): void;
    get_sun_energy(): number;
    set_texture_size(size: number): void;
    get_texture_size(): number;
    _thread_done(image: Image): void;
    sky_top_color: Color;
    sky_horizon_color: Color;
    sky_curve: number;
    sky_energy: number;
    ground_bottom_color: Color;
    ground_horizon_color: Color;
    ground_curve: number;
    ground_energy: number;
    sun_color: Color;
    sun_latitude: number;
    sun_longitude: number;
    sun_angle_min: number;
    sun_angle_max: number;
    sun_curve: number;
    sun_energy: number;
    texture_size: number;
    static readonly TEXTURE_SIZE_256: number;
    static readonly TEXTURE_SIZE_512: number;
    static readonly TEXTURE_SIZE_1024: number;
    static readonly TEXTURE_SIZE_2048: number;
    static readonly TEXTURE_SIZE_4096: number;
    static readonly TEXTURE_SIZE_MAX: number;
    static readonly TextureSize: { readonly TEXTURE_SIZE_256: number; readonly TEXTURE_SIZE_512: number; readonly TEXTURE_SIZE_1024: number; readonly TEXTURE_SIZE_2048: number; readonly TEXTURE_SIZE_4096: number; readonly TEXTURE_SIZE_MAX: number };
}

declare class StreamTexture extends Texture {
    static new(): StreamTexture;
    load(path: string): number;
    get_load_path(): string;
    load_path: string;
}

declare class ImageTexture extends Texture {
    static new(): ImageTexture;
    create(width: number, height: number, format: number, flags?: number): void;
    create_from_image(image: Image, flags?: number): void;
    get_format(): number;
    load(path: string): number;
    set_data(image: Image): void;
    set_storage(mode: number): void;
    get_storage(): number;
    set_lossy_storage_quality(quality: number): void;
    get_lossy_storage_quality(): number;
    set_size_override(size: Vector2): void;
    _reload_hook(rid: RID): void;
    storage: number;
    lossy_quality: number;
    static readonly STORAGE_RAW: number;
    static readonly STORAGE_COMPRESS_LOSSY: number;
    static readonly STORAGE_COMPRESS_LOSSLESS: number;
    static readonly Storage: { readonly STORAGE_RAW: number; readonly STORAGE_COMPRESS_LOSSY: number; readonly STORAGE_COMPRESS_LOSSLESS: number };
}

declare class AtlasTexture extends Texture {
    static new(): AtlasTexture;
    set_atlas(atlas: Texture): void;
    get_atlas(): Texture;
    set_region(region: Rect2): void;
    get_region(): Rect2;
    set_margin(margin: Rect2): void;
    get_margin(): Rect2;
    set_filter_clip(enable: boolean): void;
    has_filter_clip(): boolean;
    atlas: Texture;
    region: Rect2;
    margin: Rect2;
    filter_clip: boolean;
}

declare class MeshTexture extends Texture {
    static new(): MeshTexture;
    set_mesh(mesh: Mesh): void;
    get_mesh(): Mesh;
    set_image_size(size: Vector2): void;
    get_image_size(): Vector2;
    set_base_texture(texture: Texture): void;
    get_base_texture(): Texture;
    mesh: Mesh;
    base_texture: Texture;
    image_size: Vector2;
}

declare class LargeTexture extends Texture {
    static new(): LargeTexture;
    add_piece(ofs: Vector2, texture: Texture): number;
    set_piece_offset(idx: number, ofs: Vector2): void;
    set_piece_texture(idx: number, texture: Texture): void;
    set_size(size: Vector2): void;
    clear(): void;
    get_piece_count(): number;
    get_piece_offset(idx: number): Vector2;
    get_piece_texture(idx: number): Texture;
    _set_data(data: any[]): void;
    _get_data(): any[];
    _data: any[];
}

declare class GradientTexture2D extends Texture {
    static new(): GradientTexture2D;
    set_gradient(gradient: Gradient): void;
    get_gradient(): Gradient;
    set_width(width: number): void;
    set_height(height: number): void;
    set_use_hdr(enabled: boolean): void;
    is_using_hdr(): boolean;
    set_fill(fill: number): void;
    get_fill(): number;
    set_fill_from(fill_from: Vector2): void;
    get_fill_from(): Vector2;
    set_fill_to(fill_to: Vector2): void;
    get_fill_to(): Vector2;
    set_repeat(repeat: number): void;
    get_repeat(): number;
    _update(): void;
    _queue_update(): void;
    gradient: Gradient;
    width: number;
    height: number;
    use_hdr: boolean;
    fill: number;
    fill_from: Vector2;
    fill_to: Vector2;
    repeat: number;
    static readonly FILL_LINEAR: number;
    static readonly FILL_RADIAL: number;
    static readonly REPEAT_NONE: number;
    static readonly REPEAT: number;
    static readonly REPEAT_MIRROR: number;
    static readonly Fill: { readonly FILL_LINEAR: number; readonly FILL_RADIAL: number };
    static readonly Repeat: { readonly REPEAT_NONE: number; readonly REPEAT: number; readonly REPEAT_MIRROR: number };
}

declare class ProxyTexture extends Texture {
    static new(): ProxyTexture;
    set_base(base: Texture): void;
    get_base(): Texture;
    base: Texture;
}

declare class AnimatedTexture extends Texture {
    static new(): AnimatedTexture;
    set_frames(frames: number): void;
    get_frames(): number;
    set_current_frame(frame: number): void;
    get_current_frame(): number;
    set_pause(pause: boolean): void;
    get_pause(): boolean;
    set_oneshot(oneshot: boolean): void;
    get_oneshot(): boolean;
    set_fps(fps: number): void;
    get_fps(): number;
    set_frame_texture(frame: number, texture: Texture): void;
    get_frame_texture(frame: number): Texture;
    set_frame_delay(frame: number, delay: number): void;
    get_frame_delay(frame: number): number;
    _update_proxy(): void;
    frames: number;
    current_frame: number;
    pause: boolean;
    oneshot: boolean;
    fps: number;
    static readonly MAX_FRAMES: number;
}

declare class CameraTexture extends Texture {
    static new(): CameraTexture;
    set_camera_feed_id(feed_id: number): void;
    get_camera_feed_id(): number;
    set_which_feed(which_feed: number): void;
    get_which_feed(): number;
    set_camera_active(active: boolean): void;
    get_camera_active(): boolean;
    camera_feed_id: number;
    which_feed: number;
    camera_is_active: boolean;
}

declare class ExternalTexture extends Texture {
    static new(): ExternalTexture;
    set_size(size: Vector2): void;
    get_external_texture_id(): number;
    size: Vector2;
}

declare class TextureLayered extends Resource {
    static new(): TextureLayered;
    set_flags(flags: number): void;
    get_flags(): number;
    get_format(): number;
    get_width(): number;
    get_height(): number;
    get_depth(): number;
    set_layer_data(image: Image, layer: number): void;
    get_layer_data(layer: number): Image;
    set_data_partial(image: Image, x_offset: number, y_offset: number, layer: number, mipmap?: number): void;
    _set_data(data: Record<string, any>): void;
    _get_data(): Record<string, any>;
    flags: number;
    data: Record<string, any>;
    static readonly FLAGS_DEFAULT_TEXTURE_ARRAY: number;
    static readonly FLAGS_DEFAULT_TEXTURE_3D: number;
    static readonly FLAG_MIPMAPS: number;
    static readonly FLAG_REPEAT: number;
    static readonly FLAG_FILTER: number;
    static readonly FLAG_ANISOTROPIC_FILTER: number;
    static readonly Flags: { readonly FLAGS_DEFAULT_TEXTURE_ARRAY: number; readonly FLAGS_DEFAULT_TEXTURE_3D: number; readonly FLAG_MIPMAPS: number; readonly FLAG_REPEAT: number; readonly FLAG_FILTER: number; readonly FLAG_ANISOTROPIC_FILTER: number };
}

declare class Texture3D extends TextureLayered {
    static new(): Texture3D;
    create(width: number, height: number, depth: number, format: number, flags?: number): void;
}

declare class TextureArray extends TextureLayered {
    static new(): TextureArray;
    create(width: number, height: number, depth: number, format: number, flags?: number): void;
}

declare class Animation extends Resource {
    static new(): Animation;
    add_track(type: number, at_position?: number): number;
    remove_track(track_idx: number): void;
    get_track_count(): number;
    track_get_type(track_idx: number): number;
    track_get_path(track_idx: number): NodePath;
    track_set_path(track_idx: number, path: NodePath | string): void;
    find_track(path: NodePath | string): number;
    track_move_up(track_idx: number): void;
    track_move_down(track_idx: number): void;
    track_move_to(track_idx: number, to_idx: number): void;
    track_swap(track_idx: number, with_idx: number): void;
    track_set_imported(track_idx: number, imported: boolean): void;
    track_is_imported(track_idx: number): boolean;
    track_set_enabled(track_idx: number, enabled: boolean): void;
    track_is_enabled(track_idx: number): boolean;
    transform_track_insert_key(track_idx: number, time: number, location: Vector3, rotation: Quat, scale: Vector3): number;
    track_insert_key(track_idx: number, time: number, key: any, transition?: number): void;
    track_remove_key(track_idx: number, key_idx: number): void;
    track_remove_key_at_position(track_idx: number, position: number): void;
    track_set_key_value(track_idx: number, key: number, value: any): void;
    track_set_key_transition(track_idx: number, key_idx: number, transition: number): void;
    track_set_key_time(track_idx: number, key_idx: number, time: number): void;
    track_get_key_transition(track_idx: number, key_idx: number): number;
    track_get_key_count(track_idx: number): number;
    track_get_key_value(track_idx: number, key_idx: number): any;
    track_get_key_time(track_idx: number, key_idx: number): number;
    track_find_key(track_idx: number, time: number, exact?: boolean): number;
    track_set_interpolation_type(track_idx: number, interpolation: number): void;
    track_get_interpolation_type(track_idx: number): number;
    track_set_interpolation_loop_wrap(track_idx: number, interpolation: boolean): void;
    track_get_interpolation_loop_wrap(track_idx: number): boolean;
    transform_track_interpolate(track_idx: number, time_sec: number): any[];
    value_track_set_update_mode(track_idx: number, mode: number): void;
    value_track_get_update_mode(track_idx: number): number;
    value_track_get_key_indices(track_idx: number, time_sec: number, delta: number): Int32Array;
    value_track_interpolate(track_idx: number, time_sec: number): any;
    method_track_get_key_indices(track_idx: number, time_sec: number, delta: number): Int32Array;
    method_track_get_name(track_idx: number, key_idx: number): string;
    method_track_get_params(track_idx: number, key_idx: number): any[];
    bezier_track_insert_key(track_idx: number, time: number, value: number, in_handle?: Vector2, out_handle?: Vector2): number;
    bezier_track_set_key_value(track_idx: number, key_idx: number, value: number): void;
    bezier_track_set_key_in_handle(track_idx: number, key_idx: number, in_handle: Vector2): void;
    bezier_track_set_key_out_handle(track_idx: number, key_idx: number, out_handle: Vector2): void;
    bezier_track_get_key_value(track_idx: number, key_idx: number): number;
    bezier_track_get_key_in_handle(track_idx: number, key_idx: number): Vector2;
    bezier_track_get_key_out_handle(track_idx: number, key_idx: number): Vector2;
    bezier_track_interpolate(track_idx: number, time: number): number;
    audio_track_insert_key(track_idx: number, time: number, stream: Resource, start_offset?: number, end_offset?: number): number;
    audio_track_set_key_stream(track_idx: number, key_idx: number, stream: Resource): void;
    audio_track_set_key_start_offset(track_idx: number, key_idx: number, offset: number): void;
    audio_track_set_key_end_offset(track_idx: number, key_idx: number, offset: number): void;
    audio_track_get_key_stream(track_idx: number, key_idx: number): Resource;
    audio_track_get_key_start_offset(track_idx: number, key_idx: number): number;
    audio_track_get_key_end_offset(track_idx: number, key_idx: number): number;
    animation_track_insert_key(track_idx: number, time: number, animation: string): number;
    animation_track_set_key_animation(track_idx: number, key_idx: number, animation: string): void;
    animation_track_get_key_animation(track_idx: number, key_idx: number): string;
    set_length(time_sec: number): void;
    get_length(): number;
    set_loop(enabled: boolean): void;
    has_loop(): boolean;
    set_step(size_sec: number): void;
    get_step(): number;
    clear(): void;
    copy_track(track_idx: number, to_animation: Animation): void;
    length: number;
    loop: boolean;
    step: number;
    static readonly TYPE_VALUE: number;
    static readonly TYPE_TRANSFORM: number;
    static readonly TYPE_METHOD: number;
    static readonly TYPE_BEZIER: number;
    static readonly TYPE_AUDIO: number;
    static readonly TYPE_ANIMATION: number;
    static readonly INTERPOLATION_NEAREST: number;
    static readonly INTERPOLATION_LINEAR: number;
    static readonly INTERPOLATION_CUBIC: number;
    static readonly UPDATE_CONTINUOUS: number;
    static readonly UPDATE_DISCRETE: number;
    static readonly UPDATE_TRIGGER: number;
    static readonly UPDATE_CAPTURE: number;
    static readonly TrackType: { readonly TYPE_VALUE: number; readonly TYPE_TRANSFORM: number; readonly TYPE_METHOD: number; readonly TYPE_BEZIER: number; readonly TYPE_AUDIO: number; readonly TYPE_ANIMATION: number };
    static readonly UpdateMode: { readonly UPDATE_CONTINUOUS: number; readonly UPDATE_DISCRETE: number; readonly UPDATE_TRIGGER: number; readonly UPDATE_CAPTURE: number };
    static readonly InterpolationType: { readonly INTERPOLATION_NEAREST: number; readonly INTERPOLATION_LINEAR: number; readonly INTERPOLATION_CUBIC: number };
}

declare class BitmapFont extends Font {
    static new(): BitmapFont;
    create_from_fnt(path: string): number;
    set_height(px: number): void;
    set_ascent(px: number): void;
    add_kerning_pair(char_a: number, char_b: number, kerning: number): void;
    get_kerning_pair(char_a: number, char_b: number): number;
    add_texture(texture: Texture): void;
    add_char(character: number, texture: number, rect: Rect2, align?: Vector2, advance?: number): void;
    get_texture_count(): number;
    get_texture(idx: number): Texture;
    set_distance_field_hint(enable: boolean): void;
    clear(): void;
    _set_chars(arg0: Int32Array): void;
    _get_chars(): Int32Array;
    _set_kernings(arg0: Int32Array): void;
    _get_kernings(): Int32Array;
    _set_textures(arg0: any[]): void;
    _get_textures(): any[];
    set_fallback(fallback: BitmapFont): void;
    get_fallback(): BitmapFont;
    textures: any[];
    chars: Int32Array;
    kernings: Int32Array;
    height: number;
    ascent: number;
    distance_field: boolean;
    fallback: BitmapFont;
}

declare class TextFile extends Resource {
    static new(): TextFile;
}

declare class DynamicFontData extends Resource {
    static new(): DynamicFontData;
    set_antialiased(antialiased: boolean): void;
    is_antialiased(): boolean;
    set_font_path(path: string): void;
    get_font_path(): string;
    set_hinting(mode: number): void;
    get_hinting(): number;
    get_override_oversampling(): number;
    set_override_oversampling(oversampling: number): void;
    antialiased: boolean;
    hinting: number;
    override_oversampling: number;
    font_path: string;
    static readonly HINTING_NONE: number;
    static readonly HINTING_LIGHT: number;
    static readonly HINTING_NORMAL: number;
    static readonly Hinting: { readonly HINTING_NONE: number; readonly HINTING_LIGHT: number; readonly HINTING_NORMAL: number };
}

declare class DynamicFont extends Font {
    static new(): DynamicFont;
    set_font_data(data: DynamicFontData): void;
    get_font_data(): DynamicFontData;
    get_available_chars(): string;
    set_size(data: number): void;
    get_size(): number;
    set_outline_size(size: number): void;
    get_outline_size(): number;
    set_outline_color(color: Color): void;
    get_outline_color(): Color;
    set_use_mipmaps(enable: boolean): void;
    get_use_mipmaps(): boolean;
    set_use_filter(enable: boolean): void;
    get_use_filter(): boolean;
    set_spacing(type: number, value: number): void;
    get_spacing(type: number): number;
    add_fallback(data: DynamicFontData): void;
    set_fallback(idx: number, data: DynamicFontData): void;
    get_fallback(idx: number): DynamicFontData;
    remove_fallback(idx: number): void;
    get_fallback_count(): number;
    size: number;
    outline_size: number;
    outline_color: Color;
    use_mipmaps: boolean;
    use_filter: boolean;
    extra_spacing_top: number;
    extra_spacing_bottom: number;
    extra_spacing_char: number;
    extra_spacing_space: number;
    font_data: DynamicFontData;
    static readonly SPACING_TOP: number;
    static readonly SPACING_BOTTOM: number;
    static readonly SPACING_CHAR: number;
    static readonly SPACING_SPACE: number;
    static readonly SpacingType: { readonly SPACING_TOP: number; readonly SPACING_BOTTOM: number; readonly SPACING_CHAR: number; readonly SPACING_SPACE: number };
}

declare class StyleBox extends Resource {
    static new(): StyleBox;
    test_mask(point: Vector2, rect: Rect2): boolean;
    set_default_margin(margin: number, offset: number): void;
    get_default_margin(margin: number): number;
    get_margin(margin: number): number;
    get_minimum_size(): Vector2;
    get_center_size(): Vector2;
    get_offset(): Vector2;
    get_current_item_drawn(): CanvasItem;
    draw(canvas_item: RID, rect: Rect2): void;
    content_margin_left: number;
    content_margin_right: number;
    content_margin_top: number;
    content_margin_bottom: number;
}

declare class StyleBoxEmpty extends StyleBox {
    static new(): StyleBoxEmpty;
}

declare class StyleBoxTexture extends StyleBox {
    static new(): StyleBoxTexture;
    set_texture(texture: Texture): void;
    get_texture(): Texture;
    set_normal_map(normal_map: Texture): void;
    get_normal_map(): Texture;
    set_margin_size(margin: number, size: number): void;
    get_margin_size(margin: number): number;
    set_expand_margin_size(margin: number, size: number): void;
    set_expand_margin_all(size: number): void;
    set_expand_margin_individual(size_left: number, size_top: number, size_right: number, size_bottom: number): void;
    get_expand_margin_size(margin: number): number;
    set_region_rect(region: Rect2): void;
    get_region_rect(): Rect2;
    set_draw_center(enable: boolean): void;
    is_draw_center_enabled(): boolean;
    set_modulate(color: Color): void;
    get_modulate(): Color;
    set_h_axis_stretch_mode(mode: number): void;
    get_h_axis_stretch_mode(): number;
    set_v_axis_stretch_mode(mode: number): void;
    get_v_axis_stretch_mode(): number;
    texture: Texture;
    normal_map: Texture;
    region_rect: Rect2;
    margin_left: number;
    margin_right: number;
    margin_top: number;
    margin_bottom: number;
    expand_margin_left: number;
    expand_margin_right: number;
    expand_margin_top: number;
    expand_margin_bottom: number;
    axis_stretch_horizontal: number;
    axis_stretch_vertical: number;
    modulate_color: Color;
    draw_center: boolean;
    static readonly AXIS_STRETCH_MODE_STRETCH: number;
    static readonly AXIS_STRETCH_MODE_TILE: number;
    static readonly AXIS_STRETCH_MODE_TILE_FIT: number;
    static readonly AxisStretchMode: { readonly AXIS_STRETCH_MODE_STRETCH: number; readonly AXIS_STRETCH_MODE_TILE: number; readonly AXIS_STRETCH_MODE_TILE_FIT: number };
}

declare class StyleBoxFlat extends StyleBox {
    static new(): StyleBoxFlat;
    set_bg_color(color: Color): void;
    get_bg_color(): Color;
    set_border_color(color: Color): void;
    get_border_color(): Color;
    set_border_width_all(width: number): void;
    get_border_width_min(): number;
    set_border_width(margin: number, width: number): void;
    get_border_width(margin: number): number;
    set_border_blend(blend: boolean): void;
    get_border_blend(): boolean;
    set_corner_radius_individual(radius_top_left: number, radius_top_right: number, radius_bottom_right: number, radius_bottom_left: number): void;
    set_corner_radius_all(radius: number): void;
    set_corner_radius(corner: number, radius: number): void;
    get_corner_radius(corner: number): number;
    set_expand_margin(margin: number, size: number): void;
    set_expand_margin_all(size: number): void;
    set_expand_margin_individual(size_left: number, size_top: number, size_right: number, size_bottom: number): void;
    get_expand_margin(margin: number): number;
    set_draw_center(draw_center: boolean): void;
    is_draw_center_enabled(): boolean;
    set_skew(skew: Vector2): void;
    get_skew(): Vector2;
    set_shadow_color(color: Color): void;
    get_shadow_color(): Color;
    set_shadow_size(size: number): void;
    get_shadow_size(): number;
    set_shadow_offset(offset: Vector2): void;
    get_shadow_offset(): Vector2;
    set_anti_aliased(anti_aliased: boolean): void;
    is_anti_aliased(): boolean;
    set_aa_size(size: number): void;
    get_aa_size(): number;
    set_corner_detail(detail: number): void;
    get_corner_detail(): number;
    bg_color: Color;
    draw_center: boolean;
    skew: Vector2;
    border_width_left: number;
    border_width_top: number;
    border_width_right: number;
    border_width_bottom: number;
    border_color: Color;
    border_blend: boolean;
    corner_radius_top_left: number;
    corner_radius_top_right: number;
    corner_radius_bottom_right: number;
    corner_radius_bottom_left: number;
    corner_detail: number;
    expand_margin_left: number;
    expand_margin_right: number;
    expand_margin_top: number;
    expand_margin_bottom: number;
    shadow_color: Color;
    shadow_size: number;
    shadow_offset: Vector2;
    anti_aliasing: boolean;
    anti_aliasing_size: number;
}

declare class StyleBoxLine extends StyleBox {
    static new(): StyleBoxLine;
    set_color(color: Color): void;
    get_color(): Color;
    set_thickness(thickness: number): void;
    get_thickness(): number;
    set_grow_begin(offset: number): void;
    get_grow_begin(): number;
    set_grow_end(offset: number): void;
    get_grow_end(): number;
    set_vertical(vertical: boolean): void;
    is_vertical(): boolean;
    color: Color;
    grow_begin: number;
    grow_end: number;
    thickness: number;
    vertical: boolean;
}

declare class PolygonPathFinder extends Resource {
    static new(): PolygonPathFinder;
    setup(points: Vector2[], connections: Int32Array): void;
    find_path(from: Vector2, to: Vector2): Vector2[];
    get_intersections(from: Vector2, to: Vector2): Vector2[];
    get_closest_point(point: Vector2): Vector2;
    is_point_inside(point: Vector2): boolean;
    set_point_penalty(idx: number, penalty: number): void;
    get_point_penalty(idx: number): number;
    get_bounds(): Rect2;
    _set_data(arg0: Record<string, any>): void;
    _get_data(): Record<string, any>;
    data: Record<string, any>;
}

declare class AudioStreamPlayer extends Node {
    static new(): AudioStreamPlayer;
    set_stream(stream: AudioStream): void;
    get_stream(): AudioStream;
    set_volume_db(volume_db: number): void;
    get_volume_db(): number;
    set_pitch_scale(pitch_scale: number): void;
    get_pitch_scale(): number;
    play(from_position?: number): void;
    seek(to_position: number): void;
    stop(): void;
    is_playing(): boolean;
    get_playback_position(): number;
    set_bus(bus: string): void;
    get_bus(): string;
    set_autoplay(enable: boolean): void;
    is_autoplay_enabled(): boolean;
    set_mix_target(mix_target: number): void;
    get_mix_target(): number;
    _set_playing(enable: boolean): void;
    _is_active(): boolean;
    _bus_layout_changed(): void;
    set_stream_paused(pause: boolean): void;
    get_stream_paused(): boolean;
    get_stream_playback(): AudioStreamPlayback;
    stream: AudioStream;
    volume_db: number;
    pitch_scale: number;
    playing: boolean;
    autoplay: boolean;
    stream_paused: boolean;
    mix_target: number;
    bus: string;
    static readonly MIX_TARGET_STEREO: number;
    static readonly MIX_TARGET_SURROUND: number;
    static readonly MIX_TARGET_CENTER: number;
    static readonly MixTarget: { readonly MIX_TARGET_STEREO: number; readonly MIX_TARGET_SURROUND: number; readonly MIX_TARGET_CENTER: number };
}

declare class AudioStreamPlayer2D extends Node2D {
    static new(): AudioStreamPlayer2D;
    set_stream(stream: AudioStream): void;
    get_stream(): AudioStream;
    set_volume_db(volume_db: number): void;
    get_volume_db(): number;
    set_pitch_scale(pitch_scale: number): void;
    get_pitch_scale(): number;
    play(from_position?: number): void;
    seek(to_position: number): void;
    stop(): void;
    is_playing(): boolean;
    get_playback_position(): number;
    set_bus(bus: string): void;
    get_bus(): string;
    set_autoplay(enable: boolean): void;
    is_autoplay_enabled(): boolean;
    _set_playing(enable: boolean): void;
    _is_active(): boolean;
    set_max_distance(pixels: number): void;
    get_max_distance(): number;
    set_attenuation(curve: number): void;
    get_attenuation(): number;
    set_area_mask(mask: number): void;
    get_area_mask(): number;
    set_stream_paused(pause: boolean): void;
    get_stream_paused(): boolean;
    set_panning_strength(panning_strength: number): void;
    get_panning_strength(): number;
    get_stream_playback(): AudioStreamPlayback;
    _bus_layout_changed(): void;
    stream: AudioStream;
    volume_db: number;
    pitch_scale: number;
    playing: boolean;
    autoplay: boolean;
    stream_paused: boolean;
    max_distance: number;
    attenuation: number;
    panning_strength: number;
    bus: string;
    area_mask: number;
}

declare class AudioStreamPlayer3D extends Spatial {
    static new(): AudioStreamPlayer3D;
    set_stream(stream: AudioStream): void;
    get_stream(): AudioStream;
    set_unit_db(unit_db: number): void;
    get_unit_db(): number;
    set_unit_size(unit_size: number): void;
    get_unit_size(): number;
    set_max_db(max_db: number): void;
    get_max_db(): number;
    set_pitch_scale(pitch_scale: number): void;
    get_pitch_scale(): number;
    play(from_position?: number): void;
    seek(to_position: number): void;
    stop(): void;
    is_playing(): boolean;
    get_playback_position(): number;
    set_bus(bus: string): void;
    get_bus(): string;
    set_autoplay(enable: boolean): void;
    is_autoplay_enabled(): boolean;
    _set_playing(enable: boolean): void;
    _is_active(): boolean;
    set_max_distance(metres: number): void;
    get_max_distance(): number;
    set_area_mask(mask: number): void;
    get_area_mask(): number;
    set_emission_angle(degrees: number): void;
    get_emission_angle(): number;
    set_emission_angle_enabled(enabled: boolean): void;
    is_emission_angle_enabled(): boolean;
    set_emission_angle_filter_attenuation_db(db: number): void;
    get_emission_angle_filter_attenuation_db(): number;
    set_attenuation_filter_cutoff_hz(degrees: number): void;
    get_attenuation_filter_cutoff_hz(): number;
    set_attenuation_filter_db(db: number): void;
    get_attenuation_filter_db(): number;
    set_attenuation_model(model: number): void;
    get_attenuation_model(): number;
    set_out_of_range_mode(mode: number): void;
    get_out_of_range_mode(): number;
    set_doppler_tracking(mode: number): void;
    get_doppler_tracking(): number;
    set_stream_paused(pause: boolean): void;
    get_stream_paused(): boolean;
    set_panning_strength(panning_strength: number): void;
    get_panning_strength(): number;
    get_stream_playback(): AudioStreamPlayback;
    _bus_layout_changed(): void;
    stream: AudioStream;
    attenuation_model: number;
    unit_db: number;
    unit_size: number;
    max_db: number;
    pitch_scale: number;
    playing: boolean;
    autoplay: boolean;
    stream_paused: boolean;
    max_distance: number;
    out_of_range_mode: number;
    panning_strength: number;
    bus: string;
    area_mask: number;
    emission_angle_enabled: boolean;
    emission_angle_degrees: number;
    emission_angle_filter_attenuation_db: number;
    attenuation_filter_cutoff_hz: number;
    attenuation_filter_db: number;
    doppler_tracking: number;
    static readonly ATTENUATION_INVERSE_DISTANCE: number;
    static readonly ATTENUATION_INVERSE_SQUARE_DISTANCE: number;
    static readonly ATTENUATION_LOGARITHMIC: number;
    static readonly ATTENUATION_DISABLED: number;
    static readonly OUT_OF_RANGE_MIX: number;
    static readonly OUT_OF_RANGE_PAUSE: number;
    static readonly DOPPLER_TRACKING_DISABLED: number;
    static readonly DOPPLER_TRACKING_IDLE_STEP: number;
    static readonly DOPPLER_TRACKING_PHYSICS_STEP: number;
    static readonly AttenuationModel: { readonly ATTENUATION_INVERSE_DISTANCE: number; readonly ATTENUATION_INVERSE_SQUARE_DISTANCE: number; readonly ATTENUATION_LOGARITHMIC: number; readonly ATTENUATION_DISABLED: number };
    static readonly OutOfRangeMode: { readonly OUT_OF_RANGE_MIX: number; readonly OUT_OF_RANGE_PAUSE: number };
    static readonly DopplerTracking: { readonly DOPPLER_TRACKING_DISABLED: number; readonly DOPPLER_TRACKING_IDLE_STEP: number; readonly DOPPLER_TRACKING_PHYSICS_STEP: number };
}

declare class AudioStreamSample extends AudioStream {
    static new(): AudioStreamSample;
    set_data(data: Uint8Array): void;
    get_data(): Uint8Array;
    set_format(format: number): void;
    get_format(): number;
    set_loop_mode(loop_mode: number): void;
    get_loop_mode(): number;
    set_loop_begin(loop_begin: number): void;
    get_loop_begin(): number;
    set_loop_end(loop_end: number): void;
    get_loop_end(): number;
    set_mix_rate(mix_rate: number): void;
    get_mix_rate(): number;
    set_stereo(stereo: boolean): void;
    is_stereo(): boolean;
    save_to_wav(path: string): number;
    data: Uint8Array;
    format: number;
    loop_mode: number;
    loop_begin: number;
    loop_end: number;
    mix_rate: number;
    stereo: boolean;
    static readonly FORMAT_8_BITS: number;
    static readonly FORMAT_16_BITS: number;
    static readonly FORMAT_IMA_ADPCM: number;
    static readonly LOOP_DISABLED: number;
    static readonly LOOP_FORWARD: number;
    static readonly LOOP_PING_PONG: number;
    static readonly LOOP_BACKWARD: number;
    static readonly LoopMode: { readonly LOOP_DISABLED: number; readonly LOOP_FORWARD: number; readonly LOOP_PING_PONG: number; readonly LOOP_BACKWARD: number };
    static readonly Format: { readonly FORMAT_8_BITS: number; readonly FORMAT_16_BITS: number; readonly FORMAT_IMA_ADPCM: number };
}

declare class LineShape2D extends Shape2D {
    static new(): LineShape2D;
    set_normal(normal: Vector2): void;
    get_normal(): Vector2;
    set_d(d: number): void;
    get_d(): number;
    normal: Vector2;
    d: number;
}

declare class SegmentShape2D extends Shape2D {
    static new(): SegmentShape2D;
    set_a(a: Vector2): void;
    get_a(): Vector2;
    set_b(b: Vector2): void;
    get_b(): Vector2;
    a: Vector2;
    b: Vector2;
}

declare class RayShape2D extends Shape2D {
    static new(): RayShape2D;
    set_length(length: number): void;
    get_length(): number;
    set_slips_on_slope(active: boolean): void;
    get_slips_on_slope(): boolean;
    length: number;
    slips_on_slope: boolean;
}

declare class CircleShape2D extends Shape2D {
    static new(): CircleShape2D;
    set_radius(radius: number): void;
    get_radius(): number;
    radius: number;
}

declare class RectangleShape2D extends Shape2D {
    static new(): RectangleShape2D;
    set_extents(extents: Vector2): void;
    get_extents(): Vector2;
    extents: Vector2;
}

declare class CapsuleShape2D extends Shape2D {
    static new(): CapsuleShape2D;
    set_radius(radius: number): void;
    get_radius(): number;
    set_height(height: number): void;
    get_height(): number;
    radius: number;
    height: number;
}

declare class ConvexPolygonShape2D extends Shape2D {
    static new(): ConvexPolygonShape2D;
    set_point_cloud(point_cloud: Vector2[]): void;
    set_points(points: Vector2[]): void;
    get_points(): Vector2[];
    points: Vector2[];
}

declare class ConcavePolygonShape2D extends Shape2D {
    static new(): ConcavePolygonShape2D;
    set_segments(segments: Vector2[]): void;
    get_segments(): Vector2[];
    segments: Vector2[];
}

declare class Curve2D extends Resource {
    static new(): Curve2D;
    get_point_count(): number;
    add_point(position: Vector2, _in?: Vector2, out?: Vector2, index?: number): void;
    set_point_position(idx: number, position: Vector2): void;
    get_point_position(idx: number): Vector2;
    set_point_in(idx: number, position: Vector2): void;
    get_point_in(idx: number): Vector2;
    set_point_out(idx: number, position: Vector2): void;
    get_point_out(idx: number): Vector2;
    remove_point(idx: number): void;
    clear_points(): void;
    interpolate(idx: number, t: number): Vector2;
    interpolatef(fofs: number): Vector2;
    set_bake_interval(distance: number): void;
    get_bake_interval(): number;
    get_baked_length(): number;
    interpolate_baked(offset: number, cubic?: boolean): Vector2;
    get_baked_points(): Vector2[];
    get_closest_point(to_point: Vector2): Vector2;
    get_closest_offset(to_point: Vector2): number;
    tessellate(max_stages?: number, tolerance_degrees?: number): Vector2[];
    _get_data(): Record<string, any>;
    _set_data(arg0: Record<string, any>): void;
    bake_interval: number;
    _data: number;
}

declare class Path2D extends Node2D {
    static new(): Path2D;
    set_curve(curve: Curve2D): void;
    get_curve(): Curve2D;
    _curve_changed(): void;
    curve: Curve2D;
}

declare class PathFollow2D extends Node2D {
    static new(): PathFollow2D;
    set_offset(offset: number): void;
    get_offset(): number;
    set_h_offset(h_offset: number): void;
    get_h_offset(): number;
    set_v_offset(v_offset: number): void;
    get_v_offset(): number;
    set_unit_offset(unit_offset: number): void;
    get_unit_offset(): number;
    set_rotate(enable: boolean): void;
    is_rotating(): boolean;
    set_cubic_interpolation(enable: boolean): void;
    get_cubic_interpolation(): boolean;
    set_loop(loop: boolean): void;
    has_loop(): boolean;
    set_lookahead(lookahead: number): void;
    get_lookahead(): number;
    offset: number;
    unit_offset: number;
    h_offset: number;
    v_offset: number;
    rotate: boolean;
    cubic_interp: boolean;
    loop: boolean;
    lookahead: number;
}

declare class Navigation2D extends Node2D {
    static new(): Navigation2D;
    get_rid(): RID;
    get_simple_path(start: Vector2, end: Vector2, optimize?: boolean): Vector2[];
    get_closest_point(to_point: Vector2): Vector2;
    get_closest_point_owner(to_point: Vector2): RID;
    set_cell_size(cell_size: number): void;
    get_cell_size(): number;
    set_edge_connection_margin(margin: number): void;
    get_edge_connection_margin(): number;
    set_navigation_layers(navigation_layers: number): void;
    get_navigation_layers(): number;
    cell_size: number;
    edge_connection_margin: number;
    navigation_layers: number;
}

declare class NavigationPolygon extends Resource {
    static new(): NavigationPolygon;
    set_vertices(vertices: Vector2[]): void;
    get_vertices(): Vector2[];
    add_polygon(polygon: Int32Array): void;
    get_polygon_count(): number;
    get_polygon(idx: number): Int32Array;
    clear_polygons(): void;
    get_mesh(): NavigationMesh;
    add_outline(outline: Vector2[]): void;
    add_outline_at_index(outline: Vector2[], index: number): void;
    get_outline_count(): number;
    set_outline(idx: number, outline: Vector2[]): void;
    get_outline(idx: number): Vector2[];
    remove_outline(idx: number): void;
    clear_outlines(): void;
    make_polygons_from_outlines(): void;
    _set_polygons(polygons: any[]): void;
    _get_polygons(): any[];
    _set_outlines(outlines: any[]): void;
    _get_outlines(): any[];
    vertices: Vector2[];
    polygons: any[];
    outlines: any[];
}

declare class NavigationPolygonInstance extends Node2D {
    static new(): NavigationPolygonInstance;
    set_navigation_polygon(navpoly: NavigationPolygon): void;
    get_navigation_polygon(): NavigationPolygon;
    set_enabled(enabled: boolean): void;
    is_enabled(): boolean;
    set_navigation_layers(navigation_layers: number): void;
    get_navigation_layers(): number;
    get_region_rid(): RID;
    set_enter_cost(enter_cost: number): void;
    get_enter_cost(): number;
    set_travel_cost(travel_cost: number): void;
    get_travel_cost(): number;
    _navpoly_changed(): void;
    _map_changed(arg0: RID): void;
    navpoly: NavigationPolygon;
    enabled: boolean;
    navigation_layers: number;
    enter_cost: number;
    travel_cost: number;
}

declare class NavigationAgent2D extends Node {
    static new(): NavigationAgent2D;
    get_rid(): RID;
    set_avoidance_enabled(enabled: boolean): void;
    get_avoidance_enabled(): boolean;
    set_path_desired_distance(desired_distance: number): void;
    get_path_desired_distance(): number;
    set_target_desired_distance(desired_distance: number): void;
    get_target_desired_distance(): number;
    set_radius(radius: number): void;
    get_radius(): number;
    set_navigation(navigation: Node): void;
    get_navigation(): Node;
    set_neighbor_dist(neighbor_dist: number): void;
    get_neighbor_dist(): number;
    set_max_neighbors(max_neighbors: number): void;
    get_max_neighbors(): number;
    set_time_horizon(time_horizon: number): void;
    get_time_horizon(): number;
    set_max_speed(max_speed: number): void;
    get_max_speed(): number;
    set_path_max_distance(max_speed: number): void;
    get_path_max_distance(): number;
    set_navigation_layers(navigation_layers: number): void;
    get_navigation_layers(): number;
    set_navigation_map(navigation_map: RID): void;
    get_navigation_map(): RID;
    set_target_location(location: Vector2): void;
    get_target_location(): Vector2;
    get_next_location(): Vector2;
    distance_to_target(): number;
    set_velocity(velocity: Vector2): void;
    get_nav_path(): Vector2[];
    get_nav_path_index(): number;
    is_target_reached(): boolean;
    is_target_reachable(): boolean;
    is_navigation_finished(): boolean;
    get_final_location(): Vector2;
    _avoidance_done(new_velocity: Vector3): void;
    target_location: Vector2;
    path_desired_distance: number;
    target_desired_distance: number;
    path_max_distance: number;
    navigation_layers: number;
    avoidance_enabled: boolean;
    radius: number;
    neighbor_dist: number;
    max_neighbors: number;
    time_horizon: number;
    max_speed: number;
}

declare class NavigationObstacle2D extends Node {
    static new(): NavigationObstacle2D;
    get_rid(): RID;
    set_navigation(navigation: Node): void;
    get_navigation(): Node;
    set_estimate_radius(estimate_radius: boolean): void;
    is_radius_estimated(): boolean;
    set_radius(radius: number): void;
    get_radius(): number;
    estimate_radius: boolean;
    radius: number;
}

declare class SceneState extends Reference {
    static new(): SceneState;
    get_node_count(): number;
    get_node_type(idx: number): string;
    get_node_name(idx: number): string;
    get_node_path(idx: number, for_parent?: boolean): NodePath;
    get_node_owner_path(idx: number): NodePath;
    is_node_instance_placeholder(idx: number): boolean;
    get_node_instance_placeholder(idx: number): string;
    get_node_instance(idx: number): PackedScene;
    get_node_groups(idx: number): string[];
    get_node_index(idx: number): number;
    get_node_property_count(idx: number): number;
    get_node_property_name(idx: number, prop_idx: number): string;
    get_node_property_value(idx: number, prop_idx: number): any;
    get_connection_count(): number;
    get_connection_source(idx: number): NodePath;
    get_connection_signal(idx: number): string;
    get_connection_target(idx: number): NodePath;
    get_connection_method(idx: number): string;
    get_connection_flags(idx: number): number;
    get_connection_binds(idx: number): any[];
    static readonly GEN_EDIT_STATE_DISABLED: number;
    static readonly GEN_EDIT_STATE_INSTANCE: number;
    static readonly GEN_EDIT_STATE_MAIN: number;
    static readonly GEN_EDIT_STATE_MAIN_INHERITED: number;
    static readonly GenEditState: { readonly GEN_EDIT_STATE_DISABLED: number; readonly GEN_EDIT_STATE_INSTANCE: number; readonly GEN_EDIT_STATE_MAIN: number; readonly GEN_EDIT_STATE_MAIN_INHERITED: number };
}

declare class PackedScene extends Resource {
    static new(): PackedScene;
    pack(path: Node): number;
    instance(edit_state?: number): Node;
    can_instance(): boolean;
    _set_bundled_scene(arg0: Record<string, any>): void;
    _get_bundled_scene(): Record<string, any>;
    get_state(): SceneState;
    _bundled: Record<string, any>;
    static readonly GEN_EDIT_STATE_DISABLED: number;
    static readonly GEN_EDIT_STATE_INSTANCE: number;
    static readonly GEN_EDIT_STATE_MAIN: number;
    static readonly GEN_EDIT_STATE_MAIN_INHERITED: number;
    static readonly GenEditState: { readonly GEN_EDIT_STATE_DISABLED: number; readonly GEN_EDIT_STATE_INSTANCE: number; readonly GEN_EDIT_STATE_MAIN: number; readonly GEN_EDIT_STATE_MAIN_INHERITED: number };
}

declare class SceneTree extends MainLoop {
    static new(): SceneTree;
    get_root(): Viewport;
    has_group(name: string): boolean;
    is_auto_accept_quit(): boolean;
    set_auto_accept_quit(enabled: boolean): void;
    is_quit_on_go_back(): boolean;
    set_quit_on_go_back(enabled: boolean): void;
    set_debug_collisions_hint(enable: boolean): void;
    is_debugging_collisions_hint(): boolean;
    set_debug_navigation_hint(enable: boolean): void;
    is_debugging_navigation_hint(): boolean;
    set_edited_scene_root(scene: Node): void;
    get_edited_scene_root(): Node;
    set_pause(enable: boolean): void;
    is_paused(): boolean;
    set_input_as_handled(): void;
    is_input_handled(): boolean;
    create_timer(time_sec: number, pause_mode_process?: boolean): SceneTreeTimer;
    create_tween(): SceneTreeTween;
    get_processed_tweens(): any[];
    get_node_count(): number;
    get_frame(): number;
    quit(exit_code?: number): void;
    set_screen_stretch(mode: number, aspect: number, minsize: Vector2, scale?: number): void;
    set_physics_interpolation_enabled(enabled: boolean): void;
    is_physics_interpolation_enabled(): boolean;
    queue_delete(obj: GodotObject): void;
    call_group_flags(flags: number, group: string, method: string, ...args: any[]): any;
    notify_group_flags(call_flags: number, group: string, notification: number): void;
    set_group_flags(call_flags: number, group: string, property: string, value: any): void;
    call_group(group: string, method: string, ...args: any[]): any;
    notify_group(group: string, notification: number): void;
    set_group(group: string, property: string, value: any): void;
    get_nodes_in_group(group: string): any[];
    get_first_node_in_group(group: string): Node;
    set_current_scene(child_node: Node): void;
    get_current_scene(): Node;
    change_scene(path: string): number;
    change_scene_to(packed_scene: PackedScene): number;
    reload_current_scene(): number;
    _change_scene(arg0: Node): void;
    set_multiplayer(multiplayer: MultiplayerAPI): void;
    get_multiplayer(): MultiplayerAPI;
    set_multiplayer_poll_enabled(enabled: boolean): void;
    is_multiplayer_poll_enabled(): boolean;
    set_network_peer(peer: NetworkedMultiplayerPeer): void;
    get_network_peer(): NetworkedMultiplayerPeer;
    is_network_server(): boolean;
    has_network_peer(): boolean;
    get_network_connected_peers(): Int32Array;
    get_network_unique_id(): number;
    get_rpc_sender_id(): number;
    set_refuse_new_network_connections(refuse: boolean): void;
    is_refusing_new_network_connections(): boolean;
    _network_peer_connected(arg0: number): void;
    _network_peer_disconnected(arg0: number): void;
    _connected_to_server(): void;
    _connection_failed(): void;
    _server_disconnected(): void;
    set_use_font_oversampling(enable: boolean): void;
    is_using_font_oversampling(): boolean;
    auto_accept_quit: boolean;
    quit_on_go_back: boolean;
    debug_collisions_hint: boolean;
    debug_navigation_hint: boolean;
    paused: boolean;
    refuse_new_network_connections: boolean;
    use_font_oversampling: boolean;
    edited_scene_root: Node;
    current_scene: Node;
    network_peer: NetworkedMultiplayerPeer;
    root: Node;
    multiplayer: MultiplayerAPI;
    multiplayer_poll: boolean;
    physics_interpolation: boolean;
    static readonly GROUP_CALL_DEFAULT: number;
    static readonly GROUP_CALL_REVERSE: number;
    static readonly GROUP_CALL_REALTIME: number;
    static readonly GROUP_CALL_UNIQUE: number;
    static readonly STRETCH_MODE_DISABLED: number;
    static readonly STRETCH_MODE_2D: number;
    static readonly STRETCH_MODE_VIEWPORT: number;
    static readonly STRETCH_ASPECT_IGNORE: number;
    static readonly STRETCH_ASPECT_KEEP: number;
    static readonly STRETCH_ASPECT_KEEP_WIDTH: number;
    static readonly STRETCH_ASPECT_KEEP_HEIGHT: number;
    static readonly STRETCH_ASPECT_EXPAND: number;
    static readonly StretchAspect: { readonly STRETCH_ASPECT_IGNORE: number; readonly STRETCH_ASPECT_KEEP: number; readonly STRETCH_ASPECT_KEEP_WIDTH: number; readonly STRETCH_ASPECT_KEEP_HEIGHT: number; readonly STRETCH_ASPECT_EXPAND: number };
    static readonly GroupCallFlags: { readonly GROUP_CALL_DEFAULT: number; readonly GROUP_CALL_REVERSE: number; readonly GROUP_CALL_REALTIME: number; readonly GROUP_CALL_UNIQUE: number };
    static readonly StretchMode: { readonly STRETCH_MODE_DISABLED: number; readonly STRETCH_MODE_2D: number; readonly STRETCH_MODE_VIEWPORT: number };
}

declare class SceneTreeTimer extends Reference {
    static new(): SceneTreeTimer;
    set_time_left(time: number): void;
    get_time_left(): number;
    time_left: number;
}

declare class JavaClassWrapper extends GodotObject {
    static new(): JavaClassWrapper;
    wrap(name: string): JavaClass;
}

declare class JNISingleton extends GodotObject {
    static new(): JNISingleton;
}

declare class JavaClass extends Reference {
    static new(): JavaClass;
}

declare class JavaScriptObject extends Reference {
    static new(): JavaScriptObject;
}

declare class JavaScript extends GodotObject {
    static new(): JavaScript;
    eval(code: string, use_global_execution_context?: boolean): any;
    get_interface(_interface: string): JavaScriptObject;
    create_callback(object: GodotObject, method: string): JavaScriptObject;
    create_object(object: string, ...args: any[]): any;
    download_buffer(buffer: Uint8Array, name: string, mime?: string): void;
    pwa_needs_update(): boolean;
    pwa_update(): number;
    force_fs_sync(): void;
}

declare class CSGShape extends GeometryInstance {
    static new(): CSGShape;
    _update_shape(): void;
    is_root_shape(): boolean;
    set_operation(operation: number): void;
    get_operation(): number;
    set_snap(snap: number): void;
    get_snap(): number;
    set_use_collision(operation: boolean): void;
    is_using_collision(): boolean;
    set_collision_layer(layer: number): void;
    get_collision_layer(): number;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_collision_mask_bit(bit: number, value: boolean): void;
    get_collision_mask_bit(bit: number): boolean;
    set_collision_layer_bit(bit: number, value: boolean): void;
    get_collision_layer_bit(bit: number): boolean;
    set_calculate_tangents(enabled: boolean): void;
    is_calculating_tangents(): boolean;
    get_meshes(): any[];
    operation: number;
    snap: number;
    calculate_tangents: boolean;
    use_collision: boolean;
    collision_layer: number;
    collision_mask: number;
    static readonly OPERATION_UNION: number;
    static readonly OPERATION_INTERSECTION: number;
    static readonly OPERATION_SUBTRACTION: number;
    static readonly Operation: { readonly OPERATION_UNION: number; readonly OPERATION_INTERSECTION: number; readonly OPERATION_SUBTRACTION: number };
}

declare class CSGPrimitive extends CSGShape {
    static new(): CSGPrimitive;
    set_invert_faces(invert_faces: boolean): void;
    is_inverting_faces(): boolean;
    invert_faces: boolean;
}

declare class CSGMesh extends CSGPrimitive {
    static new(): CSGMesh;
    set_mesh(mesh: Mesh): void;
    get_mesh(): Mesh;
    _mesh_changed(): void;
    set_material(material: Material): void;
    get_material(): Material;
    mesh: Mesh;
    material: GodotObject;
}

declare class CSGSphere extends CSGPrimitive {
    static new(): CSGSphere;
    set_radius(radius: number): void;
    get_radius(): number;
    set_radial_segments(radial_segments: number): void;
    get_radial_segments(): number;
    set_rings(rings: number): void;
    get_rings(): number;
    set_smooth_faces(smooth_faces: boolean): void;
    get_smooth_faces(): boolean;
    set_material(material: Material): void;
    get_material(): Material;
    radius: number;
    radial_segments: number;
    rings: number;
    smooth_faces: boolean;
    material: GodotObject;
}

declare class CSGBox extends CSGPrimitive {
    static new(): CSGBox;
    set_width(width: number): void;
    get_width(): number;
    set_height(height: number): void;
    get_height(): number;
    set_depth(depth: number): void;
    get_depth(): number;
    set_material(material: Material): void;
    get_material(): Material;
    width: number;
    height: number;
    depth: number;
    material: GodotObject;
}

declare class CSGCylinder extends CSGPrimitive {
    static new(): CSGCylinder;
    set_radius(radius: number): void;
    get_radius(): number;
    set_height(height: number): void;
    get_height(): number;
    set_sides(sides: number): void;
    get_sides(): number;
    set_cone(cone: boolean): void;
    is_cone(): boolean;
    set_material(material: Material): void;
    get_material(): Material;
    set_smooth_faces(smooth_faces: boolean): void;
    get_smooth_faces(): boolean;
    radius: number;
    height: number;
    sides: number;
    cone: boolean;
    smooth_faces: boolean;
    material: GodotObject;
}

declare class CSGTorus extends CSGPrimitive {
    static new(): CSGTorus;
    set_inner_radius(radius: number): void;
    get_inner_radius(): number;
    set_outer_radius(radius: number): void;
    get_outer_radius(): number;
    set_sides(sides: number): void;
    get_sides(): number;
    set_ring_sides(sides: number): void;
    get_ring_sides(): number;
    set_material(material: Material): void;
    get_material(): Material;
    set_smooth_faces(smooth_faces: boolean): void;
    get_smooth_faces(): boolean;
    inner_radius: number;
    outer_radius: number;
    sides: number;
    ring_sides: number;
    smooth_faces: boolean;
    material: GodotObject;
}

declare class CSGPolygon extends CSGPrimitive {
    static new(): CSGPolygon;
    set_polygon(polygon: Vector2[]): void;
    get_polygon(): Vector2[];
    set_mode(mode: number): void;
    get_mode(): number;
    set_depth(depth: number): void;
    get_depth(): number;
    set_spin_degrees(degrees: number): void;
    get_spin_degrees(): number;
    set_spin_sides(spin_sides: number): void;
    get_spin_sides(): number;
    set_path_node(path: NodePath | string): void;
    get_path_node(): NodePath;
    set_path_interval_type(interval_type: number): void;
    get_path_interval_type(): number;
    set_path_interval(path_interval: number): void;
    get_path_interval(): number;
    set_path_simplify_angle(degrees: number): void;
    get_path_simplify_angle(): number;
    set_path_rotation(path_rotation: number): void;
    get_path_rotation(): number;
    set_path_local(enable: boolean): void;
    is_path_local(): boolean;
    set_path_continuous_u(enable: boolean): void;
    is_path_continuous_u(): boolean;
    set_path_u_distance(distance: number): void;
    get_path_u_distance(): number;
    set_path_joined(enable: boolean): void;
    is_path_joined(): boolean;
    set_material(material: Material): void;
    get_material(): Material;
    set_smooth_faces(smooth_faces: boolean): void;
    get_smooth_faces(): boolean;
    _is_editable_3d_polygon(): boolean;
    _has_editable_3d_polygon_no_depth(): boolean;
    _path_exited(): void;
    _path_changed(): void;
    polygon: Vector2[];
    mode: number;
    depth: number;
    spin_degrees: number;
    spin_sides: number;
    path_node: NodePath | string;
    path_interval_type: number;
    path_interval: number;
    path_simplify_angle: number;
    path_rotation: number;
    path_local: boolean;
    path_continuous_u: boolean;
    path_u_distance: number;
    path_joined: boolean;
    smooth_faces: boolean;
    material: GodotObject;
    static readonly MODE_DEPTH: number;
    static readonly MODE_SPIN: number;
    static readonly MODE_PATH: number;
    static readonly PATH_ROTATION_POLYGON: number;
    static readonly PATH_ROTATION_PATH: number;
    static readonly PATH_ROTATION_PATH_FOLLOW: number;
    static readonly PATH_INTERVAL_DISTANCE: number;
    static readonly PATH_INTERVAL_SUBDIVIDE: number;
    static readonly PathIntervalType: { readonly PATH_INTERVAL_DISTANCE: number; readonly PATH_INTERVAL_SUBDIVIDE: number };
    static readonly PathRotation: { readonly PATH_ROTATION_POLYGON: number; readonly PATH_ROTATION_PATH: number; readonly PATH_ROTATION_PATH_FOLLOW: number };
    static readonly Mode: { readonly MODE_DEPTH: number; readonly MODE_SPIN: number; readonly MODE_PATH: number };
}

declare class CSGCombiner extends CSGShape {
    static new(): CSGCombiner;
}

declare class NetworkedMultiplayerENet extends NetworkedMultiplayerPeer {
    static new(): NetworkedMultiplayerENet;
    create_server(port: number, max_clients?: number, in_bandwidth?: number, out_bandwidth?: number): number;
    create_client(address: string, port: number, in_bandwidth?: number, out_bandwidth?: number, client_port?: number): number;
    close_connection(wait_usec?: number): void;
    disconnect_peer(id: number, now?: boolean): void;
    set_compression_mode(mode: number): void;
    get_compression_mode(): number;
    set_bind_ip(ip: string): void;
    set_dtls_enabled(enabled: boolean): void;
    is_dtls_enabled(): boolean;
    set_dtls_key(key: CryptoKey): void;
    set_dtls_certificate(certificate: X509Certificate): void;
    set_dtls_verify_enabled(enabled: boolean): void;
    is_dtls_verify_enabled(): boolean;
    set_dtls_hostname(hostname: string): void;
    get_dtls_hostname(): string;
    get_peer_address(id: number): string;
    get_peer_port(id: number): number;
    set_peer_timeout(id: number, timeout_limit: number, timeout_min: number, timeout_max: number): void;
    get_packet_channel(): number;
    get_last_packet_channel(): number;
    set_transfer_channel(channel: number): void;
    get_transfer_channel(): number;
    set_channel_count(channels: number): void;
    get_channel_count(): number;
    set_always_ordered(ordered: boolean): void;
    is_always_ordered(): boolean;
    set_server_relay_enabled(enabled: boolean): void;
    is_server_relay_enabled(): boolean;
    compression_mode: number;
    transfer_channel: number;
    channel_count: number;
    always_ordered: boolean;
    server_relay: boolean;
    dtls_verify: boolean;
    dtls_hostname: string;
    use_dtls: boolean;
    static readonly COMPRESS_NONE: number;
    static readonly COMPRESS_RANGE_CODER: number;
    static readonly COMPRESS_FASTLZ: number;
    static readonly COMPRESS_ZLIB: number;
    static readonly COMPRESS_ZSTD: number;
    static readonly CompressionMode: { readonly COMPRESS_NONE: number; readonly COMPRESS_RANGE_CODER: number; readonly COMPRESS_FASTLZ: number; readonly COMPRESS_ZLIB: number; readonly COMPRESS_ZSTD: number };
}

declare class GDNativeLibrary extends Resource {
    static new(): GDNativeLibrary;
    get_config_file(): ConfigFile;
    set_config_file(config_file: ConfigFile): void;
    get_current_library_path(): string;
    get_current_dependencies(): string[];
    should_load_once(): boolean;
    is_singleton(): boolean;
    get_symbol_prefix(): string;
    is_reloadable(): boolean;
    set_load_once(load_once: boolean): void;
    set_singleton(singleton: boolean): void;
    set_symbol_prefix(symbol_prefix: string): void;
    set_reloadable(reloadable: boolean): void;
    config_file: ConfigFile;
    load_once: boolean;
    singleton: boolean;
    symbol_prefix: string;
    reloadable: boolean;
}

declare class GDNative extends Reference {
    static new(): GDNative;
    set_library(library: GDNativeLibrary): void;
    get_library(): GDNativeLibrary;
    initialize(): boolean;
    terminate(): boolean;
    call_native(calling_type: string, procedure_name: string, arguments: any[]): any;
    library: GDNativeLibrary;
}

declare class MultiplayerPeerGDNative extends NetworkedMultiplayerPeer {
    static new(): MultiplayerPeerGDNative;
}

declare class PacketPeerGDNative extends PacketPeer {
    static new(): PacketPeerGDNative;
}

declare class StreamPeerGDNative extends StreamPeer {
    static new(): StreamPeerGDNative;
}

declare class ARVRInterfaceGDNative extends ARVRInterface {
    static new(): ARVRInterfaceGDNative;
}

declare class NativeScript extends Script {
    static new(): NativeScript;
    set_class_name(class_name: string): void;
    get_class_name(): string;
    set_library(library: GDNativeLibrary): void;
    get_library(): GDNativeLibrary;
    set_script_class_name(class_name: string): void;
    get_script_class_name(): string;
    set_script_class_icon_path(icon_path: string): void;
    get_script_class_icon_path(): string;
    get_class_documentation(): string;
    get_method_documentation(method: string): string;
    get_signal_documentation(signal_name: string): string;
    get_property_documentation(path: string): string;
    new(...args: any[]): any;
    class_name: string;
    library: GDNativeLibrary;
    script_class_name: string;
    script_class_icon_path: string;
}

declare class PluginScript extends Script {
    static new(): PluginScript;
    new(...args: any[]): any;
}

declare class VideoStreamGDNative extends VideoStream {
    static new(): VideoStreamGDNative;
    set_file(file: string): void;
    get_file(): string;
    file: string;
}

declare class GDScript extends Script {
    static new(): GDScript;
    new(...args: any[]): any;
    get_as_byte_code(): Uint8Array;
}

declare class GDScriptFunctionState extends Reference {
    static new(): GDScriptFunctionState;
    resume(arg?: any): any;
    is_valid(extended_check?: boolean): boolean;
    _signal_callback(...args: any[]): any;
}

declare class GridMap extends Spatial {
    static new(): GridMap;
    set_collision_layer(layer: number): void;
    get_collision_layer(): number;
    set_collision_mask(mask: number): void;
    get_collision_mask(): number;
    set_collision_mask_bit(bit: number, value: boolean): void;
    get_collision_mask_bit(bit: number): boolean;
    set_collision_layer_bit(bit: number, value: boolean): void;
    get_collision_layer_bit(bit: number): boolean;
    set_physics_material(material: PhysicsMaterial): void;
    get_physics_material(): PhysicsMaterial;
    set_bake_navigation(bake_navigation: boolean): void;
    is_baking_navigation(): boolean;
    set_navigation_layers(navigation_layers: number): void;
    get_navigation_layers(): number;
    set_mesh_library(mesh_library: MeshLibrary): void;
    get_mesh_library(): MeshLibrary;
    set_cell_size(size: Vector3): void;
    get_cell_size(): Vector3;
    set_cell_scale(scale: number): void;
    get_cell_scale(): number;
    set_octant_size(size: number): void;
    get_octant_size(): number;
    set_cell_item(x: number, y: number, z: number, item: number, orientation?: number): void;
    get_cell_item(x: number, y: number, z: number): number;
    get_cell_item_orientation(x: number, y: number, z: number): number;
    world_to_map(pos: Vector3): Vector3;
    map_to_world(x: number, y: number, z: number): Vector3;
    _update_octants_callback(): void;
    resource_changed(resource: Resource): void;
    set_center_x(enable: boolean): void;
    get_center_x(): boolean;
    set_center_y(enable: boolean): void;
    get_center_y(): boolean;
    set_center_z(enable: boolean): void;
    get_center_z(): boolean;
    set_clip(enabled: boolean, clipabove?: boolean, floor?: number, axis?: number): void;
    clear(): void;
    get_used_cells(): any[];
    get_used_cells_by_item(item: number): any[];
    get_meshes(): any[];
    get_bake_meshes(): any[];
    get_bake_mesh_instance(idx: number): RID;
    clear_baked_meshes(): void;
    make_baked_meshes(gen_lightmap_uv?: boolean, lightmap_uv_texel_size?: number): void;
    set_use_in_baked_light(use_in_baked_light: boolean): void;
    get_use_in_baked_light(): boolean;
    mesh_library: MeshLibrary;
    physics_material: PhysicsMaterial;
    use_in_baked_light: boolean;
    cell_size: Vector3;
    cell_octant_size: number;
    cell_center_x: boolean;
    cell_center_y: boolean;
    cell_center_z: boolean;
    cell_scale: number;
    collision_layer: number;
    collision_mask: number;
    bake_navigation: boolean;
    navigation_layers: number;
    static readonly INVALID_CELL_ITEM: number;
}

declare class JSScript extends Script {
    static new(): JSScript;
    new(...args: any[]): any;
}

declare class TSScript extends JSScript {
    static new(): TSScript;
}

declare class JSONRPC extends GodotObject {
    static new(): JSONRPC;
    set_scope(scope: string, target: GodotObject): void;
    process_action(action: any, recurse?: boolean): any;
    process_string(action: string): string;
    make_request(method: string, params: any, id: any): Record<string, any>;
    make_response(result: any, id: any): Record<string, any>;
    make_notification(method: string, params: any): Record<string, any>;
    make_response_error(code: number, message: string, id?: any): Record<string, any>;
    static readonly PARSE_ERROR: number;
    static readonly INVALID_REQUEST: number;
    static readonly METHOD_NOT_FOUND: number;
    static readonly INVALID_PARAMS: number;
    static readonly INTERNAL_ERROR: number;
    static readonly ErrorCode: { readonly PARSE_ERROR: number; readonly INVALID_REQUEST: number; readonly METHOD_NOT_FOUND: number; readonly INVALID_PARAMS: number; readonly INTERNAL_ERROR: number };
}

declare class AudioStreamMP3 extends AudioStream {
    static new(): AudioStreamMP3;
    set_data(data: Uint8Array): void;
    get_data(): Uint8Array;
    set_loop(enable: boolean): void;
    has_loop(): boolean;
    set_loop_offset(seconds: number): void;
    get_loop_offset(): number;
    data: Uint8Array;
    loop: boolean;
    loop_offset: number;
}

declare class MobileVRInterface extends ARVRInterface {
    static new(): MobileVRInterface;
    set_eye_height(eye_height: number): void;
    get_eye_height(): number;
    set_iod(iod: number): void;
    get_iod(): number;
    set_display_width(display_width: number): void;
    get_display_width(): number;
    set_display_to_lens(display_to_lens: number): void;
    get_display_to_lens(): number;
    set_oversample(oversample: number): void;
    get_oversample(): number;
    set_k1(k: number): void;
    get_k1(): number;
    set_k2(k: number): void;
    get_k2(): number;
    eye_height: number;
    iod: number;
    display_width: number;
    display_to_lens: number;
    oversample: number;
    k1: number;
    k2: number;
}

declare class NavigationMeshGenerator extends GodotObject {
    static new(): NavigationMeshGenerator;
    bake(nav_mesh: NavigationMesh, root_node: Node): void;
    clear(nav_mesh: NavigationMesh): void;
}

declare class OpenSimplexNoise extends Resource {
    static new(): OpenSimplexNoise;
    get_seed(): number;
    set_seed(seed: number): void;
    set_octaves(octave_count: number): void;
    get_octaves(): number;
    set_period(period: number): void;
    get_period(): number;
    set_persistence(persistence: number): void;
    get_persistence(): number;
    set_lacunarity(lacunarity: number): void;
    get_lacunarity(): number;
    get_image(width: number, height: number, noise_offset?: Vector2): Image;
    get_seamless_image(size: number): Image;
    get_noise_1d(x: number): number;
    get_noise_2d(x: number, y: number): number;
    get_noise_3d(x: number, y: number, z: number): number;
    get_noise_4d(x: number, y: number, z: number, w: number): number;
    get_noise_2dv(pos: Vector2): number;
    get_noise_3dv(pos: Vector3): number;
    seed: number;
    octaves: number;
    period: number;
    persistence: number;
    lacunarity: number;
}

declare class NoiseTexture extends Texture {
    static new(): NoiseTexture;
    set_width(width: number): void;
    set_height(height: number): void;
    set_noise(noise: OpenSimplexNoise): void;
    get_noise(): OpenSimplexNoise;
    set_noise_offset(noise_offset: Vector2): void;
    get_noise_offset(): Vector2;
    set_seamless(seamless: boolean): void;
    get_seamless(): boolean;
    set_as_normalmap(as_normalmap: boolean): void;
    is_normalmap(): boolean;
    set_bump_strength(bump_strength: number): void;
    get_bump_strength(): number;
    _update_texture(): void;
    _queue_update(): void;
    _generate_texture(): Image;
    _thread_done(image: Image): void;
    width: number;
    height: number;
    seamless: boolean;
    as_normalmap: boolean;
    bump_strength: number;
    noise: OpenSimplexNoise;
    noise_offset: Vector2;
}

declare class RegExMatch extends Reference {
    static new(): RegExMatch;
    get_subject(): string;
    get_group_count(): number;
    get_names(): Record<string, any>;
    get_strings(): any[];
    get_string(name?: any): string;
    get_start(name?: any): number;
    get_end(name?: any): number;
    subject: string;
    names: Record<string, any>;
    strings: any[];
}

declare class RegEx extends Reference {
    static new(): RegEx;
    clear(): void;
    compile(pattern: string): number;
    search(subject: string, offset?: number, end?: number): RegExMatch;
    search_all(subject: string, offset?: number, end?: number): any[];
    sub(subject: string, replacement: string, all?: boolean, offset?: number, end?: number): string;
    is_valid(): boolean;
    get_pattern(): string;
    get_group_count(): number;
    get_names(): any[];
}

declare class AudioStreamOGGVorbis extends AudioStream {
    static new(): AudioStreamOGGVorbis;
    set_data(data: Uint8Array): void;
    get_data(): Uint8Array;
    set_loop(enable: boolean): void;
    has_loop(): boolean;
    set_loop_offset(seconds: number): void;
    get_loop_offset(): number;
    data: Uint8Array;
    loop: boolean;
    loop_offset: number;
}

declare class VideoStreamTheora extends VideoStream {
    static new(): VideoStreamTheora;
    set_file(file: string): void;
    get_file(): string;
    file: string;
}

declare class UPNP extends Reference {
    static new(): UPNP;
    get_device_count(): number;
    get_device(index: number): UPNPDevice;
    add_device(device: UPNPDevice): void;
    set_device(index: number, device: UPNPDevice): void;
    remove_device(index: number): void;
    clear_devices(): void;
    get_gateway(): UPNPDevice;
    discover(timeout?: number, ttl?: number, device_filter?: string): number;
    query_external_address(): string;
    add_port_mapping(port: number, port_internal?: number, desc?: string, proto?: string, duration?: number): number;
    delete_port_mapping(port: number, proto?: string): number;
    set_discover_multicast_if(m_if: string): void;
    get_discover_multicast_if(): string;
    set_discover_local_port(port: number): void;
    get_discover_local_port(): number;
    set_discover_ipv6(ipv6: boolean): void;
    is_discover_ipv6(): boolean;
    discover_multicast_if: string;
    discover_local_port: number;
    discover_ipv6: boolean;
    static readonly UPNP_RESULT_SUCCESS: number;
    static readonly UPNP_RESULT_NOT_AUTHORIZED: number;
    static readonly UPNP_RESULT_PORT_MAPPING_NOT_FOUND: number;
    static readonly UPNP_RESULT_INCONSISTENT_PARAMETERS: number;
    static readonly UPNP_RESULT_NO_SUCH_ENTRY_IN_ARRAY: number;
    static readonly UPNP_RESULT_ACTION_FAILED: number;
    static readonly UPNP_RESULT_SRC_IP_WILDCARD_NOT_PERMITTED: number;
    static readonly UPNP_RESULT_EXT_PORT_WILDCARD_NOT_PERMITTED: number;
    static readonly UPNP_RESULT_INT_PORT_WILDCARD_NOT_PERMITTED: number;
    static readonly UPNP_RESULT_REMOTE_HOST_MUST_BE_WILDCARD: number;
    static readonly UPNP_RESULT_EXT_PORT_MUST_BE_WILDCARD: number;
    static readonly UPNP_RESULT_NO_PORT_MAPS_AVAILABLE: number;
    static readonly UPNP_RESULT_CONFLICT_WITH_OTHER_MECHANISM: number;
    static readonly UPNP_RESULT_CONFLICT_WITH_OTHER_MAPPING: number;
    static readonly UPNP_RESULT_SAME_PORT_VALUES_REQUIRED: number;
    static readonly UPNP_RESULT_ONLY_PERMANENT_LEASE_SUPPORTED: number;
    static readonly UPNP_RESULT_INVALID_GATEWAY: number;
    static readonly UPNP_RESULT_INVALID_PORT: number;
    static readonly UPNP_RESULT_INVALID_PROTOCOL: number;
    static readonly UPNP_RESULT_INVALID_DURATION: number;
    static readonly UPNP_RESULT_INVALID_ARGS: number;
    static readonly UPNP_RESULT_INVALID_RESPONSE: number;
    static readonly UPNP_RESULT_INVALID_PARAM: number;
    static readonly UPNP_RESULT_HTTP_ERROR: number;
    static readonly UPNP_RESULT_SOCKET_ERROR: number;
    static readonly UPNP_RESULT_MEM_ALLOC_ERROR: number;
    static readonly UPNP_RESULT_NO_GATEWAY: number;
    static readonly UPNP_RESULT_NO_DEVICES: number;
    static readonly UPNP_RESULT_UNKNOWN_ERROR: number;
    static readonly UPNPResult: { readonly UPNP_RESULT_SUCCESS: number; readonly UPNP_RESULT_NOT_AUTHORIZED: number; readonly UPNP_RESULT_PORT_MAPPING_NOT_FOUND: number; readonly UPNP_RESULT_INCONSISTENT_PARAMETERS: number; readonly UPNP_RESULT_NO_SUCH_ENTRY_IN_ARRAY: number; readonly UPNP_RESULT_ACTION_FAILED: number; readonly UPNP_RESULT_SRC_IP_WILDCARD_NOT_PERMITTED: number; readonly UPNP_RESULT_EXT_PORT_WILDCARD_NOT_PERMITTED: number; readonly UPNP_RESULT_INT_PORT_WILDCARD_NOT_PERMITTED: number; readonly UPNP_RESULT_REMOTE_HOST_MUST_BE_WILDCARD: number; readonly UPNP_RESULT_EXT_PORT_MUST_BE_WILDCARD: number; readonly UPNP_RESULT_NO_PORT_MAPS_AVAILABLE: number; readonly UPNP_RESULT_CONFLICT_WITH_OTHER_MECHANISM: number; readonly UPNP_RESULT_CONFLICT_WITH_OTHER_MAPPING: number; readonly UPNP_RESULT_SAME_PORT_VALUES_REQUIRED: number; readonly UPNP_RESULT_ONLY_PERMANENT_LEASE_SUPPORTED: number; readonly UPNP_RESULT_INVALID_GATEWAY: number; readonly UPNP_RESULT_INVALID_PORT: number; readonly UPNP_RESULT_INVALID_PROTOCOL: number; readonly UPNP_RESULT_INVALID_DURATION: number; readonly UPNP_RESULT_INVALID_ARGS: number; readonly UPNP_RESULT_INVALID_RESPONSE: number; readonly UPNP_RESULT_INVALID_PARAM: number; readonly UPNP_RESULT_HTTP_ERROR: number; readonly UPNP_RESULT_SOCKET_ERROR: number; readonly UPNP_RESULT_MEM_ALLOC_ERROR: number; readonly UPNP_RESULT_NO_GATEWAY: number; readonly UPNP_RESULT_NO_DEVICES: number; readonly UPNP_RESULT_UNKNOWN_ERROR: number };
}

declare class UPNPDevice extends Reference {
    static new(): UPNPDevice;
    is_valid_gateway(): boolean;
    query_external_address(): string;
    add_port_mapping(port: number, port_internal?: number, desc?: string, proto?: string, duration?: number): number;
    delete_port_mapping(port: number, proto?: string): number;
    set_description_url(url: string): void;
    get_description_url(): string;
    set_service_type(type: string): void;
    get_service_type(): string;
    set_igd_control_url(url: string): void;
    get_igd_control_url(): string;
    set_igd_service_type(type: string): void;
    get_igd_service_type(): string;
    set_igd_our_addr(addr: string): void;
    get_igd_our_addr(): string;
    set_igd_status(status: number): void;
    get_igd_status(): number;
    description_url: string;
    service_type: string;
    igd_control_url: string;
    igd_service_type: string;
    igd_our_addr: string;
    igd_status: number;
    static readonly IGD_STATUS_OK: number;
    static readonly IGD_STATUS_HTTP_ERROR: number;
    static readonly IGD_STATUS_HTTP_EMPTY: number;
    static readonly IGD_STATUS_NO_URLS: number;
    static readonly IGD_STATUS_NO_IGD: number;
    static readonly IGD_STATUS_DISCONNECTED: number;
    static readonly IGD_STATUS_UNKNOWN_DEVICE: number;
    static readonly IGD_STATUS_INVALID_CONTROL: number;
    static readonly IGD_STATUS_MALLOC_ERROR: number;
    static readonly IGD_STATUS_UNKNOWN_ERROR: number;
    static readonly IGDStatus: { readonly IGD_STATUS_OK: number; readonly IGD_STATUS_HTTP_ERROR: number; readonly IGD_STATUS_HTTP_EMPTY: number; readonly IGD_STATUS_NO_URLS: number; readonly IGD_STATUS_NO_IGD: number; readonly IGD_STATUS_DISCONNECTED: number; readonly IGD_STATUS_UNKNOWN_DEVICE: number; readonly IGD_STATUS_INVALID_CONTROL: number; readonly IGD_STATUS_MALLOC_ERROR: number; readonly IGD_STATUS_UNKNOWN_ERROR: number };
}

declare class VisualScript extends Script {
    static new(): VisualScript;
    _node_ports_changed(arg0: number): void;
    add_function(name: string): void;
    has_function(name: string): boolean;
    remove_function(name: string): void;
    rename_function(name: string, new_name: string): void;
    set_function_scroll(name: string, ofs: Vector2): void;
    get_function_scroll(name: string): Vector2;
    add_node(func: string, id: number, node: VisualScriptNode, position?: Vector2): void;
    remove_node(func: string, id: number): void;
    get_function_node_id(name: string): number;
    get_node(func: string, id: number): VisualScriptNode;
    has_node(func: string, id: number): boolean;
    set_node_position(func: string, id: number, position: Vector2): void;
    get_node_position(func: string, id: number): Vector2;
    sequence_connect(func: string, from_node: number, from_output: number, to_node: number): void;
    sequence_disconnect(func: string, from_node: number, from_output: number, to_node: number): void;
    has_sequence_connection(func: string, from_node: number, from_output: number, to_node: number): boolean;
    data_connect(func: string, from_node: number, from_port: number, to_node: number, to_port: number): void;
    data_disconnect(func: string, from_node: number, from_port: number, to_node: number, to_port: number): void;
    has_data_connection(func: string, from_node: number, from_port: number, to_node: number, to_port: number): boolean;
    add_variable(name: string, default_value?: any, _export?: boolean): void;
    has_variable(name: string): boolean;
    remove_variable(name: string): void;
    set_variable_default_value(name: string, value: any): void;
    get_variable_default_value(name: string): any;
    set_variable_info(name: string, value: Record<string, any>): void;
    get_variable_info(name: string): Record<string, any>;
    set_variable_export(name: string, enable: boolean): void;
    get_variable_export(name: string): boolean;
    rename_variable(name: string, new_name: string): void;
    add_custom_signal(name: string): void;
    has_custom_signal(name: string): boolean;
    custom_signal_add_argument(name: string, type: number, argname: string, index?: number): void;
    custom_signal_set_argument_type(name: string, argidx: number, type: number): void;
    custom_signal_get_argument_type(name: string, argidx: number): number;
    custom_signal_set_argument_name(name: string, argidx: number, argname: string): void;
    custom_signal_get_argument_name(name: string, argidx: number): string;
    custom_signal_remove_argument(name: string, argidx: number): void;
    custom_signal_get_argument_count(name: string): number;
    custom_signal_swap_argument(name: string, argidx: number, withidx: number): void;
    remove_custom_signal(name: string): void;
    rename_custom_signal(name: string, new_name: string): void;
    set_instance_base_type(type: string): void;
    _set_data(data: Record<string, any>): void;
    _get_data(): Record<string, any>;
    data: Record<string, any>;
}

declare class VisualScriptNode extends Resource {
    static new(): VisualScriptNode;
    get_visual_script(): VisualScript;
    set_default_input_value(port_idx: number, value: any): void;
    get_default_input_value(port_idx: number): any;
    ports_changed_notify(): void;
    _set_default_input_values(values: any[]): void;
    _get_default_input_values(): any[];
    _default_input_values: any[];
}

declare class VisualScriptFunctionState extends Reference {
    static new(): VisualScriptFunctionState;
    connect_to_signal(obj: GodotObject, signals: string, args: any[]): void;
    resume(args?: any[]): any;
    is_valid(): boolean;
    _signal_callback(...args: any[]): any;
}

declare class VisualScriptFunction extends VisualScriptNode {
    static new(): VisualScriptFunction;
}

declare class VisualScriptLists extends VisualScriptNode {
    static new(): VisualScriptLists;
    add_input_data_port(type: number, name: string, index: number): void;
    set_input_data_port_name(index: number, name: string): void;
    set_input_data_port_type(index: number, type: number): void;
    remove_input_data_port(index: number): void;
    add_output_data_port(type: number, name: string, index: number): void;
    set_output_data_port_name(index: number, name: string): void;
    set_output_data_port_type(index: number, type: number): void;
    remove_output_data_port(index: number): void;
}

declare class VisualScriptComposeArray extends VisualScriptLists {
    static new(): VisualScriptComposeArray;
}

declare class VisualScriptOperator extends VisualScriptNode {
    static new(): VisualScriptOperator;
    set_operator(op: number): void;
    get_operator(): number;
    set_typed(type: number): void;
    get_typed(): number;
    operator: number;
    type: number;
}

declare class VisualScriptVariableSet extends VisualScriptNode {
    static new(): VisualScriptVariableSet;
    set_variable(name: string): void;
    get_variable(): string;
    var_name: string;
}

declare class VisualScriptVariableGet extends VisualScriptNode {
    static new(): VisualScriptVariableGet;
    set_variable(name: string): void;
    get_variable(): string;
    var_name: string;
}

declare class VisualScriptConstant extends VisualScriptNode {
    static new(): VisualScriptConstant;
    set_constant_type(type: number): void;
    get_constant_type(): number;
    set_constant_value(value: any): void;
    get_constant_value(): any;
    type: number;
    value: any;
}

declare class VisualScriptIndexGet extends VisualScriptNode {
    static new(): VisualScriptIndexGet;
}

declare class VisualScriptIndexSet extends VisualScriptNode {
    static new(): VisualScriptIndexSet;
}

declare class VisualScriptGlobalConstant extends VisualScriptNode {
    static new(): VisualScriptGlobalConstant;
    set_global_constant(index: number): void;
    get_global_constant(): number;
    constant: number;
}

declare class VisualScriptClassConstant extends VisualScriptNode {
    static new(): VisualScriptClassConstant;
    set_class_constant(name: string): void;
    get_class_constant(): string;
    set_base_type(name: string): void;
    get_base_type(): string;
    base_type: string;
    constant: string;
}

declare class VisualScriptMathConstant extends VisualScriptNode {
    static new(): VisualScriptMathConstant;
    set_math_constant(which: number): void;
    get_math_constant(): number;
    constant: number;
    static readonly MATH_CONSTANT_ONE: number;
    static readonly MATH_CONSTANT_PI: number;
    static readonly MATH_CONSTANT_HALF_PI: number;
    static readonly MATH_CONSTANT_TAU: number;
    static readonly MATH_CONSTANT_E: number;
    static readonly MATH_CONSTANT_SQRT2: number;
    static readonly MATH_CONSTANT_INF: number;
    static readonly MATH_CONSTANT_NAN: number;
    static readonly MATH_CONSTANT_MAX: number;
    static readonly MathConstant: { readonly MATH_CONSTANT_ONE: number; readonly MATH_CONSTANT_PI: number; readonly MATH_CONSTANT_HALF_PI: number; readonly MATH_CONSTANT_TAU: number; readonly MATH_CONSTANT_E: number; readonly MATH_CONSTANT_SQRT2: number; readonly MATH_CONSTANT_INF: number; readonly MATH_CONSTANT_NAN: number; readonly MATH_CONSTANT_MAX: number };
}

declare class VisualScriptBasicTypeConstant extends VisualScriptNode {
    static new(): VisualScriptBasicTypeConstant;
    set_basic_type(name: number): void;
    get_basic_type(): number;
    set_basic_type_constant(name: string): void;
    get_basic_type_constant(): string;
    basic_type: number;
    constant: string;
}

declare class VisualScriptEngineSingleton extends VisualScriptNode {
    static new(): VisualScriptEngineSingleton;
    set_singleton(name: string): void;
    get_singleton(): string;
    constant: string;
}

declare class VisualScriptSceneNode extends VisualScriptNode {
    static new(): VisualScriptSceneNode;
    set_node_path(path: NodePath | string): void;
    get_node_path(): NodePath;
    node_path: NodePath | string;
}

declare class VisualScriptSceneTree extends VisualScriptNode {
    static new(): VisualScriptSceneTree;
}

declare class VisualScriptResourcePath extends VisualScriptNode {
    static new(): VisualScriptResourcePath;
    set_resource_path(path: string): void;
    get_resource_path(): string;
    path: string;
}

declare class VisualScriptSelf extends VisualScriptNode {
    static new(): VisualScriptSelf;
}

declare class VisualScriptCustomNode extends VisualScriptNode {
    static new(): VisualScriptCustomNode;
    _script_changed(): void;
    static readonly START_MODE_BEGIN_SEQUENCE: number;
    static readonly START_MODE_CONTINUE_SEQUENCE: number;
    static readonly START_MODE_RESUME_YIELD: number;
    static readonly STEP_PUSH_STACK_BIT: number;
    static readonly STEP_GO_BACK_BIT: number;
    static readonly STEP_NO_ADVANCE_BIT: number;
    static readonly STEP_EXIT_FUNCTION_BIT: number;
    static readonly STEP_YIELD_BIT: number;
    static readonly StartMode: { readonly START_MODE_BEGIN_SEQUENCE: number; readonly START_MODE_CONTINUE_SEQUENCE: number; readonly START_MODE_RESUME_YIELD: number };
}

declare class VisualScriptSubCall extends VisualScriptNode {
    static new(): VisualScriptSubCall;
}

declare class VisualScriptComment extends VisualScriptNode {
    static new(): VisualScriptComment;
    set_title(title: string): void;
    get_title(): string;
    set_description(description: string): void;
    get_description(): string;
    set_size(size: Vector2): void;
    get_size(): Vector2;
    title: string;
    description: string;
    size: Vector2;
}

declare class VisualScriptConstructor extends VisualScriptNode {
    static new(): VisualScriptConstructor;
    set_constructor_type(type: number): void;
    get_constructor_type(): number;
    set_constructor(constructor: Record<string, any>): void;
    get_constructor(): Record<string, any>;
    type: number;
    constructor: Record<string, any>;
}

declare class VisualScriptLocalVar extends VisualScriptNode {
    static new(): VisualScriptLocalVar;
    set_var_name(name: string): void;
    get_var_name(): string;
    set_var_type(type: number): void;
    get_var_type(): number;
    var_name: string;
    type: number;
}

declare class VisualScriptLocalVarSet extends VisualScriptNode {
    static new(): VisualScriptLocalVarSet;
    set_var_name(name: string): void;
    get_var_name(): string;
    set_var_type(type: number): void;
    get_var_type(): number;
    var_name: string;
    type: number;
}

declare class VisualScriptInputAction extends VisualScriptNode {
    static new(): VisualScriptInputAction;
    set_action_name(name: string): void;
    get_action_name(): string;
    set_action_mode(mode: number): void;
    get_action_mode(): number;
    action: string;
    mode: number;
    static readonly MODE_PRESSED: number;
    static readonly MODE_RELEASED: number;
    static readonly MODE_JUST_PRESSED: number;
    static readonly MODE_JUST_RELEASED: number;
    static readonly Mode: { readonly MODE_PRESSED: number; readonly MODE_RELEASED: number; readonly MODE_JUST_PRESSED: number; readonly MODE_JUST_RELEASED: number };
}

declare class VisualScriptDeconstruct extends VisualScriptNode {
    static new(): VisualScriptDeconstruct;
    set_deconstruct_type(type: number): void;
    get_deconstruct_type(): number;
    _set_elem_cache(_cache: any[]): void;
    _get_elem_cache(): any[];
    type: number;
    elem_cache: any[];
}

declare class VisualScriptPreload extends VisualScriptNode {
    static new(): VisualScriptPreload;
    set_preload(resource: Resource): void;
    get_preload(): Resource;
    resource: Resource;
}

declare class VisualScriptTypeCast extends VisualScriptNode {
    static new(): VisualScriptTypeCast;
    set_base_type(type: string): void;
    get_base_type(): string;
    set_base_script(path: string): void;
    get_base_script(): string;
    base_type: string;
    base_script: string;
}

declare class VisualScriptFunctionCall extends VisualScriptNode {
    static new(): VisualScriptFunctionCall;
    set_base_type(base_type: string): void;
    get_base_type(): string;
    set_base_script(base_script: string): void;
    get_base_script(): string;
    set_basic_type(basic_type: number): void;
    get_basic_type(): number;
    set_singleton(singleton: string): void;
    get_singleton(): string;
    set_function(_function: string): void;
    get_function(): string;
    set_call_mode(mode: number): void;
    get_call_mode(): number;
    set_base_path(base_path: NodePath | string): void;
    get_base_path(): NodePath;
    set_use_default_args(amount: number): void;
    get_use_default_args(): number;
    _set_argument_cache(argument_cache: Record<string, any>): void;
    _get_argument_cache(): Record<string, any>;
    set_rpc_call_mode(mode: number): void;
    get_rpc_call_mode(): number;
    set_validate(enable: boolean): void;
    get_validate(): boolean;
    call_mode: number;
    base_type: string;
    base_script: string;
    singleton: string;
    basic_type: number;
    node_path: NodePath | string;
    argument_cache: Record<string, any>;
    _function: string;
    use_default_args: number;
    validate: boolean;
    rpc_call_mode: number;
    static readonly CALL_MODE_SELF: number;
    static readonly CALL_MODE_NODE_PATH: number;
    static readonly CALL_MODE_INSTANCE: number;
    static readonly CALL_MODE_BASIC_TYPE: number;
    static readonly CALL_MODE_SINGLETON: number;
    static readonly RPC_DISABLED: number;
    static readonly RPC_RELIABLE: number;
    static readonly RPC_UNRELIABLE: number;
    static readonly RPC_RELIABLE_TO_ID: number;
    static readonly RPC_UNRELIABLE_TO_ID: number;
    static readonly RPCCallMode: { readonly RPC_DISABLED: number; readonly RPC_RELIABLE: number; readonly RPC_UNRELIABLE: number; readonly RPC_RELIABLE_TO_ID: number; readonly RPC_UNRELIABLE_TO_ID: number };
    static readonly CallMode: { readonly CALL_MODE_SELF: number; readonly CALL_MODE_NODE_PATH: number; readonly CALL_MODE_INSTANCE: number; readonly CALL_MODE_BASIC_TYPE: number; readonly CALL_MODE_SINGLETON: number };
}

declare class VisualScriptPropertySet extends VisualScriptNode {
    static new(): VisualScriptPropertySet;
    set_base_type(base_type: string): void;
    get_base_type(): string;
    set_base_script(base_script: string): void;
    get_base_script(): string;
    set_basic_type(basic_type: number): void;
    get_basic_type(): number;
    _set_type_cache(type_cache: Record<string, any>): void;
    _get_type_cache(): Record<string, any>;
    set_property(property: string): void;
    get_property(): string;
    set_call_mode(mode: number): void;
    get_call_mode(): number;
    set_base_path(base_path: NodePath | string): void;
    get_base_path(): NodePath;
    set_index(index: string): void;
    get_index(): string;
    set_assign_op(assign_op: number): void;
    get_assign_op(): number;
    set_mode: number;
    base_type: string;
    base_script: string;
    type_cache: number;
    basic_type: number;
    node_path: NodePath | string;
    property: string;
    index: string;
    assign_op: number;
    static readonly CALL_MODE_SELF: number;
    static readonly CALL_MODE_NODE_PATH: number;
    static readonly CALL_MODE_INSTANCE: number;
    static readonly CALL_MODE_BASIC_TYPE: number;
    static readonly ASSIGN_OP_NONE: number;
    static readonly ASSIGN_OP_ADD: number;
    static readonly ASSIGN_OP_SUB: number;
    static readonly ASSIGN_OP_MUL: number;
    static readonly ASSIGN_OP_DIV: number;
    static readonly ASSIGN_OP_MOD: number;
    static readonly ASSIGN_OP_SHIFT_LEFT: number;
    static readonly ASSIGN_OP_SHIFT_RIGHT: number;
    static readonly ASSIGN_OP_BIT_AND: number;
    static readonly ASSIGN_OP_BIT_OR: number;
    static readonly ASSIGN_OP_BIT_XOR: number;
    static readonly AssignOp: { readonly ASSIGN_OP_NONE: number; readonly ASSIGN_OP_ADD: number; readonly ASSIGN_OP_SUB: number; readonly ASSIGN_OP_MUL: number; readonly ASSIGN_OP_DIV: number; readonly ASSIGN_OP_MOD: number; readonly ASSIGN_OP_SHIFT_LEFT: number; readonly ASSIGN_OP_SHIFT_RIGHT: number; readonly ASSIGN_OP_BIT_AND: number; readonly ASSIGN_OP_BIT_OR: number; readonly ASSIGN_OP_BIT_XOR: number };
    static readonly CallMode: { readonly CALL_MODE_SELF: number; readonly CALL_MODE_NODE_PATH: number; readonly CALL_MODE_INSTANCE: number; readonly CALL_MODE_BASIC_TYPE: number };
}

declare class VisualScriptPropertyGet extends VisualScriptNode {
    static new(): VisualScriptPropertyGet;
    set_base_type(base_type: string): void;
    get_base_type(): string;
    set_base_script(base_script: string): void;
    get_base_script(): string;
    set_basic_type(basic_type: number): void;
    get_basic_type(): number;
    _set_type_cache(type_cache: number): void;
    _get_type_cache(): number;
    set_property(property: string): void;
    get_property(): string;
    set_call_mode(mode: number): void;
    get_call_mode(): number;
    set_base_path(base_path: NodePath | string): void;
    get_base_path(): NodePath;
    set_index(index: string): void;
    get_index(): string;
    set_mode: number;
    base_type: string;
    base_script: string;
    type_cache: number;
    basic_type: number;
    node_path: NodePath | string;
    property: string;
    index: string;
    static readonly CALL_MODE_SELF: number;
    static readonly CALL_MODE_NODE_PATH: number;
    static readonly CALL_MODE_INSTANCE: number;
    static readonly CALL_MODE_BASIC_TYPE: number;
    static readonly CallMode: { readonly CALL_MODE_SELF: number; readonly CALL_MODE_NODE_PATH: number; readonly CALL_MODE_INSTANCE: number; readonly CALL_MODE_BASIC_TYPE: number };
}

declare class VisualScriptEmitSignal extends VisualScriptNode {
    static new(): VisualScriptEmitSignal;
    set_signal(name: string): void;
    get_signal(): string;
    signal: string;
}

declare class VisualScriptReturn extends VisualScriptNode {
    static new(): VisualScriptReturn;
    set_return_type(type: number): void;
    get_return_type(): number;
    set_enable_return_value(enable: boolean): void;
    is_return_value_enabled(): boolean;
    return_enabled: boolean;
    return_type: number;
}

declare class VisualScriptCondition extends VisualScriptNode {
    static new(): VisualScriptCondition;
}

declare class VisualScriptWhile extends VisualScriptNode {
    static new(): VisualScriptWhile;
}

declare class VisualScriptIterator extends VisualScriptNode {
    static new(): VisualScriptIterator;
}

declare class VisualScriptSequence extends VisualScriptNode {
    static new(): VisualScriptSequence;
    set_steps(steps: number): void;
    get_steps(): number;
    steps: number;
}

declare class VisualScriptSwitch extends VisualScriptNode {
    static new(): VisualScriptSwitch;
}

declare class VisualScriptSelect extends VisualScriptNode {
    static new(): VisualScriptSelect;
    set_typed(type: number): void;
    get_typed(): number;
    type: number;
}

declare class VisualScriptYield extends VisualScriptNode {
    static new(): VisualScriptYield;
    set_yield_mode(mode: number): void;
    get_yield_mode(): number;
    set_wait_time(sec: number): void;
    get_wait_time(): number;
    mode: number;
    wait_time: number;
    static readonly YIELD_FRAME: number;
    static readonly YIELD_PHYSICS_FRAME: number;
    static readonly YIELD_WAIT: number;
    static readonly YieldMode: { readonly YIELD_FRAME: number; readonly YIELD_PHYSICS_FRAME: number; readonly YIELD_WAIT: number };
}

declare class VisualScriptYieldSignal extends VisualScriptNode {
    static new(): VisualScriptYieldSignal;
    set_base_type(base_type: string): void;
    get_base_type(): string;
    set_signal(signal: string): void;
    get_signal(): string;
    set_call_mode(mode: number): void;
    get_call_mode(): number;
    set_base_path(base_path: NodePath | string): void;
    get_base_path(): NodePath;
    call_mode: number;
    base_type: string;
    node_path: NodePath | string;
    signal: string;
    static readonly CALL_MODE_SELF: number;
    static readonly CALL_MODE_NODE_PATH: number;
    static readonly CALL_MODE_INSTANCE: number;
    static readonly CallMode: { readonly CALL_MODE_SELF: number; readonly CALL_MODE_NODE_PATH: number; readonly CALL_MODE_INSTANCE: number };
}

declare class VisualScriptBuiltinFunc extends VisualScriptNode {
    static new(): VisualScriptBuiltinFunc;
    set_func(which: number): void;
    get_func(): number;
    _function: number;
    static readonly MATH_SIN: number;
    static readonly MATH_COS: number;
    static readonly MATH_TAN: number;
    static readonly MATH_SINH: number;
    static readonly MATH_COSH: number;
    static readonly MATH_TANH: number;
    static readonly MATH_ASIN: number;
    static readonly MATH_ACOS: number;
    static readonly MATH_ATAN: number;
    static readonly MATH_ATAN2: number;
    static readonly MATH_SQRT: number;
    static readonly MATH_FMOD: number;
    static readonly MATH_FPOSMOD: number;
    static readonly MATH_FLOOR: number;
    static readonly MATH_CEIL: number;
    static readonly MATH_ROUND: number;
    static readonly MATH_ABS: number;
    static readonly MATH_SIGN: number;
    static readonly MATH_POW: number;
    static readonly MATH_LOG: number;
    static readonly MATH_EXP: number;
    static readonly MATH_ISNAN: number;
    static readonly MATH_ISINF: number;
    static readonly MATH_EASE: number;
    static readonly MATH_DECIMALS: number;
    static readonly MATH_STEPIFY: number;
    static readonly MATH_LERP: number;
    static readonly MATH_INVERSE_LERP: number;
    static readonly MATH_RANGE_LERP: number;
    static readonly MATH_MOVE_TOWARD: number;
    static readonly MATH_DECTIME: number;
    static readonly MATH_RANDOMIZE: number;
    static readonly MATH_RAND: number;
    static readonly MATH_RANDF: number;
    static readonly MATH_RANDOM: number;
    static readonly MATH_SEED: number;
    static readonly MATH_RANDSEED: number;
    static readonly MATH_DEG2RAD: number;
    static readonly MATH_RAD2DEG: number;
    static readonly MATH_LINEAR2DB: number;
    static readonly MATH_DB2LINEAR: number;
    static readonly MATH_POLAR2CARTESIAN: number;
    static readonly MATH_CARTESIAN2POLAR: number;
    static readonly MATH_WRAP: number;
    static readonly MATH_WRAPF: number;
    static readonly LOGIC_MAX: number;
    static readonly LOGIC_MIN: number;
    static readonly LOGIC_CLAMP: number;
    static readonly LOGIC_NEAREST_PO2: number;
    static readonly OBJ_WEAKREF: number;
    static readonly FUNC_FUNCREF: number;
    static readonly TYPE_CONVERT: number;
    static readonly TYPE_OF: number;
    static readonly TYPE_EXISTS: number;
    static readonly TEXT_CHAR: number;
    static readonly TEXT_STR: number;
    static readonly TEXT_PRINT: number;
    static readonly TEXT_PRINTERR: number;
    static readonly TEXT_PRINTRAW: number;
    static readonly VAR_TO_STR: number;
    static readonly STR_TO_VAR: number;
    static readonly VAR_TO_BYTES: number;
    static readonly BYTES_TO_VAR: number;
    static readonly COLORN: number;
    static readonly MATH_SMOOTHSTEP: number;
    static readonly MATH_POSMOD: number;
    static readonly MATH_LERP_ANGLE: number;
    static readonly TEXT_ORD: number;
    static readonly FUNC_MAX: number;
    static readonly BuiltinFunc: { readonly MATH_SIN: number; readonly MATH_COS: number; readonly MATH_TAN: number; readonly MATH_SINH: number; readonly MATH_COSH: number; readonly MATH_TANH: number; readonly MATH_ASIN: number; readonly MATH_ACOS: number; readonly MATH_ATAN: number; readonly MATH_ATAN2: number; readonly MATH_SQRT: number; readonly MATH_FMOD: number; readonly MATH_FPOSMOD: number; readonly MATH_FLOOR: number; readonly MATH_CEIL: number; readonly MATH_ROUND: number; readonly MATH_ABS: number; readonly MATH_SIGN: number; readonly MATH_POW: number; readonly MATH_LOG: number; readonly MATH_EXP: number; readonly MATH_ISNAN: number; readonly MATH_ISINF: number; readonly MATH_EASE: number; readonly MATH_DECIMALS: number; readonly MATH_STEPIFY: number; readonly MATH_LERP: number; readonly MATH_INVERSE_LERP: number; readonly MATH_RANGE_LERP: number; readonly MATH_MOVE_TOWARD: number; readonly MATH_DECTIME: number; readonly MATH_RANDOMIZE: number; readonly MATH_RAND: number; readonly MATH_RANDF: number; readonly MATH_RANDOM: number; readonly MATH_SEED: number; readonly MATH_RANDSEED: number; readonly MATH_DEG2RAD: number; readonly MATH_RAD2DEG: number; readonly MATH_LINEAR2DB: number; readonly MATH_DB2LINEAR: number; readonly MATH_POLAR2CARTESIAN: number; readonly MATH_CARTESIAN2POLAR: number; readonly MATH_WRAP: number; readonly MATH_WRAPF: number; readonly LOGIC_MAX: number; readonly LOGIC_MIN: number; readonly LOGIC_CLAMP: number; readonly LOGIC_NEAREST_PO2: number; readonly OBJ_WEAKREF: number; readonly FUNC_FUNCREF: number; readonly TYPE_CONVERT: number; readonly TYPE_OF: number; readonly TYPE_EXISTS: number; readonly TEXT_CHAR: number; readonly TEXT_STR: number; readonly TEXT_PRINT: number; readonly TEXT_PRINTERR: number; readonly TEXT_PRINTRAW: number; readonly VAR_TO_STR: number; readonly STR_TO_VAR: number; readonly VAR_TO_BYTES: number; readonly BYTES_TO_VAR: number; readonly COLORN: number; readonly MATH_SMOOTHSTEP: number; readonly MATH_POSMOD: number; readonly MATH_LERP_ANGLE: number; readonly TEXT_ORD: number; readonly FUNC_MAX: number };
}

declare class VisualScriptExpression extends VisualScriptNode {
    static new(): VisualScriptExpression;
}

declare class VideoStreamWebm extends VideoStream {
    static new(): VideoStreamWebm;
    set_file(file: string): void;
    get_file(): string;
    file: string;
}

declare class WebRTCPeerConnection extends Reference {
    static new(): WebRTCPeerConnection;
    initialize(configuration?: Record<string, any>): number;
    create_data_channel(label: string, options?: Record<string, any>): WebRTCDataChannel;
    create_offer(): number;
    set_local_description(type: string, sdp: string): number;
    set_remote_description(type: string, sdp: string): number;
    add_ice_candidate(media: string, index: number, name: string): number;
    poll(): number;
    close(): void;
    get_connection_state(): number;
    static readonly STATE_NEW: number;
    static readonly STATE_CONNECTING: number;
    static readonly STATE_CONNECTED: number;
    static readonly STATE_DISCONNECTED: number;
    static readonly STATE_FAILED: number;
    static readonly STATE_CLOSED: number;
    static readonly ConnectionState: { readonly STATE_NEW: number; readonly STATE_CONNECTING: number; readonly STATE_CONNECTED: number; readonly STATE_DISCONNECTED: number; readonly STATE_FAILED: number; readonly STATE_CLOSED: number };
}

declare class WebRTCPeerConnectionGDNative extends WebRTCPeerConnection {
    static new(): WebRTCPeerConnectionGDNative;
}

declare class WebRTCDataChannel extends PacketPeer {
    static new(): WebRTCDataChannel;
    poll(): number;
    close(): void;
    was_string_packet(): boolean;
    set_write_mode(write_mode: number): void;
    get_write_mode(): number;
    get_ready_state(): number;
    get_label(): string;
    is_ordered(): boolean;
    get_id(): number;
    get_max_packet_life_time(): number;
    get_max_retransmits(): number;
    get_protocol(): string;
    is_negotiated(): boolean;
    get_buffered_amount(): number;
    write_mode: number;
    static readonly WRITE_MODE_TEXT: number;
    static readonly WRITE_MODE_BINARY: number;
    static readonly STATE_CONNECTING: number;
    static readonly STATE_OPEN: number;
    static readonly STATE_CLOSING: number;
    static readonly STATE_CLOSED: number;
    static readonly WriteMode: { readonly WRITE_MODE_TEXT: number; readonly WRITE_MODE_BINARY: number };
    static readonly ChannelState: { readonly STATE_CONNECTING: number; readonly STATE_OPEN: number; readonly STATE_CLOSING: number; readonly STATE_CLOSED: number };
}

declare class WebRTCDataChannelGDNative extends WebRTCDataChannel {
    static new(): WebRTCDataChannelGDNative;
}

declare class WebRTCMultiplayer extends NetworkedMultiplayerPeer {
    static new(): WebRTCMultiplayer;
    initialize(peer_id: number, server_compatibility?: boolean): number;
    add_peer(peer: WebRTCPeerConnection, peer_id: number, unreliable_lifetime?: number): number;
    remove_peer(peer_id: number): void;
    has_peer(peer_id: number): boolean;
    get_peer(peer_id: number): Record<string, any>;
    get_peers(): Record<string, any>;
    close(): void;
}

declare class WebSocketMultiplayerPeer extends NetworkedMultiplayerPeer {
    static new(): WebSocketMultiplayerPeer;
    set_buffers(input_buffer_size_kb: number, input_max_packets: number, output_buffer_size_kb: number, output_max_packets: number): number;
    get_peer(peer_id: number): WebSocketPeer;
}

declare class WebSocketServer extends WebSocketMultiplayerPeer {
    static new(): WebSocketServer;
    is_listening(): boolean;
    set_extra_headers(headers?: string[]): void;
    listen(port: number, protocols?: string[], gd_mp_api?: boolean): number;
    stop(): void;
    has_peer(id: number): boolean;
    get_peer_address(id: number): string;
    get_peer_port(id: number): number;
    disconnect_peer(id: number, code?: number, reason?: string): void;
    get_bind_ip(): string;
    set_bind_ip(ip: string): void;
    get_private_key(): CryptoKey;
    set_private_key(key: CryptoKey): void;
    get_ssl_certificate(): X509Certificate;
    set_ssl_certificate(certificate: X509Certificate): void;
    get_ca_chain(): X509Certificate;
    set_ca_chain(ca_chain: X509Certificate): void;
    get_handshake_timeout(): number;
    set_handshake_timeout(timeout: number): void;
    bind_ip: string;
    private_key: CryptoKey;
    ssl_certificate: X509Certificate;
    ca_chain: X509Certificate;
    handshake_timeout: number;
}

declare class WebSocketClient extends WebSocketMultiplayerPeer {
    static new(): WebSocketClient;
    connect_to_url(url: string, protocols?: string[], gd_mp_api?: boolean, custom_headers?: string[]): number;
    disconnect_from_host(code?: number, reason?: string): void;
    get_connected_host(): string;
    get_connected_port(): number;
    set_verify_ssl_enabled(enabled: boolean): void;
    is_verify_ssl_enabled(): boolean;
    get_trusted_ssl_certificate(): X509Certificate;
    set_trusted_ssl_certificate(certificate: X509Certificate): void;
    verify_ssl: boolean;
    trusted_ssl_certificate: X509Certificate;
}

declare class WebSocketPeer extends PacketPeer {
    static new(): WebSocketPeer;
    get_write_mode(): number;
    set_write_mode(mode: number): void;
    is_connected_to_host(): boolean;
    was_string_packet(): boolean;
    close(code?: number, reason?: string): void;
    get_connected_host(): string;
    get_connected_port(): number;
    set_no_delay(enabled: boolean): void;
    get_current_outbound_buffered_amount(): number;
    static readonly WRITE_MODE_TEXT: number;
    static readonly WRITE_MODE_BINARY: number;
    static readonly WriteMode: { readonly WRITE_MODE_TEXT: number; readonly WRITE_MODE_BINARY: number };
}

declare class WebXRInterface extends ARVRInterface {
    static new(): WebXRInterface;
    is_session_supported(session_mode: string): void;
    set_session_mode(session_mode: string): void;
    get_session_mode(): string;
    set_required_features(required_features: string): void;
    get_required_features(): string;
    set_optional_features(optional_features: string): void;
    get_optional_features(): string;
    get_reference_space_type(): string;
    set_requested_reference_space_types(requested_reference_space_types: string): void;
    get_requested_reference_space_types(): string;
    get_controller(controller_id: number): ARVRPositionalTracker;
    get_controller_target_ray_mode(controller_id: number): number;
    get_visibility_state(): string;
    get_bounds_geometry(): Vector3[];
    set_xr_standard_mapping(arg0: boolean): void;
    get_xr_standard_mapping(): boolean;
    session_mode: string;
    required_features: string;
    optional_features: string;
    requested_reference_space_types: string;
    reference_space_type: string;
    visibility_state: string;
    bounds_geometry: Vector3[];
    xr_standard_mapping: boolean;
    static readonly TARGET_RAY_MODE_UNKNOWN: number;
    static readonly TARGET_RAY_MODE_GAZE: number;
    static readonly TARGET_RAY_MODE_TRACKED_POINTER: number;
    static readonly TARGET_RAY_MODE_SCREEN: number;
    static readonly TargetRayMode: { readonly TARGET_RAY_MODE_UNKNOWN: number; readonly TARGET_RAY_MODE_GAZE: number; readonly TARGET_RAY_MODE_TRACKED_POINTER: number; readonly TARGET_RAY_MODE_SCREEN: number };
}

declare class BulletPhysicsServer extends PhysicsServer {
    static new(): BulletPhysicsServer;
}

declare class JSSignalPromiseReceiver extends GodotObject {
    static new(): JSSignalPromiseReceiver;
    _on_signal(...args: any[]): any;
}

declare class GDScriptNativeClass extends Reference {
    static new(): GDScriptNativeClass;
    new(): any;
}

declare const Performance: Performance & typeof Performance;
declare const ProjectSettings: ProjectSettings & typeof ProjectSettings;
declare const IP: IP_Unix & typeof IP_Unix;
declare const Geometry: _Geometry & typeof _Geometry;
declare const ResourceLoader: _ResourceLoader & typeof _ResourceLoader;
declare const ResourceSaver: _ResourceSaver & typeof _ResourceSaver;
declare const OS: _OS & typeof _OS;
declare const Engine: _Engine & typeof _Engine;
declare const ClassDB: _ClassDB & typeof _ClassDB;
declare const Marshalls: _Marshalls & typeof _Marshalls;
declare const TranslationServer: TranslationServer & typeof TranslationServer;
declare const Input: InputDefault & typeof InputDefault;
declare const InputMap: InputMap & typeof InputMap;
declare const GodotJSON: _JSON & typeof _JSON;
declare const Time: Time & typeof Time;
declare const JavaClassWrapper: JavaClassWrapper & typeof JavaClassWrapper;
declare const JavaScript: JavaScript & typeof JavaScript;
declare const NavigationMeshGenerator: NavigationMeshGenerator & typeof NavigationMeshGenerator;
declare const VisualServer: VisualServer & typeof VisualServer;
declare const AudioServer: AudioServer & typeof AudioServer;
declare const PhysicsServer: BulletPhysicsServer & typeof BulletPhysicsServer;
declare const Physics2DServer: Physics2DServer & typeof Physics2DServer;
declare const NavigationServer: NavigationServer & typeof NavigationServer;
declare const Navigation2DServer: Navigation2DServer & typeof Navigation2DServer;
declare const ARVRServer: ARVRServer & typeof ARVRServer;
declare const CameraServer: CameraServer & typeof CameraServer;

declare module "godot" {
    export const Object: typeof GodotObject;
    export const JSON: typeof GodotJSON;
    const godot: Record<string, any>;
    export default godot;
}
