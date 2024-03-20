var chats = function (z, g, _, w, d, s, B, Be) {
  "use strict";
  const We = l => {
    const e = l.context, t = e.messages.entities.map(n => V(n)).reverse();
    return {
      ...e,
      contextStatus: "ready",
      syncStatuses: {chat: "idle", messages: "idle", members: "idle", member: "idle"},
      messages: {...e.messages, entities: t}
    }
  }, le = l => V(l.message), Re = l => V(l.message);

  function V(l, e) {
    return {...l, sendingStatus: "ready", deleteStatus: "idle", updateStatus: "idle", packetTimestamp: e}
  }

  function G(l) {
    return {contextStatus: "loading", syncStatuses: {chat: "idle", messages: "idle", members: "idle", member: "idle"}, chat: {id: l}}
  }

  function Ie(l, e, t, a) {
    const n = BigInt(Date.now());
    return {
      id: l,
      userId: e,
      chatId: t,
      content: a,
      createTime: n,
      updateTime: BigInt(0),
      metadata: {},
      sendingStatus: "loading",
      deleteStatus: "idle",
      updateStatus: "idle",
      packetTimestamp: void 0
    }
  }

  function P(l) {
    return l ? l.contextStatus === "ready" || l.contextStatus === "reloading" : !1
  }

  class Pe extends g.ModuleData {
    constructor(e) {
      super(e), this.chatsIds = new g.Getter(() => this.parent.state.chatsStates.map(t => t.chat.id), w.comparer.shallow), this.getChatStatus = _(t => new g.Getter(() => this.parent.state.chatsStates.find(a => a.chat.id === t)?.contextStatus)), this.getChatMessages = _(t => new g.Getter(() => {
        const a = this.parent.state.chatsStates.find(n => n.chat.id === t);
        return P(a) ? a.messages.entities : void 0
      })), this.getChatMembersAmount = _(t => new g.Getter(() => {
        const a = this.parent.state.chatsStates.find(n => n.chat.id === t);
        if (P(a)) return a.members
      })), this.getChatSyncStatuses = _(t => new g.Getter(() => this.parent.state.chatsStates.find(n => n.chat.id === t)?.syncStatuses)), this.isChatSyncing = _(t => new g.Getter(() => {
        const a = this.getChatSyncStatuses(t).valProxy();
        return a?.chat === "loading" || a?.messages === "loading" || a?.members === "loading" || a?.member === "loading"
      })), this.getChatMetadata = _(t => new g.Getter(() => this.parent.state.chatsStates.find(n => n.chat.id === t)?.chat?.metadata)), this.getClientChatMemberMetadata = _(t => new g.Getter(() => this.parent.state.chatsStates.find(n => n.chat.id === t)?.member?.metadata)), this.getClientChatMemberRestrictions = _(t => new g.Getter(() => this.parent.state.chatsStates.find(n => n.chat.id === t)?.member?.restrictions)), this._getChatContext = _(t => new g.Getter(() => {
        if (!t) return;
        const a = this.parent.state.chatsStates.find(n => n.chat.id === t);
        return P(a) ? a : void 0
      })), this._connectionStatus = new g.Getter(() => this.parent.state.connectionStatus), this._getClientChatMemberId = _(t => new g.Getter(() => {
        const a = this.parent.state.chatsStates.find(n => n.chat.id === t);
        if (P(a)) return a.member.id
      }))
    }
  }

  class Se extends g.ModuleEvents {
    constructor(e) {
      super(e), this.onBufferedCreateMessagePacket$ = new d.Subject, this.onBufferedDeleteMessagePacket$ = new d.Subject, this.onBufferedUpdateMessagePacket$ = new d.Subject, this.onBufferedKickMemberPacket$ = new d.Subject, this.onBufferedBlockMemberPacket$ = new d.Subject, this.onBufferedEnterChatPacket$ = new d.Subject, this.onBufferedLeaveChatPacket$ = new d.Subject, this.onBufferedUpdateChatPacket$ = new d.Subject, this.onBufferedUpdateMemberPacket$ = new d.Subject
    }
  }

  let Ne = class extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.OptionalMap", [{no: 1, name: "value", kind: "map", K: 9, V: {kind: "scalar", T: 9}}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.value = {}, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            this.binaryReadMap1(i.value, e, a);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    binaryReadMap1(e, t, a) {
      let n = t.uint32(), i = t.pos + n, h, c;
      for (; t.pos < i;) {
        let [r, o] = t.tag();
        switch (r) {
          case 1:
            h = t.string();
            break;
          case 2:
            c = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field chat.chats.public.server.v1.OptionalMap.value")
        }
      }
      e[h ?? ""] = c ?? ""
    }

    internalBinaryWrite(e, t, a) {
      for (let i of globalThis.Object.keys(e.value)) t.tag(1, s.WireType.LengthDelimited).fork().tag(1, s.WireType.LengthDelimited).string(i).tag(2, s.WireType.LengthDelimited).string(e.value[i]).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const K = new Ne;
  var x = (l => (l[l.Unknown = 0] = "Unknown", l[l.Ascending = 1] = "Ascending", l[l.Descending = 2] = "Descending", l))(x || {});
  let _e = class extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.Chunk", [{no: 1, name: "size", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "index",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 3, name: "total", kind: "scalar", T: 3, L: 0}, {no: 4, name: "entities", kind: "message", repeat: 1, T: () => R}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.size = 0n, t.index = 0n, t.total = 0n, t.entities = [], e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.size = e.int64().toBigInt();
            break;
          case 2:
            i.index = e.int64().toBigInt();
            break;
          case 3:
            i.total = e.int64().toBigInt();
            break;
          case 4:
            i.entities.push(R.internalBinaryRead(e, e.uint32(), a));
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.size !== 0n && t.tag(1, s.WireType.Varint).int64(e.size), e.index !== 0n && t.tag(2, s.WireType.Varint).int64(e.index), e.total !== 0n && t.tag(3, s.WireType.Varint).int64(e.total);
      for (let i = 0; i < e.entities.length; i++) R.internalBinaryWrite(e.entities[i], t.tag(4, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const H = new _e;
  let Fe = class extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.Query", [{
        no: 1,
        name: "order",
        kind: "enum",
        T: () => ["chat.messages.public.server.v1.Order", x]
      }, {no: 2, name: "limit", kind: "scalar", T: 3, L: 0}, {no: 3, name: "offset", kind: "scalar", T: 3, L: 0}, {
        no: 4,
        name: "condition",
        kind: "message",
        T: () => Q
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.order = 0, t.limit = 0n, t.offset = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.order = e.int32();
            break;
          case 2:
            i.limit = e.int64().toBigInt();
            break;
          case 3:
            i.offset = e.int64().toBigInt();
            break;
          case 4:
            i.condition = Q.internalBinaryRead(e, e.uint32(), a, i.condition);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.order !== 0 && t.tag(1, s.WireType.Varint).int32(e.order), e.limit !== 0n && t.tag(2, s.WireType.Varint).int64(e.limit), e.offset !== 0n && t.tag(3, s.WireType.Varint).int64(e.offset), e.condition && Q.internalBinaryWrite(e.condition, t.tag(4, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const D = new Fe;

  class De extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.Message", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "chat_id", kind: "scalar", T: 9}, {no: 4, name: "content", kind: "scalar", T: 9}, {
        no: 5,
        name: "metadata",
        kind: "map",
        K: 9,
        V: {kind: "scalar", T: 9}
      }, {no: 6, name: "create_time", kind: "scalar", T: 3, L: 0}, {no: 7, name: "update_time", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.userId = "", t.chatId = "", t.content = "", t.metadata = {}, t.createTime = 0n, t.updateTime = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          case 2:
            i.userId = e.string();
            break;
          case 3:
            i.chatId = e.string();
            break;
          case 4:
            i.content = e.string();
            break;
          case 5:
            this.binaryReadMap5(i.metadata, e, a);
            break;
          case 6:
            i.createTime = e.int64().toBigInt();
            break;
          case 7:
            i.updateTime = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    binaryReadMap5(e, t, a) {
      let n = t.uint32(), i = t.pos + n, h, c;
      for (; t.pos < i;) {
        let [r, o] = t.tag();
        switch (r) {
          case 1:
            h = t.string();
            break;
          case 2:
            c = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field chat.messages.public.server.v1.Message.metadata")
        }
      }
      e[h ?? ""] = c ?? ""
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id), e.userId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(3, s.WireType.LengthDelimited).string(e.chatId), e.content !== "" && t.tag(4, s.WireType.LengthDelimited).string(e.content);
      for (let i of globalThis.Object.keys(e.metadata)) t.tag(5, s.WireType.LengthDelimited).fork().tag(1, s.WireType.LengthDelimited).string(i).tag(2, s.WireType.LengthDelimited).string(e.metadata[i]).join();
      e.createTime !== 0n && t.tag(6, s.WireType.Varint).int64(e.createTime), e.updateTime !== 0n && t.tag(7, s.WireType.Varint).int64(e.updateTime);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const R = new De;
  let Le = class extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.Condition", [{no: 1, name: "ids", kind: "scalar", repeat: 2, T: 9}, {
        no: 2,
        name: "chat_ids",
        kind: "scalar",
        repeat: 2,
        T: 9
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.ids = [], t.chatIds = [], e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.ids.push(e.string());
            break;
          case 2:
            i.chatIds.push(e.string());
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      for (let i = 0; i < e.ids.length; i++) t.tag(1, s.WireType.LengthDelimited).string(e.ids[i]);
      for (let i = 0; i < e.chatIds.length; i++) t.tag(2, s.WireType.LengthDelimited).string(e.chatIds[i]);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const Q = new Le;
  let Ee = class extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.Timeframe", [{no: 1, name: "commence", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "complete",
        kind: "scalar",
        T: 3,
        L: 0
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.commence = 0n, t.complete = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.commence = e.int64().toBigInt();
            break;
          case 2:
            i.complete = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.commence !== 0n && t.tag(1, s.WireType.Varint).int64(e.commence), e.complete !== 0n && t.tag(2, s.WireType.Varint).int64(e.complete);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const L = new Ee;
  var de = (l => (l[l.Unknown = 0] = "Unknown", l[l.Ascending = 1] = "Ascending", l[l.Descending = 2] = "Descending", l))(de || {}),
    q = (l => (l[l.Unknown = 0] = "Unknown", l[l.Connected = 1] = "Connected", l[l.Disconnected = 2] = "Disconnected", l))(q || {}),
    he = (l => (l[l.Unknown = 0] = "Unknown", l[l.Mute = 1] = "Mute", l[l.Block = 2] = "Block", l))(he || {});
  let Oe = class extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.Chunk", [{no: 1, name: "size", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "index",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 3, name: "total", kind: "scalar", T: 3, L: 0}, {no: 4, name: "entities", kind: "message", repeat: 1, T: () => I}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.size = 0n, t.index = 0n, t.total = 0n, t.entities = [], e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.size = e.int64().toBigInt();
            break;
          case 2:
            i.index = e.int64().toBigInt();
            break;
          case 3:
            i.total = e.int64().toBigInt();
            break;
          case 4:
            i.entities.push(I.internalBinaryRead(e, e.uint32(), a));
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.size !== 0n && t.tag(1, s.WireType.Varint).int64(e.size), e.index !== 0n && t.tag(2, s.WireType.Varint).int64(e.index), e.total !== 0n && t.tag(3, s.WireType.Varint).int64(e.total);
      for (let i = 0; i < e.entities.length; i++) I.internalBinaryWrite(e.entities[i], t.tag(4, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const Y = new Oe;
  let He = class extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.Query", [{
        no: 1,
        name: "order",
        kind: "enum",
        T: () => ["chat.members.public.server.v1.Order", de]
      }, {no: 2, name: "limit", kind: "scalar", T: 3, L: 0}, {no: 3, name: "offset", kind: "scalar", T: 3, L: 0}, {
        no: 4,
        name: "condition",
        kind: "message",
        T: () => J
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.order = 0, t.limit = 0n, t.offset = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.order = e.int32();
            break;
          case 2:
            i.limit = e.int64().toBigInt();
            break;
          case 3:
            i.offset = e.int64().toBigInt();
            break;
          case 4:
            i.condition = J.internalBinaryRead(e, e.uint32(), a, i.condition);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.order !== 0 && t.tag(1, s.WireType.Varint).int32(e.order), e.limit !== 0n && t.tag(2, s.WireType.Varint).int64(e.limit), e.offset !== 0n && t.tag(3, s.WireType.Varint).int64(e.offset), e.condition && J.internalBinaryWrite(e.condition, t.tag(4, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const E = new He;

  class qe extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.Member", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "chat_id", kind: "scalar", T: 9}, {no: 4, name: "metadata", kind: "map", K: 9, V: {kind: "scalar", T: 9}}, {
        no: 5,
        name: "restrictions",
        kind: "message",
        repeat: 1,
        T: () => X
      }, {no: 6, name: "create_time", kind: "scalar", T: 3, L: 0}, {no: 7, name: "update_time", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.userId = "", t.chatId = "", t.metadata = {}, t.restrictions = [], t.createTime = 0n, t.updateTime = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          case 2:
            i.userId = e.string();
            break;
          case 3:
            i.chatId = e.string();
            break;
          case 4:
            this.binaryReadMap4(i.metadata, e, a);
            break;
          case 5:
            i.restrictions.push(X.internalBinaryRead(e, e.uint32(), a));
            break;
          case 6:
            i.createTime = e.int64().toBigInt();
            break;
          case 7:
            i.updateTime = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    binaryReadMap4(e, t, a) {
      let n = t.uint32(), i = t.pos + n, h, c;
      for (; t.pos < i;) {
        let [r, o] = t.tag();
        switch (r) {
          case 1:
            h = t.string();
            break;
          case 2:
            c = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field chat.members.public.server.v1.Member.metadata")
        }
      }
      e[h ?? ""] = c ?? ""
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id), e.userId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(3, s.WireType.LengthDelimited).string(e.chatId);
      for (let i of globalThis.Object.keys(e.metadata)) t.tag(4, s.WireType.LengthDelimited).fork().tag(1, s.WireType.LengthDelimited).string(i).tag(2, s.WireType.LengthDelimited).string(e.metadata[i]).join();
      for (let i = 0; i < e.restrictions.length; i++) X.internalBinaryWrite(e.restrictions[i], t.tag(5, s.WireType.LengthDelimited).fork(), a).join();
      e.createTime !== 0n && t.tag(6, s.WireType.Varint).int64(e.createTime), e.updateTime !== 0n && t.tag(7, s.WireType.Varint).int64(e.updateTime);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const I = new qe;
  let Ae = class extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.Condition", [{no: 1, name: "ids", kind: "scalar", repeat: 2, T: 9}, {
        no: 2,
        name: "chat_ids",
        kind: "scalar",
        repeat: 2,
        T: 9
      }, {no: 3, name: "statuses", kind: "enum", repeat: 1, T: () => ["chat.members.public.server.v1.Status", q]}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.ids = [], t.chatIds = [], t.statuses = [], e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.ids.push(e.string());
            break;
          case 2:
            i.chatIds.push(e.string());
            break;
          case 3:
            if (r === s.WireType.LengthDelimited) for (let T = e.int32() + e.pos; e.pos < T;) i.statuses.push(e.int32()); else i.statuses.push(e.int32());
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      for (let i = 0; i < e.ids.length; i++) t.tag(1, s.WireType.LengthDelimited).string(e.ids[i]);
      for (let i = 0; i < e.chatIds.length; i++) t.tag(2, s.WireType.LengthDelimited).string(e.chatIds[i]);
      if (e.statuses.length) {
        t.tag(3, s.WireType.LengthDelimited).fork();
        for (let i = 0; i < e.statuses.length; i++) t.int32(e.statuses[i]);
        t.join()
      }
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const J = new Ae;
  let Ve = class extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.Timeframe", [{no: 1, name: "commence", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "complete",
        kind: "scalar",
        T: 3,
        L: 0
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.commence = 0n, t.complete = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.commence = e.int64().toBigInt();
            break;
          case 2:
            i.complete = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.commence !== 0n && t.tag(1, s.WireType.Varint).int64(e.commence), e.complete !== 0n && t.tag(2, s.WireType.Varint).int64(e.complete);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const v = new Ve;

  class xe extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.Restriction", [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: () => ["chat.members.public.server.v1.RestrictionKind", he]
      }, {no: 2, name: "reason", kind: "scalar", T: 9}, {no: 3, name: "create_time", kind: "scalar", T: 3, L: 0}, {
        no: 4,
        name: "expire_time",
        kind: "scalar",
        T: 3,
        L: 0
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.kind = 0, t.reason = "", t.createTime = 0n, t.expireTime = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.kind = e.int32();
            break;
          case 2:
            i.reason = e.string();
            break;
          case 3:
            i.createTime = e.int64().toBigInt();
            break;
          case 4:
            i.expireTime = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.kind !== 0 && t.tag(1, s.WireType.Varint).int32(e.kind), e.reason !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.reason), e.createTime !== 0n && t.tag(3, s.WireType.Varint).int64(e.createTime), e.expireTime !== 0n && t.tag(4, s.WireType.Varint).int64(e.expireTime);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const X = new xe;
  var Z = (l => (l[l.Unknown = 0] = "Unknown", l[l.Dependent = 1] = "Dependent", l[l.Independent = 2] = "Independent", l))(Z || {}),
    pe = (l => (l[l.Unknown = 0] = "Unknown", l[l.Ascending = 1] = "Ascending", l[l.Descending = 2] = "Descending", l))(pe || {});

  class ze extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.Chat", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "kind",
        kind: "enum",
        T: () => ["chat.chats.public.server.v1.Kind", Z]
      }, {no: 3, name: "metadata", kind: "map", K: 9, V: {kind: "scalar", T: 9}}, {
        no: 4,
        name: "create_time",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 5, name: "update_time", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.kind = 0, t.metadata = {}, t.createTime = 0n, t.updateTime = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          case 2:
            i.kind = e.int32();
            break;
          case 3:
            this.binaryReadMap3(i.metadata, e, a);
            break;
          case 4:
            i.createTime = e.int64().toBigInt();
            break;
          case 5:
            i.updateTime = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    binaryReadMap3(e, t, a) {
      let n = t.uint32(), i = t.pos + n, h, c;
      for (; t.pos < i;) {
        let [r, o] = t.tag();
        switch (r) {
          case 1:
            h = t.string();
            break;
          case 2:
            c = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field chat.chats.public.server.v1.Chat.metadata")
        }
      }
      e[h ?? ""] = c ?? ""
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id), e.kind !== 0 && t.tag(2, s.WireType.Varint).int32(e.kind);
      for (let i of globalThis.Object.keys(e.metadata)) t.tag(3, s.WireType.LengthDelimited).fork().tag(1, s.WireType.LengthDelimited).string(i).tag(2, s.WireType.LengthDelimited).string(e.metadata[i]).join();
      e.createTime !== 0n && t.tag(4, s.WireType.Varint).int64(e.createTime), e.updateTime !== 0n && t.tag(5, s.WireType.Varint).int64(e.updateTime);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const N = new ze;

  class Ge extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.Chunk", [{no: 1, name: "size", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "index",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 3, name: "total", kind: "scalar", T: 3, L: 0}, {no: 4, name: "entities", kind: "message", repeat: 1, T: () => N}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.size = 0n, t.index = 0n, t.total = 0n, t.entities = [], e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.size = e.int64().toBigInt();
            break;
          case 2:
            i.index = e.int64().toBigInt();
            break;
          case 3:
            i.total = e.int64().toBigInt();
            break;
          case 4:
            i.entities.push(N.internalBinaryRead(e, e.uint32(), a));
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.size !== 0n && t.tag(1, s.WireType.Varint).int64(e.size), e.index !== 0n && t.tag(2, s.WireType.Varint).int64(e.index), e.total !== 0n && t.tag(3, s.WireType.Varint).int64(e.total);
      for (let i = 0; i < e.entities.length; i++) N.internalBinaryWrite(e.entities[i], t.tag(4, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const j = new Ge;

  class Ke extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.Query", [{
        no: 1,
        name: "order",
        kind: "enum",
        T: () => ["chat.chats.public.server.v1.Order", pe]
      }, {no: 2, name: "limit", kind: "scalar", T: 3, L: 0}, {no: 3, name: "offset", kind: "scalar", T: 3, L: 0}, {
        no: 4,
        name: "condition",
        kind: "message",
        T: () => te
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.order = 0, t.limit = 0n, t.offset = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.order = e.int32();
            break;
          case 2:
            i.limit = e.int64().toBigInt();
            break;
          case 3:
            i.offset = e.int64().toBigInt();
            break;
          case 4:
            i.condition = te.internalBinaryRead(e, e.uint32(), a, i.condition);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.order !== 0 && t.tag(1, s.WireType.Varint).int32(e.order), e.limit !== 0n && t.tag(2, s.WireType.Varint).int64(e.limit), e.offset !== 0n && t.tag(3, s.WireType.Varint).int64(e.offset), e.condition && te.internalBinaryWrite(e.condition, t.tag(4, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const O = new Ke;

  class Qe extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.Context", [{no: 1, name: "chat", kind: "message", T: () => N}, {
        no: 2,
        name: "chat_timeframe",
        kind: "message",
        T: () => $
      }, {no: 3, name: "member", kind: "message", T: () => I}, {no: 4, name: "member_timeframe", kind: "message", T: () => $}, {
        no: 5,
        name: "members",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 6, name: "members_timeframe", kind: "message", T: () => $}, {no: 7, name: "messages", kind: "message", T: () => H}, {
        no: 8,
        name: "messages_timeframe",
        kind: "message",
        T: () => $
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.members = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.chat = N.internalBinaryRead(e, e.uint32(), a, i.chat);
            break;
          case 2:
            i.chatTimeframe = $.internalBinaryRead(e, e.uint32(), a, i.chatTimeframe);
            break;
          case 3:
            i.member = I.internalBinaryRead(e, e.uint32(), a, i.member);
            break;
          case 4:
            i.memberTimeframe = $.internalBinaryRead(e, e.uint32(), a, i.memberTimeframe);
            break;
          case 5:
            i.members = e.int64().toBigInt();
            break;
          case 6:
            i.membersTimeframe = $.internalBinaryRead(e, e.uint32(), a, i.membersTimeframe);
            break;
          case 7:
            i.messages = H.internalBinaryRead(e, e.uint32(), a, i.messages);
            break;
          case 8:
            i.messagesTimeframe = $.internalBinaryRead(e, e.uint32(), a, i.messagesTimeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.chat && N.internalBinaryWrite(e.chat, t.tag(1, s.WireType.LengthDelimited).fork(), a).join(), e.chatTimeframe && $.internalBinaryWrite(e.chatTimeframe, t.tag(2, s.WireType.LengthDelimited).fork(), a).join(), e.member && I.internalBinaryWrite(e.member, t.tag(3, s.WireType.LengthDelimited).fork(), a).join(), e.memberTimeframe && $.internalBinaryWrite(e.memberTimeframe, t.tag(4, s.WireType.LengthDelimited).fork(), a).join(), e.members !== 0n && t.tag(5, s.WireType.Varint).int64(e.members), e.membersTimeframe && $.internalBinaryWrite(e.membersTimeframe, t.tag(6, s.WireType.LengthDelimited).fork(), a).join(), e.messages && H.internalBinaryWrite(e.messages, t.tag(7, s.WireType.LengthDelimited).fork(), a).join(), e.messagesTimeframe && $.internalBinaryWrite(e.messagesTimeframe, t.tag(8, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const ee = new Qe;

  class Ye extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.Condition", [{no: 1, name: "ids", kind: "scalar", repeat: 2, T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.ids = [], e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.ids.push(e.string());
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      for (let i = 0; i < e.ids.length; i++) t.tag(1, s.WireType.LengthDelimited).string(e.ids[i]);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const te = new Ye;

  class Je extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.Timeframe", [{no: 1, name: "commence", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "complete",
        kind: "scalar",
        T: 3,
        L: 0
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.commence = 0n, t.complete = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.commence = e.int64().toBigInt();
            break;
          case 2:
            i.complete = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.commence !== 0n && t.tag(1, s.WireType.Varint).int64(e.commence), e.complete !== 0n && t.tag(2, s.WireType.Varint).int64(e.complete);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const $ = new Je;
  let Xe = class extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.EnterChatPacket", [{no: 1, name: "member", kind: "message", T: () => I}, {
        no: 2,
        name: "timeframe",
        kind: "message",
        T: () => $
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.member = I.internalBinaryRead(e, e.uint32(), a, i.member);
            break;
          case 2:
            i.timeframe = $.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.member && I.internalBinaryWrite(e.member, t.tag(1, s.WireType.LengthDelimited).fork(), a).join(), e.timeframe && $.internalBinaryWrite(e.timeframe, t.tag(2, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const fe = new Xe;
  let Ze = class extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.LeaveChatPacket", [{no: 1, name: "member", kind: "message", T: () => I}, {
        no: 2,
        name: "timeframe",
        kind: "message",
        T: () => $
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.member = I.internalBinaryRead(e, e.uint32(), a, i.member);
            break;
          case 2:
            i.timeframe = $.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.member && I.internalBinaryWrite(e.member, t.tag(1, s.WireType.LengthDelimited).fork(), a).join(), e.timeframe && $.internalBinaryWrite(e.timeframe, t.tag(2, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const ue = new Ze;

  class je extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.CreateChatPacket", [{no: 1, name: "chat", kind: "message", T: () => N}, {
        no: 2,
        name: "timeframe",
        kind: "message",
        T: () => $
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.chat = N.internalBinaryRead(e, e.uint32(), a, i.chat);
            break;
          case 2:
            i.timeframe = $.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.chat && N.internalBinaryWrite(e.chat, t.tag(1, s.WireType.LengthDelimited).fork(), a).join(), e.timeframe && $.internalBinaryWrite(e.timeframe, t.tag(2, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const ge = new je;

  class et extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.UpdateChatPacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "metadata",
        kind: "message",
        T: () => K
      }, {no: 3, name: "timeframe", kind: "message", T: () => $}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          case 2:
            i.metadata = K.internalBinaryRead(e, e.uint32(), a, i.metadata);
            break;
          case 3:
            i.timeframe = $.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id), e.metadata && K.internalBinaryWrite(e.metadata, t.tag(2, s.WireType.LengthDelimited).fork(), a).join(), e.timeframe && $.internalBinaryWrite(e.timeframe, t.tag(3, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const ye = new et;

  class tt extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.DeleteChatPacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "timeframe",
        kind: "message",
        T: () => $
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          case 2:
            i.timeframe = $.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id), e.timeframe && $.internalBinaryWrite(e.timeframe, t.tag(2, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const ke = new tt;
  let nt = class extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.CountRequest", [{no: 1, name: "query", kind: "message", T: () => O}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.query = O.internalBinaryRead(e, e.uint32(), a, i.query);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.query && O.internalBinaryWrite(e.query, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const at = new nt;
  let it = class extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.CountResponse", [{no: 1, name: "total", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.total = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.total = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.total !== 0n && t.tag(1, s.WireType.Varint).int64(e.total);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const st = new it;
  let ot = class extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.SelectRequest", [{no: 1, name: "query", kind: "message", T: () => O}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.query = O.internalBinaryRead(e, e.uint32(), a, i.query);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.query && O.internalBinaryWrite(e.query, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const rt = new ot;
  let ct = class extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.SelectResponse", [{no: 1, name: "chats", kind: "message", repeat: 1, T: () => N}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.chats = [], e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.chats.push(N.internalBinaryRead(e, e.uint32(), a));
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      for (let i = 0; i < e.chats.length; i++) N.internalBinaryWrite(e.chats[i], t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const lt = new ct;
  let dt = class extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.RangeRequest", [{no: 1, name: "query", kind: "message", T: () => O}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.query = O.internalBinaryRead(e, e.uint32(), a, i.query);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.query && O.internalBinaryWrite(e.query, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const ht = new dt;
  let pt = class extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.RangeResponse", [{no: 1, name: "chunk", kind: "message", T: () => j}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.chunk = j.internalBinaryRead(e, e.uint32(), a, i.chunk);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.chunk && j.internalBinaryWrite(e.chunk, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const ft = new pt;

  class ut extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.ContextRequest", [{no: 1, name: "id", kind: "scalar", T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const gt = new ut;

  class yt extends s.MessageType {
    constructor() {
      super("chat.chats.public.server.v1.ContextResponse", [{no: 1, name: "context", kind: "message", T: () => ee}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.context = ee.internalBinaryRead(e, e.uint32(), a, i.context);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.context && ee.internalBinaryWrite(e.context, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const kt = new yt, ne = new B.ServiceType("chat.chats.public.server.v1.Service", [{
    name: "Count",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Count",
        description: "Description: Count",
        operationId: "Count"
      }
    },
    I: at,
    O: st
  }, {
    name: "Range",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Range",
        description: "Description: Range",
        operationId: "Range"
      }
    },
    I: ht,
    O: ft
  }, {
    name: "Select",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Select",
        description: "Description: Select",
        operationId: "Select"
      }
    },
    I: rt,
    O: lt
  }, {
    name: "Context",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Context",
        description: "Description: Context",
        operationId: "Context"
      }
    },
    I: gt,
    O: kt
  }]);
  let mt = class {
    constructor(e) {
      this._transport = e, this.typeName = ne.typeName, this.methods = ne.methods, this.options = ne.options
    }

    count(e, t) {
      const a = this.methods[0], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    range(e, t) {
      const a = this.methods[1], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    select(e, t) {
      const a = this.methods[2], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    context(e, t) {
      const a = this.methods[3], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }
  };

  class wt extends s.MessageType {
    constructor() {
      super("chat.chats.public.client.v1.EnterChatPacket", [{no: 1, name: "id", kind: "scalar", T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const bt = new wt;

  class Tt extends s.MessageType {
    constructor() {
      super("chat.chats.public.client.v1.LeaveChatPacket", [{no: 1, name: "id", kind: "scalar", T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Mt = new Tt;
  let $t = class extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.OptionalMap", [{no: 1, name: "value", kind: "map", K: 9, V: {kind: "scalar", T: 9}}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.value = {}, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            this.binaryReadMap1(i.value, e, a);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    binaryReadMap1(e, t, a) {
      let n = t.uint32(), i = t.pos + n, h, c;
      for (; t.pos < i;) {
        let [r, o] = t.tag();
        switch (r) {
          case 1:
            h = t.string();
            break;
          case 2:
            c = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field chat.members.public.server.v1.OptionalMap.value")
        }
      }
      e[h ?? ""] = c ?? ""
    }

    internalBinaryWrite(e, t, a) {
      for (let i of globalThis.Object.keys(e.value)) t.tag(1, s.WireType.LengthDelimited).fork().tag(1, s.WireType.LengthDelimited).string(i).tag(2, s.WireType.LengthDelimited).string(e.value[i]).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const ae = new $t;

  class vt extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.CreateMemberPacket", [{no: 1, name: "member", kind: "message", T: () => I}, {
        no: 2,
        name: "timeframe",
        kind: "message",
        T: () => v
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.member = I.internalBinaryRead(e, e.uint32(), a, i.member);
            break;
          case 2:
            i.timeframe = v.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.member && I.internalBinaryWrite(e.member, t.tag(1, s.WireType.LengthDelimited).fork(), a).join(), e.timeframe && v.internalBinaryWrite(e.timeframe, t.tag(2, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  new vt;

  class Ct extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.UpdateMemberPacket", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "metadata", kind: "message", T: () => ae}, {no: 4, name: "timeframe", kind: "message", T: () => v}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.metadata = ae.internalBinaryRead(e, e.uint32(), a, i.metadata);
            break;
          case 4:
            i.timeframe = v.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.metadata && ae.internalBinaryWrite(e.metadata, t.tag(3, s.WireType.LengthDelimited).fork(), a).join(), e.timeframe && v.internalBinaryWrite(e.timeframe, t.tag(4, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const me = new Ct;

  class Ut extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.DeleteMemberPacket", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "timeframe", kind: "message", T: () => v}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.timeframe = v.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.timeframe && v.internalBinaryWrite(e.timeframe, t.tag(3, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  new Ut;

  class Bt extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.KickMemberPacket", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "reason", kind: "scalar", T: 9}, {no: 4, name: "timeframe", kind: "message", T: () => v}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", t.reason = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.reason = e.string();
            break;
          case 4:
            i.timeframe = v.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.reason !== "" && t.tag(3, s.WireType.LengthDelimited).string(e.reason), e.timeframe && v.internalBinaryWrite(e.timeframe, t.tag(4, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const we = new Bt;

  class Wt extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.MuteMemberPacket", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "reason", kind: "scalar", T: 9}, {no: 4, name: "duration", kind: "scalar", T: 3, L: 0}, {
        no: 5,
        name: "timeframe",
        kind: "message",
        T: () => v
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", t.reason = "", t.duration = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.reason = e.string();
            break;
          case 4:
            i.duration = e.int64().toBigInt();
            break;
          case 5:
            i.timeframe = v.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.reason !== "" && t.tag(3, s.WireType.LengthDelimited).string(e.reason), e.duration !== 0n && t.tag(4, s.WireType.Varint).int64(e.duration), e.timeframe && v.internalBinaryWrite(e.timeframe, t.tag(5, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const be = new Wt;

  class Rt extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.UnmuteMemberPacket", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "timeframe", kind: "message", T: () => v}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.timeframe = v.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.timeframe && v.internalBinaryWrite(e.timeframe, t.tag(3, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Te = new Rt;

  class It extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.BlockMemberPacket", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "reason", kind: "scalar", T: 9}, {no: 4, name: "duration", kind: "scalar", T: 3, L: 0}, {
        no: 5,
        name: "timeframe",
        kind: "message",
        T: () => v
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", t.reason = "", t.duration = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.reason = e.string();
            break;
          case 4:
            i.duration = e.int64().toBigInt();
            break;
          case 5:
            i.timeframe = v.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.reason !== "" && t.tag(3, s.WireType.LengthDelimited).string(e.reason), e.duration !== 0n && t.tag(4, s.WireType.Varint).int64(e.duration), e.timeframe && v.internalBinaryWrite(e.timeframe, t.tag(5, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Me = new It;

  class Pt extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.UnblockMemberPacket", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "timeframe", kind: "message", T: () => v}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.timeframe = v.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.timeframe && v.internalBinaryWrite(e.timeframe, t.tag(3, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const $e = new Pt;
  let St = class extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.CountRequest", [{no: 1, name: "query", kind: "message", T: () => E}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.query = E.internalBinaryRead(e, e.uint32(), a, i.query);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.query && E.internalBinaryWrite(e.query, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const Nt = new St;
  let _t = class extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.CountResponse", [{no: 1, name: "total", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.total = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.total = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.total !== 0n && t.tag(1, s.WireType.Varint).int64(e.total);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const Ft = new _t;
  let Dt = class extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.SelectRequest", [{no: 1, name: "query", kind: "message", T: () => E}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.query = E.internalBinaryRead(e, e.uint32(), a, i.query);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.query && E.internalBinaryWrite(e.query, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const Lt = new Dt;
  let Et = class extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.SelectResponse", [{no: 1, name: "members", kind: "message", repeat: 1, T: () => I}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.members = [], e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.members.push(I.internalBinaryRead(e, e.uint32(), a));
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      for (let i = 0; i < e.members.length; i++) I.internalBinaryWrite(e.members[i], t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const Ot = new Et;
  let Ht = class extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.RangeRequest", [{no: 1, name: "query", kind: "message", T: () => E}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.query = E.internalBinaryRead(e, e.uint32(), a, i.query);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.query && E.internalBinaryWrite(e.query, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const qt = new Ht;
  let At = class extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.RangeResponse", [{no: 1, name: "chunk", kind: "message", T: () => Y}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.chunk = Y.internalBinaryRead(e, e.uint32(), a, i.chunk);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.chunk && Y.internalBinaryWrite(e.chunk, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  };
  const Vt = new At;

  class xt extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.KickRequest", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "reason", kind: "scalar", T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", t.reason = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.reason = e.string();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.reason !== "" && t.tag(3, s.WireType.LengthDelimited).string(e.reason);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const zt = new xt;

  class Gt extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.KickResponse", [])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      return n ?? this.create()
    }

    internalBinaryWrite(e, t, a) {
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Kt = new Gt;

  class Qt extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.MuteRequest", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "reason", kind: "scalar", T: 9}, {no: 4, name: "duration", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", t.reason = "", t.duration = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.reason = e.string();
            break;
          case 4:
            i.duration = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.reason !== "" && t.tag(3, s.WireType.LengthDelimited).string(e.reason), e.duration !== 0n && t.tag(4, s.WireType.Varint).int64(e.duration);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Yt = new Qt;

  class Jt extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.MuteResponse", [])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      return n ?? this.create()
    }

    internalBinaryWrite(e, t, a) {
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Xt = new Jt;

  class Zt extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.UnmuteRequest", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const jt = new Zt;

  class en extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.UnmuteResponse", [])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      return n ?? this.create()
    }

    internalBinaryWrite(e, t, a) {
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const tn = new en;

  class nn extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.BlockRequest", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "reason", kind: "scalar", T: 9}, {no: 4, name: "duration", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", t.reason = "", t.duration = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.reason = e.string();
            break;
          case 4:
            i.duration = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.reason !== "" && t.tag(3, s.WireType.LengthDelimited).string(e.reason), e.duration !== 0n && t.tag(4, s.WireType.Varint).int64(e.duration);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const an = new nn;

  class sn extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.BlockResponse", [])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      return n ?? this.create()
    }

    internalBinaryWrite(e, t, a) {
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const on = new sn;

  class rn extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.UnblockRequest", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.chatId = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.userId = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.userId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.userId), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const cn = new rn;

  class ln extends s.MessageType {
    constructor() {
      super("chat.members.public.server.v1.UnblockResponse", [])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      return n ?? this.create()
    }

    internalBinaryWrite(e, t, a) {
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const dn = new ln, ie = new B.ServiceType("chat.members.public.server.v1.Service", [{
    name: "Count",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Count",
        description: "Description: Count",
        operationId: "Count"
      }
    },
    I: Nt,
    O: Ft
  }, {
    name: "Range",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Range",
        description: "Description: Range",
        operationId: "Range"
      }
    },
    I: qt,
    O: Vt
  }, {
    name: "Select",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Select",
        description: "Description: Select",
        operationId: "Select"
      }
    },
    I: Lt,
    O: Ot
  }, {
    name: "Kick",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Kick",
        description: "Description: Kick",
        operationId: "Kick"
      }
    },
    I: zt,
    O: Kt
  }, {
    name: "Mute",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Mute",
        description: "Description: Mute",
        operationId: "Mute"
      }
    },
    I: Yt,
    O: Xt
  }, {
    name: "Unmute",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Unmute",
        description: "Description: Unmute",
        operationId: "Unmute"
      }
    },
    I: jt,
    O: tn
  }, {
    name: "Block",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Block",
        description: "Description: Block",
        operationId: "Block"
      }
    },
    I: an,
    O: on
  }, {
    name: "Unblock",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Unblock",
        description: "Description: Unblock",
        operationId: "Unblock"
      }
    },
    I: cn,
    O: dn
  }]);
  let hn = class {
    constructor(e) {
      this._transport = e, this.typeName = ie.typeName, this.methods = ie.methods, this.options = ie.options
    }

    count(e, t) {
      const a = this.methods[0], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    range(e, t) {
      const a = this.methods[1], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    select(e, t) {
      const a = this.methods[2], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    kick(e, t) {
      const a = this.methods[3], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    mute(e, t) {
      const a = this.methods[4], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    unmute(e, t) {
      const a = this.methods[5], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    block(e, t) {
      const a = this.methods[6], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    unblock(e, t) {
      const a = this.methods[7], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }
  };

  class pn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.OptionalMap", [{no: 1, name: "value", kind: "map", K: 9, V: {kind: "scalar", T: 9}}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.value = {}, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            this.binaryReadMap1(i.value, e, a);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    binaryReadMap1(e, t, a) {
      let n = t.uint32(), i = t.pos + n, h, c;
      for (; t.pos < i;) {
        let [r, o] = t.tag();
        switch (r) {
          case 1:
            h = t.string();
            break;
          case 2:
            c = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field chat.messages.public.server.v1.OptionalMap.value")
        }
      }
      e[h ?? ""] = c ?? ""
    }

    internalBinaryWrite(e, t, a) {
      for (let i of globalThis.Object.keys(e.value)) t.tag(1, s.WireType.LengthDelimited).fork().tag(1, s.WireType.LengthDelimited).string(i).tag(2, s.WireType.LengthDelimited).string(e.value[i]).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const se = new pn;

  class fn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.OptionalString", [{no: 1, name: "value", kind: "scalar", T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.value = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.value = e.string();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.value !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.value);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const A = new fn;

  class un extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.CreateMessagePacket", [{no: 1, name: "message", kind: "message", T: () => R}, {
        no: 2,
        name: "timeframe",
        kind: "message",
        T: () => L
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.message = R.internalBinaryRead(e, e.uint32(), a, i.message);
            break;
          case 2:
            i.timeframe = L.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.message && R.internalBinaryWrite(e.message, t.tag(1, s.WireType.LengthDelimited).fork(), a).join(), e.timeframe && L.internalBinaryWrite(e.timeframe, t.tag(2, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const ve = new un;

  class gn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.UpdateMessagePacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "content", kind: "message", T: () => A}, {no: 4, name: "metadata", kind: "message", T: () => se}, {
        no: 5,
        name: "timeframe",
        kind: "message",
        T: () => L
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.chatId = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.content = A.internalBinaryRead(e, e.uint32(), a, i.content);
            break;
          case 4:
            i.metadata = se.internalBinaryRead(e, e.uint32(), a, i.metadata);
            break;
          case 5:
            i.timeframe = L.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.content && A.internalBinaryWrite(e.content, t.tag(3, s.WireType.LengthDelimited).fork(), a).join(), e.metadata && se.internalBinaryWrite(e.metadata, t.tag(4, s.WireType.LengthDelimited).fork(), a).join(), e.timeframe && L.internalBinaryWrite(e.timeframe, t.tag(5, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Ce = new gn;

  class yn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.DeleteMessagePacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "chat_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "timeframe", kind: "message", T: () => L}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.chatId = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          case 2:
            i.chatId = e.string();
            break;
          case 3:
            i.timeframe = L.internalBinaryRead(e, e.uint32(), a, i.timeframe);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id), e.chatId !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.chatId), e.timeframe && L.internalBinaryWrite(e.timeframe, t.tag(3, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Ue = new yn;

  class kn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.CountRequest", [{no: 1, name: "query", kind: "message", T: () => D}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.query = D.internalBinaryRead(e, e.uint32(), a, i.query);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.query && D.internalBinaryWrite(e.query, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const mn = new kn;

  class wn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.CountResponse", [{no: 1, name: "total", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.total = 0n, e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.total = e.int64().toBigInt();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.total !== 0n && t.tag(1, s.WireType.Varint).int64(e.total);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const bn = new wn;

  class Tn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.SelectRequest", [{no: 1, name: "query", kind: "message", T: () => D}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.query = D.internalBinaryRead(e, e.uint32(), a, i.query);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.query && D.internalBinaryWrite(e.query, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Mn = new Tn;

  class $n extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.SelectResponse", [{no: 1, name: "messages", kind: "message", repeat: 1, T: () => R}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.messages = [], e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.messages.push(R.internalBinaryRead(e, e.uint32(), a));
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      for (let i = 0; i < e.messages.length; i++) R.internalBinaryWrite(e.messages[i], t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const vn = new $n;

  class Cn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.RangeRequest", [{no: 1, name: "query", kind: "message", T: () => D}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.query = D.internalBinaryRead(e, e.uint32(), a, i.query);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.query && D.internalBinaryWrite(e.query, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Un = new Cn;

  class Bn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.RangeResponse", [{no: 1, name: "chunk", kind: "message", T: () => H}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.chunk = H.internalBinaryRead(e, e.uint32(), a, i.chunk);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.chunk && H.internalBinaryWrite(e.chunk, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Wn = new Bn;

  class Rn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.CreateRequest", [{no: 1, name: "chat_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.chatId = "", t.content = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.chatId = e.string();
            break;
          case 2:
            i.content = e.string();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.chatId !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.chatId), e.content !== "" && t.tag(2, s.WireType.LengthDelimited).string(e.content);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const In = new Rn;

  class Pn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.CreateResponse", [{no: 1, name: "message", kind: "message", T: () => R}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.message = R.internalBinaryRead(e, e.uint32(), a, i.message);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.message && R.internalBinaryWrite(e.message, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Sn = new Pn;

  class Nn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.UpdateRequest", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "content",
        kind: "message",
        T: () => A
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          case 2:
            i.content = A.internalBinaryRead(e, e.uint32(), a, i.content);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id), e.content && A.internalBinaryWrite(e.content, t.tag(2, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const _n = new Nn;

  class Fn extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.UpdateResponse", [{no: 1, name: "message", kind: "message", T: () => R}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.message = R.internalBinaryRead(e, e.uint32(), a, i.message);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.message && R.internalBinaryWrite(e.message, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Dn = new Fn;

  class Ln extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.DeleteRequest", [{no: 1, name: "id", kind: "scalar", T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.id = e.string();
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.id !== "" && t.tag(1, s.WireType.LengthDelimited).string(e.id);
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const En = new Ln;

  class On extends s.MessageType {
    constructor() {
      super("chat.messages.public.server.v1.DeleteResponse", [{no: 1, name: "message", kind: "message", T: () => R}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && s.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, a, n) {
      let i = n ?? this.create(), h = e.pos + t;
      for (; e.pos < h;) {
        let [c, r] = e.tag();
        switch (c) {
          case 1:
            i.message = R.internalBinaryRead(e, e.uint32(), a, i.message);
            break;
          default:
            let o = a.readUnknownField;
            if (o === "throw") throw new globalThis.Error(`Unknown field ${c} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            o !== !1 && (o === !0 ? s.UnknownFieldHandler.onRead : o)(this.typeName, i, c, r, p)
        }
      }
      return i
    }

    internalBinaryWrite(e, t, a) {
      e.message && R.internalBinaryWrite(e.message, t.tag(1, s.WireType.LengthDelimited).fork(), a).join();
      let n = a.writeUnknownFields;
      return n !== !1 && (n == !0 ? s.UnknownFieldHandler.onWrite : n)(this.typeName, e, t), t
    }
  }

  const Hn = new On, oe = new B.ServiceType("chat.messages.public.server.v1.Service", [{
    name: "Count",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Count",
        description: "Description: Count",
        operationId: "Count"
      }
    },
    I: mn,
    O: bn
  }, {
    name: "Range",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Range",
        description: "Description: Range",
        operationId: "Range"
      }
    },
    I: Un,
    O: Wn
  }, {
    name: "Select",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Select",
        description: "Description: Select",
        operationId: "Select"
      }
    },
    I: Mn,
    O: vn
  }, {
    name: "Create",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Create",
        description: "Description: Create",
        operationId: "Create"
      }
    },
    I: In,
    O: Sn
  }, {
    name: "Update",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Update",
        description: "Description: Update",
        operationId: "Update"
      }
    },
    I: _n,
    O: Dn
  }, {
    name: "Delete",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Delete",
        description: "Description: Delete",
        operationId: "Delete"
      }
    },
    I: En,
    O: Hn
  }]);

  class qn {
    constructor(e) {
      this._transport = e, this.typeName = oe.typeName, this.methods = oe.methods, this.options = oe.options
    }

    count(e, t) {
      const a = this.methods[0], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    range(e, t) {
      const a = this.methods[1], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    select(e, t) {
      const a = this.methods[2], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    create(e, t) {
      const a = this.methods[3], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    update(e, t) {
      const a = this.methods[4], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }

    delete(e, t) {
      const a = this.methods[5], n = this._transport.mergeOptions(t);
      return B.stackIntercept("unary", this._transport, a, n, e)
    }
  }

  class An extends g.ModuleActions {
    constructor(e) {
      super(e), this._sendMessageQueue = {
        queueOff: !1, _queue: [], createNewTask: function () {
          if (this.queueOff) return {completeTask: () => null, previousTask: Promise.resolve()};
          const t = new g.Deferred, a = this._queue.at(-1);
          return this._queue.push(t), {
            completeTask: () => {
              t.resolve(), this._queue.shift()
            }, previousTask: a?.promise || Promise.resolve()
          }
        }
      }
    }

    async joinChat(e) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (joinChat) while module is not connected with WebSocket.");
      if (this.parent.state.chatsStates.find(h => h.chat.id === e)) throw new g.ActionCallError("Cannot join to a chat that you have joined already.");
      w.runInAction(() => {
        this.parent.state.chatsStates.push(G(e))
      });
      const a = this.parent.state.chatsStates.findIndex(h => h.chat.id === e);
      await this._sendJoinPacketIfNeed(e);
      const n = await d.firstValueFrom(this.parent.chatsService.context$({id: e})).catch(h => {
        throw w.runInAction(() => {
          this.parent.state.chatsStates.splice(a, 1)
        }), h
      }), i = this.parent.state.chatsStates.findIndex(h => h.chat.id === e);
      if (i < 0) throw new g.ActionCallError("That chat that you had been joining was left - you probably used leaveChat during loading join.");
      return w.runInAction(() => this.parent.state.chatsStates[i] = n), n
    }

    async leaveChat(e) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (leaveChat) while module is not connected with WebSocket.");
      const t = this.parent.state.chatsStates.findIndex(n => n.chat.id === e), a = this.parent.state.chatsStates[t];
      if (t < 0) throw new g.ActionCallError("Cannot leave a chat that you have not joined - use joinChat before");
      return await this.parent.webSocketChatBridge.actions._sendLeaveChatPacket(e), w.runInAction(() => {
        this.parent.state.chatsStates.splice(t, 1)
      }), a
    }

    async deleteMessage(e, t) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (deleteMessage) while module is not connected with WebSocket.");
      const a = this.parent.state.chatsStates.find(r => r.chat.id === e);
      if (!a) throw new g.ActionCallError("Cannot delete a message from a chat you have not joined - use joinChat before.");
      if (!P(a)) throw new g.ActionCallError("Cannot delete a message from a chat that is loading - wait for joinChat to finish.");
      const n = a.messages.entities.find(r => r.id === t);
      if (!n) throw new g.ActionCallError("Cannot delete not existing a message - a message with this id does not exist in the selected chat.");
      const i = n.sendingStatus;
      if (i === "loading") throw new g.ActionCallError("You can only delete a message with status ready or interrupted.");
      if (n.deleteStatus === "loading") throw new g.ActionCallError("The message is already being deleted.");
      if (n.updateStatus === "loading") throw new g.ActionCallError("The message is being updated. You can not delete it in that moment.");
      switch (i) {
        case"ready":
          return w.runInAction(() => n.deleteStatus = "loading"), await d.firstValueFrom(this.parent.chatMessagesService.deleteMessage$({id: n.id})).catch(r => {
            throw w.runInAction(() => n.deleteStatus = "interrupted"), r
          }), this._removeMessageFromChat(n.id, n.chatId), n;
        case"interrupted":
          return this._removeMessageFromChat(n.id, n.chatId), n
      }
    }

    async updateMessage(e, t, a) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (updateMessage) while module is not connected with WebSocket.");
      const n = this.parent.state.chatsStates.find(p => p.chat.id === e);
      if (!n) throw new g.ActionCallError("Cannot update a message from a chat you have not joined - use joinChat before.");
      if (!P(n)) throw new g.ActionCallError("Cannot update a message from a chat that is loading - wait for joinChat to finish.");
      const i = n.messages.entities.find(p => p.id === t);
      if (!i) throw new g.ActionCallError("Cannot update not existing a message - a message with this id does not exist in the selected chat.");
      if (i.sendingStatus !== "ready") throw new g.ActionCallError("You can only update a message with status ready.");
      if (i.deleteStatus === "loading") throw new g.ActionCallError("The message is being deleted. You can not update it in that moment.");
      if (i.updateStatus === "loading") throw new g.ActionCallError("The message is being updated. You can not update it in that moment.");
      w.runInAction(() => i.updateStatus = "loading");
      const o = await d.firstValueFrom(this.parent.chatMessagesService.updateMessage$(i.id, a)).catch(p => {
        throw w.runInAction(() => i.updateStatus = "interrupted"), p
      });
      return this._insertMessageToChat(o, i), o
    }

    async resendMessage(e, t) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (resendMessage) while module is not connected with WebSocket.");
      const a = this.parent.state.chatsStates.find(h => h.chat.id === e);
      if (!a) throw new g.ActionCallError("Cannot send a message to a chat you have not joined - use joinChat before.");
      if (!P(a)) throw new g.ActionCallError("Cannot send a message to a chat that is loading - wait for joinChat to finish.");
      const n = a.messages.entities.find(h => h.id === t);
      if (!n) throw new g.ActionCallError("Cannot resend not existing a message - a message with this id does not exist in the selected chat.");
      if (n.sendingStatus !== "interrupted") throw new g.ActionCallError("You can only resend a message that failed to be send - it needs to have status interrupted.");
      w.runInAction(() => n.sendingStatus = "loading");
      const i = await d.firstValueFrom(this.parent.chatMessagesService.sendMessage$({chatId: e, content: n.content})).catch(h => {
        throw w.runInAction(() => n.sendingStatus = "interrupted"), h
      });
      return this._insertMessageToChat(i, n), i
    }

    async sendMessage(e, t) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (sendMessage) while module is not connected with WebSocket.");
      const a = this.parent.state.chatsStates.find(o => o.chat.id === e);
      if (!a) throw new g.ActionCallError("Cannot send a message to a chat you have not joined - use joinChat before.");
      if (!P(a)) throw new g.ActionCallError("Cannot send a message to a chat that is loading - wait for joinChat to finish.");
      const n = crypto.randomUUID() + "-temp", i = this.parent.userModule.data.clientId.val(), h = Ie(n, i, e, t),
        c = this._sendMessageQueue.createNewTask();
      w.runInAction(() => {
        a.messages.entities.push(h)
      }), await c.previousTask;
      const r = await d.firstValueFrom(this.parent.chatMessagesService.sendMessage$({chatId: e, content: t})).catch(o => {
        const p = a.messages.entities.find(T => T.id === n);
        throw w.runInAction(() => p.sendingStatus = "interrupted"), c.completeTask(), o
      });
      return this._insertMessageToChat(r, h), c.completeTask(), r
    }

    async blockChatMember(e, t, a, n) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (blockChatMember) while module is not connected with WebSocket.");
      const i = n ?? "", h = BigInt(a);
      await d.firstValueFrom(this.parent.chatMembersService.blockChatMember$({chatId: e, userId: t, duration: h, reason: i}))
    }

    async unblockChatMember(e, t) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (unblockChatMember) while module is not connected with WebSocket.");
      await d.firstValueFrom(this.parent.chatMembersService.unblockChatMember$({chatId: e, userId: t}))
    }

    async muteChatMember(e, t, a, n) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (muteChatMember) while module is not connected with WebSocket.");
      const i = n ?? "", h = BigInt(a);
      await d.firstValueFrom(this.parent.chatMembersService.muteChatMember$({chatId: e, userId: t, duration: h, reason: i}))
    }

    async unmuteChatMember(e, t) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (unmuteChatMember) while module is not connected with WebSocket.");
      await d.firstValueFrom(this.parent.chatMembersService.unmuteChatMember$({chatId: e, userId: t}))
    }

    async kickChatMember(e, t, a) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (kickChatMember) while module is not connected with WebSocket.");
      const n = a ?? "";
      await d.firstValueFrom(this.parent.chatMembersService.kickChatMember$({chatId: e, userId: t, reason: n}))
    }

    async _fetchChat(e) {
      this.parent.state.chatsStates.findIndex(h => h.chat.id === e) >= 0 ? w.runInAction(() => {
        this.parent.state.chatsStates[i] = G(e)
      }) : w.runInAction(() => {
        this.parent.state.chatsStates.push(G(e))
      });
      const a = this.parent.state.chatsStates.findIndex(h => h.chat.id === e),
        n = await d.firstValueFrom(this.parent.chatsService.context$({id: e})).catch(h => {
          throw w.runInAction(() => {
            this.parent.state.chatsStates.splice(a, 1)
          }), h
        }), i = this.parent.state.chatsStates.findIndex(h => h.chat.id === e);
      if (i < 0) throw new g.ActionCallError("That chat that you had been joining was left - you probably used leaveChat during loading join.");
      return w.runInAction(() => this.parent.state.chatsStates[i] = n), n
    }

    async _reconnectWithChat(e) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (reconnectWithChat) while module is not connected with WebSocket.");
      const t = this.parent.state.chatsStates.find(h => h.chat.id === e);
      if (!t) throw new g.ActionCallError("Can not reconnect with chat that you have not joined before.");
      if (t.chat.kind === Z.Dependent) return;
      w.runInAction(() => t.contextStatus = "reloading");
      const a = this.parent.state.chatsStates.findIndex(h => h.chat.id === e);
      await this._sendJoinPacketIfNeed(e);
      const n = await d.firstValueFrom(this.parent.chatsService.context$({id: e})).catch(h => {
        throw w.runInAction(() => {
          this.parent.state.chatsStates.splice(a, 1)
        }), h
      }), i = this.parent.state.chatsStates.findIndex(h => h.chat.id === e);
      if (i < 0) throw new g.ActionCallError("That chat that you had been joining was left - you probably used leaveChat during loading join.");
      w.runInAction(() => {
        this.parent.state.chatsStates[i] = n
      })
    }

    _removeMember(e) {
      const t = this.parent.state.chatsStates.findIndex(n => n.chat.id === e), a = this.parent.state.chatsStates[t].members;
      t >= 0 && a && w.runInAction(() => {
        this.parent.state.chatsStates[t].members -= BigInt(1)
      })
    }

    _addMember(e) {
      const t = this.parent.state.chatsStates.findIndex(n => n.chat.id === e), a = this.parent.state.chatsStates[t].members;
      t >= 0 && a && w.runInAction(() => {
        this.parent.state.chatsStates[t].members += BigInt(1)
      })
    }

    _removeMessageFromChat(e, t) {
      const a = this.parent.state.chatsStates.find(i => i.chat.id === t);
      if (!a || !P(a)) return;
      const n = a.messages.entities.findIndex(i => i.id === e);
      n < 0 || w.runInAction(() => {
        a.messages.entities.splice(n, 1)
      })
    }

    _updateMessageFromChat(e, t, a, n, i) {
      if (!n && !i) return;
      const h = this.parent.state.chatsStates.find(r => r.chat.id === e);
      if (!h || !P(h)) return;
      const c = h.messages.entities.find(r => r.id === t);
      c && w.runInAction(() => {
        i && (c.metadata = i), n && (c.content = n), c.updateTime = a
      })
    }

    _insertMessageToChat(e, t) {
      const a = this.parent.state.chatsStates.find(c => c.chat.id === e.chatId);
      if (!a || !P(a)) return;
      const n = a.messages.entities;
      let i = 0;
      for (let c = n.length - 1; c >= 0; c--) if (n[c].sendingStatus !== "loading" && n[c].createTime < e.createTime) {
        i = c + 1;
        break
      }
      const h = t && a.messages.entities.findIndex(c => c.id === t?.id);
      w.runInAction(() => {
        h !== void 0 && h >= 0 && a.messages.entities.splice(h, 1), a.messages.entities.splice(i, 0, e)
      })
    }

    _removeChat(e) {
      const t = this.parent.state.chatsStates.findIndex(a => a.chat.id === e);
      t < 0 || w.runInAction(() => {
        this.parent.state.chatsStates.splice(t, 1)
      })
    }

    async _sendJoinPacketIfNeed(e) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (_sendJoinPacketIfNeed) while module is not connected with WebSocket.");
      const t = this.parent.state.chatsStates.findIndex(n => n.chat.id === e);
      this.parent.webSocketModule.data._subjects.val().filter(n => n.includes("chat/")).find(n => n.includes(e)) || await this.parent.webSocketChatBridge.actions._sendEnterChatPacket(e).catch(n => {
        throw w.runInAction(() => {
          this.parent.state.chatsStates.splice(t, 1)
        }), n
      })
    }

    async _sendLeavePacketIfNeed(e) {
      if (this.parent.data._connectionStatus.val() === "disconnected") throw new g.ActionCallError("Can not perform this action (_sendJoinPacketIfNeed) while module is not connected with WebSocket.");
      const t = this.parent.state.chatsStates.findIndex(n => n.chat.id === e);
      this.parent.webSocketModule.data._subjects.val().filter(n => n.includes("chat/")).find(n => n.includes(e)) && await this.parent.webSocketChatBridge.actions._sendLeaveChatPacket(e).catch(n => {
        throw w.runInAction(() => {
          this.parent.state.chatsStates.splice(t, 1)
        }), n
      })
    }
  }

  class Vn extends g.Service {
    constructor(e) {
      super("https://chat." + e.userModule.data._host.val(), mt, e.userModule.data._token)
    }

    context$(e) {
      return this.sendRequest(this.service.context, e).pipe(d.map(We))
    }

    countChatMembers$(e) {
      return this.sendRequest(this.service.context, e).pipe(d.map(t => t.context.members))
    }

    chat$(e) {
      return this.sendRequest(this.service.context, e).pipe(d.map(t => t.context.chat))
    }

    member$(e) {
      return this.sendRequest(this.service.context, e).pipe(d.map(t => t.context.member))
    }
  }

  class xn extends g.Service {
    constructor(e) {
      super("https://chat." + e.userModule.data._host.val(), qn, e.userModule.data._token)
    }

    sendMessage$(e) {
      return this.sendRequest(this.service.create, e).pipe(d.map(Re))
    }

    deleteMessage$(e) {
      return this.sendRequest(this.service.delete, e).pipe(d.map(le))
    }

    updateMessage$(e, t) {
      const a = {id: e, content: {value: t}};
      return this.sendRequest(this.service.update, a).pipe(d.map(le))
    }

    selectMessageById$(e) {
      const t = {query: {order: x.Unknown, limit: BigInt(50), offset: BigInt(0), condition: {ids: [e], chatIds: []}}};
      return this.sendRequest(this.service.select, t).pipe(d.map(a => a.messages[0]), d.map(a => V(a)))
    }
  }

  function zn(l) {
    return l.webSocketModule.data.status.onAutoChange(t => {
      if (t !== "connected") l.state.connectionStatus !== "disconnected" && w.runInAction(() => l.state.connectionStatus = "disconnected"); else if (l.state.connectionStatus !== "connected") {
        const a = l.data.chatsIds.val();
        w.runInAction(() => l.state.connectionStatus = "connected"), a.forEach(n => {
          l.actions._reconnectWithChat(n)
        })
      }
    })
  }

  class Gn extends g.Service {
    constructor(e) {
      super("https://chat." + e.userModule.data._host.val(), hn, e.userModule.data._token)
    }

    blockChatMember$(e) {
      return this.sendRequest(this.service.block, e).pipe(d.map(t => {
      }))
    }

    unblockChatMember$(e) {
      return this.sendRequest(this.service.unblock, e).pipe(d.map(t => {
      }))
    }

    muteChatMember$(e) {
      return this.sendRequest(this.service.mute, e).pipe(d.map(t => {
      }))
    }

    unmuteChatMember$(e) {
      return this.sendRequest(this.service.unmute, e).pipe(d.map(t => {
      }))
    }

    kickChatMember$(e) {
      return this.sendRequest(this.service.kick, e).pipe(d.map(t => {
      }))
    }

    selectChatMembersByIds$(e) {
      const t = {
        query: {
          order: x.Unknown,
          limit: BigInt(50),
          offset: BigInt(0),
          condition: {ids: e, chatIds: [], statuses: [q.Connected, q.Disconnected]}
        }
      };
      return this.sendRequest(this.service.select, t).pipe(d.map(a => a.members))
    }

    selectChatMembersByChatId$(e) {
      const t = {
        query: {
          order: x.Unknown,
          limit: BigInt(50),
          offset: BigInt(0),
          condition: {ids: [], chatIds: [e], statuses: [q.Connected, q.Disconnected]}
        }
      };
      return this.sendRequest(this.service.select, t).pipe(d.map(a => a.members))
    }
  }

  function Kn(l) {
    const e = l.events.onBufferedLeaveChatPacket$.pipe(d.tap(p => {
      const T = l.state.chatsStates.find(U => U.chat.id === p.member.chatId);
      T && P(T) && (l.data._getClientChatMemberId(p.member.chatId).val() === p.member.userId ? l.actions._removeChat(p.member.chatId) : p.correctMembersValue && w.runInAction(() => --T.members))
    })), t = l.events.onBufferedEnterChatPacket$.pipe(d.tap(p => {
      const T = l.state.chatsStates.find(U => U.chat.id === p.member.chatId);
      T && P(T) && p.correctMembersValue && w.runInAction(() => ++T.members)
    })), a = l.events.onBufferedKickMemberPacket$.pipe(d.tap(p => {
      const T = l.state.chatsStates.find(U => U.chat.id === p.chatId);
      T && P(T) && (l.data._getClientChatMemberId(p.chatId).val() === p.userId ? l.actions._removeChat(p.chatId) : p.correctMembersValue && w.runInAction(() => --T.members))
    })), n = l.events.onBufferedBlockMemberPacket$.pipe(d.tap(p => {
      const T = l.state.chatsStates.find(U => U.chat.id === p.chatId);
      T && P(T) && (l.data._getClientChatMemberId(p.chatId).val() === p.userId ? l.actions._removeChat(p.chatId) : p.correctMembersValue && w.runInAction(() => --T.members))
    })), i = l.events.onBufferedCreateMessagePacket$.pipe(d.tap(p => {
      const T = V(p.message, p.timeframe), U = l.userModule.data.clientId.val();
      T.userId !== U && l.actions._insertMessageToChat(T)
    })), h = l.events.onBufferedDeleteMessagePacket$.pipe(d.tap(p => {
      l.actions._removeMessageFromChat(p.id, p.chatId)
    })), c = l.events.onBufferedUpdateMessagePacket$.pipe(d.tap(p => {
      const T = p.timeframe.complete / BigInt(1e6);
      l.actions._updateMessageFromChat(p.chatId, p.id, T, p.content?.value, p.metadata?.value)
    })), r = l.events.onBufferedUpdateChatPacket$.pipe(d.tap(p => {
      const T = p.metadata?.value;
      if (!T) return;
      const U = l.state.chatsStates.find(u => u.chat.id === p.id);
      U && P(U) && w.runInAction(() => {
        U.chat.metadata = T
      })
    })), o = l.events.onBufferedUpdateMemberPacket$.pipe(d.tap(p => {
      const T = p.metadata?.value;
      if (!T) return;
      const U = l.state.chatsStates.find(u => u.chat.id === p.chatId);
      U && P(U) && w.runInAction(() => {
        U.member.metadata = T
      })
    }));
    return d.merge(e, t, a, n, i, h, c, r, o).subscribe()
  }

  function Qn(l) {
    const e = l.webSocketChatBridge.events._onDeleteChatPacket$.pipe(d.tap(t => {
      l.actions._removeChat(t.id)
    }));
    return d.merge(e).subscribe()
  }

  function Yn(l) {
    const e = d.merge(l.webSocketChatBridge.events._onCreateMessagePacket$.pipe(d.map(f => ({
      ...f,
      type: "CreateMessagePacket"
    }))), l.webSocketChatBridge.events._onDeleteMessagePacket$.pipe(d.map(f => ({
      ...f,
      type: "DeleteMessagePacket"
    }))), l.webSocketChatBridge.events._onUpdateMessagePacket$.pipe(d.map(f => ({...f, type: "UpdateMessagePacket"})))), t = f => {
      switch (f.type) {
        case"CreateMessagePacket":
          return f.message.chatId;
        case"DeleteMessagePacket":
          return f.chatId;
        case"UpdateMessagePacket":
          return f.chatId
      }
    }, a = f => {
      switch (f.type) {
        case"CreateMessagePacket":
          return f.message.id;
        case"DeleteMessagePacket":
          return f.id;
        case"UpdateMessagePacket":
          return f.id
      }
    }, n = () => d.filter(f => {
      const b = t(f), S = l.data._getChatContext(b).val().messagesTimeframe.commence;
      return f.timeframe.complete > S
    }), i = () => d.map(f => {
      const b = t(f), m = l.data._getChatContext(b).val(), S = m.messagesTimeframe.commence, F = m.messagesTimeframe.complete,
        W = f.timeframe.commence, re = f.timeframe.complete, ce = W <= F && S <= re;
      return {...f, timeConflicted: ce}
    });

    function h(f) {
      return function (b) {
        return b.pipe(d.mergeMap(m => {
          if (!m.timeConflicted) return d.of(m);
          switch (m.type) {
            case"CreateMessagePacket":
              return d.of(m).pipe(c(), p());
            case"DeleteMessagePacket":
              return d.of(m).pipe(r(), T());
            case"UpdateMessagePacket":
              return d.of(m).pipe(o(), U())
          }
        }), d.tap({
          finalize: () => {
            const m = l.state.chatsStates.find(S => S.chat.id === f);
            m && m.syncStatuses.messages !== "idle" && w.runInAction(() => {
              m.syncStatuses.messages = "idle"
            })
          }
        }))
      }
    }

    const c = () => d.map(f => {
      const b = t(f), S = !!l.data.getChatMessages(b).val().find(F => F.id === f.message?.id);
      return {...f, stateConflicted: !S}
    }), r = () => d.map(f => {
      const b = t(f), S = !!l.data.getChatMessages(b).val().find(F => F.id === f.id);
      return {...f, stateConflicted: S}
    }), o = () => d.map(f => {
      const b = t(f), S = l.data.getChatMessages(b).val().find(ce => ce.id === f.id), F = S?.updateTime === f.content,
        re = !(Be(S?.metadata, f.metadata) && F);
      return {...f, stateConflicted: re}
    }), p = () => d.mergeMap(f => {
      if (!f.stateConflicted) return d.EMPTY;
      const b = l.state.chatsStates.find(m => m.chat.id === f.message.chatId);
      return b && w.runInAction(() => b.syncStatuses.messages = "loading"), d.race(e.pipe(d.filter(m => a(m) === a(f)), d.mergeMap(() => d.throwError(() => "Resolving canceled, retrying..."))), d.defer(() => l.chatMessagesService.selectMessageById$(f.message.id)).pipe(d.map(m => ({
        ...f,
        message: m
      })))).pipe(d.retry())
    }), T = () => d.mergeMap(f => {
      if (!f.stateConflicted) return d.EMPTY;
      const b = l.state.chatsStates.find(m => m.chat.id === f.chatId);
      return b && w.runInAction(() => b.syncStatuses.messages = "loading"), d.race(e.pipe(d.filter(m => a(m) === a(f)), d.mergeMap(() => d.throwError(() => "Resolving canceled, retrying..."))), d.defer(() => l.chatMessagesService.selectMessageById$(f.id)).pipe(d.mergeMap(m => m ? d.EMPTY : d.of(f)))).pipe(d.retry())
    }), U = () => d.mergeMap(f => {
      if (!f.stateConflicted) return d.EMPTY;
      const b = l.state.chatsStates.find(m => m.chat.id === f.chatId);
      return b && w.runInAction(() => b.syncStatuses.messages = "loading"), d.race(e.pipe(d.filter(m => a(m) === a(f)), d.mergeMap(() => d.throwError(() => "Resolving canceled, retrying..."))), d.defer(() => l.chatMessagesService.selectMessageById$(f.id)).pipe(d.mergeMap(m => m ? d.of({
        ...f,
        metadata: m ? {value: m.metadata} : void 0,
        content: m ? {value: m.content} : void 0
      }) : d.EMPTY))).pipe(d.retry())
    }), u = {}, y = [], k = g.Getter.asObservable(l.data.chatsIds).pipe(d.tap(f => {
      f.forEach(b => {
        if (u[b]) u[b].next(b); else {
          u[b] = new d.BehaviorSubject(b);
          const m = u[b].pipe(d.distinctUntilChanged(), M()).subscribe();
          y.push(m)
        }
      });
      for (const b in u) f.includes(b) || u[b].next(void 0)
    })).subscribe();

    function M() {
      return function (f) {
        return f.pipe(d.switchMap(b => b ? d.of(b).pipe(d.mergeMap(m => {
          const S = g.Getter.asObservable(!0, l.data.getChatStatus(m)).pipe(d.filter(W => W === "ready")),
            F = g.Getter.asObservable(!0, l.data.getChatStatus(m)).pipe(d.filter(W => W !== "ready"));
          return d.merge(e.pipe(d.filter(W => m === t(W)), d.switchMap(W => l.data.getChatStatus(m).val() === "ready" ? d.of(W).pipe(n(), i(), h(m)) : d.EMPTY)), e.pipe(d.filter(W => m === t(W)), d.bufferToggle(F, () => S), d.switchMap(W => d.from(W).pipe(n(), i(), h(m))), d.tap({
            next: W => {
              console.log(`%c Packet from buffer (user: ${l.userModule.data.clientNickname.val()})`, "background: black; color: orange; padding: 2px"), console.log(W)
            }
          }))).pipe(d.tap({
            next: W => {
              switch (W.type) {
                case"CreateMessagePacket": {
                  l.events.onBufferedCreateMessagePacket$.next(W);
                  break
                }
                case"DeleteMessagePacket": {
                  l.events.onBufferedDeleteMessagePacket$.next(W);
                  break
                }
                case"UpdateMessagePacket": {
                  l.events.onBufferedUpdateMessagePacket$.next(W);
                  break
                }
              }
            }
          }))
        })) : d.EMPTY))
      }
    }

    return () => {
      y.forEach(f => f.unsubscribe()), k.unsubscribe()
    }
  }

  function Jn(l) {
    const e = d.merge(l.webSocketChatBridge.events._onKickMemberPacket$.pipe(d.map(u => ({
      ...u,
      type: "KickMemberPacket"
    }))), l.webSocketChatBridge.events._onBlockMemberPacket$.pipe(d.map(u => ({
      ...u,
      type: "BlockMemberPacket"
    }))), l.webSocketChatBridge.events._onEnterChatPacket$.pipe(d.map(u => ({
      ...u,
      type: "EnterChatPacket"
    }))), l.webSocketChatBridge.events._onLeaveChatPacket$.pipe(d.map(u => ({...u, type: "LeaveChatPacket"})))), t = u => {
      switch (u.type) {
        case"KickMemberPacket":
          return u.chatId;
        case"BlockMemberPacket":
          return u.chatId;
        case"EnterChatPacket":
          return u.member.chatId;
        case"LeaveChatPacket":
          return u.member.chatId
      }
    }, a = () => d.filter(u => {
      const y = t(u), M = l.data._getChatContext(y).val().memberTimeframe.commence;
      return u.timeframe.complete > M
    }), n = () => d.map(u => {
      const y = t(u), k = l.data._getChatContext(y).val(), M = k.memberTimeframe.commence, C = k.memberTimeframe.complete,
        f = u.timeframe.commence, b = u.timeframe.complete, m = f <= C && M <= b;
      return {...u, timeConflicted: m}
    });

    function i(u) {
      return function (y) {
        return y.pipe(d.mergeMap(k => {
          const M = t(k), C = l.data._getChatContext(M).valProxy();
          return C.syncStatuses.members === "idle" && !k.timeConflicted ? d.of({...k, correctMembersValue: !0}) : d.of({
            ...k,
            correctMembersValue: !1
          }).pipe(d.tap(() => {
            w.runInAction(() => C.syncStatuses.members = "loading"), h.next({chatId: M})
          }))
        }))
      }
    }

    const h = new d.Subject, c = h.pipe(g.switchMapBy("chatId", u => l.chatsService.countChatMembers$({id: u.chatId}).pipe(d.tap(y => {
      const k = l.data._getChatContext(u.chatId).valProxy();
      k && w.runInAction(() => {
        k.syncStatuses.members = "idle", k.members = y
      })
    })))).subscribe(), r = {}, o = [], p = g.Getter.asObservable(l.data.chatsIds).pipe(d.tap(u => {
      u.forEach(y => {
        if (r[y]) r[y].next(y); else {
          r[y] = new d.BehaviorSubject(y);
          const k = r[y].pipe(d.distinctUntilChanged(), T()).subscribe();
          o.push(k)
        }
      });
      for (const y in r) u.includes(y) || r[y].next(void 0)
    })).subscribe();

    function T() {
      return function (u) {
        return u.pipe(d.switchMap(y => y ? d.of(y).pipe(d.mergeMap(k => {
          const M = g.Getter.asObservable(!0, l.data.getChatStatus(k)).pipe(d.filter(f => f === "ready")),
            C = g.Getter.asObservable(!0, l.data.getChatStatus(k)).pipe(d.filter(f => f !== "ready"));
          return d.merge(e.pipe(d.filter(f => k === t(f)), d.switchMap(f => l.data.getChatStatus(k).val() === "ready" ? d.of(f).pipe(a(), n(), i()) : d.EMPTY)), e.pipe(d.filter(f => k === t(f)), d.bufferToggle(C, () => M), d.switchMap(f => d.from(f).pipe(a(), n(), i())), d.tap({
            next: f => {
              console.log(`%c Packet from buffer (user: ${l.userModule.data.clientNickname.val()})`, "background: black; color: orange; padding: 2px"), console.log(f)
            }
          }))).pipe(d.tap({
            next: f => {
              switch (f.type) {
                case"KickMemberPacket": {
                  l.events.onBufferedKickMemberPacket$.next(f);
                  break
                }
                case"BlockMemberPacket": {
                  l.events.onBufferedBlockMemberPacket$.next(f);
                  break
                }
                case"EnterChatPacket": {
                  l.events.onBufferedEnterChatPacket$.next(f);
                  break
                }
                case"LeaveChatPacket": {
                  l.events.onBufferedLeaveChatPacket$.next(f);
                  break
                }
              }
            }
          }))
        })) : d.EMPTY))
      }
    }

    return () => {
      o.forEach(u => u.unsubscribe()), p.unsubscribe(), c.unsubscribe()
    }
  }

  function Xn(l) {
    const e = d.merge(l.webSocketChatBridge.events._onUpdateChatPacket$.pipe(d.map(u => ({...u, type: "UpdateChatPacket"})))), t = u => {
      switch (u.type) {
        case"UpdateChatPacket":
          return u.id
      }
    }, a = () => d.filter(u => {
      const y = t(u), M = l.data._getChatContext(y).val().memberTimeframe.commence;
      return u.timeframe.complete > M
    }), n = () => d.map(u => {
      const y = t(u), k = l.data._getChatContext(y).val(), M = k.memberTimeframe.commence, C = k.memberTimeframe.complete,
        f = u.timeframe.commence, b = u.timeframe.complete, m = f <= C && M <= b;
      return {...u, timeConflicted: m}
    });

    function i(u) {
      return function (y) {
        return y.pipe(d.mergeMap(k => {
          const M = t(k), C = l.data._getChatContext(M).valProxy();
          return C.syncStatuses.chat === "idle" && !k.timeConflicted ? d.of(k) : d.of({...k, correctMembersValue: !1}).pipe(d.tap(() => {
            w.runInAction(() => C.syncStatuses.chat = "loading"), h.next({chatId: M})
          }), d.mergeMap(() => d.EMPTY))
        }))
      }
    }

    const h = new d.Subject, c = h.pipe(g.switchMapBy("chatId", u => l.chatsService.chat$({id: u.chatId}).pipe(d.tap(y => {
      const k = l.data._getChatContext(u.chatId).valProxy();
      k && w.runInAction(() => {
        k.syncStatuses.chat = "idle", k.chat = y
      })
    })))).subscribe(), r = {}, o = [], p = g.Getter.asObservable(l.data.chatsIds).pipe(d.tap(u => {
      u.forEach(y => {
        if (r[y]) r[y].next(y); else {
          r[y] = new d.BehaviorSubject(y);
          const k = r[y].pipe(d.distinctUntilChanged(), T()).subscribe();
          o.push(k)
        }
      });
      for (const y in r) u.includes(y) || r[y].next(void 0)
    })).subscribe();

    function T() {
      return function (u) {
        return u.pipe(d.switchMap(y => y ? d.of(y).pipe(d.mergeMap(k => {
          const M = g.Getter.asObservable(!0, l.data.getChatStatus(k)).pipe(d.filter(f => f === "ready")),
            C = g.Getter.asObservable(!0, l.data.getChatStatus(k)).pipe(d.filter(f => f !== "ready"));
          return d.merge(e.pipe(d.filter(f => k === t(f)), d.switchMap(f => l.data.getChatStatus(k).val() === "ready" ? d.of(f).pipe(a(), n(), i()) : d.EMPTY)), e.pipe(d.filter(f => k === t(f)), d.bufferToggle(C, () => M), d.switchMap(f => d.from(f).pipe(a(), n(), i())), d.tap({
            next: f => {
              console.log(`%c Packet from buffer (user: ${l.userModule.data.clientNickname.val()})`, "background: black; color: orange; padding: 2px"), console.log(f)
            }
          }))).pipe(d.tap({
            next: f => {
              switch (f.type) {
                case"UpdateChatPacket": {
                  l.events.onBufferedUpdateChatPacket$.next(f);
                  break
                }
              }
            }
          }))
        })) : d.EMPTY))
      }
    }

    return () => {
      o.forEach(u => u.unsubscribe()), p.unsubscribe(), c.unsubscribe()
    }
  }

  function Zn(l) {
    const e = d.merge(l.webSocketChatBridge.events._onUpdateMemberPacket$.pipe(d.map(u => ({...u, type: "UpdateMemberPacket"})))),
      t = u => {
        switch (u.type) {
          case"UpdateMemberPacket":
            return u.chatId
        }
      }, a = () => d.filter(u => {
        const y = t(u), M = l.data._getChatContext(y).val().memberTimeframe.commence;
        return u.timeframe.complete > M
      }), n = () => d.map(u => {
        const y = t(u), k = l.data._getChatContext(y).val(), M = k.memberTimeframe.commence, C = k.memberTimeframe.complete,
          f = u.timeframe.commence, b = u.timeframe.complete, m = f <= C && M <= b;
        return {...u, timeConflicted: m}
      });

    function i(u) {
      return function (y) {
        return y.pipe(d.mergeMap(k => {
          const M = t(k), C = l.data._getChatContext(M).valProxy();
          return C.syncStatuses.member === "idle" && !k.timeConflicted ? d.of(k) : d.of({...k, correctMembersValue: !1}).pipe(d.tap(() => {
            w.runInAction(() => C.syncStatuses.member = "loading"), h.next({chatId: M})
          }), d.mergeMap(() => d.EMPTY))
        }))
      }
    }

    const h = new d.Subject, c = h.pipe(g.switchMapBy("chatId", u => l.chatsService.member$({id: u.chatId}).pipe(d.tap(y => {
      const k = l.data._getChatContext(u.chatId).valProxy();
      k && w.runInAction(() => {
        k.syncStatuses.member = "idle", k.member = y
      })
    })))).subscribe(), r = {}, o = [], p = g.Getter.asObservable(l.data.chatsIds).pipe(d.tap(u => {
      u.forEach(y => {
        if (r[y]) r[y].next(y); else {
          r[y] = new d.BehaviorSubject(y);
          const k = r[y].pipe(d.distinctUntilChanged(), T()).subscribe();
          o.push(k)
        }
      });
      for (const y in r) u.includes(y) || r[y].next(void 0)
    })).subscribe();

    function T() {
      return function (u) {
        return u.pipe(d.switchMap(y => y ? d.of(y).pipe(d.mergeMap(k => {
          const M = g.Getter.asObservable(!0, l.data.getChatStatus(k)).pipe(d.filter(f => f === "ready")),
            C = g.Getter.asObservable(!0, l.data.getChatStatus(k)).pipe(d.filter(f => f !== "ready"));
          return d.merge(e.pipe(d.filter(f => k === t(f)), d.switchMap(f => l.data.getChatStatus(k).val() === "ready" ? d.of(f).pipe(a(), n(), i()) : d.EMPTY)), e.pipe(d.filter(f => k === t(f)), d.bufferToggle(C, () => M), d.switchMap(f => d.from(f).pipe(a(), n(), i())), d.tap({
            next: f => {
              console.log(`%c Packet from buffer (user: ${l.userModule.data.clientNickname.val()})`, "background: black; color: orange; padding: 2px"), console.log(f)
            }
          }))).pipe(d.tap({
            next: f => {
              switch (f.type) {
                case"UpdateMemberPacket": {
                  l.events.onBufferedUpdateMemberPacket$.next(f);
                  break
                }
              }
            }
          }))
        })) : d.EMPTY))
      }
    }

    return () => {
      o.forEach(u => u.unsubscribe()), p.unsubscribe(), c.unsubscribe()
    }
  }

  function jn(l) {
    return l.transport.events._onMessage(e => {
      switch (e.name) {
        case fe.typeName: {
          const t = l.transport.actions._deserializeMessage(e, fe);
          l.events._onEnterChatPacket$$.next(t);
          break
        }
        case ue.typeName: {
          const t = l.transport.actions._deserializeMessage(e, ue);
          l.events._onLeaveChatPacket$$.next(t);
          break
        }
        case ge.typeName: {
          const t = l.transport.actions._deserializeMessage(e, ge);
          l.events._onCreateChatPacket$$.next(t);
          break
        }
        case ke.typeName: {
          const t = l.transport.actions._deserializeMessage(e, ke);
          l.events._onDeleteChatPacket$$.next(t);
          break
        }
        case ye.typeName: {
          const t = l.transport.actions._deserializeMessage(e, ye);
          l.events._onUpdateChatPacket$$.next(t);
          break
        }
        case ve.typeName: {
          const t = l.transport.actions._deserializeMessage(e, ve);
          l.events._onCreateMessagePacket$$.next(t);
          break
        }
        case Ue.typeName: {
          const t = l.transport.actions._deserializeMessage(e, Ue);
          l.events._onDeleteMessagePacket$$.next(t);
          break
        }
        case Ce.typeName: {
          const t = l.transport.actions._deserializeMessage(e, Ce);
          l.events._onUpdateMessagePacket$$.next(t);
          break
        }
        case Me.typeName: {
          const t = l.transport.actions._deserializeMessage(e, Me);
          l.events._onBlockMemberPacket$$.next(t);
          break
        }
        case $e.typeName: {
          const t = l.transport.actions._deserializeMessage(e, $e);
          l.events._onUnblockMemberPacket$$.next(t);
          break
        }
        case be.typeName: {
          const t = l.transport.actions._deserializeMessage(e, be);
          l.events._onMuteMemberPacket$$.next(t);
          break
        }
        case Te.typeName: {
          const t = l.transport.actions._deserializeMessage(e, Te);
          l.events._onUnmuteMemberPacket$$.next(t);
          break
        }
        case we.typeName: {
          const t = l.transport.actions._deserializeMessage(e, we);
          l.events._onKickMemberPacket$$.next(t);
          break
        }
        case me.typeName: {
          const t = l.transport.actions._deserializeMessage(e, me);
          l.events._onUpdateMemberPacket$$.next(t);
          break
        }
      }
    })
  }

  class ea extends g.Bridge {
    constructor(e) {
      super({name: "WebSocketChatBridge", transport: e, events: ta, actions: na}), this.unlisteners.set("messagesHandlers", jn(this))
    }
  }

  class ta extends g.BridgeEvents {
    constructor(e) {
      super(e), this._onEnterChatPacket$$ = new d.Subject, this._onLeaveChatPacket$$ = new d.Subject, this._onCreateChatPacket$$ = new d.Subject, this._onDeleteChatPacket$$ = new d.Subject, this._onUpdateChatPacket$$ = new d.Subject, this._onCreateMessagePacket$$ = new d.Subject, this._onDeleteMessagePacket$$ = new d.Subject, this._onUpdateMessagePacket$$ = new d.Subject, this._onBlockMemberPacket$$ = new d.Subject, this._onUnblockMemberPacket$$ = new d.Subject, this._onMuteMemberPacket$$ = new d.Subject, this._onUnmuteMemberPacket$$ = new d.Subject, this._onKickMemberPacket$$ = new d.Subject, this._onUpdateMemberPacket$$ = new d.Subject, this._onEnterChatPacket$ = this._onEnterChatPacket$$.asObservable(), this._onLeaveChatPacket$ = this._onLeaveChatPacket$$.asObservable(), this._onCreateChatPacket$ = this._onCreateChatPacket$$.asObservable(), this._onDeleteChatPacket$ = this._onDeleteChatPacket$$.asObservable(), this._onUpdateChatPacket$ = this._onUpdateChatPacket$$.asObservable(), this._onCreateMessagePacket$ = this._onCreateMessagePacket$$.asObservable(), this._onDeleteMessagePacket$ = this._onDeleteMessagePacket$$.asObservable(), this._onUpdateMessagePacket$ = this._onUpdateMessagePacket$$.asObservable(), this._onBlockMemberPacket$ = this._onBlockMemberPacket$$.asObservable(), this._onUnblockMemberPacket$ = this._onUnblockMemberPacket$$.asObservable(), this._onMuteMemberPacket$ = this._onMuteMemberPacket$$.asObservable(), this._onUnmuteMemberPacket$ = this._onUnmuteMemberPacket$$.asObservable(), this._onKickMemberPacket$ = this._onKickMemberPacket$$.asObservable(), this._onUpdateMemberPacket$ = this._onUpdateMemberPacket$$.asObservable()
    }
  }

  class na extends g.BridgeActions {
    constructor(e) {
      super(e)
    }

    async _sendEnterChatPacket(e) {
      const t = bt.create();
      return t.id = e, this.parent.transport.actions._sendPacket(t)
    }

    async _sendLeaveChatPacket(e) {
      const t = Mt.create();
      return t.id = e, this.parent.transport.actions._sendPacket(t)
    }
  }

  function aa(l) {
    return new ea(l)
  }

  const ia = {chatsStates: [], connectionStatus: "disconnected"};

  class sa extends g.Module {
    constructor(e) {
      super({
        beforeSuper: t => {
          t.userModule = e.userModule, t.webSocketModule = e.webSocketModule, t.webSocketChatBridge = aa(e.webSocketModule)
        }, name: "Chats", initialState: ia, config: void 0, data: Pe, events: Se, actions: An, statePriority: {}
      }), this.args = e, window.zdkLatestModules ? window.zdkLatestModules[this.name] = this : window.zdkLatestModules = {[this.name]: this}, this.chatsService = new Vn(this), this.chatMessagesService = new xn(this), this.chatMembersService = new Gn(this), this.unlisteners.set("handleQueuedPackets", Kn(this)), this.unlisteners.set("handlePackets", Qn(this)), this.unlisteners.set("messagesSyncQueue", Yn(this)), this.unlisteners.set("membersSyncQueue", Jn(this)), this.unlisteners.set("memberSyncQueue", Zn(this)), this.unlisteners.set("chatSyncQueue", Xn(this)), this.unlisteners.set("reconnection", zn(this))
    }
  }

  function oa(l) {
    return new sa(l)
  }

  const ra = N;
  return z.ChatsServer_Entities_Chat = ra, z.createChats = oa, Object.defineProperty(z, Symbol.toStringTag, {value: "Module"}), z
}({}, core, core.memoizee, core.mobx, core.rxjs, core.protobuf_ts_runtime, core.protobuf_ts_runtime_rpc, core.deepEqual);
