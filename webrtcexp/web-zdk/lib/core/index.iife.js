var core = function (k) {
  "use strict";
  var Zi = function (t, e) {
    return Zi = Object.setPrototypeOf || {__proto__: []} instanceof Array && function (r, n) {
      r.__proto__ = n
    } || function (r, n) {
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (r[i] = n[i])
    }, Zi(t, e)
  };

  function Z(t, e) {
    if (typeof e != "function" && e !== null) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    Zi(t, e);

    function r() {
      this.constructor = t
    }

    t.prototype = e === null ? Object.create(e) : (r.prototype = e.prototype, new r)
  }

  function vy(t, e, r, n) {
    function i(o) {
      return o instanceof r ? o : new r(function (a) {
        a(o)
      })
    }

    return new (r || (r = Promise))(function (o, a) {
      function s(c) {
        try {
          f(n.next(c))
        } catch (l) {
          a(l)
        }
      }

      function u(c) {
        try {
          f(n.throw(c))
        } catch (l) {
          a(l)
        }
      }

      function f(c) {
        c.done ? o(c.value) : i(c.value).then(s, u)
      }

      f((n = n.apply(t, e || [])).next())
    })
  }

  function Qi(t, e) {
    var r = {
      label: 0, sent: function () {
        if (o[0] & 1) throw o[1];
        return o[1]
      }, trys: [], ops: []
    }, n, i, o, a;
    return a = {next: s(0), throw: s(1), return: s(2)}, typeof Symbol == "function" && (a[Symbol.iterator] = function () {
      return this
    }), a;

    function s(f) {
      return function (c) {
        return u([f, c])
      }
    }

    function u(f) {
      if (n) throw new TypeError("Generator is already executing.");
      for (; a && (a = 0, f[0] && (r = 0)), r;) try {
        if (n = 1, i && (o = f[0] & 2 ? i.return : f[0] ? i.throw || ((o = i.return) && o.call(i), 0) : i.next) && !(o = o.call(i, f[1])).done) return o;
        switch (i = 0, o && (f = [f[0] & 2, o.value]), f[0]) {
          case 0:
          case 1:
            o = f;
            break;
          case 4:
            return r.label++, {value: f[1], done: !1};
          case 5:
            r.label++, i = f[1], f = [0];
            continue;
          case 7:
            f = r.ops.pop(), r.trys.pop();
            continue;
          default:
            if (o = r.trys, !(o = o.length > 0 && o[o.length - 1]) && (f[0] === 6 || f[0] === 2)) {
              r = 0;
              continue
            }
            if (f[0] === 3 && (!o || f[1] > o[0] && f[1] < o[3])) {
              r.label = f[1];
              break
            }
            if (f[0] === 6 && r.label < o[1]) {
              r.label = o[1], o = f;
              break
            }
            if (o && r.label < o[2]) {
              r.label = o[2], r.ops.push(f);
              break
            }
            o[2] && r.ops.pop(), r.trys.pop();
            continue
        }
        f = e.call(t, r)
      } catch (c) {
        f = [6, c], i = 0
      } finally {
        n = o = 0
      }
      if (f[0] & 5) throw f[1];
      return {value: f[0] ? f[1] : void 0, done: !0}
    }
  }

  function be(t) {
    var e = typeof Symbol == "function" && Symbol.iterator, r = e && t[e], n = 0;
    if (r) return r.call(t);
    if (t && typeof t.length == "number") return {
      next: function () {
        return t && n >= t.length && (t = void 0), {value: t && t[n++], done: !t}
      }
    };
    throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.")
  }

  function q(t, e) {
    var r = typeof Symbol == "function" && t[Symbol.iterator];
    if (!r) return t;
    var n = r.call(t), i, o = [], a;
    try {
      for (; (e === void 0 || e-- > 0) && !(i = n.next()).done;) o.push(i.value)
    } catch (s) {
      a = {error: s}
    } finally {
      try {
        i && !i.done && (r = n.return) && r.call(n)
      } finally {
        if (a) throw a.error
      }
    }
    return o
  }

  function W(t, e, r) {
    if (r || arguments.length === 2) for (var n = 0, i = e.length, o; n < i; n++) (o || !(n in e)) && (o || (o = Array.prototype.slice.call(e, 0, n)), o[n] = e[n]);
    return t.concat(o || Array.prototype.slice.call(e))
  }

  function Wt(t) {
    return this instanceof Wt ? (this.v = t, this) : new Wt(t)
  }

  function dy(t, e, r) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var n = r.apply(t, e || []), i, o = [];
    return i = {}, a("next"), a("throw"), a("return"), i[Symbol.asyncIterator] = function () {
      return this
    }, i;

    function a(h) {
      n[h] && (i[h] = function (v) {
        return new Promise(function (y, b) {
          o.push([h, v, y, b]) > 1 || s(h, v)
        })
      })
    }

    function s(h, v) {
      try {
        u(n[h](v))
      } catch (y) {
        l(o[0][3], y)
      }
    }

    function u(h) {
      h.value instanceof Wt ? Promise.resolve(h.value.v).then(f, c) : l(o[0][2], h)
    }

    function f(h) {
      s("next", h)
    }

    function c(h) {
      s("throw", h)
    }

    function l(h, v) {
      h(v), o.shift(), o.length && s(o[0][0], o[0][1])
    }
  }

  function yy(t) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var e = t[Symbol.asyncIterator], r;
    return e ? e.call(t) : (t = typeof be == "function" ? be(t) : t[Symbol.iterator](), r = {}, n("next"), n("throw"), n("return"), r[Symbol.asyncIterator] = function () {
      return this
    }, r);

    function n(o) {
      r[o] = t[o] && function (a) {
        return new Promise(function (s, u) {
          a = t[o](a), i(s, u, a.done, a.value)
        })
      }
    }

    function i(o, a, s, u) {
      Promise.resolve(u).then(function (f) {
        o({value: f, done: s})
      }, a)
    }
  }

  function C(t) {
    return typeof t == "function"
  }

  function At(t) {
    var e = function (n) {
      Error.call(n), n.stack = new Error().stack
    }, r = t(e);
    return r.prototype = Object.create(Error.prototype), r.prototype.constructor = r, r
  }

  var mn = At(function (t) {
    return function (r) {
      t(this), this.message = r ? r.length + ` errors occurred during unsubscription:
` + r.map(function (n, i) {
        return i + 1 + ") " + n.toString()
      }).join(`
  `) : "", this.name = "UnsubscriptionError", this.errors = r
    }
  });

  function Ye(t, e) {
    if (t) {
      var r = t.indexOf(e);
      0 <= r && t.splice(r, 1)
    }
  }

  var se = function () {
    function t(e) {
      this.initialTeardown = e, this.closed = !1, this._parentage = null, this._finalizers = null
    }

    return t.prototype.unsubscribe = function () {
      var e, r, n, i, o;
      if (!this.closed) {
        this.closed = !0;
        var a = this._parentage;
        if (a) if (this._parentage = null, Array.isArray(a)) try {
          for (var s = be(a), u = s.next(); !u.done; u = s.next()) {
            var f = u.value;
            f.remove(this)
          }
        } catch (b) {
          e = {error: b}
        } finally {
          try {
            u && !u.done && (r = s.return) && r.call(s)
          } finally {
            if (e) throw e.error
          }
        } else a.remove(this);
        var c = this.initialTeardown;
        if (C(c)) try {
          c()
        } catch (b) {
          o = b instanceof mn ? b.errors : [b]
        }
        var l = this._finalizers;
        if (l) {
          this._finalizers = null;
          try {
            for (var h = be(l), v = h.next(); !v.done; v = h.next()) {
              var y = v.value;
              try {
                xu(y)
              } catch (b) {
                o = o ?? [], b instanceof mn ? o = W(W([], q(o)), q(b.errors)) : o.push(b)
              }
            }
          } catch (b) {
            n = {error: b}
          } finally {
            try {
              v && !v.done && (i = h.return) && i.call(h)
            } finally {
              if (n) throw n.error
            }
          }
        }
        if (o) throw new mn(o)
      }
    }, t.prototype.add = function (e) {
      var r;
      if (e && e !== this) if (this.closed) xu(e); else {
        if (e instanceof t) {
          if (e.closed || e._hasParent(this)) return;
          e._addParent(this)
        }
        (this._finalizers = (r = this._finalizers) !== null && r !== void 0 ? r : []).push(e)
      }
    }, t.prototype._hasParent = function (e) {
      var r = this._parentage;
      return r === e || Array.isArray(r) && r.includes(e)
    }, t.prototype._addParent = function (e) {
      var r = this._parentage;
      this._parentage = Array.isArray(r) ? (r.push(e), r) : r ? [r, e] : e
    }, t.prototype._removeParent = function (e) {
      var r = this._parentage;
      r === e ? this._parentage = null : Array.isArray(r) && Ye(r, e)
    }, t.prototype.remove = function (e) {
      var r = this._finalizers;
      r && Ye(r, e), e instanceof t && e._removeParent(this)
    }, t.EMPTY = function () {
      var e = new t;
      return e.closed = !0, e
    }(), t
  }(), Iu = se.EMPTY;

  function Tu(t) {
    return t instanceof se || t && "closed" in t && C(t.remove) && C(t.add) && C(t.unsubscribe)
  }

  function xu(t) {
    C(t) ? t() : t.unsubscribe()
  }

  var st = {
    onUnhandledError: null,
    onStoppedNotification: null,
    Promise: void 0,
    useDeprecatedSynchronousErrorHandling: !1,
    useDeprecatedNextContext: !1
  }, bn = {
    setTimeout: function (t, e) {
      for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
      var i = bn.delegate;
      return i?.setTimeout ? i.setTimeout.apply(i, W([t, e], q(r))) : setTimeout.apply(void 0, W([t, e], q(r)))
    }, clearTimeout: function (t) {
      var e = bn.delegate;
      return (e?.clearTimeout || clearTimeout)(t)
    }, delegate: void 0
  };

  function Du(t) {
    bn.setTimeout(function () {
      var e = st.onUnhandledError;
      if (e) e(t); else throw t
    })
  }

  function Q() {
  }

  var my = function () {
    return eo("C", void 0, void 0)
  }();

  function by(t) {
    return eo("E", void 0, t)
  }

  function gy(t) {
    return eo("N", t, void 0)
  }

  function eo(t, e, r) {
    return {kind: t, value: e, error: r}
  }

  var Nt = null;

  function gn(t) {
    if (st.useDeprecatedSynchronousErrorHandling) {
      var e = !Nt;
      if (e && (Nt = {errorThrown: !1, error: null}), t(), e) {
        var r = Nt, n = r.errorThrown, i = r.error;
        if (Nt = null, n) throw i
      }
    } else t()
  }

  function _y(t) {
    st.useDeprecatedSynchronousErrorHandling && Nt && (Nt.errorThrown = !0, Nt.error = t)
  }

  var _n = function (t) {
    Z(e, t);

    function e(r) {
      var n = t.call(this) || this;
      return n.isStopped = !1, r ? (n.destination = r, Tu(r) && r.add(n)) : n.destination = Sy, n
    }

    return e.create = function (r, n, i) {
      return new Gt(r, n, i)
    }, e.prototype.next = function (r) {
      this.isStopped ? ro(gy(r), this) : this._next(r)
    }, e.prototype.error = function (r) {
      this.isStopped ? ro(by(r), this) : (this.isStopped = !0, this._error(r))
    }, e.prototype.complete = function () {
      this.isStopped ? ro(my, this) : (this.isStopped = !0, this._complete())
    }, e.prototype.unsubscribe = function () {
      this.closed || (this.isStopped = !0, t.prototype.unsubscribe.call(this), this.destination = null)
    }, e.prototype._next = function (r) {
      this.destination.next(r)
    }, e.prototype._error = function (r) {
      try {
        this.destination.error(r)
      } finally {
        this.unsubscribe()
      }
    }, e.prototype._complete = function () {
      try {
        this.destination.complete()
      } finally {
        this.unsubscribe()
      }
    }, e
  }(se), wy = Function.prototype.bind;

  function to(t, e) {
    return wy.call(t, e)
  }

  var Oy = function () {
    function t(e) {
      this.partialObserver = e
    }

    return t.prototype.next = function (e) {
      var r = this.partialObserver;
      if (r.next) try {
        r.next(e)
      } catch (n) {
        wn(n)
      }
    }, t.prototype.error = function (e) {
      var r = this.partialObserver;
      if (r.error) try {
        r.error(e)
      } catch (n) {
        wn(n)
      } else wn(e)
    }, t.prototype.complete = function () {
      var e = this.partialObserver;
      if (e.complete) try {
        e.complete()
      } catch (r) {
        wn(r)
      }
    }, t
  }(), Gt = function (t) {
    Z(e, t);

    function e(r, n, i) {
      var o = t.call(this) || this, a;
      if (C(r) || !r) a = {next: r ?? void 0, error: n ?? void 0, complete: i ?? void 0}; else {
        var s;
        o && st.useDeprecatedNextContext ? (s = Object.create(r), s.unsubscribe = function () {
          return o.unsubscribe()
        }, a = {next: r.next && to(r.next, s), error: r.error && to(r.error, s), complete: r.complete && to(r.complete, s)}) : a = r
      }
      return o.destination = new Oy(a), o
    }

    return e
  }(_n);

  function wn(t) {
    st.useDeprecatedSynchronousErrorHandling ? _y(t) : Du(t)
  }

  function Ey(t) {
    throw t
  }

  function ro(t, e) {
    var r = st.onStoppedNotification;
    r && bn.setTimeout(function () {
      return r(t, e)
    })
  }

  var Sy = {closed: !0, next: Q, error: Ey, complete: Q}, On = function () {
    return typeof Symbol == "function" && Symbol.observable || "@@observable"
  }();

  function ie(t) {
    return t
  }

  function En() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return Pu(t)
  }

  function Pu(t) {
    return t.length === 0 ? ie : t.length === 1 ? t[0] : function (r) {
      return t.reduce(function (n, i) {
        return i(n)
      }, r)
    }
  }

  var F = function () {
    function t(e) {
      e && (this._subscribe = e)
    }

    return t.prototype.lift = function (e) {
      var r = new t;
      return r.source = this, r.operator = e, r
    }, t.prototype.subscribe = function (e, r, n) {
      var i = this, o = Ny(e) ? e : new Gt(e, r, n);
      return gn(function () {
        var a = i, s = a.operator, u = a.source;
        o.add(s ? s.call(o, u) : u ? i._subscribe(o) : i._trySubscribe(o))
      }), o
    }, t.prototype._trySubscribe = function (e) {
      try {
        return this._subscribe(e)
      } catch (r) {
        e.error(r)
      }
    }, t.prototype.forEach = function (e, r) {
      var n = this;
      return r = $u(r), new r(function (i, o) {
        var a = new Gt({
          next: function (s) {
            try {
              e(s)
            } catch (u) {
              o(u), a.unsubscribe()
            }
          }, error: o, complete: i
        });
        n.subscribe(a)
      })
    }, t.prototype._subscribe = function (e) {
      var r;
      return (r = this.source) === null || r === void 0 ? void 0 : r.subscribe(e)
    }, t.prototype[On] = function () {
      return this
    }, t.prototype.pipe = function () {
      for (var e = [], r = 0; r < arguments.length; r++) e[r] = arguments[r];
      return Pu(e)(this)
    }, t.prototype.toPromise = function (e) {
      var r = this;
      return e = $u(e), new e(function (n, i) {
        var o;
        r.subscribe(function (a) {
          return o = a
        }, function (a) {
          return i(a)
        }, function () {
          return n(o)
        })
      })
    }, t.create = function (e) {
      return new t(e)
    }, t
  }();

  function $u(t) {
    var e;
    return (e = t ?? st.Promise) !== null && e !== void 0 ? e : Promise
  }

  function Ay(t) {
    return t && C(t.next) && C(t.error) && C(t.complete)
  }

  function Ny(t) {
    return t && t instanceof _n || Ay(t) && Tu(t)
  }

  function Ru(t) {
    return C(t?.lift)
  }

  function P(t) {
    return function (e) {
      if (Ru(e)) return e.lift(function (r) {
        try {
          return t(r, this)
        } catch (n) {
          this.error(n)
        }
      });
      throw new TypeError("Unable to lift unknown Observable type")
    }
  }

  function x(t, e, r, n, i) {
    return new no(t, e, r, n, i)
  }

  var no = function (t) {
    Z(e, t);

    function e(r, n, i, o, a, s) {
      var u = t.call(this, r) || this;
      return u.onFinalize = a, u.shouldUnsubscribe = s, u._next = n ? function (f) {
        try {
          n(f)
        } catch (c) {
          r.error(c)
        }
      } : t.prototype._next, u._error = o ? function (f) {
        try {
          o(f)
        } catch (c) {
          r.error(c)
        } finally {
          this.unsubscribe()
        }
      } : t.prototype._error, u._complete = i ? function () {
        try {
          i()
        } catch (f) {
          r.error(f)
        } finally {
          this.unsubscribe()
        }
      } : t.prototype._complete, u
    }

    return e.prototype.unsubscribe = function () {
      var r;
      if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
        var n = this.closed;
        t.prototype.unsubscribe.call(this), !n && ((r = this.onFinalize) === null || r === void 0 || r.call(this))
      }
    }, e
  }(_n);

  function ju() {
    return P(function (t, e) {
      var r = null;
      t._refCount++;
      var n = x(e, void 0, void 0, void 0, function () {
        if (!t || t._refCount <= 0 || 0 < --t._refCount) {
          r = null;
          return
        }
        var i = t._connection, o = r;
        r = null, i && (!o || i === o) && i.unsubscribe(), e.unsubscribe()
      });
      t.subscribe(n), n.closed || (r = t.connect())
    })
  }

  var Sn = function (t) {
    Z(e, t);

    function e(r, n) {
      var i = t.call(this) || this;
      return i.source = r, i.subjectFactory = n, i._subject = null, i._refCount = 0, i._connection = null, Ru(r) && (i.lift = r.lift), i
    }

    return e.prototype._subscribe = function (r) {
      return this.getSubject().subscribe(r)
    }, e.prototype.getSubject = function () {
      var r = this._subject;
      return (!r || r.isStopped) && (this._subject = this.subjectFactory()), this._subject
    }, e.prototype._teardown = function () {
      this._refCount = 0;
      var r = this._connection;
      this._subject = this._connection = null, r?.unsubscribe()
    }, e.prototype.connect = function () {
      var r = this, n = this._connection;
      if (!n) {
        n = this._connection = new se;
        var i = this.getSubject();
        n.add(this.source.subscribe(x(i, void 0, function () {
          r._teardown(), i.complete()
        }, function (o) {
          r._teardown(), i.error(o)
        }, function () {
          return r._teardown()
        }))), n.closed && (this._connection = null, n = se.EMPTY)
      }
      return n
    }, e.prototype.refCount = function () {
      return ju()(this)
    }, e
  }(F), Vu = {
    now: function () {
      return (Vu.delegate || performance).now()
    }, delegate: void 0
  }, It = {
    schedule: function (t) {
      var e = requestAnimationFrame, r = cancelAnimationFrame, n = It.delegate;
      n && (e = n.requestAnimationFrame, r = n.cancelAnimationFrame);
      var i = e(function (o) {
        r = void 0, t(o)
      });
      return new se(function () {
        return r?.(i)
      })
    }, requestAnimationFrame: function () {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      var r = It.delegate;
      return (r?.requestAnimationFrame || requestAnimationFrame).apply(void 0, W([], q(t)))
    }, cancelAnimationFrame: function () {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      var r = It.delegate;
      return (r?.cancelAnimationFrame || cancelAnimationFrame).apply(void 0, W([], q(t)))
    }, delegate: void 0
  };

  function Iy(t) {
    return t ? Cu(t) : Ty
  }

  function Cu(t) {
    return new F(function (e) {
      var r = t || Vu, n = r.now(), i = 0, o = function () {
        e.closed || (i = It.requestAnimationFrame(function (a) {
          i = 0;
          var s = r.now();
          e.next({timestamp: t ? s : a, elapsed: s - n}), o()
        }))
      };
      return o(), function () {
        i && It.cancelAnimationFrame(i)
      }
    })
  }

  var Ty = Cu(), Bu = At(function (t) {
    return function () {
      t(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed"
    }
  }), K = function (t) {
    Z(e, t);

    function e() {
      var r = t.call(this) || this;
      return r.closed = !1, r.currentObservers = null, r.observers = [], r.isStopped = !1, r.hasError = !1, r.thrownError = null, r
    }

    return e.prototype.lift = function (r) {
      var n = new Mu(this, this);
      return n.operator = r, n
    }, e.prototype._throwIfClosed = function () {
      if (this.closed) throw new Bu
    }, e.prototype.next = function (r) {
      var n = this;
      gn(function () {
        var i, o;
        if (n._throwIfClosed(), !n.isStopped) {
          n.currentObservers || (n.currentObservers = Array.from(n.observers));
          try {
            for (var a = be(n.currentObservers), s = a.next(); !s.done; s = a.next()) {
              var u = s.value;
              u.next(r)
            }
          } catch (f) {
            i = {error: f}
          } finally {
            try {
              s && !s.done && (o = a.return) && o.call(a)
            } finally {
              if (i) throw i.error
            }
          }
        }
      })
    }, e.prototype.error = function (r) {
      var n = this;
      gn(function () {
        if (n._throwIfClosed(), !n.isStopped) {
          n.hasError = n.isStopped = !0, n.thrownError = r;
          for (var i = n.observers; i.length;) i.shift().error(r)
        }
      })
    }, e.prototype.complete = function () {
      var r = this;
      gn(function () {
        if (r._throwIfClosed(), !r.isStopped) {
          r.isStopped = !0;
          for (var n = r.observers; n.length;) n.shift().complete()
        }
      })
    }, e.prototype.unsubscribe = function () {
      this.isStopped = this.closed = !0, this.observers = this.currentObservers = null
    }, Object.defineProperty(e.prototype, "observed", {
      get: function () {
        var r;
        return ((r = this.observers) === null || r === void 0 ? void 0 : r.length) > 0
      }, enumerable: !1, configurable: !0
    }), e.prototype._trySubscribe = function (r) {
      return this._throwIfClosed(), t.prototype._trySubscribe.call(this, r)
    }, e.prototype._subscribe = function (r) {
      return this._throwIfClosed(), this._checkFinalizedStatuses(r), this._innerSubscribe(r)
    }, e.prototype._innerSubscribe = function (r) {
      var n = this, i = this, o = i.hasError, a = i.isStopped, s = i.observers;
      return o || a ? Iu : (this.currentObservers = null, s.push(r), new se(function () {
        n.currentObservers = null, Ye(s, r)
      }))
    }, e.prototype._checkFinalizedStatuses = function (r) {
      var n = this, i = n.hasError, o = n.thrownError, a = n.isStopped;
      i ? r.error(o) : a && r.complete()
    }, e.prototype.asObservable = function () {
      var r = new F;
      return r.source = this, r
    }, e.create = function (r, n) {
      return new Mu(r, n)
    }, e
  }(F), Mu = function (t) {
    Z(e, t);

    function e(r, n) {
      var i = t.call(this) || this;
      return i.destination = r, i.source = n, i
    }

    return e.prototype.next = function (r) {
      var n, i;
      (i = (n = this.destination) === null || n === void 0 ? void 0 : n.next) === null || i === void 0 || i.call(n, r)
    }, e.prototype.error = function (r) {
      var n, i;
      (i = (n = this.destination) === null || n === void 0 ? void 0 : n.error) === null || i === void 0 || i.call(n, r)
    }, e.prototype.complete = function () {
      var r, n;
      (n = (r = this.destination) === null || r === void 0 ? void 0 : r.complete) === null || n === void 0 || n.call(r)
    }, e.prototype._subscribe = function (r) {
      var n, i;
      return (i = (n = this.source) === null || n === void 0 ? void 0 : n.subscribe(r)) !== null && i !== void 0 ? i : Iu
    }, e
  }(K), Fu = function (t) {
    Z(e, t);

    function e(r) {
      var n = t.call(this) || this;
      return n._value = r, n
    }

    return Object.defineProperty(e.prototype, "value", {
      get: function () {
        return this.getValue()
      }, enumerable: !1, configurable: !0
    }), e.prototype._subscribe = function (r) {
      var n = t.prototype._subscribe.call(this, r);
      return !n.closed && r.next(this._value), n
    }, e.prototype.getValue = function () {
      var r = this, n = r.hasError, i = r.thrownError, o = r._value;
      if (n) throw i;
      return this._throwIfClosed(), o
    }, e.prototype.next = function (r) {
      t.prototype.next.call(this, this._value = r)
    }, e
  }(K), An = {
    now: function () {
      return (An.delegate || Date).now()
    }, delegate: void 0
  }, io = function (t) {
    Z(e, t);

    function e(r, n, i) {
      r === void 0 && (r = 1 / 0), n === void 0 && (n = 1 / 0), i === void 0 && (i = An);
      var o = t.call(this) || this;
      return o._bufferSize = r, o._windowTime = n, o._timestampProvider = i, o._buffer = [], o._infiniteTimeWindow = !0, o._infiniteTimeWindow = n === 1 / 0, o._bufferSize = Math.max(1, r), o._windowTime = Math.max(1, n), o
    }

    return e.prototype.next = function (r) {
      var n = this, i = n.isStopped, o = n._buffer, a = n._infiniteTimeWindow, s = n._timestampProvider, u = n._windowTime;
      i || (o.push(r), !a && o.push(s.now() + u)), this._trimBuffer(), t.prototype.next.call(this, r)
    }, e.prototype._subscribe = function (r) {
      this._throwIfClosed(), this._trimBuffer();
      for (var n = this._innerSubscribe(r), i = this, o = i._infiniteTimeWindow, a = i._buffer, s = a.slice(), u = 0; u < s.length && !r.closed; u += o ? 1 : 2) r.next(s[u]);
      return this._checkFinalizedStatuses(r), n
    }, e.prototype._trimBuffer = function () {
      var r = this, n = r._bufferSize, i = r._timestampProvider, o = r._buffer, a = r._infiniteTimeWindow, s = (a ? 1 : 2) * n;
      if (n < 1 / 0 && s < o.length && o.splice(0, o.length - s), !a) {
        for (var u = i.now(), f = 0, c = 1; c < o.length && o[c] <= u; c += 2) f = c;
        f && o.splice(0, f + 1)
      }
    }, e
  }(K), oo = function (t) {
    Z(e, t);

    function e() {
      var r = t !== null && t.apply(this, arguments) || this;
      return r._value = null, r._hasValue = !1, r._isComplete = !1, r
    }

    return e.prototype._checkFinalizedStatuses = function (r) {
      var n = this, i = n.hasError, o = n._hasValue, a = n._value, s = n.thrownError, u = n.isStopped, f = n._isComplete;
      i ? r.error(s) : (u || f) && (o && r.next(a), r.complete())
    }, e.prototype.next = function (r) {
      this.isStopped || (this._value = r, this._hasValue = !0)
    }, e.prototype.complete = function () {
      var r = this, n = r._hasValue, i = r._value, o = r._isComplete;
      o || (this._isComplete = !0, n && t.prototype.next.call(this, i), t.prototype.complete.call(this))
    }, e
  }(K), xy = function (t) {
    Z(e, t);

    function e(r, n) {
      return t.call(this) || this
    }

    return e.prototype.schedule = function (r, n) {
      return this
    }, e
  }(se), Nn = {
    setInterval: function (t, e) {
      for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
      var i = Nn.delegate;
      return i?.setInterval ? i.setInterval.apply(i, W([t, e], q(r))) : setInterval.apply(void 0, W([t, e], q(r)))
    }, clearInterval: function (t) {
      var e = Nn.delegate;
      return (e?.clearInterval || clearInterval)(t)
    }, delegate: void 0
  }, Er = function (t) {
    Z(e, t);

    function e(r, n) {
      var i = t.call(this, r, n) || this;
      return i.scheduler = r, i.work = n, i.pending = !1, i
    }

    return e.prototype.schedule = function (r, n) {
      var i;
      if (n === void 0 && (n = 0), this.closed) return this;
      this.state = r;
      var o = this.id, a = this.scheduler;
      return o != null && (this.id = this.recycleAsyncId(a, o, n)), this.pending = !0, this.delay = n, this.id = (i = this.id) !== null && i !== void 0 ? i : this.requestAsyncId(a, this.id, n), this
    }, e.prototype.requestAsyncId = function (r, n, i) {
      return i === void 0 && (i = 0), Nn.setInterval(r.flush.bind(r, this), i)
    }, e.prototype.recycleAsyncId = function (r, n, i) {
      if (i === void 0 && (i = 0), i != null && this.delay === i && this.pending === !1) return n;
      n != null && Nn.clearInterval(n)
    }, e.prototype.execute = function (r, n) {
      if (this.closed) return new Error("executing a cancelled action");
      this.pending = !1;
      var i = this._execute(r, n);
      if (i) return i;
      this.pending === !1 && this.id != null && (this.id = this.recycleAsyncId(this.scheduler, this.id, null))
    }, e.prototype._execute = function (r, n) {
      var i = !1, o;
      try {
        this.work(r)
      } catch (a) {
        i = !0, o = a || new Error("Scheduled action threw falsy error")
      }
      if (i) return this.unsubscribe(), o
    }, e.prototype.unsubscribe = function () {
      if (!this.closed) {
        var r = this, n = r.id, i = r.scheduler, o = i.actions;
        this.work = this.state = this.scheduler = null, this.pending = !1, Ye(o, this), n != null && (this.id = this.recycleAsyncId(i, n, null)), this.delay = null, t.prototype.unsubscribe.call(this)
      }
    }, e
  }(xy), Dy = 1, ao, so = {};

  function Lu(t) {
    return t in so ? (delete so[t], !0) : !1
  }

  var ku = {
    setImmediate: function (t) {
      var e = Dy++;
      return so[e] = !0, ao || (ao = Promise.resolve()), ao.then(function () {
        return Lu(e) && t()
      }), e
    }, clearImmediate: function (t) {
      Lu(t)
    }
  }, Py = ku.setImmediate, $y = ku.clearImmediate, In = {
    setImmediate: function () {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      var r = In.delegate;
      return (r?.setImmediate || Py).apply(void 0, W([], q(t)))
    }, clearImmediate: function (t) {
      var e = In.delegate;
      return (e?.clearImmediate || $y)(t)
    }, delegate: void 0
  }, Ry = function (t) {
    Z(e, t);

    function e(r, n) {
      var i = t.call(this, r, n) || this;
      return i.scheduler = r, i.work = n, i
    }

    return e.prototype.requestAsyncId = function (r, n, i) {
      return i === void 0 && (i = 0), i !== null && i > 0 ? t.prototype.requestAsyncId.call(this, r, n, i) : (r.actions.push(this), r._scheduled || (r._scheduled = In.setImmediate(r.flush.bind(r, void 0))))
    }, e.prototype.recycleAsyncId = function (r, n, i) {
      var o;
      if (i === void 0 && (i = 0), i != null ? i > 0 : this.delay > 0) return t.prototype.recycleAsyncId.call(this, r, n, i);
      var a = r.actions;
      n != null && ((o = a[a.length - 1]) === null || o === void 0 ? void 0 : o.id) !== n && (In.clearImmediate(n), r._scheduled === n && (r._scheduled = void 0))
    }, e
  }(Er), uo = function () {
    function t(e, r) {
      r === void 0 && (r = t.now), this.schedulerActionCtor = e, this.now = r
    }

    return t.prototype.schedule = function (e, r, n) {
      return r === void 0 && (r = 0), new this.schedulerActionCtor(this, e).schedule(n, r)
    }, t.now = An.now, t
  }(), Sr = function (t) {
    Z(e, t);

    function e(r, n) {
      n === void 0 && (n = uo.now);
      var i = t.call(this, r, n) || this;
      return i.actions = [], i._active = !1, i
    }

    return e.prototype.flush = function (r) {
      var n = this.actions;
      if (this._active) {
        n.push(r);
        return
      }
      var i;
      this._active = !0;
      do if (i = r.execute(r.state, r.delay)) break; while (r = n.shift());
      if (this._active = !1, i) {
        for (; r = n.shift();) r.unsubscribe();
        throw i
      }
    }, e
  }(uo), jy = function (t) {
    Z(e, t);

    function e() {
      return t !== null && t.apply(this, arguments) || this
    }

    return e.prototype.flush = function (r) {
      this._active = !0;
      var n = this._scheduled;
      this._scheduled = void 0;
      var i = this.actions, o;
      r = r || i.shift();
      do if (o = r.execute(r.state, r.delay)) break; while ((r = i[0]) && r.id === n && i.shift());
      if (this._active = !1, o) {
        for (; (r = i[0]) && r.id === n && i.shift();) r.unsubscribe();
        throw o
      }
    }, e
  }(Sr), Uu = new jy(Ry), Vy = Uu, Te = new Sr(Er), fo = Te, Cy = function (t) {
    Z(e, t);

    function e(r, n) {
      var i = t.call(this, r, n) || this;
      return i.scheduler = r, i.work = n, i
    }

    return e.prototype.schedule = function (r, n) {
      return n === void 0 && (n = 0), n > 0 ? t.prototype.schedule.call(this, r, n) : (this.delay = n, this.state = r, this.scheduler.flush(this), this)
    }, e.prototype.execute = function (r, n) {
      return n > 0 || this.closed ? t.prototype.execute.call(this, r, n) : this._execute(r, n)
    }, e.prototype.requestAsyncId = function (r, n, i) {
      return i === void 0 && (i = 0), i != null && i > 0 || i == null && this.delay > 0 ? t.prototype.requestAsyncId.call(this, r, n, i) : (r.flush(this), 0)
    }, e
  }(Er), By = function (t) {
    Z(e, t);

    function e() {
      return t !== null && t.apply(this, arguments) || this
    }

    return e
  }(Sr), qu = new By(Cy), My = qu, Fy = function (t) {
    Z(e, t);

    function e(r, n) {
      var i = t.call(this, r, n) || this;
      return i.scheduler = r, i.work = n, i
    }

    return e.prototype.requestAsyncId = function (r, n, i) {
      return i === void 0 && (i = 0), i !== null && i > 0 ? t.prototype.requestAsyncId.call(this, r, n, i) : (r.actions.push(this), r._scheduled || (r._scheduled = It.requestAnimationFrame(function () {
        return r.flush(void 0)
      })))
    }, e.prototype.recycleAsyncId = function (r, n, i) {
      var o;
      if (i === void 0 && (i = 0), i != null ? i > 0 : this.delay > 0) return t.prototype.recycleAsyncId.call(this, r, n, i);
      var a = r.actions;
      n != null && ((o = a[a.length - 1]) === null || o === void 0 ? void 0 : o.id) !== n && (It.cancelAnimationFrame(n), r._scheduled = void 0)
    }, e
  }(Er), Ly = function (t) {
    Z(e, t);

    function e() {
      return t !== null && t.apply(this, arguments) || this
    }

    return e.prototype.flush = function (r) {
      this._active = !0;
      var n = this._scheduled;
      this._scheduled = void 0;
      var i = this.actions, o;
      r = r || i.shift();
      do if (o = r.execute(r.state, r.delay)) break; while ((r = i[0]) && r.id === n && i.shift());
      if (this._active = !1, o) {
        for (; (r = i[0]) && r.id === n && i.shift();) r.unsubscribe();
        throw o
      }
    }, e
  }(Sr), Wu = new Ly(Fy), ky = Wu, Uy = function (t) {
    Z(e, t);

    function e(r, n) {
      r === void 0 && (r = Gu), n === void 0 && (n = 1 / 0);
      var i = t.call(this, r, function () {
        return i.frame
      }) || this;
      return i.maxFrames = n, i.frame = 0, i.index = -1, i
    }

    return e.prototype.flush = function () {
      for (var r = this, n = r.actions, i = r.maxFrames, o, a; (a = n[0]) && a.delay <= i && (n.shift(), this.frame = a.delay, !(o = a.execute(a.state, a.delay)));) ;
      if (o) {
        for (; a = n.shift();) a.unsubscribe();
        throw o
      }
    }, e.frameTimeFactor = 10, e
  }(Sr), Gu = function (t) {
    Z(e, t);

    function e(r, n, i) {
      i === void 0 && (i = r.index += 1);
      var o = t.call(this, r, n) || this;
      return o.scheduler = r, o.work = n, o.index = i, o.active = !0, o.index = r.index = i, o
    }

    return e.prototype.schedule = function (r, n) {
      if (n === void 0 && (n = 0), Number.isFinite(n)) {
        if (!this.id) return t.prototype.schedule.call(this, r, n);
        this.active = !1;
        var i = new e(this.scheduler, this.work);
        return this.add(i), i.schedule(r, n)
      } else return se.EMPTY
    }, e.prototype.requestAsyncId = function (r, n, i) {
      i === void 0 && (i = 0), this.delay = r.frame + i;
      var o = r.actions;
      return o.push(this), o.sort(e.sortActions), 1
    }, e.prototype.recycleAsyncId = function (r, n, i) {
    }, e.prototype._execute = function (r, n) {
      if (this.active === !0) return t.prototype._execute.call(this, r, n)
    }, e.sortActions = function (r, n) {
      return r.delay === n.delay ? r.index === n.index ? 0 : r.index > n.index ? 1 : -1 : r.delay > n.delay ? 1 : -1
    }, e
  }(Er), qe = new F(function (t) {
    return t.complete()
  });

  function qy(t) {
    return t ? Wy(t) : qe
  }

  function Wy(t) {
    return new F(function (e) {
      return t.schedule(function () {
        return e.complete()
      })
    })
  }

  function Tn(t) {
    return t && C(t.schedule)
  }

  function co(t) {
    return t[t.length - 1]
  }

  function Ar(t) {
    return C(co(t)) ? t.pop() : void 0
  }

  function Ze(t) {
    return Tn(co(t)) ? t.pop() : void 0
  }

  function Ku(t, e) {
    return typeof co(t) == "number" ? t.pop() : e
  }

  var lo = function (t) {
    return t && typeof t.length == "number" && typeof t != "function"
  };

  function Hu(t) {
    return C(t?.then)
  }

  function zu(t) {
    return C(t[On])
  }

  function Xu(t) {
    return Symbol.asyncIterator && C(t?.[Symbol.asyncIterator])
  }

  function Ju(t) {
    return new TypeError("You provided " + (t !== null && typeof t == "object" ? "an invalid object" : "'" + t + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")
  }

  function Gy() {
    return typeof Symbol != "function" || !Symbol.iterator ? "@@iterator" : Symbol.iterator
  }

  var Yu = Gy();

  function Zu(t) {
    return C(t?.[Yu])
  }

  function Qu(t) {
    return dy(this, arguments, function () {
      var r, n, i, o;
      return Qi(this, function (a) {
        switch (a.label) {
          case 0:
            r = t.getReader(), a.label = 1;
          case 1:
            a.trys.push([1, , 9, 10]), a.label = 2;
          case 2:
            return [4, Wt(r.read())];
          case 3:
            return n = a.sent(), i = n.value, o = n.done, o ? [4, Wt(void 0)] : [3, 5];
          case 4:
            return [2, a.sent()];
          case 5:
            return [4, Wt(i)];
          case 6:
            return [4, a.sent()];
          case 7:
            return a.sent(), [3, 2];
          case 8:
            return [3, 10];
          case 9:
            return r.releaseLock(), [7];
          case 10:
            return [2]
        }
      })
    })
  }

  function ef(t) {
    return C(t?.getReader)
  }

  function j(t) {
    if (t instanceof F) return t;
    if (t != null) {
      if (zu(t)) return Ky(t);
      if (lo(t)) return Hy(t);
      if (Hu(t)) return zy(t);
      if (Xu(t)) return tf(t);
      if (Zu(t)) return Xy(t);
      if (ef(t)) return Jy(t)
    }
    throw Ju(t)
  }

  function Ky(t) {
    return new F(function (e) {
      var r = t[On]();
      if (C(r.subscribe)) return r.subscribe(e);
      throw new TypeError("Provided object does not correctly implement Symbol.observable")
    })
  }

  function Hy(t) {
    return new F(function (e) {
      for (var r = 0; r < t.length && !e.closed; r++) e.next(t[r]);
      e.complete()
    })
  }

  function zy(t) {
    return new F(function (e) {
      t.then(function (r) {
        e.closed || (e.next(r), e.complete())
      }, function (r) {
        return e.error(r)
      }).then(null, Du)
    })
  }

  function Xy(t) {
    return new F(function (e) {
      var r, n;
      try {
        for (var i = be(t), o = i.next(); !o.done; o = i.next()) {
          var a = o.value;
          if (e.next(a), e.closed) return
        }
      } catch (s) {
        r = {error: s}
      } finally {
        try {
          o && !o.done && (n = i.return) && n.call(i)
        } finally {
          if (r) throw r.error
        }
      }
      e.complete()
    })
  }

  function tf(t) {
    return new F(function (e) {
      Yy(t, e).catch(function (r) {
        return e.error(r)
      })
    })
  }

  function Jy(t) {
    return tf(Qu(t))
  }

  function Yy(t, e) {
    var r, n, i, o;
    return vy(this, void 0, void 0, function () {
      var a, s;
      return Qi(this, function (u) {
        switch (u.label) {
          case 0:
            u.trys.push([0, 5, 6, 11]), r = yy(t), u.label = 1;
          case 1:
            return [4, r.next()];
          case 2:
            if (n = u.sent(), !!n.done) return [3, 4];
            if (a = n.value, e.next(a), e.closed) return [2];
            u.label = 3;
          case 3:
            return [3, 1];
          case 4:
            return [3, 11];
          case 5:
            return s = u.sent(), i = {error: s}, [3, 11];
          case 6:
            return u.trys.push([6, , 9, 10]), n && !n.done && (o = r.return) ? [4, o.call(r)] : [3, 8];
          case 7:
            u.sent(), u.label = 8;
          case 8:
            return [3, 10];
          case 9:
            if (i) throw i.error;
            return [7];
          case 10:
            return [7];
          case 11:
            return e.complete(), [2]
        }
      })
    })
  }

  function ge(t, e, r, n, i) {
    n === void 0 && (n = 0), i === void 0 && (i = !1);
    var o = e.schedule(function () {
      r(), i ? t.add(this.schedule(null, n)) : this.unsubscribe()
    }, n);
    if (t.add(o), !i) return o
  }

  function xn(t, e) {
    return e === void 0 && (e = 0), P(function (r, n) {
      r.subscribe(x(n, function (i) {
        return ge(n, t, function () {
          return n.next(i)
        }, e)
      }, function () {
        return ge(n, t, function () {
          return n.complete()
        }, e)
      }, function (i) {
        return ge(n, t, function () {
          return n.error(i)
        }, e)
      }))
    })
  }

  function Dn(t, e) {
    return e === void 0 && (e = 0), P(function (r, n) {
      n.add(t.schedule(function () {
        return r.subscribe(n)
      }, e))
    })
  }

  function Zy(t, e) {
    return j(t).pipe(Dn(e), xn(e))
  }

  function Qy(t, e) {
    return j(t).pipe(Dn(e), xn(e))
  }

  function em(t, e) {
    return new F(function (r) {
      var n = 0;
      return e.schedule(function () {
        n === t.length ? r.complete() : (r.next(t[n++]), r.closed || this.schedule())
      })
    })
  }

  function rf(t, e) {
    return new F(function (r) {
      var n;
      return ge(r, e, function () {
        n = t[Yu](), ge(r, e, function () {
          var i, o, a;
          try {
            i = n.next(), o = i.value, a = i.done
          } catch (s) {
            r.error(s);
            return
          }
          a ? r.complete() : r.next(o)
        }, 0, !0)
      }), function () {
        return C(n?.return) && n.return()
      }
    })
  }

  function nf(t, e) {
    if (!t) throw new Error("Iterable cannot be null");
    return new F(function (r) {
      ge(r, e, function () {
        var n = t[Symbol.asyncIterator]();
        ge(r, e, function () {
          n.next().then(function (i) {
            i.done ? r.complete() : r.next(i.value)
          })
        }, 0, !0)
      })
    })
  }

  function tm(t, e) {
    return nf(Qu(t), e)
  }

  function of(t, e) {
    if (t != null) {
      if (zu(t)) return Zy(t, e);
      if (lo(t)) return em(t, e);
      if (Hu(t)) return Qy(t, e);
      if (Xu(t)) return nf(t, e);
      if (Zu(t)) return rf(t, e);
      if (ef(t)) return tm(t, e)
    }
    throw Ju(t)
  }

  function Qe(t, e) {
    return e ? of(t, e) : j(t)
  }

  function Pn() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Ze(t);
    return Qe(t, r)
  }

  function ho(t, e) {
    var r = C(t) ? t : function () {
      return t
    }, n = function (i) {
      return i.error(r())
    };
    return new F(e ? function (i) {
      return e.schedule(n, 0, i)
    } : n)
  }

  var po;
  (function (t) {
    t.NEXT = "N", t.ERROR = "E", t.COMPLETE = "C"
  })(po || (po = {}));
  var $n = function () {
    function t(e, r, n) {
      this.kind = e, this.value = r, this.error = n, this.hasValue = e === "N"
    }

    return t.prototype.observe = function (e) {
      return af(this, e)
    }, t.prototype.do = function (e, r, n) {
      var i = this, o = i.kind, a = i.value, s = i.error;
      return o === "N" ? e?.(a) : o === "E" ? r?.(s) : n?.()
    }, t.prototype.accept = function (e, r, n) {
      var i;
      return C((i = e) === null || i === void 0 ? void 0 : i.next) ? this.observe(e) : this.do(e, r, n)
    }, t.prototype.toObservable = function () {
      var e = this, r = e.kind, n = e.value, i = e.error, o = r === "N" ? Pn(n) : r === "E" ? ho(function () {
        return i
      }) : r === "C" ? qe : 0;
      if (!o) throw new TypeError("Unexpected notification kind " + r);
      return o
    }, t.createNext = function (e) {
      return new t("N", e)
    }, t.createError = function (e) {
      return new t("E", void 0, e)
    }, t.createComplete = function () {
      return t.completeNotification
    }, t.completeNotification = new t("C"), t
  }();

  function af(t, e) {
    var r, n, i, o = t, a = o.kind, s = o.value, u = o.error;
    if (typeof a != "string") throw new TypeError('Invalid notification, missing "kind"');
    a === "N" ? (r = e.next) === null || r === void 0 || r.call(e, s) : a === "E" ? (n = e.error) === null || n === void 0 || n.call(e, u) : (i = e.complete) === null || i === void 0 || i.call(e)
  }

  function rm(t) {
    return !!t && (t instanceof F || C(t.lift) && C(t.subscribe))
  }

  var Tt = At(function (t) {
    return function () {
      t(this), this.name = "EmptyError", this.message = "no elements in sequence"
    }
  });

  function nm(t, e) {
    var r = typeof e == "object";
    return new Promise(function (n, i) {
      var o = !1, a;
      t.subscribe({
        next: function (s) {
          a = s, o = !0
        }, error: i, complete: function () {
          o ? n(a) : r ? n(e.defaultValue) : i(new Tt)
        }
      })
    })
  }

  function sf(t, e) {
    var r = typeof e == "object";
    return new Promise(function (n, i) {
      var o = new Gt({
        next: function (a) {
          n(a), o.unsubscribe()
        }, error: i, complete: function () {
          r ? n(e.defaultValue) : i(new Tt)
        }
      });
      t.subscribe(o)
    })
  }

  var vo = At(function (t) {
    return function () {
      t(this), this.name = "ArgumentOutOfRangeError", this.message = "argument out of range"
    }
  }), uf = At(function (t) {
    return function (r) {
      t(this), this.name = "NotFoundError", this.message = r
    }
  }), ff = At(function (t) {
    return function (r) {
      t(this), this.name = "SequenceError", this.message = r
    }
  });

  function yo(t) {
    return t instanceof Date && !isNaN(t)
  }

  var cf = At(function (t) {
    return function (r) {
      r === void 0 && (r = null), t(this), this.message = "Timeout has occurred", this.name = "TimeoutError", this.info = r
    }
  });

  function lf(t, e) {
    var r = yo(t) ? {first: t} : typeof t == "number" ? {each: t} : t, n = r.first, i = r.each, o = r.with, a = o === void 0 ? im : o,
      s = r.scheduler, u = s === void 0 ? e ?? Te : s, f = r.meta, c = f === void 0 ? null : f;
    if (n == null && i == null) throw new TypeError("No timeout provided.");
    return P(function (l, h) {
      var v, y, b = null, d = 0, m = function (w) {
        y = ge(h, u, function () {
          try {
            v.unsubscribe(), j(a({meta: c, lastValue: b, seen: d})).subscribe(h)
          } catch (_) {
            h.error(_)
          }
        }, w)
      };
      v = l.subscribe(x(h, function (w) {
        y?.unsubscribe(), d++, h.next(b = w), i > 0 && m(i)
      }, void 0, void 0, function () {
        y?.closed || y?.unsubscribe(), b = null
      })), !d && m(n != null ? typeof n == "number" ? n : +n - u.now() : i)
    })
  }

  function im(t) {
    throw new cf(t)
  }

  function et(t, e) {
    return P(function (r, n) {
      var i = 0;
      r.subscribe(x(n, function (o) {
        n.next(t.call(e, o, i++))
      }))
    })
  }

  var om = Array.isArray;

  function am(t, e) {
    return om(e) ? t.apply(void 0, W([], q(e))) : t(e)
  }

  function xt(t) {
    return et(function (e) {
      return am(t, e)
    })
  }

  function Rn(t, e, r, n) {
    if (r) if (Tn(r)) n = r; else return function () {
      for (var i = [], o = 0; o < arguments.length; o++) i[o] = arguments[o];
      return Rn(t, e, n).apply(this, i).pipe(xt(r))
    };
    return n ? function () {
      for (var i = [], o = 0; o < arguments.length; o++) i[o] = arguments[o];
      return Rn(t, e).apply(this, i).pipe(Dn(n), xn(n))
    } : function () {
      for (var i = this, o = [], a = 0; a < arguments.length; a++) o[a] = arguments[a];
      var s = new oo, u = !0;
      return new F(function (f) {
        var c = s.subscribe(f);
        if (u) {
          u = !1;
          var l = !1, h = !1;
          e.apply(i, W(W([], q(o)), [function () {
            for (var v = [], y = 0; y < arguments.length; y++) v[y] = arguments[y];
            if (t) {
              var b = v.shift();
              if (b != null) {
                s.error(b);
                return
              }
            }
            s.next(1 < v.length ? v : v[0]), h = !0, l && s.complete()
          }])), h && s.complete(), l = !0
        }
        return c
      })
    }
  }

  function sm(t, e, r) {
    return Rn(!1, t, e, r)
  }

  function um(t, e, r) {
    return Rn(!0, t, e, r)
  }

  var fm = Array.isArray, cm = Object.getPrototypeOf, lm = Object.prototype, hm = Object.keys;

  function hf(t) {
    if (t.length === 1) {
      var e = t[0];
      if (fm(e)) return {args: e, keys: null};
      if (pm(e)) {
        var r = hm(e);
        return {
          args: r.map(function (n) {
            return e[n]
          }), keys: r
        }
      }
    }
    return {args: t, keys: null}
  }

  function pm(t) {
    return t && typeof t == "object" && cm(t) === lm
  }

  function pf(t, e) {
    return t.reduce(function (r, n, i) {
      return r[n] = e[i], r
    }, {})
  }

  function mo() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Ze(t), n = Ar(t), i = hf(t), o = i.args, a = i.keys;
    if (o.length === 0) return Qe([], r);
    var s = new F(vf(o, r, a ? function (u) {
      return pf(a, u)
    } : ie));
    return n ? s.pipe(xt(n)) : s
  }

  function vf(t, e, r) {
    return r === void 0 && (r = ie), function (n) {
      df(e, function () {
        for (var i = t.length, o = new Array(i), a = i, s = i, u = function (c) {
          df(e, function () {
            var l = Qe(t[c], e), h = !1;
            l.subscribe(x(n, function (v) {
              o[c] = v, h || (h = !0, s--), s || n.next(r(o.slice()))
            }, function () {
              --a || n.complete()
            }))
          }, n)
        }, f = 0; f < i; f++) u(f)
      }, n)
    }
  }

  function df(t, e, r) {
    t ? ge(r, t, e) : e()
  }

  function bo(t, e, r, n, i, o, a, s) {
    var u = [], f = 0, c = 0, l = !1, h = function () {
      l && !u.length && !f && e.complete()
    }, v = function (b) {
      return f < n ? y(b) : u.push(b)
    }, y = function (b) {
      o && e.next(b), f++;
      var d = !1;
      j(r(b, c++)).subscribe(x(e, function (m) {
        i?.(m), o ? v(m) : e.next(m)
      }, function () {
        d = !0
      }, void 0, function () {
        if (d) try {
          f--;
          for (var m = function () {
            var w = u.shift();
            a ? ge(e, a, function () {
              return y(w)
            }) : y(w)
          }; u.length && f < n;) m();
          h()
        } catch (w) {
          e.error(w)
        }
      }))
    };
    return t.subscribe(x(e, v, function () {
      l = !0, h()
    })), function () {
      s?.()
    }
  }

  function we(t, e, r) {
    return r === void 0 && (r = 1 / 0), C(e) ? we(function (n, i) {
      return et(function (o, a) {
        return e(n, o, i, a)
      })(j(t(n, i)))
    }, r) : (typeof e == "number" && (r = e), P(function (n, i) {
      return bo(n, i, t, r)
    }))
  }

  function Nr(t) {
    return t === void 0 && (t = 1 / 0), we(ie, t)
  }

  function go() {
    return Nr(1)
  }

  function Ir() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return go()(Qe(t, Ze(t)))
  }

  function Tr(t) {
    return new F(function (e) {
      j(t()).subscribe(e)
    })
  }

  var vm = {
    connector: function () {
      return new K
    }, resetOnDisconnect: !0
  };

  function dm(t, e) {
    e === void 0 && (e = vm);
    var r = null, n = e.connector, i = e.resetOnDisconnect, o = i === void 0 ? !0 : i, a = n(), s = new F(function (u) {
      return a.subscribe(u)
    });
    return s.connect = function () {
      return (!r || r.closed) && (r = Tr(function () {
        return t
      }).subscribe(a), o && r.add(function () {
        return a = n()
      })), r
    }, s
  }

  function ym() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Ar(t), n = hf(t), i = n.args, o = n.keys, a = new F(function (s) {
      var u = i.length;
      if (!u) {
        s.complete();
        return
      }
      for (var f = new Array(u), c = u, l = u, h = function (y) {
        var b = !1;
        j(i[y]).subscribe(x(s, function (d) {
          b || (b = !0, l--), f[y] = d
        }, function () {
          return c--
        }, void 0, function () {
          (!c || !b) && (l || s.next(o ? pf(o, f) : f), s.complete())
        }))
      }, v = 0; v < u; v++) h(v)
    });
    return r ? a.pipe(xt(r)) : a
  }

  var mm = ["addListener", "removeListener"], bm = ["addEventListener", "removeEventListener"], gm = ["on", "off"];

  function _o(t, e, r, n) {
    if (C(r) && (n = r, r = void 0), n) return _o(t, e, r).pipe(xt(n));
    var i = q(Om(t) ? bm.map(function (s) {
      return function (u) {
        return t[s](e, u, r)
      }
    }) : _m(t) ? mm.map(yf(t, e)) : wm(t) ? gm.map(yf(t, e)) : [], 2), o = i[0], a = i[1];
    if (!o && lo(t)) return we(function (s) {
      return _o(s, e, r)
    })(j(t));
    if (!o) throw new TypeError("Invalid event target");
    return new F(function (s) {
      var u = function () {
        for (var f = [], c = 0; c < arguments.length; c++) f[c] = arguments[c];
        return s.next(1 < f.length ? f : f[0])
      };
      return o(u), function () {
        return a(u)
      }
    })
  }

  function yf(t, e) {
    return function (r) {
      return function (n) {
        return t[r](e, n)
      }
    }
  }

  function _m(t) {
    return C(t.addListener) && C(t.removeListener)
  }

  function wm(t) {
    return C(t.on) && C(t.off)
  }

  function Om(t) {
    return C(t.addEventListener) && C(t.removeEventListener)
  }

  function mf(t, e, r) {
    return r ? mf(t, e).pipe(xt(r)) : new F(function (n) {
      var i = function () {
        for (var a = [], s = 0; s < arguments.length; s++) a[s] = arguments[s];
        return n.next(a.length === 1 ? a[0] : a)
      }, o = t(i);
      return C(e) ? function () {
        return e(i, o)
      } : void 0
    })
  }

  function Em(t, e, r, n, i) {
    var o, a, s, u;
    arguments.length === 1 ? (o = t, u = o.initialState, e = o.condition, r = o.iterate, a = o.resultSelector, s = a === void 0 ? ie : a, i = o.scheduler) : (u = t, !n || Tn(n) ? (s = ie, i = n) : s = n);

    function f() {
      var c;
      return Qi(this, function (l) {
        switch (l.label) {
          case 0:
            c = u, l.label = 1;
          case 1:
            return !e || e(c) ? [4, s(c)] : [3, 4];
          case 2:
            l.sent(), l.label = 3;
          case 3:
            return c = r(c), [3, 1];
          case 4:
            return [2]
        }
      })
    }

    return Tr(i ? function () {
      return rf(f(), i)
    } : f)
  }

  function Sm(t, e, r) {
    return Tr(function () {
      return t() ? e : r
    })
  }

  function ut(t, e, r) {
    t === void 0 && (t = 0), r === void 0 && (r = fo);
    var n = -1;
    return e != null && (Tn(e) ? r = e : n = e), new F(function (i) {
      var o = yo(t) ? +t - r.now() : t;
      o < 0 && (o = 0);
      var a = 0;
      return r.schedule(function () {
        i.closed || (i.next(a++), 0 <= n ? this.schedule(void 0, n) : i.complete())
      }, o)
    })
  }

  function bf(t, e) {
    return t === void 0 && (t = 0), e === void 0 && (e = Te), t < 0 && (t = 0), ut(t, t, e)
  }

  function Am() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Ze(t), n = Ku(t, 1 / 0), i = t;
    return i.length ? i.length === 1 ? j(i[0]) : Nr(n)(Qe(i, r)) : qe
  }

  var gf = new F(Q);

  function Nm() {
    return gf
  }

  var Im = Array.isArray;

  function Kt(t) {
    return t.length === 1 && Im(t[0]) ? t[0] : t
  }

  function _f() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Kt(t);
    return new F(function (n) {
      var i = 0, o = function () {
        if (i < r.length) {
          var a = void 0;
          try {
            a = j(r[i++])
          } catch {
            o();
            return
          }
          var s = new no(n, void 0, Q, Q);
          a.subscribe(s), s.add(o)
        } else n.complete()
      };
      o()
    })
  }

  function Tm(t, e) {
    return Qe(Object.entries(t), e)
  }

  function xm(t, e) {
    return function (r, n) {
      return !t.call(e, r, n)
    }
  }

  function ft(t, e) {
    return P(function (r, n) {
      var i = 0;
      r.subscribe(x(n, function (o) {
        return t.call(e, o, i++) && n.next(o)
      }))
    })
  }

  function Dm(t, e, r) {
    return [ft(e, r)(j(t)), ft(xm(e, r))(j(t))]
  }

  function Pm() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return t = Kt(t), t.length === 1 ? j(t[0]) : new F(wf(t))
  }

  function wf(t) {
    return function (e) {
      for (var r = [], n = function (o) {
        r.push(j(t[o]).subscribe(x(e, function (a) {
          if (r) {
            for (var s = 0; s < r.length; s++) s !== o && r[s].unsubscribe();
            r = null
          }
          e.next(a)
        })))
      }, i = 0; r && !e.closed && i < t.length; i++) n(i)
    }
  }

  function $m(t, e, r) {
    if (e == null && (e = t, t = 0), e <= 0) return qe;
    var n = e + t;
    return new F(r ? function (i) {
      var o = t;
      return r.schedule(function () {
        o < n ? (i.next(o++), this.schedule()) : i.complete()
      })
    } : function (i) {
      for (var o = t; o < n && !i.closed;) i.next(o++);
      i.complete()
    })
  }

  function Rm(t, e) {
    return new F(function (r) {
      var n = t(), i = e(n), o = i ? j(i) : qe;
      return o.subscribe(r), function () {
        n && n.unsubscribe()
      }
    })
  }

  function wo() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Ar(t), n = Kt(t);
    return n.length ? new F(function (i) {
      var o = n.map(function () {
        return []
      }), a = n.map(function () {
        return !1
      });
      i.add(function () {
        o = a = null
      });
      for (var s = function (f) {
        j(n[f]).subscribe(x(i, function (c) {
          if (o[f].push(c), o.every(function (h) {
            return h.length
          })) {
            var l = o.map(function (h) {
              return h.shift()
            });
            i.next(r ? r.apply(void 0, W([], q(l))) : l), o.some(function (h, v) {
              return !h.length && a[v]
            }) && i.complete()
          }
        }, function () {
          a[f] = !0, !o[f].length && i.complete()
        }))
      }, u = 0; !i.closed && u < n.length; u++) s(u);
      return function () {
        o = a = null
      }
    }) : qe
  }

  function Of(t) {
    return P(function (e, r) {
      var n = !1, i = null, o = null, a = !1, s = function () {
        if (o?.unsubscribe(), o = null, n) {
          n = !1;
          var f = i;
          i = null, r.next(f)
        }
        a && r.complete()
      }, u = function () {
        o = null, a && r.complete()
      };
      e.subscribe(x(r, function (f) {
        n = !0, i = f, o || j(t(f)).subscribe(o = x(r, s, u))
      }, function () {
        a = !0, (!n || !o || o.closed) && r.complete()
      }))
    })
  }

  function jm(t, e) {
    return e === void 0 && (e = Te), Of(function () {
      return ut(t, e)
    })
  }

  function Vm(t) {
    return P(function (e, r) {
      var n = [];
      return e.subscribe(x(r, function (i) {
        return n.push(i)
      }, function () {
        r.next(n), r.complete()
      })), j(t).subscribe(x(r, function () {
        var i = n;
        n = [], r.next(i)
      }, Q)), function () {
        n = null
      }
    })
  }

  function Cm(t, e) {
    return e === void 0 && (e = null), e = e ?? t, P(function (r, n) {
      var i = [], o = 0;
      r.subscribe(x(n, function (a) {
        var s, u, f, c, l = null;
        o++ % e === 0 && i.push([]);
        try {
          for (var h = be(i), v = h.next(); !v.done; v = h.next()) {
            var y = v.value;
            y.push(a), t <= y.length && (l = l ?? [], l.push(y))
          }
        } catch (m) {
          s = {error: m}
        } finally {
          try {
            v && !v.done && (u = h.return) && u.call(h)
          } finally {
            if (s) throw s.error
          }
        }
        if (l) try {
          for (var b = be(l), d = b.next(); !d.done; d = b.next()) {
            var y = d.value;
            Ye(i, y), n.next(y)
          }
        } catch (m) {
          f = {error: m}
        } finally {
          try {
            d && !d.done && (c = b.return) && c.call(b)
          } finally {
            if (f) throw f.error
          }
        }
      }, function () {
        var a, s;
        try {
          for (var u = be(i), f = u.next(); !f.done; f = u.next()) {
            var c = f.value;
            n.next(c)
          }
        } catch (l) {
          a = {error: l}
        } finally {
          try {
            f && !f.done && (s = u.return) && s.call(u)
          } finally {
            if (a) throw a.error
          }
        }
        n.complete()
      }, void 0, function () {
        i = null
      }))
    })
  }

  function Bm(t) {
    for (var e, r, n = [], i = 1; i < arguments.length; i++) n[i - 1] = arguments[i];
    var o = (e = Ze(n)) !== null && e !== void 0 ? e : Te, a = (r = n[0]) !== null && r !== void 0 ? r : null, s = n[1] || 1 / 0;
    return P(function (u, f) {
      var c = [], l = !1, h = function (b) {
        var d = b.buffer, m = b.subs;
        m.unsubscribe(), Ye(c, b), f.next(d), l && v()
      }, v = function () {
        if (c) {
          var b = new se;
          f.add(b);
          var d = [], m = {buffer: d, subs: b};
          c.push(m), ge(b, o, function () {
            return h(m)
          }, t)
        }
      };
      a !== null && a >= 0 ? ge(f, o, v, a, !0) : l = !0, v();
      var y = x(f, function (b) {
        var d, m, w = c.slice();
        try {
          for (var _ = be(w), g = _.next(); !g.done; g = _.next()) {
            var E = g.value, N = E.buffer;
            N.push(b), s <= N.length && h(E)
          }
        } catch (R) {
          d = {error: R}
        } finally {
          try {
            g && !g.done && (m = _.return) && m.call(_)
          } finally {
            if (d) throw d.error
          }
        }
      }, function () {
        for (; c?.length;) f.next(c.shift().buffer);
        y?.unsubscribe(), f.complete(), f.unsubscribe()
      }, void 0, function () {
        return c = null
      });
      u.subscribe(y)
    })
  }

  function Mm(t, e) {
    return P(function (r, n) {
      var i = [];
      j(t).subscribe(x(n, function (o) {
        var a = [];
        i.push(a);
        var s = new se, u = function () {
          Ye(i, a), n.next(a), s.unsubscribe()
        };
        s.add(j(e(o)).subscribe(x(n, u, Q)))
      }, Q)), r.subscribe(x(n, function (o) {
        var a, s;
        try {
          for (var u = be(i), f = u.next(); !f.done; f = u.next()) {
            var c = f.value;
            c.push(o)
          }
        } catch (l) {
          a = {error: l}
        } finally {
          try {
            f && !f.done && (s = u.return) && s.call(u)
          } finally {
            if (a) throw a.error
          }
        }
      }, function () {
        for (; i.length > 0;) n.next(i.shift());
        n.complete()
      }))
    })
  }

  function Fm(t) {
    return P(function (e, r) {
      var n = null, i = null, o = function () {
        i?.unsubscribe();
        var a = n;
        n = [], a && r.next(a), j(t()).subscribe(i = x(r, o, Q))
      };
      o(), e.subscribe(x(r, function (a) {
        return n?.push(a)
      }, function () {
        n && r.next(n), r.complete()
      }, void 0, function () {
        return n = i = null
      }))
    })
  }

  function Ef(t) {
    return P(function (e, r) {
      var n = null, i = !1, o;
      n = e.subscribe(x(r, void 0, void 0, function (a) {
        o = j(t(a, Ef(t)(e))), n ? (n.unsubscribe(), n = null, o.subscribe(r)) : i = !0
      })), i && (n.unsubscribe(), n = null, o.subscribe(r))
    })
  }

  function Sf(t, e, r, n, i) {
    return function (o, a) {
      var s = r, u = e, f = 0;
      o.subscribe(x(a, function (c) {
        var l = f++;
        u = s ? t(u, c, l) : (s = !0, c), n && a.next(u)
      }, i && function () {
        s && a.next(u), a.complete()
      }))
    }
  }

  function xr(t, e) {
    return P(Sf(t, e, arguments.length >= 2, !1, !0))
  }

  var Lm = function (t, e) {
    return t.push(e), t
  };

  function Af() {
    return P(function (t, e) {
      xr(Lm, [])(t).subscribe(e)
    })
  }

  function Nf(t, e) {
    return En(Af(), we(function (r) {
      return t(r)
    }), e ? xt(e) : ie)
  }

  function If(t) {
    return Nf(mo, t)
  }

  var km = If;

  function Tf() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Ar(t);
    return r ? En(Tf.apply(void 0, W([], q(t))), xt(r)) : P(function (n, i) {
      vf(W([n], q(Kt(t))))(i)
    })
  }

  function Um() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return Tf.apply(void 0, W([], q(t)))
  }

  function Oo(t, e) {
    return C(e) ? we(t, e, 1) : we(t, 1)
  }

  function qm(t, e) {
    return C(e) ? Oo(function () {
      return t
    }, e) : Oo(function () {
      return t
    })
  }

  function Wm() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Ze(t);
    return P(function (n, i) {
      go()(Qe(W([n], q(t)), r)).subscribe(i)
    })
  }

  function Gm() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return Wm.apply(void 0, W([], q(t)))
  }

  function Km(t) {
    return new F(function (e) {
      return t.subscribe(e)
    })
  }

  var Hm = {
    connector: function () {
      return new K
    }
  };

  function Eo(t, e) {
    e === void 0 && (e = Hm);
    var r = e.connector;
    return P(function (n, i) {
      var o = r();
      j(t(Km(o))).subscribe(i), i.add(n.subscribe(o))
    })
  }

  function zm(t) {
    return xr(function (e, r, n) {
      return !t || t(r, n) ? e + 1 : e
    }, 0)
  }

  function Xm(t) {
    return P(function (e, r) {
      var n = !1, i = null, o = null, a = function () {
        if (o?.unsubscribe(), o = null, n) {
          n = !1;
          var s = i;
          i = null, r.next(s)
        }
      };
      e.subscribe(x(r, function (s) {
        o?.unsubscribe(), n = !0, i = s, o = x(r, a, Q), j(t(s)).subscribe(o)
      }, function () {
        a(), r.complete()
      }, void 0, function () {
        i = o = null
      }))
    })
  }

  function xf(t, e) {
    return e === void 0 && (e = Te), P(function (r, n) {
      var i = null, o = null, a = null, s = function () {
        if (i) {
          i.unsubscribe(), i = null;
          var f = o;
          o = null, n.next(f)
        }
      };

      function u() {
        var f = a + t, c = e.now();
        if (c < f) {
          i = this.schedule(void 0, f - c), n.add(i);
          return
        }
        s()
      }

      r.subscribe(x(n, function (f) {
        o = f, a = e.now(), i || (i = e.schedule(u, t), n.add(i))
      }, function () {
        s(), n.complete()
      }, void 0, function () {
        o = i = null
      }))
    })
  }

  function jn(t) {
    return P(function (e, r) {
      var n = !1;
      e.subscribe(x(r, function (i) {
        n = !0, r.next(i)
      }, function () {
        n || r.next(t), r.complete()
      }))
    })
  }

  function Dr(t) {
    return t <= 0 ? function () {
      return qe
    } : P(function (e, r) {
      var n = 0;
      e.subscribe(x(r, function (i) {
        ++n <= t && (r.next(i), t <= n && r.complete())
      }))
    })
  }

  function Df() {
    return P(function (t, e) {
      t.subscribe(x(e, Q))
    })
  }

  function Pf(t) {
    return et(function () {
      return t
    })
  }

  function So(t, e) {
    return e ? function (r) {
      return Ir(e.pipe(Dr(1), Df()), r.pipe(So(t)))
    } : we(function (r, n) {
      return j(t(r, n)).pipe(Dr(1), Pf(r))
    })
  }

  function Jm(t, e) {
    e === void 0 && (e = Te);
    var r = ut(t, e);
    return So(function () {
      return r
    })
  }

  function Ym() {
    return P(function (t, e) {
      t.subscribe(x(e, function (r) {
        return af(r, e)
      }))
    })
  }

  function Zm(t, e) {
    return P(function (r, n) {
      var i = new Set;
      r.subscribe(x(n, function (o) {
        var a = t ? t(o) : o;
        i.has(a) || (i.add(a), n.next(o))
      })), e && j(e).subscribe(x(n, function () {
        return i.clear()
      }, Q))
    })
  }

  function Ao(t, e) {
    return e === void 0 && (e = ie), t = t ?? Qm, P(function (r, n) {
      var i, o = !0;
      r.subscribe(x(n, function (a) {
        var s = e(a);
        (o || !t(i, s)) && (o = !1, i = s, n.next(a))
      }))
    })
  }

  function Qm(t, e) {
    return t === e
  }

  function eb(t, e) {
    return Ao(function (r, n) {
      return e ? e(r[t], n[t]) : r[t] === n[t]
    })
  }

  function Vn(t) {
    return t === void 0 && (t = tb), P(function (e, r) {
      var n = !1;
      e.subscribe(x(r, function (i) {
        n = !0, r.next(i)
      }, function () {
        return n ? r.complete() : r.error(t())
      }))
    })
  }

  function tb() {
    return new Tt
  }

  function rb(t, e) {
    if (t < 0) throw new vo;
    var r = arguments.length >= 2;
    return function (n) {
      return n.pipe(ft(function (i, o) {
        return o === t
      }), Dr(1), r ? jn(e) : Vn(function () {
        return new vo
      }))
    }
  }

  function nb() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return function (r) {
      return Ir(r, Pn.apply(void 0, W([], q(t))))
    }
  }

  function ib(t, e) {
    return P(function (r, n) {
      var i = 0;
      r.subscribe(x(n, function (o) {
        t.call(e, o, i++, r) || (n.next(!1), n.complete())
      }, function () {
        n.next(!0), n.complete()
      }))
    })
  }

  function No(t, e) {
    return e ? function (r) {
      return r.pipe(No(function (n, i) {
        return j(t(n, i)).pipe(et(function (o, a) {
          return e(n, o, i, a)
        }))
      }))
    } : P(function (r, n) {
      var i = 0, o = null, a = !1;
      r.subscribe(x(n, function (s) {
        o || (o = x(n, void 0, function () {
          o = null, a && n.complete()
        }), j(t(s, i++)).subscribe(o))
      }, function () {
        a = !0, !o && n.complete()
      }))
    })
  }

  function $f() {
    return No(ie)
  }

  var ob = $f;

  function ab(t, e, r) {
    return e === void 0 && (e = 1 / 0), e = (e || 0) < 1 ? 1 / 0 : e, P(function (n, i) {
      return bo(n, i, t, e, void 0, !0, r)
    })
  }

  function sb(t) {
    return P(function (e, r) {
      try {
        e.subscribe(r)
      } finally {
        r.add(t)
      }
    })
  }

  function ub(t, e) {
    return P(Rf(t, e, "value"))
  }

  function Rf(t, e, r) {
    var n = r === "index";
    return function (i, o) {
      var a = 0;
      i.subscribe(x(o, function (s) {
        var u = a++;
        t.call(e, s, u, i) && (o.next(n ? u : s), o.complete())
      }, function () {
        o.next(n ? -1 : void 0), o.complete()
      }))
    }
  }

  function fb(t, e) {
    return P(Rf(t, e, "index"))
  }

  function cb(t, e) {
    var r = arguments.length >= 2;
    return function (n) {
      return n.pipe(t ? ft(function (i, o) {
        return t(i, o, n)
      }) : ie, Dr(1), r ? jn(e) : Vn(function () {
        return new Tt
      }))
    }
  }

  function lb(t, e, r, n) {
    return P(function (i, o) {
      var a;
      !e || typeof e == "function" ? a = e : (r = e.duration, a = e.element, n = e.connector);
      var s = new Map, u = function (y) {
        s.forEach(y), y(o)
      }, f = function (y) {
        return u(function (b) {
          return b.error(y)
        })
      }, c = 0, l = !1, h = new no(o, function (y) {
        try {
          var b = t(y), d = s.get(b);
          if (!d) {
            s.set(b, d = n ? n() : new K);
            var m = v(b, d);
            if (o.next(m), r) {
              var w = x(d, function () {
                d.complete(), w?.unsubscribe()
              }, void 0, void 0, function () {
                return s.delete(b)
              });
              h.add(j(r(m)).subscribe(w))
            }
          }
          d.next(a ? a(y) : y)
        } catch (_) {
          f(_)
        }
      }, function () {
        return u(function (y) {
          return y.complete()
        })
      }, f, function () {
        return s.clear()
      }, function () {
        return l = !0, c === 0
      });
      i.subscribe(h);

      function v(y, b) {
        var d = new F(function (m) {
          c++;
          var w = b.subscribe(m);
          return function () {
            w.unsubscribe(), --c === 0 && l && h.unsubscribe()
          }
        });
        return d.key = y, d
      }
    })
  }

  function hb() {
    return P(function (t, e) {
      t.subscribe(x(e, function () {
        e.next(!1), e.complete()
      }, function () {
        e.next(!0), e.complete()
      }))
    })
  }

  function jf(t) {
    return t <= 0 ? function () {
      return qe
    } : P(function (e, r) {
      var n = [];
      e.subscribe(x(r, function (i) {
        n.push(i), t < n.length && n.shift()
      }, function () {
        var i, o;
        try {
          for (var a = be(n), s = a.next(); !s.done; s = a.next()) {
            var u = s.value;
            r.next(u)
          }
        } catch (f) {
          i = {error: f}
        } finally {
          try {
            s && !s.done && (o = a.return) && o.call(a)
          } finally {
            if (i) throw i.error
          }
        }
        r.complete()
      }, void 0, function () {
        n = null
      }))
    })
  }

  function pb(t, e) {
    var r = arguments.length >= 2;
    return function (n) {
      return n.pipe(t ? ft(function (i, o) {
        return t(i, o, n)
      }) : ie, jf(1), r ? jn(e) : Vn(function () {
        return new Tt
      }))
    }
  }

  function vb() {
    return P(function (t, e) {
      t.subscribe(x(e, function (r) {
        e.next($n.createNext(r))
      }, function () {
        e.next($n.createComplete()), e.complete()
      }, function (r) {
        e.next($n.createError(r)), e.complete()
      }))
    })
  }

  function db(t) {
    return xr(C(t) ? function (e, r) {
      return t(e, r) > 0 ? e : r
    } : function (e, r) {
      return e > r ? e : r
    })
  }

  var yb = we;

  function mb(t, e, r) {
    return r === void 0 && (r = 1 / 0), C(e) ? we(function () {
      return t
    }, e, r) : (typeof e == "number" && (r = e), we(function () {
      return t
    }, r))
  }

  function bb(t, e, r) {
    return r === void 0 && (r = 1 / 0), P(function (n, i) {
      var o = e;
      return bo(n, i, function (a, s) {
        return t(o, a, s)
      }, r, function (a) {
        o = a
      }, !1, void 0, function () {
        return o = null
      })
    })
  }

  function gb() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Ze(t), n = Ku(t, 1 / 0);
    return t = Kt(t), P(function (i, o) {
      Nr(n)(Qe(W([i], q(t)), r)).subscribe(o)
    })
  }

  function _b() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return gb.apply(void 0, W([], q(t)))
  }

  function wb(t) {
    return xr(C(t) ? function (e, r) {
      return t(e, r) < 0 ? e : r
    } : function (e, r) {
      return e < r ? e : r
    })
  }

  function Io(t, e) {
    var r = C(t) ? t : function () {
      return t
    };
    return C(e) ? Eo(e, {connector: r}) : function (n) {
      return new Sn(n, r)
    }
  }

  function Ob() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Kt(t);
    return function (n) {
      return _f.apply(void 0, W([n], q(r)))
    }
  }

  function Eb() {
    return P(function (t, e) {
      var r, n = !1;
      t.subscribe(x(e, function (i) {
        var o = r;
        r = i, n && e.next([o, i]), n = !0
      }))
    })
  }

  function Sb() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = t.length;
    if (r === 0) throw new Error("list of properties cannot be empty.");
    return et(function (n) {
      for (var i = n, o = 0; o < r; o++) {
        var a = i?.[t[o]];
        if (typeof a < "u") i = a; else return
      }
      return i
    })
  }

  function Ab(t) {
    return t ? function (e) {
      return Eo(t)(e)
    } : function (e) {
      return Io(new K)(e)
    }
  }

  function Nb(t) {
    return function (e) {
      var r = new Fu(t);
      return new Sn(e, function () {
        return r
      })
    }
  }

  function Ib() {
    return function (t) {
      var e = new oo;
      return new Sn(t, function () {
        return e
      })
    }
  }

  function Tb(t, e, r, n) {
    r && !C(r) && (n = r);
    var i = C(r) ? r : void 0;
    return function (o) {
      return Io(new io(t, e, n), i)(o)
    }
  }

  function xb() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return t.length ? P(function (r, n) {
      wf(W([r], q(t)))(n)
    }) : ie
  }

  function Db(t) {
    var e, r = 1 / 0, n;
    return t != null && (typeof t == "object" ? (e = t.count, r = e === void 0 ? 1 / 0 : e, n = t.delay) : r = t), r <= 0 ? function () {
      return qe
    } : P(function (i, o) {
      var a = 0, s, u = function () {
        if (s?.unsubscribe(), s = null, n != null) {
          var c = typeof n == "number" ? ut(n) : j(n(a)), l = x(o, function () {
            l.unsubscribe(), f()
          });
          c.subscribe(l)
        } else f()
      }, f = function () {
        var c = !1;
        s = i.subscribe(x(o, void 0, function () {
          ++a < r ? s ? u() : c = !0 : o.complete()
        })), c && u()
      };
      f()
    })
  }

  function Pb(t) {
    return P(function (e, r) {
      var n, i = !1, o, a = !1, s = !1, u = function () {
        return s && a && (r.complete(), !0)
      }, f = function () {
        return o || (o = new K, j(t(o)).subscribe(x(r, function () {
          n ? c() : i = !0
        }, function () {
          a = !0, u()
        }))), o
      }, c = function () {
        s = !1, n = e.subscribe(x(r, void 0, function () {
          s = !0, !u() && f().next()
        })), i && (n.unsubscribe(), n = null, i = !1, c())
      };
      c()
    })
  }

  function Vf(t) {
    t === void 0 && (t = 1 / 0);
    var e;
    t && typeof t == "object" ? e = t : e = {count: t};
    var r = e.count, n = r === void 0 ? 1 / 0 : r, i = e.delay, o = e.resetOnSuccess, a = o === void 0 ? !1 : o;
    return n <= 0 ? ie : P(function (s, u) {
      var f = 0, c, l = function () {
        var h = !1;
        c = s.subscribe(x(u, function (v) {
          a && (f = 0), u.next(v)
        }, void 0, function (v) {
          if (f++ < n) {
            var y = function () {
              c ? (c.unsubscribe(), c = null, l()) : h = !0
            };
            if (i != null) {
              var b = typeof i == "number" ? ut(i) : j(i(v, f)), d = x(u, function () {
                d.unsubscribe(), y()
              }, function () {
                u.complete()
              });
              b.subscribe(d)
            } else y()
          } else u.error(v)
        })), h && (c.unsubscribe(), c = null, l())
      };
      l()
    })
  }

  function $b(t) {
    return P(function (e, r) {
      var n, i = !1, o, a = function () {
        n = e.subscribe(x(r, void 0, void 0, function (s) {
          o || (o = new K, j(t(o)).subscribe(x(r, function () {
            return n ? a() : i = !0
          }))), o && o.next(s)
        })), i && (n.unsubscribe(), n = null, i = !1, a())
      };
      a()
    })
  }

  function Cf(t) {
    return P(function (e, r) {
      var n = !1, i = null;
      e.subscribe(x(r, function (o) {
        n = !0, i = o
      })), j(t).subscribe(x(r, function () {
        if (n) {
          n = !1;
          var o = i;
          i = null, r.next(o)
        }
      }, Q))
    })
  }

  function Rb(t, e) {
    return e === void 0 && (e = Te), Cf(bf(t, e))
  }

  function jb(t, e) {
    return P(Sf(t, e, arguments.length >= 2, !0))
  }

  function Vb(t, e) {
    return e === void 0 && (e = function (r, n) {
      return r === n
    }), P(function (r, n) {
      var i = Bf(), o = Bf(), a = function (u) {
        n.next(u), n.complete()
      }, s = function (u, f) {
        var c = x(n, function (l) {
          var h = f.buffer, v = f.complete;
          h.length === 0 ? v ? a(!1) : u.buffer.push(l) : !e(l, h.shift()) && a(!1)
        }, function () {
          u.complete = !0;
          var l = f.complete, h = f.buffer;
          l && a(h.length === 0), c?.unsubscribe()
        });
        return c
      };
      r.subscribe(s(i, o)), j(t).subscribe(s(o, i))
    })
  }

  function Bf() {
    return {buffer: [], complete: !1}
  }

  function Mf(t) {
    t === void 0 && (t = {});
    var e = t.connector, r = e === void 0 ? function () {
        return new K
      } : e, n = t.resetOnError, i = n === void 0 ? !0 : n, o = t.resetOnComplete, a = o === void 0 ? !0 : o, s = t.resetOnRefCountZero,
      u = s === void 0 ? !0 : s;
    return function (f) {
      var c, l, h, v = 0, y = !1, b = !1, d = function () {
        l?.unsubscribe(), l = void 0
      }, m = function () {
        d(), c = h = void 0, y = b = !1
      }, w = function () {
        var _ = c;
        m(), _?.unsubscribe()
      };
      return P(function (_, g) {
        v++, !b && !y && d();
        var E = h = h ?? r();
        g.add(function () {
          v--, v === 0 && !b && !y && (l = To(w, u))
        }), E.subscribe(g), !c && v > 0 && (c = new Gt({
          next: function (N) {
            return E.next(N)
          }, error: function (N) {
            b = !0, d(), l = To(m, i, N), E.error(N)
          }, complete: function () {
            y = !0, d(), l = To(m, a), E.complete()
          }
        }), j(_).subscribe(c))
      })(f)
    }
  }

  function To(t, e) {
    for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
    if (e === !0) {
      t();
      return
    }
    if (e !== !1) {
      var i = new Gt({
        next: function () {
          i.unsubscribe(), t()
        }
      });
      return j(e.apply(void 0, W([], q(r)))).subscribe(i)
    }
  }

  function Cb(t, e, r) {
    var n, i, o, a, s = !1;
    return t && typeof t == "object" ? (n = t.bufferSize, a = n === void 0 ? 1 / 0 : n, i = t.windowTime, e = i === void 0 ? 1 / 0 : i, o = t.refCount, s = o === void 0 ? !1 : o, r = t.scheduler) : a = t ?? 1 / 0, Mf({
      connector: function () {
        return new io(a, e, r)
      }, resetOnError: !0, resetOnComplete: !1, resetOnRefCountZero: s
    })
  }

  function Bb(t) {
    return P(function (e, r) {
      var n = !1, i, o = !1, a = 0;
      e.subscribe(x(r, function (s) {
        o = !0, (!t || t(s, a++, e)) && (n && r.error(new ff("Too many matching values")), n = !0, i = s)
      }, function () {
        n ? (r.next(i), r.complete()) : r.error(o ? new uf("No matching values") : new Tt)
      }))
    })
  }

  function Mb(t) {
    return ft(function (e, r) {
      return t <= r
    })
  }

  function Fb(t) {
    return t <= 0 ? ie : P(function (e, r) {
      var n = new Array(t), i = 0;
      return e.subscribe(x(r, function (o) {
        var a = i++;
        if (a < t) n[a] = o; else {
          var s = a % t, u = n[s];
          n[s] = o, r.next(u)
        }
      })), function () {
        n = null
      }
    })
  }

  function Lb(t) {
    return P(function (e, r) {
      var n = !1, i = x(r, function () {
        i?.unsubscribe(), n = !0
      }, Q);
      j(t).subscribe(i), e.subscribe(x(r, function (o) {
        return n && r.next(o)
      }))
    })
  }

  function kb(t) {
    return P(function (e, r) {
      var n = !1, i = 0;
      e.subscribe(x(r, function (o) {
        return (n || (n = !t(o, i++))) && r.next(o)
      }))
    })
  }

  function Ff() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Ze(t);
    return P(function (n, i) {
      (r ? Ir(t, n, r) : Ir(t, n)).subscribe(i)
    })
  }

  function Ht(t, e) {
    return P(function (r, n) {
      var i = null, o = 0, a = !1, s = function () {
        return a && !i && n.complete()
      };
      r.subscribe(x(n, function (u) {
        i?.unsubscribe();
        var f = 0, c = o++;
        j(t(u, c)).subscribe(i = x(n, function (l) {
          return n.next(e ? e(u, l, c, f++) : l)
        }, function () {
          i = null, s()
        }))
      }, function () {
        a = !0, s()
      }))
    })
  }

  function Ub() {
    return Ht(ie)
  }

  function qb(t, e) {
    return C(e) ? Ht(function () {
      return t
    }, e) : Ht(function () {
      return t
    })
  }

  function Wb(t, e) {
    return P(function (r, n) {
      var i = e;
      return Ht(function (o, a) {
        return t(i, o, a)
      }, function (o, a) {
        return i = a, a
      })(r).subscribe(n), function () {
        i = null
      }
    })
  }

  function xo(t) {
    return P(function (e, r) {
      j(t).subscribe(x(r, function () {
        return r.complete()
      }, Q)), !r.closed && e.subscribe(r)
    })
  }

  function Gb(t, e) {
    return e === void 0 && (e = !1), P(function (r, n) {
      var i = 0;
      r.subscribe(x(n, function (o) {
        var a = t(o, i++);
        (a || e) && n.next(o), !a && n.complete()
      }))
    })
  }

  function Do(t, e, r) {
    var n = C(t) || e || r ? {next: t, error: e, complete: r} : t;
    return n ? P(function (i, o) {
      var a;
      (a = n.subscribe) === null || a === void 0 || a.call(n);
      var s = !0;
      i.subscribe(x(o, function (u) {
        var f;
        (f = n.next) === null || f === void 0 || f.call(n, u), o.next(u)
      }, function () {
        var u;
        s = !1, (u = n.complete) === null || u === void 0 || u.call(n), o.complete()
      }, function (u) {
        var f;
        s = !1, (f = n.error) === null || f === void 0 || f.call(n, u), o.error(u)
      }, function () {
        var u, f;
        s && ((u = n.unsubscribe) === null || u === void 0 || u.call(n)), (f = n.finalize) === null || f === void 0 || f.call(n)
      }))
    }) : ie
  }

  function Lf(t, e) {
    return P(function (r, n) {
      var i = e ?? {}, o = i.leading, a = o === void 0 ? !0 : o, s = i.trailing, u = s === void 0 ? !1 : s, f = !1, c = null, l = null,
        h = !1, v = function () {
          l?.unsubscribe(), l = null, u && (d(), h && n.complete())
        }, y = function () {
          l = null, h && n.complete()
        }, b = function (m) {
          return l = j(t(m)).subscribe(x(n, v, y))
        }, d = function () {
          if (f) {
            f = !1;
            var m = c;
            c = null, n.next(m), !h && b(m)
          }
        };
      r.subscribe(x(n, function (m) {
        f = !0, c = m, !(l && !l.closed) && (a ? d() : b(m))
      }, function () {
        h = !0, !(u && f && l && !l.closed) && n.complete()
      }))
    })
  }

  function Kb(t, e, r) {
    e === void 0 && (e = Te);
    var n = ut(t, e);
    return Lf(function () {
      return n
    }, r)
  }

  function Hb(t) {
    return t === void 0 && (t = Te), P(function (e, r) {
      var n = t.now();
      e.subscribe(x(r, function (i) {
        var o = t.now(), a = o - n;
        n = o, r.next(new zb(i, a))
      }))
    })
  }

  var zb = function () {
    function t(e, r) {
      this.value = e, this.interval = r
    }

    return t
  }();

  function Xb(t, e, r) {
    var n, i, o;
    if (r = r ?? fo, yo(t) ? n = t : typeof t == "number" && (i = t), e) o = function () {
      return e
    }; else throw new TypeError("No observable provided to switch to");
    if (n == null && i == null) throw new TypeError("No timeout provided.");
    return lf({first: n, each: i, scheduler: r, with: o})
  }

  function Jb(t) {
    return t === void 0 && (t = An), et(function (e) {
      return {value: e, timestamp: t.now()}
    })
  }

  function Yb(t) {
    return P(function (e, r) {
      var n = new K;
      r.next(n.asObservable());
      var i = function (o) {
        n.error(o), r.error(o)
      };
      return e.subscribe(x(r, function (o) {
        return n?.next(o)
      }, function () {
        n.complete(), r.complete()
      }, i)), j(t).subscribe(x(r, function () {
        n.complete(), r.next(n = new K)
      }, Q, i)), function () {
        n?.unsubscribe(), n = null
      }
    })
  }

  function Zb(t, e) {
    e === void 0 && (e = 0);
    var r = e > 0 ? e : t;
    return P(function (n, i) {
      var o = [new K], a = [], s = 0;
      i.next(o[0].asObservable()), n.subscribe(x(i, function (u) {
        var f, c;
        try {
          for (var l = be(o), h = l.next(); !h.done; h = l.next()) {
            var v = h.value;
            v.next(u)
          }
        } catch (d) {
          f = {error: d}
        } finally {
          try {
            h && !h.done && (c = l.return) && c.call(l)
          } finally {
            if (f) throw f.error
          }
        }
        var y = s - t + 1;
        if (y >= 0 && y % r === 0 && o.shift().complete(), ++s % r === 0) {
          var b = new K;
          o.push(b), i.next(b.asObservable())
        }
      }, function () {
        for (; o.length > 0;) o.shift().complete();
        i.complete()
      }, function (u) {
        for (; o.length > 0;) o.shift().error(u);
        i.error(u)
      }, function () {
        a = null, o = null
      }))
    })
  }

  function Qb(t) {
    for (var e, r, n = [], i = 1; i < arguments.length; i++) n[i - 1] = arguments[i];
    var o = (e = Ze(n)) !== null && e !== void 0 ? e : Te, a = (r = n[0]) !== null && r !== void 0 ? r : null, s = n[1] || 1 / 0;
    return P(function (u, f) {
      var c = [], l = !1, h = function (d) {
        var m = d.window, w = d.subs;
        m.complete(), w.unsubscribe(), Ye(c, d), l && v()
      }, v = function () {
        if (c) {
          var d = new se;
          f.add(d);
          var m = new K, w = {window: m, subs: d, seen: 0};
          c.push(w), f.next(m.asObservable()), ge(d, o, function () {
            return h(w)
          }, t)
        }
      };
      a !== null && a >= 0 ? ge(f, o, v, a, !0) : l = !0, v();
      var y = function (d) {
        return c.slice().forEach(d)
      }, b = function (d) {
        y(function (m) {
          var w = m.window;
          return d(w)
        }), d(f), f.unsubscribe()
      };
      return u.subscribe(x(f, function (d) {
        y(function (m) {
          m.window.next(d), s <= ++m.seen && h(m)
        })
      }, function () {
        return b(function (d) {
          return d.complete()
        })
      }, function (d) {
        return b(function (m) {
          return m.error(d)
        })
      })), function () {
        c = null
      }
    })
  }

  function eg(t, e) {
    return P(function (r, n) {
      var i = [], o = function (a) {
        for (; 0 < i.length;) i.shift().error(a);
        n.error(a)
      };
      j(t).subscribe(x(n, function (a) {
        var s = new K;
        i.push(s);
        var u = new se, f = function () {
          Ye(i, s), s.complete(), u.unsubscribe()
        }, c;
        try {
          c = j(e(a))
        } catch (l) {
          o(l);
          return
        }
        n.next(s.asObservable()), u.add(c.subscribe(x(n, f, Q, o)))
      }, Q)), r.subscribe(x(n, function (a) {
        var s, u, f = i.slice();
        try {
          for (var c = be(f), l = c.next(); !l.done; l = c.next()) {
            var h = l.value;
            h.next(a)
          }
        } catch (v) {
          s = {error: v}
        } finally {
          try {
            l && !l.done && (u = c.return) && u.call(c)
          } finally {
            if (s) throw s.error
          }
        }
      }, function () {
        for (; 0 < i.length;) i.shift().complete();
        n.complete()
      }, o, function () {
        for (; 0 < i.length;) i.shift().unsubscribe()
      }))
    })
  }

  function tg(t) {
    return P(function (e, r) {
      var n, i, o = function (s) {
        n.error(s), r.error(s)
      }, a = function () {
        i?.unsubscribe(), n?.complete(), n = new K, r.next(n.asObservable());
        var s;
        try {
          s = j(t())
        } catch (u) {
          o(u);
          return
        }
        s.subscribe(i = x(r, a, a, o))
      };
      a(), e.subscribe(x(r, function (s) {
        return n.next(s)
      }, function () {
        n.complete(), r.complete()
      }, o, function () {
        i?.unsubscribe(), n = null
      }))
    })
  }

  function rg() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    var r = Ar(t);
    return P(function (n, i) {
      for (var o = t.length, a = new Array(o), s = t.map(function () {
        return !1
      }), u = !1, f = function (l) {
        j(t[l]).subscribe(x(i, function (h) {
          a[l] = h, !u && !s[l] && (s[l] = !0, (u = s.every(ie)) && (s = null))
        }, Q))
      }, c = 0; c < o; c++) f(c);
      n.subscribe(x(i, function (l) {
        if (u) {
          var h = W([l], q(a));
          i.next(r ? r.apply(void 0, W([], q(h))) : h)
        }
      }))
    })
  }

  function ng(t) {
    return Nf(wo, t)
  }

  function ig() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return P(function (r, n) {
      wo.apply(void 0, W([r], q(t))).subscribe(n)
    })
  }

  function og() {
    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return ig.apply(void 0, W([], q(t)))
  }

  const ag = Object.freeze(Object.defineProperty({
    __proto__: null,
    ArgumentOutOfRangeError: vo,
    AsyncSubject: oo,
    BehaviorSubject: Fu,
    ConnectableObservable: Sn,
    EMPTY: qe,
    EmptyError: Tt,
    NEVER: gf,
    NotFoundError: uf,
    Notification: $n,
    get NotificationKind() {
      return po
    },
    ObjectUnsubscribedError: Bu,
    Observable: F,
    ReplaySubject: io,
    Scheduler: uo,
    SequenceError: ff,
    Subject: K,
    Subscriber: _n,
    Subscription: se,
    TimeoutError: cf,
    UnsubscriptionError: mn,
    VirtualAction: Gu,
    VirtualTimeScheduler: Uy,
    animationFrame: ky,
    animationFrameScheduler: Wu,
    animationFrames: Iy,
    asap: Vy,
    asapScheduler: Uu,
    async: fo,
    asyncScheduler: Te,
    audit: Of,
    auditTime: jm,
    bindCallback: sm,
    bindNodeCallback: um,
    buffer: Vm,
    bufferCount: Cm,
    bufferTime: Bm,
    bufferToggle: Mm,
    bufferWhen: Fm,
    catchError: Ef,
    combineAll: km,
    combineLatest: mo,
    combineLatestAll: If,
    combineLatestWith: Um,
    concat: Ir,
    concatAll: go,
    concatMap: Oo,
    concatMapTo: qm,
    concatWith: Gm,
    config: st,
    connect: Eo,
    connectable: dm,
    count: zm,
    debounce: Xm,
    debounceTime: xf,
    defaultIfEmpty: jn,
    defer: Tr,
    delay: Jm,
    delayWhen: So,
    dematerialize: Ym,
    distinct: Zm,
    distinctUntilChanged: Ao,
    distinctUntilKeyChanged: eb,
    elementAt: rb,
    empty: qy,
    endWith: nb,
    every: ib,
    exhaust: ob,
    exhaustAll: $f,
    exhaustMap: No,
    expand: ab,
    filter: ft,
    finalize: sb,
    find: ub,
    findIndex: fb,
    first: cb,
    firstValueFrom: sf,
    flatMap: yb,
    forkJoin: ym,
    from: Qe,
    fromEvent: _o,
    fromEventPattern: mf,
    generate: Em,
    groupBy: lb,
    identity: ie,
    ignoreElements: Df,
    iif: Sm,
    interval: bf,
    isEmpty: hb,
    isObservable: rm,
    last: pb,
    lastValueFrom: nm,
    map: et,
    mapTo: Pf,
    materialize: vb,
    max: db,
    merge: Am,
    mergeAll: Nr,
    mergeMap: we,
    mergeMapTo: mb,
    mergeScan: bb,
    mergeWith: _b,
    min: wb,
    multicast: Io,
    never: Nm,
    noop: Q,
    observable: On,
    observeOn: xn,
    of: Pn,
    onErrorResumeNext: _f,
    onErrorResumeNextWith: Ob,
    pairs: Tm,
    pairwise: Eb,
    partition: Dm,
    pipe: En,
    pluck: Sb,
    publish: Ab,
    publishBehavior: Nb,
    publishLast: Ib,
    publishReplay: Tb,
    queue: My,
    queueScheduler: qu,
    race: Pm,
    raceWith: xb,
    range: $m,
    reduce: xr,
    refCount: ju,
    repeat: Db,
    repeatWhen: Pb,
    retry: Vf,
    retryWhen: $b,
    sample: Cf,
    sampleTime: Rb,
    scan: jb,
    scheduled: of,
    sequenceEqual: Vb,
    share: Mf,
    shareReplay: Cb,
    single: Bb,
    skip: Mb,
    skipLast: Fb,
    skipUntil: Lb,
    skipWhile: kb,
    startWith: Ff,
    subscribeOn: Dn,
    switchAll: Ub,
    switchMap: Ht,
    switchMapTo: qb,
    switchScan: Wb,
    take: Dr,
    takeLast: jf,
    takeUntil: xo,
    takeWhile: Gb,
    tap: Do,
    throttle: Lf,
    throttleTime: Kb,
    throwError: ho,
    throwIfEmpty: Vn,
    timeInterval: Hb,
    timeout: lf,
    timeoutWith: Xb,
    timer: ut,
    timestamp: Jb,
    toArray: Af,
    using: Rm,
    window: Yb,
    windowCount: Zb,
    windowTime: Qb,
    windowToggle: eg,
    windowWhen: tg,
    withLatestFrom: rg,
    zip: wo,
    zipAll: ng,
    zipWith: og
  }, Symbol.toStringTag, {value: "Module"}));

  function kf(t) {
    return new F(e => {
      const r = t(n => {
        e.next(n)
      });
      return () => r
    })
  }

  function sg(t) {
    return sf(kf(t))
  }

  function Po(t) {
    return e => {
      const r = t.subscribe(e);
      return r.unsubscribe.bind(r)
    }
  }

  function $o(t) {
    let e = typeof t;
    if (e == "object") {
      if (Array.isArray(t)) return "array";
      if (t === null) return "null"
    }
    return e
  }

  function Uf(t) {
    return t !== null && typeof t == "object" && !Array.isArray(t)
  }

  let tt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), Cn = [];
  for (let t = 0; t < tt.length; t++) Cn[tt[t].charCodeAt(0)] = t;
  Cn["-".charCodeAt(0)] = tt.indexOf("+"), Cn["_".charCodeAt(0)] = tt.indexOf("/");

  function Ro(t) {
    let e = t.length * 3 / 4;
    t[t.length - 2] == "=" ? e -= 2 : t[t.length - 1] == "=" && (e -= 1);
    let r = new Uint8Array(e), n = 0, i = 0, o, a = 0;
    for (let s = 0; s < t.length; s++) {
      if (o = Cn[t.charCodeAt(s)], o === void 0) switch (t[s]) {
        case"=":
          i = 0;
        case`
`:
        case"\r":
        case"	":
        case" ":
          continue;
        default:
          throw Error("invalid base64 string.")
      }
      switch (i) {
        case 0:
          a = o, i = 1;
          break;
        case 1:
          r[n++] = a << 2 | (o & 48) >> 4, a = o, i = 2;
          break;
        case 2:
          r[n++] = (a & 15) << 4 | (o & 60) >> 2, a = o, i = 3;
          break;
        case 3:
          r[n++] = (a & 3) << 6 | o, i = 0;
          break
      }
    }
    if (i == 1) throw Error("invalid base64 string.");
    return r.subarray(0, n)
  }

  function jo(t) {
    let e = "", r = 0, n, i = 0;
    for (let o = 0; o < t.length; o++) switch (n = t[o], r) {
      case 0:
        e += tt[n >> 2], i = (n & 3) << 4, r = 1;
        break;
      case 1:
        e += tt[i | n >> 4], i = (n & 15) << 2, r = 2;
        break;
      case 2:
        e += tt[i | n >> 6], e += tt[n & 63], r = 0;
        break
    }
    return r && (e += tt[i], e += "=", r == 1 && (e += "=")), e
  }

  const Vo = t => String.fromCharCode.apply(String, t);

  function ug(t) {
    if (t.length < 1) return "";
    let e = 0, r = [], n = [], i = 0, o, a = t.length;
    for (; e < a;) o = t[e++], o < 128 ? n[i++] = o : o > 191 && o < 224 ? n[i++] = (o & 31) << 6 | t[e++] & 63 : o > 239 && o < 365 ? (o = ((o & 7) << 18 | (t[e++] & 63) << 12 | (t[e++] & 63) << 6 | t[e++] & 63) - 65536, n[i++] = 55296 + (o >> 10), n[i++] = 56320 + (o & 1023)) : n[i++] = (o & 15) << 12 | (t[e++] & 63) << 6 | t[e++] & 63, i > 8191 && (r.push(Vo(n)), i = 0);
    return r.length ? (i && r.push(Vo(n.slice(0, i))), r.join("")) : Vo(n.slice(0, i))
  }

  var Pr;
  (function (t) {
    t.symbol = Symbol.for("protobuf-ts/unknown"), t.onRead = (r, n, i, o, a) => {
      (e(n) ? n[t.symbol] : n[t.symbol] = []).push({no: i, wireType: o, data: a})
    }, t.onWrite = (r, n, i) => {
      for (let {no: o, wireType: a, data: s} of t.list(n)) i.tag(o, a).raw(s)
    }, t.list = (r, n) => {
      if (e(r)) {
        let i = r[t.symbol];
        return n ? i.filter(o => o.no == n) : i
      }
      return []
    }, t.last = (r, n) => t.list(r, n).slice(-1)[0];
    const e = r => r && Array.isArray(r[t.symbol])
  })(Pr || (Pr = {}));

  function qf(t, e) {
    return Object.assign(Object.assign({}, t), e)
  }

  var X;
  (function (t) {
    t[t.Varint = 0] = "Varint", t[t.Bit64 = 1] = "Bit64", t[t.LengthDelimited = 2] = "LengthDelimited", t[t.StartGroup = 3] = "StartGroup", t[t.EndGroup = 4] = "EndGroup", t[t.Bit32 = 5] = "Bit32"
  })(X || (X = {}));

  function fg() {
    let t = 0, e = 0;
    for (let n = 0; n < 28; n += 7) {
      let i = this.buf[this.pos++];
      if (t |= (i & 127) << n, !(i & 128)) return this.assertBounds(), [t, e]
    }
    let r = this.buf[this.pos++];
    if (t |= (r & 15) << 28, e = (r & 112) >> 4, !(r & 128)) return this.assertBounds(), [t, e];
    for (let n = 3; n <= 31; n += 7) {
      let i = this.buf[this.pos++];
      if (e |= (i & 127) << n, !(i & 128)) return this.assertBounds(), [t, e]
    }
    throw new Error("invalid varint")
  }

  function Co(t, e, r) {
    for (let o = 0; o < 28; o = o + 7) {
      const a = t >>> o, s = !(!(a >>> 7) && e == 0), u = (s ? a | 128 : a) & 255;
      if (r.push(u), !s) return
    }
    const n = t >>> 28 & 15 | (e & 7) << 4, i = !!(e >> 3);
    if (r.push((i ? n | 128 : n) & 255), !!i) {
      for (let o = 3; o < 31; o = o + 7) {
        const a = e >>> o, s = !!(a >>> 7), u = (s ? a | 128 : a) & 255;
        if (r.push(u), !s) return
      }
      r.push(e >>> 31 & 1)
    }
  }

  const Bn = 65536 * 65536;

  function Wf(t) {
    let e = t[0] == "-";
    e && (t = t.slice(1));
    const r = 1e6;
    let n = 0, i = 0;

    function o(a, s) {
      const u = Number(t.slice(a, s));
      i *= r, n = n * r + u, n >= Bn && (i = i + (n / Bn | 0), n = n % Bn)
    }

    return o(-24, -18), o(-18, -12), o(-12, -6), o(-6), [e, n, i]
  }

  function Bo(t, e) {
    if (e >>> 0 <= 2097151) return "" + (Bn * e + (t >>> 0));
    let r = t & 16777215, n = (t >>> 24 | e << 8) >>> 0 & 16777215, i = e >> 16 & 65535, o = r + n * 6777216 + i * 6710656,
      a = n + i * 8147497, s = i * 2, u = 1e7;
    o >= u && (a += Math.floor(o / u), o %= u), a >= u && (s += Math.floor(a / u), a %= u);

    function f(c, l) {
      let h = c ? String(c) : "";
      return l ? "0000000".slice(h.length) + h : h
    }

    return f(s, 0) + f(a, s) + f(o, 1)
  }

  function Gf(t, e) {
    if (t >= 0) {
      for (; t > 127;) e.push(t & 127 | 128), t = t >>> 7;
      e.push(t)
    } else {
      for (let r = 0; r < 9; r++) e.push(t & 127 | 128), t = t >> 7;
      e.push(1)
    }
  }

  function cg() {
    let t = this.buf[this.pos++], e = t & 127;
    if (!(t & 128)) return this.assertBounds(), e;
    if (t = this.buf[this.pos++], e |= (t & 127) << 7, !(t & 128)) return this.assertBounds(), e;
    if (t = this.buf[this.pos++], e |= (t & 127) << 14, !(t & 128)) return this.assertBounds(), e;
    if (t = this.buf[this.pos++], e |= (t & 127) << 21, !(t & 128)) return this.assertBounds(), e;
    t = this.buf[this.pos++], e |= (t & 15) << 28;
    for (let r = 5; t & 128 && r < 10; r++) t = this.buf[this.pos++];
    if (t & 128) throw new Error("invalid varint");
    return this.assertBounds(), e >>> 0
  }

  let G;

  function lg() {
    const t = new DataView(new ArrayBuffer(8));
    G = globalThis.BigInt !== void 0 && typeof t.getBigInt64 == "function" && typeof t.getBigUint64 == "function" && typeof t.setBigInt64 == "function" && typeof t.setBigUint64 == "function" ? {
      MIN: BigInt("-9223372036854775808"),
      MAX: BigInt("9223372036854775807"),
      UMIN: BigInt("0"),
      UMAX: BigInt("18446744073709551615"),
      C: BigInt,
      V: t
    } : void 0
  }

  lg();

  function Kf(t) {
    if (!t) throw new Error("BigInt unavailable, see https://github.com/timostamm/protobuf-ts/blob/v1.0.8/MANUAL.md#bigint-support")
  }

  const Hf = /^-?[0-9]+$/, Mn = 4294967296, Fn = 2147483648;

  class zf {
    constructor(e, r) {
      this.lo = e | 0, this.hi = r | 0
    }

    isZero() {
      return this.lo == 0 && this.hi == 0
    }

    toNumber() {
      let e = this.hi * Mn + (this.lo >>> 0);
      if (!Number.isSafeInteger(e)) throw new Error("cannot convert to safe number");
      return e
    }
  }

  class ue extends zf {
    static from(e) {
      if (G) switch (typeof e) {
        case"string":
          if (e == "0") return this.ZERO;
          if (e == "") throw new Error("string is no integer");
          e = G.C(e);
        case"number":
          if (e === 0) return this.ZERO;
          e = G.C(e);
        case"bigint":
          if (!e) return this.ZERO;
          if (e < G.UMIN) throw new Error("signed value for ulong");
          if (e > G.UMAX) throw new Error("ulong too large");
          return G.V.setBigUint64(0, e, !0), new ue(G.V.getInt32(0, !0), G.V.getInt32(4, !0))
      } else switch (typeof e) {
        case"string":
          if (e == "0") return this.ZERO;
          if (e = e.trim(), !Hf.test(e)) throw new Error("string is no integer");
          let [r, n, i] = Wf(e);
          if (r) throw new Error("signed value for ulong");
          return new ue(n, i);
        case"number":
          if (e == 0) return this.ZERO;
          if (!Number.isSafeInteger(e)) throw new Error("number is no integer");
          if (e < 0) throw new Error("signed value for ulong");
          return new ue(e, e / Mn)
      }
      throw new Error("unknown value " + typeof e)
    }

    toString() {
      return G ? this.toBigInt().toString() : Bo(this.lo, this.hi)
    }

    toBigInt() {
      return Kf(G), G.V.setInt32(0, this.lo, !0), G.V.setInt32(4, this.hi, !0), G.V.getBigUint64(0, !0)
    }
  }

  ue.ZERO = new ue(0, 0);

  class J extends zf {
    static from(e) {
      if (G) switch (typeof e) {
        case"string":
          if (e == "0") return this.ZERO;
          if (e == "") throw new Error("string is no integer");
          e = G.C(e);
        case"number":
          if (e === 0) return this.ZERO;
          e = G.C(e);
        case"bigint":
          if (!e) return this.ZERO;
          if (e < G.MIN) throw new Error("signed long too small");
          if (e > G.MAX) throw new Error("signed long too large");
          return G.V.setBigInt64(0, e, !0), new J(G.V.getInt32(0, !0), G.V.getInt32(4, !0))
      } else switch (typeof e) {
        case"string":
          if (e == "0") return this.ZERO;
          if (e = e.trim(), !Hf.test(e)) throw new Error("string is no integer");
          let [r, n, i] = Wf(e);
          if (r) {
            if (i > Fn || i == Fn && n != 0) throw new Error("signed long too small")
          } else if (i >= Fn) throw new Error("signed long too large");
          let o = new J(n, i);
          return r ? o.negate() : o;
        case"number":
          if (e == 0) return this.ZERO;
          if (!Number.isSafeInteger(e)) throw new Error("number is no integer");
          return e > 0 ? new J(e, e / Mn) : new J(-e, -e / Mn).negate()
      }
      throw new Error("unknown value " + typeof e)
    }

    isNegative() {
      return (this.hi & Fn) !== 0
    }

    negate() {
      let e = ~this.hi, r = this.lo;
      return r ? r = ~r + 1 : e += 1, new J(r, e)
    }

    toString() {
      if (G) return this.toBigInt().toString();
      if (this.isNegative()) {
        let e = this.negate();
        return "-" + Bo(e.lo, e.hi)
      }
      return Bo(this.lo, this.hi)
    }

    toBigInt() {
      return Kf(G), G.V.setInt32(0, this.lo, !0), G.V.setInt32(4, this.hi, !0), G.V.getBigInt64(0, !0)
    }
  }

  J.ZERO = new J(0, 0);
  const Xf = {readUnknownField: !0, readerFactory: t => new Yf(t)};

  function Jf(t) {
    return t ? Object.assign(Object.assign({}, Xf), t) : Xf
  }

  class Yf {
    constructor(e, r) {
      this.varint64 = fg, this.uint32 = cg, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = r ?? new TextDecoder("utf-8", {
        fatal: !0,
        ignoreBOM: !0
      })
    }

    tag() {
      let e = this.uint32(), r = e >>> 3, n = e & 7;
      if (r <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + r + " wire type " + n);
      return [r, n]
    }

    skip(e) {
      let r = this.pos;
      switch (e) {
        case X.Varint:
          for (; this.buf[this.pos++] & 128;) ;
          break;
        case X.Bit64:
          this.pos += 4;
        case X.Bit32:
          this.pos += 4;
          break;
        case X.LengthDelimited:
          let n = this.uint32();
          this.pos += n;
          break;
        case X.StartGroup:
          let i;
          for (; (i = this.tag()[1]) !== X.EndGroup;) this.skip(i);
          break;
        default:
          throw new Error("cant skip wire type " + e)
      }
      return this.assertBounds(), this.buf.subarray(r, this.pos)
    }

    assertBounds() {
      if (this.pos > this.len) throw new RangeError("premature EOF")
    }

    int32() {
      return this.uint32() | 0
    }

    sint32() {
      let e = this.uint32();
      return e >>> 1 ^ -(e & 1)
    }

    int64() {
      return new J(...this.varint64())
    }

    uint64() {
      return new ue(...this.varint64())
    }

    sint64() {
      let [e, r] = this.varint64(), n = -(e & 1);
      return e = (e >>> 1 | (r & 1) << 31) ^ n, r = r >>> 1 ^ n, new J(e, r)
    }

    bool() {
      let [e, r] = this.varint64();
      return e !== 0 || r !== 0
    }

    fixed32() {
      return this.view.getUint32((this.pos += 4) - 4, !0)
    }

    sfixed32() {
      return this.view.getInt32((this.pos += 4) - 4, !0)
    }

    fixed64() {
      return new ue(this.sfixed32(), this.sfixed32())
    }

    sfixed64() {
      return new J(this.sfixed32(), this.sfixed32())
    }

    float() {
      return this.view.getFloat32((this.pos += 4) - 4, !0)
    }

    double() {
      return this.view.getFloat64((this.pos += 8) - 8, !0)
    }

    bytes() {
      let e = this.uint32(), r = this.pos;
      return this.pos += e, this.assertBounds(), this.buf.subarray(r, r + e)
    }

    string() {
      return this.textDecoder.decode(this.bytes())
    }
  }

  function B(t, e) {
    if (!t) throw new Error(e)
  }

  function Zf(t, e) {
    throw new Error(e ?? "Unexpected object: " + t)
  }

  const hg = 34028234663852886e22, pg = -34028234663852886e22, vg = 4294967295, dg = 2147483647, yg = -2147483648;

  function zt(t) {
    if (typeof t != "number") throw new Error("invalid int 32: " + typeof t);
    if (!Number.isInteger(t) || t > dg || t < yg) throw new Error("invalid int 32: " + t)
  }

  function $r(t) {
    if (typeof t != "number") throw new Error("invalid uint 32: " + typeof t);
    if (!Number.isInteger(t) || t > vg || t < 0) throw new Error("invalid uint 32: " + t)
  }

  function Ln(t) {
    if (typeof t != "number") throw new Error("invalid float 32: " + typeof t);
    if (Number.isFinite(t) && (t > hg || t < pg)) throw new Error("invalid float 32: " + t)
  }

  const Qf = {writeUnknownFields: !0, writerFactory: () => new tc};

  function ec(t) {
    return t ? Object.assign(Object.assign({}, Qf), t) : Qf
  }

  class tc {
    constructor(e) {
      this.stack = [], this.textEncoder = e ?? new TextEncoder, this.chunks = [], this.buf = []
    }

    finish() {
      this.chunks.push(new Uint8Array(this.buf));
      let e = 0;
      for (let i = 0; i < this.chunks.length; i++) e += this.chunks[i].length;
      let r = new Uint8Array(e), n = 0;
      for (let i = 0; i < this.chunks.length; i++) r.set(this.chunks[i], n), n += this.chunks[i].length;
      return this.chunks = [], r
    }

    fork() {
      return this.stack.push({chunks: this.chunks, buf: this.buf}), this.chunks = [], this.buf = [], this
    }

    join() {
      let e = this.finish(), r = this.stack.pop();
      if (!r) throw new Error("invalid state, fork stack empty");
      return this.chunks = r.chunks, this.buf = r.buf, this.uint32(e.byteLength), this.raw(e)
    }

    tag(e, r) {
      return this.uint32((e << 3 | r) >>> 0)
    }

    raw(e) {
      return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this
    }

    uint32(e) {
      for ($r(e); e > 127;) this.buf.push(e & 127 | 128), e = e >>> 7;
      return this.buf.push(e), this
    }

    int32(e) {
      return zt(e), Gf(e, this.buf), this
    }

    bool(e) {
      return this.buf.push(e ? 1 : 0), this
    }

    bytes(e) {
      return this.uint32(e.byteLength), this.raw(e)
    }

    string(e) {
      let r = this.textEncoder.encode(e);
      return this.uint32(r.byteLength), this.raw(r)
    }

    float(e) {
      Ln(e);
      let r = new Uint8Array(4);
      return new DataView(r.buffer).setFloat32(0, e, !0), this.raw(r)
    }

    double(e) {
      let r = new Uint8Array(8);
      return new DataView(r.buffer).setFloat64(0, e, !0), this.raw(r)
    }

    fixed32(e) {
      $r(e);
      let r = new Uint8Array(4);
      return new DataView(r.buffer).setUint32(0, e, !0), this.raw(r)
    }

    sfixed32(e) {
      zt(e);
      let r = new Uint8Array(4);
      return new DataView(r.buffer).setInt32(0, e, !0), this.raw(r)
    }

    sint32(e) {
      return zt(e), e = (e << 1 ^ e >> 31) >>> 0, Gf(e, this.buf), this
    }

    sfixed64(e) {
      let r = new Uint8Array(8), n = new DataView(r.buffer), i = J.from(e);
      return n.setInt32(0, i.lo, !0), n.setInt32(4, i.hi, !0), this.raw(r)
    }

    fixed64(e) {
      let r = new Uint8Array(8), n = new DataView(r.buffer), i = ue.from(e);
      return n.setInt32(0, i.lo, !0), n.setInt32(4, i.hi, !0), this.raw(r)
    }

    int64(e) {
      let r = J.from(e);
      return Co(r.lo, r.hi, this.buf), this
    }

    sint64(e) {
      let r = J.from(e), n = r.hi >> 31, i = r.lo << 1 ^ n, o = (r.hi << 1 | r.lo >>> 31) ^ n;
      return Co(i, o, this.buf), this
    }

    uint64(e) {
      let r = ue.from(e);
      return Co(r.lo, r.hi, this.buf), this
    }
  }

  const rc = {emitDefaultValues: !1, enumAsInteger: !1, useProtoFieldName: !1, prettySpaces: 0}, nc = {ignoreUnknownFields: !1};

  function ic(t) {
    return t ? Object.assign(Object.assign({}, nc), t) : nc
  }

  function oc(t) {
    return t ? Object.assign(Object.assign({}, rc), t) : rc
  }

  function ac(t, e) {
    var r, n;
    let i = Object.assign(Object.assign({}, t), e);
    return i.typeRegistry = [...(r = t?.typeRegistry) !== null && r !== void 0 ? r : [], ...(n = e?.typeRegistry) !== null && n !== void 0 ? n : []], i
  }

  const Rr = Symbol.for("protobuf-ts/message-type");

  function kn(t) {
    let e = !1;
    const r = [];
    for (let n = 0; n < t.length; n++) {
      let i = t.charAt(n);
      i == "_" ? e = !0 : /\d/.test(i) ? (r.push(i), e = !0) : e ? (r.push(i.toUpperCase()), e = !1) : n == 0 ? r.push(i.toLowerCase()) : r.push(i)
    }
    return r.join("")
  }

  var S;
  (function (t) {
    t[t.DOUBLE = 1] = "DOUBLE", t[t.FLOAT = 2] = "FLOAT", t[t.INT64 = 3] = "INT64", t[t.UINT64 = 4] = "UINT64", t[t.INT32 = 5] = "INT32", t[t.FIXED64 = 6] = "FIXED64", t[t.FIXED32 = 7] = "FIXED32", t[t.BOOL = 8] = "BOOL", t[t.STRING = 9] = "STRING", t[t.BYTES = 12] = "BYTES", t[t.UINT32 = 13] = "UINT32", t[t.SFIXED32 = 15] = "SFIXED32", t[t.SFIXED64 = 16] = "SFIXED64", t[t.SINT32 = 17] = "SINT32", t[t.SINT64 = 18] = "SINT64"
  })(S || (S = {}));
  var Re;
  (function (t) {
    t[t.BIGINT = 0] = "BIGINT", t[t.STRING = 1] = "STRING", t[t.NUMBER = 2] = "NUMBER"
  })(Re || (Re = {}));
  var jr;
  (function (t) {
    t[t.NO = 0] = "NO", t[t.PACKED = 1] = "PACKED", t[t.UNPACKED = 2] = "UNPACKED"
  })(jr || (jr = {}));

  function sc(t) {
    var e, r, n, i;
    return t.localName = (e = t.localName) !== null && e !== void 0 ? e : kn(t.name), t.jsonName = (r = t.jsonName) !== null && r !== void 0 ? r : kn(t.name), t.repeat = (n = t.repeat) !== null && n !== void 0 ? n : jr.NO, t.opt = (i = t.opt) !== null && i !== void 0 ? i : t.repeat || t.oneof ? !1 : t.kind == "message", t
  }

  function mg(t, e, r, n) {
    var i;
    const o = (i = t.fields.find((a, s) => a.localName == e || s == e)) === null || i === void 0 ? void 0 : i.options;
    return o && o[r] ? n.fromJson(o[r]) : void 0
  }

  function bg(t, e, r, n) {
    var i;
    const o = (i = t.fields.find((s, u) => s.localName == e || u == e)) === null || i === void 0 ? void 0 : i.options;
    if (!o) return;
    const a = o[r];
    return a === void 0 ? a : n ? n.fromJson(a) : a
  }

  function gg(t, e, r) {
    const i = t.options[e];
    return i === void 0 ? i : r ? r.fromJson(i) : i
  }

  function uc(t) {
    if (typeof t != "object" || t === null || !t.hasOwnProperty("oneofKind")) return !1;
    switch (typeof t.oneofKind) {
      case"string":
        return t[t.oneofKind] === void 0 ? !1 : Object.keys(t).length == 2;
      case"undefined":
        return Object.keys(t).length == 1;
      default:
        return !1
    }
  }

  function _g(t, e) {
    return t[e]
  }

  function wg(t, e, r) {
    t.oneofKind !== void 0 && delete t[t.oneofKind], t.oneofKind = e, r !== void 0 && (t[e] = r)
  }

  function Og(t) {
    t.oneofKind !== void 0 && delete t[t.oneofKind], t.oneofKind = void 0
  }

  function Eg(t) {
    if (t.oneofKind !== void 0) return t[t.oneofKind]
  }

  class fc {
    constructor(e) {
      var r;
      this.fields = (r = e.fields) !== null && r !== void 0 ? r : []
    }

    prepare() {
      if (this.data) return;
      const e = [], r = [], n = [];
      for (let i of this.fields) if (i.oneof) n.includes(i.oneof) || (n.push(i.oneof), e.push(i.oneof), r.push(i.oneof)); else switch (r.push(i.localName), i.kind) {
        case"scalar":
        case"enum":
          (!i.opt || i.repeat) && e.push(i.localName);
          break;
        case"message":
          i.repeat && e.push(i.localName);
          break;
        case"map":
          e.push(i.localName);
          break
      }
      this.data = {req: e, known: r, oneofs: Object.values(n)}
    }

    is(e, r, n = !1) {
      if (r < 0) return !0;
      if (e == null || typeof e != "object") return !1;
      this.prepare();
      let i = Object.keys(e), o = this.data;
      if (i.length < o.req.length || o.req.some(a => !i.includes(a)) || !n && i.some(a => !o.known.includes(a))) return !1;
      if (r < 1) return !0;
      for (const a of o.oneofs) {
        const s = e[a];
        if (!uc(s)) return !1;
        if (s.oneofKind === void 0) continue;
        const u = this.fields.find(f => f.localName === s.oneofKind);
        if (!u || !this.field(s[s.oneofKind], u, n, r)) return !1
      }
      for (const a of this.fields) if (a.oneof === void 0 && !this.field(e[a.localName], a, n, r)) return !1;
      return !0
    }

    field(e, r, n, i) {
      let o = r.repeat;
      switch (r.kind) {
        case"scalar":
          return e === void 0 ? r.opt : o ? this.scalars(e, r.T, i, r.L) : this.scalar(e, r.T, r.L);
        case"enum":
          return e === void 0 ? r.opt : o ? this.scalars(e, S.INT32, i) : this.scalar(e, S.INT32);
        case"message":
          return e === void 0 ? !0 : o ? this.messages(e, r.T(), n, i) : this.message(e, r.T(), n, i);
        case"map":
          if (typeof e != "object" || e === null) return !1;
          if (i < 2) return !0;
          if (!this.mapKeys(e, r.K, i)) return !1;
          switch (r.V.kind) {
            case"scalar":
              return this.scalars(Object.values(e), r.V.T, i, r.V.L);
            case"enum":
              return this.scalars(Object.values(e), S.INT32, i);
            case"message":
              return this.messages(Object.values(e), r.V.T(), n, i)
          }
          break
      }
      return !0
    }

    message(e, r, n, i) {
      return n ? r.isAssignable(e, i) : r.is(e, i)
    }

    messages(e, r, n, i) {
      if (!Array.isArray(e)) return !1;
      if (i < 2) return !0;
      if (n) {
        for (let o = 0; o < e.length && o < i; o++) if (!r.isAssignable(e[o], i - 1)) return !1
      } else for (let o = 0; o < e.length && o < i; o++) if (!r.is(e[o], i - 1)) return !1;
      return !0
    }

    scalar(e, r, n) {
      let i = typeof e;
      switch (r) {
        case S.UINT64:
        case S.FIXED64:
        case S.INT64:
        case S.SFIXED64:
        case S.SINT64:
          switch (n) {
            case Re.BIGINT:
              return i == "bigint";
            case Re.NUMBER:
              return i == "number" && !isNaN(e);
            default:
              return i == "string"
          }
        case S.BOOL:
          return i == "boolean";
        case S.STRING:
          return i == "string";
        case S.BYTES:
          return e instanceof Uint8Array;
        case S.DOUBLE:
        case S.FLOAT:
          return i == "number" && !isNaN(e);
        default:
          return i == "number" && Number.isInteger(e)
      }
    }

    scalars(e, r, n, i) {
      if (!Array.isArray(e)) return !1;
      if (n < 2) return !0;
      if (Array.isArray(e)) {
        for (let o = 0; o < e.length && o < n; o++) if (!this.scalar(e[o], r, i)) return !1
      }
      return !0
    }

    mapKeys(e, r, n) {
      let i = Object.keys(e);
      switch (r) {
        case S.INT32:
        case S.FIXED32:
        case S.SFIXED32:
        case S.SINT32:
        case S.UINT32:
          return this.scalars(i.slice(0, n).map(o => parseInt(o)), r, n);
        case S.BOOL:
          return this.scalars(i.slice(0, n).map(o => o == "true" ? !0 : o == "false" ? !1 : o), r, n);
        default:
          return this.scalars(i, r, n, Re.STRING)
      }
    }
  }

  function je(t, e) {
    switch (e) {
      case Re.BIGINT:
        return t.toBigInt();
      case Re.NUMBER:
        return t.toNumber();
      default:
        return t.toString()
    }
  }

  class cc {
    constructor(e) {
      this.info = e
    }

    prepare() {
      var e;
      if (this.fMap === void 0) {
        this.fMap = {};
        const r = (e = this.info.fields) !== null && e !== void 0 ? e : [];
        for (const n of r) this.fMap[n.name] = n, this.fMap[n.jsonName] = n, this.fMap[n.localName] = n
      }
    }

    assert(e, r, n) {
      if (!e) {
        let i = $o(n);
        throw (i == "number" || i == "boolean") && (i = n.toString()), new Error(`Cannot parse JSON ${i} for ${this.info.typeName}#${r}`)
      }
    }

    read(e, r, n) {
      this.prepare();
      const i = [];
      for (const [o, a] of Object.entries(e)) {
        const s = this.fMap[o];
        if (!s) {
          if (!n.ignoreUnknownFields) throw new Error(`Found unknown field while reading ${this.info.typeName} from JSON format. JSON key: ${o}`);
          continue
        }
        const u = s.localName;
        let f;
        if (s.oneof) {
          if (a === null && (s.kind !== "enum" || s.T()[0] !== "google.protobuf.NullValue")) continue;
          if (i.includes(s.oneof)) throw new Error(`Multiple members of the oneof group "${s.oneof}" of ${this.info.typeName} are present in JSON.`);
          i.push(s.oneof), f = r[s.oneof] = {oneofKind: u}
        } else f = r;
        if (s.kind == "map") {
          if (a === null) continue;
          this.assert(Uf(a), s.name, a);
          const c = f[u];
          for (const [l, h] of Object.entries(a)) {
            this.assert(h !== null, s.name + " map value", null);
            let v;
            switch (s.V.kind) {
              case"message":
                v = s.V.T().internalJsonRead(h, n);
                break;
              case"enum":
                if (v = this.enum(s.V.T(), h, s.name, n.ignoreUnknownFields), v === !1) continue;
                break;
              case"scalar":
                v = this.scalar(h, s.V.T, s.V.L, s.name);
                break
            }
            this.assert(v !== void 0, s.name + " map value", h);
            let y = l;
            s.K == S.BOOL && (y = y == "true" ? !0 : y == "false" ? !1 : y), y = this.scalar(y, s.K, Re.STRING, s.name).toString(), c[y] = v
          }
        } else if (s.repeat) {
          if (a === null) continue;
          this.assert(Array.isArray(a), s.name, a);
          const c = f[u];
          for (const l of a) {
            this.assert(l !== null, s.name, null);
            let h;
            switch (s.kind) {
              case"message":
                h = s.T().internalJsonRead(l, n);
                break;
              case"enum":
                if (h = this.enum(s.T(), l, s.name, n.ignoreUnknownFields), h === !1) continue;
                break;
              case"scalar":
                h = this.scalar(l, s.T, s.L, s.name);
                break
            }
            this.assert(h !== void 0, s.name, a), c.push(h)
          }
        } else switch (s.kind) {
          case"message":
            if (a === null && s.T().typeName != "google.protobuf.Value") {
              this.assert(s.oneof === void 0, s.name + " (oneof member)", null);
              continue
            }
            f[u] = s.T().internalJsonRead(a, n, f[u]);
            break;
          case"enum":
            let c = this.enum(s.T(), a, s.name, n.ignoreUnknownFields);
            if (c === !1) continue;
            f[u] = c;
            break;
          case"scalar":
            f[u] = this.scalar(a, s.T, s.L, s.name);
            break
        }
      }
    }

    enum(e, r, n, i) {
      if (e[0] == "google.protobuf.NullValue" && B(r === null || r === "NULL_VALUE", `Unable to parse field ${this.info.typeName}#${n}, enum ${e[0]} only accepts null.`), r === null) return 0;
      switch (typeof r) {
        case"number":
          return B(Number.isInteger(r), `Unable to parse field ${this.info.typeName}#${n}, enum can only be integral number, got ${r}.`), r;
        case"string":
          let o = r;
          e[2] && r.substring(0, e[2].length) === e[2] && (o = r.substring(e[2].length));
          let a = e[1][o];
          return typeof a > "u" && i ? !1 : (B(typeof a == "number", `Unable to parse field ${this.info.typeName}#${n}, enum ${e[0]} has no value for "${r}".`), a)
      }
      B(!1, `Unable to parse field ${this.info.typeName}#${n}, cannot parse enum value from ${typeof r}".`)
    }

    scalar(e, r, n, i) {
      let o;
      try {
        switch (r) {
          case S.DOUBLE:
          case S.FLOAT:
            if (e === null) return 0;
            if (e === "NaN") return Number.NaN;
            if (e === "Infinity") return Number.POSITIVE_INFINITY;
            if (e === "-Infinity") return Number.NEGATIVE_INFINITY;
            if (e === "") {
              o = "empty string";
              break
            }
            if (typeof e == "string" && e.trim().length !== e.length) {
              o = "extra whitespace";
              break
            }
            if (typeof e != "string" && typeof e != "number") break;
            let a = Number(e);
            if (Number.isNaN(a)) {
              o = "not a number";
              break
            }
            if (!Number.isFinite(a)) {
              o = "too large or small";
              break
            }
            return r == S.FLOAT && Ln(a), a;
          case S.INT32:
          case S.FIXED32:
          case S.SFIXED32:
          case S.SINT32:
          case S.UINT32:
            if (e === null) return 0;
            let s;
            if (typeof e == "number" ? s = e : e === "" ? o = "empty string" : typeof e == "string" && (e.trim().length !== e.length ? o = "extra whitespace" : s = Number(e)), s === void 0) break;
            return r == S.UINT32 ? $r(s) : zt(s), s;
          case S.INT64:
          case S.SFIXED64:
          case S.SINT64:
            if (e === null) return je(J.ZERO, n);
            if (typeof e != "number" && typeof e != "string") break;
            return je(J.from(e), n);
          case S.FIXED64:
          case S.UINT64:
            if (e === null) return je(ue.ZERO, n);
            if (typeof e != "number" && typeof e != "string") break;
            return je(ue.from(e), n);
          case S.BOOL:
            if (e === null) return !1;
            if (typeof e != "boolean") break;
            return e;
          case S.STRING:
            if (e === null) return "";
            if (typeof e != "string") {
              o = "extra whitespace";
              break
            }
            try {
              encodeURIComponent(e)
            } catch (u) {
              u = "invalid UTF8";
              break
            }
            return e;
          case S.BYTES:
            if (e === null || e === "") return new Uint8Array(0);
            if (typeof e != "string") break;
            return Ro(e)
        }
      } catch (a) {
        o = a.message
      }
      this.assert(!1, i + (o ? " - " + o : ""), e)
    }
  }

  class lc {
    constructor(e) {
      var r;
      this.fields = (r = e.fields) !== null && r !== void 0 ? r : []
    }

    write(e, r) {
      const n = {}, i = e;
      for (const o of this.fields) {
        if (!o.oneof) {
          let f = this.field(o, i[o.localName], r);
          f !== void 0 && (n[r.useProtoFieldName ? o.name : o.jsonName] = f);
          continue
        }
        const a = i[o.oneof];
        if (a.oneofKind !== o.localName) continue;
        const s = o.kind == "scalar" || o.kind == "enum" ? Object.assign(Object.assign({}, r), {emitDefaultValues: !0}) : r;
        let u = this.field(o, a[o.localName], s);
        B(u !== void 0), n[r.useProtoFieldName ? o.name : o.jsonName] = u
      }
      return n
    }

    field(e, r, n) {
      let i;
      if (e.kind == "map") {
        B(typeof r == "object" && r !== null);
        const o = {};
        switch (e.V.kind) {
          case"scalar":
            for (const [u, f] of Object.entries(r)) {
              const c = this.scalar(e.V.T, f, e.name, !1, !0);
              B(c !== void 0), o[u.toString()] = c
            }
            break;
          case"message":
            const a = e.V.T();
            for (const [u, f] of Object.entries(r)) {
              const c = this.message(a, f, e.name, n);
              B(c !== void 0), o[u.toString()] = c
            }
            break;
          case"enum":
            const s = e.V.T();
            for (const [u, f] of Object.entries(r)) {
              B(f === void 0 || typeof f == "number");
              const c = this.enum(s, f, e.name, !1, !0, n.enumAsInteger);
              B(c !== void 0), o[u.toString()] = c
            }
            break
        }
        (n.emitDefaultValues || Object.keys(o).length > 0) && (i = o)
      } else if (e.repeat) {
        B(Array.isArray(r));
        const o = [];
        switch (e.kind) {
          case"scalar":
            for (let u = 0; u < r.length; u++) {
              const f = this.scalar(e.T, r[u], e.name, e.opt, !0);
              B(f !== void 0), o.push(f)
            }
            break;
          case"enum":
            const a = e.T();
            for (let u = 0; u < r.length; u++) {
              B(r[u] === void 0 || typeof r[u] == "number");
              const f = this.enum(a, r[u], e.name, e.opt, !0, n.enumAsInteger);
              B(f !== void 0), o.push(f)
            }
            break;
          case"message":
            const s = e.T();
            for (let u = 0; u < r.length; u++) {
              const f = this.message(s, r[u], e.name, n);
              B(f !== void 0), o.push(f)
            }
            break
        }
        (n.emitDefaultValues || o.length > 0 || n.emitDefaultValues) && (i = o)
      } else switch (e.kind) {
        case"scalar":
          i = this.scalar(e.T, r, e.name, e.opt, n.emitDefaultValues);
          break;
        case"enum":
          i = this.enum(e.T(), r, e.name, e.opt, n.emitDefaultValues, n.enumAsInteger);
          break;
        case"message":
          i = this.message(e.T(), r, e.name, n);
          break
      }
      return i
    }

    enum(e, r, n, i, o, a) {
      if (e[0] == "google.protobuf.NullValue") return !o && !i ? void 0 : null;
      if (r === void 0) {
        B(i);
        return
      }
      if (!(r === 0 && !o && !i)) return B(typeof r == "number"), B(Number.isInteger(r)), a || !e[1].hasOwnProperty(r) ? r : e[2] ? e[2] + e[1][r] : e[1][r]
    }

    message(e, r, n, i) {
      return r === void 0 ? i.emitDefaultValues ? null : void 0 : e.internalJsonWrite(r, i)
    }

    scalar(e, r, n, i, o) {
      if (r === void 0) {
        B(i);
        return
      }
      const a = o || i;
      switch (e) {
        case S.INT32:
        case S.SFIXED32:
        case S.SINT32:
          return r === 0 ? a ? 0 : void 0 : (zt(r), r);
        case S.FIXED32:
        case S.UINT32:
          return r === 0 ? a ? 0 : void 0 : ($r(r), r);
        case S.FLOAT:
          Ln(r);
        case S.DOUBLE:
          return r === 0 ? a ? 0 : void 0 : (B(typeof r == "number"), Number.isNaN(r) ? "NaN" : r === Number.POSITIVE_INFINITY ? "Infinity" : r === Number.NEGATIVE_INFINITY ? "-Infinity" : r);
        case S.STRING:
          return r === "" ? a ? "" : void 0 : (B(typeof r == "string"), r);
        case S.BOOL:
          return r === !1 ? a ? !1 : void 0 : (B(typeof r == "boolean"), r);
        case S.UINT64:
        case S.FIXED64:
          B(typeof r == "number" || typeof r == "string" || typeof r == "bigint");
          let s = ue.from(r);
          return s.isZero() && !a ? void 0 : s.toString();
        case S.INT64:
        case S.SFIXED64:
        case S.SINT64:
          B(typeof r == "number" || typeof r == "string" || typeof r == "bigint");
          let u = J.from(r);
          return u.isZero() && !a ? void 0 : u.toString();
        case S.BYTES:
          return B(r instanceof Uint8Array), r.byteLength ? jo(r) : a ? "" : void 0
      }
    }
  }

  function Un(t, e = Re.STRING) {
    switch (t) {
      case S.BOOL:
        return !1;
      case S.UINT64:
      case S.FIXED64:
        return je(ue.ZERO, e);
      case S.INT64:
      case S.SFIXED64:
      case S.SINT64:
        return je(J.ZERO, e);
      case S.DOUBLE:
      case S.FLOAT:
        return 0;
      case S.BYTES:
        return new Uint8Array(0);
      case S.STRING:
        return "";
      default:
        return 0
    }
  }

  class hc {
    constructor(e) {
      this.info = e
    }

    prepare() {
      var e;
      if (!this.fieldNoToField) {
        const r = (e = this.info.fields) !== null && e !== void 0 ? e : [];
        this.fieldNoToField = new Map(r.map(n => [n.no, n]))
      }
    }

    read(e, r, n, i) {
      this.prepare();
      const o = i === void 0 ? e.len : e.pos + i;
      for (; e.pos < o;) {
        const [a, s] = e.tag(), u = this.fieldNoToField.get(a);
        if (!u) {
          let h = n.readUnknownField;
          if (h == "throw") throw new Error(`Unknown field ${a} (wire type ${s}) for ${this.info.typeName}`);
          let v = e.skip(s);
          h !== !1 && (h === !0 ? Pr.onRead : h)(this.info.typeName, r, a, s, v);
          continue
        }
        let f = r, c = u.repeat, l = u.localName;
        switch (u.oneof && (f = f[u.oneof], f.oneofKind !== l && (f = r[u.oneof] = {oneofKind: l})), u.kind) {
          case"scalar":
          case"enum":
            let h = u.kind == "enum" ? S.INT32 : u.T, v = u.kind == "scalar" ? u.L : void 0;
            if (c) {
              let d = f[l];
              if (s == X.LengthDelimited && h != S.STRING && h != S.BYTES) {
                let m = e.uint32() + e.pos;
                for (; e.pos < m;) d.push(this.scalar(e, h, v))
              } else d.push(this.scalar(e, h, v))
            } else f[l] = this.scalar(e, h, v);
            break;
          case"message":
            if (c) {
              let d = f[l], m = u.T().internalBinaryRead(e, e.uint32(), n);
              d.push(m)
            } else f[l] = u.T().internalBinaryRead(e, e.uint32(), n, f[l]);
            break;
          case"map":
            let [y, b] = this.mapEntry(u, e, n);
            f[l][y] = b;
            break
        }
      }
    }

    mapEntry(e, r, n) {
      let i = r.uint32(), o = r.pos + i, a, s;
      for (; r.pos < o;) {
        let [u, f] = r.tag();
        switch (u) {
          case 1:
            e.K == S.BOOL ? a = r.bool().toString() : a = this.scalar(r, e.K, Re.STRING);
            break;
          case 2:
            switch (e.V.kind) {
              case"scalar":
                s = this.scalar(r, e.V.T, e.V.L);
                break;
              case"enum":
                s = r.int32();
                break;
              case"message":
                s = e.V.T().internalBinaryRead(r, r.uint32(), n);
                break
            }
            break;
          default:
            throw new Error(`Unknown field ${u} (wire type ${f}) in map entry for ${this.info.typeName}#${e.name}`)
        }
      }
      if (a === void 0) {
        let u = Un(e.K);
        a = e.K == S.BOOL ? u.toString() : u
      }
      if (s === void 0) switch (e.V.kind) {
        case"scalar":
          s = Un(e.V.T, e.V.L);
          break;
        case"enum":
          s = 0;
          break;
        case"message":
          s = e.V.T().create();
          break
      }
      return [a, s]
    }

    scalar(e, r, n) {
      switch (r) {
        case S.INT32:
          return e.int32();
        case S.STRING:
          return e.string();
        case S.BOOL:
          return e.bool();
        case S.DOUBLE:
          return e.double();
        case S.FLOAT:
          return e.float();
        case S.INT64:
          return je(e.int64(), n);
        case S.UINT64:
          return je(e.uint64(), n);
        case S.FIXED64:
          return je(e.fixed64(), n);
        case S.FIXED32:
          return e.fixed32();
        case S.BYTES:
          return e.bytes();
        case S.UINT32:
          return e.uint32();
        case S.SFIXED32:
          return e.sfixed32();
        case S.SFIXED64:
          return je(e.sfixed64(), n);
        case S.SINT32:
          return e.sint32();
        case S.SINT64:
          return je(e.sint64(), n)
      }
    }
  }

  class pc {
    constructor(e) {
      this.info = e
    }

    prepare() {
      if (!this.fields) {
        const e = this.info.fields ? this.info.fields.concat() : [];
        this.fields = e.sort((r, n) => r.no - n.no)
      }
    }

    write(e, r, n) {
      this.prepare();
      for (const o of this.fields) {
        let a, s, u = o.repeat, f = o.localName;
        if (o.oneof) {
          const c = e[o.oneof];
          if (c.oneofKind !== f) continue;
          a = c[f], s = !0
        } else a = e[f], s = !1;
        switch (o.kind) {
          case"scalar":
          case"enum":
            let c = o.kind == "enum" ? S.INT32 : o.T;
            if (u) if (B(Array.isArray(a)), u == jr.PACKED) this.packed(r, c, o.no, a); else for (const l of a) this.scalar(r, c, o.no, l, !0); else a === void 0 ? B(o.opt) : this.scalar(r, c, o.no, a, s || o.opt);
            break;
          case"message":
            if (u) {
              B(Array.isArray(a));
              for (const l of a) this.message(r, n, o.T(), o.no, l)
            } else this.message(r, n, o.T(), o.no, a);
            break;
          case"map":
            B(typeof a == "object" && a !== null);
            for (const [l, h] of Object.entries(a)) this.mapEntry(r, n, o, l, h);
            break
        }
      }
      let i = n.writeUnknownFields;
      i !== !1 && (i === !0 ? Pr.onWrite : i)(this.info.typeName, e, r)
    }

    mapEntry(e, r, n, i, o) {
      e.tag(n.no, X.LengthDelimited), e.fork();
      let a = i;
      switch (n.K) {
        case S.INT32:
        case S.FIXED32:
        case S.UINT32:
        case S.SFIXED32:
        case S.SINT32:
          a = Number.parseInt(i);
          break;
        case S.BOOL:
          B(i == "true" || i == "false"), a = i == "true";
          break
      }
      switch (this.scalar(e, n.K, 1, a, !0), n.V.kind) {
        case"scalar":
          this.scalar(e, n.V.T, 2, o, !0);
          break;
        case"enum":
          this.scalar(e, S.INT32, 2, o, !0);
          break;
        case"message":
          this.message(e, r, n.V.T(), 2, o);
          break
      }
      e.join()
    }

    message(e, r, n, i, o) {
      o !== void 0 && (n.internalBinaryWrite(o, e.tag(i, X.LengthDelimited).fork(), r), e.join())
    }

    scalar(e, r, n, i, o) {
      let [a, s, u] = this.scalarInfo(r, i);
      (!u || o) && (e.tag(n, a), e[s](i))
    }

    packed(e, r, n, i) {
      if (!i.length) return;
      B(r !== S.BYTES && r !== S.STRING), e.tag(n, X.LengthDelimited), e.fork();
      let [, o] = this.scalarInfo(r);
      for (let a = 0; a < i.length; a++) e[o](i[a]);
      e.join()
    }

    scalarInfo(e, r) {
      let n = X.Varint, i, o = r === void 0, a = r === 0;
      switch (e) {
        case S.INT32:
          i = "int32";
          break;
        case S.STRING:
          a = o || !r.length, n = X.LengthDelimited, i = "string";
          break;
        case S.BOOL:
          a = r === !1, i = "bool";
          break;
        case S.UINT32:
          i = "uint32";
          break;
        case S.DOUBLE:
          n = X.Bit64, i = "double";
          break;
        case S.FLOAT:
          n = X.Bit32, i = "float";
          break;
        case S.INT64:
          a = o || J.from(r).isZero(), i = "int64";
          break;
        case S.UINT64:
          a = o || ue.from(r).isZero(), i = "uint64";
          break;
        case S.FIXED64:
          a = o || ue.from(r).isZero(), n = X.Bit64, i = "fixed64";
          break;
        case S.BYTES:
          a = o || !r.byteLength, n = X.LengthDelimited, i = "bytes";
          break;
        case S.FIXED32:
          n = X.Bit32, i = "fixed32";
          break;
        case S.SFIXED32:
          n = X.Bit32, i = "sfixed32";
          break;
        case S.SFIXED64:
          a = o || J.from(r).isZero(), n = X.Bit64, i = "sfixed64";
          break;
        case S.SINT32:
          i = "sint32";
          break;
        case S.SINT64:
          a = o || J.from(r).isZero(), i = "sint64";
          break
      }
      return [n, i, o || a]
    }
  }

  function vc(t) {
    const e = t.messagePrototype ? Object.create(t.messagePrototype) : Object.defineProperty({}, Rr, {value: t});
    for (let r of t.fields) {
      let n = r.localName;
      if (!r.opt) if (r.oneof) e[r.oneof] = {oneofKind: void 0}; else if (r.repeat) e[n] = []; else switch (r.kind) {
        case"scalar":
          e[n] = Un(r.T, r.L);
          break;
        case"enum":
          e[n] = 0;
          break;
        case"map":
          e[n] = {};
          break
      }
    }
    return e
  }

  function qn(t, e, r) {
    let n, i = r, o;
    for (let a of t.fields) {
      let s = a.localName;
      if (a.oneof) {
        const u = i[a.oneof];
        if (u?.oneofKind == null) continue;
        if (n = u[s], o = e[a.oneof], o.oneofKind = u.oneofKind, n == null) {
          delete o[s];
          continue
        }
      } else if (n = i[s], o = e, n == null) continue;
      switch (a.repeat && (o[s].length = n.length), a.kind) {
        case"scalar":
        case"enum":
          if (a.repeat) for (let f = 0; f < n.length; f++) o[s][f] = n[f]; else o[s] = n;
          break;
        case"message":
          let u = a.T();
          if (a.repeat) for (let f = 0; f < n.length; f++) o[s][f] = u.create(n[f]); else o[s] === void 0 ? o[s] = u.create(n) : u.mergePartial(o[s], n);
          break;
        case"map":
          switch (a.V.kind) {
            case"scalar":
            case"enum":
              Object.assign(o[s], n);
              break;
            case"message":
              let f = a.V.T();
              for (let c of Object.keys(n)) o[s][c] = f.create(n[c]);
              break
          }
          break
      }
    }
  }

  function dc(t, e, r) {
    if (e === r) return !0;
    if (!e || !r) return !1;
    for (let n of t.fields) {
      let i = n.localName, o = n.oneof ? e[n.oneof][i] : e[i], a = n.oneof ? r[n.oneof][i] : r[i];
      switch (n.kind) {
        case"enum":
        case"scalar":
          let s = n.kind == "enum" ? S.INT32 : n.T;
          if (!(n.repeat ? mc(s, o, a) : yc(s, o, a))) return !1;
          break;
        case"map":
          if (!(n.V.kind == "message" ? bc(n.V.T(), Wn(o), Wn(a)) : mc(n.V.kind == "enum" ? S.INT32 : n.V.T, Wn(o), Wn(a)))) return !1;
          break;
        case"message":
          let u = n.T();
          if (!(n.repeat ? bc(u, o, a) : u.equals(o, a))) return !1;
          break
      }
    }
    return !0
  }

  const Wn = Object.values;

  function yc(t, e, r) {
    if (e === r) return !0;
    if (t !== S.BYTES) return !1;
    let n = e, i = r;
    if (n.length !== i.length) return !1;
    for (let o = 0; o < n.length; o++) if (n[o] != i[o]) return !1;
    return !0
  }

  function mc(t, e, r) {
    if (e.length !== r.length) return !1;
    for (let n = 0; n < e.length; n++) if (!yc(t, e[n], r[n])) return !1;
    return !0
  }

  function bc(t, e, r) {
    if (e.length !== r.length) return !1;
    for (let n = 0; n < e.length; n++) if (!t.equals(e[n], r[n])) return !1;
    return !0
  }

  class Sg {
    constructor(e, r, n) {
      this.defaultCheckDepth = 16, this.typeName = e, this.fields = r.map(sc), this.options = n ?? {}, this.messagePrototype = Object.defineProperty({}, Rr, {value: this}), this.refTypeCheck = new fc(this), this.refJsonReader = new cc(this), this.refJsonWriter = new lc(this), this.refBinReader = new hc(this), this.refBinWriter = new pc(this)
    }

    create(e) {
      let r = vc(this);
      return e !== void 0 && qn(this, r, e), r
    }

    clone(e) {
      let r = this.create();
      return qn(this, r, e), r
    }

    equals(e, r) {
      return dc(this, e, r)
    }

    is(e, r = this.defaultCheckDepth) {
      return this.refTypeCheck.is(e, r, !1)
    }

    isAssignable(e, r = this.defaultCheckDepth) {
      return this.refTypeCheck.is(e, r, !0)
    }

    mergePartial(e, r) {
      qn(this, e, r)
    }

    fromBinary(e, r) {
      let n = Jf(r);
      return this.internalBinaryRead(n.readerFactory(e), e.byteLength, n)
    }

    fromJson(e, r) {
      return this.internalJsonRead(e, ic(r))
    }

    fromJsonString(e, r) {
      let n = JSON.parse(e);
      return this.fromJson(n, r)
    }

    toJson(e, r) {
      return this.internalJsonWrite(e, oc(r))
    }

    toJsonString(e, r) {
      var n;
      let i = this.toJson(e, r);
      return JSON.stringify(i, null, (n = r?.prettySpaces) !== null && n !== void 0 ? n : 0)
    }

    toBinary(e, r) {
      let n = ec(r);
      return this.internalBinaryWrite(e, n.writerFactory(), n).finish()
    }

    internalJsonRead(e, r, n) {
      if (e !== null && typeof e == "object" && !Array.isArray(e)) {
        let i = n ?? this.create();
        return this.refJsonReader.read(e, i, r), i
      }
      throw new Error(`Unable to parse message ${this.typeName} from JSON ${$o(e)}.`)
    }

    internalJsonWrite(e, r) {
      return this.refJsonWriter.write(e, r)
    }

    internalBinaryWrite(e, r, n) {
      return this.refBinWriter.write(e, r, n), r
    }

    internalBinaryRead(e, r, n, i) {
      let o = i ?? this.create();
      return this.refBinReader.read(e, o, n, r), o
    }
  }

  function gc(t) {
    return t[Rr] != null
  }

  function _c(t) {
    if (typeof t != "object" || t === null || !t.hasOwnProperty(0)) return !1;
    for (let e of Object.keys(t)) {
      let r = parseInt(e);
      if (Number.isNaN(r)) {
        let n = t[e];
        if (n === void 0 || typeof n != "number" || t[n] === void 0) return !1
      } else {
        let n = t[r];
        if (n === void 0 || t[n] !== r) return !1
      }
    }
    return !0
  }

  function Mo(t) {
    if (!_c(t)) throw new Error("not a typescript enum object");
    let e = [];
    for (let [r, n] of Object.entries(t)) typeof n == "number" && e.push({name: r, number: n});
    return e
  }

  function Ag(t) {
    return Mo(t).map(e => e.name)
  }

  function Ng(t) {
    return Mo(t).map(e => e.number).filter((e, r, n) => n.indexOf(e) == r)
  }

  const Ig = Object.freeze(Object.defineProperty({
    __proto__: null,
    BinaryReader: Yf,
    BinaryWriter: tc,
    get LongType() {
      return Re
    },
    MESSAGE_TYPE: Rr,
    MessageType: Sg,
    PbLong: J,
    PbULong: ue,
    ReflectionBinaryReader: hc,
    ReflectionBinaryWriter: pc,
    ReflectionJsonReader: cc,
    ReflectionJsonWriter: lc,
    ReflectionTypeCheck: fc,
    get RepeatType() {
      return jr
    },
    get ScalarType() {
      return S
    },
    get UnknownFieldHandler() {
      return Pr
    },
    get WireType() {
      return X
    },
    assert: B,
    assertFloat32: Ln,
    assertInt32: zt,
    assertNever: Zf,
    assertUInt32: $r,
    base64decode: Ro,
    base64encode: jo,
    binaryReadOptions: Jf,
    binaryWriteOptions: ec,
    clearOneofValue: Og,
    containsMessageType: gc,
    getOneofValue: _g,
    getSelectedOneofValue: Eg,
    isEnumObject: _c,
    isJsonObject: Uf,
    isOneofGroup: uc,
    jsonReadOptions: ic,
    jsonWriteOptions: oc,
    listEnumNames: Ag,
    listEnumNumbers: Ng,
    listEnumValues: Mo,
    lowerCamelCase: kn,
    mergeBinaryOptions: qf,
    mergeJsonOptions: ac,
    normalizeFieldInfo: sc,
    readFieldOption: bg,
    readFieldOptions: mg,
    readMessageOption: gg,
    reflectionCreate: vc,
    reflectionEquals: dc,
    reflectionMergePartial: qn,
    reflectionScalarDefault: Un,
    setOneofValue: wg,
    typeofJsonValue: $o,
    utf8read: ug
  }, Symbol.toStringTag, {value: "Module"}));

  function Tg(t) {
    if (!gc(t)) throw new Error("provided message doesn't have protobuf-ts/message-type symbol - you can only pass proto messages.");
    return t[Rr]
  }

  const xg = t => mo(...t).pipe(xf(0));

  function Dg(t, e) {
    const r = new K;
    return n => n.pipe(Do(i => {
      r.next(i)
    }), we(i => e(i).pipe(xo(r.pipe(ft(o => o[t] === i[t]))))))
  }

  const Pg = (t, e, r) => {
    const n = new Map, i = new Map;
    return e.pipe(et(o => {
      const a = [], s = new Set(o.map(u => u[t]));
      for (const [u, f] of n.entries()) s.has(u) || (f.next(), n.delete(u), i.delete(u));
      for (const u of o) if (i.has(u[t]) && i.get(u[t]).next(u), !n.has(u[t])) {
        const f = new K;
        n.set(u[t], f);
        const c = new K;
        i.set(u[t], c);
        const l = c.pipe(Ff(u), xo(f), Ao()).pipe(r(u));
        a.push(l)
      }
      return a
    }), Ht(o => o), Nr()).pipe(Do({
      finalize: () => {
        for (const [o, a] of n.entries()) a.next(), n.delete(o), i.delete(o)
      }
    }))
  };
  var $g = {
    0: "Invalid value for configuration 'enforceActions', expected 'never', 'always' or 'observed'",
    1: function (e, r) {
      return "Cannot apply '" + e + "' to '" + r.toString() + "': Field not found."
    },
    5: "'keys()' can only be used on observable objects, arrays, sets and maps",
    6: "'values()' can only be used on observable objects, arrays, sets and maps",
    7: "'entries()' can only be used on observable objects, arrays and maps",
    8: "'set()' can only be used on observable objects, arrays and maps",
    9: "'remove()' can only be used on observable objects, arrays and maps",
    10: "'has()' can only be used on observable objects, arrays and maps",
    11: "'get()' can only be used on observable objects, arrays and maps",
    12: "Invalid annotation",
    13: "Dynamic observable objects cannot be frozen. If you're passing observables to 3rd party component/function that calls Object.freeze, pass copy instead: toJS(observable)",
    14: "Intercept handlers should return nothing or a change object",
    15: "Observable arrays cannot be frozen. If you're passing observables to 3rd party component/function that calls Object.freeze, pass copy instead: toJS(observable)",
    16: "Modification exception: the internal structure of an observable array was changed.",
    17: function (e, r) {
      return "[mobx.array] Index out of bounds, " + e + " is larger than " + r
    },
    18: "mobx.map requires Map polyfill for the current browser. Check babel-polyfill or core-js/es6/map.js",
    19: function (e) {
      return "Cannot initialize from classes that inherit from Map: " + e.constructor.name
    },
    20: function (e) {
      return "Cannot initialize map from " + e
    },
    21: function (e) {
      return "Cannot convert to map from '" + e + "'"
    },
    22: "mobx.set requires Set polyfill for the current browser. Check babel-polyfill or core-js/es6/set.js",
    23: "It is not possible to get index atoms from arrays",
    24: function (e) {
      return "Cannot obtain administration from " + e
    },
    25: function (e, r) {
      return "the entry '" + e + "' does not exist in the observable map '" + r + "'"
    },
    26: "please specify a property",
    27: function (e, r) {
      return "no observable property '" + e.toString() + "' found on the observable object '" + r + "'"
    },
    28: function (e) {
      return "Cannot obtain atom from " + e
    },
    29: "Expecting some object",
    30: "invalid action stack. did you forget to finish an action?",
    31: "missing option for computed: get",
    32: function (e, r) {
      return "Cycle detected in computation " + e + ": " + r
    },
    33: function (e) {
      return "The setter of computed value '" + e + "' is trying to update itself. Did you intend to update an _observable_ value, instead of the computed property?"
    },
    34: function (e) {
      return "[ComputedValue '" + e + "'] It is not possible to assign a new value to a computed value."
    },
    35: "There are multiple, different versions of MobX active. Make sure MobX is loaded only once or use `configure({ isolateGlobalState: true })`",
    36: "isolateGlobalState should be called before MobX is running any reactions",
    37: function (e) {
      return "[mobx] `observableArray." + e + "()` mutates the array in-place, which is not allowed inside a derivation. Use `array.slice()." + e + "()` instead"
    },
    38: "'ownKeys()' can only be used on observable objects",
    39: "'defineProperty()' can only be used on observable objects"
  }, Rg = process.env.NODE_ENV !== "production" ? $g : {};

  function I(t) {
    for (var e = arguments.length, r = new Array(e > 1 ? e - 1 : 0), n = 1; n < e; n++) r[n - 1] = arguments[n];
    if (process.env.NODE_ENV !== "production") {
      var i = typeof t == "string" ? t : Rg[t];
      throw typeof i == "function" && (i = i.apply(null, r)), new Error("[MobX] " + i)
    }
    throw new Error(typeof t == "number" ? "[MobX] minified error nr: " + t + (r.length ? " " + r.map(String).join(",") : "") + ". Find the full error at: https://github.com/mobxjs/mobx/blob/main/packages/mobx/src/errors.ts" : "[MobX] " + t)
  }

  var jg = {};

  function Fo() {
    return typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : jg
  }

  var wc = Object.assign, Gn = Object.getOwnPropertyDescriptor, We = Object.defineProperty, Vr = Object.prototype, Kn = [];
  Object.freeze(Kn);
  var Lo = {};
  Object.freeze(Lo);
  var Vg = typeof Proxy < "u", Cg = Object.toString();

  function Oc() {
    Vg || I(process.env.NODE_ENV !== "production" ? "`Proxy` objects are not available in the current environment. Please configure MobX to enable a fallback implementation.`" : "Proxy not available")
  }

  function Cr(t) {
    process.env.NODE_ENV !== "production" && A.verifyProxies && I("MobX is currently configured to be able to run in ES5 mode, but in ES5 MobX won't be able to " + t)
  }

  function Oe() {
    return ++A.mobxGuid
  }

  function ko(t) {
    var e = !1;
    return function () {
      if (!e) return e = !0, t.apply(this, arguments)
    }
  }

  var Xt = function () {
  };

  function H(t) {
    return typeof t == "function"
  }

  function Ge(t) {
    var e = typeof t;
    switch (e) {
      case"string":
      case"symbol":
      case"number":
        return !0
    }
    return !1
  }

  function Hn(t) {
    return t !== null && typeof t == "object"
  }

  function _e(t) {
    if (!Hn(t)) return !1;
    var e = Object.getPrototypeOf(t);
    if (e == null) return !0;
    var r = Object.hasOwnProperty.call(e, "constructor") && e.constructor;
    return typeof r == "function" && r.toString() === Cg
  }

  function Ec(t) {
    var e = t?.constructor;
    return e ? e.name === "GeneratorFunction" || e.displayName === "GeneratorFunction" : !1
  }

  function Br(t, e, r) {
    We(t, e, {enumerable: !1, writable: !0, configurable: !0, value: r})
  }

  function Sc(t, e, r) {
    We(t, e, {enumerable: !1, writable: !1, configurable: !0, value: r})
  }

  function ct(t, e) {
    var r = "isMobX" + t;
    return e.prototype[r] = !0, function (n) {
      return Hn(n) && n[r] === !0
    }
  }

  function Jt(t) {
    return t instanceof Map
  }

  function Mr(t) {
    return t instanceof Set
  }

  var Ac = typeof Object.getOwnPropertySymbols < "u";

  function Bg(t) {
    var e = Object.keys(t);
    if (!Ac) return e;
    var r = Object.getOwnPropertySymbols(t);
    return r.length ? [].concat(e, r.filter(function (n) {
      return Vr.propertyIsEnumerable.call(t, n)
    })) : e
  }

  var Yt = typeof Reflect < "u" && Reflect.ownKeys ? Reflect.ownKeys : Ac ? function (t) {
    return Object.getOwnPropertyNames(t).concat(Object.getOwnPropertySymbols(t))
  } : Object.getOwnPropertyNames;

  function Uo(t) {
    return typeof t == "string" ? t : typeof t == "symbol" ? t.toString() : new String(t).toString()
  }

  function Nc(t) {
    return t === null ? null : typeof t == "object" ? "" + t : t
  }

  function Ee(t, e) {
    return Vr.hasOwnProperty.call(t, e)
  }

  var Mg = Object.getOwnPropertyDescriptors || function (e) {
    var r = {};
    return Yt(e).forEach(function (n) {
      r[n] = Gn(e, n)
    }), r
  };

  function Ic(t, e) {
    for (var r = 0; r < e.length; r++) {
      var n = e[r];
      n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, kg(n.key), n)
    }
  }

  function qo(t, e, r) {
    return e && Ic(t.prototype, e), r && Ic(t, r), Object.defineProperty(t, "prototype", {writable: !1}), t
  }

  function rt() {
    return rt = Object.assign ? Object.assign.bind() : function (t) {
      for (var e = 1; e < arguments.length; e++) {
        var r = arguments[e];
        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (t[n] = r[n])
      }
      return t
    }, rt.apply(this, arguments)
  }

  function Tc(t, e) {
    t.prototype = Object.create(e.prototype), t.prototype.constructor = t, Wo(t, e)
  }

  function Wo(t, e) {
    return Wo = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (n, i) {
      return n.__proto__ = i, n
    }, Wo(t, e)
  }

  function zn(t) {
    if (t === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return t
  }

  function Fg(t, e) {
    if (t) {
      if (typeof t == "string") return xc(t, e);
      var r = Object.prototype.toString.call(t).slice(8, -1);
      if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
      if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return xc(t, e)
    }
  }

  function xc(t, e) {
    (e == null || e > t.length) && (e = t.length);
    for (var r = 0, n = new Array(e); r < e; r++) n[r] = t[r];
    return n
  }

  function Zt(t, e) {
    var r = typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
    if (r) return (r = r.call(t)).next.bind(r);
    if (Array.isArray(t) || (r = Fg(t)) || e && t && typeof t.length == "number") {
      r && (t = r);
      var n = 0;
      return function () {
        return n >= t.length ? {done: !0} : {done: !1, value: t[n++]}
      }
    }
    throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
  }

  function Lg(t, e) {
    if (typeof t != "object" || t === null) return t;
    var r = t[Symbol.toPrimitive];
    if (r !== void 0) {
      var n = r.call(t, e || "default");
      if (typeof n != "object") return n;
      throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (e === "string" ? String : Number)(t)
  }

  function kg(t) {
    var e = Lg(t, "string");
    return typeof e == "symbol" ? e : String(e)
  }

  var de = Symbol("mobx-stored-annotations");

  function Ve(t) {
    function e(r, n) {
      Fr(r, n, t)
    }

    return Object.assign(e, t)
  }

  function Fr(t, e, r) {
    if (Ee(t, de) || Br(t, de, rt({}, t[de])), process.env.NODE_ENV !== "production" && Jn(r) && !Ee(t[de], e)) {
      var n = t.constructor.name + ".prototype." + e.toString();
      I("'" + n + "' is decorated with 'override', but no such decorated member was found on prototype.")
    }
    Ug(t, r, e), Jn(r) || (t[de][e] = r)
  }

  function Ug(t, e, r) {
    if (process.env.NODE_ENV !== "production" && !Jn(e) && Ee(t[de], r)) {
      var n = t.constructor.name + ".prototype." + r.toString(), i = t[de][r].annotationType_, o = e.annotationType_;
      I("Cannot apply '@" + o + "' to '" + n + "':" + (`
The field is already decorated with '@` + i + "'.") + `
Re-decorating fields is not allowed.
Use '@override' decorator for methods overridden by subclass.`)
    }
  }

  function qg(t) {
    return Ee(t, de) || (process.env.NODE_ENV !== "production" && !t[de] && I("No annotations were passed to makeObservable, but no decorated members have been found either"), Br(t, de, rt({}, t[de]))), t[de]
  }

  var $ = Symbol("mobx administration"), Lr = function () {
    function t(r) {
      r === void 0 && (r = process.env.NODE_ENV !== "production" ? "Atom@" + Oe() : "Atom"), this.name_ = void 0, this.isPendingUnobservation_ = !1, this.isBeingObserved_ = !1, this.observers_ = new Set, this.diffValue_ = 0, this.lastAccessedBy_ = 0, this.lowestObserverState_ = U.NOT_TRACKING_, this.onBOL = void 0, this.onBUOL = void 0, this.name_ = r
    }

    var e = t.prototype;
    return e.onBO = function () {
      this.onBOL && this.onBOL.forEach(function (n) {
        return n()
      })
    }, e.onBUO = function () {
      this.onBUOL && this.onBUOL.forEach(function (n) {
        return n()
      })
    }, e.reportObserved = function () {
      return el(this)
    }, e.reportChanged = function () {
      le(), tl(this), A.stateVersion = A.stateVersion < Number.MAX_SAFE_INTEGER ? A.stateVersion + 1 : Number.MIN_SAFE_INTEGER, he()
    }, e.toString = function () {
      return this.name_
    }, t
  }(), Go = ct("Atom", Lr);

  function Ko(t, e, r) {
    e === void 0 && (e = Xt), r === void 0 && (r = Xt);
    var n = new Lr(t);
    return e !== Xt && vl(n, e), r !== Xt && ra(n, r), n
  }

  function Wg(t, e) {
    return t === e
  }

  function Gg(t, e) {
    return ha(t, e)
  }

  function Kg(t, e) {
    return ha(t, e, 1)
  }

  function Hg(t, e) {
    return Object.is ? Object.is(t, e) : t === e ? t !== 0 || 1 / t === 1 / e : t !== t && e !== e
  }

  var lt = {identity: Wg, structural: Gg, default: Hg, shallow: Kg};

  function Qt(t, e, r) {
    return jt(t) ? t : Array.isArray(t) ? ee.array(t, {name: r}) : _e(t) ? ee.object(t, void 0, {name: r}) : Jt(t) ? ee.map(t, {name: r}) : Mr(t) ? ee.set(t, {name: r}) : typeof t == "function" && !Hr(t) && !zr(t) ? Ec(t) ? or(t) : ir(r, t) : t
  }

  function zg(t, e, r) {
    if (t == null || ne(t) || ye(t) || re(t) || me(t)) return t;
    if (Array.isArray(t)) return ee.array(t, {name: r, deep: !1});
    if (_e(t)) return ee.object(t, void 0, {name: r, deep: !1});
    if (Jt(t)) return ee.map(t, {name: r, deep: !1});
    if (Mr(t)) return ee.set(t, {name: r, deep: !1});
    process.env.NODE_ENV !== "production" && I("The shallow modifier / decorator can only used in combination with arrays, objects, maps and sets")
  }

  function Xn(t) {
    return t
  }

  function Xg(t, e) {
    return process.env.NODE_ENV !== "production" && jt(t) && I("observable.struct should not be used with observable values"), ha(t, e) ? e : t
  }

  var Dc = "override", Jg = Ve({annotationType_: Dc, make_: Yg, extend_: Zg});

  function Jn(t) {
    return t.annotationType_ === Dc
  }

  function Yg(t, e) {
    return process.env.NODE_ENV !== "production" && t.isPlainObject_ && I("Cannot apply '" + this.annotationType_ + "' to '" + t.name_ + "." + e.toString() + "':" + (`
'` + this.annotationType_ + "' cannot be used on plain objects.")), process.env.NODE_ENV !== "production" && !Ee(t.appliedAnnotations_, e) && I("'" + t.name_ + "." + e.toString() + "' is annotated with '" + this.annotationType_ + "', but no such annotated member was found on prototype."), 0
  }

  function Zg(t, e, r, n) {
    I("'" + this.annotationType_ + "' can only be used with 'makeObservable'")
  }

  function kr(t, e) {
    return {annotationType_: t, options_: e, make_: Qg, extend_: e_}
  }

  function Qg(t, e, r, n) {
    var i;
    if ((i = this.options_) != null && i.bound) return this.extend_(t, e, r, !1) === null ? 0 : 1;
    if (n === t.target_) return this.extend_(t, e, r, !1) === null ? 0 : 2;
    if (Hr(r.value)) return 1;
    var o = Pc(t, this, e, r, !1);
    return We(n, e, o), 2
  }

  function e_(t, e, r, n) {
    var i = Pc(t, this, e, r);
    return t.defineProperty_(e, i, n)
  }

  function t_(t, e, r, n) {
    var i = e.annotationType_, o = n.value;
    process.env.NODE_ENV !== "production" && !H(o) && I("Cannot apply '" + i + "' to '" + t.name_ + "." + r.toString() + "':" + (`
'` + i + "' can only be used on properties with a function value."))
  }

  function Pc(t, e, r, n, i) {
    var o, a, s, u, f, c, l;
    i === void 0 && (i = A.safeDescriptors), t_(t, e, r, n);
    var h = n.value;
    if ((o = e.options_) != null && o.bound) {
      var v;
      h = h.bind((v = t.proxy_) != null ? v : t.target_)
    }
    return {
      value: Dt((a = (s = e.options_) == null ? void 0 : s.name) != null ? a : r.toString(), h, (u = (f = e.options_) == null ? void 0 : f.autoAction) != null ? u : !1, (c = e.options_) != null && c.bound ? (l = t.proxy_) != null ? l : t.target_ : void 0),
      configurable: i ? t.isPlainObject_ : !0,
      enumerable: !1,
      writable: !i
    }
  }

  function $c(t, e) {
    return {annotationType_: t, options_: e, make_: r_, extend_: n_}
  }

  function r_(t, e, r, n) {
    var i;
    if (n === t.target_) return this.extend_(t, e, r, !1) === null ? 0 : 2;
    if ((i = this.options_) != null && i.bound && (!Ee(t.target_, e) || !zr(t.target_[e])) && this.extend_(t, e, r, !1) === null) return 0;
    if (zr(r.value)) return 1;
    var o = Rc(t, this, e, r, !1, !1);
    return We(n, e, o), 2
  }

  function n_(t, e, r, n) {
    var i, o = Rc(t, this, e, r, (i = this.options_) == null ? void 0 : i.bound);
    return t.defineProperty_(e, o, n)
  }

  function i_(t, e, r, n) {
    var i = e.annotationType_, o = n.value;
    process.env.NODE_ENV !== "production" && !H(o) && I("Cannot apply '" + i + "' to '" + t.name_ + "." + r.toString() + "':" + (`
'` + i + "' can only be used on properties with a generator function value."))
  }

  function Rc(t, e, r, n, i, o) {
    o === void 0 && (o = A.safeDescriptors), i_(t, e, r, n);
    var a = n.value;
    if (zr(a) || (a = or(a)), i) {
      var s;
      a = a.bind((s = t.proxy_) != null ? s : t.target_), a.isMobXFlow = !0
    }
    return {value: a, configurable: o ? t.isPlainObject_ : !0, enumerable: !1, writable: !o}
  }

  function Ho(t, e) {
    return {annotationType_: t, options_: e, make_: o_, extend_: a_}
  }

  function o_(t, e, r) {
    return this.extend_(t, e, r, !1) === null ? 0 : 1
  }

  function a_(t, e, r, n) {
    return s_(t, this, e, r), t.defineComputedProperty_(e, rt({}, this.options_, {get: r.get, set: r.set}), n)
  }

  function s_(t, e, r, n) {
    var i = e.annotationType_, o = n.get;
    process.env.NODE_ENV !== "production" && !o && I("Cannot apply '" + i + "' to '" + t.name_ + "." + r.toString() + "':" + (`
'` + i + "' can only be used on getter(+setter) properties."))
  }

  function Yn(t, e) {
    return {annotationType_: t, options_: e, make_: u_, extend_: f_}
  }

  function u_(t, e, r) {
    return this.extend_(t, e, r, !1) === null ? 0 : 1
  }

  function f_(t, e, r, n) {
    var i, o;
    return c_(t, this, e, r), t.defineObservableProperty_(e, r.value, (i = (o = this.options_) == null ? void 0 : o.enhancer) != null ? i : Qt, n)
  }

  function c_(t, e, r, n) {
    var i = e.annotationType_;
    process.env.NODE_ENV !== "production" && !("value" in n) && I("Cannot apply '" + i + "' to '" + t.name_ + "." + r.toString() + "':" + (`
'` + i + "' cannot be used on getter/setter properties"))
  }

  var l_ = "true", h_ = jc();

  function jc(t) {
    return {annotationType_: l_, options_: t, make_: p_, extend_: v_}
  }

  function p_(t, e, r, n) {
    var i, o;
    if (r.get) return Ur.make_(t, e, r, n);
    if (r.set) {
      var a = Dt(e.toString(), r.set);
      return n === t.target_ ? t.defineProperty_(e, {
        configurable: A.safeDescriptors ? t.isPlainObject_ : !0,
        set: a
      }) === null ? 0 : 2 : (We(n, e, {configurable: !0, set: a}), 2)
    }
    if (n !== t.target_ && typeof r.value == "function") {
      var s;
      if (Ec(r.value)) {
        var u, f = (u = this.options_) != null && u.autoBind ? or.bound : or;
        return f.make_(t, e, r, n)
      }
      var c = (s = this.options_) != null && s.autoBind ? ir.bound : ir;
      return c.make_(t, e, r, n)
    }
    var l = ((i = this.options_) == null ? void 0 : i.deep) === !1 ? ee.ref : ee;
    if (typeof r.value == "function" && (o = this.options_) != null && o.autoBind) {
      var h;
      r.value = r.value.bind((h = t.proxy_) != null ? h : t.target_)
    }
    return l.make_(t, e, r, n)
  }

  function v_(t, e, r, n) {
    var i, o;
    if (r.get) return Ur.extend_(t, e, r, n);
    if (r.set) return t.defineProperty_(e, {configurable: A.safeDescriptors ? t.isPlainObject_ : !0, set: Dt(e.toString(), r.set)}, n);
    if (typeof r.value == "function" && (i = this.options_) != null && i.autoBind) {
      var a;
      r.value = r.value.bind((a = t.proxy_) != null ? a : t.target_)
    }
    var s = ((o = this.options_) == null ? void 0 : o.deep) === !1 ? ee.ref : ee;
    return s.extend_(t, e, r, n)
  }

  var d_ = "observable", y_ = "observable.ref", m_ = "observable.shallow", b_ = "observable.struct",
    Vc = {deep: !0, name: void 0, defaultDecorator: void 0, proxy: !0};
  Object.freeze(Vc);

  function Zn(t) {
    return t || Vc
  }

  var Cc = Yn(d_), g_ = Yn(y_, {enhancer: Xn}), __ = Yn(m_, {enhancer: zg}), w_ = Yn(b_, {enhancer: Xg}), Bc = Ve(Cc);

  function Qn(t) {
    return t.deep === !0 ? Qt : t.deep === !1 ? Xn : E_(t.defaultDecorator)
  }

  function O_(t) {
    var e;
    return t ? (e = t.defaultDecorator) != null ? e : jc(t) : void 0
  }

  function E_(t) {
    var e, r;
    return t && (e = (r = t.options_) == null ? void 0 : r.enhancer) != null ? e : Qt
  }

  function Mc(t, e, r) {
    if (Ge(e)) {
      Fr(t, e, Cc);
      return
    }
    return jt(t) ? t : _e(t) ? ee.object(t, e, r) : Array.isArray(t) ? ee.array(t, e) : Jt(t) ? ee.map(t, e) : Mr(t) ? ee.set(t, e) : typeof t == "object" && t !== null ? t : ee.box(t, e)
  }

  wc(Mc, Bc);
  var S_ = {
    box: function (e, r) {
      var n = Zn(r);
      return new Pt(e, Qn(n), n.name, !0, n.equals)
    }, array: function (e, r) {
      var n = Zn(r);
      return (A.useProxies === !1 || n.proxy === !1 ? q0 : j0)(e, Qn(n), n.name)
    }, map: function (e, r) {
      var n = Zn(r);
      return new sa(e, Qn(n), n.name)
    }, set: function (e, r) {
      var n = Zn(r);
      return new ua(e, Qn(n), n.name)
    }, object: function (e, r, n) {
      return na(A.useProxies === !1 || n?.proxy === !1 ? Zr({}, n) : x0({}, n), e, r)
    }, ref: Ve(g_), shallow: Ve(__), deep: Bc, struct: Ve(w_)
  }, ee = wc(Mc, S_), Fc = "computed", A_ = "computed.struct", Lc = Ho(Fc), N_ = Ho(A_, {equals: lt.structural}), Ur = function (e, r) {
    if (Ge(r)) return Fr(e, r, Lc);
    if (_e(e)) return Ve(Ho(Fc, e));
    process.env.NODE_ENV !== "production" && (H(e) || I("First argument to `computed` should be an expression."), H(r) && I("A setter as second argument is no longer supported, use `{ set: fn }` option instead"));
    var n = _e(r) ? r : {};
    return n.get = e, n.name || (n.name = e.name || ""), new er(n)
  };
  Object.assign(Ur, Lc), Ur.struct = Ve(N_);
  var kc, Uc, ei = 0, I_ = 1, T_ = (kc = (Uc = Gn(function () {
  }, "name")) == null ? void 0 : Uc.configurable) != null ? kc : !1, qc = {value: "action", configurable: !0, writable: !1, enumerable: !1};

  function Dt(t, e, r, n) {
    r === void 0 && (r = !1), process.env.NODE_ENV !== "production" && (H(e) || I("`action` can only be invoked on functions"), (typeof t != "string" || !t) && I("actions should have valid names, got: '" + t + "'"));

    function i() {
      return Wc(t, r, e, n || this, arguments)
    }

    return i.isMobxAction = !0, T_ && (qc.value = t, We(i, "name", qc)), i
  }

  function Wc(t, e, r, n, i) {
    var o = Gc(t, e, n, i);
    try {
      return r.apply(n, i)
    } catch (a) {
      throw o.error_ = a, a
    } finally {
      Kc(o)
    }
  }

  function Gc(t, e, r, n) {
    var i = process.env.NODE_ENV !== "production" && fe() && !!t, o = 0;
    if (process.env.NODE_ENV !== "production" && i) {
      o = Date.now();
      var a = n ? Array.from(n) : Kn;
      Se({type: Qo, name: t, object: r, arguments: a})
    }
    var s = A.trackingDerivation, u = !e || !s;
    le();
    var f = A.allowStateChanges;
    u && (rr(), f = qr(!0));
    var c = ii(!0), l = {
      runAsAction_: u,
      prevDerivation_: s,
      prevAllowStateChanges_: f,
      prevAllowStateReads_: c,
      notifySpy_: i,
      startTime_: o,
      actionId_: I_++,
      parentActionId_: ei
    };
    return ei = l.actionId_, l
  }

  function Kc(t) {
    ei !== t.actionId_ && I(30), ei = t.parentActionId_, t.error_ !== void 0 && (A.suppressReactionErrors = !0), Wr(t.prevAllowStateChanges_), nr(t.prevAllowStateReads_), he(), t.runAsAction_ && ht(t.prevDerivation_), process.env.NODE_ENV !== "production" && t.notifySpy_ && Ae({time: Date.now() - t.startTime_}), A.suppressReactionErrors = !1
  }

  function ti(t, e) {
    var r = qr(t);
    try {
      return e()
    } finally {
      Wr(r)
    }
  }

  function qr(t) {
    var e = A.allowStateChanges;
    return A.allowStateChanges = t, e
  }

  function Wr(t) {
    A.allowStateChanges = t
  }

  var Hc, x_ = "create";
  Hc = Symbol.toPrimitive;
  var Pt = function (t) {
    Tc(e, t);

    function e(n, i, o, a, s) {
      var u;
      return o === void 0 && (o = process.env.NODE_ENV !== "production" ? "ObservableValue@" + Oe() : "ObservableValue"), a === void 0 && (a = !0), s === void 0 && (s = lt.default), u = t.call(this, o) || this, u.enhancer = void 0, u.name_ = void 0, u.equals = void 0, u.hasUnreportedChange_ = !1, u.interceptors_ = void 0, u.changeListeners_ = void 0, u.value_ = void 0, u.dehancer = void 0, u.enhancer = i, u.name_ = o, u.equals = s, u.value_ = i(n, void 0, o), process.env.NODE_ENV !== "production" && a && fe() && Rt({
        type: x_,
        object: zn(u),
        observableKind: "value",
        debugObjectName: u.name_,
        newValue: "" + u.value_
      }), u
    }

    var r = e.prototype;
    return r.dehanceValue = function (i) {
      return this.dehancer !== void 0 ? this.dehancer(i) : i
    }, r.set = function (i) {
      var o = this.value_;
      if (i = this.prepareNewValue_(i), i !== A.UNCHANGED) {
        var a = fe();
        process.env.NODE_ENV !== "production" && a && Se({
          type: Me,
          object: this,
          observableKind: "value",
          debugObjectName: this.name_,
          newValue: i,
          oldValue: o
        }), this.setNewValue_(i), process.env.NODE_ENV !== "production" && a && Ae()
      }
    }, r.prepareNewValue_ = function (i) {
      if (tr(this), De(this)) {
        var o = Pe(this, {object: this, type: Me, newValue: i});
        if (!o) return A.UNCHANGED;
        i = o.newValue
      }
      return i = this.enhancer(i, this.value_, this.name_), this.equals(this.value_, i) ? A.UNCHANGED : i
    }, r.setNewValue_ = function (i) {
      var o = this.value_;
      this.value_ = i, this.reportChanged(), Ce(this) && Be(this, {type: Me, object: this, newValue: i, oldValue: o})
    }, r.get = function () {
      return this.reportObserved(), this.dehanceValue(this.value_)
    }, r.intercept_ = function (i) {
      return Jr(this, i)
    }, r.observe_ = function (i, o) {
      return o && i({
        observableKind: "value",
        debugObjectName: this.name_,
        object: this,
        type: Me,
        newValue: this.value_,
        oldValue: void 0
      }), Yr(this, i)
    }, r.raw = function () {
      return this.value_
    }, r.toJSON = function () {
      return this.get()
    }, r.toString = function () {
      return this.name_ + "[" + this.value_ + "]"
    }, r.valueOf = function () {
      return Nc(this.get())
    }, r[Hc] = function () {
      return this.valueOf()
    }, e
  }(Lr), zo = ct("ObservableValue", Pt), zc;
  zc = Symbol.toPrimitive;
  var er = function () {
    function t(r) {
      this.dependenciesState_ = U.NOT_TRACKING_, this.observing_ = [], this.newObserving_ = null, this.isBeingObserved_ = !1, this.isPendingUnobservation_ = !1, this.observers_ = new Set, this.diffValue_ = 0, this.runId_ = 0, this.lastAccessedBy_ = 0, this.lowestObserverState_ = U.UP_TO_DATE_, this.unboundDepsCount_ = 0, this.value_ = new ri(null), this.name_ = void 0, this.triggeredBy_ = void 0, this.isComputing_ = !1, this.isRunningSetter_ = !1, this.derivation = void 0, this.setter_ = void 0, this.isTracing_ = xe.NONE, this.scope_ = void 0, this.equals_ = void 0, this.requiresReaction_ = void 0, this.keepAlive_ = void 0, this.onBOL = void 0, this.onBUOL = void 0, r.get || I(31), this.derivation = r.get, this.name_ = r.name || (process.env.NODE_ENV !== "production" ? "ComputedValue@" + Oe() : "ComputedValue"), r.set && (this.setter_ = Dt(process.env.NODE_ENV !== "production" ? this.name_ + "-setter" : "ComputedValue-setter", r.set)), this.equals_ = r.equals || (r.compareStructural || r.struct ? lt.structural : lt.default), this.scope_ = r.context, this.requiresReaction_ = r.requiresReaction, this.keepAlive_ = !!r.keepAlive
    }

    var e = t.prototype;
    return e.onBecomeStale_ = function () {
      U_(this)
    }, e.onBO = function () {
      this.onBOL && this.onBOL.forEach(function (n) {
        return n()
      })
    }, e.onBUO = function () {
      this.onBUOL && this.onBUOL.forEach(function (n) {
        return n()
      })
    }, e.get = function () {
      if (this.isComputing_ && I(32, this.name_, this.derivation), A.inBatch === 0 && this.observers_.size === 0 && !this.keepAlive_) Xo(this) && (this.warnAboutUntrackedRead_(), le(), this.value_ = this.computeValue_(!1), he()); else if (el(this), Xo(this)) {
        var n = A.trackingContext;
        this.keepAlive_ && !n && (A.trackingContext = this), this.trackAndCompute() && k_(this), A.trackingContext = n
      }
      var i = this.value_;
      if (ni(i)) throw i.cause;
      return i
    }, e.set = function (n) {
      if (this.setter_) {
        this.isRunningSetter_ && I(33, this.name_), this.isRunningSetter_ = !0;
        try {
          this.setter_.call(this.scope_, n)
        } finally {
          this.isRunningSetter_ = !1
        }
      } else I(34, this.name_)
    }, e.trackAndCompute = function () {
      var n = this.value_, i = this.dependenciesState_ === U.NOT_TRACKING_, o = this.computeValue_(!0),
        a = i || ni(n) || ni(o) || !this.equals_(n, o);
      return a && (this.value_ = o, process.env.NODE_ENV !== "production" && fe() && Rt({
        observableKind: "computed",
        debugObjectName: this.name_,
        object: this.scope_,
        type: "update",
        oldValue: n,
        newValue: o
      })), a
    }, e.computeValue_ = function (n) {
      this.isComputing_ = !0;
      var i = qr(!1), o;
      if (n) o = Xc(this, this.derivation, this.scope_); else if (A.disableErrorBoundaries === !0) o = this.derivation.call(this.scope_); else try {
        o = this.derivation.call(this.scope_)
      } catch (a) {
        o = new ri(a)
      }
      return Wr(i), this.isComputing_ = !1, o
    }, e.suspend_ = function () {
      this.keepAlive_ || (Jo(this), this.value_ = void 0, process.env.NODE_ENV !== "production" && this.isTracing_ !== xe.NONE && console.log("[mobx.trace] Computed value '" + this.name_ + "' was suspended and it will recompute on the next access."))
    }, e.observe_ = function (n, i) {
      var o = this, a = !0, s = void 0;
      return ta(function () {
        var u = o.get();
        if (!a || i) {
          var f = rr();
          n({observableKind: "computed", debugObjectName: o.name_, type: Me, object: o, newValue: u, oldValue: s}), ht(f)
        }
        a = !1, s = u
      })
    }, e.warnAboutUntrackedRead_ = function () {
      process.env.NODE_ENV !== "production" && (this.isTracing_ !== xe.NONE && console.log("[mobx.trace] Computed value '" + this.name_ + "' is being read outside a reactive context. Doing a full recompute."), (typeof this.requiresReaction_ == "boolean" ? this.requiresReaction_ : A.computedRequiresReaction) && console.warn("[mobx] Computed value '" + this.name_ + "' is being read outside a reactive context. Doing a full recompute."))
    }, e.toString = function () {
      return this.name_ + "[" + this.derivation.toString() + "]"
    }, e.valueOf = function () {
      return Nc(this.get())
    }, e[zc] = function () {
      return this.valueOf()
    }, t
  }(), $t = ct("ComputedValue", er), U;
  (function (t) {
    t[t.NOT_TRACKING_ = -1] = "NOT_TRACKING_", t[t.UP_TO_DATE_ = 0] = "UP_TO_DATE_", t[t.POSSIBLY_STALE_ = 1] = "POSSIBLY_STALE_", t[t.STALE_ = 2] = "STALE_"
  })(U || (U = {}));
  var xe;
  (function (t) {
    t[t.NONE = 0] = "NONE", t[t.LOG = 1] = "LOG", t[t.BREAK = 2] = "BREAK"
  })(xe || (xe = {}));
  var ri = function (e) {
    this.cause = void 0, this.cause = e
  };

  function ni(t) {
    return t instanceof ri
  }

  function Xo(t) {
    switch (t.dependenciesState_) {
      case U.UP_TO_DATE_:
        return !1;
      case U.NOT_TRACKING_:
      case U.STALE_:
        return !0;
      case U.POSSIBLY_STALE_: {
        for (var e = ii(!0), r = rr(), n = t.observing_, i = n.length, o = 0; o < i; o++) {
          var a = n[o];
          if ($t(a)) {
            if (A.disableErrorBoundaries) a.get(); else try {
              a.get()
            } catch {
              return ht(r), nr(e), !0
            }
            if (t.dependenciesState_ === U.STALE_) return ht(r), nr(e), !0
          }
        }
        return Jc(t), ht(r), nr(e), !1
      }
    }
  }

  function D_() {
    return A.trackingDerivation !== null
  }

  function tr(t) {
    if (process.env.NODE_ENV !== "production") {
      var e = t.observers_.size > 0;
      !A.allowStateChanges && (e || A.enforceActions === "always") && console.warn("[MobX] " + (A.enforceActions ? "Since strict-mode is enabled, changing (observed) observable values without using an action is not allowed. Tried to modify: " : "Side effects like changing state are not allowed at this point. Are you trying to modify state from, for example, a computed value or the render function of a React component? You can wrap side effects in 'runInAction' (or decorate functions with 'action') if needed. Tried to modify: ") + t.name_)
    }
  }

  function P_(t) {
    process.env.NODE_ENV !== "production" && !A.allowStateReads && A.observableRequiresReaction && console.warn("[mobx] Observable '" + t.name_ + "' being read outside a reactive context.")
  }

  function Xc(t, e, r) {
    var n = ii(!0);
    Jc(t), t.newObserving_ = new Array(t.observing_.length + 100), t.unboundDepsCount_ = 0, t.runId_ = ++A.runId;
    var i = A.trackingDerivation;
    A.trackingDerivation = t, A.inBatch++;
    var o;
    if (A.disableErrorBoundaries === !0) o = e.call(r); else try {
      o = e.call(r)
    } catch (a) {
      o = new ri(a)
    }
    return A.inBatch--, A.trackingDerivation = i, R_(t), $_(t), nr(n), o
  }

  function $_(t) {
    process.env.NODE_ENV !== "production" && t.observing_.length === 0 && (typeof t.requiresObservable_ == "boolean" ? t.requiresObservable_ : A.reactionRequiresObservable) && console.warn("[mobx] Derivation '" + t.name_ + "' is created/updated without reading any observable value.")
  }

  function R_(t) {
    for (var e = t.observing_, r = t.observing_ = t.newObserving_, n = U.UP_TO_DATE_, i = 0, o = t.unboundDepsCount_, a = 0; a < o; a++) {
      var s = r[a];
      s.diffValue_ === 0 && (s.diffValue_ = 1, i !== a && (r[i] = s), i++), s.dependenciesState_ > n && (n = s.dependenciesState_)
    }
    for (r.length = i, t.newObserving_ = null, o = e.length; o--;) {
      var u = e[o];
      u.diffValue_ === 0 && Zc(u, t), u.diffValue_ = 0
    }
    for (; i--;) {
      var f = r[i];
      f.diffValue_ === 1 && (f.diffValue_ = 0, L_(f, t))
    }
    n !== U.UP_TO_DATE_ && (t.dependenciesState_ = n, t.onBecomeStale_())
  }

  function Jo(t) {
    var e = t.observing_;
    t.observing_ = [];
    for (var r = e.length; r--;) Zc(e[r], t);
    t.dependenciesState_ = U.NOT_TRACKING_
  }

  function Yo(t) {
    var e = rr();
    try {
      return t()
    } finally {
      ht(e)
    }
  }

  function rr() {
    var t = A.trackingDerivation;
    return A.trackingDerivation = null, t
  }

  function ht(t) {
    A.trackingDerivation = t
  }

  function ii(t) {
    var e = A.allowStateReads;
    return A.allowStateReads = t, e
  }

  function nr(t) {
    A.allowStateReads = t
  }

  function Jc(t) {
    if (t.dependenciesState_ !== U.UP_TO_DATE_) {
      t.dependenciesState_ = U.UP_TO_DATE_;
      for (var e = t.observing_, r = e.length; r--;) e[r].lowestObserverState_ = U.UP_TO_DATE_
    }
  }

  var j_ = ["mobxGuid", "spyListeners", "enforceActions", "computedRequiresReaction", "reactionRequiresObservable", "observableRequiresReaction", "allowStateReads", "disableErrorBoundaries", "runId", "UNCHANGED", "useProxies"],
    Gr = function () {
      this.version = 6, this.UNCHANGED = {}, this.trackingDerivation = null, this.trackingContext = null, this.runId = 0, this.mobxGuid = 0, this.inBatch = 0, this.pendingUnobservations = [], this.pendingReactions = [], this.isRunningReactions = !1, this.allowStateChanges = !1, this.allowStateReads = !0, this.enforceActions = !0, this.spyListeners = [], this.globalReactionErrorHandlers = [], this.computedRequiresReaction = !1, this.reactionRequiresObservable = !1, this.observableRequiresReaction = !1, this.disableErrorBoundaries = !1, this.suppressReactionErrors = !1, this.useProxies = !0, this.verifyProxies = !1, this.safeDescriptors = !0, this.stateVersion = Number.MIN_SAFE_INTEGER
    }, oi = !0, Yc = !1, A = function () {
      var t = Fo();
      return t.__mobxInstanceCount > 0 && !t.__mobxGlobals && (oi = !1), t.__mobxGlobals && t.__mobxGlobals.version !== new Gr().version && (oi = !1), oi ? t.__mobxGlobals ? (t.__mobxInstanceCount += 1, t.__mobxGlobals.UNCHANGED || (t.__mobxGlobals.UNCHANGED = {}), t.__mobxGlobals) : (t.__mobxInstanceCount = 1, t.__mobxGlobals = new Gr) : (setTimeout(function () {
        Yc || I(35)
      }, 1), new Gr)
    }();

  function V_() {
    if ((A.pendingReactions.length || A.inBatch || A.isRunningReactions) && I(36), Yc = !0, oi) {
      var t = Fo();
      --t.__mobxInstanceCount === 0 && (t.__mobxGlobals = void 0), A = new Gr
    }
  }

  function C_() {
    return A
  }

  function B_() {
    var t = new Gr;
    for (var e in t) j_.indexOf(e) === -1 && (A[e] = t[e]);
    A.allowStateChanges = !A.enforceActions
  }

  function M_(t) {
    return t.observers_ && t.observers_.size > 0
  }

  function F_(t) {
    return t.observers_
  }

  function L_(t, e) {
    t.observers_.add(e), t.lowestObserverState_ > e.dependenciesState_ && (t.lowestObserverState_ = e.dependenciesState_)
  }

  function Zc(t, e) {
    t.observers_.delete(e), t.observers_.size === 0 && Qc(t)
  }

  function Qc(t) {
    t.isPendingUnobservation_ === !1 && (t.isPendingUnobservation_ = !0, A.pendingUnobservations.push(t))
  }

  function le() {
    A.inBatch++
  }

  function he() {
    if (--A.inBatch === 0) {
      ol();
      for (var t = A.pendingUnobservations, e = 0; e < t.length; e++) {
        var r = t[e];
        r.isPendingUnobservation_ = !1, r.observers_.size === 0 && (r.isBeingObserved_ && (r.isBeingObserved_ = !1, r.onBUO()), r instanceof er && r.suspend_())
      }
      A.pendingUnobservations = []
    }
  }

  function el(t) {
    P_(t);
    var e = A.trackingDerivation;
    return e !== null ? (e.runId_ !== t.lastAccessedBy_ && (t.lastAccessedBy_ = e.runId_, e.newObserving_[e.unboundDepsCount_++] = t, !t.isBeingObserved_ && A.trackingContext && (t.isBeingObserved_ = !0, t.onBO())), t.isBeingObserved_) : (t.observers_.size === 0 && A.inBatch > 0 && Qc(t), !1)
  }

  function tl(t) {
    t.lowestObserverState_ !== U.STALE_ && (t.lowestObserverState_ = U.STALE_, t.observers_.forEach(function (e) {
      e.dependenciesState_ === U.UP_TO_DATE_ && (process.env.NODE_ENV !== "production" && e.isTracing_ !== xe.NONE && rl(e, t), e.onBecomeStale_()), e.dependenciesState_ = U.STALE_
    }))
  }

  function k_(t) {
    t.lowestObserverState_ !== U.STALE_ && (t.lowestObserverState_ = U.STALE_, t.observers_.forEach(function (e) {
      e.dependenciesState_ === U.POSSIBLY_STALE_ ? (e.dependenciesState_ = U.STALE_, process.env.NODE_ENV !== "production" && e.isTracing_ !== xe.NONE && rl(e, t)) : e.dependenciesState_ === U.UP_TO_DATE_ && (t.lowestObserverState_ = U.UP_TO_DATE_)
    }))
  }

  function U_(t) {
    t.lowestObserverState_ === U.UP_TO_DATE_ && (t.lowestObserverState_ = U.POSSIBLY_STALE_, t.observers_.forEach(function (e) {
      e.dependenciesState_ === U.UP_TO_DATE_ && (e.dependenciesState_ = U.POSSIBLY_STALE_, e.onBecomeStale_())
    }))
  }

  function rl(t, e) {
    if (console.log("[mobx.trace] '" + t.name_ + "' is invalidated due to a change in: '" + e.name_ + "'"), t.isTracing_ === xe.BREAK) {
      var r = [];
      nl(yl(t), r, 1), new Function(`debugger;
/*
Tracing '` + t.name_ + `'

You are entering this break point because derivation '` + t.name_ + "' is being traced and '" + e.name_ + `' is now forcing it to update.
Just follow the stacktrace you should now see in the devtools to see precisely what piece of your code is causing this update
The stackframe you are looking for is at least ~6-8 stack-frames up.

` + (t instanceof er ? t.derivation.toString().replace(/[*]\//g, "/") : "") + `

The dependencies for this derivation are:

` + r.join(`
`) + `
*/
    `)()
    }
  }

  function nl(t, e, r) {
    if (e.length >= 1e3) {
      e.push("(and many more)");
      return
    }
    e.push("" + "	".repeat(r - 1) + t.name), t.dependencies && t.dependencies.forEach(function (n) {
      return nl(n, e, r + 1)
    })
  }

  var Kr = function () {
    function t(r, n, i, o) {
      r === void 0 && (r = process.env.NODE_ENV !== "production" ? "Reaction@" + Oe() : "Reaction"), this.name_ = void 0, this.onInvalidate_ = void 0, this.errorHandler_ = void 0, this.requiresObservable_ = void 0, this.observing_ = [], this.newObserving_ = [], this.dependenciesState_ = U.NOT_TRACKING_, this.diffValue_ = 0, this.runId_ = 0, this.unboundDepsCount_ = 0, this.isDisposed_ = !1, this.isScheduled_ = !1, this.isTrackPending_ = !1, this.isRunning_ = !1, this.isTracing_ = xe.NONE, this.name_ = r, this.onInvalidate_ = n, this.errorHandler_ = i, this.requiresObservable_ = o
    }

    var e = t.prototype;
    return e.onBecomeStale_ = function () {
      this.schedule_()
    }, e.schedule_ = function () {
      this.isScheduled_ || (this.isScheduled_ = !0, A.pendingReactions.push(this), ol())
    }, e.isScheduled = function () {
      return this.isScheduled_
    }, e.runReaction_ = function () {
      if (!this.isDisposed_) {
        le(), this.isScheduled_ = !1;
        var n = A.trackingContext;
        if (A.trackingContext = this, Xo(this)) {
          this.isTrackPending_ = !0;
          try {
            this.onInvalidate_(), process.env.NODE_ENV !== "production" && this.isTrackPending_ && fe() && Rt({
              name: this.name_,
              type: "scheduled-reaction"
            })
          } catch (i) {
            this.reportExceptionInDerivation_(i)
          }
        }
        A.trackingContext = n, he()
      }
    }, e.track = function (n) {
      if (!this.isDisposed_) {
        le();
        var i = fe(), o;
        process.env.NODE_ENV !== "production" && i && (o = Date.now(), Se({name: this.name_, type: "reaction"})), this.isRunning_ = !0;
        var a = A.trackingContext;
        A.trackingContext = this;
        var s = Xc(this, n, void 0);
        A.trackingContext = a, this.isRunning_ = !1, this.isTrackPending_ = !1, this.isDisposed_ && Jo(this), ni(s) && this.reportExceptionInDerivation_(s.cause), process.env.NODE_ENV !== "production" && i && Ae({time: Date.now() - o}), he()
      }
    }, e.reportExceptionInDerivation_ = function (n) {
      var i = this;
      if (this.errorHandler_) {
        this.errorHandler_(n, this);
        return
      }
      if (A.disableErrorBoundaries) throw n;
      var o = process.env.NODE_ENV !== "production" ? "[mobx] Encountered an uncaught exception that was thrown by a reaction or observer component, in: '" + this + "'" : "[mobx] uncaught error in '" + this + "'";
      A.suppressReactionErrors ? process.env.NODE_ENV !== "production" && console.warn("[mobx] (error in reaction '" + this.name_ + "' suppressed, fix error of causing action below)") : console.error(o, n), process.env.NODE_ENV !== "production" && fe() && Rt({
        type: "error",
        name: this.name_,
        message: o,
        error: "" + n
      }), A.globalReactionErrorHandlers.forEach(function (a) {
        return a(n, i)
      })
    }, e.dispose = function () {
      this.isDisposed_ || (this.isDisposed_ = !0, this.isRunning_ || (le(), Jo(this), he()))
    }, e.getDisposer_ = function () {
      var n = this.dispose.bind(this);
      return n[$] = this, n
    }, e.toString = function () {
      return "Reaction[" + this.name_ + "]"
    }, e.trace = function (n) {
      n === void 0 && (n = !1), Nl(this, n)
    }, t
  }();

  function q_(t) {
    return A.globalReactionErrorHandlers.push(t), function () {
      var e = A.globalReactionErrorHandlers.indexOf(t);
      e >= 0 && A.globalReactionErrorHandlers.splice(e, 1)
    }
  }

  var il = 100, Zo = function (e) {
    return e()
  };

  function ol() {
    A.inBatch > 0 || A.isRunningReactions || Zo(W_)
  }

  function W_() {
    A.isRunningReactions = !0;
    for (var t = A.pendingReactions, e = 0; t.length > 0;) {
      ++e === il && (console.error(process.env.NODE_ENV !== "production" ? "Reaction doesn't converge to a stable state after " + il + " iterations." + (" Probably there is a cycle in the reactive function: " + t[0]) : "[mobx] cycle in reaction: " + t[0]), t.splice(0));
      for (var r = t.splice(0), n = 0, i = r.length; n < i; n++) r[n].runReaction_()
    }
    A.isRunningReactions = !1
  }

  var ai = ct("Reaction", Kr);

  function G_(t) {
    var e = Zo;
    Zo = function (n) {
      return t(function () {
        return e(n)
      })
    }
  }

  function fe() {
    return process.env.NODE_ENV !== "production" && !!A.spyListeners.length
  }

  function Rt(t) {
    if (process.env.NODE_ENV !== "production" && A.spyListeners.length) for (var e = A.spyListeners, r = 0, n = e.length; r < n; r++) e[r](t)
  }

  function Se(t) {
    if (process.env.NODE_ENV !== "production") {
      var e = rt({}, t, {spyReportStart: !0});
      Rt(e)
    }
  }

  var K_ = {type: "report-end", spyReportEnd: !0};

  function Ae(t) {
    process.env.NODE_ENV !== "production" && Rt(t ? rt({}, t, {type: "report-end", spyReportEnd: !0}) : K_)
  }

  function al(t) {
    return process.env.NODE_ENV === "production" ? (console.warn("[mobx.spy] Is a no-op in production builds"), function () {
    }) : (A.spyListeners.push(t), ko(function () {
      A.spyListeners = A.spyListeners.filter(function (e) {
        return e !== t
      })
    }))
  }

  var Qo = "action", H_ = "action.bound", sl = "autoAction", z_ = "autoAction.bound", ul = "<unnamed action>", fl = kr(Qo),
    X_ = kr(H_, {bound: !0}), cl = kr(sl, {autoAction: !0}), J_ = kr(z_, {autoAction: !0, bound: !0});

  function ll(t) {
    var e = function (n, i) {
      if (H(n)) return Dt(n.name || ul, n, t);
      if (H(i)) return Dt(n, i, t);
      if (Ge(i)) return Fr(n, i, t ? cl : fl);
      if (Ge(n)) return Ve(kr(t ? sl : Qo, {name: n, autoAction: t}));
      process.env.NODE_ENV !== "production" && I("Invalid arguments for `action`")
    };
    return e
  }

  var pt = ll(!1);
  Object.assign(pt, fl);
  var ir = ll(!0);
  Object.assign(ir, cl), pt.bound = Ve(X_), ir.bound = Ve(J_);

  function ea(t) {
    return Wc(t.name || ul, !1, t, this, void 0)
  }

  function Hr(t) {
    return H(t) && t.isMobxAction === !0
  }

  function ta(t, e) {
    var r, n;
    e === void 0 && (e = Lo), process.env.NODE_ENV !== "production" && (H(t) || I("Autorun expects a function as first argument"), Hr(t) && I("Autorun does not accept actions since actions are untrackable"));
    var i = (r = (n = e) == null ? void 0 : n.name) != null ? r : process.env.NODE_ENV !== "production" ? t.name || "Autorun@" + Oe() : "Autorun",
      o = !e.scheduler && !e.delay, a;
    if (o) a = new Kr(i, function () {
      this.track(f)
    }, e.onError, e.requiresObservable); else {
      var s = hl(e), u = !1;
      a = new Kr(i, function () {
        u || (u = !0, s(function () {
          u = !1, a.isDisposed_ || a.track(f)
        }))
      }, e.onError, e.requiresObservable)
    }

    function f() {
      t(a)
    }

    return a.schedule_(), a.getDisposer_()
  }

  var Y_ = function (e) {
    return e()
  };

  function hl(t) {
    return t.scheduler ? t.scheduler : t.delay ? function (e) {
      return setTimeout(e, t.delay)
    } : Y_
  }

  function pl(t, e, r) {
    var n;
    r === void 0 && (r = Lo), process.env.NODE_ENV !== "production" && ((!H(t) || !H(e)) && I("First and second argument to reaction should be functions"), _e(r) || I("Third argument of reactions should be an object"));
    var i = (n = r.name) != null ? n : process.env.NODE_ENV !== "production" ? "Reaction@" + Oe() : "Reaction",
      o = pt(i, r.onError ? Z_(r.onError, e) : e), a = !r.scheduler && !r.delay, s = hl(r), u = !0, f = !1, c, l,
      h = r.compareStructural ? lt.structural : r.equals || lt.default, v = new Kr(i, function () {
        u || a ? y() : f || (f = !0, s(y))
      }, r.onError, r.requiresObservable);

    function y() {
      if (f = !1, !v.isDisposed_) {
        var b = !1;
        v.track(function () {
          var d = ti(!1, function () {
            return t(v)
          });
          b = u || !h(c, d), l = c, c = d
        }), (u && r.fireImmediately || !u && b) && o(c, l, v), u = !1
      }
    }

    return v.schedule_(), v.getDisposer_()
  }

  function Z_(t, e) {
    return function () {
      try {
        return e.apply(this, arguments)
      } catch (r) {
        t.call(this, r)
      }
    }
  }

  var Q_ = "onBO", e0 = "onBUO";

  function vl(t, e, r) {
    return dl(Q_, t, e, r)
  }

  function ra(t, e, r) {
    return dl(e0, t, e, r)
  }

  function dl(t, e, r, n) {
    var i = typeof n == "function" ? Fe(e, r) : Fe(e), o = H(n) ? n : r, a = t + "L";
    return i[a] ? i[a].add(o) : i[a] = new Set([o]), function () {
      var s = i[a];
      s && (s.delete(o), s.size === 0 && delete i[a])
    }
  }

  var t0 = "never", si = "always", r0 = "observed";

  function n0(t) {
    t.isolateGlobalState === !0 && V_();
    var e = t.useProxies, r = t.enforceActions;
    if (e !== void 0 && (A.useProxies = e === si ? !0 : e === t0 ? !1 : typeof Proxy < "u"), e === "ifavailable" && (A.verifyProxies = !0), r !== void 0) {
      var n = r === si ? si : r === r0;
      A.enforceActions = n, A.allowStateChanges = !(n === !0 || n === si)
    }
    ["computedRequiresReaction", "reactionRequiresObservable", "observableRequiresReaction", "disableErrorBoundaries", "safeDescriptors"].forEach(function (i) {
      i in t && (A[i] = !!t[i])
    }), A.allowStateReads = !A.observableRequiresReaction, process.env.NODE_ENV !== "production" && A.disableErrorBoundaries === !0 && console.warn("WARNING: Debug feature only. MobX will NOT recover from errors when `disableErrorBoundaries` is enabled."), t.reactionScheduler && G_(t.reactionScheduler)
  }

  function na(t, e, r, n) {
    process.env.NODE_ENV !== "production" && (arguments.length > 4 && I("'extendObservable' expected 2-4 arguments"), typeof t != "object" && I("'extendObservable' expects an object as first argument"), re(t) && I("'extendObservable' should not be used on maps, use map.merge instead"), _e(e) || I("'extendObservable' only accepts plain objects as second argument"), (jt(e) || jt(r)) && I("Extending an object with another observable (object) is not supported"));
    var i = Mg(e), o = Zr(t, n)[$];
    le();
    try {
      Yt(i).forEach(function (a) {
        o.extend_(a, i[a], r && a in r ? r[a] : !0)
      })
    } finally {
      he()
    }
    return t
  }

  function yl(t, e) {
    return ml(Fe(t, e))
  }

  function ml(t) {
    var e = {name: t.name_};
    return t.observing_ && t.observing_.length > 0 && (e.dependencies = o0(t.observing_).map(ml)), e
  }

  function i0(t, e) {
    return bl(Fe(t, e))
  }

  function bl(t) {
    var e = {name: t.name_};
    return M_(t) && (e.observers = Array.from(F_(t)).map(bl)), e
  }

  function o0(t) {
    return Array.from(new Set(t))
  }

  var a0 = 0;

  function ui() {
    this.message = "FLOW_CANCELLED"
  }

  ui.prototype = Object.create(Error.prototype);

  function s0(t) {
    return t instanceof ui
  }

  var gl = $c("flow"), u0 = $c("flow.bound", {bound: !0}), or = Object.assign(function (e, r) {
    if (Ge(r)) return Fr(e, r, gl);
    process.env.NODE_ENV !== "production" && arguments.length !== 1 && I("Flow expects single argument with generator function");
    var n = e, i = n.name || "<unnamed flow>", o = function () {
      var s = this, u = arguments, f = ++a0, c = pt(i + " - runid: " + f + " - init", n).apply(s, u), l, h = void 0,
        v = new Promise(function (y, b) {
          var d = 0;
          l = b;

          function m(g) {
            h = void 0;
            var E;
            try {
              E = pt(i + " - runid: " + f + " - yield " + d++, c.next).call(c, g)
            } catch (N) {
              return b(N)
            }
            _(E)
          }

          function w(g) {
            h = void 0;
            var E;
            try {
              E = pt(i + " - runid: " + f + " - yield " + d++, c.throw).call(c, g)
            } catch (N) {
              return b(N)
            }
            _(E)
          }

          function _(g) {
            if (H(g?.then)) {
              g.then(_, b);
              return
            }
            return g.done ? y(g.value) : (h = Promise.resolve(g.value), h.then(m, w))
          }

          m(void 0)
        });
      return v.cancel = pt(i + " - runid: " + f + " - cancel", function () {
        try {
          h && _l(h);
          var y = c.return(void 0), b = Promise.resolve(y.value);
          b.then(Xt, Xt), _l(b), l(new ui)
        } catch (d) {
          l(d)
        }
      }), v
    };
    return o.isMobXFlow = !0, o
  }, gl);
  or.bound = Ve(u0);

  function _l(t) {
    H(t.cancel) && t.cancel()
  }

  function f0(t) {
    return t
  }

  function zr(t) {
    return t?.isMobXFlow === !0
  }

  function c0(t, e, r) {
    var n;
    if (re(t) || ye(t) || zo(t)) n = He(t); else if (ne(t)) {
      if (process.env.NODE_ENV !== "production" && !Ge(e)) return I("InterceptReads can only be used with a specific property, not with an object in general");
      n = He(t, e)
    } else if (process.env.NODE_ENV !== "production") return I("Expected observable map, object or array as first array");
    return process.env.NODE_ENV !== "production" && n.dehancer !== void 0 ? I("An intercept reader was already established") : (n.dehancer = typeof e == "function" ? e : r, function () {
      n.dehancer = void 0
    })
  }

  function l0(t, e, r) {
    return H(r) ? p0(t, e, r) : h0(t, e)
  }

  function h0(t, e) {
    return He(t).intercept_(e)
  }

  function p0(t, e, r) {
    return He(t, e).intercept_(r)
  }

  function wl(t, e) {
    if (e === void 0) return $t(t);
    if (ne(t) === !1 || !t[$].values_.has(e)) return !1;
    var r = Fe(t, e);
    return $t(r)
  }

  function v0(t) {
    return process.env.NODE_ENV !== "production" && arguments.length > 1 ? I("isComputed expects only 1 argument. Use isComputedProp to inspect the observability of a property") : wl(t)
  }

  function d0(t, e) {
    return process.env.NODE_ENV !== "production" && !Ge(e) ? I("isComputed expected a property name as second argument") : wl(t, e)
  }

  function Ol(t, e) {
    return t ? e !== void 0 ? process.env.NODE_ENV !== "production" && (re(t) || ye(t)) ? I("isObservable(object, propertyName) is not supported for arrays and maps. Use map.has or array.length instead.") : ne(t) ? t[$].values_.has(e) : !1 : ne(t) || !!t[$] || Go(t) || ai(t) || $t(t) : !1
  }

  function jt(t) {
    return process.env.NODE_ENV !== "production" && arguments.length !== 1 && I("isObservable expects only 1 argument. Use isObservableProp to inspect the observability of a property"), Ol(t)
  }

  function y0(t, e) {
    return process.env.NODE_ENV !== "production" && !Ge(e) ? I("expected a property name as second argument") : Ol(t, e)
  }

  function Xr(t) {
    if (ne(t)) return t[$].keys_();
    if (re(t) || me(t)) return Array.from(t.keys());
    if (ye(t)) return t.map(function (e, r) {
      return r
    });
    I(5)
  }

  function m0(t) {
    if (ne(t)) return Xr(t).map(function (e) {
      return t[e]
    });
    if (re(t)) return Xr(t).map(function (e) {
      return t.get(e)
    });
    if (me(t)) return Array.from(t.values());
    if (ye(t)) return t.slice();
    I(6)
  }

  function b0(t) {
    if (ne(t)) return Xr(t).map(function (e) {
      return [e, t[e]]
    });
    if (re(t)) return Xr(t).map(function (e) {
      return [e, t.get(e)]
    });
    if (me(t)) return Array.from(t.entries());
    if (ye(t)) return t.map(function (e, r) {
      return [r, e]
    });
    I(7)
  }

  function El(t, e, r) {
    if (arguments.length === 2 && !me(t)) {
      le();
      var n = e;
      try {
        for (var i in n) El(t, i, n[i])
      } finally {
        he()
      }
      return
    }
    ne(t) ? t[$].set_(e, r) : re(t) ? t.set(e, r) : me(t) ? t.add(e) : ye(t) ? (typeof e != "number" && (e = parseInt(e, 10)), e < 0 && I("Invalid index: '" + e + "'"), le(), e >= t.length && (t.length = e + 1), t[e] = r, he()) : I(8)
  }

  function g0(t, e) {
    ne(t) ? t[$].delete_(e) : re(t) || me(t) ? t.delete(e) : ye(t) ? (typeof e != "number" && (e = parseInt(e, 10)), t.splice(e, 1)) : I(9)
  }

  function Sl(t, e) {
    if (ne(t)) return t[$].has_(e);
    if (re(t)) return t.has(e);
    if (me(t)) return t.has(e);
    if (ye(t)) return e >= 0 && e < t.length;
    I(10)
  }

  function _0(t, e) {
    if (Sl(t, e)) {
      if (ne(t)) return t[$].get_(e);
      if (re(t)) return t.get(e);
      if (ye(t)) return t[e];
      I(11)
    }
  }

  function w0(t, e, r) {
    if (ne(t)) return t[$].defineProperty_(e, r);
    I(39)
  }

  function Al(t) {
    if (ne(t)) return t[$].ownKeys_();
    I(38)
  }

  function O0(t, e, r, n) {
    return H(r) ? S0(t, e, r, n) : E0(t, e, r)
  }

  function E0(t, e, r) {
    return He(t).observe_(e, r)
  }

  function S0(t, e, r, n) {
    return He(t, e).observe_(r, n)
  }

  function fi(t, e, r) {
    return t.set(e, r), r
  }

  function ar(t, e) {
    if (t == null || typeof t != "object" || t instanceof Date || !jt(t)) return t;
    if (zo(t) || $t(t)) return ar(t.get(), e);
    if (e.has(t)) return e.get(t);
    if (ye(t)) {
      var r = fi(e, t, new Array(t.length));
      return t.forEach(function (a, s) {
        r[s] = ar(a, e)
      }), r
    }
    if (me(t)) {
      var n = fi(e, t, new Set);
      return t.forEach(function (a) {
        n.add(ar(a, e))
      }), n
    }
    if (re(t)) {
      var i = fi(e, t, new Map);
      return t.forEach(function (a, s) {
        i.set(s, ar(a, e))
      }), i
    } else {
      var o = fi(e, t, {});
      return Al(t).forEach(function (a) {
        Vr.propertyIsEnumerable.call(t, a) && (o[a] = ar(t[a], e))
      }), o
    }
  }

  function ia(t, e) {
    return process.env.NODE_ENV !== "production" && e && I("toJS no longer supports options"), ar(t, new Map)
  }

  function Nl() {
    process.env.NODE_ENV === "production" && I("trace() is not available in production builds");
    for (var t = !1, e = arguments.length, r = new Array(e), n = 0; n < e; n++) r[n] = arguments[n];
    typeof r[r.length - 1] == "boolean" && (t = r.pop());
    var i = A0(r);
    if (!i) return I("'trace(break?)' can only be used inside a tracked computed value or a Reaction. Consider passing in the computed value or reaction explicitly");
    i.isTracing_ === xe.NONE && console.log("[mobx.trace] '" + i.name_ + "' tracing enabled"), i.isTracing_ = t ? xe.BREAK : xe.LOG
  }

  function A0(t) {
    switch (t.length) {
      case 0:
        return A.trackingDerivation;
      case 1:
        return Fe(t[0]);
      case 2:
        return Fe(t[0], t[1])
    }
  }

  function Ke(t, e) {
    e === void 0 && (e = void 0), le();
    try {
      return t.apply(e)
    } finally {
      he()
    }
  }

  function N0(t, e, r) {
    return arguments.length === 1 || e && typeof e == "object" ? I0(t, e) : Il(t, e, r || {})
  }

  function Il(t, e, r) {
    var n;
    if (typeof r.timeout == "number") {
      var i = new Error("WHEN_TIMEOUT");
      n = setTimeout(function () {
        if (!a[$].isDisposed_) if (a(), r.onError) r.onError(i); else throw i
      }, r.timeout)
    }
    r.name = process.env.NODE_ENV !== "production" ? r.name || "When@" + Oe() : "When";
    var o = Dt(process.env.NODE_ENV !== "production" ? r.name + "-effect" : "When-effect", e), a = ta(function (s) {
      var u = ti(!1, t);
      u && (s.dispose(), n && clearTimeout(n), o())
    }, r);
    return a
  }

  function I0(t, e) {
    var r;
    if (process.env.NODE_ENV !== "production" && e && e.onError) return I("the options 'onError' and 'promise' cannot be combined");
    if (e != null && (r = e.signal) != null && r.aborted) return Object.assign(Promise.reject(new Error("WHEN_ABORTED")), {
      cancel: function () {
        return null
      }
    });
    var n, i, o = new Promise(function (a, s) {
      var u, f = Il(t, a, rt({}, e, {onError: s}));
      n = function () {
        f(), s(new Error("WHEN_CANCELLED"))
      }, i = function () {
        f(), s(new Error("WHEN_ABORTED"))
      }, e == null || (u = e.signal) == null || u.addEventListener == null || u.addEventListener("abort", i)
    }).finally(function () {
      var a;
      return e == null || (a = e.signal) == null || a.removeEventListener == null ? void 0 : a.removeEventListener("abort", i)
    });
    return o.cancel = n, o
  }

  function Vt(t) {
    return t[$]
  }

  var T0 = {
    has: function (e, r) {
      return process.env.NODE_ENV !== "production" && A.trackingDerivation && Cr("detect new properties using the 'in' operator. Use 'has' from 'mobx' instead."), Vt(e).has_(r)
    }, get: function (e, r) {
      return Vt(e).get_(r)
    }, set: function (e, r, n) {
      var i;
      return Ge(r) ? (process.env.NODE_ENV !== "production" && !Vt(e).values_.has(r) && Cr("add a new observable property through direct assignment. Use 'set' from 'mobx' instead."), (i = Vt(e).set_(r, n, !0)) != null ? i : !0) : !1
    }, deleteProperty: function (e, r) {
      var n;
      return process.env.NODE_ENV !== "production" && Cr("delete properties from an observable object. Use 'remove' from 'mobx' instead."), Ge(r) ? (n = Vt(e).delete_(r, !0)) != null ? n : !0 : !1
    }, defineProperty: function (e, r, n) {
      var i;
      return process.env.NODE_ENV !== "production" && Cr("define property on an observable object. Use 'defineProperty' from 'mobx' instead."), (i = Vt(e).defineProperty_(r, n)) != null ? i : !0
    }, ownKeys: function (e) {
      return process.env.NODE_ENV !== "production" && A.trackingDerivation && Cr("iterate keys to detect added / removed properties. Use 'keys' from 'mobx' instead."), Vt(e).ownKeys_()
    }, preventExtensions: function (e) {
      I(13)
    }
  };

  function x0(t, e) {
    var r, n;
    return Oc(), t = Zr(t, e), (n = (r = t[$]).proxy_) != null ? n : r.proxy_ = new Proxy(t, T0)
  }

  function De(t) {
    return t.interceptors_ !== void 0 && t.interceptors_.length > 0
  }

  function Jr(t, e) {
    var r = t.interceptors_ || (t.interceptors_ = []);
    return r.push(e), ko(function () {
      var n = r.indexOf(e);
      n !== -1 && r.splice(n, 1)
    })
  }

  function Pe(t, e) {
    var r = rr();
    try {
      for (var n = [].concat(t.interceptors_ || []), i = 0, o = n.length; i < o && (e = n[i](e), e && !e.type && I(14), !!e); i++) ;
      return e
    } finally {
      ht(r)
    }
  }

  function Ce(t) {
    return t.changeListeners_ !== void 0 && t.changeListeners_.length > 0
  }

  function Yr(t, e) {
    var r = t.changeListeners_ || (t.changeListeners_ = []);
    return r.push(e), ko(function () {
      var n = r.indexOf(e);
      n !== -1 && r.splice(n, 1)
    })
  }

  function Be(t, e) {
    var r = rr(), n = t.changeListeners_;
    if (n) {
      n = n.slice();
      for (var i = 0, o = n.length; i < o; i++) n[i](e);
      ht(r)
    }
  }

  function D0(t, e, r) {
    var n = Zr(t, r)[$];
    le();
    try {
      var i;
      process.env.NODE_ENV !== "production" && e && t[de] && I("makeObservable second arg must be nullish when using decorators. Mixing @decorator syntax with annotations is not supported."), (i = e) != null || (e = qg(t)), Yt(e).forEach(function (o) {
        return n.make_(o, e[o])
      })
    } finally {
      he()
    }
    return t
  }

  var oa = Symbol("mobx-keys");

  function P0(t, e, r) {
    if (process.env.NODE_ENV !== "production" && (!_e(t) && !_e(Object.getPrototypeOf(t)) && I("'makeAutoObservable' can only be used for classes that don't have a superclass"), ne(t) && I("makeAutoObservable can only be used on objects not already made observable")), _e(t)) return na(t, t, e, r);
    var n = Zr(t, r)[$];
    if (!t[oa]) {
      var i = Object.getPrototypeOf(t), o = new Set([].concat(Yt(t), Yt(i)));
      o.delete("constructor"), o.delete($), Br(i, oa, o)
    }
    le();
    try {
      t[oa].forEach(function (a) {
        return n.make_(a, e && a in e ? e[a] : !0)
      })
    } finally {
      he()
    }
    return t
  }

  var Tl = "splice", Me = "update", $0 = 1e4, R0 = {
    get: function (e, r) {
      var n = e[$];
      return r === $ ? n : r === "length" ? n.getArrayLength_() : typeof r == "string" && !isNaN(r) ? n.get_(parseInt(r)) : Ee(ci, r) ? ci[r] : e[r]
    }, set: function (e, r, n) {
      var i = e[$];
      return r === "length" && i.setArrayLength_(n), typeof r == "symbol" || isNaN(r) ? e[r] = n : i.set_(parseInt(r), n), !0
    }, preventExtensions: function () {
      I(15)
    }
  }, aa = function () {
    function t(r, n, i, o) {
      r === void 0 && (r = process.env.NODE_ENV !== "production" ? "ObservableArray@" + Oe() : "ObservableArray"), this.owned_ = void 0, this.legacyMode_ = void 0, this.atom_ = void 0, this.values_ = [], this.interceptors_ = void 0, this.changeListeners_ = void 0, this.enhancer_ = void 0, this.dehancer = void 0, this.proxy_ = void 0, this.lastKnownLength_ = 0, this.owned_ = i, this.legacyMode_ = o, this.atom_ = new Lr(r), this.enhancer_ = function (a, s) {
        return n(a, s, process.env.NODE_ENV !== "production" ? r + "[..]" : "ObservableArray[..]")
      }
    }

    var e = t.prototype;
    return e.dehanceValue_ = function (n) {
      return this.dehancer !== void 0 ? this.dehancer(n) : n
    }, e.dehanceValues_ = function (n) {
      return this.dehancer !== void 0 && n.length > 0 ? n.map(this.dehancer) : n
    }, e.intercept_ = function (n) {
      return Jr(this, n)
    }, e.observe_ = function (n, i) {
      return i === void 0 && (i = !1), i && n({
        observableKind: "array",
        object: this.proxy_,
        debugObjectName: this.atom_.name_,
        type: "splice",
        index: 0,
        added: this.values_.slice(),
        addedCount: this.values_.length,
        removed: [],
        removedCount: 0
      }), Yr(this, n)
    }, e.getArrayLength_ = function () {
      return this.atom_.reportObserved(), this.values_.length
    }, e.setArrayLength_ = function (n) {
      (typeof n != "number" || isNaN(n) || n < 0) && I("Out of range: " + n);
      var i = this.values_.length;
      if (n !== i) if (n > i) {
        for (var o = new Array(n - i), a = 0; a < n - i; a++) o[a] = void 0;
        this.spliceWithArray_(i, 0, o)
      } else this.spliceWithArray_(n, i - n)
    }, e.updateArrayLength_ = function (n, i) {
      n !== this.lastKnownLength_ && I(16), this.lastKnownLength_ += i, this.legacyMode_ && i > 0 && kl(n + i + 1)
    }, e.spliceWithArray_ = function (n, i, o) {
      var a = this;
      tr(this.atom_);
      var s = this.values_.length;
      if (n === void 0 ? n = 0 : n > s ? n = s : n < 0 && (n = Math.max(0, s + n)), arguments.length === 1 ? i = s - n : i == null ? i = 0 : i = Math.max(0, Math.min(i, s - n)), o === void 0 && (o = Kn), De(this)) {
        var u = Pe(this, {object: this.proxy_, type: Tl, index: n, removedCount: i, added: o});
        if (!u) return Kn;
        i = u.removedCount, o = u.added
      }
      if (o = o.length === 0 ? o : o.map(function (l) {
        return a.enhancer_(l, void 0)
      }), this.legacyMode_ || process.env.NODE_ENV !== "production") {
        var f = o.length - i;
        this.updateArrayLength_(s, f)
      }
      var c = this.spliceItemsIntoValues_(n, i, o);
      return (i !== 0 || o.length !== 0) && this.notifyArraySplice_(n, o, c), this.dehanceValues_(c)
    }, e.spliceItemsIntoValues_ = function (n, i, o) {
      if (o.length < $0) {
        var a;
        return (a = this.values_).splice.apply(a, [n, i].concat(o))
      } else {
        var s = this.values_.slice(n, n + i), u = this.values_.slice(n + i);
        this.values_.length += o.length - i;
        for (var f = 0; f < o.length; f++) this.values_[n + f] = o[f];
        for (var c = 0; c < u.length; c++) this.values_[n + o.length + c] = u[c];
        return s
      }
    }, e.notifyArrayChildUpdate_ = function (n, i, o) {
      var a = !this.owned_ && fe(), s = Ce(this), u = s || a ? {
        observableKind: "array",
        object: this.proxy_,
        type: Me,
        debugObjectName: this.atom_.name_,
        index: n,
        newValue: i,
        oldValue: o
      } : null;
      process.env.NODE_ENV !== "production" && a && Se(u), this.atom_.reportChanged(), s && Be(this, u), process.env.NODE_ENV !== "production" && a && Ae()
    }, e.notifyArraySplice_ = function (n, i, o) {
      var a = !this.owned_ && fe(), s = Ce(this), u = s || a ? {
        observableKind: "array",
        object: this.proxy_,
        debugObjectName: this.atom_.name_,
        type: Tl,
        index: n,
        removed: o,
        added: i,
        removedCount: o.length,
        addedCount: i.length
      } : null;
      process.env.NODE_ENV !== "production" && a && Se(u), this.atom_.reportChanged(), s && Be(this, u), process.env.NODE_ENV !== "production" && a && Ae()
    }, e.get_ = function (n) {
      if (this.legacyMode_ && n >= this.values_.length) {
        console.warn(process.env.NODE_ENV !== "production" ? "[mobx.array] Attempt to read an array index (" + n + ") that is out of bounds (" + this.values_.length + "). Please check length first. Out of bound indices will not be tracked by MobX" : "[mobx] Out of bounds read: " + n);
        return
      }
      return this.atom_.reportObserved(), this.dehanceValue_(this.values_[n])
    }, e.set_ = function (n, i) {
      var o = this.values_;
      if (this.legacyMode_ && n > o.length && I(17, n, o.length), n < o.length) {
        tr(this.atom_);
        var a = o[n];
        if (De(this)) {
          var s = Pe(this, {type: Me, object: this.proxy_, index: n, newValue: i});
          if (!s) return;
          i = s.newValue
        }
        i = this.enhancer_(i, a);
        var u = i !== a;
        u && (o[n] = i, this.notifyArrayChildUpdate_(n, i, a))
      } else {
        for (var f = new Array(n + 1 - o.length), c = 0; c < f.length - 1; c++) f[c] = void 0;
        f[f.length - 1] = i, this.spliceWithArray_(o.length, 0, f)
      }
    }, t
  }();

  function j0(t, e, r, n) {
    r === void 0 && (r = process.env.NODE_ENV !== "production" ? "ObservableArray@" + Oe() : "ObservableArray"), n === void 0 && (n = !1), Oc();
    var i = new aa(r, e, n, !1);
    Sc(i.values_, $, i);
    var o = new Proxy(i.values_, R0);
    if (i.proxy_ = o, t && t.length) {
      var a = qr(!0);
      i.spliceWithArray_(0, 0, t), Wr(a)
    }
    return o
  }

  var ci = {
    clear: function () {
      return this.splice(0)
    }, replace: function (e) {
      var r = this[$];
      return r.spliceWithArray_(0, r.values_.length, e)
    }, toJSON: function () {
      return this.slice()
    }, splice: function (e, r) {
      for (var n = arguments.length, i = new Array(n > 2 ? n - 2 : 0), o = 2; o < n; o++) i[o - 2] = arguments[o];
      var a = this[$];
      switch (arguments.length) {
        case 0:
          return [];
        case 1:
          return a.spliceWithArray_(e);
        case 2:
          return a.spliceWithArray_(e, r)
      }
      return a.spliceWithArray_(e, r, i)
    }, spliceWithArray: function (e, r, n) {
      return this[$].spliceWithArray_(e, r, n)
    }, push: function () {
      for (var e = this[$], r = arguments.length, n = new Array(r), i = 0; i < r; i++) n[i] = arguments[i];
      return e.spliceWithArray_(e.values_.length, 0, n), e.values_.length
    }, pop: function () {
      return this.splice(Math.max(this[$].values_.length - 1, 0), 1)[0]
    }, shift: function () {
      return this.splice(0, 1)[0]
    }, unshift: function () {
      for (var e = this[$], r = arguments.length, n = new Array(r), i = 0; i < r; i++) n[i] = arguments[i];
      return e.spliceWithArray_(0, 0, n), e.values_.length
    }, reverse: function () {
      return A.trackingDerivation && I(37, "reverse"), this.replace(this.slice().reverse()), this
    }, sort: function () {
      A.trackingDerivation && I(37, "sort");
      var e = this.slice();
      return e.sort.apply(e, arguments), this.replace(e), this
    }, remove: function (e) {
      var r = this[$], n = r.dehanceValues_(r.values_).indexOf(e);
      return n > -1 ? (this.splice(n, 1), !0) : !1
    }
  };
  te("concat", nt), te("flat", nt), te("includes", nt), te("indexOf", nt), te("join", nt), te("lastIndexOf", nt), te("slice", nt), te("toString", nt), te("toLocaleString", nt), te("every", vt), te("filter", vt), te("find", vt), te("findIndex", vt), te("flatMap", vt), te("forEach", vt), te("map", vt), te("some", vt), te("reduce", xl), te("reduceRight", xl);

  function te(t, e) {
    typeof Array.prototype[t] == "function" && (ci[t] = e(t))
  }

  function nt(t) {
    return function () {
      var e = this[$];
      e.atom_.reportObserved();
      var r = e.dehanceValues_(e.values_);
      return r[t].apply(r, arguments)
    }
  }

  function vt(t) {
    return function (e, r) {
      var n = this, i = this[$];
      i.atom_.reportObserved();
      var o = i.dehanceValues_(i.values_);
      return o[t](function (a, s) {
        return e.call(r, a, s, n)
      })
    }
  }

  function xl(t) {
    return function () {
      var e = this, r = this[$];
      r.atom_.reportObserved();
      var n = r.dehanceValues_(r.values_), i = arguments[0];
      return arguments[0] = function (o, a, s) {
        return i(o, a, s, e)
      }, n[t].apply(n, arguments)
    }
  }

  var V0 = ct("ObservableArrayAdministration", aa);

  function ye(t) {
    return Hn(t) && V0(t[$])
  }

  var Dl, Pl, C0 = {}, dt = "add", li = "delete";
  Dl = Symbol.iterator, Pl = Symbol.toStringTag;
  var sa = function () {
    function t(r, n, i) {
      var o = this;
      n === void 0 && (n = Qt), i === void 0 && (i = process.env.NODE_ENV !== "production" ? "ObservableMap@" + Oe() : "ObservableMap"), this.enhancer_ = void 0, this.name_ = void 0, this[$] = C0, this.data_ = void 0, this.hasMap_ = void 0, this.keysAtom_ = void 0, this.interceptors_ = void 0, this.changeListeners_ = void 0, this.dehancer = void 0, this.enhancer_ = n, this.name_ = i, H(Map) || I(18), this.keysAtom_ = Ko(process.env.NODE_ENV !== "production" ? this.name_ + ".keys()" : "ObservableMap.keys()"), this.data_ = new Map, this.hasMap_ = new Map, ti(!0, function () {
        o.merge(r)
      })
    }

    var e = t.prototype;
    return e.has_ = function (n) {
      return this.data_.has(n)
    }, e.has = function (n) {
      var i = this;
      if (!A.trackingDerivation) return this.has_(n);
      var o = this.hasMap_.get(n);
      if (!o) {
        var a = o = new Pt(this.has_(n), Xn, process.env.NODE_ENV !== "production" ? this.name_ + "." + Uo(n) + "?" : "ObservableMap.key?", !1);
        this.hasMap_.set(n, a), ra(a, function () {
          return i.hasMap_.delete(n)
        })
      }
      return o.get()
    }, e.set = function (n, i) {
      var o = this.has_(n);
      if (De(this)) {
        var a = Pe(this, {type: o ? Me : dt, object: this, newValue: i, name: n});
        if (!a) return this;
        i = a.newValue
      }
      return o ? this.updateValue_(n, i) : this.addValue_(n, i), this
    }, e.delete = function (n) {
      var i = this;
      if (tr(this.keysAtom_), De(this)) {
        var o = Pe(this, {type: li, object: this, name: n});
        if (!o) return !1
      }
      if (this.has_(n)) {
        var a = fe(), s = Ce(this), u = s || a ? {
          observableKind: "map",
          debugObjectName: this.name_,
          type: li,
          object: this,
          oldValue: this.data_.get(n).value_,
          name: n
        } : null;
        return process.env.NODE_ENV !== "production" && a && Se(u), Ke(function () {
          var f;
          i.keysAtom_.reportChanged(), (f = i.hasMap_.get(n)) == null || f.setNewValue_(!1);
          var c = i.data_.get(n);
          c.setNewValue_(void 0), i.data_.delete(n)
        }), s && Be(this, u), process.env.NODE_ENV !== "production" && a && Ae(), !0
      }
      return !1
    }, e.updateValue_ = function (n, i) {
      var o = this.data_.get(n);
      if (i = o.prepareNewValue_(i), i !== A.UNCHANGED) {
        var a = fe(), s = Ce(this), u = s || a ? {
          observableKind: "map",
          debugObjectName: this.name_,
          type: Me,
          object: this,
          oldValue: o.value_,
          name: n,
          newValue: i
        } : null;
        process.env.NODE_ENV !== "production" && a && Se(u), o.setNewValue_(i), s && Be(this, u), process.env.NODE_ENV !== "production" && a && Ae()
      }
    }, e.addValue_ = function (n, i) {
      var o = this;
      tr(this.keysAtom_), Ke(function () {
        var f, c = new Pt(i, o.enhancer_, process.env.NODE_ENV !== "production" ? o.name_ + "." + Uo(n) : "ObservableMap.key", !1);
        o.data_.set(n, c), i = c.value_, (f = o.hasMap_.get(n)) == null || f.setNewValue_(!0), o.keysAtom_.reportChanged()
      });
      var a = fe(), s = Ce(this),
        u = s || a ? {observableKind: "map", debugObjectName: this.name_, type: dt, object: this, name: n, newValue: i} : null;
      process.env.NODE_ENV !== "production" && a && Se(u), s && Be(this, u), process.env.NODE_ENV !== "production" && a && Ae()
    }, e.get = function (n) {
      return this.has(n) ? this.dehanceValue_(this.data_.get(n).get()) : this.dehanceValue_(void 0)
    }, e.dehanceValue_ = function (n) {
      return this.dehancer !== void 0 ? this.dehancer(n) : n
    }, e.keys = function () {
      return this.keysAtom_.reportObserved(), this.data_.keys()
    }, e.values = function () {
      var n = this, i = this.keys();
      return en({
        next: function () {
          var a = i.next(), s = a.done, u = a.value;
          return {done: s, value: s ? void 0 : n.get(u)}
        }
      })
    }, e.entries = function () {
      var n = this, i = this.keys();
      return en({
        next: function () {
          var a = i.next(), s = a.done, u = a.value;
          return {done: s, value: s ? void 0 : [u, n.get(u)]}
        }
      })
    }, e[Dl] = function () {
      return this.entries()
    }, e.forEach = function (n, i) {
      for (var o = Zt(this), a; !(a = o()).done;) {
        var s = a.value, u = s[0], f = s[1];
        n.call(i, f, u, this)
      }
    }, e.merge = function (n) {
      var i = this;
      return re(n) && (n = new Map(n)), Ke(function () {
        _e(n) ? Bg(n).forEach(function (o) {
          return i.set(o, n[o])
        }) : Array.isArray(n) ? n.forEach(function (o) {
          var a = o[0], s = o[1];
          return i.set(a, s)
        }) : Jt(n) ? (n.constructor !== Map && I(19, n), n.forEach(function (o, a) {
          return i.set(a, o)
        })) : n != null && I(20, n)
      }), this
    }, e.clear = function () {
      var n = this;
      Ke(function () {
        Yo(function () {
          for (var i = Zt(n.keys()), o; !(o = i()).done;) {
            var a = o.value;
            n.delete(a)
          }
        })
      })
    }, e.replace = function (n) {
      var i = this;
      return Ke(function () {
        for (var o = B0(n), a = new Map, s = !1, u = Zt(i.data_.keys()), f; !(f = u()).done;) {
          var c = f.value;
          if (!o.has(c)) {
            var l = i.delete(c);
            if (l) s = !0; else {
              var h = i.data_.get(c);
              a.set(c, h)
            }
          }
        }
        for (var v = Zt(o.entries()), y; !(y = v()).done;) {
          var b = y.value, d = b[0], m = b[1], w = i.data_.has(d);
          if (i.set(d, m), i.data_.has(d)) {
            var _ = i.data_.get(d);
            a.set(d, _), w || (s = !0)
          }
        }
        if (!s) if (i.data_.size !== a.size) i.keysAtom_.reportChanged(); else for (var g = i.data_.keys(), E = a.keys(), N = g.next(), R = E.next(); !N.done;) {
          if (N.value !== R.value) {
            i.keysAtom_.reportChanged();
            break
          }
          N = g.next(), R = E.next()
        }
        i.data_ = a
      }), this
    }, e.toString = function () {
      return "[object ObservableMap]"
    }, e.toJSON = function () {
      return Array.from(this)
    }, e.observe_ = function (n, i) {
      return process.env.NODE_ENV !== "production" && i === !0 && I("`observe` doesn't support fireImmediately=true in combination with maps."), Yr(this, n)
    }, e.intercept_ = function (n) {
      return Jr(this, n)
    }, qo(t, [{
      key: "size", get: function () {
        return this.keysAtom_.reportObserved(), this.data_.size
      }
    }, {
      key: Pl, get: function () {
        return "Map"
      }
    }]), t
  }(), re = ct("ObservableMap", sa);

  function B0(t) {
    if (Jt(t) || re(t)) return t;
    if (Array.isArray(t)) return new Map(t);
    if (_e(t)) {
      var e = new Map;
      for (var r in t) e.set(r, t[r]);
      return e
    } else return I(21, t)
  }

  var $l, Rl, M0 = {};
  $l = Symbol.iterator, Rl = Symbol.toStringTag;
  var ua = function () {
    function t(r, n, i) {
      n === void 0 && (n = Qt), i === void 0 && (i = process.env.NODE_ENV !== "production" ? "ObservableSet@" + Oe() : "ObservableSet"), this.name_ = void 0, this[$] = M0, this.data_ = new Set, this.atom_ = void 0, this.changeListeners_ = void 0, this.interceptors_ = void 0, this.dehancer = void 0, this.enhancer_ = void 0, this.name_ = i, H(Set) || I(22), this.atom_ = Ko(this.name_), this.enhancer_ = function (o, a) {
        return n(o, a, i)
      }, r && this.replace(r)
    }

    var e = t.prototype;
    return e.dehanceValue_ = function (n) {
      return this.dehancer !== void 0 ? this.dehancer(n) : n
    }, e.clear = function () {
      var n = this;
      Ke(function () {
        Yo(function () {
          for (var i = Zt(n.data_.values()), o; !(o = i()).done;) {
            var a = o.value;
            n.delete(a)
          }
        })
      })
    }, e.forEach = function (n, i) {
      for (var o = Zt(this), a; !(a = o()).done;) {
        var s = a.value;
        n.call(i, s, s, this)
      }
    }, e.add = function (n) {
      var i = this;
      if (tr(this.atom_), De(this)) {
        var o = Pe(this, {type: dt, object: this, newValue: n});
        if (!o) return this
      }
      if (!this.has(n)) {
        Ke(function () {
          i.data_.add(i.enhancer_(n, void 0)), i.atom_.reportChanged()
        });
        var a = process.env.NODE_ENV !== "production" && fe(), s = Ce(this),
          u = s || a ? {observableKind: "set", debugObjectName: this.name_, type: dt, object: this, newValue: n} : null;
        a && process.env.NODE_ENV !== "production" && Se(u), s && Be(this, u), a && process.env.NODE_ENV !== "production" && Ae()
      }
      return this
    }, e.delete = function (n) {
      var i = this;
      if (De(this)) {
        var o = Pe(this, {type: li, object: this, oldValue: n});
        if (!o) return !1
      }
      if (this.has(n)) {
        var a = process.env.NODE_ENV !== "production" && fe(), s = Ce(this),
          u = s || a ? {observableKind: "set", debugObjectName: this.name_, type: li, object: this, oldValue: n} : null;
        return a && process.env.NODE_ENV !== "production" && Se(u), Ke(function () {
          i.atom_.reportChanged(), i.data_.delete(n)
        }), s && Be(this, u), a && process.env.NODE_ENV !== "production" && Ae(), !0
      }
      return !1
    }, e.has = function (n) {
      return this.atom_.reportObserved(), this.data_.has(this.dehanceValue_(n))
    }, e.entries = function () {
      var n = 0, i = Array.from(this.keys()), o = Array.from(this.values());
      return en({
        next: function () {
          var s = n;
          return n += 1, s < o.length ? {value: [i[s], o[s]], done: !1} : {done: !0}
        }
      })
    }, e.keys = function () {
      return this.values()
    }, e.values = function () {
      this.atom_.reportObserved();
      var n = this, i = 0, o = Array.from(this.data_.values());
      return en({
        next: function () {
          return i < o.length ? {value: n.dehanceValue_(o[i++]), done: !1} : {done: !0}
        }
      })
    }, e.replace = function (n) {
      var i = this;
      return me(n) && (n = new Set(n)), Ke(function () {
        Array.isArray(n) ? (i.clear(), n.forEach(function (o) {
          return i.add(o)
        })) : Mr(n) ? (i.clear(), n.forEach(function (o) {
          return i.add(o)
        })) : n != null && I("Cannot initialize set from " + n)
      }), this
    }, e.observe_ = function (n, i) {
      return process.env.NODE_ENV !== "production" && i === !0 && I("`observe` doesn't support fireImmediately=true in combination with sets."), Yr(this, n)
    }, e.intercept_ = function (n) {
      return Jr(this, n)
    }, e.toJSON = function () {
      return Array.from(this)
    }, e.toString = function () {
      return "[object ObservableSet]"
    }, e[$l] = function () {
      return this.values()
    }, qo(t, [{
      key: "size", get: function () {
        return this.atom_.reportObserved(), this.data_.size
      }
    }, {
      key: Rl, get: function () {
        return "Set"
      }
    }]), t
  }(), me = ct("ObservableSet", ua), jl = Object.create(null), Vl = "remove", fa = function () {
    function t(r, n, i, o) {
      n === void 0 && (n = new Map), o === void 0 && (o = h_), this.target_ = void 0, this.values_ = void 0, this.name_ = void 0, this.defaultAnnotation_ = void 0, this.keysAtom_ = void 0, this.changeListeners_ = void 0, this.interceptors_ = void 0, this.proxy_ = void 0, this.isPlainObject_ = void 0, this.appliedAnnotations_ = void 0, this.pendingKeys_ = void 0, this.target_ = r, this.values_ = n, this.name_ = i, this.defaultAnnotation_ = o, this.keysAtom_ = new Lr(process.env.NODE_ENV !== "production" ? this.name_ + ".keys" : "ObservableObject.keys"), this.isPlainObject_ = _e(this.target_), process.env.NODE_ENV !== "production" && !Wl(this.defaultAnnotation_) && I("defaultAnnotation must be valid annotation"), process.env.NODE_ENV !== "production" && (this.appliedAnnotations_ = {})
    }

    var e = t.prototype;
    return e.getObservablePropValue_ = function (n) {
      return this.values_.get(n).get()
    }, e.setObservablePropValue_ = function (n, i) {
      var o = this.values_.get(n);
      if (o instanceof er) return o.set(i), !0;
      if (De(this)) {
        var a = Pe(this, {type: Me, object: this.proxy_ || this.target_, name: n, newValue: i});
        if (!a) return null;
        i = a.newValue
      }
      if (i = o.prepareNewValue_(i), i !== A.UNCHANGED) {
        var s = Ce(this), u = process.env.NODE_ENV !== "production" && fe(), f = s || u ? {
          type: Me,
          observableKind: "object",
          debugObjectName: this.name_,
          object: this.proxy_ || this.target_,
          oldValue: o.value_,
          name: n,
          newValue: i
        } : null;
        process.env.NODE_ENV !== "production" && u && Se(f), o.setNewValue_(i), s && Be(this, f), process.env.NODE_ENV !== "production" && u && Ae()
      }
      return !0
    }, e.get_ = function (n) {
      return A.trackingDerivation && !Ee(this.target_, n) && this.has_(n), this.target_[n]
    }, e.set_ = function (n, i, o) {
      return o === void 0 && (o = !1), Ee(this.target_, n) ? this.values_.has(n) ? this.setObservablePropValue_(n, i) : o ? Reflect.set(this.target_, n, i) : (this.target_[n] = i, !0) : this.extend_(n, {
        value: i,
        enumerable: !0,
        writable: !0,
        configurable: !0
      }, this.defaultAnnotation_, o)
    }, e.has_ = function (n) {
      if (!A.trackingDerivation) return n in this.target_;
      this.pendingKeys_ || (this.pendingKeys_ = new Map);
      var i = this.pendingKeys_.get(n);
      return i || (i = new Pt(n in this.target_, Xn, process.env.NODE_ENV !== "production" ? this.name_ + "." + Uo(n) + "?" : "ObservableObject.key?", !1), this.pendingKeys_.set(n, i)), i.get()
    }, e.make_ = function (n, i) {
      if (i === !0 && (i = this.defaultAnnotation_), i !== !1) {
        if (Ml(this, i, n), !(n in this.target_)) {
          var o;
          if ((o = this.target_[de]) != null && o[n]) return;
          I(1, i.annotationType_, this.name_ + "." + n.toString())
        }
        for (var a = this.target_; a && a !== Vr;) {
          var s = Gn(a, n);
          if (s) {
            var u = i.make_(this, n, s, a);
            if (u === 0) return;
            if (u === 1) break
          }
          a = Object.getPrototypeOf(a)
        }
        Bl(this, i, n)
      }
    }, e.extend_ = function (n, i, o, a) {
      if (a === void 0 && (a = !1), o === !0 && (o = this.defaultAnnotation_), o === !1) return this.defineProperty_(n, i, a);
      Ml(this, o, n);
      var s = o.extend_(this, n, i, a);
      return s && Bl(this, o, n), s
    }, e.defineProperty_ = function (n, i, o) {
      o === void 0 && (o = !1);
      try {
        le();
        var a = this.delete_(n);
        if (!a) return a;
        if (De(this)) {
          var s = Pe(this, {object: this.proxy_ || this.target_, name: n, type: dt, newValue: i.value});
          if (!s) return null;
          var u = s.newValue;
          i.value !== u && (i = rt({}, i, {value: u}))
        }
        if (o) {
          if (!Reflect.defineProperty(this.target_, n, i)) return !1
        } else We(this.target_, n, i);
        this.notifyPropertyAddition_(n, i.value)
      } finally {
        he()
      }
      return !0
    }, e.defineObservableProperty_ = function (n, i, o, a) {
      a === void 0 && (a = !1);
      try {
        le();
        var s = this.delete_(n);
        if (!s) return s;
        if (De(this)) {
          var u = Pe(this, {object: this.proxy_ || this.target_, name: n, type: dt, newValue: i});
          if (!u) return null;
          i = u.newValue
        }
        var f = Cl(n), c = {configurable: A.safeDescriptors ? this.isPlainObject_ : !0, enumerable: !0, get: f.get, set: f.set};
        if (a) {
          if (!Reflect.defineProperty(this.target_, n, c)) return !1
        } else We(this.target_, n, c);
        var l = new Pt(i, o, process.env.NODE_ENV !== "production" ? this.name_ + "." + n.toString() : "ObservableObject.key", !1);
        this.values_.set(n, l), this.notifyPropertyAddition_(n, l.value_)
      } finally {
        he()
      }
      return !0
    }, e.defineComputedProperty_ = function (n, i, o) {
      o === void 0 && (o = !1);
      try {
        le();
        var a = this.delete_(n);
        if (!a) return a;
        if (De(this)) {
          var s = Pe(this, {object: this.proxy_ || this.target_, name: n, type: dt, newValue: void 0});
          if (!s) return null
        }
        i.name || (i.name = process.env.NODE_ENV !== "production" ? this.name_ + "." + n.toString() : "ObservableObject.key"), i.context = this.proxy_ || this.target_;
        var u = Cl(n), f = {configurable: A.safeDescriptors ? this.isPlainObject_ : !0, enumerable: !1, get: u.get, set: u.set};
        if (o) {
          if (!Reflect.defineProperty(this.target_, n, f)) return !1
        } else We(this.target_, n, f);
        this.values_.set(n, new er(i)), this.notifyPropertyAddition_(n, void 0)
      } finally {
        he()
      }
      return !0
    }, e.delete_ = function (n, i) {
      if (i === void 0 && (i = !1), !Ee(this.target_, n)) return !0;
      if (De(this)) {
        var o = Pe(this, {object: this.proxy_ || this.target_, name: n, type: Vl});
        if (!o) return null
      }
      try {
        var a, s;
        le();
        var u = Ce(this), f = process.env.NODE_ENV !== "production" && fe(), c = this.values_.get(n), l = void 0;
        if (!c && (u || f)) {
          var h;
          l = (h = Gn(this.target_, n)) == null ? void 0 : h.value
        }
        if (i) {
          if (!Reflect.deleteProperty(this.target_, n)) return !1
        } else delete this.target_[n];
        if (process.env.NODE_ENV !== "production" && delete this.appliedAnnotations_[n], c && (this.values_.delete(n), c instanceof Pt && (l = c.value_), tl(c)), this.keysAtom_.reportChanged(), (a = this.pendingKeys_) == null || (s = a.get(n)) == null || s.set(n in this.target_), u || f) {
          var v = {
            type: Vl,
            observableKind: "object",
            object: this.proxy_ || this.target_,
            debugObjectName: this.name_,
            oldValue: l,
            name: n
          };
          process.env.NODE_ENV !== "production" && f && Se(v), u && Be(this, v), process.env.NODE_ENV !== "production" && f && Ae()
        }
      } finally {
        he()
      }
      return !0
    }, e.observe_ = function (n, i) {
      return process.env.NODE_ENV !== "production" && i === !0 && I("`observe` doesn't support the fire immediately property for observable objects."), Yr(this, n)
    }, e.intercept_ = function (n) {
      return Jr(this, n)
    }, e.notifyPropertyAddition_ = function (n, i) {
      var o, a, s = Ce(this), u = process.env.NODE_ENV !== "production" && fe();
      if (s || u) {
        var f = s || u ? {
          type: dt,
          observableKind: "object",
          debugObjectName: this.name_,
          object: this.proxy_ || this.target_,
          name: n,
          newValue: i
        } : null;
        process.env.NODE_ENV !== "production" && u && Se(f), s && Be(this, f), process.env.NODE_ENV !== "production" && u && Ae()
      }
      (o = this.pendingKeys_) == null || (a = o.get(n)) == null || a.set(!0), this.keysAtom_.reportChanged()
    }, e.ownKeys_ = function () {
      return this.keysAtom_.reportObserved(), Yt(this.target_)
    }, e.keys_ = function () {
      return this.keysAtom_.reportObserved(), Object.keys(this.target_)
    }, t
  }();

  function Zr(t, e) {
    var r;
    if (process.env.NODE_ENV !== "production" && e && ne(t) && I("Options can't be provided for already observable objects."), Ee(t, $)) return process.env.NODE_ENV !== "production" && !(He(t) instanceof fa) && I("Cannot convert '" + Qr(t) + `' into observable object:
The target is already observable of different type.
Extending builtins is not supported.`), t;
    process.env.NODE_ENV !== "production" && !Object.isExtensible(t) && I("Cannot make the designated object observable; it is not extensible");
    var n = (r = e?.name) != null ? r : process.env.NODE_ENV !== "production" ? (_e(t) ? "ObservableObject" : t.constructor.name) + "@" + Oe() : "ObservableObject",
      i = new fa(t, new Map, String(n), O_(e));
    return Br(t, $, i), t
  }

  var F0 = ct("ObservableObjectAdministration", fa);

  function Cl(t) {
    return jl[t] || (jl[t] = {
      get: function () {
        return this[$].getObservablePropValue_(t)
      }, set: function (r) {
        return this[$].setObservablePropValue_(t, r)
      }
    })
  }

  function ne(t) {
    return Hn(t) ? F0(t[$]) : !1
  }

  function Bl(t, e, r) {
    var n;
    process.env.NODE_ENV !== "production" && (t.appliedAnnotations_[r] = e), (n = t.target_[de]) == null || delete n[r]
  }

  function Ml(t, e, r) {
    if (process.env.NODE_ENV !== "production" && !Wl(e) && I("Cannot annotate '" + t.name_ + "." + r.toString() + "': Invalid annotation."), process.env.NODE_ENV !== "production" && !Jn(e) && Ee(t.appliedAnnotations_, r)) {
      var n = t.name_ + "." + r.toString(), i = t.appliedAnnotations_[r].annotationType_, o = e.annotationType_;
      I("Cannot apply '" + o + "' to '" + n + "':" + (`
The field is already annotated with '` + i + "'.") + `
Re-annotating fields is not allowed.
Use 'override' annotation for methods overridden by subclass.`)
    }
  }

  var L0 = Ll(0), ca = 0, Fl = function () {
  };

  function k0(t, e) {
    Object.setPrototypeOf ? Object.setPrototypeOf(t.prototype, e) : t.prototype.__proto__ !== void 0 ? t.prototype.__proto__ = e : t.prototype = e
  }

  k0(Fl, Array.prototype);
  var la = function (t, e, r) {
    Tc(n, t);

    function n(o, a, s, u) {
      var f;
      s === void 0 && (s = process.env.NODE_ENV !== "production" ? "ObservableArray@" + Oe() : "ObservableArray"), u === void 0 && (u = !1), f = t.call(this) || this;
      var c = new aa(s, a, u, !0);
      if (c.proxy_ = zn(f), Sc(zn(f), $, c), o && o.length) {
        var l = qr(!0);
        f.spliceWithArray(0, 0, o), Wr(l)
      }
      return Object.defineProperty(zn(f), "0", L0), f
    }

    var i = n.prototype;
    return i.concat = function () {
      this[$].atom_.reportObserved();
      for (var a = arguments.length, s = new Array(a), u = 0; u < a; u++) s[u] = arguments[u];
      return Array.prototype.concat.apply(this.slice(), s.map(function (f) {
        return ye(f) ? f.slice() : f
      }))
    }, i[r] = function () {
      var o = this, a = 0;
      return en({
        next: function () {
          return a < o.length ? {value: o[a++], done: !1} : {done: !0, value: void 0}
        }
      })
    }, qo(n, [{
      key: "length", get: function () {
        return this[$].getArrayLength_()
      }, set: function (a) {
        this[$].setArrayLength_(a)
      }
    }, {
      key: e, get: function () {
        return "Array"
      }
    }]), n
  }(Fl, Symbol.toStringTag, Symbol.iterator);
  Object.entries(ci).forEach(function (t) {
    var e = t[0], r = t[1];
    e !== "concat" && Br(la.prototype, e, r)
  });

  function Ll(t) {
    return {
      enumerable: !1, configurable: !0, get: function () {
        return this[$].get_(t)
      }, set: function (r) {
        this[$].set_(t, r)
      }
    }
  }

  function U0(t) {
    We(la.prototype, "" + t, Ll(t))
  }

  function kl(t) {
    if (t > ca) {
      for (var e = ca; e < t + 100; e++) U0(e);
      ca = t
    }
  }

  kl(1e3);

  function q0(t, e, r) {
    return new la(t, e, r)
  }

  function Fe(t, e) {
    if (typeof t == "object" && t !== null) {
      if (ye(t)) return e !== void 0 && I(23), t[$].atom_;
      if (me(t)) return t.atom_;
      if (re(t)) {
        if (e === void 0) return t.keysAtom_;
        var r = t.data_.get(e) || t.hasMap_.get(e);
        return r || I(25, e, Qr(t)), r
      }
      if (ne(t)) {
        if (!e) return I(26);
        var n = t[$].values_.get(e);
        return n || I(27, e, Qr(t)), n
      }
      if (Go(t) || $t(t) || ai(t)) return t
    } else if (H(t) && ai(t[$])) return t[$];
    I(28)
  }

  function He(t, e) {
    if (t || I(29), e !== void 0) return He(Fe(t, e));
    if (Go(t) || $t(t) || ai(t) || re(t) || me(t)) return t;
    if (t[$]) return t[$];
    I(24, t)
  }

  function Qr(t, e) {
    var r;
    if (e !== void 0) r = Fe(t, e); else {
      if (Hr(t)) return t.name;
      ne(t) || re(t) || me(t) ? r = He(t) : r = Fe(t)
    }
    return r.name_
  }

  var Ul = Vr.toString;

  function ha(t, e, r) {
    return r === void 0 && (r = -1), pa(t, e, r)
  }

  function pa(t, e, r, n, i) {
    if (t === e) return t !== 0 || 1 / t === 1 / e;
    if (t == null || e == null) return !1;
    if (t !== t) return e !== e;
    var o = typeof t;
    if (o !== "function" && o !== "object" && typeof e != "object") return !1;
    var a = Ul.call(t);
    if (a !== Ul.call(e)) return !1;
    switch (a) {
      case"[object RegExp]":
      case"[object String]":
        return "" + t == "" + e;
      case"[object Number]":
        return +t != +t ? +e != +e : +t == 0 ? 1 / +t === 1 / e : +t == +e;
      case"[object Date]":
      case"[object Boolean]":
        return +t == +e;
      case"[object Symbol]":
        return typeof Symbol < "u" && Symbol.valueOf.call(t) === Symbol.valueOf.call(e);
      case"[object Map]":
      case"[object Set]":
        r >= 0 && r++;
        break
    }
    t = ql(t), e = ql(e);
    var s = a === "[object Array]";
    if (!s) {
      if (typeof t != "object" || typeof e != "object") return !1;
      var u = t.constructor, f = e.constructor;
      if (u !== f && !(H(u) && u instanceof u && H(f) && f instanceof f) && "constructor" in t && "constructor" in e) return !1
    }
    if (r === 0) return !1;
    r < 0 && (r = -1), n = n || [], i = i || [];
    for (var c = n.length; c--;) if (n[c] === t) return i[c] === e;
    if (n.push(t), i.push(e), s) {
      if (c = t.length, c !== e.length) return !1;
      for (; c--;) if (!pa(t[c], e[c], r - 1, n, i)) return !1
    } else {
      var l = Object.keys(t), h;
      if (c = l.length, Object.keys(e).length !== c) return !1;
      for (; c--;) if (h = l[c], !(Ee(e, h) && pa(t[h], e[h], r - 1, n, i))) return !1
    }
    return n.pop(), i.pop(), !0
  }

  function ql(t) {
    return ye(t) ? t.slice() : Jt(t) || re(t) || Mr(t) || me(t) ? Array.from(t.entries()) : t
  }

  function en(t) {
    return t[Symbol.iterator] = W0, t
  }

  function W0() {
    return this
  }

  function Wl(t) {
    return t instanceof Object && typeof t.annotationType_ == "string" && H(t.make_) && H(t.extend_)
  }

  ["Symbol", "Map", "Set"].forEach(function (t) {
    var e = Fo();
    typeof e[t] > "u" && I("MobX requires global '" + t + "' to be available or polyfilled")
  }), typeof __MOBX_DEVTOOLS_GLOBAL_HOOK__ == "object" && __MOBX_DEVTOOLS_GLOBAL_HOOK__.injectMobx({
    spy: al,
    extras: {getDebugName: Qr},
    $mobx: $
  });
  const G0 = Object.freeze(Object.defineProperty({
    __proto__: null,
    $mobx: $,
    FlowCancellationError: ui,
    ObservableMap: sa,
    ObservableSet: ua,
    Reaction: Kr,
    _allowStateChanges: ti,
    _allowStateChangesInsideComputed: ea,
    _allowStateReadsEnd: nr,
    _allowStateReadsStart: ii,
    _autoAction: ir,
    _endAction: Kc,
    _getAdministration: He,
    _getGlobalState: C_,
    _interceptReads: c0,
    _isComputingDerivation: D_,
    _resetGlobalState: B_,
    _startAction: Gc,
    action: pt,
    autorun: ta,
    comparer: lt,
    computed: Ur,
    configure: n0,
    createAtom: Ko,
    defineProperty: w0,
    entries: b0,
    extendObservable: na,
    flow: or,
    flowResult: f0,
    get: _0,
    getAtom: Fe,
    getDebugName: Qr,
    getDependencyTree: yl,
    getObserverTree: i0,
    has: Sl,
    intercept: l0,
    isAction: Hr,
    isBoxedObservable: zo,
    isComputed: v0,
    isComputedProp: d0,
    isFlow: zr,
    isFlowCancellationError: s0,
    isObservable: jt,
    isObservableArray: ye,
    isObservableMap: re,
    isObservableObject: ne,
    isObservableProp: y0,
    isObservableSet: me,
    keys: Xr,
    makeAutoObservable: P0,
    makeObservable: D0,
    observable: ee,
    observe: O0,
    onBecomeObserved: vl,
    onBecomeUnobserved: ra,
    onReactionError: q_,
    override: Jg,
    ownKeys: Al,
    reaction: pl,
    remove: g0,
    runInAction: ea,
    set: El,
    spy: al,
    toJS: ia,
    trace: Nl,
    transaction: Ke,
    untracked: Yo,
    values: m0,
    when: N0
  }, Symbol.toStringTag, {value: "Module"}));
  var hi = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};

  function va(t) {
    return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t
  }

  function K0(t) {
    if (t.__esModule) return t;
    var e = t.default;
    if (typeof e == "function") {
      var r = function n() {
        if (this instanceof n) {
          var i = [null];
          i.push.apply(i, arguments);
          var o = Function.bind.apply(e, i);
          return new o
        }
        return e.apply(this, arguments)
      };
      r.prototype = e.prototype
    } else r = {};
    return Object.defineProperty(r, "__esModule", {value: !0}), Object.keys(t).forEach(function (n) {
      var i = Object.getOwnPropertyDescriptor(t, n);
      Object.defineProperty(r, n, i.get ? i : {
        enumerable: !0, get: function () {
          return t[n]
        }
      })
    }), r
  }

  var da = {exports: {}};
  da.exports, function (t) {
    (function (e) {
      var r, n, i, o, a, s, u, f, c, l, h, v, y, b, d, m, w;
      r = {}, n = {}, [{n: "equal", f: _, s: "equal {e}"}, {n: "undefined", f: g, s: "be undefined"}, {
        n: "null",
        f: E,
        s: "be null"
      }, {n: "assigned", f: N, s: "be assigned"}, {n: "primitive", f: R, s: "be primitive type"}, {
        n: "contains",
        f: iy,
        s: "contain {e}"
      }, {n: "in", f: dT, s: "be in {e}"}, {n: "containsKey", f: oy, s: "contain key {e}"}, {
        n: "keyIn",
        f: yT,
        s: "be key in {e}"
      }, {n: "zero", f: V, s: "be 0"}, {n: "one", f: ve, s: "be 1"}, {n: "infinity", f: mr, s: "be infinity"}, {
        n: "number",
        f: at,
        s: "be Number"
      }, {n: "integer", f: qt, s: "be integer"}, {n: "float", f: Ot, s: "be non-integer number"}, {
        n: "even",
        f: br,
        s: "be even number"
      }, {n: "odd", f: gu, s: "be odd number"}, {n: "greater", f: gr, s: "be greater than {e}"}, {
        n: "less",
        f: _u,
        s: "be less than {e}"
      }, {n: "between", f: tT, s: "be between {e} and {e2}"}, {
        n: "greaterOrEqual",
        f: Qd,
        s: "be greater than or equal to {e}"
      }, {n: "lessOrEqual", f: ey, s: "be less than or equal to {e}"}, {
        n: "inRange",
        f: rT,
        s: "be in the range {e} to {e2}"
      }, {n: "positive", f: nT, s: "be positive number"}, {n: "negative", f: iT, s: "be negative number"}, {
        n: "string",
        f: dn,
        s: "be String"
      }, {n: "emptyString", f: oT, s: "be empty string"}, {n: "nonEmptyString", f: ty, s: "be non-empty string"}, {
        n: "match",
        f: aT,
        s: "match {e}"
      }, {n: "boolean", f: sT, s: "be Boolean"}, {n: "object", f: Et, s: "be Object"}, {
        n: "emptyObject",
        f: uT,
        s: "be empty object"
      }, {n: "nonEmptyObject", f: fT, s: "be non-empty object"}, {n: "instanceStrict", f: _r, s: "be instanceof {t}"}, {
        n: "thenable",
        f: cT,
        s: "be promise-like"
      }, {n: "instance", f: lT, s: "be {t}"}, {n: "like", f: ry, s: "be like {e}"}, {
        n: "identical",
        f: Ou,
        s: "be identical to {e}"
      }, {n: "array", f: hT, s: "be Array"}, {n: "emptyArray", f: pT, s: "be empty array"}, {
        n: "nonEmptyArray",
        f: vT,
        s: "be non-empty array"
      }, {n: "arrayLike", f: Eu, s: "be array-like"}, {n: "iterable", f: ny, s: "be iterable"}, {
        n: "date",
        f: bT,
        s: "be valid Date"
      }, {n: "function", f: St, s: "be Function"}, {n: "hasLength", f: mT, s: "have length {e}"}, {
        n: "throws",
        f: gT,
        s: "throw"
      }].map(function (p) {
        var O = p.n;
        r[O] = "assert failed: expected {a} to " + p.s, n[O] = p.f
      }), i = {
        map: ay,
        all: _T,
        any: wT
      }, u = ["array", "arrayLike", "iterable", "object"], f = Object.prototype.hasOwnProperty, c = Object.prototype.toString, l = Object.keys, h = Array.prototype.slice, v = Array.isArray, y = Number.NEGATIVE_INFINITY, b = Number.POSITIVE_INFINITY, d = typeof Symbol == "function", m = typeof Map == "function", w = typeof Set == "function", i = uy(i, n), o = Nu(wr, fy), a = Nu(cy, ly), s = Nu(OT, ET), o.not = yn(wr, a, "not "), o.maybe = yn(wr, s, "maybe "), u.forEach(AT), py(o, wr), py(a, cy), u.forEach(NT), IT(uy(i, {
        assert: o,
        not: a,
        maybe: s
      }));

      function _(p, O) {
        return p === O
      }

      function g(p) {
        return p === void 0
      }

      function E(p) {
        return p === null
      }

      function N(p) {
        return p != null
      }

      function R(p) {
        var O;
        switch (p) {
          case null:
          case void 0:
          case!1:
          case!0:
            return !0
        }
        return O = typeof p, O === "string" || O === "number" || d && O === "symbol"
      }

      function V(p) {
        return p === 0
      }

      function ve(p) {
        return p === 1
      }

      function mr(p) {
        return p === y || p === b
      }

      function at(p) {
        return typeof p == "number" && p > y && p < b
      }

      function qt(p) {
        return typeof p == "number" && p % 1 === 0
      }

      function Ot(p) {
        return at(p) && p % 1 !== 0
      }

      function br(p) {
        return typeof p == "number" && p % 2 === 0
      }

      function gu(p) {
        return qt(p) && p % 2 !== 0
      }

      function gr(p, O) {
        return at(p) && p > O
      }

      function _u(p, O) {
        return at(p) && p < O
      }

      function tT(p, O, T) {
        return O < T ? gr(p, O) && p < T : _u(p, O) && p > T
      }

      function Qd(p, O) {
        return at(p) && p >= O
      }

      function ey(p, O) {
        return at(p) && p <= O
      }

      function rT(p, O, T) {
        return O < T ? Qd(p, O) && p <= T : ey(p, O) && p >= T
      }

      function nT(p) {
        return gr(p, 0)
      }

      function iT(p) {
        return _u(p, 0)
      }

      function dn(p) {
        return typeof p == "string"
      }

      function oT(p) {
        return p === ""
      }

      function ty(p) {
        return dn(p) && p !== ""
      }

      function aT(p, O) {
        return dn(p) && !!p.match(O)
      }

      function sT(p) {
        return p === !1 || p === !0
      }

      function Et(p) {
        return c.call(p) === "[object Object]"
      }

      function uT(p) {
        return Et(p) && !wu(p, function () {
          return !0
        })
      }

      function wu(p, O) {
        for (var T in p) if (f.call(p, T) && O(T, p[T])) return !0;
        return !1
      }

      function fT(p) {
        return Et(p) && wu(p, function () {
          return !0
        })
      }

      function cT(p) {
        return N(p) && St(p.then)
      }

      function _r(p, O) {
        try {
          return p instanceof O
        } catch {
          return !1
        }
      }

      function lT(p, O) {
        try {
          return _r(p, O) || p.constructor.name === O.name || c.call(p) === "[object " + O.name + "]"
        } catch {
          return !1
        }
      }

      function ry(p, O) {
        var T;
        if (!N(p) || !N(O)) return p === O;
        for (T in O) if (f.call(O, T) && (!f.call(p, T) || typeof p[T] != typeof O[T] || Et(p[T]) && !ry(p[T], O[T]))) return !1;
        return !0
      }

      function Ou(p, O) {
        var T;
        if (!N(p) || !N(O)) return p === O;
        for (T in O) if (f.call(O, T) && (!f.call(p, T) || p[T] !== O[T] || Et(p[T]) && !Ou(p[T], O[T]))) return !1;
        for (T in p) if (f.call(p, T) && (!f.call(O, T) || O[T] !== p[T] || Et(O[T]) && !Ou(O[T], p[T]))) return !1;
        return !0
      }

      function hT(p) {
        return v(p)
      }

      function pT(p) {
        return v(p) && p.length === 0
      }

      function vT(p) {
        return v(p) && p.length > 0
      }

      function Eu(p) {
        return N(p) && p.length >= 0
      }

      function ny(p) {
        return d ? N(p) && St(p[Symbol.iterator]) : Eu(p)
      }

      function iy(p, O) {
        var T, z;
        if (!N(p)) return !1;
        if (w && _r(p, Set)) return p.has(O);
        if (dn(p)) return p.indexOf(O) !== -1;
        if (d && p[Symbol.iterator] && St(p.values)) {
          T = p.values();
          do if (z = T.next(), z.value === O) return !0; while (!z.done);
          return !1
        }
        return wu(p, function (Y, ce) {
          return ce === O
        })
      }

      function dT(p, O) {
        return iy(O, p)
      }

      function oy(p, O) {
        return N(p) ? m && _r(p, Map) ? p.has(O) : ny(p) && !at(+O) ? !1 : !!p[O] : !1
      }

      function yT(p, O) {
        return oy(O, p)
      }

      function mT(p, O) {
        return N(p) && p.length === O
      }

      function bT(p) {
        return _r(p, Date) && qt(p.getTime())
      }

      function St(p) {
        return typeof p == "function"
      }

      function gT(p) {
        if (!St(p)) return !1;
        try {
          p()
        } catch {
          return !0
        }
        return !1
      }

      function ay(p, O) {
        var T;
        if (v(p) ? T = [] : T = {}, St(O)) Ji(p, function (Y, ce) {
          T[Y] = O(ce)
        }); else {
          v(O) || o.object(O);
          var z = l(p || {});
          Ji(O, function (Y, ce) {
            z.some(function ($e, Or) {
              return $e === Y ? (z.splice(Or, 1), !0) : !1
            }), St(ce) ? a.assigned(p) ? T[Y] = !!ce.m : T[Y] = ce(p[Y]) : T[Y] = ay(p[Y], ce)
          })
        }
        return T
      }

      function Ji(p, O) {
        for (var T in p) f.call(p, T) && O(T, p[T])
      }

      function _T(p) {
        return v(p) ? sy(p, !1) : (o.object(p), Su(p, !1))
      }

      function sy(p, O) {
        var T;
        for (T = 0; T < p.length; T += 1) if (p[T] === O) return O;
        return !O
      }

      function Su(p, O) {
        var T, z;
        for (T in p) if (f.call(p, T) && (z = p[T], Et(z) && Su(z, O) === O || z === O)) return O;
        return !O
      }

      function wT(p) {
        return v(p) ? sy(p, !0) : (o.object(p), Su(p, !0))
      }

      function uy(p, O) {
        return Ji(O, function (T, z) {
          p[T] = z
        }), p
      }

      function wr(p, O) {
        return function () {
          var T = arguments, z = p.l || p.length, Y = T[z], ce = T[z + 1];
          return fy(p.apply(null, T), ty(Y) ? Y : O.replace("{a}", Au(T[0])).replace("{e}", Au(T[1])).replace("{e2}", Au(T[2])).replace("{t}", function () {
            var $e = T[1];
            return $e && $e.name ? $e.name : $e
          }), St(ce) ? ce : TypeError), T[0]
        }
      }

      function Au(p) {
        return function () {
          return dn(p) ? '"' + p.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"' : p && p !== !0 && p.constructor && !_r(p, RegExp) && typeof p != "number" ? p.constructor.name : p
        }
      }

      function fy(p, O, T) {
        if (p) return p;
        throw new (T || Error)(O || "assert failed")
      }

      function cy(p) {
        var O = function () {
          return ly(p.apply(null, arguments))
        };
        return O.l = p.length, O
      }

      function ly(p) {
        return !p
      }

      function OT(p) {
        var O = function () {
          return a.assigned(arguments[0]) ? !0 : p.apply(null, arguments)
        };
        return O.l = p.length, O.m = !0, O
      }

      function ET(p) {
        return N(p) ? p : !0
      }

      function hy(p, O, T) {
        var z = function () {
          var Y, ce;
          if (Y = arguments[0], p === "maybe" && a.assigned(Y)) return !0;
          if (!O(Y)) return !1;
          Y = ST(O, Y), ce = h.call(arguments, 1);
          try {
            Y.forEach(function ($e) {
              if ((p !== "maybe" || N($e)) && !T.apply(null, [$e].concat(ce))) throw 0
            })
          } catch {
            return !1
          }
          return !0
        };
        return z.l = T.length, z
      }

      function ST(p, O) {
        switch (p) {
          case Eu:
            return h.call(O);
          case Et:
            return l(O).map(function (T) {
              return O[T]
            });
          default:
            return O
        }
      }

      function Nu(p, O) {
        return Yi([p, n, O, ""])
      }

      function Yi(p) {
        var O, T, z, Y;
        return O = p.shift(), T = p.pop(), z = p.pop(), Y = p.pop(), Ji(Y, function (ce, $e) {
          var Or = r[ce];
          Or && T && (Or = Or.replace("to", T + "to")), Object.defineProperty(z, ce, {
            configurable: !1,
            enumerable: !0,
            writable: !1,
            value: O.apply(null, p.concat($e, Or))
          })
        }), z
      }

      function yn(p, O, T) {
        return Yi([p, O, {}, T])
      }

      function AT(p) {
        n[p].of = Yi([hy.bind(null, null), n[p], n, {}, ""])
      }

      function py(p, O) {
        u.forEach(function (T) {
          p[T].of = yn(O, n[T].of)
        })
      }

      function NT(p) {
        s[p].of = Yi([hy.bind(null, "maybe"), n[p], n, {}, ""]), o.maybe[p].of = yn(wr, s[p].of), o.not[p].of = yn(wr, a[p].of)
      }

      function IT(p) {
        t !== null && t.exports ? t.exports = p : e.check = p
      }
    })(hi)
  }(da);
  var H0 = da.exports;
  const Gl = va(H0);

  class ya {
    constructor(e, r) {
      this.customComparer = r, this.createListenerGetter = (n, i) => o => pl(() => ia(n()), (a, s) => {
        o(a, s)
      }, {
        equals: this.customComparer ? this.customComparer : lt.default,
        fireImmediately: i
      }), this.valProxy = () => e(), this.val = () => ia(e()), this.onChange = this.createListenerGetter(e, !1), this.onAutoChange = this.createListenerGetter(e, !0)
    }

    static asObservable(e, r) {
      const n = Gl.boolean(e) ? r : e;
      return (Gl.boolean(e) ? e : !1) ? new F(o => n.onAutoChange(s => {
        o.next(s)
      })) : new F(o => n.onChange(s => {
        o.next(s)
      }))
    }
  }

  var tn = (t => (t[t.LOW = 0] = "LOW", t[t.NORMAL = 1] = "NORMAL", t[t.HIGH = 2] = "HIGH", t))(tn || {});
  const ma = class {
    constructor() {
      this.logs$ = new K, this.onLog = t => {
        const e = this.logs$.subscribe(t);
        return e.unsubscribe.bind(e)
      }, ma.createdLoggers.push(this)
    }

    debug(...t) {
      this.logs$.next({priority: tn.LOW, message: t})
    }

    info(...t) {
      this.logs$.next({priority: tn.NORMAL, message: t})
    }

    warn(...t) {
      this.logs$.next({priority: tn.HIGH, message: t})
    }
  };
  let pi = ma;
  pi.createdLoggers = [], pi.onAllLogs = t => {
    const e = [];
    return ma.createdLoggers.forEach(r => {
      e.push(r.onLog(t))
    }), () => {
      e.forEach(r => {
        r()
      })
    }
  };

  function z0(t) {
    return Object.getOwnPropertyNames(t.prototype).forEach(r => {
      const n = t.prototype[r];
      t.prototype[r] = function (...i) {
        try {
          return n.apply(this, i)
        } catch (o) {
          throw this.parent && this.parent.events.onError$.next(o), this.events && this.events.onError$.next(o), o
        }
      }
    }), t
  }

  class sr extends Error {
    constructor() {
      super("Instance has been destroyed and can no longer be used"), this.name = "InstanceDestroyed", Object.setPrototypeOf(this, sr.prototype)
    }
  }

  class vi extends Error {
    constructor(e) {
      super(e), this.name = "ActionCallError", Object.setPrototypeOf(this, vi.prototype)
    }
  }

  const X0 = t => ({
    setItem: (e, r) => {
      const n = JSON.stringify(r);
      localStorage.setItem(t + "_" + e, n)
    }, getItem: e => {
      const r = localStorage.getItem(t + "_" + e);
      try {
        return r && r !== "undefined" ? JSON.parse(r) : void 0
      } catch {
        throw new vi("Cannot get item from local store")
      }
    }
  });
  let J0 = class {
    constructor() {
      const e = this;
      this.promise = new Promise(function (r, n) {
        e.resolve = r, e.reject = n
      })
    }
  };/*!
 * Find the differences between two objects and push to a new object
 * (c) 2019 Chris Ferdinandi & Jascha Brinkmann, MIT License, https://gomakethings.com & https://twitter.com/jaschaio
 * @param  {Object} obj1 The original object
 * @param  {Object} obj2 The object to compare against it
 * @return {Object}      An object of differences between the two
 */
  function Kl(t, e) {
    if (!e || Object.prototype.toString.call(e) !== "[object Object]") return t;
    var r = {}, n, i = function (a, s) {
      if (a.length !== s.length) return !1;
      for (var u = 0; u < a.length; u++) if (a[u] !== s[u]) return !1;
      return !0
    }, o = function (a, s, u) {
      var f = Object.prototype.toString.call(a), c = Object.prototype.toString.call(s);
      if (c === "[object Undefined]") {
        r[u] = null;
        return
      }
      if (f !== c) {
        r[u] = s;
        return
      }
      if (f === "[object Date]") {
        a.getTime() !== s.getTime() && (r[u] = s);
        return
      }
      if (f === "[object Object]") {
        var l = Kl(a, s);
        Object.keys(l).length > 0 && (r[u] = l);
        return
      }
      if (f === "[object Array]") {
        i(a, s) || (r[u] = s);
        return
      }
      f === "[object Function]" ? a.toString() !== s.toString() && (r[u] = s) : a !== s && (r[u] = s)
    };
    for (n in t) t.hasOwnProperty(n) && o(t[n], e[n], n);
    for (n in e) e.hasOwnProperty(n) && !t[n] && t[n] !== e[n] && (r[n] = e[n]);
    return r
  }

  function Y0(t) {
    return new Response(t).arrayBuffer().then(e => new Uint8Array(e))
  }

  class Z0 {
    constructor(e) {
      this.logger = new pi, this.unlisteners = new Map, e.beforeSuper?.(this), this.name = e.name, this.config = e.config, this.initialState = e.initialState, this.statePriority = e.statePriority, this.state = ee(e.initialState), this.data = new e.data(this), this.events = new e.events(this), this.actions = new e.actions(this), this.plugins = (e.plugins || []).reduce((r, n) => {
        const i = new n(this), o = this.state;
        return o.plugins === void 0 && (o.plugins = {}), o.plugins[i.name] = i.state, {...r, [i.name]: i}
      }, {})
    }

    destroy() {
      this.unlisteners.forEach(e => {
        e instanceof se ? e.unsubscribe() : e()
      }), this.unlisteners.clear();
      for (const e in this.plugins) this.plugins[e].destroy();
      for (const e of Object.getOwnPropertyNames(Object.getPrototypeOf(this))) typeof this[e] == "function" && (this[e] = () => {
        throw new sr
      });
      for (const e of Object.getOwnPropertyNames(Object.getPrototypeOf(this.actions))) typeof this.actions[e] == "function" && (this.actions[e] = () => {
        throw new sr
      })
    }
  }

  class Q0 {
    constructor(e) {
      if (this.parent = e, !e.data) throw new Error(`${e.name}.data is not defined.`);
      if (!e.events) throw new Error(`${e.name}.events is not defined.`)
    }
  }

  class ew {
    constructor(e) {
      if (this.parent = e, this.onError$ = new K, this.onError = Po(this.onError$), !e.data) throw new Error(`${e.name}.data is not defined.`)
    }
  }

  class tw {
    constructor(e) {
      this.parent = e, this._fullState = new ya(() => this.parent.state)
    }
  }

  class rw {
    constructor(e) {
      this.unlisteners = new Map, this._fullState = new ya(() => this.state), this.parent = e.parent, this.name = e.name, this.config = e.config, this.initialState = e.initialState, this.state = ee(e.initialState)
    }

    destroy() {
      this.unlisteners.forEach(e => {
        e instanceof se ? e.unsubscribe() : e()
      }), this.unlisteners.clear(), ea(() => {
        for (const e in this.state) this.state[e] = this.initialState[e]
      });
      for (const e of Object.getOwnPropertyNames(Object.getPrototypeOf(this))) typeof this[e] == "function" && (this[e] = () => {
        throw new sr
      })
    }
  }

  function nw(t, e) {
    var r, n, i;
    let o = t;
    return o.service = e, o.localName = (r = o.localName) !== null && r !== void 0 ? r : kn(o.name), o.serverStreaming = !!o.serverStreaming, o.clientStreaming = !!o.clientStreaming, o.options = (n = o.options) !== null && n !== void 0 ? n : {}, o.idempotency = (i = o.idempotency) !== null && i !== void 0 ? i : void 0, o
  }

  function iw(t, e, r, n) {
    var i;
    const o = (i = t.methods.find((a, s) => a.localName === e || s === e)) === null || i === void 0 ? void 0 : i.options;
    return o && o[r] ? n.fromJson(o[r]) : void 0
  }

  function ow(t, e, r, n) {
    var i;
    const o = (i = t.methods.find((s, u) => s.localName === e || u === e)) === null || i === void 0 ? void 0 : i.options;
    if (!o) return;
    const a = o[r];
    return a === void 0 ? a : n ? n.fromJson(a) : a
  }

  function aw(t, e, r) {
    const n = t.options;
    if (!n) return;
    const i = n[e];
    return i === void 0 ? i : r ? r.fromJson(i) : i
  }

  class sw {
    constructor(e, r, n) {
      this.typeName = e, this.methods = r.map(i => nw(i, this)), this.options = n ?? {}
    }
  }

  class M extends Error {
    constructor(e, r = "UNKNOWN", n) {
      super(e), this.name = "RpcError", Object.setPrototypeOf(this, new.target.prototype), this.code = r, this.meta = n ?? {}
    }

    toString() {
      const e = [this.name + ": " + this.message];
      this.code && (e.push(""), e.push("Code: " + this.code)), this.serviceName && this.methodName && e.push("Method: " + this.serviceName + "/" + this.methodName);
      let r = Object.entries(this.meta);
      if (r.length) {
        e.push(""), e.push("Meta:");
        for (let [n, i] of r) e.push(`  ${n}: ${i}`)
      }
      return e.join(`
`)
    }
  }

  function ba(t, e) {
    if (!e) return t;
    let r = {};
    di(t, r), di(e, r);
    for (let n of Object.keys(e)) {
      let i = e[n];
      switch (n) {
        case"jsonOptions":
          r.jsonOptions = ac(t.jsonOptions, r.jsonOptions);
          break;
        case"binaryOptions":
          r.binaryOptions = qf(t.binaryOptions, r.binaryOptions);
          break;
        case"meta":
          r.meta = {}, di(t.meta, r.meta), di(e.meta, r.meta);
          break;
        case"interceptors":
          r.interceptors = t.interceptors ? t.interceptors.concat(i) : i.concat();
          break
      }
    }
    return r
  }

  function di(t, e) {
    if (!t) return;
    let r = e;
    for (let [n, i] of Object.entries(t)) i instanceof Date ? r[n] = new Date(i.getTime()) : Array.isArray(i) ? r[n] = i.concat() : r[n] = i
  }

  var Ne;
  (function (t) {
    t[t.PENDING = 0] = "PENDING", t[t.REJECTED = 1] = "REJECTED", t[t.RESOLVED = 2] = "RESOLVED"
  })(Ne || (Ne = {}));

  class it {
    constructor(e = !0) {
      this._state = Ne.PENDING, this._promise = new Promise((r, n) => {
        this._resolve = r, this._reject = n
      }), e && this._promise.catch(r => {
      })
    }

    get state() {
      return this._state
    }

    get promise() {
      return this._promise
    }

    resolve(e) {
      if (this.state !== Ne.PENDING) throw new Error(`cannot resolve ${Ne[this.state].toLowerCase()}`);
      this._resolve(e), this._state = Ne.RESOLVED
    }

    reject(e) {
      if (this.state !== Ne.PENDING) throw new Error(`cannot reject ${Ne[this.state].toLowerCase()}`);
      this._reject(e), this._state = Ne.REJECTED
    }

    resolvePending(e) {
      this._state === Ne.PENDING && this.resolve(e)
    }

    rejectPending(e) {
      this._state === Ne.PENDING && this.reject(e)
    }
  }

  class yi {
    constructor() {
      this._lis = {nxt: [], msg: [], err: [], cmp: []}, this._closed = !1
    }

    onNext(e) {
      return this.addLis(e, this._lis.nxt)
    }

    onMessage(e) {
      return this.addLis(e, this._lis.msg)
    }

    onError(e) {
      return this.addLis(e, this._lis.err)
    }

    onComplete(e) {
      return this.addLis(e, this._lis.cmp)
    }

    addLis(e, r) {
      return r.push(e), () => {
        let n = r.indexOf(e);
        n >= 0 && r.splice(n, 1)
      }
    }

    clearLis() {
      for (let e of Object.values(this._lis)) e.splice(0, e.length)
    }

    get closed() {
      return this._closed !== !1
    }

    notifyNext(e, r, n) {
      B((e ? 1 : 0) + (r ? 1 : 0) + (n ? 1 : 0) <= 1, "only one emission at a time"), e && this.notifyMessage(e), r && this.notifyError(r), n && this.notifyComplete()
    }

    notifyMessage(e) {
      B(!this.closed, "stream is closed"), this.pushIt({
        value: e,
        done: !1
      }), this._lis.msg.forEach(r => r(e)), this._lis.nxt.forEach(r => r(e, void 0, !1))
    }

    notifyError(e) {
      B(!this.closed, "stream is closed"), this._closed = e, this.pushIt(e), this._lis.err.forEach(r => r(e)), this._lis.nxt.forEach(r => r(void 0, e, !1)), this.clearLis()
    }

    notifyComplete() {
      B(!this.closed, "stream is closed"), this._closed = !0, this.pushIt({
        value: null,
        done: !0
      }), this._lis.cmp.forEach(e => e()), this._lis.nxt.forEach(e => e(void 0, void 0, !0)), this.clearLis()
    }

    [Symbol.asyncIterator]() {
      return this._itState || (this._itState = {q: []}), this._closed === !0 ? this.pushIt({
        value: null,
        done: !0
      }) : this._closed !== !1 && this.pushIt(this._closed), {
        next: () => {
          let e = this._itState;
          B(e, "bad state"), B(!e.p, "iterator contract broken");
          let r = e.q.shift();
          return r ? "value" in r ? Promise.resolve(r) : Promise.reject(r) : (e.p = new it, e.p.promise)
        }
      }
    }

    pushIt(e) {
      let r = this._itState;
      if (r) if (r.p) {
        const n = r.p;
        B(n.state == Ne.PENDING, "iterator contract broken"), "value" in e ? n.resolve(e) : n.reject(e), delete r.p
      } else r.q.push(e)
    }
  }

  var uw = globalThis && globalThis.__awaiter || function (t, e, r, n) {
    function i(o) {
      return o instanceof r ? o : new r(function (a) {
        a(o)
      })
    }

    return new (r || (r = Promise))(function (o, a) {
      function s(c) {
        try {
          f(n.next(c))
        } catch (l) {
          a(l)
        }
      }

      function u(c) {
        try {
          f(n.throw(c))
        } catch (l) {
          a(l)
        }
      }

      function f(c) {
        c.done ? o(c.value) : i(c.value).then(s, u)
      }

      f((n = n.apply(t, e || [])).next())
    })
  };

  class ga {
    constructor(e, r, n, i, o, a, s) {
      this.method = e, this.requestHeaders = r, this.request = n, this.headers = i, this.response = o, this.status = a, this.trailers = s
    }

    then(e, r) {
      return this.promiseFinished().then(n => e ? Promise.resolve(e(n)) : n, n => r ? Promise.resolve(r(n)) : Promise.reject(n))
    }

    promiseFinished() {
      return uw(this, void 0, void 0, function* () {
        let [e, r, n, i] = yield Promise.all([this.headers, this.response, this.status, this.trailers]);
        return {
          method: this.method,
          requestHeaders: this.requestHeaders,
          request: this.request,
          headers: e,
          response: r,
          status: n,
          trailers: i
        }
      })
    }
  }

  var fw = globalThis && globalThis.__awaiter || function (t, e, r, n) {
    function i(o) {
      return o instanceof r ? o : new r(function (a) {
        a(o)
      })
    }

    return new (r || (r = Promise))(function (o, a) {
      function s(c) {
        try {
          f(n.next(c))
        } catch (l) {
          a(l)
        }
      }

      function u(c) {
        try {
          f(n.throw(c))
        } catch (l) {
          a(l)
        }
      }

      function f(c) {
        c.done ? o(c.value) : i(c.value).then(s, u)
      }

      f((n = n.apply(t, e || [])).next())
    })
  };

  class _a {
    constructor(e, r, n, i, o, a, s) {
      this.method = e, this.requestHeaders = r, this.request = n, this.headers = i, this.responses = o, this.status = a, this.trailers = s
    }

    then(e, r) {
      return this.promiseFinished().then(n => e ? Promise.resolve(e(n)) : n, n => r ? Promise.resolve(r(n)) : Promise.reject(n))
    }

    promiseFinished() {
      return fw(this, void 0, void 0, function* () {
        let [e, r, n] = yield Promise.all([this.headers, this.status, this.trailers]);
        return {method: this.method, requestHeaders: this.requestHeaders, request: this.request, headers: e, status: r, trailers: n}
      })
    }
  }

  var cw = globalThis && globalThis.__awaiter || function (t, e, r, n) {
    function i(o) {
      return o instanceof r ? o : new r(function (a) {
        a(o)
      })
    }

    return new (r || (r = Promise))(function (o, a) {
      function s(c) {
        try {
          f(n.next(c))
        } catch (l) {
          a(l)
        }
      }

      function u(c) {
        try {
          f(n.throw(c))
        } catch (l) {
          a(l)
        }
      }

      function f(c) {
        c.done ? o(c.value) : i(c.value).then(s, u)
      }

      f((n = n.apply(t, e || [])).next())
    })
  };

  class Hl {
    constructor(e, r, n, i, o, a, s) {
      this.method = e, this.requestHeaders = r, this.requests = n, this.headers = i, this.response = o, this.status = a, this.trailers = s
    }

    then(e, r) {
      return this.promiseFinished().then(n => e ? Promise.resolve(e(n)) : n, n => r ? Promise.resolve(r(n)) : Promise.reject(n))
    }

    promiseFinished() {
      return cw(this, void 0, void 0, function* () {
        let [e, r, n, i] = yield Promise.all([this.headers, this.response, this.status, this.trailers]);
        return {method: this.method, requestHeaders: this.requestHeaders, headers: e, response: r, status: n, trailers: i}
      })
    }
  }

  var lw = globalThis && globalThis.__awaiter || function (t, e, r, n) {
    function i(o) {
      return o instanceof r ? o : new r(function (a) {
        a(o)
      })
    }

    return new (r || (r = Promise))(function (o, a) {
      function s(c) {
        try {
          f(n.next(c))
        } catch (l) {
          a(l)
        }
      }

      function u(c) {
        try {
          f(n.throw(c))
        } catch (l) {
          a(l)
        }
      }

      function f(c) {
        c.done ? o(c.value) : i(c.value).then(s, u)
      }

      f((n = n.apply(t, e || [])).next())
    })
  };

  class zl {
    constructor(e, r, n, i, o, a, s) {
      this.method = e, this.requestHeaders = r, this.requests = n, this.headers = i, this.responses = o, this.status = a, this.trailers = s
    }

    then(e, r) {
      return this.promiseFinished().then(n => e ? Promise.resolve(e(n)) : n, n => r ? Promise.resolve(r(n)) : Promise.reject(n))
    }

    promiseFinished() {
      return lw(this, void 0, void 0, function* () {
        let [e, r, n] = yield Promise.all([this.headers, this.status, this.trailers]);
        return {method: this.method, requestHeaders: this.requestHeaders, headers: e, status: r, trailers: n}
      })
    }
  }

  var hw = globalThis && globalThis.__awaiter || function (t, e, r, n) {
    function i(o) {
      return o instanceof r ? o : new r(function (a) {
        a(o)
      })
    }

    return new (r || (r = Promise))(function (o, a) {
      function s(c) {
        try {
          f(n.next(c))
        } catch (l) {
          a(l)
        }
      }

      function u(c) {
        try {
          f(n.throw(c))
        } catch (l) {
          a(l)
        }
      }

      function f(c) {
        c.done ? o(c.value) : i(c.value).then(s, u)
      }

      f((n = n.apply(t, e || [])).next())
    })
  };

  class yt {
    constructor(e) {
      this.suppressUncaughtRejections = !0, this.headerDelay = 10, this.responseDelay = 50, this.betweenResponseDelay = 10, this.afterResponseDelay = 10, this.data = e ?? {}
    }

    get sentMessages() {
      return this.lastInput instanceof mi ? this.lastInput.sent : typeof this.lastInput == "object" ? [this.lastInput.single] : []
    }

    get sendComplete() {
      return this.lastInput instanceof mi ? this.lastInput.completed : typeof this.lastInput == "object"
    }

    promiseHeaders() {
      var e;
      const r = (e = this.data.headers) !== null && e !== void 0 ? e : yt.defaultHeaders;
      return r instanceof M ? Promise.reject(r) : Promise.resolve(r)
    }

    promiseSingleResponse(e) {
      if (this.data.response instanceof M) return Promise.reject(this.data.response);
      let r;
      return Array.isArray(this.data.response) ? (B(this.data.response.length > 0), r = this.data.response[0]) : this.data.response !== void 0 ? r = this.data.response : r = e.O.create(), B(e.O.is(r)), Promise.resolve(r)
    }

    streamResponses(e, r, n) {
      return hw(this, void 0, void 0, function* () {
        const i = [];
        if (this.data.response === void 0) i.push(e.O.create()); else if (Array.isArray(this.data.response)) for (let o of this.data.response) B(e.O.is(o)), i.push(o); else this.data.response instanceof M || (B(e.O.is(this.data.response)), i.push(this.data.response));
        try {
          yield oe(this.responseDelay, n)(void 0)
        } catch (o) {
          r.notifyError(o);
          return
        }
        if (this.data.response instanceof M) {
          r.notifyError(this.data.response);
          return
        }
        for (let o of i) {
          r.notifyMessage(o);
          try {
            yield oe(this.betweenResponseDelay, n)(void 0)
          } catch (a) {
            r.notifyError(a);
            return
          }
        }
        if (this.data.status instanceof M) {
          r.notifyError(this.data.status);
          return
        }
        if (this.data.trailers instanceof M) {
          r.notifyError(this.data.trailers);
          return
        }
        r.notifyComplete()
      })
    }

    promiseStatus() {
      var e;
      const r = (e = this.data.status) !== null && e !== void 0 ? e : yt.defaultStatus;
      return r instanceof M ? Promise.reject(r) : Promise.resolve(r)
    }

    promiseTrailers() {
      var e;
      const r = (e = this.data.trailers) !== null && e !== void 0 ? e : yt.defaultTrailers;
      return r instanceof M ? Promise.reject(r) : Promise.resolve(r)
    }

    maybeSuppressUncaught(...e) {
      if (this.suppressUncaughtRejections) for (let r of e) r.catch(() => {
      })
    }

    mergeOptions(e) {
      return ba({}, e)
    }

    unary(e, r, n) {
      var i;
      const o = (i = n.meta) !== null && i !== void 0 ? i : {}, a = this.promiseHeaders().then(oe(this.headerDelay, n.abort)),
        s = a.catch(c => {
        }).then(oe(this.responseDelay, n.abort)).then(c => this.promiseSingleResponse(e)), u = s.catch(c => {
        }).then(oe(this.afterResponseDelay, n.abort)).then(c => this.promiseStatus()), f = s.catch(c => {
        }).then(oe(this.afterResponseDelay, n.abort)).then(c => this.promiseTrailers());
      return this.maybeSuppressUncaught(u, f), this.lastInput = {single: r}, new ga(e, o, r, a, s, u, f)
    }

    serverStreaming(e, r, n) {
      var i;
      const o = (i = n.meta) !== null && i !== void 0 ? i : {}, a = this.promiseHeaders().then(oe(this.headerDelay, n.abort)), s = new yi,
        u = a.then(oe(this.responseDelay, n.abort)).catch(() => {
        }).then(() => this.streamResponses(e, s, n.abort)).then(oe(this.afterResponseDelay, n.abort)),
        f = u.then(() => this.promiseStatus()), c = u.then(() => this.promiseTrailers());
      return this.maybeSuppressUncaught(f, c), this.lastInput = {single: r}, new _a(e, o, r, a, s, f, c)
    }

    clientStreaming(e, r) {
      var n;
      const i = (n = r.meta) !== null && n !== void 0 ? n : {}, o = this.promiseHeaders().then(oe(this.headerDelay, r.abort)),
        a = o.catch(f => {
        }).then(oe(this.responseDelay, r.abort)).then(f => this.promiseSingleResponse(e)), s = a.catch(f => {
        }).then(oe(this.afterResponseDelay, r.abort)).then(f => this.promiseStatus()), u = a.catch(f => {
        }).then(oe(this.afterResponseDelay, r.abort)).then(f => this.promiseTrailers());
      return this.maybeSuppressUncaught(s, u), this.lastInput = new mi(this.data, r.abort), new Hl(e, i, this.lastInput, o, a, s, u)
    }

    duplex(e, r) {
      var n;
      const i = (n = r.meta) !== null && n !== void 0 ? n : {}, o = this.promiseHeaders().then(oe(this.headerDelay, r.abort)), a = new yi,
        s = o.then(oe(this.responseDelay, r.abort)).catch(() => {
        }).then(() => this.streamResponses(e, a, r.abort)).then(oe(this.afterResponseDelay, r.abort)),
        u = s.then(() => this.promiseStatus()), f = s.then(() => this.promiseTrailers());
      return this.maybeSuppressUncaught(u, f), this.lastInput = new mi(this.data, r.abort), new zl(e, i, this.lastInput, o, a, u, f)
    }
  }

  yt.defaultHeaders = {responseHeader: "test"}, yt.defaultStatus = {
    code: "OK",
    detail: "all good"
  }, yt.defaultTrailers = {responseTrailer: "test"};

  function oe(t, e) {
    return r => new Promise((n, i) => {
      if (e?.aborted) i(new M("user cancel", "CANCELLED")); else {
        const o = setTimeout(() => n(r), t);
        e && e.addEventListener("abort", a => {
          clearTimeout(o), i(new M("user cancel", "CANCELLED"))
        })
      }
    })
  }

  class mi {
    constructor(e, r) {
      this._completed = !1, this._sent = [], this.data = e, this.abort = r
    }

    get sent() {
      return this._sent
    }

    get completed() {
      return this._completed
    }

    send(e) {
      if (this.data.inputMessage instanceof M) return Promise.reject(this.data.inputMessage);
      const r = this.data.inputMessage === void 0 ? 10 : this.data.inputMessage;
      return Promise.resolve(void 0).then(() => {
        this._sent.push(e)
      }).then(oe(r, this.abort))
    }

    complete() {
      if (this.data.inputComplete instanceof M) return Promise.reject(this.data.inputComplete);
      const e = this.data.inputComplete === void 0 ? 10 : this.data.inputComplete;
      return Promise.resolve(void 0).then(() => {
        this._completed = !0
      }).then(oe(e, this.abort))
    }
  }

  function rn(t, e, r, n, i) {
    var o, a, s, u;
    if (t == "unary") {
      let f = (c, l, h) => e.unary(c, l, h);
      for (const c of ((o = n.interceptors) !== null && o !== void 0 ? o : []).filter(l => l.interceptUnary).reverse()) {
        const l = f;
        f = (h, v, y) => c.interceptUnary(l, h, v, y)
      }
      return f(r, i, n)
    }
    if (t == "serverStreaming") {
      let f = (c, l, h) => e.serverStreaming(c, l, h);
      for (const c of ((a = n.interceptors) !== null && a !== void 0 ? a : []).filter(l => l.interceptServerStreaming).reverse()) {
        const l = f;
        f = (h, v, y) => c.interceptServerStreaming(l, h, v, y)
      }
      return f(r, i, n)
    }
    if (t == "clientStreaming") {
      let f = (c, l) => e.clientStreaming(c, l);
      for (const c of ((s = n.interceptors) !== null && s !== void 0 ? s : []).filter(l => l.interceptClientStreaming).reverse()) {
        const l = f;
        f = (h, v) => c.interceptClientStreaming(l, h, v)
      }
      return f(r, n)
    }
    if (t == "duplex") {
      let f = (c, l) => e.duplex(c, l);
      for (const c of ((u = n.interceptors) !== null && u !== void 0 ? u : []).filter(l => l.interceptDuplex).reverse()) {
        const l = f;
        f = (h, v) => c.interceptDuplex(l, h, v)
      }
      return f(r, n)
    }
    Zf(t)
  }

  function pw(t, e, r, n) {
    return rn("unary", t, e, n, r)
  }

  function vw(t, e, r, n) {
    return rn("serverStreaming", t, e, n, r)
  }

  function dw(t, e, r) {
    return rn("clientStreaming", t, e, r)
  }

  function yw(t, e, r) {
    return rn("duplex", t, e, r)
  }

  class mw {
    constructor(e, r, n, i, o = {code: "OK", detail: ""}) {
      this._cancelled = !1, this._listeners = [], this.method = e, this.headers = r, this.deadline = n, this.trailers = {}, this._sendRH = i, this.status = o
    }

    notifyCancelled() {
      if (!this._cancelled) {
        this._cancelled = !0;
        for (let e of this._listeners) e()
      }
    }

    sendResponseHeaders(e) {
      this._sendRH(e)
    }

    get cancelled() {
      return this._cancelled
    }

    onCancel(e) {
      const r = this._listeners;
      return r.push(e), () => {
        let n = r.indexOf(e);
        n >= 0 && r.splice(n, 1)
      }
    }
  }

  const bw = Object.freeze(Object.defineProperty({
    __proto__: null,
    ClientStreamingCall: Hl,
    Deferred: it,
    get DeferredState() {
      return Ne
    },
    DuplexStreamingCall: zl,
    RpcError: M,
    RpcOutputStreamController: yi,
    ServerCallContextController: mw,
    ServerStreamingCall: _a,
    ServiceType: sw,
    TestTransport: yt,
    UnaryCall: ga,
    mergeRpcOptions: ba,
    readMethodOption: ow,
    readMethodOptions: iw,
    readServiceOption: aw,
    stackClientStreamingInterceptors: dw,
    stackDuplexStreamingInterceptors: yw,
    stackIntercept: rn,
    stackServerStreamingInterceptors: vw,
    stackUnaryInterceptors: pw
  }, Symbol.toStringTag, {value: "Module"}));
  var D;
  (function (t) {
    t[t.OK = 0] = "OK", t[t.CANCELLED = 1] = "CANCELLED", t[t.UNKNOWN = 2] = "UNKNOWN", t[t.INVALID_ARGUMENT = 3] = "INVALID_ARGUMENT", t[t.DEADLINE_EXCEEDED = 4] = "DEADLINE_EXCEEDED", t[t.NOT_FOUND = 5] = "NOT_FOUND", t[t.ALREADY_EXISTS = 6] = "ALREADY_EXISTS", t[t.PERMISSION_DENIED = 7] = "PERMISSION_DENIED", t[t.UNAUTHENTICATED = 16] = "UNAUTHENTICATED", t[t.RESOURCE_EXHAUSTED = 8] = "RESOURCE_EXHAUSTED", t[t.FAILED_PRECONDITION = 9] = "FAILED_PRECONDITION", t[t.ABORTED = 10] = "ABORTED", t[t.OUT_OF_RANGE = 11] = "OUT_OF_RANGE", t[t.UNIMPLEMENTED = 12] = "UNIMPLEMENTED", t[t.INTERNAL = 13] = "INTERNAL", t[t.UNAVAILABLE = 14] = "UNAVAILABLE", t[t.DATA_LOSS = 15] = "DATA_LOSS"
  })(D || (D = {}));
  var gw = globalThis && globalThis.__awaiter || function (t, e, r, n) {
    function i(o) {
      return o instanceof r ? o : new r(function (a) {
        a(o)
      })
    }

    return new (r || (r = Promise))(function (o, a) {
      function s(c) {
        try {
          f(n.next(c))
        } catch (l) {
          a(l)
        }
      }

      function u(c) {
        try {
          f(n.throw(c))
        } catch (l) {
          a(l)
        }
      }

      function f(c) {
        c.done ? o(c.value) : i(c.value).then(s, u)
      }

      f((n = n.apply(t, e || [])).next())
    })
  };

  function Xl(t, e, r, n, i) {
    if (n) for (let [o, a] of Object.entries(n)) if (typeof a == "string") t.append(o, a); else for (let s of a) t.append(o, s);
    if (t.set("Content-Type", e === "text" ? "application/grpc-web-text" : "application/grpc-web+proto"), e == "text" && t.set("Accept", "application/grpc-web-text"), t.set("X-Grpc-Web", "1"), i && t.set("X-User-Agent", i), typeof r == "number") {
      if (r <= 0) throw new M(`timeout ${r} ms exceeded`, D[D.DEADLINE_EXCEEDED]);
      t.set("grpc-timeout", `${r}m`)
    } else if (r) {
      const o = r.getTime(), a = Date.now();
      if (o <= a) throw new M(`deadline ${r} exceeded`, D[D.DEADLINE_EXCEEDED]);
      t.set("grpc-timeout", `${o - a}m`)
    }
    return t
  }

  function Jl(t, e) {
    let r = new Uint8Array(5 + t.length);
    r[0] = Le.DATA;
    for (let n = t.length, i = 4; i > 0; i--) r[i] = n % 256, n >>>= 8;
    return r.set(t, 5), e === "binary" ? r : jo(r)
  }

  function wa(t, e, r) {
    if (arguments.length === 1) {
      let u = t, f;
      try {
        f = u.type
      } catch {
      }
      switch (f) {
        case"error":
        case"opaque":
        case"opaqueredirect":
          throw new M(`fetch response type ${u.type}`, D[D.UNKNOWN])
      }
      return wa(Ew(u.headers), u.status, u.statusText)
    }
    let n = t, i = e >= 200 && e < 300, o = th(n), [a, s] = eh(n);
    return (a === void 0 || a === D.OK) && !i && (a = Sw(e), s = r), [a, s, o]
  }

  function Yl(t) {
    let e = Ow(t), [r, n] = eh(e), i = th(e);
    return [r ?? D.OK, n, i]
  }

  var Le;
  (function (t) {
    t[t.DATA = 0] = "DATA", t[t.TRAILER = 128] = "TRAILER"
  })(Le || (Le = {}));

  function Zl(t, e, r) {
    return gw(this, void 0, void 0, function* () {
      let n, i = "", o = new Uint8Array(0), a = ww(e);
      if (_w(t)) {
        let s = t.getReader();
        n = {next: () => s.read()}
      } else n = t[Symbol.asyncIterator]();
      for (; ;) {
        let s = yield n.next();
        if (s.value !== void 0) {
          if (a === "text") {
            for (let f = 0; f < s.value.length; f++) i += String.fromCharCode(s.value[f]);
            let u = i.length - i.length % 4;
            if (u === 0) continue;
            o = Ql(o, Ro(i.substring(0, u))), i = i.substring(u)
          } else o = Ql(o, s.value);
          for (; o.length >= 5 && o[0] === Le.DATA;) {
            let u = 0;
            for (let f = 1; f < 5; f++) u = (u << 8) + o[f];
            if (o.length - 5 >= u) r(Le.DATA, o.subarray(5, 5 + u)), o = o.subarray(5 + u); else break
          }
        }
        if (s.done) {
          if (o.length === 0) break;
          if (o[0] !== Le.TRAILER || o.length < 5) throw new M("premature EOF", D[D.DATA_LOSS]);
          r(Le.TRAILER, o.subarray(5));
          break
        }
      }
    })
  }

  const _w = t => typeof t.getReader == "function";

  function Ql(t, e) {
    let r = new Uint8Array(t.length + e.length);
    return r.set(t), r.set(e, t.length), r
  }

  function ww(t) {
    switch (t) {
      case"application/grpc-web-text":
      case"application/grpc-web-text+proto":
        return "text";
      case"application/grpc-web":
      case"application/grpc-web+proto":
        return "binary";
      case void 0:
      case null:
        throw new M("missing response content type", D[D.INTERNAL]);
      default:
        throw new M("unexpected response content type: " + t, D[D.INTERNAL])
    }
  }

  function eh(t) {
    let e, r, n = t["grpc-message"];
    if (n !== void 0) {
      if (Array.isArray(n)) return [D.INTERNAL, "invalid grpc-web message"];
      r = n
    }
    let i = t["grpc-status"];
    if (i !== void 0) {
      if (Array.isArray(i)) return [D.INTERNAL, "invalid grpc-web status"];
      if (e = parseInt(i, 10), D[e] === void 0) return [D.INTERNAL, "invalid grpc-web status"]
    }
    return [e, r]
  }

  function th(t) {
    let e = {};
    for (let [r, n] of Object.entries(t)) switch (r) {
      case"grpc-message":
      case"grpc-status":
      case"content-type":
        break;
      default:
        e[r] = n
    }
    return e
  }

  function Ow(t) {
    let e = {};
    for (let r of String.fromCharCode.apply(String, t).trim().split(`\r
`)) {
      if (r == "") continue;
      let [n, ...i] = r.split(":");
      const o = i.join(":").trim();
      n = n.trim();
      let a = e[n];
      typeof a == "string" ? e[n] = [a, o] : Array.isArray(a) ? a.push(o) : e[n] = o
    }
    return e
  }

  function Ew(t) {
    let e = {};
    return t.forEach((r, n) => {
      let i = e[n];
      typeof i == "string" ? e[n] = [i, r] : Array.isArray(i) ? i.push(r) : e[n] = r
    }), e
  }

  function Sw(t) {
    switch (t) {
      case 200:
        return D.OK;
      case 400:
        return D.INVALID_ARGUMENT;
      case 401:
        return D.UNAUTHENTICATED;
      case 403:
        return D.PERMISSION_DENIED;
      case 404:
        return D.NOT_FOUND;
      case 409:
        return D.ABORTED;
      case 412:
        return D.FAILED_PRECONDITION;
      case 429:
        return D.RESOURCE_EXHAUSTED;
      case 499:
        return D.CANCELLED;
      case 500:
        return D.UNKNOWN;
      case 501:
        return D.UNIMPLEMENTED;
      case 503:
        return D.UNAVAILABLE;
      case 504:
        return D.DEADLINE_EXCEEDED;
      default:
        return D.UNKNOWN
    }
  }

  class Aw {
    constructor(e) {
      this.defaultOptions = e
    }

    mergeOptions(e) {
      return ba(this.defaultOptions, e)
    }

    makeUrl(e, r) {
      let n = r.baseUrl;
      return n.endsWith("/") && (n = n.substring(0, n.length - 1)), `${n}/${e.service.typeName}/${e.name}`
    }

    clientStreaming(e) {
      const r = new M("Client streaming is not supported by grpc-web", D[D.UNIMPLEMENTED]);
      throw r.methodName = e.name, r.serviceName = e.service.typeName, r
    }

    duplex(e) {
      const r = new M("Duplex streaming is not supported by grpc-web", D[D.UNIMPLEMENTED]);
      throw r.methodName = e.name, r.serviceName = e.service.typeName, r
    }

    serverStreaming(e, r, n) {
      var i, o, a, s;
      let u = n, f = (i = u.format) !== null && i !== void 0 ? i : "text", c = (o = u.fetchInit) !== null && o !== void 0 ? o : {},
        l = this.makeUrl(e, u), h = e.I.toBinary(r, u.binaryOptions), v = new it, y = new yi, b = !0, d, m = new it, w, _ = new it;
      return globalThis.fetch(l, Object.assign(Object.assign({}, c), {
        method: "POST",
        headers: Xl(new globalThis.Headers, f, u.timeout, u.meta),
        body: Jl(h, f),
        signal: (a = n.abort) !== null && a !== void 0 ? a : null
      })).then(g => {
        let [E, N, R] = wa(g);
        if (v.resolve(R), E != null && E !== D.OK) throw new M(N ?? D[E], D[E], R);
        return E != null && (d = {code: D[E], detail: N ?? D[E]}), g
      }).then(g => {
        if (!g.body) throw new M("missing response body", D[D.INTERNAL]);
        return Zl(g.body, g.headers.get("content-type"), (E, N) => {
          switch (E) {
            case Le.DATA:
              y.notifyMessage(e.O.fromBinary(N, u.binaryOptions)), b = !1;
              break;
            case Le.TRAILER:
              let R, V;
              [R, V, w] = Yl(N), d = {code: D[R], detail: V ?? D[R]};
              break
          }
        })
      }).then(() => {
        if (!w && !b) throw new M("missing trailers", D[D.DATA_LOSS]);
        if (!d) throw new M("missing status", D[D.INTERNAL]);
        if (d.code !== "OK") throw new M(d.detail, d.code, w);
        y.notifyComplete(), m.resolve(d), _.resolve(w || {})
      }).catch(g => {
        let E;
        g instanceof M ? E = g : g instanceof Error && g.name === "AbortError" ? E = new M(g.message, D[D.CANCELLED]) : E = new M(g instanceof Error ? g.message : "" + g, D[D.INTERNAL]), E.methodName = e.name, E.serviceName = e.service.typeName, v.rejectPending(E), y.notifyError(E), m.rejectPending(E), _.rejectPending(E)
      }), new _a(e, (s = u.meta) !== null && s !== void 0 ? s : {}, r, v.promise, y, m.promise, _.promise)
    }

    unary(e, r, n) {
      var i, o, a, s;
      let u = n, f = (i = u.format) !== null && i !== void 0 ? i : "text", c = (o = u.fetchInit) !== null && o !== void 0 ? o : {},
        l = this.makeUrl(e, u), h = e.I.toBinary(r, u.binaryOptions), v = new it, y, b = new it, d, m = new it, w, _ = new it;
      return globalThis.fetch(l, Object.assign(Object.assign({}, c), {
        method: "POST",
        headers: Xl(new globalThis.Headers, f, u.timeout, u.meta),
        body: Jl(h, f),
        signal: (a = n.abort) !== null && a !== void 0 ? a : null
      })).then(g => {
        let [E, N, R] = wa(g);
        if (v.resolve(R), E != null && E !== D.OK) throw new M(N ?? D[E], D[E], R);
        return E != null && (d = {code: D[E], detail: N ?? D[E]}), g
      }).then(g => {
        if (!g.body) throw new M("missing response body", D[D.INTERNAL]);
        return Zl(g.body, g.headers.get("content-type"), (E, N) => {
          switch (E) {
            case Le.DATA:
              if (y) throw new M("unary call received 2nd message", D[D.DATA_LOSS]);
              y = e.O.fromBinary(N, u.binaryOptions);
              break;
            case Le.TRAILER:
              let R, V;
              [R, V, w] = Yl(N), d = {code: D[R], detail: V ?? D[R]};
              break
          }
        })
      }).then(() => {
        if (!w && y) throw new M("missing trailers", D[D.DATA_LOSS]);
        if (!d) throw new M("missing status", D[D.INTERNAL]);
        if (!y && d.code === "OK") throw new M("expected error status", D[D.DATA_LOSS]);
        if (!y) throw new M(d.detail, d.code, w);
        if (b.resolve(y), d.code !== "OK") throw new M(d.detail, d.code, w);
        m.resolve(d), _.resolve(w || {})
      }).catch(g => {
        let E;
        g instanceof M ? E = g : g instanceof Error && g.name === "AbortError" ? E = new M(g.message, D[D.CANCELLED]) : E = new M(g instanceof Error ? g.message : "" + g, D[D.INTERNAL]), E.methodName = e.name, E.serviceName = e.service.typeName, v.rejectPending(E), b.rejectPending(E), m.rejectPending(E), _.rejectPending(E)
      }), new ga(e, (s = u.meta) !== null && s !== void 0 ? s : {}, r, v.promise, b.promise, m.promise, _.promise)
    }
  }

  class Nw {
    constructor(e, r, n) {
      this.tokenGetter = n, this.globalOperators = [Iw()];
      const i = {
        interceptUnary(a, s, u, f) {
          return f.meta = f.meta ?? {}, f.meta.Authorization = "Bearer " + n.val(), a(s, u, f)
        }
      }, o = new Aw({baseUrl: e, interceptors: [i]});
      this.service = new r(o)
    }

    sendRequest(e, r, n = !0) {
      const i = [...this.serviceOperators ?? [], ...this.globalOperators ?? []], o = r || {}, a = () => e.bind(this.service)(o),
        s = Tr(() => Pn(a())).pipe(we(f => f.then()), et(f => f.response));
      return n ? s.pipe(...i) : s
    }
  }

  function Iw() {
    const r = ["UNKNOWN", "INTERNAL"];
    return En(Vf({count: 2, delay: n => n instanceof M && r.includes(n.code) ? ut(1e3) : ho(() => n), resetOnSuccess: !0}))
  }

  class Tw {
    constructor(e) {
      this.unlisteners = new Map, this.name = e.name, this.transport = e.transport, this.events = new e.events(this), this.actions = new e.actions(this)
    }

    destroy() {
      this.unlisteners.forEach(e => {
        e instanceof se ? e.unsubscribe() : e()
      }), this.unlisteners.clear()
    }
  }

  class xw {
    constructor(e) {
      if (this.parent = e, !e.events) throw new Error(`${e.name}.events is not defined.`)
    }
  }

  class Dw {
    constructor(e) {
      this.parent = e, this.onError$ = new K, this.onError = Po(this.onError$)
    }
  }

  var rh = Object.prototype.toString, nh = function (e) {
    var r = rh.call(e), n = r === "[object Arguments]";
    return n || (n = r !== "[object Array]" && e !== null && typeof e == "object" && typeof e.length == "number" && e.length >= 0 && rh.call(e.callee) === "[object Function]"), n
  }, Oa, ih;

  function Pw() {
    if (ih) return Oa;
    ih = 1;
    var t;
    if (!Object.keys) {
      var e = Object.prototype.hasOwnProperty, r = Object.prototype.toString, n = nh, i = Object.prototype.propertyIsEnumerable,
        o = !i.call({toString: null}, "toString"), a = i.call(function () {
        }, "prototype"),
        s = ["toString", "toLocaleString", "valueOf", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "constructor"],
        u = function (h) {
          var v = h.constructor;
          return v && v.prototype === h
        }, f = {
          $applicationCache: !0,
          $console: !0,
          $external: !0,
          $frame: !0,
          $frameElement: !0,
          $frames: !0,
          $innerHeight: !0,
          $innerWidth: !0,
          $onmozfullscreenchange: !0,
          $onmozfullscreenerror: !0,
          $outerHeight: !0,
          $outerWidth: !0,
          $pageXOffset: !0,
          $pageYOffset: !0,
          $parent: !0,
          $scrollLeft: !0,
          $scrollTop: !0,
          $scrollX: !0,
          $scrollY: !0,
          $self: !0,
          $webkitIndexedDB: !0,
          $webkitStorageInfo: !0,
          $window: !0
        }, c = function () {
          if (typeof window > "u") return !1;
          for (var h in window) try {
            if (!f["$" + h] && e.call(window, h) && window[h] !== null && typeof window[h] == "object") try {
              u(window[h])
            } catch {
              return !0
            }
          } catch {
            return !0
          }
          return !1
        }(), l = function (h) {
          if (typeof window > "u" || !c) return u(h);
          try {
            return u(h)
          } catch {
            return !1
          }
        };
      t = function (v) {
        var y = v !== null && typeof v == "object", b = r.call(v) === "[object Function]", d = n(v),
          m = y && r.call(v) === "[object String]", w = [];
        if (!y && !b && !d) throw new TypeError("Object.keys called on a non-object");
        var _ = a && b;
        if (m && v.length > 0 && !e.call(v, 0)) for (var g = 0; g < v.length; ++g) w.push(String(g));
        if (d && v.length > 0) for (var E = 0; E < v.length; ++E) w.push(String(E)); else for (var N in v) !(_ && N === "prototype") && e.call(v, N) && w.push(String(N));
        if (o) for (var R = l(v), V = 0; V < s.length; ++V) !(R && s[V] === "constructor") && e.call(v, s[V]) && w.push(s[V]);
        return w
      }
    }
    return Oa = t, Oa
  }

  var $w = Array.prototype.slice, Rw = nh, oh = Object.keys, bi = oh ? function (e) {
    return oh(e)
  } : Pw(), ah = Object.keys;
  bi.shim = function () {
    if (Object.keys) {
      var e = function () {
        var r = Object.keys(arguments);
        return r && r.length === arguments.length
      }(1, 2);
      e || (Object.keys = function (n) {
        return Rw(n) ? ah($w.call(n)) : ah(n)
      })
    } else Object.keys = bi;
    return Object.keys || bi
  };
  var Ea = bi, gi = function () {
      if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function") return !1;
      if (typeof Symbol.iterator == "symbol") return !0;
      var e = {}, r = Symbol("test"), n = Object(r);
      if (typeof r == "string" || Object.prototype.toString.call(r) !== "[object Symbol]" || Object.prototype.toString.call(n) !== "[object Symbol]") return !1;
      var i = 42;
      e[r] = i;
      for (r in e) return !1;
      if (typeof Object.keys == "function" && Object.keys(e).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(e).length !== 0) return !1;
      var o = Object.getOwnPropertySymbols(e);
      if (o.length !== 1 || o[0] !== r || !Object.prototype.propertyIsEnumerable.call(e, r)) return !1;
      if (typeof Object.getOwnPropertyDescriptor == "function") {
        var a = Object.getOwnPropertyDescriptor(e, r);
        if (a.value !== i || a.enumerable !== !0) return !1
      }
      return !0
    }, sh = typeof Symbol < "u" && Symbol, jw = gi, Sa = function () {
      return typeof sh != "function" || typeof Symbol != "function" || typeof sh("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : jw()
    }, uh = {foo: {}}, Vw = Object, Cw = function () {
      return {__proto__: uh}.foo === uh.foo && !({__proto__: null} instanceof Vw)
    }, Bw = "Function.prototype.bind called on incompatible ", Aa = Array.prototype.slice, Mw = Object.prototype.toString,
    Fw = "[object Function]", Lw = function (e) {
      var r = this;
      if (typeof r != "function" || Mw.call(r) !== Fw) throw new TypeError(Bw + r);
      for (var n = Aa.call(arguments, 1), i, o = function () {
        if (this instanceof i) {
          var c = r.apply(this, n.concat(Aa.call(arguments)));
          return Object(c) === c ? c : this
        } else return r.apply(e, n.concat(Aa.call(arguments)))
      }, a = Math.max(0, r.length - n.length), s = [], u = 0; u < a; u++) s.push("$" + u);
      if (i = Function("binder", "return function (" + s.join(",") + "){ return binder.apply(this,arguments); }")(o), r.prototype) {
        var f = function () {
        };
        f.prototype = r.prototype, i.prototype = new f, f.prototype = null
      }
      return i
    }, kw = Lw, Na = Function.prototype.bind || kw, Uw = Na, fh = Uw.call(Function.call, Object.prototype.hasOwnProperty), L,
    ur = SyntaxError, ch = Function, fr = TypeError, Ia = function (t) {
      try {
        return ch('"use strict"; return (' + t + ").constructor;")()
      } catch {
      }
    }, Ct = Object.getOwnPropertyDescriptor;
  if (Ct) try {
    Ct({}, "")
  } catch {
    Ct = null
  }
  var Ta = function () {
    throw new fr
  }, qw = Ct ? function () {
    try {
      return arguments.callee, Ta
    } catch {
      try {
        return Ct(arguments, "callee").get
      } catch {
        return Ta
      }
    }
  }() : Ta, cr = Sa(), Ww = Cw(), ae = Object.getPrototypeOf || (Ww ? function (t) {
    return t.__proto__
  } : null), lr = {}, Gw = typeof Uint8Array > "u" || !ae ? L : ae(Uint8Array), Bt = {
    "%AggregateError%": typeof AggregateError > "u" ? L : AggregateError,
    "%Array%": Array,
    "%ArrayBuffer%": typeof ArrayBuffer > "u" ? L : ArrayBuffer,
    "%ArrayIteratorPrototype%": cr && ae ? ae([][Symbol.iterator]()) : L,
    "%AsyncFromSyncIteratorPrototype%": L,
    "%AsyncFunction%": lr,
    "%AsyncGenerator%": lr,
    "%AsyncGeneratorFunction%": lr,
    "%AsyncIteratorPrototype%": lr,
    "%Atomics%": typeof Atomics > "u" ? L : Atomics,
    "%BigInt%": typeof BigInt > "u" ? L : BigInt,
    "%BigInt64Array%": typeof BigInt64Array > "u" ? L : BigInt64Array,
    "%BigUint64Array%": typeof BigUint64Array > "u" ? L : BigUint64Array,
    "%Boolean%": Boolean,
    "%DataView%": typeof DataView > "u" ? L : DataView,
    "%Date%": Date,
    "%decodeURI%": decodeURI,
    "%decodeURIComponent%": decodeURIComponent,
    "%encodeURI%": encodeURI,
    "%encodeURIComponent%": encodeURIComponent,
    "%Error%": Error,
    "%eval%": eval,
    "%EvalError%": EvalError,
    "%Float32Array%": typeof Float32Array > "u" ? L : Float32Array,
    "%Float64Array%": typeof Float64Array > "u" ? L : Float64Array,
    "%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? L : FinalizationRegistry,
    "%Function%": ch,
    "%GeneratorFunction%": lr,
    "%Int8Array%": typeof Int8Array > "u" ? L : Int8Array,
    "%Int16Array%": typeof Int16Array > "u" ? L : Int16Array,
    "%Int32Array%": typeof Int32Array > "u" ? L : Int32Array,
    "%isFinite%": isFinite,
    "%isNaN%": isNaN,
    "%IteratorPrototype%": cr && ae ? ae(ae([][Symbol.iterator]())) : L,
    "%JSON%": typeof JSON == "object" ? JSON : L,
    "%Map%": typeof Map > "u" ? L : Map,
    "%MapIteratorPrototype%": typeof Map > "u" || !cr || !ae ? L : ae(new Map()[Symbol.iterator]()),
    "%Math%": Math,
    "%Number%": Number,
    "%Object%": Object,
    "%parseFloat%": parseFloat,
    "%parseInt%": parseInt,
    "%Promise%": typeof Promise > "u" ? L : Promise,
    "%Proxy%": typeof Proxy > "u" ? L : Proxy,
    "%RangeError%": RangeError,
    "%ReferenceError%": ReferenceError,
    "%Reflect%": typeof Reflect > "u" ? L : Reflect,
    "%RegExp%": RegExp,
    "%Set%": typeof Set > "u" ? L : Set,
    "%SetIteratorPrototype%": typeof Set > "u" || !cr || !ae ? L : ae(new Set()[Symbol.iterator]()),
    "%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? L : SharedArrayBuffer,
    "%String%": String,
    "%StringIteratorPrototype%": cr && ae ? ae(""[Symbol.iterator]()) : L,
    "%Symbol%": cr ? Symbol : L,
    "%SyntaxError%": ur,
    "%ThrowTypeError%": qw,
    "%TypedArray%": Gw,
    "%TypeError%": fr,
    "%Uint8Array%": typeof Uint8Array > "u" ? L : Uint8Array,
    "%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? L : Uint8ClampedArray,
    "%Uint16Array%": typeof Uint16Array > "u" ? L : Uint16Array,
    "%Uint32Array%": typeof Uint32Array > "u" ? L : Uint32Array,
    "%URIError%": URIError,
    "%WeakMap%": typeof WeakMap > "u" ? L : WeakMap,
    "%WeakRef%": typeof WeakRef > "u" ? L : WeakRef,
    "%WeakSet%": typeof WeakSet > "u" ? L : WeakSet
  };
  if (ae) try {
    null.error
  } catch (t) {
    var Kw = ae(ae(t));
    Bt["%Error.prototype%"] = Kw
  }
  var Hw = function t(e) {
      var r;
      if (e === "%AsyncFunction%") r = Ia("async function () {}"); else if (e === "%GeneratorFunction%") r = Ia("function* () {}"); else if (e === "%AsyncGeneratorFunction%") r = Ia("async function* () {}"); else if (e === "%AsyncGenerator%") {
        var n = t("%AsyncGeneratorFunction%");
        n && (r = n.prototype)
      } else if (e === "%AsyncIteratorPrototype%") {
        var i = t("%AsyncGenerator%");
        i && ae && (r = ae(i.prototype))
      }
      return Bt[e] = r, r
    }, lh = {
      "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
      "%ArrayPrototype%": ["Array", "prototype"],
      "%ArrayProto_entries%": ["Array", "prototype", "entries"],
      "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
      "%ArrayProto_keys%": ["Array", "prototype", "keys"],
      "%ArrayProto_values%": ["Array", "prototype", "values"],
      "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
      "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
      "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
      "%BooleanPrototype%": ["Boolean", "prototype"],
      "%DataViewPrototype%": ["DataView", "prototype"],
      "%DatePrototype%": ["Date", "prototype"],
      "%ErrorPrototype%": ["Error", "prototype"],
      "%EvalErrorPrototype%": ["EvalError", "prototype"],
      "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
      "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
      "%FunctionPrototype%": ["Function", "prototype"],
      "%Generator%": ["GeneratorFunction", "prototype"],
      "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
      "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
      "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
      "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
      "%JSONParse%": ["JSON", "parse"],
      "%JSONStringify%": ["JSON", "stringify"],
      "%MapPrototype%": ["Map", "prototype"],
      "%NumberPrototype%": ["Number", "prototype"],
      "%ObjectPrototype%": ["Object", "prototype"],
      "%ObjProto_toString%": ["Object", "prototype", "toString"],
      "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
      "%PromisePrototype%": ["Promise", "prototype"],
      "%PromiseProto_then%": ["Promise", "prototype", "then"],
      "%Promise_all%": ["Promise", "all"],
      "%Promise_reject%": ["Promise", "reject"],
      "%Promise_resolve%": ["Promise", "resolve"],
      "%RangeErrorPrototype%": ["RangeError", "prototype"],
      "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
      "%RegExpPrototype%": ["RegExp", "prototype"],
      "%SetPrototype%": ["Set", "prototype"],
      "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
      "%StringPrototype%": ["String", "prototype"],
      "%SymbolPrototype%": ["Symbol", "prototype"],
      "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
      "%TypedArrayPrototype%": ["TypedArray", "prototype"],
      "%TypeErrorPrototype%": ["TypeError", "prototype"],
      "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
      "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
      "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
      "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
      "%URIErrorPrototype%": ["URIError", "prototype"],
      "%WeakMapPrototype%": ["WeakMap", "prototype"],
      "%WeakSetPrototype%": ["WeakSet", "prototype"]
    }, nn = Na, _i = fh, zw = nn.call(Function.call, Array.prototype.concat), Xw = nn.call(Function.apply, Array.prototype.splice),
    hh = nn.call(Function.call, String.prototype.replace), wi = nn.call(Function.call, String.prototype.slice),
    Jw = nn.call(Function.call, RegExp.prototype.exec),
    Yw = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, Zw = /\\(\\)?/g,
    Qw = function (e) {
      var r = wi(e, 0, 1), n = wi(e, -1);
      if (r === "%" && n !== "%") throw new ur("invalid intrinsic syntax, expected closing `%`");
      if (n === "%" && r !== "%") throw new ur("invalid intrinsic syntax, expected opening `%`");
      var i = [];
      return hh(e, Yw, function (o, a, s, u) {
        i[i.length] = s ? hh(u, Zw, "$1") : a || o
      }), i
    }, eO = function (e, r) {
      var n = e, i;
      if (_i(lh, n) && (i = lh[n], n = "%" + i[0] + "%"), _i(Bt, n)) {
        var o = Bt[n];
        if (o === lr && (o = Hw(n)), typeof o > "u" && !r) throw new fr("intrinsic " + e + " exists, but is not available. Please file an issue!");
        return {alias: i, name: n, value: o}
      }
      throw new ur("intrinsic " + e + " does not exist!")
    }, ze = function (e, r) {
      if (typeof e != "string" || e.length === 0) throw new fr("intrinsic name must be a non-empty string");
      if (arguments.length > 1 && typeof r != "boolean") throw new fr('"allowMissing" argument must be a boolean');
      if (Jw(/^%?[^%]*%?$/, e) === null) throw new ur("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
      var n = Qw(e), i = n.length > 0 ? n[0] : "", o = eO("%" + i + "%", r), a = o.name, s = o.value, u = !1, f = o.alias;
      f && (i = f[0], Xw(n, zw([0, 1], f)));
      for (var c = 1, l = !0; c < n.length; c += 1) {
        var h = n[c], v = wi(h, 0, 1), y = wi(h, -1);
        if ((v === '"' || v === "'" || v === "`" || y === '"' || y === "'" || y === "`") && v !== y) throw new ur("property names with quotes must have matching quotes");
        if ((h === "constructor" || !l) && (u = !0), i += "." + h, a = "%" + i + "%", _i(Bt, a)) s = Bt[a]; else if (s != null) {
          if (!(h in s)) {
            if (!r) throw new fr("base intrinsic for " + e + " exists, but the property is not available.");
            return
          }
          if (Ct && c + 1 >= n.length) {
            var b = Ct(s, h);
            l = !!b, l && "get" in b && !("originalValue" in b.get) ? s = b.get : s = s[h]
          } else l = _i(s, h), s = s[h];
          l && !u && (Bt[a] = s)
        }
      }
      return s
    }, tO = ze, xa = tO("%Object.defineProperty%", !0), Da = function () {
      if (xa) try {
        return xa({}, "a", {value: 1}), !0
      } catch {
        return !1
      }
      return !1
    };
  Da.hasArrayLengthDefineBug = function () {
    if (!Da()) return null;
    try {
      return xa([], "length", {value: 1}).length !== 1
    } catch {
      return !0
    }
  };
  var rO = Da, nO = Ea, iO = typeof Symbol == "function" && typeof Symbol("foo") == "symbol", oO = Object.prototype.toString,
    aO = Array.prototype.concat, ph = Object.defineProperty, sO = function (t) {
      return typeof t == "function" && oO.call(t) === "[object Function]"
    }, uO = rO(), vh = ph && uO, fO = function (t, e, r, n) {
      if (e in t) {
        if (n === !0) {
          if (t[e] === r) return
        } else if (!sO(n) || !n()) return
      }
      vh ? ph(t, e, {configurable: !0, enumerable: !1, value: r, writable: !0}) : t[e] = r
    }, dh = function (t, e) {
      var r = arguments.length > 2 ? arguments[2] : {}, n = nO(e);
      iO && (n = aO.call(n, Object.getOwnPropertySymbols(e)));
      for (var i = 0; i < n.length; i += 1) fO(t, n[i], e[n[i]], r[n[i]])
    };
  dh.supportsDescriptors = !!vh;
  var Mt = dh, yh = {exports: {}};
  (function (t) {
    var e = Na, r = ze, n = r("%Function.prototype.apply%"), i = r("%Function.prototype.call%"),
      o = r("%Reflect.apply%", !0) || e.call(i, n), a = r("%Object.getOwnPropertyDescriptor%", !0), s = r("%Object.defineProperty%", !0),
      u = r("%Math.max%");
    if (s) try {
      s({}, "a", {value: 1})
    } catch {
      s = null
    }
    t.exports = function (l) {
      var h = o(e, i, arguments);
      if (a && s) {
        var v = a(h, "length");
        v.configurable && s(h, "length", {value: 1 + u(0, l.length - (arguments.length - 1))})
      }
      return h
    };
    var f = function () {
      return o(e, n, arguments)
    };
    s ? s(t.exports, "apply", {value: f}) : t.exports.apply = f
  })(yh);
  var on = yh.exports, mh = ze, bh = on, cO = bh(mh("String.prototype.indexOf")), Ie = function (e, r) {
      var n = mh(e, !!r);
      return typeof n == "function" && cO(e, ".prototype.") > -1 ? bh(n) : n
    }, lO = Ea, gh = gi(), _h = Ie, wh = Object, hO = _h("Array.prototype.push"), Oh = _h("Object.prototype.propertyIsEnumerable"),
    pO = gh ? Object.getOwnPropertySymbols : null, Eh = function (e, r) {
      if (e == null) throw new TypeError("target must be an object");
      var n = wh(e);
      if (arguments.length === 1) return n;
      for (var i = 1; i < arguments.length; ++i) {
        var o = wh(arguments[i]), a = lO(o), s = gh && (Object.getOwnPropertySymbols || pO);
        if (s) for (var u = s(o), f = 0; f < u.length; ++f) {
          var c = u[f];
          Oh(o, c) && hO(a, c)
        }
        for (var l = 0; l < a.length; ++l) {
          var h = a[l];
          if (Oh(o, h)) {
            var v = o[h];
            n[h] = v
          }
        }
      }
      return n
    }, Pa = Eh, vO = function () {
      if (!Object.assign) return !1;
      for (var t = "abcdefghijklmnopqrst", e = t.split(""), r = {}, n = 0; n < e.length; ++n) r[e[n]] = e[n];
      var i = Object.assign({}, r), o = "";
      for (var a in i) o += a;
      return t !== o
    }, dO = function () {
      if (!Object.assign || !Object.preventExtensions) return !1;
      var t = Object.preventExtensions({1: 2});
      try {
        Object.assign(t, "xy")
      } catch {
        return t[1] === "y"
      }
      return !1
    }, Sh = function () {
      return !Object.assign || vO() || dO() ? Pa : Object.assign
    }, yO = Mt, mO = Sh, bO = function () {
      var e = mO();
      return yO(Object, {assign: e}, {
        assign: function () {
          return Object.assign !== e
        }
      }), e
    }, gO = Mt, _O = on, wO = Eh, Ah = Sh, OO = bO, EO = _O.apply(Ah()), Nh = function (e, r) {
      return EO(Object, arguments)
    };
  gO(Nh, {getPolyfill: Ah, implementation: wO, shim: OO});
  var SO = Nh, Ih = {exports: {}}, an = function () {
    return typeof function () {
    }.name == "string"
  }, sn = Object.getOwnPropertyDescriptor;
  if (sn) try {
    sn([], "length")
  } catch {
    sn = null
  }
  an.functionsHaveConfigurableNames = function () {
    if (!an() || !sn) return !1;
    var e = sn(function () {
    }, "name");
    return !!e && !!e.configurable
  };
  var AO = Function.prototype.bind;
  an.boundFunctionsHaveNames = function () {
    return an() && typeof AO == "function" && function () {
    }.bind().name !== ""
  };
  var NO = an;
  (function (t) {
    var e = NO.functionsHaveConfigurableNames(), r = Object, n = TypeError;
    t.exports = function () {
      if (this != null && this !== r(this)) throw new n("RegExp.prototype.flags getter called on non-object");
      var o = "";
      return this.hasIndices && (o += "d"), this.global && (o += "g"), this.ignoreCase && (o += "i"), this.multiline && (o += "m"), this.dotAll && (o += "s"), this.unicode && (o += "u"), this.unicodeSets && (o += "v"), this.sticky && (o += "y"), o
    }, e && Object.defineProperty && Object.defineProperty(t.exports, "name", {value: "get flags"})
  })(Ih);
  var Th = Ih.exports, IO = Th, TO = Mt.supportsDescriptors, xO = Object.getOwnPropertyDescriptor, xh = function () {
      if (TO && /a/mig.flags === "gim") {
        var e = xO(RegExp.prototype, "flags");
        if (e && typeof e.get == "function" && typeof RegExp.prototype.dotAll == "boolean" && typeof RegExp.prototype.hasIndices == "boolean") {
          var r = "", n = {};
          if (Object.defineProperty(n, "hasIndices", {
            get: function () {
              r += "d"
            }
          }), Object.defineProperty(n, "sticky", {
            get: function () {
              r += "y"
            }
          }), r === "dy") return e.get
        }
      }
      return IO
    }, DO = Mt.supportsDescriptors, PO = xh, $O = Object.getOwnPropertyDescriptor, RO = Object.defineProperty, jO = TypeError,
    Dh = Object.getPrototypeOf, VO = /a/, CO = function () {
      if (!DO || !Dh) throw new jO("RegExp.prototype.flags requires a true ES5 environment that supports property descriptors");
      var e = PO(), r = Dh(VO), n = $O(r, "flags");
      return (!n || n.get !== e) && RO(r, "flags", {configurable: !0, enumerable: !1, get: e}), e
    }, BO = Mt, MO = on, FO = Th, Ph = xh, LO = CO, $h = MO(Ph());
  BO($h, {getPolyfill: Ph, implementation: FO, shim: LO});
  var kO = $h, Oi = {exports: {}}, UO = gi, mt = function () {
    return UO() && !!Symbol.toStringTag
  }, qO = mt(), WO = Ie, $a = WO("Object.prototype.toString"), Ei = function (e) {
    return qO && e && typeof e == "object" && Symbol.toStringTag in e ? !1 : $a(e) === "[object Arguments]"
  }, Rh = function (e) {
    return Ei(e) ? !0 : e !== null && typeof e == "object" && typeof e.length == "number" && e.length >= 0 && $a(e) !== "[object Array]" && $a(e.callee) === "[object Function]"
  }, GO = function () {
    return Ei(arguments)
  }();
  Ei.isLegacyArguments = Rh;
  var jh = GO ? Ei : Rh;
  const KO = K0(Object.freeze(Object.defineProperty({__proto__: null, default: {}}, Symbol.toStringTag, {value: "Module"})));
  var Ra = typeof Map == "function" && Map.prototype,
    ja = Object.getOwnPropertyDescriptor && Ra ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null,
    Si = Ra && ja && typeof ja.get == "function" ? ja.get : null, Vh = Ra && Map.prototype.forEach,
    Va = typeof Set == "function" && Set.prototype,
    Ca = Object.getOwnPropertyDescriptor && Va ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null,
    Ai = Va && Ca && typeof Ca.get == "function" ? Ca.get : null, Ch = Va && Set.prototype.forEach,
    HO = typeof WeakMap == "function" && WeakMap.prototype, un = HO ? WeakMap.prototype.has : null,
    zO = typeof WeakSet == "function" && WeakSet.prototype, fn = zO ? WeakSet.prototype.has : null,
    XO = typeof WeakRef == "function" && WeakRef.prototype, Bh = XO ? WeakRef.prototype.deref : null, JO = Boolean.prototype.valueOf,
    YO = Object.prototype.toString, ZO = Function.prototype.toString, QO = String.prototype.match, Ba = String.prototype.slice,
    bt = String.prototype.replace, eE = String.prototype.toUpperCase, Mh = String.prototype.toLowerCase, Fh = RegExp.prototype.test,
    Lh = Array.prototype.concat, Xe = Array.prototype.join, tE = Array.prototype.slice, kh = Math.floor,
    Ma = typeof BigInt == "function" ? BigInt.prototype.valueOf : null, Fa = Object.getOwnPropertySymbols,
    La = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Symbol.prototype.toString : null,
    hr = typeof Symbol == "function" && typeof Symbol.iterator == "object",
    pe = typeof Symbol == "function" && Symbol.toStringTag && (typeof Symbol.toStringTag === hr || "symbol") ? Symbol.toStringTag : null,
    Uh = Object.prototype.propertyIsEnumerable,
    qh = (typeof Reflect == "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function (t) {
      return t.__proto__
    } : null);

  function Wh(t, e) {
    if (t === 1 / 0 || t === -1 / 0 || t !== t || t && t > -1e3 && t < 1e3 || Fh.call(/e/, e)) return e;
    var r = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
    if (typeof t == "number") {
      var n = t < 0 ? -kh(-t) : kh(t);
      if (n !== t) {
        var i = String(n), o = Ba.call(e, i.length + 1);
        return bt.call(i, r, "$&_") + "." + bt.call(bt.call(o, /([0-9]{3})/g, "$&_"), /_$/, "")
      }
    }
    return bt.call(e, r, "$&_")
  }

  var ka = KO, Gh = ka.custom, Kh = Xh(Gh) ? Gh : null, rE = function t(e, r, n, i) {
    var o = r || {};
    if (gt(o, "quoteStyle") && o.quoteStyle !== "single" && o.quoteStyle !== "double") throw new TypeError('option "quoteStyle" must be "single" or "double"');
    if (gt(o, "maxStringLength") && (typeof o.maxStringLength == "number" ? o.maxStringLength < 0 && o.maxStringLength !== 1 / 0 : o.maxStringLength !== null)) throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
    var a = gt(o, "customInspect") ? o.customInspect : !0;
    if (typeof a != "boolean" && a !== "symbol") throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
    if (gt(o, "indent") && o.indent !== null && o.indent !== "	" && !(parseInt(o.indent, 10) === o.indent && o.indent > 0)) throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
    if (gt(o, "numericSeparator") && typeof o.numericSeparator != "boolean") throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
    var s = o.numericSeparator;
    if (typeof e > "u") return "undefined";
    if (e === null) return "null";
    if (typeof e == "boolean") return e ? "true" : "false";
    if (typeof e == "string") return Yh(e, o);
    if (typeof e == "number") {
      if (e === 0) return 1 / 0 / e > 0 ? "0" : "-0";
      var u = String(e);
      return s ? Wh(e, u) : u
    }
    if (typeof e == "bigint") {
      var f = String(e) + "n";
      return s ? Wh(e, f) : f
    }
    var c = typeof o.depth > "u" ? 5 : o.depth;
    if (typeof n > "u" && (n = 0), n >= c && c > 0 && typeof e == "object") return Ua(e) ? "[Array]" : "[Object]";
    var l = _E(o, n);
    if (typeof i > "u") i = []; else if (Jh(i, e) >= 0) return "[Circular]";

    function h(Ot, br, gu) {
      if (br && (i = tE.call(i), i.push(br)), gu) {
        var gr = {depth: o.depth};
        return gt(o, "quoteStyle") && (gr.quoteStyle = o.quoteStyle), t(Ot, gr, n + 1, i)
      }
      return t(Ot, o, n + 1, i)
    }

    if (typeof e == "function" && !zh(e)) {
      var v = lE(e), y = Ni(e, h);
      return "[Function" + (v ? ": " + v : " (anonymous)") + "]" + (y.length > 0 ? " { " + Xe.call(y, ", ") + " }" : "")
    }
    if (Xh(e)) {
      var b = hr ? bt.call(String(e), /^(Symbol\(.*\))_[^)]*$/, "$1") : La.call(e);
      return typeof e == "object" && !hr ? cn(b) : b
    }
    if (mE(e)) {
      for (var d = "<" + Mh.call(String(e.nodeName)), m = e.attributes || [], w = 0; w < m.length; w++) d += " " + m[w].name + "=" + Hh(nE(m[w].value), "double", o);
      return d += ">", e.childNodes && e.childNodes.length && (d += "..."), d += "</" + Mh.call(String(e.nodeName)) + ">", d
    }
    if (Ua(e)) {
      if (e.length === 0) return "[]";
      var _ = Ni(e, h);
      return l && !gE(_) ? "[" + Wa(_, l) + "]" : "[ " + Xe.call(_, ", ") + " ]"
    }
    if (oE(e)) {
      var g = Ni(e, h);
      return !("cause" in Error.prototype) && "cause" in e && !Uh.call(e, "cause") ? "{ [" + String(e) + "] " + Xe.call(Lh.call("[cause]: " + h(e.cause), g), ", ") + " }" : g.length === 0 ? "[" + String(e) + "]" : "{ [" + String(e) + "] " + Xe.call(g, ", ") + " }"
    }
    if (typeof e == "object" && a) {
      if (Kh && typeof e[Kh] == "function" && ka) return ka(e, {depth: c - n});
      if (a !== "symbol" && typeof e.inspect == "function") return e.inspect()
    }
    if (hE(e)) {
      var E = [];
      return Vh && Vh.call(e, function (Ot, br) {
        E.push(h(br, e, !0) + " => " + h(Ot, e))
      }), Zh("Map", Si.call(e), E, l)
    }
    if (dE(e)) {
      var N = [];
      return Ch && Ch.call(e, function (Ot) {
        N.push(h(Ot, e))
      }), Zh("Set", Ai.call(e), N, l)
    }
    if (pE(e)) return qa("WeakMap");
    if (yE(e)) return qa("WeakSet");
    if (vE(e)) return qa("WeakRef");
    if (sE(e)) return cn(h(Number(e)));
    if (fE(e)) return cn(h(Ma.call(e)));
    if (uE(e)) return cn(JO.call(e));
    if (aE(e)) return cn(h(String(e)));
    if (!iE(e) && !zh(e)) {
      var R = Ni(e, h), V = qh ? qh(e) === Object.prototype : e instanceof Object || e.constructor === Object,
        ve = e instanceof Object ? "" : "null prototype",
        mr = !V && pe && Object(e) === e && pe in e ? Ba.call(_t(e), 8, -1) : ve ? "Object" : "",
        at = V || typeof e.constructor != "function" ? "" : e.constructor.name ? e.constructor.name + " " : "",
        qt = at + (mr || ve ? "[" + Xe.call(Lh.call([], mr || [], ve || []), ": ") + "] " : "");
      return R.length === 0 ? qt + "{}" : l ? qt + "{" + Wa(R, l) + "}" : qt + "{ " + Xe.call(R, ", ") + " }"
    }
    return String(e)
  };

  function Hh(t, e, r) {
    var n = (r.quoteStyle || e) === "double" ? '"' : "'";
    return n + t + n
  }

  function nE(t) {
    return bt.call(String(t), /"/g, "&quot;")
  }

  function Ua(t) {
    return _t(t) === "[object Array]" && (!pe || !(typeof t == "object" && pe in t))
  }

  function iE(t) {
    return _t(t) === "[object Date]" && (!pe || !(typeof t == "object" && pe in t))
  }

  function zh(t) {
    return _t(t) === "[object RegExp]" && (!pe || !(typeof t == "object" && pe in t))
  }

  function oE(t) {
    return _t(t) === "[object Error]" && (!pe || !(typeof t == "object" && pe in t))
  }

  function aE(t) {
    return _t(t) === "[object String]" && (!pe || !(typeof t == "object" && pe in t))
  }

  function sE(t) {
    return _t(t) === "[object Number]" && (!pe || !(typeof t == "object" && pe in t))
  }

  function uE(t) {
    return _t(t) === "[object Boolean]" && (!pe || !(typeof t == "object" && pe in t))
  }

  function Xh(t) {
    if (hr) return t && typeof t == "object" && t instanceof Symbol;
    if (typeof t == "symbol") return !0;
    if (!t || typeof t != "object" || !La) return !1;
    try {
      return La.call(t), !0
    } catch {
    }
    return !1
  }

  function fE(t) {
    if (!t || typeof t != "object" || !Ma) return !1;
    try {
      return Ma.call(t), !0
    } catch {
    }
    return !1
  }

  var cE = Object.prototype.hasOwnProperty || function (t) {
    return t in this
  };

  function gt(t, e) {
    return cE.call(t, e)
  }

  function _t(t) {
    return YO.call(t)
  }

  function lE(t) {
    if (t.name) return t.name;
    var e = QO.call(ZO.call(t), /^function\s*([\w$]+)/);
    return e ? e[1] : null
  }

  function Jh(t, e) {
    if (t.indexOf) return t.indexOf(e);
    for (var r = 0, n = t.length; r < n; r++) if (t[r] === e) return r;
    return -1
  }

  function hE(t) {
    if (!Si || !t || typeof t != "object") return !1;
    try {
      Si.call(t);
      try {
        Ai.call(t)
      } catch {
        return !0
      }
      return t instanceof Map
    } catch {
    }
    return !1
  }

  function pE(t) {
    if (!un || !t || typeof t != "object") return !1;
    try {
      un.call(t, un);
      try {
        fn.call(t, fn)
      } catch {
        return !0
      }
      return t instanceof WeakMap
    } catch {
    }
    return !1
  }

  function vE(t) {
    if (!Bh || !t || typeof t != "object") return !1;
    try {
      return Bh.call(t), !0
    } catch {
    }
    return !1
  }

  function dE(t) {
    if (!Ai || !t || typeof t != "object") return !1;
    try {
      Ai.call(t);
      try {
        Si.call(t)
      } catch {
        return !0
      }
      return t instanceof Set
    } catch {
    }
    return !1
  }

  function yE(t) {
    if (!fn || !t || typeof t != "object") return !1;
    try {
      fn.call(t, fn);
      try {
        un.call(t, un)
      } catch {
        return !0
      }
      return t instanceof WeakSet
    } catch {
    }
    return !1
  }

  function mE(t) {
    return !t || typeof t != "object" ? !1 : typeof HTMLElement < "u" && t instanceof HTMLElement ? !0 : typeof t.nodeName == "string" && typeof t.getAttribute == "function"
  }

  function Yh(t, e) {
    if (t.length > e.maxStringLength) {
      var r = t.length - e.maxStringLength, n = "... " + r + " more character" + (r > 1 ? "s" : "");
      return Yh(Ba.call(t, 0, e.maxStringLength), e) + n
    }
    var i = bt.call(bt.call(t, /(['\\])/g, "\\$1"), /[\x00-\x1f]/g, bE);
    return Hh(i, "single", e)
  }

  function bE(t) {
    var e = t.charCodeAt(0), r = {8: "b", 9: "t", 10: "n", 12: "f", 13: "r"}[e];
    return r ? "\\" + r : "\\x" + (e < 16 ? "0" : "") + eE.call(e.toString(16))
  }

  function cn(t) {
    return "Object(" + t + ")"
  }

  function qa(t) {
    return t + " { ? }"
  }

  function Zh(t, e, r, n) {
    var i = n ? Wa(r, n) : Xe.call(r, ", ");
    return t + " (" + e + ") {" + i + "}"
  }

  function gE(t) {
    for (var e = 0; e < t.length; e++) if (Jh(t[e], `
`) >= 0) return !1;
    return !0
  }

  function _E(t, e) {
    var r;
    if (t.indent === "	") r = "	"; else if (typeof t.indent == "number" && t.indent > 0) r = Xe.call(Array(t.indent + 1), " "); else return null;
    return {base: r, prev: Xe.call(Array(e + 1), r)}
  }

  function Wa(t, e) {
    if (t.length === 0) return "";
    var r = `
` + e.prev + e.base;
    return r + Xe.call(t, "," + r) + `
` + e.prev
  }

  function Ni(t, e) {
    var r = Ua(t), n = [];
    if (r) {
      n.length = t.length;
      for (var i = 0; i < t.length; i++) n[i] = gt(t, i) ? e(t[i], t) : ""
    }
    var o = typeof Fa == "function" ? Fa(t) : [], a;
    if (hr) {
      a = {};
      for (var s = 0; s < o.length; s++) a["$" + o[s]] = o[s]
    }
    for (var u in t) gt(t, u) && (r && String(Number(u)) === u && u < t.length || hr && a["$" + u] instanceof Symbol || (Fh.call(/[^\w$]/, u) ? n.push(e(u, t) + ": " + e(t[u], t)) : n.push(u + ": " + e(t[u], t))));
    if (typeof Fa == "function") for (var f = 0; f < o.length; f++) Uh.call(t, o[f]) && n.push("[" + e(o[f]) + "]: " + e(t[o[f]], t));
    return n
  }

  var Ga = ze, pr = Ie, wE = rE, OE = Ga("%TypeError%"), Ii = Ga("%WeakMap%", !0), Ti = Ga("%Map%", !0),
    EE = pr("WeakMap.prototype.get", !0), SE = pr("WeakMap.prototype.set", !0), AE = pr("WeakMap.prototype.has", !0),
    NE = pr("Map.prototype.get", !0), IE = pr("Map.prototype.set", !0), TE = pr("Map.prototype.has", !0), Ka = function (t, e) {
      for (var r = t, n; (n = r.next) !== null; r = n) if (n.key === e) return r.next = n.next, n.next = t.next, t.next = n, n
    }, xE = function (t, e) {
      var r = Ka(t, e);
      return r && r.value
    }, DE = function (t, e, r) {
      var n = Ka(t, e);
      n ? n.value = r : t.next = {key: e, next: t.next, value: r}
    }, PE = function (t, e) {
      return !!Ka(t, e)
    }, Qh = function () {
      var e, r, n, i = {
        assert: function (o) {
          if (!i.has(o)) throw new OE("Side channel does not contain " + wE(o))
        }, get: function (o) {
          if (Ii && o && (typeof o == "object" || typeof o == "function")) {
            if (e) return EE(e, o)
          } else if (Ti) {
            if (r) return NE(r, o)
          } else if (n) return xE(n, o)
        }, has: function (o) {
          if (Ii && o && (typeof o == "object" || typeof o == "function")) {
            if (e) return AE(e, o)
          } else if (Ti) {
            if (r) return TE(r, o)
          } else if (n) return PE(n, o);
          return !1
        }, set: function (o, a) {
          Ii && o && (typeof o == "object" || typeof o == "function") ? (e || (e = new Ii), SE(e, o, a)) : Ti ? (r || (r = new Ti), IE(r, o, a)) : (n || (n = {
            key: {},
            next: null
          }), DE(n, o, a))
        }
      };
      return i
    }, $E = ze, RE = fh, ln = Qh(), ot = $E("%TypeError%"), Ha = {
      assert: function (t, e) {
        if (!t || typeof t != "object" && typeof t != "function") throw new ot("`O` is not an object");
        if (typeof e != "string") throw new ot("`slot` must be a string");
        if (ln.assert(t), !Ha.has(t, e)) throw new ot("`" + e + "` is not present on `O`")
      }, get: function (t, e) {
        if (!t || typeof t != "object" && typeof t != "function") throw new ot("`O` is not an object");
        if (typeof e != "string") throw new ot("`slot` must be a string");
        var r = ln.get(t);
        return r && r["$" + e]
      }, has: function (t, e) {
        if (!t || typeof t != "object" && typeof t != "function") throw new ot("`O` is not an object");
        if (typeof e != "string") throw new ot("`slot` must be a string");
        var r = ln.get(t);
        return !!r && RE(r, "$" + e)
      }, set: function (t, e, r) {
        if (!t || typeof t != "object" && typeof t != "function") throw new ot("`O` is not an object");
        if (typeof e != "string") throw new ot("`slot` must be a string");
        var n = ln.get(t);
        n || (n = {}, ln.set(t, n)), n["$" + e] = r
      }
    };
  Object.freeze && Object.freeze(Ha);
  var jE = Ha, hn = jE, VE = SyntaxError, ep = typeof StopIteration == "object" ? StopIteration : null, CE = function (e) {
    if (!ep) throw new VE("this environment lacks StopIteration");
    hn.set(e, "[[Done]]", !1);
    var r = {
      next: function () {
        var i = hn.get(this, "[[Iterator]]"), o = hn.get(i, "[[Done]]");
        try {
          return {done: o, value: o ? void 0 : i.next()}
        } catch (a) {
          if (hn.set(i, "[[Done]]", !0), a !== ep) throw a;
          return {done: !0, value: void 0}
        }
      }
    };
    return hn.set(r, "[[Iterator]]", e), r
  }, BE = {}.toString, tp = Array.isArray || function (t) {
    return BE.call(t) == "[object Array]"
  }, ME = String.prototype.valueOf, FE = function (e) {
    try {
      return ME.call(e), !0
    } catch {
      return !1
    }
  }, LE = Object.prototype.toString, kE = "[object String]", UE = mt(), rp = function (e) {
    return typeof e == "string" ? !0 : typeof e != "object" ? !1 : UE ? FE(e) : LE.call(e) === kE
  }, za = typeof Map == "function" && Map.prototype ? Map : null, qE = typeof Set == "function" && Set.prototype ? Set : null, xi;
  za || (xi = function (e) {
    return !1
  });
  var np = za ? Map.prototype.has : null, ip = qE ? Set.prototype.has : null;
  !xi && !np && (xi = function (e) {
    return !1
  });
  var op = xi || function (e) {
    if (!e || typeof e != "object") return !1;
    try {
      if (np.call(e), ip) try {
        ip.call(e)
      } catch {
        return !0
      }
      return e instanceof za
    } catch {
    }
    return !1
  }, WE = typeof Map == "function" && Map.prototype ? Map : null, Xa = typeof Set == "function" && Set.prototype ? Set : null, Di;
  Xa || (Di = function (e) {
    return !1
  });
  var ap = WE ? Map.prototype.has : null, sp = Xa ? Set.prototype.has : null;
  !Di && !sp && (Di = function (e) {
    return !1
  });
  var up = Di || function (e) {
    if (!e || typeof e != "object") return !1;
    try {
      if (sp.call(e), ap) try {
        ap.call(e)
      } catch {
        return !0
      }
      return e instanceof Xa
    } catch {
    }
    return !1
  }, fp = jh, cp = CE;
  if (Sa() || gi()) {
    var Ja = Symbol.iterator;
    Oi.exports = function (e) {
      if (e != null && typeof e[Ja] < "u") return e[Ja]();
      if (fp(e)) return Array.prototype[Ja].call(e)
    }
  } else {
    var GE = tp, KE = rp, lp = ze, HE = lp("%Map%", !0), zE = lp("%Set%", !0), ke = Ie, hp = ke("Array.prototype.push"),
      pp = ke("String.prototype.charCodeAt"), XE = ke("String.prototype.slice"), JE = function (e, r) {
        var n = e.length;
        if (r + 1 >= n) return r + 1;
        var i = pp(e, r);
        if (i < 55296 || i > 56319) return r + 1;
        var o = pp(e, r + 1);
        return o < 56320 || o > 57343 ? r + 1 : r + 2
      }, Ya = function (e) {
        var r = 0;
        return {
          next: function () {
            var i = r >= e.length, o;
            return i || (o = e[r], r += 1), {done: i, value: o}
          }
        }
      }, vp = function (e, r) {
        if (GE(e) || fp(e)) return Ya(e);
        if (KE(e)) {
          var n = 0;
          return {
            next: function () {
              var o = JE(e, n), a = XE(e, n, o);
              return n = o, {done: o > e.length, value: a}
            }
          }
        }
        if (r && typeof e["_es6-shim iterator_"] < "u") return e["_es6-shim iterator_"]()
      };
    if (!HE && !zE) Oi.exports = function (e) {
      if (e != null) return vp(e, !0)
    }; else {
      var YE = op, ZE = up, dp = ke("Map.prototype.forEach", !0), yp = ke("Set.prototype.forEach", !0);
      if (typeof process > "u" || !process.versions || !process.versions.node) var mp = ke("Map.prototype.iterator", !0),
        bp = ke("Set.prototype.iterator", !0);
      var gp = ke("Map.prototype.@@iterator", !0) || ke("Map.prototype._es6-shim iterator_", !0),
        _p = ke("Set.prototype.@@iterator", !0) || ke("Set.prototype._es6-shim iterator_", !0), QE = function (e) {
          if (YE(e)) {
            if (mp) return cp(mp(e));
            if (gp) return gp(e);
            if (dp) {
              var r = [];
              return dp(e, function (i, o) {
                hp(r, [o, i])
              }), Ya(r)
            }
          }
          if (ZE(e)) {
            if (bp) return cp(bp(e));
            if (_p) return _p(e);
            if (yp) {
              var n = [];
              return yp(e, function (i) {
                hp(n, i)
              }), Ya(n)
            }
          }
        };
      Oi.exports = function (e) {
        return QE(e) || vp(e)
      }
    }
  }
  var eS = Oi.exports, wp = function (t) {
    return t !== t
  }, Op = function (e, r) {
    return e === 0 && r === 0 ? 1 / e === 1 / r : !!(e === r || wp(e) && wp(r))
  }, tS = Op, Ep = function () {
    return typeof Object.is == "function" ? Object.is : tS
  }, rS = Ep, nS = Mt, iS = function () {
    var e = rS();
    return nS(Object, {is: e}, {
      is: function () {
        return Object.is !== e
      }
    }), e
  }, oS = Mt, aS = on, sS = Op, Sp = Ep, uS = iS, Ap = aS(Sp(), Object);
  oS(Ap, {getPolyfill: Sp, implementation: sS, shim: uS});
  var fS = Ap, Np = Function.prototype.toString, vr = typeof Reflect == "object" && Reflect !== null && Reflect.apply, Za, Pi;
  if (typeof vr == "function" && typeof Object.defineProperty == "function") try {
    Za = Object.defineProperty({}, "length", {
      get: function () {
        throw Pi
      }
    }), Pi = {}, vr(function () {
      throw 42
    }, null, Za)
  } catch (t) {
    t !== Pi && (vr = null)
  } else vr = null;
  var cS = /^\s*class\b/, Qa = function (e) {
      try {
        var r = Np.call(e);
        return cS.test(r)
      } catch {
        return !1
      }
    }, es = function (e) {
      try {
        return Qa(e) ? !1 : (Np.call(e), !0)
      } catch {
        return !1
      }
    }, $i = Object.prototype.toString, lS = "[object Object]", hS = "[object Function]", pS = "[object GeneratorFunction]",
    vS = "[object HTMLAllCollection]", dS = "[object HTML document.all class]", yS = "[object HTMLCollection]",
    mS = typeof Symbol == "function" && !!Symbol.toStringTag, bS = !(0 in [,]), ts = function () {
      return !1
    };
  if (typeof document == "object") {
    var gS = document.all;
    $i.call(gS) === $i.call(document.all) && (ts = function (e) {
      if ((bS || !e) && (typeof e > "u" || typeof e == "object")) try {
        var r = $i.call(e);
        return (r === vS || r === dS || r === yS || r === lS) && e("") == null
      } catch {
      }
      return !1
    })
  }
  var _S = vr ? function (e) {
      if (ts(e)) return !0;
      if (!e || typeof e != "function" && typeof e != "object") return !1;
      try {
        vr(e, null, Za)
      } catch (r) {
        if (r !== Pi) return !1
      }
      return !Qa(e) && es(e)
    } : function (e) {
      if (ts(e)) return !0;
      if (!e || typeof e != "function" && typeof e != "object") return !1;
      if (mS) return es(e);
      if (Qa(e)) return !1;
      var r = $i.call(e);
      return r !== hS && r !== pS && !/^\[object HTML/.test(r) ? !1 : es(e)
    }, wS = _S, OS = Object.prototype.toString, Ip = Object.prototype.hasOwnProperty, ES = function (e, r, n) {
      for (var i = 0, o = e.length; i < o; i++) Ip.call(e, i) && (n == null ? r(e[i], i, e) : r.call(n, e[i], i, e))
    }, SS = function (e, r, n) {
      for (var i = 0, o = e.length; i < o; i++) n == null ? r(e.charAt(i), i, e) : r.call(n, e.charAt(i), i, e)
    }, AS = function (e, r, n) {
      for (var i in e) Ip.call(e, i) && (n == null ? r(e[i], i, e) : r.call(n, e[i], i, e))
    }, NS = function (e, r, n) {
      if (!wS(r)) throw new TypeError("iterator must be a function");
      var i;
      arguments.length >= 3 && (i = n), OS.call(e) === "[object Array]" ? ES(e, r, i) : typeof e == "string" ? SS(e, r, i) : AS(e, r, i)
    }, Tp = NS,
    rs = ["BigInt64Array", "BigUint64Array", "Float32Array", "Float64Array", "Int16Array", "Int32Array", "Int8Array", "Uint16Array", "Uint32Array", "Uint8Array", "Uint8ClampedArray"],
    IS = typeof globalThis > "u" ? hi : globalThis, xp = function () {
      for (var e = [], r = 0; r < rs.length; r++) typeof IS[rs[r]] == "function" && (e[e.length] = rs[r]);
      return e
    }, TS = ze, Ri = TS("%Object.getOwnPropertyDescriptor%", !0);
  if (Ri) try {
    Ri([], "length")
  } catch {
    Ri = null
  }
  var Dp = Ri, Pp = Tp, xS = xp, ns = Ie, DS = ns("Object.prototype.toString"), $p = mt(), ji = Dp,
    PS = typeof globalThis > "u" ? hi : globalThis, Rp = xS(), $S = ns("Array.prototype.indexOf", !0) || function (e, r) {
      for (var n = 0; n < e.length; n += 1) if (e[n] === r) return n;
      return -1
    }, RS = ns("String.prototype.slice"), jp = {}, is = Object.getPrototypeOf;
  $p && ji && is && Pp(Rp, function (t) {
    var e = new PS[t];
    if (Symbol.toStringTag in e) {
      var r = is(e), n = ji(r, Symbol.toStringTag);
      if (!n) {
        var i = is(r);
        n = ji(i, Symbol.toStringTag)
      }
      jp[t] = n.get
    }
  });
  var jS = function (e) {
      var r = !1;
      return Pp(jp, function (n, i) {
        if (!r) try {
          r = n.call(e) === i
        } catch {
        }
      }), r
    }, Vp = function (e) {
      if (!e || typeof e != "object") return !1;
      if (!$p || !(Symbol.toStringTag in e)) {
        var r = RS(DS(e), 8, -1);
        return $S(Rp, r) > -1
      }
      return ji ? jS(e) : !1
    }, VS = on, CS = Ie, Cp = ze, BS = Vp, Bp = Cp("ArrayBuffer", !0), Mp = Cp("Float32Array", !0),
    Vi = CS("ArrayBuffer.prototype.byteLength", !0), Fp = Bp && !Vi && new Bp().slice, Lp = Fp && VS(Fp), kp = Vi || Lp ? function (e) {
      if (!e || typeof e != "object") return !1;
      try {
        return Vi ? Vi(e) : Lp(e, 0), !0
      } catch {
        return !1
      }
    } : Mp ? function (e) {
      try {
        return new Mp(e).buffer === e && !BS(e)
      } catch (r) {
        return typeof e == "object" && r.name === "RangeError"
      }
    } : function (e) {
      return !1
    }, MS = Date.prototype.getDay, FS = function (e) {
      try {
        return MS.call(e), !0
      } catch {
        return !1
      }
    }, LS = Object.prototype.toString, kS = "[object Date]", US = mt(), qS = function (e) {
      return typeof e != "object" || e === null ? !1 : US ? FS(e) : LS.call(e) === kS
    }, os = Ie, Up = mt(), qp, Wp, as, ss;
  if (Up) {
    qp = os("Object.prototype.hasOwnProperty"), Wp = os("RegExp.prototype.exec"), as = {};
    var us = function () {
      throw as
    };
    ss = {toString: us, valueOf: us}, typeof Symbol.toPrimitive == "symbol" && (ss[Symbol.toPrimitive] = us)
  }
  var WS = os("Object.prototype.toString"), GS = Object.getOwnPropertyDescriptor, KS = "[object RegExp]", HS = Up ? function (e) {
    if (!e || typeof e != "object") return !1;
    var r = GS(e, "lastIndex"), n = r && qp(r, "value");
    if (!n) return !1;
    try {
      Wp(e, ss)
    } catch (i) {
      return i === as
    }
  } : function (e) {
    return !e || typeof e != "object" && typeof e != "function" ? !1 : WS(e) === KS
  }, zS = Ie, Gp = zS("SharedArrayBuffer.prototype.byteLength", !0), XS = Gp ? function (e) {
    if (!e || typeof e != "object") return !1;
    try {
      return Gp(e), !0
    } catch {
      return !1
    }
  } : function (e) {
    return !1
  }, JS = Number.prototype.toString, YS = function (e) {
    try {
      return JS.call(e), !0
    } catch {
      return !1
    }
  }, ZS = Object.prototype.toString, QS = "[object Number]", eA = mt(), tA = function (e) {
    return typeof e == "number" ? !0 : typeof e != "object" ? !1 : eA ? YS(e) : ZS.call(e) === QS
  }, Kp = Ie, rA = Kp("Boolean.prototype.toString"), nA = Kp("Object.prototype.toString"), iA = function (e) {
    try {
      return rA(e), !0
    } catch {
      return !1
    }
  }, oA = "[object Boolean]", aA = mt(), sA = function (e) {
    return typeof e == "boolean" ? !0 : e === null || typeof e != "object" ? !1 : aA && Symbol.toStringTag in e ? iA(e) : nA(e) === oA
  }, fs = {exports: {}}, uA = Object.prototype.toString, fA = Sa();
  if (fA) {
    var cA = Symbol.prototype.toString, lA = /^Symbol\(.*\)$/, hA = function (e) {
      return typeof e.valueOf() != "symbol" ? !1 : lA.test(cA.call(e))
    };
    fs.exports = function (e) {
      if (typeof e == "symbol") return !0;
      if (uA.call(e) !== "[object Symbol]") return !1;
      try {
        return hA(e)
      } catch {
        return !1
      }
    }
  } else fs.exports = function (e) {
    return !1
  };
  var pA = fs.exports, cs = {exports: {}}, Hp = typeof BigInt < "u" && BigInt, vA = function () {
    return typeof Hp == "function" && typeof BigInt == "function" && typeof Hp(42) == "bigint" && typeof BigInt(42) == "bigint"
  }, dA = vA();
  if (dA) {
    var yA = BigInt.prototype.valueOf, mA = function (e) {
      try {
        return yA.call(e), !0
      } catch {
      }
      return !1
    };
    cs.exports = function (e) {
      return e === null || typeof e > "u" || typeof e == "boolean" || typeof e == "string" || typeof e == "number" || typeof e == "symbol" || typeof e == "function" ? !1 : typeof e == "bigint" ? !0 : mA(e)
    }
  } else cs.exports = function (e) {
    return !1
  };
  var bA = cs.exports, gA = rp, _A = tA, wA = sA, OA = pA, EA = bA, SA = function (e) {
      if (e == null || typeof e != "object" && typeof e != "function") return null;
      if (gA(e)) return "String";
      if (_A(e)) return "Number";
      if (wA(e)) return "Boolean";
      if (OA(e)) return "Symbol";
      if (EA(e)) return "BigInt"
    }, Ci = typeof WeakMap == "function" && WeakMap.prototype ? WeakMap : null,
    zp = typeof WeakSet == "function" && WeakSet.prototype ? WeakSet : null, Bi;
  Ci || (Bi = function (e) {
    return !1
  });
  var ls = Ci ? Ci.prototype.has : null, hs = zp ? zp.prototype.has : null;
  !Bi && !ls && (Bi = function (e) {
    return !1
  });
  var AA = Bi || function (e) {
    if (!e || typeof e != "object") return !1;
    try {
      if (ls.call(e, ls), hs) try {
        hs.call(e, hs)
      } catch {
        return !0
      }
      return e instanceof Ci
    } catch {
    }
    return !1
  }, ps = {exports: {}}, NA = ze, Xp = Ie, IA = NA("%WeakSet%", !0), vs = Xp("WeakSet.prototype.has", !0);
  if (vs) {
    var ds = Xp("WeakMap.prototype.has", !0);
    ps.exports = function (e) {
      if (!e || typeof e != "object") return !1;
      try {
        if (vs(e, vs), ds) try {
          ds(e, ds)
        } catch {
          return !0
        }
        return e instanceof IA
      } catch {
      }
      return !1
    }
  } else ps.exports = function (e) {
    return !1
  };
  var TA = ps.exports, xA = op, DA = up, PA = AA, $A = TA, RA = function (e) {
      if (e && typeof e == "object") {
        if (xA(e)) return "Map";
        if (DA(e)) return "Set";
        if (PA(e)) return "WeakMap";
        if ($A(e)) return "WeakSet"
      }
      return !1
    }, Jp = Tp, jA = xp, Yp = Ie, ys = Dp, VA = Yp("Object.prototype.toString"), Zp = mt(), Qp = typeof globalThis > "u" ? hi : globalThis,
    CA = jA(), BA = Yp("String.prototype.slice"), ev = {}, ms = Object.getPrototypeOf;
  Zp && ys && ms && Jp(CA, function (t) {
    if (typeof Qp[t] == "function") {
      var e = new Qp[t];
      if (Symbol.toStringTag in e) {
        var r = ms(e), n = ys(r, Symbol.toStringTag);
        if (!n) {
          var i = ms(r);
          n = ys(i, Symbol.toStringTag)
        }
        ev[t] = n.get
      }
    }
  });
  var MA = function (e) {
      var r = !1;
      return Jp(ev, function (n, i) {
        if (!r) try {
          var o = n.call(e);
          o === i && (r = o)
        } catch {
        }
      }), r
    }, FA = Vp, LA = function (e) {
      return FA(e) ? !Zp || !(Symbol.toStringTag in e) ? BA(VA(e), 8, -1) : MA(e) : !1
    }, kA = Ie, tv = kA("ArrayBuffer.prototype.byteLength", !0), UA = kp, qA = function (e) {
      return UA(e) ? tv ? tv(e) : e.byteLength : NaN
    }, rv = SO, Je = Ie, nv = kO, WA = ze, dr = eS, GA = Qh, iv = fS, ov = jh, av = tp, sv = kp, uv = qS, fv = HS, cv = XS, lv = Ea, hv = SA,
    pv = RA, vv = LA, dv = qA, yv = Je("SharedArrayBuffer.prototype.byteLength", !0), mv = Je("Date.prototype.getTime"),
    bs = Object.getPrototypeOf, bv = Je("Object.prototype.toString"), Mi = WA("%Set%", !0), gs = Je("Map.prototype.has", !0),
    Fi = Je("Map.prototype.get", !0), gv = Je("Map.prototype.size", !0), Li = Je("Set.prototype.add", !0),
    _v = Je("Set.prototype.delete", !0), ki = Je("Set.prototype.has", !0), Ui = Je("Set.prototype.size", !0);

  function wv(t, e, r, n) {
    for (var i = dr(t), o; (o = i.next()) && !o.done;) if (Ue(e, o.value, r, n)) return _v(t, o.value), !0;
    return !1
  }

  function Ov(t) {
    if (typeof t > "u") return null;
    if (typeof t != "object") return typeof t == "symbol" ? !1 : typeof t == "string" || typeof t == "number" ? +t == +t : !0
  }

  function KA(t, e, r, n, i, o) {
    var a = Ov(r);
    if (a != null) return a;
    var s = Fi(e, a), u = rv({}, i, {strict: !1});
    return typeof s > "u" && !gs(e, a) || !Ue(n, s, u, o) ? !1 : !gs(t, a) && Ue(n, s, u, o)
  }

  function HA(t, e, r) {
    var n = Ov(r);
    return n ?? (ki(e, n) && !ki(t, n))
  }

  function Ev(t, e, r, n, i, o) {
    for (var a = dr(t), s, u; (s = a.next()) && !s.done;) if (u = s.value, Ue(r, u, i, o) && Ue(n, Fi(e, u), i, o)) return _v(t, u), !0;
    return !1
  }

  function Ue(t, e, r, n) {
    var i = r || {};
    if (i.strict ? iv(t, e) : t === e) return !0;
    var o = hv(t), a = hv(e);
    if (o !== a) return !1;
    if (!t || !e || typeof t != "object" && typeof e != "object") return i.strict ? iv(t, e) : t == e;
    var s = n.has(t), u = n.has(e), f;
    if (s && u) {
      if (n.get(t) === n.get(e)) return !0
    } else f = {};
    return s || n.set(t, f), u || n.set(e, f), JA(t, e, i, n)
  }

  function Sv(t) {
    return !t || typeof t != "object" || typeof t.length != "number" || typeof t.copy != "function" || typeof t.slice != "function" || t.length > 0 && typeof t[0] != "number" ? !1 : !!(t.constructor && t.constructor.isBuffer && t.constructor.isBuffer(t))
  }

  function zA(t, e, r, n) {
    if (Ui(t) !== Ui(e)) return !1;
    for (var i = dr(t), o = dr(e), a, s, u; (a = i.next()) && !a.done;) if (a.value && typeof a.value == "object") u || (u = new Mi), Li(u, a.value); else if (!ki(e, a.value)) {
      if (r.strict || !HA(t, e, a.value)) return !1;
      u || (u = new Mi), Li(u, a.value)
    }
    if (u) {
      for (; (s = o.next()) && !s.done;) if (s.value && typeof s.value == "object") {
        if (!wv(u, s.value, r.strict, n)) return !1
      } else if (!r.strict && !ki(t, s.value) && !wv(u, s.value, r.strict, n)) return !1;
      return Ui(u) === 0
    }
    return !0
  }

  function XA(t, e, r, n) {
    if (gv(t) !== gv(e)) return !1;
    for (var i = dr(t), o = dr(e), a, s, u, f, c, l; (a = i.next()) && !a.done;) if (f = a.value[0], c = a.value[1], f && typeof f == "object") u || (u = new Mi), Li(u, f); else if (l = Fi(e, f), typeof l > "u" && !gs(e, f) || !Ue(c, l, r, n)) {
      if (r.strict || !KA(t, e, f, c, r, n)) return !1;
      u || (u = new Mi), Li(u, f)
    }
    if (u) {
      for (; (s = o.next()) && !s.done;) if (f = s.value[0], l = s.value[1], f && typeof f == "object") {
        if (!Ev(u, t, f, l, r, n)) return !1
      } else if (!r.strict && (!t.has(f) || !Ue(Fi(t, f), l, r, n)) && !Ev(u, t, f, l, rv({}, r, {strict: !1}), n)) return !1;
      return Ui(u) === 0
    }
    return !0
  }

  function JA(t, e, r, n) {
    var i, o;
    if (typeof t != typeof e || t == null || e == null || bv(t) !== bv(e) || ov(t) !== ov(e)) return !1;
    var a = av(t), s = av(e);
    if (a !== s) return !1;
    var u = t instanceof Error, f = e instanceof Error;
    if (u !== f || (u || f) && (t.name !== e.name || t.message !== e.message)) return !1;
    var c = fv(t), l = fv(e);
    if (c !== l || (c || l) && (t.source !== e.source || nv(t) !== nv(e))) return !1;
    var h = uv(t), v = uv(e);
    if (h !== v || (h || v) && mv(t) !== mv(e) || r.strict && bs && bs(t) !== bs(e)) return !1;
    var y = vv(t), b = vv(e);
    if (y !== b) return !1;
    if (y || b) {
      if (t.length !== e.length) return !1;
      for (i = 0; i < t.length; i++) if (t[i] !== e[i]) return !1;
      return !0
    }
    var d = Sv(t), m = Sv(e);
    if (d !== m) return !1;
    if (d || m) {
      if (t.length !== e.length) return !1;
      for (i = 0; i < t.length; i++) if (t[i] !== e[i]) return !1;
      return !0
    }
    var w = sv(t), _ = sv(e);
    if (w !== _) return !1;
    if (w || _) return dv(t) !== dv(e) ? !1 : typeof Uint8Array == "function" && Ue(new Uint8Array(t), new Uint8Array(e), r, n);
    var g = cv(t), E = cv(e);
    if (g !== E) return !1;
    if (g || E) return yv(t) !== yv(e) ? !1 : typeof Uint8Array == "function" && Ue(new Uint8Array(t), new Uint8Array(e), r, n);
    if (typeof t != typeof e) return !1;
    var N = lv(t), R = lv(e);
    if (N.length !== R.length) return !1;
    for (N.sort(), R.sort(), i = N.length - 1; i >= 0; i--) if (N[i] != R[i]) return !1;
    for (i = N.length - 1; i >= 0; i--) if (o = N[i], !Ue(t[o], e[o], r, n)) return !1;
    var V = pv(t), ve = pv(e);
    return V !== ve ? !1 : V === "Set" || ve === "Set" ? zA(t, e, r, n) : V === "Map" ? XA(t, e, r, n) : !0
  }

  var YA = function (e, r, n) {
    return Ue(e, r, n, GA())
  };
  const ZA = va(YA);
  var QA = function () {
  }, eN = QA(), Ft = function (t) {
    return t !== eN && t !== null
  }, tN = Ft, rN = Array.prototype.forEach, nN = Object.create, iN = function (t, e) {
    var r;
    for (r in t) e[r] = t[r]
  }, Av = function (t) {
    var e = nN(null);
    return rN.call(arguments, function (r) {
      tN(r) && iN(Object(r), e)
    }), e
  }, oN = function () {
    var t = Math.sign;
    return typeof t != "function" ? !1 : t(10) === 1 && t(-20) === -1
  }, _s, Nv;

  function aN() {
    return Nv || (Nv = 1, _s = function (t) {
      return t = Number(t), isNaN(t) || t === 0 ? t : t > 0 ? 1 : -1
    }), _s
  }

  var sN = oN() ? Math.sign : aN(), uN = sN, fN = Math.abs, cN = Math.floor, lN = function (t) {
      return isNaN(t) ? 0 : (t = Number(t), t === 0 || !isFinite(t) ? t : uN(t) * cN(fN(t)))
    }, hN = lN, pN = Math.max, Lt = function (t) {
      return pN(0, hN(t))
    }, vN = Lt, Iv = function (t, e, r) {
      var n;
      return isNaN(t) ? (n = e, n >= 0 ? r && n ? n - 1 : n : 1) : t === !1 ? !1 : vN(t)
    }, wt = function (t) {
      if (typeof t != "function") throw new TypeError(t + " is not a function");
      return t
    }, dN = Ft, yr = function (t) {
      if (!dN(t)) throw new TypeError("Cannot use null or undefined");
      return t
    }, yN = wt, mN = yr, bN = Function.prototype.bind, Tv = Function.prototype.call, gN = Object.keys,
    _N = Object.prototype.propertyIsEnumerable, wN = function (t, e) {
      return function (r, n) {
        var i, o = arguments[2], a = arguments[3];
        return r = Object(mN(r)), yN(n), i = gN(r), a && i.sort(typeof a == "function" ? bN.call(a, r) : void 0), typeof t != "function" && (t = i[t]), Tv.call(t, i, function (s, u) {
          return _N.call(r, s) ? Tv.call(n, o, r[s], s, r, u) : e
        })
      }
    }, qi = wN("forEach"), kt = {}, xv = {exports: {}}, ON = function () {
      var t = Object.assign, e;
      return typeof t != "function" ? !1 : (e = {foo: "raz"}, t(e, {bar: "dwa"}, {trzy: "trzy"}), e.foo + e.bar + e.trzy === "razdwatrzy")
    }, ws, Dv;

  function EN() {
    return Dv || (Dv = 1, ws = function () {
      try {
        return Object.keys("primitive"), !0
      } catch {
        return !1
      }
    }), ws
  }

  var Os, Pv;

  function SN() {
    if (Pv) return Os;
    Pv = 1;
    var t = Ft, e = Object.keys;
    return Os = function (r) {
      return e(t(r) ? Object(r) : r)
    }, Os
  }

  var Es, $v;

  function AN() {
    return $v || ($v = 1, Es = EN()() ? Object.keys : SN()), Es
  }

  var Ss, Rv;

  function NN() {
    if (Rv) return Ss;
    Rv = 1;
    var t = AN(), e = yr, r = Math.max;
    return Ss = function (n, i) {
      var o, a, s = r(arguments.length, 2), u;
      for (n = Object(e(n)), u = function (f) {
        try {
          n[f] = i[f]
        } catch (c) {
          o || (o = c)
        }
      }, a = 1; a < s; ++a) i = arguments[a], t(i).forEach(u);
      if (o !== void 0) throw o;
      return n
    }, Ss
  }

  var jv = ON() ? Object.assign : NN(), IN = Ft, TN = {function: !0, object: !0}, xN = function (t) {
    return IN(t) && TN[typeof t] || !1
  };
  (function (t) {
    var e = jv, r = xN, n = Ft, i = Error.captureStackTrace;
    t.exports = function (o) {
      var a = new Error(o), s = arguments[1], u = arguments[2];
      return n(u) || r(s) && (u = s, s = null), n(u) && e(a, u), n(s) && (a.code = s), i && i(a, t.exports), a
    }
  })(xv);
  var DN = xv.exports, As = {exports: {}}, Ns, Vv;

  function Cv() {
    if (Vv) return Ns;
    Vv = 1;
    var t = yr, e = Object.defineProperty, r = Object.getOwnPropertyDescriptor, n = Object.getOwnPropertyNames,
      i = Object.getOwnPropertySymbols;
    return Ns = function (o, a) {
      var s, u = Object(t(a));
      if (o = Object(t(o)), n(u).forEach(function (f) {
        try {
          e(o, f, r(a, f))
        } catch (c) {
          s = c
        }
      }), typeof i == "function" && i(u).forEach(function (f) {
        try {
          e(o, f, r(a, f))
        } catch (c) {
          s = c
        }
      }), s !== void 0) throw s;
      return o
    }, Ns
  }

  var Bv = Lt, Mv = function (t, e) {
    return e
  }, Is, Fv, Lv, kv;
  try {
    Object.defineProperty(Mv, "length", {configurable: !0, writable: !1, enumerable: !1, value: 1})
  } catch {
  }
  Mv.length === 1 ? (Is = {configurable: !0, writable: !1, enumerable: !1}, Fv = Object.defineProperty, As.exports = function (t, e) {
    return e = Bv(e), t.length === e ? t : (Is.value = e, Fv(t, "length", Is))
  }) : (kv = Cv(), Lv = function () {
    var t = [];
    return function (e) {
      var r, n = 0;
      if (t[e]) return t[e];
      for (r = []; e--;) r.push("a" + (++n).toString(36));
      return new Function("fn", "return function (" + r.join(", ") + ") { return fn.apply(this, arguments); };")
    }
  }(), As.exports = function (t, e) {
    var r;
    if (e = Bv(e), t.length === e) return t;
    r = Lv(e)(t);
    try {
      kv(r, t)
    } catch {
    }
    return r
  });
  var Uv = As.exports, qv = {exports: {}}, PN = void 0, Wv = function (t) {
    return t !== PN && t !== null
  }, $N = Wv, RN = {object: !0, function: !0, undefined: !0}, jN = function (t) {
    return $N(t) ? hasOwnProperty.call(RN, typeof t) : !1
  }, VN = jN, CN = function (t) {
    if (!VN(t)) return !1;
    try {
      return t.constructor ? t.constructor.prototype === t : !1
    } catch {
      return !1
    }
  }, BN = CN, MN = function (t) {
    if (typeof t != "function" || !hasOwnProperty.call(t, "length")) return !1;
    try {
      if (typeof t.length != "number" || typeof t.call != "function" || typeof t.apply != "function") return !1
    } catch {
      return !1
    }
    return !BN(t)
  }, FN = MN, LN = /^\s*class[\s{/}]/, kN = Function.prototype.toString, UN = function (t) {
    return !(!FN(t) || LN.test(kN.call(t)))
  }, Ts = "razdwatrzy", qN = function () {
    return typeof Ts.contains != "function" ? !1 : Ts.contains("dwa") === !0 && Ts.contains("foo") === !1
  }, xs, Gv;

  function WN() {
    if (Gv) return xs;
    Gv = 1;
    var t = String.prototype.indexOf;
    return xs = function (e) {
      return t.call(this, e, arguments[1]) > -1
    }, xs
  }

  var GN = qN() ? String.prototype.contains : WN(), Wi = Wv, Kv = UN, Hv = jv, zv = Av, pn = GN, KN = qv.exports = function (t, e) {
    var r, n, i, o, a;
    return arguments.length < 2 || typeof t != "string" ? (o = e, e = t, t = null) : o = arguments[2], Wi(t) ? (r = pn.call(t, "c"), n = pn.call(t, "e"), i = pn.call(t, "w")) : (r = i = !0, n = !1), a = {
      value: e,
      configurable: r,
      enumerable: n,
      writable: i
    }, o ? Hv(zv(o), a) : a
  };
  KN.gs = function (t, e, r) {
    var n, i, o, a;
    return typeof t != "string" ? (o = r, r = e, e = t, t = null) : o = arguments[3], Wi(e) ? Kv(e) ? Wi(r) ? Kv(r) || (o = r, r = void 0) : r = void 0 : (o = e, e = r = void 0) : e = void 0, Wi(t) ? (n = pn.call(t, "c"), i = pn.call(t, "e")) : (n = !0, i = !1), a = {
      get: e,
      set: r,
      configurable: n,
      enumerable: i
    }, o ? Hv(zv(o), a) : a
  };
  var Ut = qv.exports, Ds = {exports: {}};
  (function (t, e) {
    var r = Ut, n = wt, i = Function.prototype.apply, o = Function.prototype.call, a = Object.create, s = Object.defineProperty,
      u = Object.defineProperties, f = Object.prototype.hasOwnProperty, c = {configurable: !0, enumerable: !1, writable: !0}, l, h, v, y, b,
      d, m;
    l = function (w, _) {
      var g;
      return n(_), f.call(this, "__ee__") ? g = this.__ee__ : (g = c.value = a(null), s(this, "__ee__", c), c.value = null), g[w] ? typeof g[w] == "object" ? g[w].push(_) : g[w] = [g[w], _] : g[w] = _, this
    }, h = function (w, _) {
      var g, E;
      return n(_), E = this, l.call(this, w, g = function () {
        v.call(E, w, g), i.call(_, this, arguments)
      }), g.__eeOnceListener__ = _, this
    }, v = function (w, _) {
      var g, E, N, R;
      if (n(_), !f.call(this, "__ee__")) return this;
      if (g = this.__ee__, !g[w]) return this;
      if (E = g[w], typeof E == "object") for (R = 0; N = E[R]; ++R) (N === _ || N.__eeOnceListener__ === _) && (E.length === 2 ? g[w] = E[R ? 0 : 1] : E.splice(R, 1)); else (E === _ || E.__eeOnceListener__ === _) && delete g[w];
      return this
    }, y = function (w) {
      var _, g, E, N, R;
      if (f.call(this, "__ee__") && (N = this.__ee__[w], !!N)) if (typeof N == "object") {
        for (g = arguments.length, R = new Array(g - 1), _ = 1; _ < g; ++_) R[_ - 1] = arguments[_];
        for (N = N.slice(), _ = 0; E = N[_]; ++_) i.call(E, this, R)
      } else switch (arguments.length) {
        case 1:
          o.call(N, this);
          break;
        case 2:
          o.call(N, this, arguments[1]);
          break;
        case 3:
          o.call(N, this, arguments[1], arguments[2]);
          break;
        default:
          for (g = arguments.length, R = new Array(g - 1), _ = 1; _ < g; ++_) R[_ - 1] = arguments[_];
          i.call(N, this, R)
      }
    }, b = {on: l, once: h, off: v, emit: y}, d = {
      on: r(l),
      once: r(h),
      off: r(v),
      emit: r(y)
    }, m = u({}, d), t.exports = e = function (w) {
      return w == null ? a(m) : u(Object(w), d)
    }, e.methods = b
  })(Ds, Ds.exports);
  var HN = Ds.exports, Ps, Xv;

  function zN() {
    return Xv || (Xv = 1, Ps = function () {
      var t = Array.from, e, r;
      return typeof t != "function" ? !1 : (e = ["raz", "dwa"], r = t(e), !!(r && r !== e && r[1] === "dwa"))
    }), Ps
  }

  var $s, Jv;

  function XN() {
    return Jv || (Jv = 1, $s = function () {
      return typeof globalThis != "object" || !globalThis ? !1 : globalThis.Array === Array
    }), $s
  }

  var Rs, Yv;

  function JN() {
    if (Yv) return Rs;
    Yv = 1;
    var t = function () {
      if (typeof self == "object" && self) return self;
      if (typeof window == "object" && window) return window;
      throw new Error("Unable to resolve global `this`")
    };
    return Rs = function () {
      if (this) return this;
      try {
        Object.defineProperty(Object.prototype, "__global__", {
          get: function () {
            return this
          }, configurable: !0
        })
      } catch {
        return t()
      }
      try {
        return __global__ || t()
      } finally {
        delete Object.prototype.__global__
      }
    }(), Rs
  }

  var js, Zv;

  function Gi() {
    return Zv || (Zv = 1, js = XN()() ? globalThis : JN()), js
  }

  var Vs, Qv;

  function YN() {
    if (Qv) return Vs;
    Qv = 1;
    var t = Gi(), e = {object: !0, symbol: !0};
    return Vs = function () {
      var r = t.Symbol, n;
      if (typeof r != "function") return !1;
      n = r("test symbol");
      try {
        String(n)
      } catch {
        return !1
      }
      return !(!e[typeof r.iterator] || !e[typeof r.toPrimitive] || !e[typeof r.toStringTag])
    }, Vs
  }

  var Cs, ed;

  function ZN() {
    return ed || (ed = 1, Cs = function (t) {
      return t ? typeof t == "symbol" ? !0 : !t.constructor || t.constructor.name !== "Symbol" ? !1 : t[t.constructor.toStringTag] === "Symbol" : !1
    }), Cs
  }

  var Bs, td;

  function rd() {
    if (td) return Bs;
    td = 1;
    var t = ZN();
    return Bs = function (e) {
      if (!t(e)) throw new TypeError(e + " is not a symbol");
      return e
    }, Bs
  }

  var Ms, nd;

  function QN() {
    if (nd) return Ms;
    nd = 1;
    var t = Ut, e = Object.create, r = Object.defineProperty, n = Object.prototype, i = e(null);
    return Ms = function (o) {
      for (var a = 0, s, u; i[o + (a || "")];) ++a;
      return o += a || "", i[o] = !0, s = "@@" + o, r(n, s, t.gs(null, function (f) {
        u || (u = !0, r(this, s, t(f)), u = !1)
      })), s
    }, Ms
  }

  var Fs, id;

  function eI() {
    if (id) return Fs;
    id = 1;
    var t = Ut, e = Gi().Symbol;
    return Fs = function (r) {
      return Object.defineProperties(r, {
        hasInstance: t("", e && e.hasInstance || r("hasInstance")),
        isConcatSpreadable: t("", e && e.isConcatSpreadable || r("isConcatSpreadable")),
        iterator: t("", e && e.iterator || r("iterator")),
        match: t("", e && e.match || r("match")),
        replace: t("", e && e.replace || r("replace")),
        search: t("", e && e.search || r("search")),
        species: t("", e && e.species || r("species")),
        split: t("", e && e.split || r("split")),
        toPrimitive: t("", e && e.toPrimitive || r("toPrimitive")),
        toStringTag: t("", e && e.toStringTag || r("toStringTag")),
        unscopables: t("", e && e.unscopables || r("unscopables"))
      })
    }, Fs
  }

  var Ls, od;

  function tI() {
    if (od) return Ls;
    od = 1;
    var t = Ut, e = rd(), r = Object.create(null);
    return Ls = function (n) {
      return Object.defineProperties(n, {
        for: t(function (i) {
          return r[i] ? r[i] : r[i] = n(String(i))
        }), keyFor: t(function (i) {
          var o;
          e(i);
          for (o in r) if (r[o] === i) return o
        })
      })
    }, Ls
  }

  var ks, ad;

  function rI() {
    if (ad) return ks;
    ad = 1;
    var t = Ut, e = rd(), r = Gi().Symbol, n = QN(), i = eI(), o = tI(), a = Object.create, s = Object.defineProperties,
      u = Object.defineProperty, f, c, l;
    if (typeof r == "function") try {
      String(r()), l = !0
    } catch {
    } else r = null;
    return c = function (v) {
      if (this instanceof c) throw new TypeError("Symbol is not a constructor");
      return f(v)
    }, ks = f = function h(v) {
      var y;
      if (this instanceof h) throw new TypeError("Symbol is not a constructor");
      return l ? r(v) : (y = a(c.prototype), v = v === void 0 ? "" : String(v), s(y, {__description__: t("", v), __name__: t("", n(v))}))
    }, i(f), o(f), s(c.prototype, {
      constructor: t(f), toString: t("", function () {
        return this.__name__
      })
    }), s(f.prototype, {
      toString: t(function () {
        return "Symbol (" + e(this).__description__ + ")"
      }), valueOf: t(function () {
        return e(this)
      })
    }), u(f.prototype, f.toPrimitive, t("", function () {
      var h = e(this);
      return typeof h == "symbol" ? h : h.toString()
    })), u(f.prototype, f.toStringTag, t("c", "Symbol")), u(c.prototype, f.toStringTag, t("c", f.prototype[f.toStringTag])), u(c.prototype, f.toPrimitive, t("c", f.prototype[f.toPrimitive])), ks
  }

  var Us, sd;

  function nI() {
    return sd || (sd = 1, Us = YN()() ? Gi().Symbol : rI()), Us
  }

  var qs, ud;

  function iI() {
    if (ud) return qs;
    ud = 1;
    var t = Object.prototype.toString, e = t.call(function () {
      return arguments
    }());
    return qs = function (r) {
      return t.call(r) === e
    }, qs
  }

  var Ws, fd;

  function oI() {
    if (fd) return Ws;
    fd = 1;
    var t = Object.prototype.toString, e = RegExp.prototype.test.bind(/^[object [A-Za-z0-9]*Function]$/);
    return Ws = function (r) {
      return typeof r == "function" && e(t.call(r))
    }, Ws
  }

  var Gs, cd;

  function aI() {
    if (cd) return Gs;
    cd = 1;
    var t = Object.prototype.toString, e = t.call("");
    return Gs = function (r) {
      return typeof r == "string" || r && typeof r == "object" && (r instanceof String || t.call(r) === e) || !1
    }, Gs
  }

  var Ks, ld;

  function sI() {
    if (ld) return Ks;
    ld = 1;
    var t = nI().iterator, e = iI(), r = oI(), n = Lt, i = wt, o = yr, a = Ft, s = aI(), u = Array.isArray, f = Function.prototype.call,
      c = {configurable: !0, enumerable: !0, writable: !0, value: null}, l = Object.defineProperty;
    return Ks = function (h) {
      var v = arguments[1], y = arguments[2], b, d, m, w, _, g, E, N, R, V;
      if (h = Object(o(h)), a(v) && i(v), !this || this === Array || !r(this)) {
        if (!v) {
          if (e(h)) return _ = h.length, _ !== 1 ? Array.apply(null, h) : (w = new Array(1), w[0] = h[0], w);
          if (u(h)) {
            for (w = new Array(_ = h.length), d = 0; d < _; ++d) w[d] = h[d];
            return w
          }
        }
        w = []
      } else b = this;
      if (!u(h)) {
        if ((R = h[t]) !== void 0) {
          for (E = i(R).call(h), b && (w = new b), N = E.next(), d = 0; !N.done;) V = v ? f.call(v, y, N.value, d) : N.value, b ? (c.value = V, l(w, d, c)) : w[d] = V, N = E.next(), ++d;
          _ = d
        } else if (s(h)) {
          for (_ = h.length, b && (w = new b), d = 0, m = 0; d < _; ++d) V = h[d], d + 1 < _ && (g = V.charCodeAt(0), g >= 55296 && g <= 56319 && (V += h[++d])), V = v ? f.call(v, y, V, m) : V, b ? (c.value = V, l(w, m, c)) : w[m] = V, ++m;
          _ = m
        }
      }
      if (_ === void 0) for (_ = n(h.length), b && (w = new b(_)), d = 0; d < _; ++d) V = v ? f.call(v, y, h[d], d) : h[d], b ? (c.value = V, l(w, d, c)) : w[d] = V;
      return b && (c.value = null, w.length = _), w
    }, Ks
  }

  var Hs, hd;

  function zs() {
    return hd || (hd = 1, Hs = zN()() ? Array.from : sI()), Hs
  }

  var uI = zs(), fI = Array.isArray, cI = function (t) {
    return fI(t) ? t : uI(t)
  }, lI = cI, hI = Ft, pI = wt, vI = Array.prototype.slice, pd;
  pd = function (t) {
    return this.map(function (e, r) {
      return e ? e(t[r]) : t[r]
    }).concat(vI.call(t, this.length))
  };
  var dI = function (t) {
      return t = lI(t), t.forEach(function (e) {
        hI(e) && pI(e)
      }), pd.bind(t)
    }, Ki = wt, yI = function (t) {
      var e;
      return typeof t == "function" ? {
        set: t,
        get: t
      } : (e = {get: Ki(t.get)}, t.set !== void 0 ? (e.set = Ki(t.set), t.delete && (e.delete = Ki(t.delete)), t.clear && (e.clear = Ki(t.clear)), e) : (e.set = e.get, e))
    }, Hi = DN, zi = Uv, vn = Ut, vd = HN.methods, mI = dI, bI = yI, Xs = Function.prototype.apply, Js = Function.prototype.call,
    dd = Object.create, gI = Object.defineProperties, _I = vd.on, wI = vd.emit, OI = function (t, e, r) {
      var n = dd(null), i, o, a, s, u, f, c, l, h, v, y, b, d, m, w;
      return e !== !1 ? o = e : isNaN(t.length) ? o = 1 : o = t.length, r.normalizer && (v = bI(r.normalizer), a = v.get, s = v.set, u = v.delete, f = v.clear), r.resolvers != null && (w = mI(r.resolvers)), a ? m = zi(function (_) {
        var g, E, N = arguments;
        if (w && (N = w(N)), g = a(N), g !== null && hasOwnProperty.call(n, g)) return y && i.emit("get", g, N, this), n[g];
        if (N.length === 1 ? E = Js.call(t, this, N[0]) : E = Xs.call(t, this, N), g === null) {
          if (g = a(N), g !== null) throw Hi("Circular invocation", "CIRCULAR_INVOCATION");
          g = s(N)
        } else if (hasOwnProperty.call(n, g)) throw Hi("Circular invocation", "CIRCULAR_INVOCATION");
        return n[g] = E, b && i.emit("set", g, null, E), E
      }, o) : e === 0 ? m = function () {
        var _;
        if (hasOwnProperty.call(n, "data")) return y && i.emit("get", "data", arguments, this), n.data;
        if (arguments.length ? _ = Xs.call(t, this, arguments) : _ = Js.call(t, this), hasOwnProperty.call(n, "data")) throw Hi("Circular invocation", "CIRCULAR_INVOCATION");
        return n.data = _, b && i.emit("set", "data", null, _), _
      } : m = function (_) {
        var g, E = arguments, N;
        if (w && (E = w(arguments)), N = String(E[0]), hasOwnProperty.call(n, N)) return y && i.emit("get", N, E, this), n[N];
        if (E.length === 1 ? g = Js.call(t, this, E[0]) : g = Xs.call(t, this, E), hasOwnProperty.call(n, N)) throw Hi("Circular invocation", "CIRCULAR_INVOCATION");
        return n[N] = g, b && i.emit("set", N, null, g), g
      }, i = {
        original: t, memoized: m, profileName: r.profileName, get: function (_) {
          return w && (_ = w(_)), a ? a(_) : String(_[0])
        }, has: function (_) {
          return hasOwnProperty.call(n, _)
        }, delete: function (_) {
          var g;
          hasOwnProperty.call(n, _) && (u && u(_), g = n[_], delete n[_], d && i.emit("delete", _, g))
        }, clear: function () {
          var _ = n;
          f && f(), n = dd(null), i.emit("clear", _)
        }, on: function (_, g) {
          return _ === "get" ? y = !0 : _ === "set" ? b = !0 : _ === "delete" && (d = !0), _I.call(this, _, g)
        }, emit: wI, updateEnv: function () {
          t = i.original
        }
      }, a ? c = zi(function (_) {
        var g, E = arguments;
        w && (E = w(E)), g = a(E), g !== null && i.delete(g)
      }, o) : e === 0 ? c = function () {
        return i.delete("data")
      } : c = function (_) {
        return w && (_ = w(arguments)[0]), i.delete(_)
      }, l = zi(function () {
        var _, g = arguments;
        return e === 0 ? n.data : (w && (g = w(g)), a ? _ = a(g) : _ = String(g[0]), n[_])
      }), h = zi(function () {
        var _, g = arguments;
        return e === 0 ? i.has("data") : (w && (g = w(g)), a ? _ = a(g) : _ = String(g[0]), _ === null ? !1 : i.has(_))
      }), gI(m, {__memoized__: vn(!0), delete: vn(c), clear: vn(i.clear), _get: vn(l), _has: vn(h)}), i
    }, EI = wt, SI = qi, yd = kt, AI = OI, NI = Iv, II = function t(e) {
      var r, n, i;
      if (EI(e), r = Object(arguments[1]), r.async && r.promise) throw new Error("Options 'async' and 'promise' cannot be used together");
      return hasOwnProperty.call(e, "__memoized__") && !r.force ? e : (n = NI(r.length, e.length, r.async && yd.async), i = AI(e, n, r), SI(yd, function (o, a) {
        r[a] && o(r[a], i, r)
      }), t.__profiler__ && t.__profiler__(i), i.updateEnv(), i.memoized)
    }, Ys, md;

  function TI() {
    return md || (md = 1, Ys = function (t) {
      var e, r, n = t.length;
      if (!n) return "";
      for (e = String(t[r = 0]); --n;) e += "" + t[++r];
      return e
    }), Ys
  }

  var Zs, bd;

  function xI() {
    return bd || (bd = 1, Zs = function (t) {
      return t ? function (e) {
        for (var r = String(e[0]), n = 0, i = t; --i;) r += "" + e[++n];
        return r
      } : function () {
        return ""
      }
    }), Zs
  }

  var Qs, gd;

  function DI() {
    return gd || (gd = 1, Qs = function () {
      var t = Number.isNaN;
      return typeof t != "function" ? !1 : !t({}) && t(NaN) && !t(34)
    }), Qs
  }

  var eu, _d;

  function PI() {
    return _d || (_d = 1, eu = function (t) {
      return t !== t
    }), eu
  }

  var tu, wd;

  function $I() {
    return wd || (wd = 1, tu = DI()() ? Number.isNaN : PI()), tu
  }

  var ru, Od;

  function nu() {
    if (Od) return ru;
    Od = 1;
    var t = $I(), e = Lt, r = yr, n = Array.prototype.indexOf, i = Object.prototype.hasOwnProperty, o = Math.abs, a = Math.floor;
    return ru = function (s) {
      var u, f, c, l;
      if (!t(s)) return n.apply(this, arguments);
      for (f = e(r(this).length), c = arguments[1], isNaN(c) ? c = 0 : c >= 0 ? c = a(c) : c = e(this.length) - a(o(c)), u = c; u < f; ++u) if (i.call(this, u) && (l = this[u], t(l))) return u;
      return -1
    }, ru
  }

  var iu, Ed;

  function RI() {
    if (Ed) return iu;
    Ed = 1;
    var t = nu(), e = Object.create;
    return iu = function () {
      var r = 0, n = [], i = e(null);
      return {
        get: function (o) {
          var a = 0, s = n, u, f = o.length;
          if (f === 0) return s[f] || null;
          if (s = s[f]) {
            for (; a < f - 1;) {
              if (u = t.call(s[0], o[a]), u === -1) return null;
              s = s[1][u], ++a
            }
            return u = t.call(s[0], o[a]), u === -1 ? null : s[1][u] || null
          }
          return null
        }, set: function (o) {
          var a = 0, s = n, u, f = o.length;
          if (f === 0) s[f] = ++r; else {
            for (s[f] || (s[f] = [[], []]), s = s[f]; a < f - 1;) u = t.call(s[0], o[a]), u === -1 && (u = s[0].push(o[a]) - 1, s[1].push([[], []])), s = s[1][u], ++a;
            u = t.call(s[0], o[a]), u === -1 && (u = s[0].push(o[a]) - 1), s[1][u] = ++r
          }
          return i[r] = o, r
        }, delete: function (o) {
          var a = 0, s = n, u, f = i[o], c = f.length, l = [];
          if (c === 0) delete s[c]; else if (s = s[c]) {
            for (; a < c - 1;) {
              if (u = t.call(s[0], f[a]), u === -1) return;
              l.push(s, u), s = s[1][u], ++a
            }
            if (u = t.call(s[0], f[a]), u === -1) return;
            for (o = s[1][u], s[0].splice(u, 1), s[1].splice(u, 1); !s[0].length && l.length;) u = l.pop(), s = l.pop(), s[0].splice(u, 1), s[1].splice(u, 1)
          }
          delete i[o]
        }, clear: function () {
          n = [], i = e(null)
        }
      }
    }, iu
  }

  var ou, Sd;

  function jI() {
    if (Sd) return ou;
    Sd = 1;
    var t = nu();
    return ou = function () {
      var e = 0, r = [], n = [];
      return {
        get: function (i) {
          var o = t.call(r, i[0]);
          return o === -1 ? null : n[o]
        }, set: function (i) {
          return r.push(i[0]), n.push(++e), e
        }, delete: function (i) {
          var o = t.call(n, i);
          o !== -1 && (r.splice(o, 1), n.splice(o, 1))
        }, clear: function () {
          r = [], n = []
        }
      }
    }, ou
  }

  var au, Ad;

  function VI() {
    if (Ad) return au;
    Ad = 1;
    var t = nu(), e = Object.create;
    return au = function (r) {
      var n = 0, i = [[], []], o = e(null);
      return {
        get: function (a) {
          for (var s = 0, u = i, f; s < r - 1;) {
            if (f = t.call(u[0], a[s]), f === -1) return null;
            u = u[1][f], ++s
          }
          return f = t.call(u[0], a[s]), f === -1 ? null : u[1][f] || null
        }, set: function (a) {
          for (var s = 0, u = i, f; s < r - 1;) f = t.call(u[0], a[s]), f === -1 && (f = u[0].push(a[s]) - 1, u[1].push([[], []])), u = u[1][f], ++s;
          return f = t.call(u[0], a[s]), f === -1 && (f = u[0].push(a[s]) - 1), u[1][f] = ++n, o[n] = a, n
        }, delete: function (a) {
          for (var s = 0, u = i, f, c = [], l = o[a]; s < r - 1;) {
            if (f = t.call(u[0], l[s]), f === -1) return;
            c.push(u, f), u = u[1][f], ++s
          }
          if (f = t.call(u[0], l[s]), f !== -1) {
            for (a = u[1][f], u[0].splice(f, 1), u[1].splice(f, 1); !u[0].length && c.length;) f = c.pop(), u = c.pop(), u[0].splice(f, 1), u[1].splice(f, 1);
            delete o[a]
          }
        }, clear: function () {
          i = [[], []], o = e(null)
        }
      }
    }, au
  }

  var Nd = {}, su, Id;

  function Td() {
    if (Id) return su;
    Id = 1;
    var t = wt, e = qi, r = Function.prototype.call;
    return su = function (n, i) {
      var o = {}, a = arguments[2];
      return t(i), e(n, function (s, u, f, c) {
        o[u] = r.call(i, a, s, u, f, c)
      }), o
    }, su
  }

  var uu, xd;

  function fu() {
    if (xd) return uu;
    xd = 1;
    var t = function (r) {
      if (typeof r != "function") throw new TypeError(r + " is not a function");
      return r
    }, e = function (r) {
      var n = document.createTextNode(""), i, o, a = 0;
      return new r(function () {
        var s;
        if (i) o && (i = o.concat(i)); else {
          if (!o) return;
          i = o
        }
        if (o = i, i = null, typeof o == "function") {
          s = o, o = null, s();
          return
        }
        for (n.data = a = ++a % 2; o;) s = o.shift(), o.length || (o = null), s()
      }).observe(n, {characterData: !0}), function (s) {
        if (t(s), i) {
          typeof i == "function" ? i = [i, s] : i.push(s);
          return
        }
        i = s, n.data = a = ++a % 2
      }
    };
    return uu = function () {
      if (typeof process == "object" && process && typeof process.nextTick == "function") return process.nextTick;
      if (typeof queueMicrotask == "function") return function (r) {
        queueMicrotask(t(r))
      };
      if (typeof document == "object" && document) {
        if (typeof MutationObserver == "function") return e(MutationObserver);
        if (typeof WebKitMutationObserver == "function") return e(WebKitMutationObserver)
      }
      return typeof setImmediate == "function" ? function (r) {
        setImmediate(t(r))
      } : typeof setTimeout == "function" || typeof setTimeout == "object" ? function (r) {
        setTimeout(t(r), 0)
      } : null
    }(), uu
  }

  var Dd;

  function CI() {
    if (Dd) return Nd;
    Dd = 1;
    var t = zs(), e = Td(), r = Cv(), n = Uv, i = fu(), o = Array.prototype.slice, a = Function.prototype.apply, s = Object.create;
    return kt.async = function (u, f) {
      var c = s(null), l = s(null), h = f.memoized, v = f.original, y, b, d;
      f.memoized = n(function (m) {
        var w = arguments, _ = w[w.length - 1];
        return typeof _ == "function" && (y = _, w = o.call(w, 0, -1)), h.apply(b = this, d = w)
      }, h);
      try {
        r(f.memoized, h)
      } catch {
      }
      f.on("get", function (m) {
        var w, _, g;
        if (y) {
          if (c[m]) {
            typeof c[m] == "function" ? c[m] = [c[m], y] : c[m].push(y), y = null;
            return
          }
          w = y, _ = b, g = d, y = b = d = null, i(function () {
            var E;
            hasOwnProperty.call(l, m) ? (E = l[m], f.emit("getasync", m, g, _), a.call(w, E.context, E.args)) : (y = w, b = _, d = g, h.apply(_, g))
          })
        }
      }), f.original = function () {
        var m, w, _, g;
        return y ? (m = t(arguments), w = function E(N) {
          var R, V, ve = E.id;
          if (ve == null) {
            i(a.bind(E, this, arguments));
            return
          }
          if (delete E.id, R = c[ve], delete c[ve], !!R) return V = t(arguments), f.has(ve) && (N ? f.delete(ve) : (l[ve] = {
            context: this,
            args: V
          }, f.emit("setasync", ve, typeof R == "function" ? 1 : R.length))), typeof R == "function" ? g = a.call(R, this, V) : R.forEach(function (mr) {
            g = a.call(mr, this, V)
          }, this), g
        }, _ = y, y = b = d = null, m.push(w), g = a.call(v, this, m), w.cb = _, y = w, g) : a.call(v, this, arguments)
      }, f.on("set", function (m) {
        if (!y) {
          f.delete(m);
          return
        }
        c[m] ? typeof c[m] == "function" ? c[m] = [c[m], y.cb] : c[m].push(y.cb) : c[m] = y.cb, delete y.cb, y.id = m, y = null
      }), f.on("delete", function (m) {
        var w;
        hasOwnProperty.call(c, m) || l[m] && (w = l[m], delete l[m], f.emit("deleteasync", m, o.call(w.args, 1)))
      }), f.on("clear", function () {
        var m = l;
        l = s(null), f.emit("clearasync", e(m, function (w) {
          return o.call(w.args, 1)
        }))
      })
    }, Nd
  }

  var Pd = {}, cu, $d;

  function BI() {
    if ($d) return cu;
    $d = 1;
    var t = Array.prototype.forEach, e = Object.create;
    return cu = function (r) {
      var n = e(null);
      return t.call(arguments, function (i) {
        n[i] = !0
      }), n
    }, cu
  }

  var lu, Rd;

  function jd() {
    return Rd || (Rd = 1, lu = function (t) {
      return typeof t == "function"
    }), lu
  }

  var hu, Vd;

  function MI() {
    if (Vd) return hu;
    Vd = 1;
    var t = jd();
    return hu = function (e) {
      try {
        return e && t(e.toString) ? e.toString() : String(e)
      } catch {
        throw new TypeError("Passed argument cannot be stringifed")
      }
    }, hu
  }

  var pu, Cd;

  function FI() {
    if (Cd) return pu;
    Cd = 1;
    var t = yr, e = MI();
    return pu = function (r) {
      return e(t(r))
    }, pu
  }

  var vu, Bd;

  function LI() {
    if (Bd) return vu;
    Bd = 1;
    var t = jd();
    return vu = function (e) {
      try {
        return e && t(e.toString) ? e.toString() : String(e)
      } catch {
        return "<Non-coercible to string value>"
      }
    }, vu
  }

  var du, Md;

  function kI() {
    if (Md) return du;
    Md = 1;
    var t = LI(), e = /[\n\r\u2028\u2029]/g;
    return du = function (r) {
      var n = t(r);
      return n.length > 100 && (n = n.slice(0, 99) + "…"), n = n.replace(e, function (i) {
        return JSON.stringify(i).slice(1, -1)
      }), n
    }, du
  }

  var Xi = {exports: {}}, Fd;

  function Ld() {
    if (Fd) return Xi.exports;
    Fd = 1, Xi.exports = t, Xi.exports.default = t;

    function t(e) {
      return !!e && (typeof e == "object" || typeof e == "function") && typeof e.then == "function"
    }

    return Xi.exports
  }

  var kd;

  function UI() {
    if (kd) return Pd;
    kd = 1;
    var t = Td(), e = BI(), r = FI(), n = kI(), i = Ld(), o = fu(), a = Object.create,
      s = e("then", "then:finally", "done", "done:finally");
    return kt.promise = function (u, f) {
      var c = a(null), l = a(null), h = a(null);
      if (u === !0) u = null; else if (u = r(u), !s[u]) throw new TypeError("'" + n(u) + "' is not valid promise mode");
      f.on("set", function (v, y, b) {
        var d = !1;
        if (!i(b)) {
          l[v] = b, f.emit("setasync", v, 1);
          return
        }
        c[v] = 1, h[v] = b;
        var m = function (E) {
          var N = c[v];
          if (d) throw new Error(`Memoizee error: Detected unordered then|done & finally resolution, which in turn makes proper detection of success/failure impossible (when in 'done:finally' mode)
Consider to rely on 'then' or 'done' mode instead.`);
          N && (delete c[v], l[v] = E, f.emit("setasync", v, N))
        }, w = function () {
          d = !0, c[v] && (delete c[v], delete h[v], f.delete(v))
        }, _ = u;
        if (_ || (_ = "then"), _ === "then") {
          var g = function () {
            o(w)
          };
          b = b.then(function (E) {
            o(m.bind(this, E))
          }, g), typeof b.finally == "function" && b.finally(g)
        } else if (_ === "done") {
          if (typeof b.done != "function") throw new Error("Memoizee error: Retrieved promise does not implement 'done' in 'done' mode");
          b.done(m, w)
        } else if (_ === "done:finally") {
          if (typeof b.done != "function") throw new Error("Memoizee error: Retrieved promise does not implement 'done' in 'done:finally' mode");
          if (typeof b.finally != "function") throw new Error("Memoizee error: Retrieved promise does not implement 'finally' in 'done:finally' mode");
          b.done(m), b.finally(w)
        }
      }), f.on("get", function (v, y, b) {
        var d;
        if (c[v]) {
          ++c[v];
          return
        }
        d = h[v];
        var m = function () {
          f.emit("getasync", v, y, b)
        };
        i(d) ? typeof d.done == "function" ? d.done(m) : d.then(function () {
          o(m)
        }) : m()
      }), f.on("delete", function (v) {
        if (delete h[v], c[v]) {
          delete c[v];
          return
        }
        if (hasOwnProperty.call(l, v)) {
          var y = l[v];
          delete l[v], f.emit("deleteasync", v, [y])
        }
      }), f.on("clear", function () {
        var v = l;
        l = a(null), c = a(null), h = a(null), f.emit("clearasync", t(v, function (y) {
          return [y]
        }))
      })
    }, Pd
  }

  var Ud = {}, qd;

  function qI() {
    if (qd) return Ud;
    qd = 1;
    var t = wt, e = qi, r = kt, n = Function.prototype.apply;
    return r.dispose = function (i, o, a) {
      var s;
      if (t(i), a.async && r.async || a.promise && r.promise) {
        o.on("deleteasync", s = function (u, f) {
          n.call(i, null, f)
        }), o.on("clearasync", function (u) {
          e(u, function (f, c) {
            s(c, f)
          })
        });
        return
      }
      o.on("delete", s = function (u, f) {
        i(f)
      }), o.on("clear", function (u) {
        e(u, function (f, c) {
          s(c, f)
        })
      })
    }, Ud
  }

  var Wd = {}, yu, Gd;

  function WI() {
    return Gd || (Gd = 1, yu = 2147483647), yu
  }

  var mu, Kd;

  function GI() {
    if (Kd) return mu;
    Kd = 1;
    var t = Lt, e = WI();
    return mu = function (r) {
      if (r = t(r), r > e) throw new TypeError(r + " exceeds maximum possible timeout");
      return r
    }, mu
  }

  var Hd;

  function KI() {
    if (Hd) return Wd;
    Hd = 1;
    var t = zs(), e = qi, r = fu(), n = Ld(), i = GI(), o = kt, a = Function.prototype, s = Math.max, u = Math.min, f = Object.create;
    return o.maxAge = function (c, l, h) {
      var v, y, b, d;
      c = i(c), c && (v = f(null), y = h.async && o.async || h.promise && o.promise ? "async" : "", l.on("set" + y, function (m) {
        v[m] = setTimeout(function () {
          l.delete(m)
        }, c), typeof v[m].unref == "function" && v[m].unref(), d && (d[m] && d[m] !== "nextTick" && clearTimeout(d[m]), d[m] = setTimeout(function () {
          delete d[m]
        }, b), typeof d[m].unref == "function" && d[m].unref())
      }), l.on("delete" + y, function (m) {
        clearTimeout(v[m]), delete v[m], d && (d[m] !== "nextTick" && clearTimeout(d[m]), delete d[m])
      }), h.preFetch && (h.preFetch === !0 || isNaN(h.preFetch) ? b = .333 : b = s(u(Number(h.preFetch), 1), 0), b && (d = {}, b = (1 - b) * c, l.on("get" + y, function (m, w, _) {
        d[m] || (d[m] = "nextTick", r(function () {
          var g;
          d[m] === "nextTick" && (delete d[m], l.delete(m), h.async && (w = t(w), w.push(a)), g = l.memoized.apply(_, w), h.promise && n(g) && (typeof g.done == "function" ? g.done(a, a) : g.then(a, a)))
        }))
      }))), l.on("clear" + y, function () {
        e(v, function (m) {
          clearTimeout(m)
        }), v = {}, d && (e(d, function (m) {
          m !== "nextTick" && clearTimeout(m)
        }), d = {})
      }))
    }, Wd
  }

  var zd = {}, bu, Xd;

  function HI() {
    if (Xd) return bu;
    Xd = 1;
    var t = Lt, e = Object.create, r = Object.prototype.hasOwnProperty;
    return bu = function (n) {
      var i = 0, o = 1, a = e(null), s = e(null), u = 0, f;
      return n = t(n), {
        hit: function (c) {
          var l = s[c], h = ++u;
          if (a[h] = c, s[c] = h, !l) return ++i, i <= n ? void 0 : (c = a[o], f(c), c);
          if (delete a[l], o === l) for (; !r.call(a, ++o);) ;
        }, delete: f = function (c) {
          var l = s[c];
          if (l && (delete a[l], delete s[c], --i, o === l)) {
            if (!i) {
              u = 0, o = 1;
              return
            }
            for (; !r.call(a, ++o);) ;
          }
        }, clear: function () {
          i = 0, o = 1, a = e(null), s = e(null), u = 0
        }
      }
    }, bu
  }

  var Jd;

  function zI() {
    if (Jd) return zd;
    Jd = 1;
    var t = Lt, e = HI(), r = kt;
    return r.max = function (n, i, o) {
      var a, s, u;
      n = t(n), n && (s = e(n), a = o.async && r.async || o.promise && r.promise ? "async" : "", i.on("set" + a, u = function (f) {
        f = s.hit(f), f !== void 0 && i.delete(f)
      }), i.on("get" + a, u), i.on("delete" + a, s.delete), i.on("clear" + a, s.clear))
    }, zd
  }

  var Yd = {}, Zd;

  function XI() {
    if (Zd) return Yd;
    Zd = 1;
    var t = Ut, e = kt, r = Object.create, n = Object.defineProperties;
    return e.refCounter = function (i, o, a) {
      var s, u;
      s = r(null), u = a.async && e.async || a.promise && e.promise ? "async" : "", o.on("set" + u, function (f, c) {
        s[f] = c || 1
      }), o.on("get" + u, function (f) {
        ++s[f]
      }), o.on("delete" + u, function (f) {
        delete s[f]
      }), o.on("clear" + u, function () {
        s = {}
      }), n(o.memoized, {
        deleteRef: t(function () {
          var f = o.get(arguments);
          return f === null || !s[f] ? null : --s[f] ? !1 : (o.delete(f), !0)
        }), getRefCount: t(function () {
          var f = o.get(arguments);
          return f === null || !s[f] ? 0 : s[f]
        })
      })
    }, Yd
  }

  var JI = Av, YI = Iv, ZI = II, QI = function (t) {
    var e = JI(arguments[1]), r;
    return e.normalizer || (r = e.length = YI(e.length, t.length, e.async), r !== 0 && (e.primitive ? r === !1 ? e.normalizer = TI() : r > 1 && (e.normalizer = xI()(r)) : r === !1 ? e.normalizer = RI()() : r === 1 ? e.normalizer = jI()() : e.normalizer = VI()(r))), e.async && CI(), e.promise && UI(), e.dispose && qI(), e.maxAge && KI(), e.max && zI(), e.refCounter && XI(), ZI(t, e)
  };
  const eT = va(QI);
  return k.ActionCallError = vi, k.Bridge = Tw, k.BridgeActions = xw, k.BridgeEvents = Dw, k.Deferred = J0, k.ErrorDetection = z0, k.Getter = ya, k.InstanceDestroyedError = sr, k.Logger = pi, k.Module = Z0, k.ModuleActions = Q0, k.ModuleData = tw, k.ModuleEvents = ew, k.Plugin = rw, k.PriorityLevel = tn, k.Service = Nw, k.asListenerCreator = Po, k.asObservable = kf, k.blob2uint = Y0, k.bufferedCombineLatest = xg, k.deepEqual = ZA, k.elementsToSubscriptions$ = Pg, k.firstValueFromListener = sg, k.getPacketType = Tg, k.localStore = X0, k.memoizee = eT, k.mobx = G0, k.objDiff = Kl, k.protobuf_ts_runtime = Ig, k.protobuf_ts_runtime_rpc = bw, k.rxjs = ag, k.switchMapBy = Dg, Object.defineProperty(k, Symbol.toStringTag, {value: "Module"}), k
}({});
