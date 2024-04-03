var webSocket = function (m, f, d, k, u) {
  "use strict";

  class se extends f.ModuleData {
    constructor(t) {
      super(t), this.status = new f.Getter(() => this.parent.state.status), this._subjects = new f.Getter(() => this.parent.state.session?.subjects), this._providedToken = new f.Getter(() => this.parent.state.providedToken)
    }
  }

  var I = function (n, t) {
    return I = Object.setPrototypeOf || {__proto__: []} instanceof Array && function (e, r) {
      e.__proto__ = r
    } || function (e, r) {
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (e[i] = r[i])
    }, I(n, t)
  };

  function g(n, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
    I(n, t);

    function e() {
      this.constructor = n
    }

    n.prototype = t === null ? Object.create(t) : (e.prototype = t.prototype, new e)
  }

  var F = function () {
    return F = Object.assign || function (t) {
      for (var e, r = 1, i = arguments.length; r < i; r++) {
        e = arguments[r];
        for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o])
      }
      return t
    }, F.apply(this, arguments)
  };

  function N(n) {
    var t = typeof Symbol == "function" && Symbol.iterator, e = t && n[t], r = 0;
    if (e) return e.call(n);
    if (n && typeof n.length == "number") return {
      next: function () {
        return n && r >= n.length && (n = void 0), {value: n && n[r++], done: !n}
      }
    };
    throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
  }

  function E(n, t) {
    var e = typeof Symbol == "function" && n[Symbol.iterator];
    if (!e) return n;
    var r = e.call(n), i, o = [], a;
    try {
      for (; (t === void 0 || t-- > 0) && !(i = r.next()).done;) o.push(i.value)
    } catch (s) {
      a = {error: s}
    } finally {
      try {
        i && !i.done && (e = r.return) && e.call(r)
      } finally {
        if (a) throw a.error
      }
    }
    return o
  }

  function P(n, t, e) {
    if (e || arguments.length === 2) for (var r = 0, i = t.length, o; r < i; r++) (o || !(r in t)) && (o || (o = Array.prototype.slice.call(t, 0, r)), o[r] = t[r]);
    return n.concat(o || Array.prototype.slice.call(t))
  }

  function w(n) {
    return typeof n == "function"
  }

  function G(n) {
    var t = function (r) {
      Error.call(r), r.stack = new Error().stack
    }, e = n(t);
    return e.prototype = Object.create(Error.prototype), e.prototype.constructor = e, e
  }

  var D = G(function (n) {
    return function (e) {
      n(this), this.message = e ? e.length + ` errors occurred during unsubscription:
` + e.map(function (r, i) {
        return i + 1 + ") " + r.toString()
      }).join(`
  `) : "", this.name = "UnsubscriptionError", this.errors = e
    }
  });

  function B(n, t) {
    if (n) {
      var e = n.indexOf(t);
      0 <= e && n.splice(e, 1)
    }
  }

  var _ = function () {
    function n(t) {
      this.initialTeardown = t, this.closed = !1, this._parentage = null, this._finalizers = null
    }

    return n.prototype.unsubscribe = function () {
      var t, e, r, i, o;
      if (!this.closed) {
        this.closed = !0;
        var a = this._parentage;
        if (a) if (this._parentage = null, Array.isArray(a)) try {
          for (var s = N(a), c = s.next(); !c.done; c = s.next()) {
            var l = c.value;
            l.remove(this)
          }
        } catch (h) {
          t = {error: h}
        } finally {
          try {
            c && !c.done && (e = s.return) && e.call(s)
          } finally {
            if (t) throw t.error
          }
        } else a.remove(this);
        var p = this.initialTeardown;
        if (w(p)) try {
          p()
        } catch (h) {
          o = h instanceof D ? h.errors : [h]
        }
        var b = this._finalizers;
        if (b) {
          this._finalizers = null;
          try {
            for (var y = N(b), v = y.next(); !v.done; v = y.next()) {
              var T = v.value;
              try {
                J(T)
              } catch (h) {
                o = o ?? [], h instanceof D ? o = P(P([], E(o)), E(h.errors)) : o.push(h)
              }
            }
          } catch (h) {
            r = {error: h}
          } finally {
            try {
              v && !v.done && (i = y.return) && i.call(y)
            } finally {
              if (r) throw r.error
            }
          }
        }
        if (o) throw new D(o)
      }
    }, n.prototype.add = function (t) {
      var e;
      if (t && t !== this) if (this.closed) J(t); else {
        if (t instanceof n) {
          if (t.closed || t._hasParent(this)) return;
          t._addParent(this)
        }
        (this._finalizers = (e = this._finalizers) !== null && e !== void 0 ? e : []).push(t)
      }
    }, n.prototype._hasParent = function (t) {
      var e = this._parentage;
      return e === t || Array.isArray(e) && e.includes(t)
    }, n.prototype._addParent = function (t) {
      var e = this._parentage;
      this._parentage = Array.isArray(e) ? (e.push(t), e) : e ? [e, t] : t
    }, n.prototype._removeParent = function (t) {
      var e = this._parentage;
      e === t ? this._parentage = null : Array.isArray(e) && B(e, t)
    }, n.prototype.remove = function (t) {
      var e = this._finalizers;
      e && B(e, t), t instanceof n && t._removeParent(this)
    }, n.EMPTY = function () {
      var t = new n;
      return t.closed = !0, t
    }(), n
  }(), V = _.EMPTY;

  function K(n) {
    return n instanceof _ || n && "closed" in n && w(n.remove) && w(n.add) && w(n.unsubscribe)
  }

  function J(n) {
    w(n) ? n() : n.unsubscribe()
  }

  var q = {
    onUnhandledError: null,
    onStoppedNotification: null,
    Promise: void 0,
    useDeprecatedSynchronousErrorHandling: !1,
    useDeprecatedNextContext: !1
  }, R = {
    setTimeout: function (n, t) {
      for (var e = [], r = 2; r < arguments.length; r++) e[r - 2] = arguments[r];
      var i = R.delegate;
      return i?.setTimeout ? i.setTimeout.apply(i, P([n, t], E(e))) : setTimeout.apply(void 0, P([n, t], E(e)))
    }, clearTimeout: function (n) {
      var t = R.delegate;
      return (t?.clearTimeout || clearTimeout)(n)
    }, delegate: void 0
  };

  function ae(n) {
    R.setTimeout(function () {
      throw n
    })
  }

  function Q() {
  }

  function M(n) {
    n()
  }

  var C = function (n) {
    g(t, n);

    function t(e) {
      var r = n.call(this) || this;
      return r.isStopped = !1, e ? (r.destination = e, K(e) && e.add(r)) : r.destination = de, r
    }

    return t.create = function (e, r, i) {
      return new L(e, r, i)
    }, t.prototype.next = function (e) {
      this.isStopped || this._next(e)
    }, t.prototype.error = function (e) {
      this.isStopped || (this.isStopped = !0, this._error(e))
    }, t.prototype.complete = function () {
      this.isStopped || (this.isStopped = !0, this._complete())
    }, t.prototype.unsubscribe = function () {
      this.closed || (this.isStopped = !0, n.prototype.unsubscribe.call(this), this.destination = null)
    }, t.prototype._next = function (e) {
      this.destination.next(e)
    }, t.prototype._error = function (e) {
      try {
        this.destination.error(e)
      } finally {
        this.unsubscribe()
      }
    }, t.prototype._complete = function () {
      try {
        this.destination.complete()
      } finally {
        this.unsubscribe()
      }
    }, t
  }(_), ce = Function.prototype.bind;

  function H(n, t) {
    return ce.call(n, t)
  }

  var le = function () {
    function n(t) {
      this.partialObserver = t
    }

    return n.prototype.next = function (t) {
      var e = this.partialObserver;
      if (e.next) try {
        e.next(t)
      } catch (r) {
        W(r)
      }
    }, n.prototype.error = function (t) {
      var e = this.partialObserver;
      if (e.error) try {
        e.error(t)
      } catch (r) {
        W(r)
      } else W(t)
    }, n.prototype.complete = function () {
      var t = this.partialObserver;
      if (t.complete) try {
        t.complete()
      } catch (e) {
        W(e)
      }
    }, n
  }(), L = function (n) {
    g(t, n);

    function t(e, r, i) {
      var o = n.call(this) || this, a;
      if (w(e) || !e) a = {next: e ?? void 0, error: r ?? void 0, complete: i ?? void 0}; else {
        var s;
        o && q.useDeprecatedNextContext ? (s = Object.create(e), s.unsubscribe = function () {
          return o.unsubscribe()
        }, a = {next: e.next && H(e.next, s), error: e.error && H(e.error, s), complete: e.complete && H(e.complete, s)}) : a = e
      }
      return o.destination = new le(a), o
    }

    return t
  }(C);

  function W(n) {
    ae(n)
  }

  function ue(n) {
    throw n
  }

  var de = {closed: !0, next: Q, error: ue, complete: Q}, fe = function () {
    return typeof Symbol == "function" && Symbol.observable || "@@observable"
  }();

  function pe(n) {
    return n
  }

  function he(n) {
    return n.length === 0 ? pe : n.length === 1 ? n[0] : function (e) {
      return n.reduce(function (r, i) {
        return i(r)
      }, e)
    }
  }

  var O = function () {
    function n(t) {
      t && (this._subscribe = t)
    }

    return n.prototype.lift = function (t) {
      var e = new n;
      return e.source = this, e.operator = t, e
    }, n.prototype.subscribe = function (t, e, r) {
      var i = this, o = ye(t) ? t : new L(t, e, r);
      return M(function () {
        var a = i, s = a.operator, c = a.source;
        o.add(s ? s.call(o, c) : c ? i._subscribe(o) : i._trySubscribe(o))
      }), o
    }, n.prototype._trySubscribe = function (t) {
      try {
        return this._subscribe(t)
      } catch (e) {
        t.error(e)
      }
    }, n.prototype.forEach = function (t, e) {
      var r = this;
      return e = X(e), new e(function (i, o) {
        var a = new L({
          next: function (s) {
            try {
              t(s)
            } catch (c) {
              o(c), a.unsubscribe()
            }
          }, error: o, complete: i
        });
        r.subscribe(a)
      })
    }, n.prototype._subscribe = function (t) {
      var e;
      return (e = this.source) === null || e === void 0 ? void 0 : e.subscribe(t)
    }, n.prototype[fe] = function () {
      return this
    }, n.prototype.pipe = function () {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      return he(t)(this)
    }, n.prototype.toPromise = function (t) {
      var e = this;
      return t = X(t), new t(function (r, i) {
        var o;
        e.subscribe(function (a) {
          return o = a
        }, function (a) {
          return i(a)
        }, function () {
          return r(o)
        })
      })
    }, n.create = function (t) {
      return new n(t)
    }, n
  }();

  function X(n) {
    var t;
    return (t = n ?? q.Promise) !== null && t !== void 0 ? t : Promise
  }

  function be(n) {
    return n && w(n.next) && w(n.error) && w(n.complete)
  }

  function ye(n) {
    return n && n instanceof C || be(n) && K(n)
  }

  var ve = G(function (n) {
      return function () {
        n(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed"
      }
    }), U = function (n) {
      g(t, n);

      function t() {
        var e = n.call(this) || this;
        return e.closed = !1, e.currentObservers = null, e.observers = [], e.isStopped = !1, e.hasError = !1, e.thrownError = null, e
      }

      return t.prototype.lift = function (e) {
        var r = new z(this, this);
        return r.operator = e, r
      }, t.prototype._throwIfClosed = function () {
        if (this.closed) throw new ve
      }, t.prototype.next = function (e) {
        var r = this;
        M(function () {
          var i, o;
          if (r._throwIfClosed(), !r.isStopped) {
            r.currentObservers || (r.currentObservers = Array.from(r.observers));
            try {
              for (var a = N(r.currentObservers), s = a.next(); !s.done; s = a.next()) {
                var c = s.value;
                c.next(e)
              }
            } catch (l) {
              i = {error: l}
            } finally {
              try {
                s && !s.done && (o = a.return) && o.call(a)
              } finally {
                if (i) throw i.error
              }
            }
          }
        })
      }, t.prototype.error = function (e) {
        var r = this;
        M(function () {
          if (r._throwIfClosed(), !r.isStopped) {
            r.hasError = r.isStopped = !0, r.thrownError = e;
            for (var i = r.observers; i.length;) i.shift().error(e)
          }
        })
      }, t.prototype.complete = function () {
        var e = this;
        M(function () {
          if (e._throwIfClosed(), !e.isStopped) {
            e.isStopped = !0;
            for (var r = e.observers; r.length;) r.shift().complete()
          }
        })
      }, t.prototype.unsubscribe = function () {
        this.isStopped = this.closed = !0, this.observers = this.currentObservers = null
      }, Object.defineProperty(t.prototype, "observed", {
        get: function () {
          var e;
          return ((e = this.observers) === null || e === void 0 ? void 0 : e.length) > 0
        }, enumerable: !1, configurable: !0
      }), t.prototype._trySubscribe = function (e) {
        return this._throwIfClosed(), n.prototype._trySubscribe.call(this, e)
      }, t.prototype._subscribe = function (e) {
        return this._throwIfClosed(), this._checkFinalizedStatuses(e), this._innerSubscribe(e)
      }, t.prototype._innerSubscribe = function (e) {
        var r = this, i = this, o = i.hasError, a = i.isStopped, s = i.observers;
        return o || a ? V : (this.currentObservers = null, s.push(e), new _(function () {
          r.currentObservers = null, B(s, e)
        }))
      }, t.prototype._checkFinalizedStatuses = function (e) {
        var r = this, i = r.hasError, o = r.thrownError, a = r.isStopped;
        i ? e.error(o) : a && e.complete()
      }, t.prototype.asObservable = function () {
        var e = new O;
        return e.source = this, e
      }, t.create = function (e, r) {
        return new z(e, r)
      }, t
    }(O), z = function (n) {
      g(t, n);

      function t(e, r) {
        var i = n.call(this) || this;
        return i.destination = e, i.source = r, i
      }

      return t.prototype.next = function (e) {
        var r, i;
        (i = (r = this.destination) === null || r === void 0 ? void 0 : r.next) === null || i === void 0 || i.call(r, e)
      }, t.prototype.error = function (e) {
        var r, i;
        (i = (r = this.destination) === null || r === void 0 ? void 0 : r.error) === null || i === void 0 || i.call(r, e)
      }, t.prototype.complete = function () {
        var e, r;
        (r = (e = this.destination) === null || e === void 0 ? void 0 : e.complete) === null || r === void 0 || r.call(e)
      }, t.prototype._subscribe = function (e) {
        var r, i;
        return (i = (r = this.source) === null || r === void 0 ? void 0 : r.subscribe(e)) !== null && i !== void 0 ? i : V
      }, t
    }(U), Z = {
      now: function () {
        return (Z.delegate || Date).now()
      }, delegate: void 0
    }, j = function (n) {
      g(t, n);

      function t(e, r, i) {
        e === void 0 && (e = 1 / 0), r === void 0 && (r = 1 / 0), i === void 0 && (i = Z);
        var o = n.call(this) || this;
        return o._bufferSize = e, o._windowTime = r, o._timestampProvider = i, o._buffer = [], o._infiniteTimeWindow = !0, o._infiniteTimeWindow = r === 1 / 0, o._bufferSize = Math.max(1, e), o._windowTime = Math.max(1, r), o
      }

      return t.prototype.next = function (e) {
        var r = this, i = r.isStopped, o = r._buffer, a = r._infiniteTimeWindow, s = r._timestampProvider, c = r._windowTime;
        i || (o.push(e), !a && o.push(s.now() + c)), this._trimBuffer(), n.prototype.next.call(this, e)
      }, t.prototype._subscribe = function (e) {
        this._throwIfClosed(), this._trimBuffer();
        for (var r = this._innerSubscribe(e), i = this, o = i._infiniteTimeWindow, a = i._buffer, s = a.slice(), c = 0; c < s.length && !e.closed; c += o ? 1 : 2) e.next(s[c]);
        return this._checkFinalizedStatuses(e), r
      }, t.prototype._trimBuffer = function () {
        var e = this, r = e._bufferSize, i = e._timestampProvider, o = e._buffer, a = e._infiniteTimeWindow, s = (a ? 1 : 2) * r;
        if (r < 1 / 0 && s < o.length && o.splice(0, o.length - s), !a) {
          for (var c = i.now(), l = 0, p = 1; p < o.length && o[p] <= c; p += 2) l = p;
          l && o.splice(0, l + 1)
        }
      }, t
    }(U), we = {
      url: "", deserializer: function (n) {
        return JSON.parse(n.data)
      }, serializer: function (n) {
        return JSON.stringify(n)
      }
    },
    ke = "WebSocketSubject.error must be called with an object with an error code, and an optional reason: { code: number, reason: string }",
    ge = function (n) {
      g(t, n);

      function t(e, r) {
        var i = n.call(this) || this;
        if (i._socket = null, e instanceof O) i.destination = r, i.source = e; else {
          var o = i._config = F({}, we);
          if (i._output = new U, typeof e == "string") o.url = e; else for (var a in e) e.hasOwnProperty(a) && (o[a] = e[a]);
          if (!o.WebSocketCtor && WebSocket) o.WebSocketCtor = WebSocket; else if (!o.WebSocketCtor) throw new Error("no WebSocket constructor can be found");
          i.destination = new j
        }
        return i
      }

      return t.prototype.lift = function (e) {
        var r = new t(this._config, this.destination);
        return r.operator = e, r.source = this, r
      }, t.prototype._resetState = function () {
        this._socket = null, this.source || (this.destination = new j), this._output = new U
      }, t.prototype.multiplex = function (e, r, i) {
        var o = this;
        return new O(function (a) {
          try {
            o.next(e())
          } catch (c) {
            a.error(c)
          }
          var s = o.subscribe({
            next: function (c) {
              try {
                i(c) && a.next(c)
              } catch (l) {
                a.error(l)
              }
            }, error: function (c) {
              return a.error(c)
            }, complete: function () {
              return a.complete()
            }
          });
          return function () {
            try {
              o.next(r())
            } catch (c) {
              a.error(c)
            }
            s.unsubscribe()
          }
        })
      }, t.prototype._connectSocket = function () {
        var e = this, r = this._config, i = r.WebSocketCtor, o = r.protocol, a = r.url, s = r.binaryType, c = this._output, l = null;
        try {
          l = o ? new i(a, o) : new i(a), this._socket = l, s && (this._socket.binaryType = s)
        } catch (b) {
          c.error(b);
          return
        }
        var p = new _(function () {
          e._socket = null, l && l.readyState === 1 && l.close()
        });
        l.onopen = function (b) {
          var y = e._socket;
          if (!y) {
            l.close(), e._resetState();
            return
          }
          var v = e._config.openObserver;
          v && v.next(b);
          var T = e.destination;
          e.destination = C.create(function (h) {
            if (l.readyState === 1) try {
              var A = e._config.serializer;
              l.send(A(h))
            } catch (je) {
              e.destination.error(je)
            }
          }, function (h) {
            var A = e._config.closingObserver;
            A && A.next(void 0), h && h.code ? l.close(h.code, h.reason) : c.error(new TypeError(ke)), e._resetState()
          }, function () {
            var h = e._config.closingObserver;
            h && h.next(void 0), l.close(), e._resetState()
          }), T && T instanceof j && p.add(T.subscribe(e.destination))
        }, l.onerror = function (b) {
          e._resetState(), c.error(b)
        }, l.onclose = function (b) {
          l === e._socket && e._resetState();
          var y = e._config.closeObserver;
          y && y.next(b), b.wasClean ? c.complete() : c.error(b)
        }, l.onmessage = function (b) {
          try {
            var y = e._config.deserializer;
            c.next(y(b))
          } catch (v) {
            c.error(v)
          }
        }
      }, t.prototype._subscribe = function (e) {
        var r = this, i = this.source;
        return i ? i.subscribe(e) : (this._socket || this._connectSocket(), this._output.subscribe(e), e.add(function () {
          var o = r._socket;
          r._output.observers.length === 0 && (o && (o.readyState === 1 || o.readyState === 0) && o.close(), r._resetState())
        }), e)
      }, t.prototype.unsubscribe = function () {
        var e = this._socket;
        e && (e.readyState === 1 || e.readyState === 0) && e.close(), this._resetState(), n.prototype.unsubscribe.call(this)
      }, t
    }(z);

  function _e(n) {
    return new ge(n)
  }

  class S extends Error {
    constructor(t) {
      super(t), this.name = "ConnectionFailed", Object.setPrototypeOf(this, S.prototype)
    }
  }

  let Se = class extends u.MessageType {
    constructor() {
      super("websocket.public.server.v1.Message", [{no: 1, name: "name", kind: "scalar", T: 9}, {
        no: 2,
        name: "data",
        kind: "scalar",
        T: 12
      }])
    }

    create(t) {
      const e = globalThis.Object.create(this.messagePrototype);
      return e.name = "", e.data = new Uint8Array(0), t !== void 0 && u.reflectionMergePartial(this, e, t), e
    }

    internalBinaryRead(t, e, r, i) {
      let o = i ?? this.create(), a = t.pos + e;
      for (; t.pos < a;) {
        let [s, c] = t.tag();
        switch (s) {
          case 1:
            o.name = t.string();
            break;
          case 2:
            o.data = t.bytes();
            break;
          default:
            let l = r.readUnknownField;
            if (l === "throw") throw new globalThis.Error(`Unknown field ${s} (wire type ${c}) for ${this.typeName}`);
            let p = t.skip(c);
            l !== !1 && (l === !0 ? u.UnknownFieldHandler.onRead : l)(this.typeName, o, s, c, p)
        }
      }
      return o
    }

    internalBinaryWrite(t, e, r) {
      t.name !== "" && e.tag(1, u.WireType.LengthDelimited).string(t.name), t.data.length && e.tag(2, u.WireType.LengthDelimited).bytes(t.data);
      let i = r.writeUnknownFields;
      return i !== !1 && (i == !0 ? u.UnknownFieldHandler.onWrite : i)(this.typeName, t, e), e
    }
  };
  const Te = new Se;

  class me extends u.MessageType {
    constructor() {
      super("websocket.public.server.v1.Session", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "token",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "user_id", kind: "scalar", T: 9}, {no: 4, name: "subjects", kind: "scalar", repeat: 2, T: 9}, {
        no: 5,
        name: "websocket_id",
        kind: "scalar",
        T: 9
      }])
    }

    create(t) {
      const e = globalThis.Object.create(this.messagePrototype);
      return e.id = "", e.token = "", e.userId = "", e.subjects = [], e.websocketId = "", t !== void 0 && u.reflectionMergePartial(this, e, t), e
    }

    internalBinaryRead(t, e, r, i) {
      let o = i ?? this.create(), a = t.pos + e;
      for (; t.pos < a;) {
        let [s, c] = t.tag();
        switch (s) {
          case 1:
            o.id = t.string();
            break;
          case 2:
            o.token = t.string();
            break;
          case 3:
            o.userId = t.string();
            break;
          case 4:
            o.subjects.push(t.string());
            break;
          case 5:
            o.websocketId = t.string();
            break;
          default:
            let l = r.readUnknownField;
            if (l === "throw") throw new globalThis.Error(`Unknown field ${s} (wire type ${c}) for ${this.typeName}`);
            let p = t.skip(c);
            l !== !1 && (l === !0 ? u.UnknownFieldHandler.onRead : l)(this.typeName, o, s, c, p)
        }
      }
      return o
    }

    internalBinaryWrite(t, e, r) {
      t.id !== "" && e.tag(1, u.WireType.LengthDelimited).string(t.id), t.token !== "" && e.tag(2, u.WireType.LengthDelimited).string(t.token), t.userId !== "" && e.tag(3, u.WireType.LengthDelimited).string(t.userId);
      for (let o = 0; o < t.subjects.length; o++) e.tag(4, u.WireType.LengthDelimited).string(t.subjects[o]);
      t.websocketId !== "" && e.tag(5, u.WireType.LengthDelimited).string(t.websocketId);
      let i = r.writeUnknownFields;
      return i !== !1 && (i == !0 ? u.UnknownFieldHandler.onWrite : i)(this.typeName, t, e), e
    }
  }

  const x = new me;

  class Ee extends u.MessageType {
    constructor() {
      super("websocket.public.client.v1.Message", [{no: 1, name: "tag", kind: "scalar", T: 9}, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "data", kind: "scalar", T: 12}])
    }

    create(t) {
      const e = globalThis.Object.create(this.messagePrototype);
      return e.tag = "", e.name = "", e.data = new Uint8Array(0), t !== void 0 && u.reflectionMergePartial(this, e, t), e
    }

    internalBinaryRead(t, e, r, i) {
      let o = i ?? this.create(), a = t.pos + e;
      for (; t.pos < a;) {
        let [s, c] = t.tag();
        switch (s) {
          case 1:
            o.tag = t.string();
            break;
          case 2:
            o.name = t.string();
            break;
          case 3:
            o.data = t.bytes();
            break;
          default:
            let l = r.readUnknownField;
            if (l === "throw") throw new globalThis.Error(`Unknown field ${s} (wire type ${c}) for ${this.typeName}`);
            let p = t.skip(c);
            l !== !1 && (l === !0 ? u.UnknownFieldHandler.onRead : l)(this.typeName, o, s, c, p)
        }
      }
      return o
    }

    internalBinaryWrite(t, e, r) {
      t.tag !== "" && e.tag(1, u.WireType.LengthDelimited).string(t.tag), t.name !== "" && e.tag(2, u.WireType.LengthDelimited).string(t.name), t.data.length && e.tag(3, u.WireType.LengthDelimited).bytes(t.data);
      let i = r.writeUnknownFields;
      return i !== !1 && (i == !0 ? u.UnknownFieldHandler.onWrite : i)(this.typeName, t, e), e
    }
  }

  const ee = new Ee;
  var te = (n => (n[n.Unknown = 0] = "Unknown", n[n.Failure = 1] = "Failure", n[n.Timeout = 2] = "Timeout", n[n.Relocate = 3] = "Relocate", n[n.Disconnect = 4] = "Disconnect", n[n.Reintegrate = 5] = "Reintegrate", n))(te || {});

  class Pe extends u.MessageType {
    constructor() {
      super("websocket.public.server.v1.HandshakePacket", [{no: 1, name: "session", kind: "message", T: () => x}])
    }

    create(t) {
      const e = globalThis.Object.create(this.messagePrototype);
      return t !== void 0 && u.reflectionMergePartial(this, e, t), e
    }

    internalBinaryRead(t, e, r, i) {
      let o = i ?? this.create(), a = t.pos + e;
      for (; t.pos < a;) {
        let [s, c] = t.tag();
        switch (s) {
          case 1:
            o.session = x.internalBinaryRead(t, t.uint32(), r, o.session);
            break;
          default:
            let l = r.readUnknownField;
            if (l === "throw") throw new globalThis.Error(`Unknown field ${s} (wire type ${c}) for ${this.typeName}`);
            let p = t.skip(c);
            l !== !1 && (l === !0 ? u.UnknownFieldHandler.onRead : l)(this.typeName, o, s, c, p)
        }
      }
      return o
    }

    internalBinaryWrite(t, e, r) {
      t.session && x.internalBinaryWrite(t.session, e.tag(1, u.WireType.LengthDelimited).fork(), r).join();
      let i = r.writeUnknownFields;
      return i !== !1 && (i == !0 ? u.UnknownFieldHandler.onWrite : i)(this.typeName, t, e), e
    }
  }

  const ne = new Pe;
  let Me = class extends u.MessageType {
    constructor() {
      super("websocket.public.server.v1.HeartbeatPacket", [{no: 1, name: "round", kind: "scalar", T: 3, L: 0}])
    }

    create(t) {
      const e = globalThis.Object.create(this.messagePrototype);
      return e.round = 0n, t !== void 0 && u.reflectionMergePartial(this, e, t), e
    }

    internalBinaryRead(t, e, r, i) {
      let o = i ?? this.create(), a = t.pos + e;
      for (; t.pos < a;) {
        let [s, c] = t.tag();
        switch (s) {
          case 1:
            o.round = t.int64().toBigInt();
            break;
          default:
            let l = r.readUnknownField;
            if (l === "throw") throw new globalThis.Error(`Unknown field ${s} (wire type ${c}) for ${this.typeName}`);
            let p = t.skip(c);
            l !== !1 && (l === !0 ? u.UnknownFieldHandler.onRead : l)(this.typeName, o, s, c, p)
        }
      }
      return o
    }

    internalBinaryWrite(t, e, r) {
      t.round !== 0n && e.tag(1, u.WireType.Varint).int64(t.round);
      let i = r.writeUnknownFields;
      return i !== !1 && (i == !0 ? u.UnknownFieldHandler.onWrite : i)(this.typeName, t, e), e
    }
  };
  const re = new Me;
  let We = class extends u.MessageType {
    constructor() {
      super("websocket.public.server.v1.DisconnectPacket", [{
        no: 1,
        name: "cause",
        kind: "enum",
        T: () => ["websocket.public.server.v1.Cause", te]
      }])
    }

    create(t) {
      const e = globalThis.Object.create(this.messagePrototype);
      return e.cause = 0, t !== void 0 && u.reflectionMergePartial(this, e, t), e
    }

    internalBinaryRead(t, e, r, i) {
      let o = i ?? this.create(), a = t.pos + e;
      for (; t.pos < a;) {
        let [s, c] = t.tag();
        switch (s) {
          case 1:
            o.cause = t.int32();
            break;
          default:
            let l = r.readUnknownField;
            if (l === "throw") throw new globalThis.Error(`Unknown field ${s} (wire type ${c}) for ${this.typeName}`);
            let p = t.skip(c);
            l !== !1 && (l === !0 ? u.UnknownFieldHandler.onRead : l)(this.typeName, o, s, c, p)
        }
      }
      return o
    }

    internalBinaryWrite(t, e, r) {
      t.cause !== 0 && e.tag(1, u.WireType.Varint).int32(t.cause);
      let i = r.writeUnknownFields;
      return i !== !1 && (i == !0 ? u.UnknownFieldHandler.onWrite : i)(this.typeName, t, e), e
    }
  };
  const Oe = new We;

  class Ue extends u.MessageType {
    constructor() {
      super("websocket.public.server.v1.AcknowledgePacket", [{no: 1, name: "tag", kind: "scalar", T: 9}, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }])
    }

    create(t) {
      const e = globalThis.Object.create(this.messagePrototype);
      return e.tag = "", e.error = "", t !== void 0 && u.reflectionMergePartial(this, e, t), e
    }

    internalBinaryRead(t, e, r, i) {
      let o = i ?? this.create(), a = t.pos + e;
      for (; t.pos < a;) {
        let [s, c] = t.tag();
        switch (s) {
          case 1:
            o.tag = t.string();
            break;
          case 2:
            o.error = t.string();
            break;
          default:
            let l = r.readUnknownField;
            if (l === "throw") throw new globalThis.Error(`Unknown field ${s} (wire type ${c}) for ${this.typeName}`);
            let p = t.skip(c);
            l !== !1 && (l === !0 ? u.UnknownFieldHandler.onRead : l)(this.typeName, o, s, c, p)
        }
      }
      return o
    }

    internalBinaryWrite(t, e, r) {
      t.tag !== "" && e.tag(1, u.WireType.LengthDelimited).string(t.tag), t.error !== "" && e.tag(2, u.WireType.LengthDelimited).string(t.error);
      let i = r.writeUnknownFields;
      return i !== !1 && (i == !0 ? u.UnknownFieldHandler.onWrite : i)(this.typeName, t, e), e
    }
  }

  const ie = new Ue;

  class $e extends u.MessageType {
    constructor() {
      super("websocket.public.client.v1.HeartbeatPacket", [])
    }

    create(t) {
      const e = globalThis.Object.create(this.messagePrototype);
      return t !== void 0 && u.reflectionMergePartial(this, e, t), e
    }

    internalBinaryRead(t, e, r, i) {
      return i ?? this.create()
    }

    internalBinaryWrite(t, e, r) {
      let i = r.writeUnknownFields;
      return i !== !1 && (i == !0 ? u.UnknownFieldHandler.onWrite : i)(this.typeName, t, e), e
    }
  }

  const Ae = new $e;

  class Ie extends u.MessageType {
    constructor() {
      super("websocket.public.client.v1.DisconnectPacket", [])
    }

    create(t) {
      const e = globalThis.Object.create(this.messagePrototype);
      return t !== void 0 && u.reflectionMergePartial(this, e, t), e
    }

    internalBinaryRead(t, e, r, i) {
      return i ?? this.create()
    }

    internalBinaryWrite(t, e, r) {
      let i = r.writeUnknownFields;
      return i !== !1 && (i == !0 ? u.UnknownFieldHandler.onWrite : i)(this.typeName, t, e), e
    }
  }

  const Fe = new Ie;

  class Ne extends f.ModuleActions {
    constructor(t) {
      super(t), this.prepareMessage = e => {
        const r = f.getPacketType(e), i = ee.create();
        return i.name = r.typeName, i.data = r.toBinary(e), i.tag = crypto.randomUUID(), i
      }
    }

    async open(t) {
      const e = this.parent.state.status;
      if (!(e === "interrupted" || e === "idle")) throw new f.ActionCallError("WebSocket is already connecting or connected. Use disconnect before.");
      if (this.parent.userModule.data.status.val() !== "active") throw new f.ActionCallError("Provided UserModule is not set up - use open action on UserModule");
      const i = t || this.parent.userModule.data._token.val();
      k.runInAction(() => {
        this.parent.state.status = "loading", this.parent.state.providedToken = i
      });
      const o = this.parent.config.serializer || (s => s), a = this.parent.config.deserializer || (s => s.data);
      return this.parent.webSocket = _e({
        url: "wss://ws." + this.parent.userModule.data._host.val() + "/connect" + window.dev._.webSocketUrlBreaker + "?token=" + i,
        protocol: ["binary"],
        serializer: o,
        deserializer: a,
        closeObserver: {
          next: () => {
            this.parent.logger.debug("WebSocket - closeObserver");
            try {
              this._closeConnection()
            } catch (s) {
              if (s instanceof f.InstanceDestroyedError) return;
              throw s
            }
          }
        },
        closingObserver: {
          next: () => {
            this.parent.logger.debug("WebSocket - closingObserver");
            try {
              this._closeConnection()
            } catch (s) {
              if (s instanceof f.InstanceDestroyedError) return;
              throw s
            }
          }
        },
        openObserver: {
          next: () => {
            this.parent.logger.debug("WebSocket - openObserver")
          }
        }
      }), this.parent.webSocketSub = this.parent.webSocket?.pipe(d.mergeMap(s => d.from(f.blob2uint(s))), d.map(s => Te.fromBinary(s)), d.catchError(s => d.EMPTY)).subscribe({
        next: s => {
          this.parent.events._onAnyMessage$.next(s)
        }
      }), new Promise((s, c) => {
        this.parent.data.status.onChange(l => {
          if (l === "connected") {
            s();
            return
          } else if (l === "interrupted") {
            c(new S("Websocket connection canceled"));
            return
          }
        })
      })
    }

    close() {
      const t = this.parent.state.status;
      if (t === "idle") throw new f.ActionCallError("WebSocket is already disconnected. You can use this action only while connecting or connected.");
      t === "connected" && this.sendDisconnectPacket(), k.runInAction(() => {
        this.parent.state.status = "idle", this.parent.state.session = void 0, this.parent.state.providedToken = void 0
      }), this._closeConnection()
    }

    sendDisconnectPacket() {
      const e = Fe.create();
      this._sendPacket(e, !1)
    }

    _sendPacket(t, e = !0) {
      if (this.parent.state.status !== "connected") {
        if (e) return Promise.reject(new f.ActionCallError("No connection with WebSocket"));
        throw new f.ActionCallError("No connection with WebSocket")
      }
      const r = this.prepareMessage(t);
      if (this.parent.webSocket?.next(ee.toBinary(r)), !!e) return d.firstValueFrom(d.race(this.parent.events._onAcknowledgePacket$.pipe(d.filter(i => i.tag === r.tag), d.mergeMap(i => i.error ? d.throwError(() => new f.ActionCallError(i.error)) : d.of(i))), f.Getter.asObservable(this.parent.data.status).pipe(d.filter(i => i !== "connected"), d.concatMap(() => d.throwError(() => new S("State changed to disconnected while waiting for AcknowledgePacket"))))))
    }

    _deserializeMessage(t, e) {
      return e.fromBinary(t.data)
    }

    _sendHeartbeatPacket() {
      const e = Ae.create();
      this._sendPacket(e, !1)
    }

    _closeConnection() {
      this.parent.webSocketSub?.unsubscribe(), this.parent.webSocket?.unsubscribe(), this.parent.state.status !== "idle" && k.runInAction(() => {
        this.parent.state.status = "interrupted"
      })
    }
  }

  class De extends f.ModuleEvents {
    constructor(t) {
      super(t), this._onAcknowledgePacket$ = new d.Subject, this._onAnyMessage$ = new d.Subject, this._onUnhandledMessage$ = new d.Subject, this._onMessage = f.asListenerCreator(this._onUnhandledMessage$)
    }
  }

  window.dev = {
    ...window.dev, ignoreHeartbeat: !1, wsToggle: n => {
      window.dev.ignoreHeartbeat = !n, window.dev._.webSocketUrlBreaker = n ? "" : "x"
    }, _: {webSocketUrlBreaker: ""}
  };

  function Be(n) {
    return n.events._onAnyMessage$.subscribe(t => {
      switch (t.name) {
        case re.typeName: {
          if (window.dev.ignoreHeartbeat) return;
          const e = n.actions._deserializeMessage(t, re);
          k.runInAction(() => n.state.roundTrip = Number(e.round)), n.actions._sendHeartbeatPacket();
          break
        }
        case ie.typeName: {
          const e = n.actions._deserializeMessage(t, ie);
          n.events._onAcknowledgePacket$.next(e);
          break
        }
        case ne.typeName: {
          const e = n.actions._deserializeMessage(t, ne);
          k.runInAction(() => {
            n.state.session = e.session, n.state.status = "connected"
          });
          break
        }
        case Oe.typeName:
          break;
        default: {
          n.events._onUnhandledMessage$.next(t);
          break
        }
      }
    })
  }

  function Re(n) {
    const t = n.events._onAnyMessage$.pipe(d.timeout($.WEBSOCKET_TIMEOUT + n.state.roundTrip), d.catchError(i => (n.actions._closeConnection(), d.throwError(() => i)))),
      r = f.Getter.asObservable(!0, n.data.status).pipe(d.switchMap(i => d.iif(() => i === "connected", t, d.EMPTY)), d.retry()).subscribe();
    return r.unsubscribe.bind(r)
  }

  const Ce = {roundTrip: f.PriorityLevel.LOW}, He = {status: "idle", session: void 0, providedToken: void 0, roundTrip: 0};
  let $ = class extends f.Module {
    constructor(t) {
      super({
        name: "WebSocket",
        initialState: He,
        config: t.config || {},
        data: se,
        events: De,
        actions: Ne,
        plugins: t.plugins,
        statePriority: Ce
      }), this.args = t, window.zdkLatestModules ? window.zdkLatestModules[this.name] = this : window.zdkLatestModules = {[this.name]: this}, this.userModule = t.userModule, this.unlisteners.set("messagesHandlers", Be(this)), this.unlisteners.set("websocketTimeout", Re(this)), this.unlisteners.set("userModuleStatus", this.userModule.data.status.onChange(e => {
        this.data.status.val() !== "idle" && e !== "active" && this.actions.close()
      }))
    }

    destroy() {
      try {
        this.actions.close()
      } catch (t) {
        if (!(t instanceof f.ActionCallError)) throw t
      }
      super.destroy()
    }
  };
  $.WEBSOCKET_TIMEOUT = 6e3, $.ACKNOWLEDGE_MESSAGE_TIMEOUT = 15e3;
  const Le = {retryCount: 0}, Y = class extends f.Plugin {
    constructor(n) {
      super({
        name: "WebSocketReconnection",
        initialState: Le,
        parent: n
      }), this.unlisteners.set("reconnection", f.Getter.asObservable(n.data.status).pipe(d.switchMap(t => {
        if (t !== "interrupted") return d.EMPTY;
        if (!n.state.providedToken) throw new Error("The providedToken doesnt exist - cannot reconnect");
        const e = Y.RECONNECTION_DELAYS[Math.min(this.state.retryCount, Y.RECONNECTION_DELAYS.length - 1)];
        k.runInAction(() => this.state.retryCount++);
        const r = n.state?.session?.token || n.state.providedToken;
        return n.logger.debug(`WebSocket: reconnect with ${n.state?.session?.token ? "SESSION" : "PROVIDED"} token in ${e}ms.`), d.timer(e).pipe(d.switchMap(() => d.from(n.actions.open(r))), d.catchError(i => i instanceof S ? d.EMPTY : d.throwError(() => i)))
      })).subscribe()), this.unlisteners.set("retryCountResetter", f.Getter.asObservable(n.data.status).pipe(d.filter(t => t === "connected" || t === "idle"), d.tap(() => k.runInAction(() => this.state.retryCount = 0))).subscribe())
    }
  };
  let oe = Y;
  oe.RECONNECTION_DELAYS = [0, 1e3, 2e3, 3e3, 4e3, 5e3, 6e3, 7e3, 8e3, 9e3, 1e4, 15e3, 2e4];

  function ze(n) {
    return new $(n)
  }

  return m.WebSocketReconnection = oe, m.createWebSocket = ze, Object.defineProperty(m, Symbol.toStringTag, {value: "Module"}), m
}({}, core, core.rxjs, core.mobx, core.protobuf_ts_runtime);
