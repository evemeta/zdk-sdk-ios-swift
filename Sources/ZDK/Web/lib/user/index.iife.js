var user = function (R, l, p, f, s, g) {
  "use strict";

  class b extends l.ModuleData {
    constructor(e) {
      super(e), this.status = new l.Getter(() => this.parent.state.status), this.clientId = new l.Getter(() => this.parent.state.user?.id), this.clientNickname = new l.Getter(() => this.parent.state.user?.nickname), this._host = new l.Getter(() => this.parent.config.host), this._token = new l.Getter(() => this.parent.state.token)
    }
  }

  class v extends l.ModuleEvents {
    constructor(e) {
      super(e)
    }
  }

  class C extends l.ModuleActions {
    constructor(e) {
      super(e)
    }

    async open(e) {
      f.runInAction(() => {
        this.parent.state.status = "loading", this.parent.state.token = e
      });
      const a = await p.lastValueFrom(this.parent.service.extract$()).catch(r => {
        throw this.close(), r
      });
      return f.runInAction(() => {
        this.parent.state.user = a, this.parent.state.status = "active"
      }), a
    }

    close() {
      f.runInAction(() => {
        this.parent.state.status = "inactive", this.parent.state.token = void 0, this.parent.state.user = void 0
      })
    }
  }

  var M = (t => (t[t.Unknown = 0] = "Unknown", t[t.Chat = 100] = "Chat", t[t.ChatSelect = 101] = "ChatSelect", t[t.ChatEnter = 102] = "ChatEnter", t[t.ChatLeave = 103] = "ChatLeave", t[t.ChatMember = 200] = "ChatMember", t[t.ChatMemberSelect = 201] = "ChatMemberSelect", t[t.ChatMemberKick = 202] = "ChatMemberKick", t[t.ChatMemberMute = 203] = "ChatMemberMute", t[t.ChatMemberUnmute = 204] = "ChatMemberUnmute", t[t.ChatMemberBlock = 205] = "ChatMemberBlock", t[t.ChatMemberUnblock = 206] = "ChatMemberUnblock", t[t.ChatMessage = 300] = "ChatMessage", t[t.ChatMessageSelect = 301] = "ChatMessageSelect", t[t.ChatMessageCreate = 302] = "ChatMessageCreate", t[t.ChatMessageUpdate = 303] = "ChatMessageUpdate", t[t.ChatMessageUpdateContent = 304] = "ChatMessageUpdateContent", t[t.ChatMessageOwnDelete = 305] = "ChatMessageOwnDelete", t[t.ChatMessageAnyDelete = 306] = "ChatMessageAnyDelete", t[t.Room = 400] = "Room", t[t.RoomSelect = 401] = "RoomSelect", t[t.RoomEnter = 402] = "RoomEnter", t[t.RoomLeave = 403] = "RoomLeave", t[t.RoomMember = 500] = "RoomMember", t[t.RoomMemberSelect = 501] = "RoomMemberSelect", t[t.RoomMemberKick = 502] = "RoomMemberKick", t[t.RoomConnection = 600] = "RoomConnection", t[t.RoomConnectionSelect = 601] = "RoomConnectionSelect", t[t.RoomStream = 700] = "RoomStream", t[t.RoomStreamSelect = 701] = "RoomStreamSelect", t[t.RoomStreamCreate = 702] = "RoomStreamCreate", t[t.RoomStreamUpdate = 703] = "RoomStreamUpdate", t[t.RoomStreamDelete = 704] = "RoomStreamDelete", t[t.RoomRestriction = 800] = "RoomRestriction", t[t.RoomRestrictionSelect = 801] = "RoomRestrictionSelect", t[t.RoomRestrictionCreate = 802] = "RoomRestrictionCreate", t[t.RoomRestrictionDelete = 803] = "RoomRestrictionDelete", t))(M || {});

  class U extends s.MessageType {
    constructor() {
      super("user.users.public.server.v1.User", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "avatar",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "fullname", kind: "scalar", T: 9}, {no: 4, name: "nickname", kind: "scalar", T: 9}, {
        no: 5,
        name: "permissions",
        kind: "enum",
        repeat: 1,
        T: () => ["user.users.public.server.v1.Permission", M]
      }])
    }

    create(e) {
      const a = globalThis.Object.create(this.messagePrototype);
      return a.id = "", a.avatar = "", a.fullname = "", a.nickname = "", a.permissions = [], e !== void 0 && s.reflectionMergePartial(this, a, e), a
    }

    internalBinaryRead(e, a, r, n) {
      let o = n ?? this.create(), u = e.pos + a;
      for (; e.pos < u;) {
        let [h, i] = e.tag();
        switch (h) {
          case 1:
            o.id = e.string();
            break;
          case 2:
            o.avatar = e.string();
            break;
          case 3:
            o.fullname = e.string();
            break;
          case 4:
            o.nickname = e.string();
            break;
          case 5:
            if (i === s.WireType.LengthDelimited) for (let B = e.int32() + e.pos; e.pos < B;) o.permissions.push(e.int32()); else o.permissions.push(e.int32());
            break;
          default:
            let c = r.readUnknownField;
            if (c === "throw") throw new globalThis.Error(`Unknown field ${h} (wire type ${i}) for ${this.typeName}`);
            let d = e.skip(i);
            c !== !1 && (c === !0 ? s.UnknownFieldHandler.onRead : c)(this.typeName, o, h, i, d)
        }
      }
      return o
    }

    internalBinaryWrite(e, a, r) {
      if (e.id !== "" && a.tag(1, s.WireType.LengthDelimited).string(e.id), e.avatar !== "" && a.tag(2, s.WireType.LengthDelimited).string(e.avatar), e.fullname !== "" && a.tag(3, s.WireType.LengthDelimited).string(e.fullname), e.nickname !== "" && a.tag(4, s.WireType.LengthDelimited).string(e.nickname), e.permissions.length) {
        a.tag(5, s.WireType.LengthDelimited).fork();
        for (let o = 0; o < e.permissions.length; o++) a.int32(e.permissions[o]);
        a.join()
      }
      let n = r.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, a), a
    }
  }

  const k = new U;

  class T extends s.MessageType {
    constructor() {
      super("user.tokens.public.server.v1.ExtractRequest", [])
    }

    create(e) {
      const a = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, a, e), a
    }

    internalBinaryRead(e, a, r, n) {
      return n ?? this.create()
    }

    internalBinaryWrite(e, a, r) {
      let n = r.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, a), a
    }
  }

  const S = new T;

  class m extends s.MessageType {
    constructor() {
      super("user.tokens.public.server.v1.ExtractResponse", [{no: 1, name: "user", kind: "message", T: () => k}])
    }

    create(e) {
      const a = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, a, e), a
    }

    internalBinaryRead(e, a, r, n) {
      let o = n ?? this.create(), u = e.pos + a;
      for (; e.pos < u;) {
        let [h, i] = e.tag();
        switch (h) {
          case 1:
            o.user = k.internalBinaryRead(e, e.uint32(), r, o.user);
            break;
          default:
            let c = r.readUnknownField;
            if (c === "throw") throw new globalThis.Error(`Unknown field ${h} (wire type ${i}) for ${this.typeName}`);
            let d = e.skip(i);
            c !== !1 && (c === !0 ? s.UnknownFieldHandler.onRead : c)(this.typeName, o, h, i, d)
        }
      }
      return o
    }

    internalBinaryWrite(e, a, r) {
      e.user && k.internalBinaryWrite(e.user, a.tag(1, s.WireType.LengthDelimited).fork(), r).join();
      let n = r.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, a), a
    }
  }

  const E = new m;

  class _ extends s.MessageType {
    constructor() {
      super("user.tokens.public.server.v1.RefreshRequest", [])
    }

    create(e) {
      const a = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, a, e), a
    }

    internalBinaryRead(e, a, r, n) {
      return n ?? this.create()
    }

    internalBinaryWrite(e, a, r) {
      let n = r.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, a), a
    }
  }

  const D = new _;

  class $ extends s.MessageType {
    constructor() {
      super("user.tokens.public.server.v1.RefreshResponse", [{no: 1, name: "token", kind: "scalar", T: 9}])
    }

    create(e) {
      const a = globalThis.Object.create(this.messagePrototype);
      return a.token = "", e !== void 0 && s.reflectionMergePartial(this, a, e), a
    }

    internalBinaryRead(e, a, r, n) {
      let o = n ?? this.create(), u = e.pos + a;
      for (; e.pos < u;) {
        let [h, i] = e.tag();
        switch (h) {
          case 1:
            o.token = e.string();
            break;
          default:
            let c = r.readUnknownField;
            if (c === "throw") throw new globalThis.Error(`Unknown field ${h} (wire type ${i}) for ${this.typeName}`);
            let d = e.skip(i);
            c !== !1 && (c === !0 ? s.UnknownFieldHandler.onRead : c)(this.typeName, o, h, i, d)
        }
      }
      return o
    }

    internalBinaryWrite(e, a, r) {
      e.token !== "" && a.tag(1, s.WireType.LengthDelimited).string(e.token);
      let n = r.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, a), a
    }
  }

  const F = new $, y = new g.ServiceType("user.tokens.public.server.v1.Service", [{
    name: "Extract",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Extract",
        description: "Description: Extract",
        operationId: "Extract"
      }
    },
    I: S,
    O: E
  }, {
    name: "Refresh",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Refresh",
        description: "Description: Refresh",
        operationId: "Refresh"
      }
    },
    I: D,
    O: F
  }]);

  class N {
    constructor(e) {
      this._transport = e, this.typeName = y.typeName, this.methods = y.methods, this.options = y.options
    }

    extract(e, a) {
      const r = this.methods[0], n = this._transport.mergeOptions(a);
      return g.stackIntercept("unary", this._transport, r, n, e)
    }

    refresh(e, a) {
      const r = this.methods[1], n = this._transport.mergeOptions(a);
      return g.stackIntercept("unary", this._transport, r, n, e)
    }
  }

  class W extends l.Service {
    constructor(e) {
      super("https://user." + e.config.host, N, e.data._token)
    }

    extract$() {
      return this.sendRequest(this.service.extract).pipe(p.map(e => e.user))
    }

    refresh$() {
      return this.sendRequest(this.service.refresh).pipe(p.map(e => e.token))
    }
  }

  function L(t) {
    const e = p.interval(w.USER_TOKEN_REFRESH_TIME).pipe(p.concatMap(() => t.service.refresh$()), p.tap({
      next: a => {
        f.runInAction(() => t.state.token = a)
      }, error: a => {
        t.actions.close()
      }
    }));
    return l.Getter.asObservable(!0, t.data.status).pipe(p.switchMap(a => p.iif(() => a === "active", e, p.EMPTY))).subscribe()
  }

  const O = {status: "inactive"};

  class w extends l.Module {
    constructor(e) {
      super({
        name: "User",
        initialState: O,
        config: e.config,
        data: b,
        events: v,
        actions: C,
        statePriority: void 0
      }), this.args = e, window.zdkLatestModules ? window.zdkLatestModules[this.name] = this : window.zdkLatestModules = {[this.name]: this}, this.service = new W(this), this.unlisteners.set("messagesHandlers", L(this))
    }
  }

  w.USER_TOKEN_REFRESH_TIME = 27e5;

  function x(t) {
    return new w(t)
  }

  return R.createUser = x, Object.defineProperty(R, Symbol.toStringTag, {value: "Module"}), R
}({}, core, core.rxjs, core.mobx, core.protobuf_ts_runtime, core.protobuf_ts_runtime_rpc);
