// Palien community server 1.4.3 - https://github.com/paliengame/palien-server
// Bundled file. Includes "ws" (MIT), see THIRD-PARTY.txt
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/ws/lib/constants.js"(exports, module) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports, module) {
    "use strict";
    var { websocketMask, websocketUnmask } = __require("http");
    var {
      types: { isAnyArrayBuffer }
    } = __require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function concatSlow(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) {
        const buf = list[0];
        if (buf.length === buf.buffer.byteLength) return buf;
        const target2 = Buffer.allocUnsafeSlow(buf.length);
        target2.set(buf);
        return target2;
      }
      const target = Buffer.allocUnsafeSlow(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module.exports = {
      concat,
      concatSlow,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = __require("bufferutil");
        module.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports, module) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports, module) {
    "use strict";
    var zlib = __require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode, NOOP } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        if (response.length > 1) {
          throw new Error("Multiple extension negotiation responses");
        }
        const params = response[0];
        if (!params.client_no_context_takeover) {
          if (this._options.clientNoContextTakeover) {
            params.client_no_context_takeover = true;
          }
        } else if (this._options.clientNoContextTakeover === false) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) {
          throw new Error('Missing parameter "server_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) {
          throw new Error('Missing or invalid parameter "server_max_window_bits"');
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = +value;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          if (!this._inflate) {
            return;
          }
          const concat = fin ? bufferUtil.concat : bufferUtil.concatSlow;
          const data2 = concat(this._inflate[kBuffers], this._inflate[kTotalLength]);
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this.removeListener("data", inflateOnData);
      this.removeListener("error", inflateOnError);
      this.on("error", NOOP);
      this.close();
      this[kPerMessageDeflate]._inflate = null;
      const err = new RangeError("Max payload size exceeded");
      err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      err[kStatusCode] = 1009;
      this[kCallback](err);
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports, module) {
    "use strict";
    var { isUtf8 } = __require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = __require("utf-8-validate");
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._headIndex = 0;
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
          cb();
          return;
        }
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        const head = this._buffers[this._headIndex];
        if (n === head.length) {
          this._headIndex++;
          if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(head);
            return dst2;
          }
          return head;
        }
        if (n < head.length) {
          this._buffers[this._headIndex] = new FastBuffer(
            head.buffer,
            head.byteOffset + n,
            head.length - n
          );
          if (!this._fin && !this._compressed && this._state === GET_DATA) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(new Uint8Array(head.buffer, head.byteOffset, n));
            return dst2;
          }
          return new FastBuffer(head.buffer, head.byteOffset, n);
        }
        let dst;
        if (!this._fin && !this._compressed && this._state === GET_DATA) {
          dst = Buffer.allocUnsafeSlow(n);
        } else {
          dst = Buffer.allocUnsafe(n);
        }
        do {
          const buf = this._buffers[this._headIndex];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(buf, offset);
            this._headIndex++;
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[this._headIndex] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Flushes already consumed buffers.
       *
       * @private
       */
      flushConsumedBuffers() {
        if (this._headIndex === 0) return;
        this._buffers.splice(0, this._headIndex);
        this._headIndex = 0;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this.flushConsumedBuffers();
              this._loop = false;
              return;
          }
        } while (this._loop);
        this.flushConsumedBuffers();
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[this._headIndex];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[this._headIndex] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num2 = buf.readUInt32BE(0);
        if (num2 > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num2 * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    var { randomFillSync } = __require("crypto");
    var {
      types: { isUint8Array }
    } = __require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports, module) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var https = __require("https");
    var http2 = __require("http");
    var net = __require("net");
    var querystring = __require("querystring");
    var tls = __require("tls");
    var { randomBytes, createHash } = __require("crypto");
    var { Duplex, Readable } = __require("stream");
    var { URL: URL2 } = __require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request = isSecure ? https.request : http2.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("information", (info) => {
        if (req[kAborted]) return;
        abortHandshake(
          websocket,
          req,
          `Unexpected server response: ${info.statusCode}`
        );
      });
      req.on("response", (res) => {
        if (req[kAborted]) return;
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        if (req[kAborted]) return;
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket2.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports, module) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = __require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var http2 = __require("http");
    var { Duplex } = __require("stream");
    var { createHash } = __require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http2.createServer((req, res) => {
            const body = http2.STATUS_CODES[426];
            res.writeHead(426, {
              Connection: "Upgrade",
              "Content-Length": body.length,
              "Content-Type": "text/plain",
              Upgrade: "websocket"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message, {
            Allow: "GET"
          });
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== "13" && version !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module.exports = WebSocketServer2;
    function addListeners(server, map2) {
      for (const event of Object.keys(map2)) server.on(event, map2[event]);
      return function removeListeners() {
        for (const event of Object.keys(map2)) {
          server.removeListener(event, map2[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http2.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http2.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// server/public/server.mjs
import { execFileSync as execFileSync2, spawnSync as spawnSync2 } from "node:child_process";
import fs4 from "node:fs";
import path3 from "node:path";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";

// src/net/protocol.js
var PROTOCOL = 2;
var MAX_SKIN = 24e4;
var NAME_MAX = 16;
var CHAT_MAX = 200;
var CHAT = { burst: 5, per: 10, same: 2, sameFor: 30, mute: [10, 30, 60, 300], calm: 300 };
var ChatGuard = class {
  constructor(slack = 0) {
    Object.assign(this, { per: CHAT.per - slack, sameFor: CHAT.sameFor - slack, log: [], until: 0, strikes: 0, last: -Infinity });
  }
  check(text, now) {
    if (now < this.until) return Math.ceil((this.until - now) / 1e3);
    const key = text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "") || text;
    const ago = (sec) => (m) => now - m.t < sec * 1e3;
    this.log = this.log.filter(ago(this.sameFor));
    if (this.log.filter(ago(this.per)).length < CHAT.burst && this.log.filter((m) => m.key === key).length < CHAT.same) return this.log.push({ t: now, key }), 0;
    if (now - this.last > CHAT.calm * 1e3) this.strikes = 0;
    const mute = CHAT.mute[Math.min(this.strikes++, CHAT.mute.length - 1)];
    this.until = now + mute * 1e3;
    this.last = this.until;
    this.log = [];
    return mute;
  }
};
var SAVE_MAX = 15e4;
var PARTY_MAX = 5;
var TRADE_SLOTS = 12;
var TRADE_RANGE = 14;
var DUEL = { count: 3.5, time: 180, range: 45, rate: 8, scale: 0.4, cap: 0.2 };
var MARKET = { commission: 0.03, stallTime: 24 * 3600 * 1e3, maxListings: 8 };
var FEATURES = ["duel", "market", "loot"];
var LOOT = { room: 600, each: 150, lock: 15, lockMeteor: 30, lockReward: 120, life: 600 };
var ASK_TIME = 30;
var STEAM_ONLY = /^(vip_|auto_hunt_)/;
var WORLDS = ["overworld", "nether", "ice"];
var F = { ALIVE: 1, WEAPON: 2, FLY: 4, SWIM: 8, MOVE: 16, WALK: 32, SAFE: 64, HIDDEN: 128, GROUND: 256, ONCE: 512 };

// src/net/registry.js
var REPO = "paliengame/palien-server";
var REPO_URL = `https://github.com/${REPO}`;
var STORE_URL = "https://store.steampowered.com/app/5943760/";
var SERVERS_URL = `https://raw.githubusercontent.com/${REPO}/main/servers.json`;
var KIT_DOWNLOAD = `${REPO_URL}/releases/latest/download/palien-server-windows.zip`;

// server/announce.mjs
var ANNOUNCE_EVERY = 45e3;
function announcer({ master: master2, info, onState, onReply = () => {
} }) {
  let last = "";
  const run = async () => {
    let r;
    try {
      r = await (await fetch(`${await master2()}/api/announce`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(info()), signal: AbortSignal.timeout(9e3) })).json();
    } catch {
      r = { ok: false, why: "master" };
    }
    onReply(r);
    const key = `${r.ok}${r.why}`;
    if (key !== last) last = key, onState(r);
  };
  const timer = setInterval(run, ANNOUNCE_EVERY);
  run();
  return { stop: () => clearInterval(timer), run };
}

// server/file-io.mjs
import fs from "node:fs";
import path from "node:path";
function fileIo(dir) {
  fs.mkdirSync(dir, { recursive: true });
  return {
    load: () => fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((file) => ({ file, text: fs.readFileSync(path.join(dir, file), "utf8") })),
    async write(file, text) {
      const to = path.join(dir, file), tmp = `${to}.tmp`;
      await fs.promises.writeFile(tmp, text);
      for (let i = 0; ; i++) {
        try {
          return await fs.promises.rename(tmp, to);
        } catch (e) {
          if (i > 4) throw e;
          await new Promise((r) => setTimeout(r, 60 * (i + 1)));
        }
      }
    },
    remove: (file) => fs.promises.rm(path.join(dir, file), { force: true })
  };
}

// node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// server/text.en.mjs
var T = {
  unnamed: "player",
  badRecord: "missing id, or the same id in two files",
  skipped: (file, why) => `! Could not read ${file}, skipped: ${why}`,
  writeFailed: (file, why) => `! Could not write ${file}: ${why}`,
  joined: (name, n, max) => `+ ${name} joined (${n}/${max})`,
  left: (name, n, max) => `- ${name} left (${n}/${max})`,
  muted: (name, sec) => `  ${name} is typing too fast, muted for ${sec} s`,
  badSave: (name) => `! ${name}: invalid save ignored`,
  badMessage: (type, why) => `! Could not handle message (${type}): ${why}`,
  adminNow: (name) => `* ${name} is now an admin`,
  adminDid: (name, what) => `  [admin] ${name}: ${what}`,
  market: (who, what, seller, price) => `  Market: ${who} <- ${what} (${seller}, ${price} $)`,
  trade: (a, x, b, y) => `  Trade: ${a} [${x}] <-> ${b} [${y}]`
};

// src/net/sha256.js
var K = [];
var H0 = [];
for (let n = 2; K.length < 64; n++) {
  let prime = true;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) prime = false;
  if (!prime) continue;
  const frac = (x) => (x - Math.floor(x)) * 2 ** 32 | 0;
  if (H0.length < 8) H0.push(frac(Math.sqrt(n)));
  K.push(frac(Math.cbrt(n)));
}
var rotr = (x, n) => x >>> n | x << 32 - n;
function sha256(text) {
  const src = new TextEncoder().encode(text), len = src.length;
  const buf = new Uint8Array((len + 8 >> 6) * 64 + 64);
  buf.set(src);
  buf[len] = 128;
  const view = new DataView(buf.buffer), h = [...H0], w = new Int32Array(64);
  view.setUint32(buf.length - 8, Math.floor(len * 8 / 2 ** 32));
  view.setUint32(buf.length - 4, len * 8);
  for (let p = 0; p < buf.length; p += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getInt32(p + i * 4);
    for (let i = 16; i < 64; i++) {
      const a2 = w[i - 15], b2 = w[i - 2];
      w[i] = w[i - 16] + (rotr(a2, 7) ^ rotr(a2, 18) ^ a2 >>> 3) + w[i - 7] + (rotr(b2, 17) ^ rotr(b2, 19) ^ b2 >>> 10) | 0;
    }
    let [a, b, c2, d, e, f, g, k] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = k + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + (e & f ^ ~e & g) + K[i] + w[i] | 0;
      const t2 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + (a & b ^ a & c2 ^ b & c2) | 0;
      [k, g, f, e, d, c2, b, a] = [g, f, e, d + t1 | 0, c2, b, a, t1 + t2 | 0];
    }
    [a, b, c2, d, e, f, g, k].forEach((v, i) => h[i] = h[i] + v | 0);
  }
  return h.map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
}

// server/players.mjs
var FLUSH = 4e3;
var TR = { ı: "i", ğ: "g", ü: "u", ş: "s", ö: "o", ç: "c" };
var RESERVED = /^(con|prn|aux|nul|com\d|lpt\d)$/;
var memoryIo = () => ({ files: /* @__PURE__ */ new Map(), load() {
  return [...this.files].map(([file, text]) => ({ file, text }));
}, write(f, t) {
  this.files.set(f, t);
}, remove(f) {
  this.files.delete(f);
} });
var slug = (name) => {
  const s = name.toLocaleLowerCase("tr-TR").replace(/[ığüşöç]/g, (c2) => TR[c2]).normalize("NFKD").replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "");
  return !s || RESERVED.test(s) ? `${T.unnamed}_${s}` : s;
};
var lower = (s) => s.toLocaleLowerCase("tr-TR");
var PlayerBook = class {
  constructor({ io = memoryIo(), log = () => {
  } } = {}) {
    Object.assign(this, { io, log });
    this.byPid = /* @__PURE__ */ new Map();
    this.byAlt = /* @__PURE__ */ new Map();
    this.names = /* @__PURE__ */ new Map();
    this.files = /* @__PURE__ */ new Set();
    this.dirty = /* @__PURE__ */ new Set();
    this.queue = Promise.resolve();
  }
  async open() {
    for (const { file, text } of await this.io.load()) {
      if (file === "_market.json") {
        this.marketText = text;
        continue;
      }
      try {
        const r = JSON.parse(text.replace(/^\uFEFF/, ""));
        if (typeof r.pid !== "string" || typeof r.name !== "string" || this.byPid.has(r.pid)) throw new Error(T.badRecord);
        this._add({ friends: [], blocked: [], inbox: [], rev: 0, save: null, ...r, file });
      } catch (e) {
        this.files.add(file);
        this.log(T.skipped(file, e.message));
      }
    }
    this.timer = setInterval(() => this.flush(), FLUSH);
    return this;
  }
  _add(r) {
    this.byPid.set(r.pid, r);
    if (typeof r.alt?.pid === "string") this.byAlt.set(r.alt.pid, r);
    this.names.set(lower(r.name), r.pid);
    this.files.add(r.file);
  }
  get size() {
    return this.byPid.size;
  }
  get(pid) {
    return this.byPid.get(pid) ?? null;
  }
  find(pid) {
    return this.byPid.get(pid) ?? this.byAlt.get(pid) ?? null;
  }
  adopt(pid, key, old) {
    if (this.find(pid) || !Array.isArray(old)) return;
    for (const o of old.slice(0, 3)) {
      const r = typeof o?.pid === "string" && typeof o.key === "string" && o.key.length <= 128 ? this.byPid.get(o.pid) : null;
      if (!r || r.steam || r.key !== sha256(o.key)) continue;
      this.byAlt.delete(r.alt?.pid);
      r.alt = { pid, key: sha256(key) };
      this.byAlt.set(pid, r);
      return this.dirty.add(r);
    }
  }
  _freeName(base, pid) {
    let name = base;
    for (let i = 2; (this.names.get(lower(name)) ?? pid) !== pid; i++) name = `${base.slice(0, NAME_MAX - 1 - String(i).length)} ${i}`;
    return name;
  }
  _freeFile(name) {
    const base = slug(name);
    let f = `${base}.json`;
    for (let i = 2; this.files.has(f); i++) f = `${base}_${i}.json`;
    return f;
  }
  byName(name) {
    return this.get(this.names.get(lower(String(name ?? "").trim())));
  }
  transfer(from, to) {
    for (const k of ["save", "level", "inbox", "friends", "blocked"]) to[k] = from[k];
    to.rev = Math.max(from.rev, to.rev) + 1;
    from.save = null;
    Object.assign(from, { level: 1, inbox: [], friends: [], blocked: [], rev: from.rev + 1 });
    for (const r of this.byPid.values()) if (r.friends.includes(from.pid)) r.friends = [...new Set(r.friends.map((p) => p === from.pid ? to.pid : p))].filter((p) => p !== r.pid), this.dirty.add(r);
    this.dirty.add(from).add(to);
  }
  login(pid, key, name, canCreate = () => true, steamId) {
    const hash = sha256(key);
    let r = this.find(pid);
    if (steamId) {
      const own = [...this.byPid.values()].find((x) => x.steam === steamId);
      if (own) {
        if (own.want !== name) this._rename(own, name);
        return this.touch(own), own;
      }
      if (r?.steam) return null;
    } else if (r?.steam) return null;
    if (r) {
      if ((r.pid === pid ? r.key : r.alt.key) !== hash) return null;
      if (r.want !== name) this._rename(r, name);
    } else {
      if (!canCreate()) return null;
      const free = this._freeName(name, pid);
      r = { name: free, want: name, pid, key: hash, created: Date.now(), lastSeen: Date.now(), level: 1, friends: [], blocked: [], inbox: [], rev: 0, save: null, file: this._freeFile(free) };
      this._add(r);
    }
    if (steamId) r.steam = steamId;
    this.touch(r);
    return r;
  }
  _rename(r, want) {
    const old = r.file;
    this.names.delete(lower(r.name));
    this.files.delete(old);
    r.want = want;
    r.name = this._freeName(want, r.pid);
    r.file = this._freeFile(r.name);
    this._add(r);
    if (r.file !== old) this.queue = this.queue.then(() => this._write(r)).then((ok) => ok && this.io.remove(old)).catch(() => {
    });
  }
  touch(r) {
    r.lastSeen = Date.now();
    this.dirty.add(r);
  }
  async _write(r) {
    const { file, ...data } = r;
    try {
      await this.io.write(file, JSON.stringify(data, null, 1));
      return true;
    } catch (e) {
      this.dirty.add(r);
      this.log(T.writeFailed(file, e.message));
      return false;
    }
  }
  flush() {
    const list = [...this.dirty];
    this.dirty.clear();
    for (const r of list) this.queue = this.queue.then(() => this._write(r));
    return this.queue;
  }
  close() {
    clearInterval(this.timer);
    return this.flush();
  }
};

// server/admin.mjs
import { randomInt } from "node:crypto";
var LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
var TRIES = 5;
var plain = (s) => String(s ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
var Admins = class {
  constructor(rooms) {
    this.rooms = rooms;
    this.code = null;
  }
  list() {
    return [...this.rooms.book.byPid.values()].filter((r) => r.admin);
  }
  newCode() {
    const s = Array.from({ length: 8 }, () => LETTERS[randomInt(LETTERS.length)]).join("");
    return this.code = `${s.slice(0, 4)}-${s.slice(4)}`;
  }
  set(rec, on) {
    rec.admin = on || void 0;
    this.rooms.book.dirty.add(rec);
    const p = [...this.rooms.players.values()].find((x) => x.rec === rec);
    if (!p) return;
    p.send(pack("admin", on));
    this.rooms._list();
  }
  ban(rec, on) {
    rec.banned = on || void 0;
    this.rooms.book.dirty.add(rec);
    const p = on && [...this.rooms.players.values()].find((x) => x.rec === rec);
    if (p) p.drop("banned");
  }
  handle(p, type, d) {
    if (type === "claim") return this._claim(p, d), true;
    if (type !== "adm") return false;
    if (!isObj(d)) return true;
    const reply = (code, name) => p.send(pack("adm", { do: d.do, code, name }));
    if (!p.rec.admin) return reply("denied"), true;
    const { rooms } = this, log = (x) => rooms.log(T.adminDid(p.name, `${d.do}${x ? ` ${x}` : ""}`));
    switch (d.do) {
      case "say": {
        const text = cleanText(d.text);
        if (text) rooms.say(text), log(text);
        return true;
      }
      case "kick":
      case "ban":
      case "unban": {
        const r = Number.isInteger(d.to) ? rooms.players.get(d.to)?.rec : rooms.book.byName(d.to);
        if (!r) return reply("gone", cleanText(d.to).slice(0, 20)), true;
        if (r === p.rec || r.admin && d.do !== "unban") return reply("isadmin", r.name), true;
        if (d.do === "kick") {
          const o = [...rooms.players.values()].find((x) => x.rec === r);
          if (!o) return reply("gone", r.name), true;
          o.drop("kicked");
        } else this.ban(r, d.do === "ban");
        log(r.name);
        return reply("ok", r.name), true;
      }
      case "spawn":
      case "meteor": {
        const host = p.room?.host;
        if (!host) return true;
        const at = { x: num(d.x, -2e4, 2e4), z: num(d.z, -2e4, 2e4) };
        if (d.do === "spawn") {
          if (typeof d.type !== "string" || !/^\w{1,40}$/.test(d.type)) return true;
          host.send(pack("summon", { type: d.type, n: Math.round(num(d.n, 1, 20, 1)), ...at }));
        } else host.send(pack("summon", { meteor: d.level == null ? 0 : Math.round(num(d.level, 1, 99, 1)), ...at }));
        log(d.type ?? d.level);
        return true;
      }
    }
    return true;
  }
  _claim(p, d) {
    const say2 = (code) => p.send(pack("adm", { do: "claim", code }));
    if (p.rec.admin) return say2("already");
    if (!this.code) return say2("nocode");
    if (plain(d) !== plain(this.code)) {
      p.claims = (p.claims ?? 0) + 1;
      return p.claims >= TRIES ? p.drop("kicked") : say2("wrong");
    }
    this.code = null;
    this.set(p.rec, true);
    this.rooms.book.flush();
    this.rooms.log(T.adminNow(p.name));
  }
};

// server/social.mjs
var SHARE_RANGE = 60;
var FRIENDS_MAX = 100;
var WAIT_AFTER_NO = 15e3;
var KINDS = ["trade", "party", "friend", "duel"];
var dist = (a, b) => a.pose && b.pose ? Math.hypot(a.pose[0] - b.pose[0], a.pose[2] - b.pose[2]) : Infinity;
var Social = class {
  constructor(rooms) {
    this.rooms = rooms;
    this.asks = /* @__PURE__ */ new Map();
    this.nextAsk = 1;
    this.refused = /* @__PURE__ */ new Map();
    this.slowT = 0;
  }
  get book() {
    return this.rooms.book;
  }
  err(p, code, name) {
    p.send(pack("err", { code, name }));
  }
  blocked(o, p) {
    return o.rec.blocked.includes(p.pid);
  }
  _online(pid) {
    for (const p of this.rooms.players.values()) if (p.pid === pid) return p;
    return null;
  }
  online(p) {
    this._friends(p);
    p.send(pack("blocked", p.rec.blocked.map((pid) => ({ pid, name: this.book.get(pid)?.name ?? "?" }))));
    this.changed(p);
  }
  offline(p) {
    for (const [id, a] of this.asks) if (a.from === p || a.to === p) this.asks.delete(id), a.to !== p && a.to.send(pack("askgone", id));
    this.leaveParty(p);
    this.changed(p);
  }
  changed(p) {
    for (const pid of p.rec.friends) {
      const o = this._online(pid);
      if (o) this._friends(o);
    }
    if (p.party) this._party(p.party);
  }
  _friends(p) {
    p.send(
      pack("friends", p.rec.friends.map((pid) => {
        const r = this.book.get(pid), o = this._online(pid);
        return r && { pid, name: r.name, level: o?.level ?? r.level, id: o?.id ?? 0, world: o?.room?.id ?? null, seen: r.lastSeen };
      }).filter(Boolean))
    );
  }
  _befriend(a, b) {
    for (const [x, y] of [[a, b], [b, a]]) {
      if (!x.rec.friends.includes(y.pid)) x.rec.friends.push(y.pid);
      x.rec.blocked = x.rec.blocked.filter((pid) => pid !== y.pid);
      this.book.touch(x.rec);
      this._friends(x);
      x.send(pack("social", { kind: "friend", name: y.name }));
    }
  }
  _unfriend(p, pid) {
    const r = this.book.get(pid);
    p.rec.friends = p.rec.friends.filter((x) => x !== pid);
    this.book.touch(p.rec);
    this._friends(p);
    if (!r) return;
    r.friends = r.friends.filter((x) => x !== p.pid);
    this.book.dirty.add(r);
    const o = this._online(pid);
    if (o) this._friends(o);
  }
  _ask(p, d) {
    if (!isObj(d) || !KINDS.includes(d.kind)) return;
    const to = this.rooms.players.get(d.to), { kind } = d, now = this.rooms.now();
    if (!to || to === p) return this.err(p, "gone");
    if (this.blocked(p, to)) return this.err(p, "youblocked", to.name);
    if (this.blocked(to, p)) return this.err(p, "refused", to.name);
    if (kind === "friend" && p.rec.friends.includes(to.pid)) return this.err(p, "already", to.name);
    if (kind === "friend" && (p.rec.friends.length >= FRIENDS_MAX || to.rec.friends.length >= FRIENDS_MAX)) return this.err(p, "friendsfull", to.name);
    if (kind === "party") {
      if (to.party) return this.err(p, to.party === p.party ? "inyourparty" : "inparty", to.name);
      if (p.party && p.party.leader !== p) return this.err(p, "notleader");
      if ((p.party?.members.length ?? 1) >= PARTY_MAX) return this.err(p, "partyfull");
    }
    if (kind === "trade") {
      if (p.trade) return;
      if (to.trade) return this.err(p, "busy", to.name);
      if (p.duel || to.duel) return this.err(p, "dueling", to.name);
      if (p.room !== to.room || dist(p, to) > TRADE_RANGE) return this.err(p, "far", to.name);
    }
    if (kind === "duel") {
      if (p.duel) return;
      const why = this._duelOff(p, to);
      if (why) return this.err(p, why, to.name);
    }
    for (const a2 of this.asks.values()) if (a2.kind === kind && a2.from === to && a2.to === p) return this._answer(p, { id: a2.id, ok: true });
    const mine = [...this.asks.values()].filter((a2) => a2.from === p);
    if (mine.some((a2) => a2.kind === kind && a2.to === to) || mine.length >= 6) return this.err(p, "waiting", to.name);
    if ((this.refused.get(`${p.pid}>${to.pid}>${kind}`) ?? 0) > now) return this.err(p, "refused", to.name);
    const a = { id: this.nextAsk++, kind, from: p, to, until: now + ASK_TIME * 1e3 };
    this.asks.set(a.id, a);
    to.send(pack("asked", { id: a.id, kind, from: p.id, name: p.name, level: p.level }));
    p.send(pack("social", { kind: "sent", what: kind, name: to.name }));
  }
  _duelOff(p, to) {
    if (to.duel) return "dueling";
    if (to.trade) return "busy";
    if (p.room !== to.room || dist(p, to) > TRADE_RANGE) return "far";
    return [p, to].every((o) => o.pose[8] & F.ALIVE && !(o.pose[8] & F.HIDDEN)) ? null : "dead";
  }
  _answer(p, d) {
    const a = isObj(d) && this.asks.get(d.id);
    if (!a || a.to !== p) return;
    this.asks.delete(a.id);
    p.send(pack("askgone", a.id));
    const { from, kind } = a;
    if (!d.ok) {
      this.refused.set(`${from.pid}>${p.pid}>${kind}`, this.rooms.now() + WAIT_AFTER_NO);
      return this.err(from, "declined", p.name);
    }
    if (kind === "friend") return this._befriend(from, p);
    if (kind === "party") return this._joinParty(from, p);
    if (kind === "duel") {
      const why = p.duel || from.duel ? "dueling" : p.trade ? "busy" : this._duelOff(p, from);
      return why ? (this.err(p, why, from.name), this.err(from, why, p.name)) : this.rooms.duels.open(from, p);
    }
    if (p.trade || from.trade) return this.err(p, "busy", from.name);
    if (p.duel || from.duel) return this.err(p, "dueling", from.name);
    if (p.room !== from.room || dist(p, from) > TRADE_RANGE) return this.err(p, "far", from.name), this.err(from, "far", p.name);
    this.rooms.trades.open(from, p);
  }
  _joinParty(from, p) {
    if (p.party) return this.err(from, "inparty", p.name);
    if (from.party && from.party.leader !== from) return this.err(p, "gone");
    const party = from.party ??= { leader: from, members: [from] };
    if (party.members.length >= PARTY_MAX) return this.err(p, "partyfull");
    party.members.push(p);
    p.party = party;
    for (const m of party.members) m.send(pack("social", { kind: "joined", name: p.name, me: m === p }));
    this._party(party);
  }
  leaveParty(p, kicked = false) {
    const { party } = p;
    if (!party) return;
    party.members = party.members.filter((m) => m !== p);
    p.party = null;
    p.send(pack("party", null));
    p.send(pack("social", { kind: kicked ? "kicked" : "left", me: true, name: p.name }));
    for (const m of party.members) m.send(pack("social", { kind: "left", name: p.name }));
    if (party.members.length < 2) {
      for (const m of party.members) m.party = null, m.send(pack("party", null));
      return;
    }
    if (party.leader === p) party.leader = party.members[0];
    this._party(party);
  }
  _row(m) {
    return { id: m.id, pid: m.pid, name: m.name, level: m.level, world: m.room?.id ?? null, hp: m.pose ? m.pose[7] : 100, x: m.pose?.[0] ?? null, z: m.pose?.[2] ?? null };
  }
  _party(party) {
    const text = pack("party", { leader: party.leader.id, members: party.members.map((m) => this._row(m)) });
    party.key = text;
    for (const m of party.members) m.send(text);
  }
  sharers(room, to) {
    const out = /* @__PURE__ */ new Set();
    for (const id of to) {
      const p = this.rooms.players.get(id);
      if (p?.room !== room) continue;
      for (const m of p.party?.members ?? []) if (m.room === room && !to.includes(m.id) && dist(m, p) < SHARE_RANGE) out.add(m.id);
    }
    return [...out];
  }
  tick() {
    const now = this.rooms.now();
    if (now < this.slowT) return;
    this.slowT = now + 700;
    for (const [id, a] of this.asks) if (now > a.until) this.asks.delete(id), a.to.send(pack("askgone", id)), this.err(a.from, "noanswer", a.to.name);
    for (const [k, until] of this.refused) if (now > until) this.refused.delete(k);
    for (const party of new Set([...this.rooms.players.values()].map((p) => p.party).filter(Boolean))) {
      const text = pack("party", { leader: party.leader.id, members: party.members.map((m) => this._row(m)) });
      if (text !== party.key) this._party(party);
    }
  }
  handle(p, type, d) {
    switch (type) {
      case "w": {
        const text = cleanText(d?.text), to = Number.isInteger(d?.to) ? this.rooms.players.get(d.to) : this.rooms.find(d?.to);
        if (!text) return true;
        if (!to || to === p) this.err(p, "gone", cleanText(d?.to).slice(0, 20));
        else if (this.blocked(p, to)) this.err(p, "youblocked", to.name);
        else {
          if (!this.blocked(to, p)) to.send(pack("w", { id: p.id, name: p.name, text }));
          p.send(pack("w", { id: to.id, name: to.name, text, mine: true }));
        }
        return true;
      }
      case "ask":
        return this._ask(p, d), true;
      case "answer":
        return this._answer(p, d), true;
      case "unfriend":
        return typeof d === "string" && this._unfriend(p, d), true;
      case "block": {
        if (!isObj(d) || typeof d.pid !== "string" || d.pid === p.pid || !this.book.get(d.pid)) return true;
        p.rec.blocked = p.rec.blocked.filter((x) => x !== d.pid);
        if (d.on) p.rec.blocked.push(d.pid), p.rec.friends.includes(d.pid) && this._unfriend(p, d.pid);
        if (p.rec.blocked.length > 200) p.rec.blocked.shift();
        this.book.touch(p.rec);
        p.send(pack("blocked", p.rec.blocked.map((pid) => ({ pid, name: this.book.get(pid)?.name ?? "?" }))));
        return true;
      }
      case "pchat": {
        const text = cleanText(d);
        if (!p.party) this.err(p, "noparty");
        else if (text) {
          for (const m of p.party.members) if (m !== p) m.send(pack("pchat", { id: p.id, name: p.name, text }));
        }
        return true;
      }
      case "pleave":
        return this.leaveParty(p), true;
      case "pkick":
      case "plead": {
        const m = p.party?.leader === p && p.party.members.find((x) => x.id === d && x !== p);
        if (!m) return true;
        if (type === "pkick") this.leaveParty(m, true);
        else p.party.leader = m, this._party(p.party);
        return true;
      }
    }
    return false;
  }
};

// server/trade.mjs
var ID_RE = /^[\w+-]{1,48}$/;
function cleanItems(v) {
  if (!Array.isArray(v) || v.length > TRADE_SLOTS) return null;
  const out = [];
  for (const s of v) {
    if (!Array.isArray(s) || typeof s[0] !== "string" || !ID_RE.test(s[0]) || STEAM_ONLY.test(s[0]) || !Number.isInteger(s[1]) || s[1] < 1 || s[1] > 1e6) return null;
    out.push(Number.isFinite(s[2]) ? [s[0], s[1], Math.round(s[2])] : [s[0], s[1]]);
  }
  return out;
}
function takeFromBag(bag, items) {
  const out = bag.map((s) => s ? [...s] : null);
  for (const [id, qty, left] of items) {
    let need = qty;
    for (let i = 0; i < out.length && need > 0; i++) {
      const s = out[i];
      if (!s || s[0] !== id || left !== void 0 && Math.abs((s[2] ?? 0) - left) > 3) continue;
      const n = Math.min(need, s[1]);
      need -= n;
      s[1] -= n;
      if (!s[1]) out[i] = null;
    }
    if (need) return null;
  }
  return out;
}
var Trades = class {
  constructor(rooms) {
    this.rooms = rooms;
    this.list = /* @__PURE__ */ new Set();
  }
  open(a, b) {
    const side = (p) => ({ p, items: [], money: 0, lock: false, save: null });
    const tr = { a: side(a), b: side(b) };
    a.trade = b.trade = tr;
    this.list.add(tr);
    a.send(pack("trade", { with: b.id, name: b.name, level: b.level }));
    b.send(pack("trade", { with: a.id, name: a.name, level: a.level }));
  }
  _end(tr) {
    this.list.delete(tr);
    tr.a.p.trade = tr.b.p.trade = null;
  }
  cancel(p, why) {
    const tr = p.trade;
    if (!tr) return;
    this._end(tr);
    for (const s of [tr.a, tr.b]) s.p.send(pack("tend", { why, by: p.name, me: s.p === p }));
  }
  tick() {
    for (const tr of this.list) if (tr.a.p.room !== tr.b.p.room || dist(tr.a.p, tr.b.p) > TRADE_RANGE * 1.6) this.cancel(tr.a.p, "far");
  }
  _state(tr) {
    for (const [me, o] of [[tr.a, tr.b], [tr.b, tr.a]]) me.p.send(pack("tstate", { items: o.items, money: o.money, lock: o.lock, ready: !!o.save, myLock: me.lock, myReady: !!me.save }));
  }
  handle(p, type, d) {
    if (!["toffer", "tlock", "tconfirm", "tcancel"].includes(type)) return false;
    const tr = p.trade;
    if (!tr) return true;
    const me = tr.a.p === p ? tr.a : tr.b, other = me === tr.a ? tr.b : tr.a;
    switch (type) {
      case "toffer": {
        const items = cleanItems(d?.items), money = d?.money;
        if (me.lock || !items || !Number.isInteger(money) || money < 0 || money > 1e12) return true;
        me.items = items;
        me.money = money;
        me.lock = other.lock = false;
        me.save = other.save = null;
        break;
      }
      case "tlock":
        me.lock = !!d;
        if (!me.lock) me.save = other.save = null;
        break;
      case "tconfirm": {
        if (!me.lock || !other.lock) return true;
        const save = isObj(d) && d.rev === p.rec.rev && cleanSave(d.data);
        if (!save) return this.cancel(p, "error"), true;
        me.save = save;
        if (other.save) return this._commit(tr), true;
        break;
      }
      case "tcancel":
        return this.cancel(p, "cancel"), true;
    }
    this._state(tr);
    return true;
  }
  _commit(tr) {
    const sides = [tr.a, tr.b];
    for (const s of sides) {
      s.bag = takeFromBag(s.save.inventory.bag, s.items);
      if (!s.bag || s.save.money < s.money) return this.cancel(s.p, "missing");
    }
    this._end(tr);
    for (const s of sides) {
      const o = s === tr.a ? tr.b : tr.a, { rec } = s.p;
      s.save.inventory.bag = s.bag;
      s.save.money -= s.money;
      rec.save = s.save;
      rec.rev++;
      const got = { id: `t${rec.rev}`, from: o.p.name, items: o.items, money: o.money };
      if (o.items.length || o.money) rec.inbox.push(got);
      this.rooms.book.touch(rec);
      s.p.send(pack("tdone", { rev: rec.rev, gone: { items: s.items, money: s.money }, got }));
    }
    this.rooms.book.flush();
    const text = (s) => [...s.items.map(([id, n]) => `${n}× ${id}`), s.money && `${s.money} $`].filter(Boolean).join(", ") || "—";
    this.rooms.log(T.trade(tr.a.p.name, text(tr.a), tr.b.p.name, text(tr.b)));
  }
};

// server/duel.mjs
var Duels = class {
  constructor(rooms) {
    this.rooms = rooms;
    this.list = /* @__PURE__ */ new Set();
  }
  open(a, b) {
    const now = this.rooms.now();
    const d = { a, b, start: now + DUEL.count * 1e3, until: now + (DUEL.count + DUEL.time) * 1e3, hits: /* @__PURE__ */ new Map([[a, []], [b, []]]) };
    a.duel = b.duel = d;
    this.list.add(d);
    a.send(pack("duel", { id: b.id, name: b.name, level: b.level }));
    b.send(pack("duel", { id: a.id, name: a.name, level: a.level }));
    this.rooms._room(a.room, pack("dnote", { kind: "start", a: a.name, b: b.name }));
  }
  end(d, winner, why) {
    if (!this.list.delete(d)) return;
    d.a.duel = d.b.duel = null;
    const loser = winner && (winner === d.a ? d.b : d.a), text = pack("dend", { why, win: winner?.id ?? 0, name: winner?.name });
    for (const p of [d.a, d.b]) p.send(text);
    if (winner) this.rooms._room(winner.room ?? loser.room, pack("dnote", { kind: "win", a: winner.name, b: loser.name }));
  }
  cancel(p, why = "left") {
    if (p.duel) this.end(p.duel, p.duel.a === p ? p.duel.b : p.duel.a, why);
  }
  tick() {
    const now = this.rooms.now();
    for (const d of this.list) {
      if (dist(d.a, d.b) > DUEL.range) this.end(d, null, "far");
      else if (now > d.until) {
        const [x, y] = [d.a, d.b].map((p) => p.pose?.[7] ?? 0);
        this.end(d, x === y ? null : x > y ? d.a : d.b, "time");
      }
    }
  }
  handle(p, type, m) {
    if (!["dhit", "ddealt", "dlose", "dquit"].includes(type)) return false;
    const d = p.duel;
    if (!d) return true;
    const foe = d.a === p ? d.b : d.a, now = this.rooms.now();
    if (type === "dquit" || type === "dlose") return this.end(d, foe, type === "dquit" ? "quit" : "ko"), true;
    if (now < d.start - 150 || !Array.isArray(m) || !m.every(Number.isFinite)) return true;
    if (type === "ddealt") return foe.send(pack("ddealt", [num(m[0], 0, 1e6), num(m[1], 1, 2)])), true;
    const l = d.hits.get(p).filter((t) => now - t < 1e3);
    d.hits.set(p, l);
    if (l.length >= DUEL.rate || dist(p, foe) > (m[2] === 2 ? DUEL.range : 9) || !(foe.pose?.[8] & F.ALIVE)) return true;
    l.push(now);
    foe.send(pack("dhurt", [num(m[0], 1, 1e5), num(m[1], 1, 2)]));
    return true;
  }
};

// server/market.mjs
var MARKET_FILE = "_market.json";
var ID_RE2 = /^[\w+-]{1,48}$/;
var TOTAL_MAX = 600;
var uid = () => Math.random().toString(36).slice(2, 12);
var Market = class {
  constructor(rooms) {
    this.rooms = rooms;
    this.list = [];
    this.mail = {};
    this.stalls = {};
    try {
      const d = JSON.parse(rooms.book.marketText || "null");
      if (Array.isArray(d?.list) && isObj(d.mail) && isObj(d.stalls)) Object.assign(this, { list: d.list, mail: d.mail, stalls: d.stalls });
    } catch (e) {
      rooms.log(T.skipped(MARKET_FILE, e.message));
    }
    this.slowT = 0;
  }
  _save() {
    const { book } = this.rooms;
    book.queue = book.queue.then(() => book.io.write(MARKET_FILE, JSON.stringify({ list: this.list, mail: this.mail, stalls: this.stalls }))).catch((e) => this.rooms.log(T.writeFailed(MARKET_FILE, e.message)));
  }
  _mail(pid) {
    return this.mail[pid] ??= { money: 0, items: [], notes: [] };
  }
  _online(pid) {
    for (const p of this.rooms.players.values()) if (p.pid === pid) return p;
    return null;
  }
  _show(p) {
    const { money, items, notes } = this.mail[p.pid] ?? { money: 0, items: [], notes: [] };
    p.send(pack("market", { list: this.list.map(({ pid, ...l }) => pid === p.pid ? { ...l, own: true } : l), mail: { money, items, notes }, stall: this.stalls[p.pid] ?? 0, now: Date.now() }));
  }
  online(p) {
    const m = this.mail[p.pid];
    if (m?.money || m?.items.length || this.stalls[p.pid]) this._show(p);
  }
  _changed() {
    this._save();
    for (const p of this.rooms.players.values()) if (p.market) this._show(p);
  }
  tick() {
    const now = Date.now();
    if (now < this.slowT) return;
    this.slowT = now + 5e3;
    const old = this.list.filter((l) => l.until <= now);
    if (!old.length) return;
    this.list = this.list.filter((l) => l.until > now);
    for (const l of old) this._mail(l.pid).items.push(l.left === void 0 ? [l.item, l.qty] : [l.item, l.qty, l.left]);
    for (const [pid, t] of Object.entries(this.stalls)) if (t <= now) delete this.stalls[pid];
    this._changed();
  }
  err(p, code) {
    p.send(pack("merr", code));
    this._show(p);
  }
  _take(p, save, items, money, kind, got) {
    const bag = takeFromBag(save.inventory.bag, items);
    if (!bag || save.money < money) return this.err(p, "missing"), false;
    const { rec } = p;
    save.inventory.bag = bag;
    save.money -= money;
    rec.save = save;
    rec.rev++;
    if (got) rec.inbox.push(got);
    this.rooms.book.touch(rec);
    this.rooms.book.flush();
    p.send(pack("mdone", { kind, rev: rec.rev, gone: { items, money }, got }));
    return true;
  }
  _give(p, items, money) {
    const got = { id: `m${uid()}`, from: "", items, money };
    p.rec.inbox.push(got);
    this.rooms.book.touch(p.rec);
    this.rooms.book.flush();
    p.send(pack("mgot", got));
  }
  handle(p, type, d) {
    if (!["mget", "mbye", "mlist", "mbuy", "mcancel", "mclaim"].includes(type)) return false;
    if (type === "mbye") return p.market = false, true;
    if (type === "mget") return p.market = true, this._show(p), true;
    if (p.trade) return this.err(p, "busy"), true;
    const now = Date.now();
    if (type === "mclaim") {
      const m2 = this.mail[p.pid];
      if (!m2 || !m2.money && !m2.items.length) return this._show(p), true;
      const { items, money } = m2;
      m2.items = [];
      m2.money = 0;
      this._give(p, items, money);
      return this._changed(), true;
    }
    if (type === "mcancel") {
      const l2 = this.list.find((x) => x.id === d && x.pid === p.pid);
      if (!l2) return this.err(p, "gone"), true;
      this.list = this.list.filter((x) => x !== l2);
      this._give(p, [l2.left === void 0 ? [l2.item, l2.qty] : [l2.item, l2.qty, l2.left]], 0);
      return this._changed(), true;
    }
    const save = isObj(d) && d.rev === p.rec.rev && cleanSave(d.data);
    if (!save) return this.err(p, "retry"), true;
    if (type === "mlist") {
      const [id, qty, left] = Array.isArray(d.item) ? d.item : [], price = d.price;
      if (typeof id !== "string" || !ID_RE2.test(id) || STEAM_ONLY.test(id) || !Number.isInteger(qty) || qty < 1 || qty > 1e6 || !Number.isInteger(price) || price < 1 || price > 1e9) return this.err(p, "bad"), true;
      if (this.list.length >= TOTAL_MAX || this.list.filter((l2) => l2.pid === p.pid).length >= MARKET.maxListings) return this.err(p, "full"), true;
      const item = Number.isFinite(left) ? [id, qty, Math.round(left)] : [id, qty];
      if (!this._take(p, save, [item], 0, "list", null)) return true;
      if (!(this.stalls[p.pid] > now)) this.stalls[p.pid] = now + MARKET.stallTime;
      this.list.push({ id: uid(), pid: p.pid, name: p.name, item: id, qty, left: item[2], price, until: this.stalls[p.pid] });
      return this._changed(), true;
    }
    const l = this.list.find((x) => x.id === d.id && x.until > now);
    if (!l) return this.err(p, "gone"), true;
    if (l.pid === p.pid) return this.err(p, "own"), true;
    if (!this._take(p, save, [], l.price, "buy", { id: `m${uid()}`, from: l.name, items: [l.left === void 0 ? [l.item, l.qty] : [l.item, l.qty, l.left]], money: 0 })) return true;
    this.list = this.list.filter((x) => x !== l);
    const net = Math.floor(l.price * (1 - MARKET.commission)), m = this._mail(l.pid);
    m.money += net;
    m.notes = [{ at: now, item: l.item, qty: l.qty, net, buyer: p.name }, ...m.notes].slice(0, 20);
    this._online(l.pid)?.send(pack("msold", { item: l.item, qty: l.qty, net, buyer: p.name }));
    this.rooms.log(T.market(p.name, `${l.qty}× ${l.item}`, l.name, l.price));
    return this._changed(), true;
  }
};

// server/rooms.mjs
var SKIN_EVERY = 5e3;
var HOST_TIMEOUT = 1600;
var TICK = 66;
var LOOK_SLOTS = ["weapon", "helmet", "chest", "legs", "boots", "wings", "pet"];
var SKIN_RE = /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/;
var num = (v, lo, hi, def = 0) => Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : def;
var isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
var pack = (type, data) => JSON.stringify(data === void 0 ? [type] : [type, data]);
function cleanName(v) {
  const s = String(v ?? "").replace(/[^\p{L}\p{N}_. -]/gu, "").replace(/\s+/g, " ").trim().slice(0, NAME_MAX);
  return s.length >= 2 ? s : "Gezgin";
}
var cleanText = (v) => String(v ?? "").replace(/[\p{Cc}\p{Cf}]/gu, " ").replace(/\s+/g, " ").trim().slice(0, CHAT_MAX);
var cleanSkin = (v) => typeof v === "string" && v.length <= MAX_SKIN && SKIN_RE.test(v) ? v : null;
function cleanLook(v) {
  const out = {};
  if (isObj(v)) {
    for (const s of LOOK_SLOTS) if (typeof v[s] === "string" && /^[\w+-]{1,48}$/.test(v[s])) out[s] = v[s];
  }
  return out;
}
function cleanSave(v) {
  if (!isObj(v) || JSON.stringify(v).length > SAVE_MAX) return null;
  if (!Number.isInteger(v.level) || v.level < 1 || v.level > 99 || !Number.isFinite(v.money) || v.money < 0 || v.money > 1e12 || !isObj(v.inventory) || !Array.isArray(v.inventory.bag)) return null;
  for (const k of ["gold", "vip", "autoHuntUntil"]) delete v[k];
  v.inventory.bag = v.inventory.bag.map((s) => Array.isArray(s) && STEAM_ONLY.test(s[0]) ? null : s);
  return v;
}
function cleanPose(v) {
  if (!Array.isArray(v) || v.length !== 9 || typeof v[4] !== "string" || !/^\w{1,24}$/.test(v[4])) return null;
  for (const i of [0, 1, 2, 3, 5, 6, 7, 8]) if (!Number.isFinite(v[i])) return null;
  return [num(v[0], -2e4, 2e4), num(v[1], -2e4, 2e4), num(v[2], -2e4, 2e4), num(v[3], -1e4, 1e4), v[4], v[5] & 65535, num(v[6], 0, 9), num(v[7], 0, 100), v[8] & 65535];
}
var nums = (v, n, lim) => Array.isArray(v) && v.length === n && v.every(Number.isFinite) ? v.map((x) => num(x, -lim, lim)) : null;
function cleanDrop(d) {
  if (!isObj(d) || !Number.isInteger(d.k) || d.k < 1 || !Number.isInteger(d.q) || d.q < 1 || d.q > 1e6) return null;
  if (d.i !== null && (typeof d.i !== "string" || !/^[\w+-]{1,48}$/.test(d.i) || STEAM_ONLY.test(d.i))) return null;
  const p = nums(d.p, 3, 2e4), v = nums(d.v, 3, 30);
  if (!p || !v) return null;
  return { i: d.i, q: d.q, p, v, c: num(d.c | 0, 0, 16777215), left: Number.isFinite(d.left) ? num(d.left, 0, 1e7) : void 0, life: num(d.life, 5, LOOT.life, 90), lock: num(d.lock, 0, LOOT.lockReward) };
}
var finite = (v) => Number.isFinite(v) ? v : v === null ? null : void 0;
function cleanMeteors(l) {
  if (!Array.isArray(l) || l.length > 12) return null;
  if (!l.every((m) => isObj(m) && Number.isInteger(m.level) && m.level > 0 && m.level < 1e3 && (m.phase === "wait" || m.phase === "down"))) return null;
  return l.map((m) => ({ level: m.level, phase: m.phase, in: finite(m.in), next: finite(m.next), x: finite(m.x), z: finite(m.z), hp: finite(m.hp) }));
}
var away = (p) => p.busy || p.stalled;
var Rooms = class {
  constructor({ name = "Palien", max = 20, motd = "", password = "", book = new PlayerBook(), log = () => {
  }, now = () => performance.now() } = {}) {
    Object.assign(this, { name, max, motd, password, book, log, now });
    this.players = /* @__PURE__ */ new Map();
    this.guards = /* @__PURE__ */ new WeakMap();
    this.nextId = 1;
    this.worlds = new Map(WORLDS.map((w) => [w, { id: w, players: /* @__PURE__ */ new Set(), host: null, hostT: 0, meteors: null, meteorsT: 0, loot: /* @__PURE__ */ new Map() }]));
    this.social = new Social(this);
    this.trades = new Trades(this);
    this.duels = new Duels(this);
    this.market = new Market(this);
    this.admins = new Admins(this);
    this.timer = setInterval(() => this.tick(), TICK);
  }
  stop() {
    clearInterval(this.timer);
  }
  _all(text, except) {
    for (const p of this.players.values()) if (p !== except) p.send(text);
  }
  _room(room, text, except) {
    for (const p of room.players) if (p !== except) p.send(text);
  }
  _list() {
    this._all(pack("list", [...this.players.values()].map((p) => ({ id: p.id, pid: p.pid, name: p.name, level: p.level, world: p.room?.id ?? null, admin: p.rec.admin ? true : void 0 }))));
  }
  join(hello, send, { canCreate, drop = () => {
  }, steamId } = {}) {
    if (!isObj(hello) || hello.v !== PROTOCOL) return { deny: "version" };
    if (this.password && hello.pass !== this.password) return { deny: hello.pass ? "badpass" : "password" };
    if (typeof hello.pid !== "string" || !/^[a-f0-9]{16,64}$/.test(hello.pid) || typeof hello.key !== "string" || hello.key.length < 16 || hello.key.length > 128) return { deny: "version" };
    this.book.adopt(hello.pid, hello.key, hello.old);
    const known = this.book.find(hello.pid), again = [...this.players.values()].find((o) => o.rec === known || steamId && o.rec.steam === steamId);
    if (!again && this.players.size >= this.max) return { deny: "full" };
    const rec = this.book.login(hello.pid, hello.key, cleanName(hello.name), canCreate, steamId);
    if (!rec) return { deny: "auth" };
    if (rec.banned) return { deny: "banned" };
    if (again) again.drop(), this.leave(again);
    const { name } = rec;
    const p = { id: this.nextId++, name, pid: rec.pid, rec, drop, level: rec.save?.level ?? 1, look: cleanLook(rec.save ? rec.save.inventory.equipped : hello.look), skin: cleanSkin(hello.skin), skinRev: 1, send, room: null, pose: null, dirty: false, busy: false, stalled: false, seen: /* @__PURE__ */ new Map() };
    this.players.set(p.id, p);
    p.send(pack("welcome", { id: p.id, name: p.name, max: this.max, server: this.name, motd: this.motd, rev: rec.rev, save: rec.save, inbox: rec.inbox, admin: !!rec.admin, feat: FEATURES }));
    this._all(pack("note", { kind: "join", name: p.name }), p);
    this._list();
    this.social.online(p);
    this.market.online(p);
    this.log(T.joined(p.name, this.players.size, this.max));
    return p;
  }
  leave(p) {
    if (!this.players.delete(p.id)) return;
    this.trades.cancel(p, "left");
    this._leaveRoom(p);
    this.book.touch(p.rec);
    this.book.flush();
    this.social.offline(p);
    this._all(pack("note", { kind: "leave", name: p.name }));
    this._list();
    this.log(T.left(p.name, this.players.size, this.max));
  }
  _card(p, to) {
    const c2 = { id: p.id, pid: p.pid, name: p.name, level: p.level, look: p.look, pose: p.pose };
    if (to.seen.get(p.id) !== p.skinRev) to.seen.set(p.id, p.skinRev), c2.skin = p.skin;
    return c2;
  }
  _leaveRoom(p) {
    const room = p.room;
    if (!room) return;
    this.trades.cancel(p, "far");
    this.duels.cancel(p);
    p.room = null;
    p.pose = null;
    room.players.delete(p);
    this._room(room, pack("out", p.id));
    if (room.host === p) this._pickHost(room);
  }
  _enterRoom(p, id) {
    this._leaveRoom(p);
    const room = this.worlds.get(id);
    if (!room) return;
    p.room = room;
    p.stalled = false;
    p.busy = true;
    for (const o of room.players) o.send(pack("in", this._card(p, o)));
    const others = [...room.players].map((o) => this._card(o, p));
    room.players.add(p);
    if (!room.host) room.host = p, room.hostT = this.now();
    p.send(pack("room", { world: id, host: room.host.id, players: others, meteors: room.meteors && { state: room.meteors, age: (this.now() - room.meteorsT) / 1e3 }, loot: [...room.loot].map(([key, l]) => this._lootRow(key, l)) }));
    this._list();
  }
  _pickHost(room, avoid = null) {
    const list = [...room.players];
    room.host = list.find((p) => !away(p) && p !== avoid) ?? list.find((p) => p !== avoid) ?? list[0] ?? null;
    room.hostT = this.now();
    if (room.host) this._room(room, pack("host", room.host.id));
  }
  _ready(p) {
    p.stalled = false;
    const { host } = p.room;
    if (!p.busy && host && host !== p && away(host)) this._pickHost(p.room, host);
  }
  _lootRow(key, l) {
    const age = (this.now() - l.at) / 1e3;
    return { key, by: l.by, i: l.i, q: l.q, p: l.p, v: l.v, c: l.c, left: l.left, age, life: l.life, lock: Math.max(0, l.lock - age) };
  }
  _drop(p, list) {
    const { room } = p, out = [];
    let mine = 0;
    for (const l of room.loot.values()) if (l.by === p.id) mine++;
    for (const d of list) {
      const l = cleanDrop(d);
      if (!l || mine >= LOOT.each || room.loot.size >= LOOT.room) {
        if (Number.isInteger(d?.k)) p.send(pack("lno", `${p.id}.${d.k}`));
        continue;
      }
      const key = `${p.id}.${d.k}`;
      if (room.loot.has(key)) continue;
      mine++;
      room.loot.set(key, { ...l, by: p.id, at: this.now() });
      out.push(this._lootRow(key, room.loot.get(key)));
    }
    if (out.length) this._room(room, pack("ldrop", out), p);
  }
  _take(p, key) {
    const { room } = p, l = typeof key === "string" && key.length < 40 ? room.loot.get(key) : null;
    if (!l) return p.send(pack("ltook", [String(key).slice(0, 40), 0]));
    const age = (this.now() - l.at) / 1e3;
    if (l.by !== p.id && age < l.lock && this.players.get(l.by)?.room === room) return p.send(pack("ltook", [key, -1]));
    room.loot.delete(key);
    this._room(room, pack("ltook", [key, p.id]));
  }
  tick() {
    this.social.tick();
    this.trades.tick();
    this.duels.tick();
    this.market.tick();
    for (const room of this.worlds.values()) {
      for (const [key, l] of room.loot) if (this.now() - l.at > l.life * 1e3 + 1500) room.loot.delete(key);
      if (!room.players.size) continue;
      if (room.players.size > 1 && this.now() - room.hostT > HOST_TIMEOUT) {
        room.host.stalled = true;
        if ([...room.players].some((p) => !away(p))) this._pickHost(room, room.host);
        else room.hostT = this.now();
      }
      const moved = [...room.players].filter((p) => p.dirty && p.pose);
      if (!moved.length) continue;
      const rows = new Map(moved.map((p) => [p, JSON.stringify([p.id, ...p.pose])]));
      for (const p of room.players) {
        const mine = [];
        for (const [o, row] of rows) if (o !== p) mine.push(row);
        if (mine.length) p.send(`["ps",[${mine.join(",")}]]`);
      }
      for (const p of moved) p.dirty = false;
    }
  }
  _mayTalk(p, text) {
    let g = this.guards.get(p.rec);
    if (!g) this.guards.set(p.rec, g = new ChatGuard(2));
    const muted = this.now() < g.until, wait = g.check(text, this.now());
    if (!wait) return true;
    if (!muted) this.log(T.muted(p.name, wait));
    this.social.err(p, "spam", wait);
    return false;
  }
  handle(p, type, d) {
    if (this.players.get(p.id) !== p) return;
    const room = p.room, host = room?.host === p;
    if (type === "chat" || type === "pchat" || type === "w") {
      const text = cleanText(type === "w" ? d?.text : d);
      if (text && !this._mayTalk(p, text)) return;
    }
    switch (type) {
      case "ping":
        return p.send(pack("pong", num(d, 0, 1e15)));
      case "world":
        return d === null ? (this._leaveRoom(p), this._list()) : typeof d === "string" && this._enterRoom(p, d);
      case "chat": {
        const text = cleanText(d);
        if (!text) return;
        const line2 = pack("chat", { id: p.id, name: p.name, text });
        for (const o of this.players.values()) if (o !== p && !this.social.blocked(o, p)) o.send(line2);
        return this.log(`  ${p.name}: ${text}`);
      }
      case "look":
        if (!isObj(d)) return;
        p.look = cleanLook(d.look);
        if ((d.level | 0) !== p.level) p.level = num(d.level | 0, 1, 99, 1), this._list(), this.social.changed(p);
        return room && this._room(room, pack("look", { id: p.id, look: p.look, level: p.level }), p);
      case "skin": {
        const s = cleanSkin(d);
        if (!s || this.now() - (p.skinAt ?? -Infinity) < SKIN_EVERY) return;
        p.skinAt = this.now();
        p.skin = s;
        p.skinRev++;
        if (room) {
          for (const o of room.players) if (o !== p) o.seen.set(p.id, p.skinRev), o.send(pack("skin", { id: p.id, skin: s }));
        }
        return;
      }
      case "save":
        return this._save(p, d);
    }
    if (this.admins.handle(p, type, d) || this.social.handle(p, type, d) || this.trades.handle(p, type, d) || this.duels.handle(p, type, d) || this.market.handle(p, type, d)) return;
    if (!room) return;
    switch (type) {
      case "p": {
        const pose = cleanPose(d);
        if (!pose) return;
        p.pose = pose;
        p.dirty = true;
        if (p.stalled) this._ready(p);
        return;
      }
      case "busy":
        p.busy = !!d;
        if (!p.busy) this._ready(p);
        else if (host && [...room.players].some((o) => !away(o))) this._pickHost(room, p);
        return;
      case "shot":
        if (Array.isArray(d) && d.length === 7 && d.every(Number.isFinite)) this._room(room, pack("shot", [p.id, ...d]), p);
        return;
      case "fx":
        if (Array.isArray(d) && d.length === 5 && d.every(Number.isFinite)) this._room(room, pack("fx", [p.id, d[0] ? 1 : 0, d[1] | 0, num(d[2] | 0, 0, 2), num(d[3], 1, 2), num(d[4], -1, 1)]), p);
        return;
      case "use":
        if (Number.isInteger(d) && d >= 0 && d < 8) this._room(room, pack("use", [p.id, d]), p);
        return;
      case "ldrop":
        if (Array.isArray(d) && d.length <= 60) this._drop(p, d);
        return;
      case "ltake":
        return this._take(p, d);
      case "sync":
        if (!host) room.host?.send(pack("sync", p.id));
        return;
      case "hit":
        if (!host && Array.isArray(d) && Number.isInteger(d[0]) && Number.isFinite(d[1]) && d[1] > 0) room.host?.send(pack("hit", [p.id, d[0], Math.min(1e6, d[1])]));
        return;
    }
    if (!host) return;
    switch (type) {
      case "mobs": {
        room.hostT = this.now();
        if (!isObj(d) || !Array.isArray(d.m) || d.m.length > 600) return;
        if (d.to) return this._to(room, d.to, pack("mobs", d.m));
        return this._room(room, pack("mobs", d.m), p);
      }
      case "alive":
        room.hostT = this.now();
        return;
      case "dyn":
        if (!isObj(d) || !Array.isArray(d.list) || d.list.length > 200) return;
        return d.to ? this._to(room, d.to, pack("dyn", d.list)) : this._room(room, pack("dyn", d.list), p);
      case "meteors":
        d = cleanMeteors(d);
        if (!d) return;
        room.meteors = d;
        room.meteorsT = this.now();
        return this._room(room, pack("meteors", d), p);
      case "kill": {
        if (!isObj(d) || !Number.isInteger(d.m) || !Array.isArray(d.to)) return;
        const to = d.to.slice(0, 100), share = this.social.sharers(room, to);
        if (share.includes(p.id)) p.send(pack("share", d.m));
        return this._room(room, pack("kill", { m: d.m, to, share }), p);
      }
      case "hurt":
        return Array.isArray(d) && Number.isFinite(d[2]) && this._to(room, d[0], pack("hurt", [d[1], num(d[2], 0, 1e6)]));
    }
  }
  _save(p, d) {
    if (!isObj(d) || d.rev !== p.rec.rev) return;
    const save = cleanSave(d.data);
    if (!save) return this.log(T.badSave(p.name));
    const { rec } = p;
    rec.save = save;
    rec.level = save.level;
    if (Array.isArray(d.ack) && d.ack.length) rec.inbox = rec.inbox.filter((x) => !d.ack.includes(x.id));
    this.book.touch(rec);
  }
  _to(room, id, text) {
    const o = this.players.get(id);
    if (o && o.room === room) o.send(text);
  }
  say(text) {
    this._all(pack("chat", { id: 0, name: this.name, text: cleanText(text) }));
  }
  find(q) {
    q = String(q ?? "").trim().toLowerCase();
    return [...this.players.values()].find((p) => p.name.toLowerCase() === q || String(p.id) === q);
  }
};

// server/game-server.mjs
var MAX_PER_IP = 8;
var RATE = { fill: 90, burst: 240 };
var HELLO_TIMEOUT = 1e4;
var NEW_PER_HOUR = 30;
async function startServer({ http: makeHttp, port, name, max, motd, password = "", official = false, verifySteam = null, identity: identity2 = null, io, log = console.log }) {
  const book = await new PlayerBook({ io, log }).open();
  const rooms = new Rooms({ name, max, motd, password, book, log });
  const http2 = makeHttp(() => ({ game: "palien", name, players: rooms.players.size, max, version: PROTOCOL, locked: !!password, official, motd }));
  const wss = new import_websocket_server.default({ noServer: true, maxPayload: Math.max(MAX_SKIN, SAVE_MAX * 2) + 2e4, perMessageDeflate: false });
  const perIp = /* @__PURE__ */ new Map();
  const created = /* @__PURE__ */ new Map();
  const canCreate = (ip) => () => {
    const now = Date.now(), l = (created.get(ip) ?? []).filter((x) => now - x < 36e5);
    if (l.length >= NEW_PER_HOUR) return false;
    created.set(ip, [...l, now]);
    return true;
  };
  http2.on("upgrade", (req, socket, head) => {
    socket.on("error", () => {
    });
    const ip = socket.remoteAddress;
    if (String(req.url).split("?")[0] !== "/ws" || (perIp.get(ip) ?? 0) >= MAX_PER_IP) return socket.destroy();
    wss.handleUpgrade(req, socket, head, (ws) => connect(ws, ip));
  });
  function connect(ws, ip) {
    perIp.set(ip, (perIp.get(ip) ?? 0) + 1);
    let player = null, tokens = RATE.burst, last = performance.now();
    ws.alive = true;
    const helloT = setTimeout(() => ws.terminate(), HELLO_TIMEOUT);
    const send = (text) => {
      if (ws.readyState !== ws.OPEN) return;
      if (ws.bufferedAmount > 8e6) return ws.terminate();
      if (ws.bufferedAmount > 1e6 && (text.startsWith('["ps"') || text.startsWith('["mobs"'))) return;
      ws.send(text);
    };
    const deny = (why) => (ws.send(JSON.stringify(["deny", why])), ws.close(), setTimeout(() => ws.terminate(), 1500).unref());
    ws.on("pong", () => ws.alive = true);
    ws.on("error", () => {
    });
    let greeted = false, proved = false;
    const greet = async (type, d) => {
      if (type === "who" && identity2 && !proved) return proved = true, ws.send(JSON.stringify(["iam", identity2.prove(d, ip)]));
      if (type !== "hello" || greeted) return;
      greeted = true;
      clearTimeout(helloT);
      const steamId = verifySteam ? await verifySteam(d?.steam) : void 0;
      if (ws.readyState !== ws.OPEN) return;
      if (verifySteam && !steamId) return deny("steam");
      const p = rooms.join(d, send, { canCreate: canCreate(ip), drop: (why = "elsewhere") => deny(why), steamId });
      if (p.deny) return deny(p.deny);
      player = p;
    };
    ws.on("message", (raw, binary) => {
      if (binary) return;
      const now = performance.now();
      tokens = Math.min(RATE.burst, tokens + (now - last) / 1e3 * RATE.fill);
      last = now;
      if (--tokens < 0) return tokens < -RATE.burst ? ws.terminate() : void 0;
      let msg;
      try {
        msg = JSON.parse(raw.toString());
      } catch {
        return;
      }
      if (!Array.isArray(msg) || typeof msg[0] !== "string") return;
      if (!player) return void greet(msg[0], msg[1]).catch((e) => (log(T.badMessage(msg[0].slice(0, 20), e.message)), ws.terminate()));
      try {
        rooms.handle(player, msg[0], msg[1]);
      } catch (e) {
        log(T.badMessage(msg[0].slice(0, 20), e.message));
      }
    });
    ws.on("close", () => {
      clearTimeout(helloT);
      const n = (perIp.get(ip) ?? 1) - 1;
      n > 0 ? perIp.set(ip, n) : perIp.delete(ip);
      if (player) rooms.leave(player);
    });
  }
  const beat = setInterval(() => {
    for (const ws of wss.clients) {
      if (!ws.alive) ws.terminate();
      else ws.alive = false, ws.ping();
    }
  }, 15e3);
  await new Promise((ok, no) => {
    http2.once("error", no);
    http2.listen(port, "0.0.0.0", ok);
  });
  return {
    rooms,
    port: http2.address().port,
    kick(p, why = "kicked") {
      p.drop(why);
    },
    async close() {
      clearInterval(beat);
      rooms.stop();
      for (const ws of wss.clients) {
        if (ws.readyState === ws.OPEN) ws.send(JSON.stringify(["deny", "closing"]));
        ws.close();
      }
      http2.close();
      await new Promise((r) => setTimeout(r, 300));
      for (const ws of wss.clients) ws.terminate();
      await book.close();
    }
  };
}

// server/identity.mjs
import crypto from "node:crypto";
import fs2 from "node:fs";

// server/router-port.mjs
import dgram from "node:dgram";
import os from "node:os";
var LABEL = "Palien Server";
var LEASE = 3600;
var RENEW = 6e5;
var TRIES2 = 5;
var SSDP = { host: "239.255.255.250", port: 1900 };
var TARGETS = ["urn:schemas-upnp-org:device:InternetGatewayDevice:1", "urn:schemas-upnp-org:device:InternetGatewayDevice:2", "urn:schemas-upnp-org:service:WANIPConnection:1", "urn:schemas-upnp-org:service:WANPPPConnection:1"];
var isPrivate = (ip) => /^(0\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|127\.|169\.254\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)/.test(ip);
var localIps = () => Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === "IPv4" && !i.internal).map((i) => i.address);
var tag = (xml, name) => new RegExp(`<(?:\\w+:)?${name}[^>]*>\\s*([^<]*?)\\s*</`, "i").exec(xml)?.[1] ?? "";
function search(ips, { ssdp, wait }) {
  return new Promise((done) => {
    const found = /* @__PURE__ */ new Map(), socks = [];
    let timer = null;
    const end = () => {
      clearTimeout(timer);
      for (const s of socks) try {
        s.close();
      } catch {
      }
      done([...found.values()]);
    };
    timer = setTimeout(end, wait);
    for (const local of ips) {
      const s = dgram.createSocket("udp4");
      socks.push(s);
      s.on("error", () => {
      });
      s.on("message", (m, from) => {
        const location = /^location:\s*(\S+)/im.exec(m.toString())?.[1];
        try {
          if (new URL(location).hostname !== from.address || !isPrivate(from.address)) return;
        } catch {
          return;
        }
        if (!found.size) clearTimeout(timer), timer = setTimeout(end, Math.min(400, wait));
        found.set(location, { location, local });
      });
      s.bind(0, local, () => {
        const ask2 = () => {
          for (const st of TARGETS) try {
            s.send(`M-SEARCH * HTTP/1.1\r
HOST: 239.255.255.250:1900\r
MAN: "ssdp:discover"\r
MX: 1\r
ST: ${st}\r
\r
`, ssdp.port, ssdp.host, () => {
            });
          } catch {
          }
        };
        ask2();
        setTimeout(ask2, wait / 3).unref();
      });
    }
  });
}
async function service({ location, local }) {
  try {
    const xml = await (await fetch(location, { signal: AbortSignal.timeout(5e3), redirect: "error" })).text();
    for (const [, body] of xml.matchAll(/<service>([\s\S]*?)<\/service>/gi)) {
      const type = tag(body, "serviceType");
      if (!/:WAN(IP|PPP)Connection:\d+$/.test(type)) continue;
      const url = new URL(tag(body, "controlURL"), tag(xml, "URLBase") || location);
      if (url.hostname === new URL(location).hostname) return { url: url.href, type, local };
    }
  } catch {
  }
  return null;
}
async function call(svc, action, args = {}) {
  const body = `<?xml version="1.0"?>\r
<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/" s:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"><s:Body><u:${action} xmlns:u="${svc.type}">${Object.entries(args).map(([k, v]) => `<${k}>${v}</${k}>`).join("")}</u:${action}></s:Body></s:Envelope>`;
  try {
    const r = await fetch(svc.url, { method: "POST", headers: { "Content-Type": 'text/xml; charset="utf-8"', SOAPAction: `"${svc.type}#${action}"` }, body, signal: AbortSignal.timeout(6e3), redirect: "error" });
    const xml = await r.text();
    return r.ok ? { xml } : { error: +tag(xml, "errorCode") || r.status };
  } catch {
    return { error: -1 };
  }
}
async function map(svc, port, first) {
  for (let external = first; external < first + TRIES2 && external < 65536; external++) {
    const key = { NewRemoteHost: "", NewExternalPort: external, NewProtocol: "TCP" };
    const old = await call(svc, "GetSpecificPortMappingEntry", key);
    let mine = true;
    if (old.xml) {
      const here = tag(old.xml, "NewInternalClient") === svc.local && +tag(old.xml, "NewInternalPort") === port;
      if (here) mine = tag(old.xml, "NewPortMappingDescription") === LABEL;
      else if (tag(old.xml, "NewInternalClient")) continue;
      if (here && !mine) return { ok: true, svc, external, mine };
    }
    const add = (lease) => call(svc, "AddPortMapping", { ...key, NewInternalPort: port, NewInternalClient: svc.local, NewEnabled: 1, NewPortMappingDescription: LABEL, NewLeaseDuration: lease });
    let r = await add(LEASE);
    if (r.error && r.error !== 718 && r.error !== 606) r = await add(0);
    if (r.xml) return { ok: true, svc, external, mine };
    if (r.error !== 718) return { ok: false, why: "refused" };
  }
  return { ok: false, why: "busy" };
}
async function openRouterPort(port, { ips = localIps().filter(isPrivate), ssdp = SSDP, wait = 3e3, renew = RENEW, onChange = () => {
} } = {}) {
  let cur = { ok: false, why: "none" }, closed = false, busy = null;
  const attempt = async () => {
    const first = cur.external ?? port;
    let last = { ok: false, why: "none" };
    const known = cur.svc && [cur.svc];
    for (const list of [known, null]) {
      const svcs = list ?? (await Promise.all((await search(ips, { ssdp, wait })).map(service))).filter(Boolean);
      for (const svc of svcs) {
        const ip = tag((await call(svc, "GetExternalIPAddress")).xml ?? "", "NewExternalIPAddress");
        const r = ip && isPrivate(ip) ? { ok: false, why: "shared" } : await map(svc, port, first);
        if (r.ok) return { ...r, ip };
        last = r;
      }
    }
    return last;
  };
  const drop = (s) => s.ok && s.mine && call(s.svc, "DeletePortMapping", { NewRemoteHost: "", NewExternalPort: s.external, NewProtocol: "TCP" });
  const run = async () => {
    const was = cur, now = await attempt();
    if (closed) return void await drop(now);
    cur = now;
    if (was.ok !== now.ok || was.external !== now.external || was.ip !== now.ip || was.why !== now.why) return true;
  };
  await (busy = run());
  const timer = setInterval(() => busy = run().then((changed) => changed && onChange(cur)), renew);
  timer.unref();
  return {
    state: () => cur,
    async close() {
      if (closed) return;
      closed = true;
      clearInterval(timer);
      const s = cur;
      await Promise.race([Promise.all([drop(s), busy]), new Promise((r) => setTimeout(r, 3e3))]);
    }
  };
}

// server/identity.mjs
function isOwn(me, host, port, ip) {
  if (isPrivate(host) || host === "localhost") return isPrivate(ip) && port === me.port && (/^(localhost|127\.0\.0\.1)$/.test(host) || me.locals.includes(host));
  return (port === me.port || port === me.external) && (me.locals.includes(host) || !!me.outside && host === me.outside);
}
function identity(file, owns) {
  let key;
  try {
    key = crypto.createPrivateKey(fs2.readFileSync(file));
  } catch (e) {
    if (e.code !== "ENOENT") throw new Error(`${file}: ${e.message}`);
    key = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 }).privateKey;
    fs2.writeFileSync(file, key.export({ type: "pkcs8", format: "pem" }), { mode: 384 });
  }
  const n = Buffer.from(key.export({ format: "jwk" }).n, "base64url").toString("hex");
  return {
    n,
    prove(q, ip) {
      const nonce = q?.nonce, host = q?.host, m = /^([a-z0-9.-]{1,80}):(\d{1,5})$/.exec(host);
      if (typeof nonce !== "string" || !/^[a-f0-9]{32}$/.test(nonce) || !m || !owns(m[1], +m[2], ip)) return null;
      return { n, sig: crypto.sign("sha256", Buffer.from(`palien|${nonce}|${host}`), key).toString("hex") };
    }
  };
}

// server/update.mjs
import { execFileSync, spawnSync } from "node:child_process";
import crypto2 from "node:crypto";
import fs3 from "node:fs";
import path2 from "node:path";
var UPDATE_KEY = "MCowBQYDK2VwAyEArNXr94VZpNidYyt59OSTSgtFwzN9ExnJEXqI+TwYNEA=";
var BIG = 2e7;
function newer(a, b) {
  const [x, y] = [a, b].map((v) => String(v).split(".").map((n) => parseInt(n, 10) || 0));
  for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) > (y[i] ?? 0);
  return false;
}
var signed = (kit, version, hash) => Buffer.from(`palien-update
${kit}
${version}
${hash}`);
var sha2562 = (buf) => crypto2.createHash("sha256").update(buf).digest("hex");
function unlock(buf, key) {
  const d = crypto2.createDecipheriv("aes-256-gcm", Buffer.from(key, "base64"), buf.subarray(0, 12));
  d.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([d.update(buf.subarray(28)), d.final()]);
}
var get = async (url, ms) => {
  const r = await fetch(url, { signal: AbortSignal.timeout(ms), cache: "no-store" });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r;
};
var Updater = class {
  constructor({ kit, version, file, url, key = null, publicKey = UPDATE_KEY }) {
    Object.assign(this, { kit, version, file, url, key, publicKey });
  }
  async check() {
    const m = await (await get(this.url, 6e3)).json();
    if (typeof m?.version !== "string" || !/^\d+\.\d+\.\d+$/.test(m.version) || !newer(m.version, this.version)) return null;
    const pub = crypto2.createPublicKey({ key: Buffer.from(this.publicKey, "base64"), format: "der", type: "spki" });
    if (!/^[a-f0-9]{64}$/.test(m.sha256) || !crypto2.verify(null, signed(this.kit, m.version, m.sha256), pub, Buffer.from(String(m.sig), "base64"))) throw new Error("bad signature");
    return m;
  }
  async install(m) {
    let data = Buffer.from(await (await get(new URL(m.file, this.url), 6e4)).arrayBuffer());
    if (data.length > BIG) throw new Error("file too large");
    if (this.key) data = unlock(data, this.key);
    if (sha2562(data) !== m.sha256) throw new Error("checksum mismatch");
    const next = this.file.replace(/\.mjs$/, ".new.mjs"), old = this.file.replace(/\.mjs$/, ".old.mjs");
    fs3.writeFileSync(next, data);
    try {
      const said = execFileSync(process.execPath, [next, "--version"], { timeout: 2e4, windowsHide: true, cwd: path2.dirname(this.file) }).toString().trim();
      if (said !== m.version) throw new Error(`unexpected version ${said.slice(0, 20)}`);
      fs3.copyFileSync(this.file, old);
      fs3.renameSync(next, this.file);
    } catch (e) {
      fs3.rmSync(next, { force: true });
      throw e;
    }
  }
  restart() {
    for (const s of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(s, () => {
    });
    process.exit(spawnSync(process.execPath, [this.file, ...process.argv.slice(2)], { stdio: "inherit" }).status ?? 1);
  }
  async atStart(say2) {
    let m;
    try {
      m = await this.check();
    } catch (e) {
      return void say2.failed?.(e.message, false);
    }
    if (!m) return;
    say2.found(m.version);
    try {
      await this.install(m);
    } catch (e) {
      return void say2.failed?.(e.message, true);
    }
    say2.done(m.version);
    this.restart();
  }
  watch(fn, every = 3 * 36e5) {
    let told = this.version;
    setInterval(async () => {
      const m = await this.check().catch(() => null);
      if (m && newer(m.version, told)) told = m.version, fn(m.version);
    }, every).unref();
  }
};

// server/public/http.mjs
import http from "node:http";
var esc = (s) => String(s).replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
var page = (s) => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(s.name)} - Palien server</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#18223f;color:#e3ebff;font:16px/1.5 system-ui,sans-serif}main{max-width:440px;margin:20px;padding:26px 30px;border-radius:20px;background:#2b3a61;text-align:center}h1{margin:0 0 4px}a{display:inline-block;margin-top:10px;padding:11px 24px;border-radius:12px;background:#f2b52a;color:#3a2200;font-weight:700;text-decoration:none}small{color:#a8b8d8}</style>
<main><h1>${esc(s.name)}</h1><p>${s.players} / ${s.max} players online${s.locked ? " &middot; password required" : ""}</p>${s.motd ? `<p>${esc(s.motd)}</p>` : ""}
<a href="${STORE_URL}">Palien on Steam</a><p><small>${s.official ? "This is the official Palien server. Open the game, choose Multiplayer and press Join." : "This is a community server for the game Palien. Open the game, choose Multiplayer and pick this server from the list, or type its address."}</small></p></main></html>`;
var createHttp = (status) => http.createServer((req, res) => {
  const url = String(req.url).split("?")[0];
  const send = (code, type, body, head = {}) => (res.writeHead(code, { "Content-Type": `${type}; charset=utf-8`, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...head }), res.end(req.method === "HEAD" ? void 0 : body));
  if (req.method !== "GET" && req.method !== "HEAD") return send(405, "text/plain", "Method not allowed");
  if (url === "/api/status") return send(200, "application/json", JSON.stringify(status()), { "Access-Control-Allow-Origin": "*" });
  if (url === "/") return send(200, "text/html", page(status()));
  return send(404, "text/plain", "Not found");
});

// server/public/server.mjs
var VERSION = true ? "1.4.3" : null;
if (process.argv.includes("--version")) console.log(VERSION), process.exit(0);
var HERE = path3.dirname(fileURLToPath(import.meta.url));
var CONFIG = path3.join(HERE, "settings.json");
var PLAYERS = path3.join(HERE, "players");
var BACKUPS = path3.join(HERE, "backups");
var WIN = process.platform === "win32";
var AUTO = process.argv.includes("--no-prompt");
var DEFAULTS = { serverName: "My Palien Server", maxPlayers: 20, port: 7777, welcomeMessage: "", password: "", showInServerList: true, openRouterPort: true, autoUpdate: true };
var c = (n) => (s) => process.stdout.isTTY ? `\x1B[${n}m${s}\x1B[0m` : String(s);
var bold = c("1");
var green = c("32;1");
var yellow = c("33;1");
var cyan = c("36;1");
var red = c("31;1");
var dim = c("90");
var say = (...a) => console.log(...a);
var line = () => say(dim("-".repeat(66)));
var rl;
var ask = async (q, def) => (await rl.question(`   ${q}${def !== "" ? dim(` [${def}]`) : ""}: `)).trim() || def;
var validPort = (v) => Number.isInteger(+v) && +v > 0 && +v < 65536 ? +v : DEFAULTS.port;
var clean = (d) => ({
  serverName: String(d.serverName ?? "").trim().slice(0, 40) || DEFAULTS.serverName,
  maxPlayers: Math.min(200, Math.max(1, parseInt(d.maxPlayers, 10) || DEFAULTS.maxPlayers)),
  port: validPort(d.port),
  welcomeMessage: String(d.welcomeMessage ?? "").slice(0, 180),
  password: String(d.password ?? "").slice(0, 40),
  showInServerList: d.showInServerList !== false,
  openRouterPort: d.openRouterPort !== false,
  autoUpdate: d.autoUpdate !== false
});
function readConfig() {
  let text;
  try {
    text = fs4.readFileSync(CONFIG, "utf8").replace(/^\uFEFF/, "");
  } catch {
    return null;
  }
  try {
    return clean(JSON.parse(text));
  } catch (e) {
    say(red("\n ! settings.json has a mistake in it: ") + e.message);
    say("   Fix it, or delete the file to answer the setup questions again.");
    process.exit(2);
  }
}
async function setup() {
  line();
  say(bold(" STEP 1 / 3 - Server settings"));
  say("   Press Enter to keep the value in brackets.\n");
  const d = { ...DEFAULTS };
  d.serverName = await ask("Server name (shown in the in-game list)", DEFAULTS.serverName);
  d.maxPlayers = await ask("Maximum players", DEFAULTS.maxPlayers);
  d.port = await ask("Port (leave as is if unsure)", DEFAULTS.port);
  d.welcomeMessage = await ask("Welcome message (optional)", "");
  d.password = await ask("Password (leave empty for a public server)", "");
  const cfg = clean(d);
  fs4.writeFileSync(CONFIG, JSON.stringify(cfg, null, 2));
  say(green("\n   Saved: ") + CONFIG);
  say(dim("   Edit this file later to change settings, or delete it to be asked again."));
  return cfg;
}
var ruleName = (port) => `Palien Server ${port}`;
var hasRule = (port) => spawnSync2("netsh", ["advfirewall", "firewall", "show", "rule", `name=${ruleName(port)}`], { windowsHide: true }).status === 0;
async function firewall(port) {
  if (!WIN || hasRule(port)) return;
  line();
  say(bold(" STEP 2 / 3 - Windows Firewall"));
  say(`   Windows must allow ${bold("TCP " + port)} so that players can connect.`);
  say('   Answer Y and I will add the rule. Click "Yes" if Windows asks for permission.\n');
  if (AUTO || /^n/i.test(await ask("Add the rule? (Y/N)", "Y"))) return say(yellow("   ! Not added - players may be unable to connect."));
  const args = `advfirewall firewall add rule name="${ruleName(port)}" dir=in action=allow protocol=TCP localport=${port}`;
  try {
    execFileSync2("powershell", ["-NoProfile", "-Command", `Start-Process netsh -Verb RunAs -Wait -WindowStyle Hidden -ArgumentList '${args}'`], { windowsHide: true, stdio: "ignore" });
  } catch {
  }
  if (hasRule(port)) return say(green("   Rule added."));
  say(yellow("   ! Could not add the rule. Open PowerShell as administrator and paste this:"));
  say(cyan(`     netsh ${args}`));
}
function backup() {
  try {
    if (!fs4.existsSync(PLAYERS) || !fs4.readdirSync(PLAYERS).length) return null;
    const d = /* @__PURE__ */ new Date(), to = path3.join(BACKUPS, `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
    fs4.cpSync(PLAYERS, to, { recursive: true });
    for (const old of fs4.readdirSync(BACKUPS).filter((f) => /^\d{4}-\d\d-\d\d$/.test(f)).sort().slice(0, -7)) fs4.rmSync(path3.join(BACKUPS, old), { recursive: true, force: true });
    return to;
  } catch (e) {
    say(yellow(`  ! Backup failed: ${e.message}`));
    return null;
  }
}
var master = { url: null, at: 0 };
async function findMaster() {
  if (Date.now() - master.at > 6e5 || !master.url) {
    try {
      const src = process.env.PALIEN_SERVERS_URL || SERVERS_URL;
      const d = await (await fetch(src, { signal: AbortSignal.timeout(6e3) })).json();
      const a = String(d.servers?.[0]?.address ?? "").trim().replace(/\/+$/, "");
      if (a) master = { at: Date.now(), url: /^https?:\/\//.test(a) ? a : `http://${/:\d+$/.test(a) ? a : `${a}:7777`}` };
    } catch {
    }
  }
  if (!master.url) throw new Error("official server address unknown");
  return master.url;
}
function listState(r, port, router) {
  if (r.ok) return say(green(`  Your server is visible in the in-game list (${r.address})`));
  if (r.why === "closed") {
    say(yellow(`  ! Not in the in-game list yet: ${r.address} cannot be reached from the internet.`));
    if (router?.ok) say("    The port is open on your router, so something else blocks it: antivirus or firewall on this computer, or a second router/modem in between.");
    else say(`    Open TCP ${port}: in your hosting provider's firewall, or as port forwarding on your home router. It will be listed automatically.`);
  } else if (r.why === "master") say(yellow("  ! The official server list is offline right now. This is not a problem with your server or your port.\n    I will keep trying; players can still join by address."));
  else say(yellow("  ! The server list did not accept this server (too many servers from the same IP?)."));
}
async function publicIp() {
  for (const url of ["https://api.ipify.org", "https://ifconfig.me/ip", "https://icanhazip.com"]) {
    try {
      const ip = (await (await fetch(url, { signal: AbortSignal.timeout(4e3) })).text()).trim();
      if (/^\d+\.\d+\.\d+\.\d+$/.test(ip)) return ip;
    } catch {
    }
  }
  return null;
}
function adminHelp(admins, fresh = false) {
  const list = admins.list();
  if (list.length) say(`      Admins: ${list.map((r) => r.name).join(", ")}`);
  if (!list.length || fresh) {
    say("      Join your server, open the chat (Enter) and type this:\n");
    say(`        ${cyan(bold(`/admin ${admins.code ?? admins.newCode()}`))}
`);
    say(dim("      Only you can see this code. It works once."));
  }
  say(dim("      Add another admin: type  admin PlayerName  in this window."));
}
function portHelp(port, router, lan) {
  if (router?.ok) {
    say(` ${bold("1)")} ${green(`Port ${router.external} is open on your router.`)} I did it for you, there is nothing to do.`);
    if (router.external !== port) say(dim(`      Port ${port} was taken on your router, so players use ${router.external}. The address below includes it.`));
    return;
  }
  say(` ${bold("1)")} Open TCP port ${bold(port)}:`);
  if (!router) {
    say("      - Rented server (VPS): in your provider's firewall panel, if it has one.");
    if (lan) say(`      - Home computer: forward TCP ${port} to ${lan} on your router.`);
    return;
  }
  if (router.why === "shared") {
    say(yellow("      ! Your router has no internet address of its own, so players cannot reach this computer."));
    say('      - Ask your internet provider for a public IP address (they call the current one "CGNAT").');
    say("      - Or your router is connected to a second modem/router: forward the port there too.");
    return say("      - Or run the server on a rented Windows or Linux server (VPS).");
  }
  say(yellow(`      ! I tried to open it on your router, but ${{ busy: "the port is used by another device", refused: "the router refused" }[router.why] ?? "the router did not answer"}.`));
  if (router.why === "busy") say('      - Choose another "port" in settings.json (for example 7790) and start the server again.');
  else say(`      - Easiest: open your router's page, turn on ${bold("UPnP")} and start the server again. I will do the rest.`);
  say(`      - By hand: forward TCP ${port} to ${lan ?? "this computer"} on your router.`);
  say("      - Rented server (VPS): use your provider's firewall panel, if it has one.");
}
async function guide(cfg, port, admins, router) {
  const ips = localIps(), ip = router?.ok && router.ip || (await publicIp() ?? ips.find((x) => !isPrivate(x)) ?? ips[0] ?? "127.0.0.1");
  const short = (x, p = port) => p === 7777 ? x : `${x}:${p}`;
  line();
  say(green(bold(` SERVER IS RUNNING - ${cfg.serverName}`)) + dim(`  (up to ${cfg.maxPlayers} players${cfg.password ? ", password protected" : ""})`));
  line();
  say(bold(" STEP 3 / 3 - Let players in\n"));
  portHelp(port, router, ips.includes(ip) ? null : ips[0]);
  say(`
 ${bold("2)")} Players join from the game: ${bold("Multiplayer > Server List")}, or by typing this address:
`);
  say(`        ${cyan(bold(short(ip, router?.ok ? router.external : port)))}`);
  if (ips[0] && ips[0] !== ip) {
    const lan = router?.svc?.local ?? ips[0];
    say(`      Playing on this computer or in the same home? Use this one instead:
`);
    say(`        ${cyan(bold(short(lan)))}`);
    say(dim("      Most home routers do not let you use the first address from inside your home."));
  }
  say(`
 ${bold("3)")} ${admins.list().length ? "Server admins" : bold("Make yourself admin")}
`);
  adminHelp(admins);
  say(`
 ${bold("4)")} Characters are saved in ${cyan(PLAYERS)}`);
  say(dim("      Backed up daily to the backups folder. Do not delete these folders."));
  line();
  say(` ${bold("Keep this window open")} - closing it stops the server. Type ${bold("help")} for commands.`);
  line();
}
var HELP = [
  ["players", "who is online"],
  ["say <message>", "write to everyone's chat"],
  ["kick <player>", "remove a player"],
  ["ban <player>", "block a player from joining"],
  ["unban <player>", "lift a ban"],
  ["admin <player>", "make a player admin (without a name: list, and a code for you)"],
  ["unadmin <player>", "take admin rights away"],
  ["transfer <old> > <new>", "move a character to another registration (player lost their browser data)"],
  ["backup", "back up the player files now"],
  ["address", "show the address again"],
  ["stop", "save and shut down"]
];
var WORLDS2 = { overworld: "Forest", nether: "Hell", ice: "Glacier" };
function commands(server, cfg, stop, router) {
  const { rooms } = server, { book } = rooms;
  rl.on("line", async (text) => {
    const [cmd, ...rest] = text.trim().split(/\s+/), arg = rest.join(" ");
    switch (cmd.toLowerCase()) {
      case "":
        return;
      case "players": {
        say(dim(`  Registered players: ${book.size}`));
        const list = [...rooms.players.values()];
        return say(list.length ? list.map((p) => `  ${p.name}${p.rec.admin ? yellow(" [admin]") : ""}  ${dim(`Lv.${p.level} - ${WORLDS2[p.room?.id] ?? "loading"}`)}`).join("\n") : "  Nobody is online.");
      }
      case "say":
        return arg ? (rooms.say(arg), say(green("  Sent"))) : say("  Usage: say Hello everyone");
      case "kick": {
        const p = rooms.find(arg);
        return p ? (server.kick(p), say(`  ${p.name} was kicked`)) : say("  No such player online. See: players");
      }
      case "ban":
      case "unban": {
        const r = book.byName(arg), ban = cmd.toLowerCase() === "ban";
        if (!r) return say("  No registered player with that name.");
        rooms.admins.ban(r, ban);
        return say(`  ${r.name}: ${ban ? "banned" : "unbanned"}`);
      }
      case "admin":
      case "unadmin": {
        const on = cmd.toLowerCase() === "admin";
        if (!arg && on) return adminHelp(rooms.admins, true);
        const r = book.byName(arg);
        if (!r) return say("  No registered player with that name. They must join your server once first.");
        rooms.admins.set(r, on);
        return say(on ? green(`  ${r.name} is now an admin. In the game: /help`) : `  ${r.name} is no longer an admin`);
      }
      case "transfer": {
        const [from, to] = arg.split(">").map((n) => book.byName(n));
        if (!from || !to || from === to) return say("  Usage: transfer OldName > NewName   (both must be registered here)");
        if (rooms.find(from.name) || rooms.find(to.name)) return say("  Both players must leave the game first.");
        if (!from.save) return say(`  ${from.name} has no saved character.`);
        backup();
        book.transfer(from, to);
        return say(`  Moved the character of ${from.name} to ${to.name}.`);
      }
      case "backup":
        return await book.flush(), say(`  ${backup() ?? "Nothing to back up yet."}`);
      case "address":
        return guide(cfg, server.port, rooms.admins, router?.state());
      case "stop":
        return stop();
      default:
        say(HELP.map(([k, d]) => `  ${bold(k.padEnd(24))} ${d}`).join("\n"));
    }
  });
}
var updater = VERSION && new Updater({ kit: "palien-server", version: VERSION, file: fileURLToPath(import.meta.url), url: process.env.PALIEN_UPDATE_URL || `https://raw.githubusercontent.com/${REPO}/main/update.json` });
async function update() {
  if (!updater || process.argv.includes("--no-update")) return;
  await updater.atStart({
    found: (v) => say(`
   New version ${bold(v)} is out. Updating...`),
    done: (v) => say(green(`   Updated to ${v}.`) + " Your settings and players are untouched.\n"),
    failed: (why, started) => say(started ? yellow(`   ! The update could not be installed (${why}). Starting the version you have.`) : dim(`   Could not check for updates (${why}).`))
  });
}
async function main() {
  if (WIN) process.title = "Palien Server";
  say(bold(cyan("\n   PALIEN COMMUNITY SERVER")) + dim(`   ${VERSION ?? ""}   ${REPO_URL}`));
  const known = readConfig();
  if (known?.autoUpdate !== false) await update();
  rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const cfg = known ?? (AUTO ? { ...DEFAULTS } : await setup());
  await firewall(cfg.port);
  const log = (s) => say(`${dim((/* @__PURE__ */ new Date()).toLocaleTimeString("en-GB"))} ${s}`);
  findMaster().catch(() => {
  });
  let server, router = null, seenAs = null;
  const owns = (host, port, ip) => {
    const r = router?.state();
    return isOwn({ port: server.port, external: r?.ok ? r.external : null, locals: localIps(), outside: r?.ip || seenAs || outside }, host, port, ip);
  };
  let outside = null;
  const look = async () => outside = await publicIp() ?? outside;
  try {
    fs4.mkdirSync(PLAYERS, { recursive: true });
    server = await startServer({ http: createHttp, port: cfg.port, name: cfg.serverName, max: cfg.maxPlayers, motd: cfg.welcomeMessage, password: cfg.password, identity: identity(path3.join(PLAYERS, "server-identity.key"), owns), io: fileIo(PLAYERS), log });
  } catch (e) {
    if (e.code === "EADDRINUSE") say(red(`
 ! Port ${cfg.port} is already in use.`) + ' Is the server already running in another window?\n   If not, change "port" in settings.json (for example 7778).');
    else say(red("\n ! Could not start the server: ") + e.message);
    process.exit(2);
  }
  backup();
  setInterval(async () => (await server.rooms.book.flush(), backup()), 24 * 36e5);
  look();
  setInterval(look, 6e5).unref();
  let stopping = false;
  const stop = async () => {
    if (stopping) return;
    stopping = true;
    say("  Saving and shutting down...");
    await Promise.all([server.close(), router?.close()]);
    process.exit(0);
  };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
  process.on("SIGHUP", stop);
  rl.on("SIGINT", stop);
  if (cfg.openRouterPort && localIps().length && localIps().every(isPrivate)) {
    say(dim("   Opening the port on your router..."));
    router = await openRouterPort(server.port, {
      onChange: (r) => r.ok ? log(green(`Port ${r.external} is open on your router${r.ip ? ` (${r.ip})` : ""}`)) : log(yellow("! The port on your router is closed. I will keep trying. Details: address"))
    });
  }
  await guide(cfg, server.port, server.rooms.admins, router?.state());
  commands(server, cfg, stop, router);
  if (cfg.autoUpdate) updater?.watch((v) => log(cyan(`Version ${v} is out. To update: type stop, then open start-server.bat again.`)));
  if (cfg.showInServerList)
    announcer({
      master: findMaster,
      info: () => ({ port: router?.state().ok ? router.state().external : server.port, name: cfg.serverName, max: cfg.maxPlayers, players: server.rooms.players.size, version: PROTOCOL, locked: !!cfg.password, motd: cfg.welcomeMessage, lan: `${router?.state().svc?.local ?? localIps().find(isPrivate) ?? ""}:${server.port}` }),
      onReply: (r) => seenAs = r.address?.split(":")[0] ?? seenAs,
      onState: (r) => listState(r, server.port, router?.state())
    });
}
process.on("uncaughtException", (e) => (console.error(red("! Unexpected error:"), e), process.exit(1)));
await main();
