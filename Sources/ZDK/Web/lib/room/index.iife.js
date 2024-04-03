var room = function ($, m, f, a, ee, u, g) {
  "use strict";
  let Ke = class extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.OptionalMap", [{no: 1, name: "value", kind: "map", K: 9, V: {kind: "scalar", T: 9}}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.value = {}, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            this.binaryReadMap1(n.value, e, o);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    binaryReadMap1(e, t, o) {
      let i = t.uint32(), n = t.pos + i, d, l;
      for (; t.pos < n;) {
        let [r, s] = t.tag();
        switch (r) {
          case 1:
            d = t.string();
            break;
          case 2:
            l = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field room.rooms.public.server.v1.OptionalMap.value")
        }
      }
      e[d ?? ""] = l ?? ""
    }

    internalBinaryWrite(e, t, o) {
      for (let n of globalThis.Object.keys(e.value)) t.tag(1, a.WireType.LengthDelimited).fork().tag(1, a.WireType.LengthDelimited).string(n).tag(2, a.WireType.LengthDelimited).string(e.value[n]).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const te = new Ke;

  class Ye extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.OptionalInt64", [{no: 1, name: "value", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.value = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.value = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.value !== 0n && t.tag(1, a.WireType.Varint).int64(e.value);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const ne = new Ye;
  var D = (c => (c[c.Unknown = 0] = "Unknown", c[c.Enter = 1] = "Enter", c))(D || {}),
    ke = (c => (c[c.Unknown = 0] = "Unknown", c[c.Ascending = 1] = "Ascending", c[c.Descending = 2] = "Descending", c))(ke || {});
  let Je = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.Chunk", [{no: 1, name: "size", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "index",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 3, name: "total", kind: "scalar", T: 3, L: 0}, {no: 4, name: "entities", kind: "message", repeat: 1, T: () => R}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.size = 0n, t.index = 0n, t.total = 0n, t.entities = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.size = e.int64().toBigInt();
            break;
          case 2:
            n.index = e.int64().toBigInt();
            break;
          case 3:
            n.total = e.int64().toBigInt();
            break;
          case 4:
            n.entities.push(R.internalBinaryRead(e, e.uint32(), o));
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.size !== 0n && t.tag(1, a.WireType.Varint).int64(e.size), e.index !== 0n && t.tag(2, a.WireType.Varint).int64(e.index), e.total !== 0n && t.tag(3, a.WireType.Varint).int64(e.total);
      for (let n = 0; n < e.entities.length; n++) R.internalBinaryWrite(e.entities[n], t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const ie = new Je;
  let Xe = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.Query", [{
        no: 1,
        name: "order",
        kind: "enum",
        T: () => ["room.restrictions.public.server.v1.Order", ke]
      }, {no: 2, name: "limit", kind: "scalar", T: 3, L: 0}, {no: 3, name: "offset", kind: "scalar", T: 3, L: 0}, {
        no: 4,
        name: "condition",
        kind: "message",
        T: () => oe
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.order = 0, t.limit = 0n, t.offset = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.order = e.int32();
            break;
          case 2:
            n.limit = e.int64().toBigInt();
            break;
          case 3:
            n.offset = e.int64().toBigInt();
            break;
          case 4:
            n.condition = oe.internalBinaryRead(e, e.uint32(), o, n.condition);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.order !== 0 && t.tag(1, a.WireType.Varint).int32(e.order), e.limit !== 0n && t.tag(2, a.WireType.Varint).int64(e.limit), e.offset !== 0n && t.tag(3, a.WireType.Varint).int64(e.offset), e.condition && oe.internalBinaryWrite(e.condition, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const I = new Xe;
  let Ze = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.Timeframe", [{no: 1, name: "commence", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "complete",
        kind: "scalar",
        T: 3,
        L: 0
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.commence = 0n, t.complete = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.commence = e.int64().toBigInt();
            break;
          case 2:
            n.complete = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.commence !== 0n && t.tag(1, a.WireType.Varint).int64(e.commence), e.complete !== 0n && t.tag(2, a.WireType.Varint).int64(e.complete);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const L = new Ze;
  let et = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.Condition", [{no: 1, name: "ids", kind: "scalar", repeat: 2, T: 9}, {
        no: 2,
        name: "user_ids",
        kind: "scalar",
        repeat: 2,
        T: 9
      }, {no: 3, name: "room_ids", kind: "scalar", repeat: 2, T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.ids = [], t.userIds = [], t.roomIds = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.ids.push(e.string());
            break;
          case 2:
            n.userIds.push(e.string());
            break;
          case 3:
            n.roomIds.push(e.string());
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      for (let n = 0; n < e.ids.length; n++) t.tag(1, a.WireType.LengthDelimited).string(e.ids[n]);
      for (let n = 0; n < e.userIds.length; n++) t.tag(2, a.WireType.LengthDelimited).string(e.userIds[n]);
      for (let n = 0; n < e.roomIds.length; n++) t.tag(3, a.WireType.LengthDelimited).string(e.roomIds[n]);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const oe = new et;

  class tt extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.Restriction", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "room_id", kind: "scalar", T: 9}, {
        no: 4,
        name: "kind",
        kind: "enum",
        T: () => ["room.restrictions.public.server.v1.Kind", D]
      }, {no: 5, name: "reason", kind: "scalar", T: 9}, {no: 6, name: "create_time", kind: "scalar", T: 3, L: 0}, {
        no: 7,
        name: "expire_time",
        kind: "scalar",
        T: 3,
        L: 0
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.userId = "", t.roomId = "", t.kind = 0, t.reason = "", t.createTime = 0n, t.expireTime = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.userId = e.string();
            break;
          case 3:
            n.roomId = e.string();
            break;
          case 4:
            n.kind = e.int32();
            break;
          case 5:
            n.reason = e.string();
            break;
          case 6:
            n.createTime = e.int64().toBigInt();
            break;
          case 7:
            n.expireTime = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.userId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.userId), e.roomId !== "" && t.tag(3, a.WireType.LengthDelimited).string(e.roomId), e.kind !== 0 && t.tag(4, a.WireType.Varint).int32(e.kind), e.reason !== "" && t.tag(5, a.WireType.LengthDelimited).string(e.reason), e.createTime !== 0n && t.tag(6, a.WireType.Varint).int64(e.createTime), e.expireTime !== 0n && t.tag(7, a.WireType.Varint).int64(e.expireTime);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const R = new tt;
  var ae = (c => (c[c.Unknown = 0] = "Unknown", c[c.Receive = 1] = "Receive", c[c.Transmit = 2] = "Transmit", c))(ae || {}),
    se = (c => (c[c.Unknown = 0] = "Unknown", c[c.Ascending = 1] = "Ascending", c[c.Descending = 2] = "Descending", c))(se || {}),
    E = (c => (c[c.Unknown = 0] = "Unknown", c[c.Connecting = 1] = "Connecting", c[c.Connected = 2] = "Connected", c[c.Reconnecting = 3] = "Reconnecting", c))(E || {});
  const nt = Object.freeze(Object.defineProperty({__proto__: null, Kind: ae, Order: se, Status: E}, Symbol.toStringTag, {value: "Module"}));
  let it = class extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.Chunk", [{no: 1, name: "size", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "index",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 3, name: "total", kind: "scalar", T: 3, L: 0}, {no: 4, name: "entities", kind: "message", repeat: 1, T: () => v}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.size = 0n, t.index = 0n, t.total = 0n, t.entities = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.size = e.int64().toBigInt();
            break;
          case 2:
            n.index = e.int64().toBigInt();
            break;
          case 3:
            n.total = e.int64().toBigInt();
            break;
          case 4:
            n.entities.push(v.internalBinaryRead(e, e.uint32(), o));
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.size !== 0n && t.tag(1, a.WireType.Varint).int64(e.size), e.index !== 0n && t.tag(2, a.WireType.Varint).int64(e.index), e.total !== 0n && t.tag(3, a.WireType.Varint).int64(e.total);
      for (let n = 0; n < e.entities.length; n++) v.internalBinaryWrite(e.entities[n], t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const q = new it;
  let ot = class extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.Query", [{
        no: 1,
        name: "order",
        kind: "enum",
        T: () => ["room.connections.public.server.v1.Order", se]
      }, {no: 2, name: "limit", kind: "scalar", T: 3, L: 0}, {no: 3, name: "offset", kind: "scalar", T: 3, L: 0}, {
        no: 4,
        name: "condition",
        kind: "message",
        T: () => j
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.order = 0, t.limit = 0n, t.offset = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.order = e.int32();
            break;
          case 2:
            n.limit = e.int64().toBigInt();
            break;
          case 3:
            n.offset = e.int64().toBigInt();
            break;
          case 4:
            n.condition = j.internalBinaryRead(e, e.uint32(), o, n.condition);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.order !== 0 && t.tag(1, a.WireType.Varint).int32(e.order), e.limit !== 0n && t.tag(2, a.WireType.Varint).int64(e.limit), e.offset !== 0n && t.tag(3, a.WireType.Varint).int64(e.offset), e.condition && j.internalBinaryWrite(e.condition, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const B = new ot;
  let at = class extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.Condition", [{no: 1, name: "ids", kind: "scalar", repeat: 2, T: 9}, {
        no: 2,
        name: "user_ids",
        kind: "scalar",
        repeat: 2,
        T: 9
      }, {no: 3, name: "room_ids", kind: "scalar", repeat: 2, T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.ids = [], t.userIds = [], t.roomIds = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.ids.push(e.string());
            break;
          case 2:
            n.userIds.push(e.string());
            break;
          case 3:
            n.roomIds.push(e.string());
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      for (let n = 0; n < e.ids.length; n++) t.tag(1, a.WireType.LengthDelimited).string(e.ids[n]);
      for (let n = 0; n < e.userIds.length; n++) t.tag(2, a.WireType.LengthDelimited).string(e.userIds[n]);
      for (let n = 0; n < e.roomIds.length; n++) t.tag(3, a.WireType.LengthDelimited).string(e.roomIds[n]);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const j = new at;
  let st = class extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.Timeframe", [{no: 1, name: "commence", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "complete",
        kind: "scalar",
        T: 3,
        L: 0
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.commence = 0n, t.complete = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.commence = e.int64().toBigInt();
            break;
          case 2:
            n.complete = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.commence !== 0n && t.tag(1, a.WireType.Varint).int64(e.commence), e.complete !== 0n && t.tag(2, a.WireType.Varint).int64(e.complete);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const N = new st;

  class rt extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.Connection", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "room_id", kind: "scalar", T: 9}, {
        no: 4,
        name: "kind",
        kind: "enum",
        T: () => ["room.connections.public.server.v1.Kind", ae]
      }, {no: 5, name: "status", kind: "enum", T: () => ["room.connections.public.server.v1.Status", E]}, {
        no: 6,
        name: "create_time",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 7, name: "update_time", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.userId = "", t.roomId = "", t.kind = 0, t.status = 0, t.createTime = 0n, t.updateTime = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.userId = e.string();
            break;
          case 3:
            n.roomId = e.string();
            break;
          case 4:
            n.kind = e.int32();
            break;
          case 5:
            n.status = e.int32();
            break;
          case 6:
            n.createTime = e.int64().toBigInt();
            break;
          case 7:
            n.updateTime = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.userId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.userId), e.roomId !== "" && t.tag(3, a.WireType.LengthDelimited).string(e.roomId), e.kind !== 0 && t.tag(4, a.WireType.Varint).int32(e.kind), e.status !== 0 && t.tag(5, a.WireType.Varint).int32(e.status), e.createTime !== 0n && t.tag(6, a.WireType.Varint).int64(e.createTime), e.updateTime !== 0n && t.tag(7, a.WireType.Varint).int64(e.updateTime);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const v = new rt, lt = Object.freeze(Object.defineProperty({
    __proto__: null,
    Chunk: q,
    Condition: j,
    Connection: v,
    Query: B,
    Timeframe: N
  }, Symbol.toStringTag, {value: "Module"}));
  var A = (c => (c[c.Unknown = 0] = "Unknown", c[c.Audio = 1] = "Audio", c[c.Video = 2] = "Video", c))(A || {}),
    re = (c => (c[c.Unknown = 0] = "Unknown", c[c.Ascending = 1] = "Ascending", c[c.Descending = 2] = "Descending", c))(re || {}),
    O = (c => (c[c.Unknown = 0] = "Unknown", c[c.Enabled = 1] = "Enabled", c[c.Disabled = 2] = "Disabled", c))(O || {});
  const ct = Object.freeze(Object.defineProperty({__proto__: null, Kind: A, Order: re, Status: O}, Symbol.toStringTag, {value: "Module"}));
  let dt = class extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.Chunk", [{no: 1, name: "size", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "index",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 3, name: "total", kind: "scalar", T: 3, L: 0}, {no: 4, name: "entities", kind: "message", repeat: 1, T: () => w}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.size = 0n, t.index = 0n, t.total = 0n, t.entities = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.size = e.int64().toBigInt();
            break;
          case 2:
            n.index = e.int64().toBigInt();
            break;
          case 3:
            n.total = e.int64().toBigInt();
            break;
          case 4:
            n.entities.push(w.internalBinaryRead(e, e.uint32(), o));
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.size !== 0n && t.tag(1, a.WireType.Varint).int64(e.size), e.index !== 0n && t.tag(2, a.WireType.Varint).int64(e.index), e.total !== 0n && t.tag(3, a.WireType.Varint).int64(e.total);
      for (let n = 0; n < e.entities.length; n++) w.internalBinaryWrite(e.entities[n], t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const V = new dt;
  let pt = class extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.Query", [{
        no: 1,
        name: "order",
        kind: "enum",
        T: () => ["room.streams.public.server.v1.Order", re]
      }, {no: 2, name: "limit", kind: "scalar", T: 3, L: 0}, {no: 3, name: "offset", kind: "scalar", T: 3, L: 0}, {
        no: 4,
        name: "condition",
        kind: "message",
        T: () => z
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.order = 0, t.limit = 0n, t.offset = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.order = e.int32();
            break;
          case 2:
            n.limit = e.int64().toBigInt();
            break;
          case 3:
            n.offset = e.int64().toBigInt();
            break;
          case 4:
            n.condition = z.internalBinaryRead(e, e.uint32(), o, n.condition);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.order !== 0 && t.tag(1, a.WireType.Varint).int32(e.order), e.limit !== 0n && t.tag(2, a.WireType.Varint).int64(e.limit), e.offset !== 0n && t.tag(3, a.WireType.Varint).int64(e.offset), e.condition && z.internalBinaryWrite(e.condition, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const P = new pt;

  class ft extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.Stream", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "room_id", kind: "scalar", T: 9}, {
        no: 4,
        name: "kind",
        kind: "enum",
        T: () => ["room.streams.public.server.v1.Kind", A]
      }, {no: 5, name: "status", kind: "enum", T: () => ["room.streams.public.server.v1.Status", O]}, {
        no: 6,
        name: "create_time",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 7, name: "update_time", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.userId = "", t.roomId = "", t.kind = 0, t.status = 0, t.createTime = 0n, t.updateTime = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.userId = e.string();
            break;
          case 3:
            n.roomId = e.string();
            break;
          case 4:
            n.kind = e.int32();
            break;
          case 5:
            n.status = e.int32();
            break;
          case 6:
            n.createTime = e.int64().toBigInt();
            break;
          case 7:
            n.updateTime = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.userId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.userId), e.roomId !== "" && t.tag(3, a.WireType.LengthDelimited).string(e.roomId), e.kind !== 0 && t.tag(4, a.WireType.Varint).int32(e.kind), e.status !== 0 && t.tag(5, a.WireType.Varint).int32(e.status), e.createTime !== 0n && t.tag(6, a.WireType.Varint).int64(e.createTime), e.updateTime !== 0n && t.tag(7, a.WireType.Varint).int64(e.updateTime);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const w = new ft;
  let ht = class extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.Condition", [{no: 1, name: "ids", kind: "scalar", repeat: 2, T: 9}, {
        no: 2,
        name: "user_ids",
        kind: "scalar",
        repeat: 2,
        T: 9
      }, {no: 3, name: "room_ids", kind: "scalar", repeat: 2, T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.ids = [], t.userIds = [], t.roomIds = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.ids.push(e.string());
            break;
          case 2:
            n.userIds.push(e.string());
            break;
          case 3:
            n.roomIds.push(e.string());
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      for (let n = 0; n < e.ids.length; n++) t.tag(1, a.WireType.LengthDelimited).string(e.ids[n]);
      for (let n = 0; n < e.userIds.length; n++) t.tag(2, a.WireType.LengthDelimited).string(e.userIds[n]);
      for (let n = 0; n < e.roomIds.length; n++) t.tag(3, a.WireType.LengthDelimited).string(e.roomIds[n]);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const z = new ht;
  let mt = class extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.Timeframe", [{no: 1, name: "commence", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "complete",
        kind: "scalar",
        T: 3,
        L: 0
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.commence = 0n, t.complete = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.commence = e.int64().toBigInt();
            break;
          case 2:
            n.complete = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.commence !== 0n && t.tag(1, a.WireType.Varint).int64(e.commence), e.complete !== 0n && t.tag(2, a.WireType.Varint).int64(e.complete);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const F = new mt, yt = Object.freeze(Object.defineProperty({
    __proto__: null,
    Chunk: V,
    Condition: z,
    Query: P,
    Stream: w,
    Timeframe: F
  }, Symbol.toStringTag, {value: "Module"}));
  var x = (c => (c[c.Unknown = 0] = "Unknown", c[c.Ascending = 1] = "Ascending", c[c.Descending = 2] = "Descending", c))(x || {}),
    ue = (c => (c[c.Unknown = 0] = "Unknown", c[c.Connected = 1] = "Connected", c[c.Disconnected = 2] = "Disconnected", c))(ue || {});
  let kt = class extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.Chunk", [{no: 1, name: "size", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "index",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 3, name: "total", kind: "scalar", T: 3, L: 0}, {no: 4, name: "entities", kind: "message", repeat: 1, T: () => T}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.size = 0n, t.index = 0n, t.total = 0n, t.entities = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.size = e.int64().toBigInt();
            break;
          case 2:
            n.index = e.int64().toBigInt();
            break;
          case 3:
            n.total = e.int64().toBigInt();
            break;
          case 4:
            n.entities.push(T.internalBinaryRead(e, e.uint32(), o));
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.size !== 0n && t.tag(1, a.WireType.Varint).int64(e.size), e.index !== 0n && t.tag(2, a.WireType.Varint).int64(e.index), e.total !== 0n && t.tag(3, a.WireType.Varint).int64(e.total);
      for (let n = 0; n < e.entities.length; n++) T.internalBinaryWrite(e.entities[n], t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Q = new kt;
  let ut = class extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.Query", [{
        no: 1,
        name: "order",
        kind: "enum",
        T: () => ["room.members.public.server.v1.Order", x]
      }, {no: 2, name: "limit", kind: "scalar", T: 3, L: 0}, {no: 3, name: "offset", kind: "scalar", T: 3, L: 0}, {
        no: 4,
        name: "condition",
        kind: "message",
        T: () => G
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.order = 0, t.limit = 0n, t.offset = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.order = e.int32();
            break;
          case 2:
            n.limit = e.int64().toBigInt();
            break;
          case 3:
            n.offset = e.int64().toBigInt();
            break;
          case 4:
            n.condition = G.internalBinaryRead(e, e.uint32(), o, n.condition);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.order !== 0 && t.tag(1, a.WireType.Varint).int32(e.order), e.limit !== 0n && t.tag(2, a.WireType.Varint).int64(e.limit), e.offset !== 0n && t.tag(3, a.WireType.Varint).int64(e.offset), e.condition && G.internalBinaryWrite(e.condition, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const M = new ut;

  class gt extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.Member", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "room_id", kind: "scalar", T: 9}, {no: 4, name: "metadata", kind: "map", K: 9, V: {kind: "scalar", T: 9}}, {
        no: 5,
        name: "create_time",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 6, name: "update_time", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.userId = "", t.roomId = "", t.metadata = {}, t.createTime = 0n, t.updateTime = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.userId = e.string();
            break;
          case 3:
            n.roomId = e.string();
            break;
          case 4:
            this.binaryReadMap4(n.metadata, e, o);
            break;
          case 5:
            n.createTime = e.int64().toBigInt();
            break;
          case 6:
            n.updateTime = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    binaryReadMap4(e, t, o) {
      let i = t.uint32(), n = t.pos + i, d, l;
      for (; t.pos < n;) {
        let [r, s] = t.tag();
        switch (r) {
          case 1:
            d = t.string();
            break;
          case 2:
            l = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field room.members.public.server.v1.Member.metadata")
        }
      }
      e[d ?? ""] = l ?? ""
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.userId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.userId), e.roomId !== "" && t.tag(3, a.WireType.LengthDelimited).string(e.roomId);
      for (let n of globalThis.Object.keys(e.metadata)) t.tag(4, a.WireType.LengthDelimited).fork().tag(1, a.WireType.LengthDelimited).string(n).tag(2, a.WireType.LengthDelimited).string(e.metadata[n]).join();
      e.createTime !== 0n && t.tag(5, a.WireType.Varint).int64(e.createTime), e.updateTime !== 0n && t.tag(6, a.WireType.Varint).int64(e.updateTime);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const T = new gt;
  let wt = class extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.Condition", [{no: 1, name: "ids", kind: "scalar", repeat: 2, T: 9}, {
        no: 2,
        name: "room_ids",
        kind: "scalar",
        repeat: 2,
        T: 9
      }, {no: 3, name: "statuses", kind: "enum", repeat: 1, T: () => ["room.members.public.server.v1.Status", ue]}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.ids = [], t.roomIds = [], t.statuses = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.ids.push(e.string());
            break;
          case 2:
            n.roomIds.push(e.string());
            break;
          case 3:
            if (r === a.WireType.LengthDelimited) for (let h = e.int32() + e.pos; e.pos < h;) n.statuses.push(e.int32()); else n.statuses.push(e.int32());
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      for (let n = 0; n < e.ids.length; n++) t.tag(1, a.WireType.LengthDelimited).string(e.ids[n]);
      for (let n = 0; n < e.roomIds.length; n++) t.tag(2, a.WireType.LengthDelimited).string(e.roomIds[n]);
      if (e.statuses.length) {
        t.tag(3, a.WireType.LengthDelimited).fork();
        for (let n = 0; n < e.statuses.length; n++) t.int32(e.statuses[n]);
        t.join()
      }
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const G = new wt;
  let Tt = class extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.Timeframe", [{no: 1, name: "commence", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "complete",
        kind: "scalar",
        T: 3,
        L: 0
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.commence = 0n, t.complete = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.commence = e.int64().toBigInt();
            break;
          case 2:
            n.complete = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.commence !== 0n && t.tag(1, a.WireType.Varint).int64(e.commence), e.complete !== 0n && t.tag(2, a.WireType.Varint).int64(e.complete);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const U = new Tt, bt = Object.freeze(Object.defineProperty({
    __proto__: null,
    Chunk: Q,
    Condition: G,
    Member: T,
    Query: M,
    Timeframe: U
  }, Symbol.toStringTag, {value: "Module"}));
  var ge = (c => (c[c.Unknown = 0] = "Unknown", c[c.Dependent = 1] = "Dependent", c[c.Independent = 2] = "Independent", c))(ge || {}),
    le = (c => (c[c.Unknown = 0] = "Unknown", c[c.Ascending = 1] = "Ascending", c[c.Descending = 2] = "Descending", c))(le || {});

  class Rt extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.Room", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "kind",
        kind: "enum",
        T: () => ["room.rooms.public.server.v1.Kind", ge]
      }, {no: 3, name: "capacity", kind: "scalar", T: 3, L: 0}, {
        no: 4,
        name: "metadata",
        kind: "map",
        K: 9,
        V: {kind: "scalar", T: 9}
      }, {no: 5, name: "create_time", kind: "scalar", T: 3, L: 0}, {no: 6, name: "update_time", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.kind = 0, t.capacity = 0n, t.metadata = {}, t.createTime = 0n, t.updateTime = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.kind = e.int32();
            break;
          case 3:
            n.capacity = e.int64().toBigInt();
            break;
          case 4:
            this.binaryReadMap4(n.metadata, e, o);
            break;
          case 5:
            n.createTime = e.int64().toBigInt();
            break;
          case 6:
            n.updateTime = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    binaryReadMap4(e, t, o) {
      let i = t.uint32(), n = t.pos + i, d, l;
      for (; t.pos < n;) {
        let [r, s] = t.tag();
        switch (r) {
          case 1:
            d = t.string();
            break;
          case 2:
            l = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field room.rooms.public.server.v1.Room.metadata")
        }
      }
      e[d ?? ""] = l ?? ""
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.kind !== 0 && t.tag(2, a.WireType.Varint).int32(e.kind), e.capacity !== 0n && t.tag(3, a.WireType.Varint).int64(e.capacity);
      for (let n of globalThis.Object.keys(e.metadata)) t.tag(4, a.WireType.LengthDelimited).fork().tag(1, a.WireType.LengthDelimited).string(n).tag(2, a.WireType.LengthDelimited).string(e.metadata[n]).join();
      e.createTime !== 0n && t.tag(5, a.WireType.Varint).int64(e.createTime), e.updateTime !== 0n && t.tag(6, a.WireType.Varint).int64(e.updateTime);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const W = new Rt;

  class $t extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.Chunk", [{no: 1, name: "size", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "index",
        kind: "scalar",
        T: 3,
        L: 0
      }, {no: 3, name: "total", kind: "scalar", T: 3, L: 0}, {no: 4, name: "entities", kind: "message", repeat: 1, T: () => W}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.size = 0n, t.index = 0n, t.total = 0n, t.entities = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.size = e.int64().toBigInt();
            break;
          case 2:
            n.index = e.int64().toBigInt();
            break;
          case 3:
            n.total = e.int64().toBigInt();
            break;
          case 4:
            n.entities.push(W.internalBinaryRead(e, e.uint32(), o));
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.size !== 0n && t.tag(1, a.WireType.Varint).int64(e.size), e.index !== 0n && t.tag(2, a.WireType.Varint).int64(e.index), e.total !== 0n && t.tag(3, a.WireType.Varint).int64(e.total);
      for (let n = 0; n < e.entities.length; n++) W.internalBinaryWrite(e.entities[n], t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const K = new $t;

  class vt extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.Query", [{
        no: 1,
        name: "order",
        kind: "enum",
        T: () => ["room.rooms.public.server.v1.Order", le]
      }, {no: 2, name: "limit", kind: "scalar", T: 3, L: 0}, {no: 3, name: "offset", kind: "scalar", T: 3, L: 0}, {
        no: 4,
        name: "condition",
        kind: "message",
        T: () => J
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.order = 0, t.limit = 0n, t.offset = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.order = e.int32();
            break;
          case 2:
            n.limit = e.int64().toBigInt();
            break;
          case 3:
            n.offset = e.int64().toBigInt();
            break;
          case 4:
            n.condition = J.internalBinaryRead(e, e.uint32(), o, n.condition);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.order !== 0 && t.tag(1, a.WireType.Varint).int32(e.order), e.limit !== 0n && t.tag(2, a.WireType.Varint).int64(e.limit), e.offset !== 0n && t.tag(3, a.WireType.Varint).int64(e.offset), e.condition && J.internalBinaryWrite(e.condition, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const _ = new vt;

  class Ut extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.Context", [{no: 1, name: "room", kind: "message", T: () => W}, {
        no: 2,
        name: "room_timeframe",
        kind: "message",
        T: () => y
      }, {no: 3, name: "chat", kind: "message", T: () => ee.ChatsServer_Entities_Chat}, {
        no: 4,
        name: "chat_timeframe",
        kind: "message",
        T: () => y
      }, {no: 5, name: "member", kind: "message", T: () => T}, {no: 6, name: "member_timeframe", kind: "message", T: () => y}, {
        no: 7,
        name: "members",
        kind: "message",
        repeat: 1,
        T: () => T
      }, {no: 8, name: "members_timeframe", kind: "message", T: () => y}, {
        no: 9,
        name: "streams",
        kind: "message",
        repeat: 1,
        T: () => w
      }, {no: 10, name: "streams_timeframe", kind: "message", T: () => y}, {
        no: 11,
        name: "connections",
        kind: "message",
        repeat: 1,
        T: () => v
      }, {no: 12, name: "connections_timeframe", kind: "message", T: () => y}, {
        no: 13,
        name: "restrictions",
        kind: "message",
        repeat: 1,
        T: () => R
      }, {no: 14, name: "restrictions_timeframe", kind: "message", T: () => y}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.members = [], t.streams = [], t.connections = [], t.restrictions = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.room = W.internalBinaryRead(e, e.uint32(), o, n.room);
            break;
          case 2:
            n.roomTimeframe = y.internalBinaryRead(e, e.uint32(), o, n.roomTimeframe);
            break;
          case 3:
            n.chat = ee.ChatsServer_Entities_Chat.internalBinaryRead(e, e.uint32(), o, n.chat);
            break;
          case 4:
            n.chatTimeframe = y.internalBinaryRead(e, e.uint32(), o, n.chatTimeframe);
            break;
          case 5:
            n.member = T.internalBinaryRead(e, e.uint32(), o, n.member);
            break;
          case 6:
            n.memberTimeframe = y.internalBinaryRead(e, e.uint32(), o, n.memberTimeframe);
            break;
          case 7:
            n.members.push(T.internalBinaryRead(e, e.uint32(), o));
            break;
          case 8:
            n.membersTimeframe = y.internalBinaryRead(e, e.uint32(), o, n.membersTimeframe);
            break;
          case 9:
            n.streams.push(w.internalBinaryRead(e, e.uint32(), o));
            break;
          case 10:
            n.streamsTimeframe = y.internalBinaryRead(e, e.uint32(), o, n.streamsTimeframe);
            break;
          case 11:
            n.connections.push(v.internalBinaryRead(e, e.uint32(), o));
            break;
          case 12:
            n.connectionsTimeframe = y.internalBinaryRead(e, e.uint32(), o, n.connectionsTimeframe);
            break;
          case 13:
            n.restrictions.push(R.internalBinaryRead(e, e.uint32(), o));
            break;
          case 14:
            n.restrictionsTimeframe = y.internalBinaryRead(e, e.uint32(), o, n.restrictionsTimeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.room && W.internalBinaryWrite(e.room, t.tag(1, a.WireType.LengthDelimited).fork(), o).join(), e.roomTimeframe && y.internalBinaryWrite(e.roomTimeframe, t.tag(2, a.WireType.LengthDelimited).fork(), o).join(), e.chat && ee.ChatsServer_Entities_Chat.internalBinaryWrite(e.chat, t.tag(3, a.WireType.LengthDelimited).fork(), o).join(), e.chatTimeframe && y.internalBinaryWrite(e.chatTimeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join(), e.member && T.internalBinaryWrite(e.member, t.tag(5, a.WireType.LengthDelimited).fork(), o).join(), e.memberTimeframe && y.internalBinaryWrite(e.memberTimeframe, t.tag(6, a.WireType.LengthDelimited).fork(), o).join();
      for (let n = 0; n < e.members.length; n++) T.internalBinaryWrite(e.members[n], t.tag(7, a.WireType.LengthDelimited).fork(), o).join();
      e.membersTimeframe && y.internalBinaryWrite(e.membersTimeframe, t.tag(8, a.WireType.LengthDelimited).fork(), o).join();
      for (let n = 0; n < e.streams.length; n++) w.internalBinaryWrite(e.streams[n], t.tag(9, a.WireType.LengthDelimited).fork(), o).join();
      e.streamsTimeframe && y.internalBinaryWrite(e.streamsTimeframe, t.tag(10, a.WireType.LengthDelimited).fork(), o).join();
      for (let n = 0; n < e.connections.length; n++) v.internalBinaryWrite(e.connections[n], t.tag(11, a.WireType.LengthDelimited).fork(), o).join();
      e.connectionsTimeframe && y.internalBinaryWrite(e.connectionsTimeframe, t.tag(12, a.WireType.LengthDelimited).fork(), o).join();
      for (let n = 0; n < e.restrictions.length; n++) R.internalBinaryWrite(e.restrictions[n], t.tag(13, a.WireType.LengthDelimited).fork(), o).join();
      e.restrictionsTimeframe && y.internalBinaryWrite(e.restrictionsTimeframe, t.tag(14, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Y = new Ut;

  class Wt extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.Condition", [{no: 1, name: "ids", kind: "scalar", repeat: 2, T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.ids = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.ids.push(e.string());
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      for (let n = 0; n < e.ids.length; n++) t.tag(1, a.WireType.LengthDelimited).string(e.ids[n]);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const J = new Wt;

  class Bt extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.Timeframe", [{no: 1, name: "commence", kind: "scalar", T: 3, L: 0}, {
        no: 2,
        name: "complete",
        kind: "scalar",
        T: 3,
        L: 0
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.commence = 0n, t.complete = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.commence = e.int64().toBigInt();
            break;
          case 2:
            n.complete = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.commence !== 0n && t.tag(1, a.WireType.Varint).int64(e.commence), e.complete !== 0n && t.tag(2, a.WireType.Varint).int64(e.complete);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const y = new Bt, Nt = Object.freeze(Object.defineProperty({
    __proto__: null,
    Chunk: K,
    Condition: J,
    Context: Y,
    Query: _,
    Room: W,
    Timeframe: y
  }, Symbol.toStringTag, {value: "Module"}));
  let Pt = class extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.EnterRoomPacket", [{no: 1, name: "member", kind: "message", T: () => T}, {
        no: 2,
        name: "timeframe",
        kind: "message",
        T: () => y
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.member = T.internalBinaryRead(e, e.uint32(), o, n.member);
            break;
          case 2:
            n.timeframe = y.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.member && T.internalBinaryWrite(e.member, t.tag(1, a.WireType.LengthDelimited).fork(), o).join(), e.timeframe && y.internalBinaryWrite(e.timeframe, t.tag(2, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const we = new Pt;
  let Ft = class extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.LeaveRoomPacket", [{no: 1, name: "member", kind: "message", T: () => T}, {
        no: 2,
        name: "timeframe",
        kind: "message",
        T: () => y
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.member = T.internalBinaryRead(e, e.uint32(), o, n.member);
            break;
          case 2:
            n.timeframe = y.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.member && T.internalBinaryWrite(e.member, t.tag(1, a.WireType.LengthDelimited).fork(), o).join(), e.timeframe && y.internalBinaryWrite(e.timeframe, t.tag(2, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Te = new Ft;

  class Mt extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.CreateRoomPacket", [{no: 1, name: "room", kind: "message", T: () => W}, {
        no: 2,
        name: "timeframe",
        kind: "message",
        T: () => y
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.room = W.internalBinaryRead(e, e.uint32(), o, n.room);
            break;
          case 2:
            n.timeframe = y.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.room && W.internalBinaryWrite(e.room, t.tag(1, a.WireType.LengthDelimited).fork(), o).join(), e.timeframe && y.internalBinaryWrite(e.timeframe, t.tag(2, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const be = new Mt;

  class _t extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.UpdateRoomPacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "capacity",
        kind: "message",
        T: () => ne
      }, {no: 3, name: "metadata", kind: "message", T: () => te}, {no: 4, name: "timeframe", kind: "message", T: () => y}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.capacity = ne.internalBinaryRead(e, e.uint32(), o, n.capacity);
            break;
          case 3:
            n.metadata = te.internalBinaryRead(e, e.uint32(), o, n.metadata);
            break;
          case 4:
            n.timeframe = y.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.capacity && ne.internalBinaryWrite(e.capacity, t.tag(2, a.WireType.LengthDelimited).fork(), o).join(), e.metadata && te.internalBinaryWrite(e.metadata, t.tag(3, a.WireType.LengthDelimited).fork(), o).join(), e.timeframe && y.internalBinaryWrite(e.timeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Re = new _t;

  class It extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.DeleteRoomPacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "timeframe",
        kind: "message",
        T: () => y
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.timeframe = y.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.timeframe && y.internalBinaryWrite(e.timeframe, t.tag(2, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const $e = new It;
  let Ct = class extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.InvokeRoomActionPacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "name", kind: "scalar", T: 9}, {no: 4, name: "data", kind: "map", K: 9, V: {kind: "scalar", T: 9}}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.userId = "", t.name = "", t.data = {}, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.userId = e.string();
            break;
          case 3:
            n.name = e.string();
            break;
          case 4:
            this.binaryReadMap4(n.data, e, o);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    binaryReadMap4(e, t, o) {
      let i = t.uint32(), n = t.pos + i, d, l;
      for (; t.pos < n;) {
        let [r, s] = t.tag();
        switch (r) {
          case 1:
            d = t.string();
            break;
          case 2:
            l = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field room.rooms.public.server.v1.InvokeRoomActionPacket.data")
        }
      }
      e[d ?? ""] = l ?? ""
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.userId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.userId), e.name !== "" && t.tag(3, a.WireType.LengthDelimited).string(e.name);
      for (let n of globalThis.Object.keys(e.data)) t.tag(4, a.WireType.LengthDelimited).fork().tag(1, a.WireType.LengthDelimited).string(n).tag(2, a.WireType.LengthDelimited).string(e.data[n]).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const ve = new Ct;
  let St = class extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.CountRequest", [{no: 1, name: "query", kind: "message", T: () => _}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = _.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && _.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Dt = new St;
  let Lt = class extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.CountResponse", [{no: 1, name: "total", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.total = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.total = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.total !== 0n && t.tag(1, a.WireType.Varint).int64(e.total);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Ht = new Lt;
  let Ot = class extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.SelectRequest", [{no: 1, name: "query", kind: "message", T: () => _}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = _.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && _.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Et = new Ot;
  let qt = class extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.SelectResponse", [{no: 1, name: "rooms", kind: "message", repeat: 1, T: () => W}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.rooms = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.rooms.push(W.internalBinaryRead(e, e.uint32(), o));
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      for (let n = 0; n < e.rooms.length; n++) W.internalBinaryWrite(e.rooms[n], t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const jt = new qt;
  let At = class extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.RangeRequest", [{no: 1, name: "query", kind: "message", T: () => _}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = _.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && _.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Vt = new At;
  let zt = class extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.RangeResponse", [{no: 1, name: "chunk", kind: "message", T: () => K}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.chunk = K.internalBinaryRead(e, e.uint32(), o, n.chunk);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.chunk && K.internalBinaryWrite(e.chunk, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const xt = new zt;

  class Qt extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.ContextRequest", [{no: 1, name: "id", kind: "scalar", T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Gt = new Qt;

  class Kt extends a.MessageType {
    constructor() {
      super("room.rooms.public.server.v1.ContextResponse", [{no: 1, name: "context", kind: "message", T: () => Y}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.context = Y.internalBinaryRead(e, e.uint32(), o, n.context);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.context && Y.internalBinaryWrite(e.context, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Yt = new Kt, ce = new u.ServiceType("room.rooms.public.server.v1.Service", [{
    name: "Count",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Count",
        description: "Description: Count",
        operationId: "Count"
      }
    },
    I: Dt,
    O: Ht
  }, {
    name: "Range",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Range",
        description: "Description: Range",
        operationId: "Range"
      }
    },
    I: Vt,
    O: xt
  }, {
    name: "Select",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Select",
        description: "Description: Select",
        operationId: "Select"
      }
    },
    I: Et,
    O: jt
  }, {
    name: "Context",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Context",
        description: "Description: Context",
        operationId: "Context"
      }
    },
    I: Gt,
    O: Yt
  }]);
  let Jt = class {
    constructor(e) {
      this._transport = e, this.typeName = ce.typeName, this.methods = ce.methods, this.options = ce.options
    }

    count(e, t) {
      const o = this.methods[0], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    range(e, t) {
      const o = this.methods[1], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    select(e, t) {
      const o = this.methods[2], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    context(e, t) {
      const o = this.methods[3], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }
  };

  class Xt extends a.MessageType {
    constructor() {
      super("room.rooms.public.client.v1.EnterRoomPacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "override",
        kind: "scalar",
        T: 8
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.override = !1, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.override = e.bool();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.override !== !1 && t.tag(2, a.WireType.Varint).bool(e.override);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Zt = new Xt;

  class en extends a.MessageType {
    constructor() {
      super("room.rooms.public.client.v1.LeaveRoomPacket", [{no: 1, name: "id", kind: "scalar", T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const tn = new en;

  class nn extends a.MessageType {
    constructor() {
      super("room.rooms.public.client.v1.InvokeRoomActionPacket", [{no: 1, name: "name", kind: "scalar", T: 9}, {
        no: 2,
        name: "data",
        kind: "map",
        K: 9,
        V: {kind: "scalar", T: 9}
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.name = "", t.data = {}, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.name = e.string();
            break;
          case 2:
            this.binaryReadMap2(n.data, e, o);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    binaryReadMap2(e, t, o) {
      let i = t.uint32(), n = t.pos + i, d, l;
      for (; t.pos < n;) {
        let [r, s] = t.tag();
        switch (r) {
          case 1:
            d = t.string();
            break;
          case 2:
            l = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field room.rooms.public.client.v1.InvokeRoomActionPacket.data")
        }
      }
      e[d ?? ""] = l ?? ""
    }

    internalBinaryWrite(e, t, o) {
      e.name !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.name);
      for (let n of globalThis.Object.keys(e.data)) t.tag(2, a.WireType.LengthDelimited).fork().tag(1, a.WireType.LengthDelimited).string(n).tag(2, a.WireType.LengthDelimited).string(e.data[n]).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const on = new nn;

  class an extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.OptionalMap", [{no: 1, name: "value", kind: "map", K: 9, V: {kind: "scalar", T: 9}}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.value = {}, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            this.binaryReadMap1(n.value, e, o);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    binaryReadMap1(e, t, o) {
      let i = t.uint32(), n = t.pos + i, d, l;
      for (; t.pos < n;) {
        let [r, s] = t.tag();
        switch (r) {
          case 1:
            d = t.string();
            break;
          case 2:
            l = t.string();
            break;
          default:
            throw new globalThis.Error("unknown map entry field for field room.members.public.server.v1.OptionalMap.value")
        }
      }
      e[d ?? ""] = l ?? ""
    }

    internalBinaryWrite(e, t, o) {
      for (let n of globalThis.Object.keys(e.value)) t.tag(1, a.WireType.LengthDelimited).fork().tag(1, a.WireType.LengthDelimited).string(n).tag(2, a.WireType.LengthDelimited).string(e.value[n]).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const de = new an;

  class sn extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.CreateMemberPacket", [{no: 1, name: "member", kind: "message", T: () => T}, {
        no: 2,
        name: "timeframe",
        kind: "message",
        T: () => U
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.member = T.internalBinaryRead(e, e.uint32(), o, n.member);
            break;
          case 2:
            n.timeframe = U.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.member && T.internalBinaryWrite(e.member, t.tag(1, a.WireType.LengthDelimited).fork(), o).join(), e.timeframe && U.internalBinaryWrite(e.timeframe, t.tag(2, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Ue = new sn;

  class rn extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.UpdateMemberPacket", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "room_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "metadata", kind: "message", T: () => de}, {no: 4, name: "timeframe", kind: "message", T: () => U}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.roomId = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.userId = e.string();
            break;
          case 2:
            n.roomId = e.string();
            break;
          case 3:
            n.metadata = de.internalBinaryRead(e, e.uint32(), o, n.metadata);
            break;
          case 4:
            n.timeframe = U.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.userId !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.userId), e.roomId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.roomId), e.metadata && de.internalBinaryWrite(e.metadata, t.tag(3, a.WireType.LengthDelimited).fork(), o).join(), e.timeframe && U.internalBinaryWrite(e.timeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const We = new rn;

  class ln extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.DeleteMemberPacket", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "room_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "timeframe", kind: "message", T: () => U}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.roomId = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.userId = e.string();
            break;
          case 2:
            n.roomId = e.string();
            break;
          case 3:
            n.timeframe = U.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.userId !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.userId), e.roomId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.roomId), e.timeframe && U.internalBinaryWrite(e.timeframe, t.tag(3, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Be = new ln;

  class cn extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.KickMemberPacket", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "room_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "reason", kind: "scalar", T: 9}, {no: 4, name: "timeframe", kind: "message", T: () => U}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.roomId = "", t.reason = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.userId = e.string();
            break;
          case 2:
            n.roomId = e.string();
            break;
          case 3:
            n.reason = e.string();
            break;
          case 4:
            n.timeframe = U.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.userId !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.userId), e.roomId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.roomId), e.reason !== "" && t.tag(3, a.WireType.LengthDelimited).string(e.reason), e.timeframe && U.internalBinaryWrite(e.timeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Ne = new cn;
  let dn = class extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.CountRequest", [{no: 1, name: "query", kind: "message", T: () => M}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = M.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && M.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const pn = new dn;
  let fn = class extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.CountResponse", [{no: 1, name: "total", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.total = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.total = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.total !== 0n && t.tag(1, a.WireType.Varint).int64(e.total);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const hn = new fn;
  let mn = class extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.SelectRequest", [{no: 1, name: "query", kind: "message", T: () => M}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = M.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && M.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const yn = new mn;
  let kn = class extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.SelectResponse", [{no: 1, name: "members", kind: "message", repeat: 1, T: () => T}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.members = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.members.push(T.internalBinaryRead(e, e.uint32(), o));
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      for (let n = 0; n < e.members.length; n++) T.internalBinaryWrite(e.members[n], t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const un = new kn;
  let gn = class extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.RangeRequest", [{no: 1, name: "query", kind: "message", T: () => M}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = M.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && M.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const wn = new gn;
  let Tn = class extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.RangeResponse", [{no: 1, name: "chunk", kind: "message", T: () => Q}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.chunk = Q.internalBinaryRead(e, e.uint32(), o, n.chunk);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.chunk && Q.internalBinaryWrite(e.chunk, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const bn = new Tn;

  class Rn extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.KickRequest", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "room_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "reason", kind: "scalar", T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.roomId = "", t.reason = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.userId = e.string();
            break;
          case 2:
            n.roomId = e.string();
            break;
          case 3:
            n.reason = e.string();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.userId !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.userId), e.roomId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.roomId), e.reason !== "" && t.tag(3, a.WireType.LengthDelimited).string(e.reason);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const $n = new Rn;

  class vn extends a.MessageType {
    constructor() {
      super("room.members.public.server.v1.KickResponse", [])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      return i ?? this.create()
    }

    internalBinaryWrite(e, t, o) {
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Un = new vn, pe = new u.ServiceType("room.members.public.server.v1.Service", [{
    name: "Count",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Count",
        description: "Description: Count",
        operationId: "Count"
      }
    },
    I: pn,
    O: hn
  }, {
    name: "Range",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Range",
        description: "Description: Range",
        operationId: "Range"
      }
    },
    I: wn,
    O: bn
  }, {
    name: "Select",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Select",
        description: "Description: Select",
        operationId: "Select"
      }
    },
    I: yn,
    O: un
  }, {
    name: "Kick",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Kick",
        description: "Description: Kick",
        operationId: "Kick"
      }
    },
    I: $n,
    O: Un
  }]);
  let Wn = class {
    constructor(e) {
      this._transport = e, this.typeName = pe.typeName, this.methods = pe.methods, this.options = pe.options
    }

    count(e, t) {
      const o = this.methods[0], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    range(e, t) {
      const o = this.methods[1], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    select(e, t) {
      const o = this.methods[2], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    kick(e, t) {
      const o = this.methods[3], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }
  };

  class Bn extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.CreateRestrictionPacket", [{
        no: 3,
        name: "restriction",
        kind: "message",
        T: () => R
      }, {no: 4, name: "timeframe", kind: "message", T: () => L}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 3:
            n.restriction = R.internalBinaryRead(e, e.uint32(), o, n.restriction);
            break;
          case 4:
            n.timeframe = L.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.restriction && R.internalBinaryWrite(e.restriction, t.tag(3, a.WireType.LengthDelimited).fork(), o).join(), e.timeframe && L.internalBinaryWrite(e.timeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Pe = new Bn;

  class Nn extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.DeleteRestrictionPacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "room_id",
        kind: "scalar",
        T: 9
      }, {no: 4, name: "timeframe", kind: "message", T: () => L}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.roomId = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.roomId = e.string();
            break;
          case 4:
            n.timeframe = L.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.roomId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.roomId), e.timeframe && L.internalBinaryWrite(e.timeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Fe = new Nn;
  let Pn = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.CountRequest", [{no: 1, name: "query", kind: "message", T: () => I}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = I.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && I.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Fn = new Pn;
  let Mn = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.CountResponse", [{no: 1, name: "total", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.total = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.total = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.total !== 0n && t.tag(1, a.WireType.Varint).int64(e.total);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const _n = new Mn;
  let In = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.SelectRequest", [{no: 1, name: "query", kind: "message", T: () => I}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = I.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && I.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Cn = new In;
  let Sn = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.SelectResponse", [{no: 1, name: "restrictions", kind: "message", repeat: 1, T: () => R}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.restrictions = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.restrictions.push(R.internalBinaryRead(e, e.uint32(), o));
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      for (let n = 0; n < e.restrictions.length; n++) R.internalBinaryWrite(e.restrictions[n], t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Dn = new Sn;
  let Ln = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.RangeRequest", [{no: 1, name: "query", kind: "message", T: () => I}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = I.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && I.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Hn = new Ln;
  let On = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.RangeResponse", [{no: 1, name: "chunk", kind: "message", T: () => ie}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.chunk = ie.internalBinaryRead(e, e.uint32(), o, n.chunk);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.chunk && ie.internalBinaryWrite(e.chunk, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const En = new On;
  let qn = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.CreateRequest", [{no: 1, name: "user_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "room_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "kind", kind: "enum", T: () => ["room.restrictions.public.server.v1.Kind", D]}, {
        no: 4,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {no: 5, name: "duration", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.userId = "", t.roomId = "", t.kind = 0, t.reason = "", t.duration = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.userId = e.string();
            break;
          case 2:
            n.roomId = e.string();
            break;
          case 3:
            n.kind = e.int32();
            break;
          case 4:
            n.reason = e.string();
            break;
          case 5:
            n.duration = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.userId !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.userId), e.roomId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.roomId), e.kind !== 0 && t.tag(3, a.WireType.Varint).int32(e.kind), e.reason !== "" && t.tag(4, a.WireType.LengthDelimited).string(e.reason), e.duration !== 0n && t.tag(5, a.WireType.Varint).int64(e.duration);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const jn = new qn;
  let An = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.CreateResponse", [{no: 1, name: "restriction", kind: "message", T: () => R}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.restriction = R.internalBinaryRead(e, e.uint32(), o, n.restriction);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.restriction && R.internalBinaryWrite(e.restriction, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Vn = new An;
  let zn = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.DeleteRequest", [{no: 1, name: "id", kind: "scalar", T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const xn = new zn;
  let Qn = class extends a.MessageType {
    constructor() {
      super("room.restrictions.public.server.v1.DeleteResponse", [{no: 1, name: "restriction", kind: "message", T: () => R}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.restriction = R.internalBinaryRead(e, e.uint32(), o, n.restriction);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.restriction && R.internalBinaryWrite(e.restriction, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Gn = new Qn, fe = new u.ServiceType("room.restrictions.public.server.v1.Service", [{
    name: "Count",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Count",
        description: "Description: Count",
        operationId: "Count"
      }
    },
    I: Fn,
    O: _n
  }, {
    name: "Range",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Range",
        description: "Description: Range",
        operationId: "Range"
      }
    },
    I: Hn,
    O: En
  }, {
    name: "Select",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Select",
        description: "Description: Select",
        operationId: "Select"
      }
    },
    I: Cn,
    O: Dn
  }, {
    name: "Create",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Create",
        description: "Description: Create",
        operationId: "Create"
      }
    },
    I: jn,
    O: Vn
  }, {
    name: "Delete",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Delete",
        description: "Description: Delete",
        operationId: "Delete"
      }
    },
    I: xn,
    O: Gn
  }]);
  let Kn = class {
    constructor(e) {
      this._transport = e, this.typeName = fe.typeName, this.methods = fe.methods, this.options = fe.options
    }

    count(e, t) {
      const o = this.methods[0], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    range(e, t) {
      const o = this.methods[1], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    select(e, t) {
      const o = this.methods[2], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    create(e, t) {
      const o = this.methods[3], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    delete(e, t) {
      const o = this.methods[4], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }
  }, Yn = class extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.OptionalStatus", [{
        no: 1,
        name: "value",
        kind: "enum",
        T: () => ["room.connections.public.server.v1.Status", E]
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.value = 0, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.value = e.int32();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.value !== 0 && t.tag(1, a.WireType.Varint).int32(e.value);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const he = new Yn;

  class Jn extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.CreateConnectionPacket", [{no: 3, name: "connection", kind: "message", T: () => v}, {
        no: 4,
        name: "timeframe",
        kind: "message",
        T: () => N
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 3:
            n.connection = v.internalBinaryRead(e, e.uint32(), o, n.connection);
            break;
          case 4:
            n.timeframe = N.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.connection && v.internalBinaryWrite(e.connection, t.tag(3, a.WireType.LengthDelimited).fork(), o).join(), e.timeframe && N.internalBinaryWrite(e.timeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Xn = new Jn;

  class Zn extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.UpdateConnectionPacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "room_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "status", kind: "message", T: () => he}, {no: 4, name: "timeframe", kind: "message", T: () => N}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.roomId = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.roomId = e.string();
            break;
          case 3:
            n.status = he.internalBinaryRead(e, e.uint32(), o, n.status);
            break;
          case 4:
            n.timeframe = N.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.roomId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.roomId), e.status && he.internalBinaryWrite(e.status, t.tag(3, a.WireType.LengthDelimited).fork(), o).join(), e.timeframe && N.internalBinaryWrite(e.timeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const ei = new Zn;

  class ti extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.DeleteConnectionPacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "room_id",
        kind: "scalar",
        T: 9
      }, {no: 4, name: "timeframe", kind: "message", T: () => N}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.roomId = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.roomId = e.string();
            break;
          case 4:
            n.timeframe = N.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.roomId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.roomId), e.timeframe && N.internalBinaryWrite(e.timeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const ni = new ti, ii = Object.freeze(Object.defineProperty({
    __proto__: null,
    CreateConnectionPacket: Xn,
    DeleteConnectionPacket: ni,
    UpdateConnectionPacket: ei
  }, Symbol.toStringTag, {value: "Module"}));
  let oi = class extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.CountRequest", [{no: 1, name: "query", kind: "message", T: () => B}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = B.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && B.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Me = new oi;
  let ai = class extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.CountResponse", [{no: 1, name: "total", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.total = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.total = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.total !== 0n && t.tag(1, a.WireType.Varint).int64(e.total);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const _e = new ai;
  let si = class extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.SelectRequest", [{no: 1, name: "query", kind: "message", T: () => B}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = B.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && B.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Ie = new si;
  let ri = class extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.SelectResponse", [{no: 1, name: "connections", kind: "message", repeat: 1, T: () => v}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.connections = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.connections.push(v.internalBinaryRead(e, e.uint32(), o));
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      for (let n = 0; n < e.connections.length; n++) v.internalBinaryWrite(e.connections[n], t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Ce = new ri;
  let li = class extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.RangeRequest", [{no: 1, name: "query", kind: "message", T: () => B}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = B.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && B.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const Se = new li;
  let ci = class extends a.MessageType {
    constructor() {
      super("room.connections.public.server.v1.RangeResponse", [{no: 1, name: "chunk", kind: "message", T: () => q}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.chunk = q.internalBinaryRead(e, e.uint32(), o, n.chunk);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.chunk && q.internalBinaryWrite(e.chunk, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  };
  const De = new ci, di = Object.freeze(Object.defineProperty({
    __proto__: null,
    CountRequest: Me,
    CountResponse: _e,
    RangeRequest: Se,
    RangeResponse: De,
    SelectRequest: Ie,
    SelectResponse: Ce
  }, Symbol.toStringTag, {value: "Module"})), X = new u.ServiceType("room.connections.public.server.v1.Service", [{
    name: "Count",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Count",
        description: "Description: Count",
        operationId: "Count"
      }
    },
    I: Me,
    O: _e
  }, {
    name: "Range",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Range",
        description: "Description: Range",
        operationId: "Range"
      }
    },
    I: Se,
    O: De
  }, {
    name: "Select",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Select",
        description: "Description: Select",
        operationId: "Select"
      }
    },
    I: Ie,
    O: Ce
  }]);
  let pi = class {
    constructor(e) {
      this._transport = e, this.typeName = X.typeName, this.methods = X.methods, this.options = X.options
    }

    count(e, t) {
      const o = this.methods[0], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    range(e, t) {
      const o = this.methods[1], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    select(e, t) {
      const o = this.methods[2], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }
  };

  class fi extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.OptionalStatus", [{
        no: 1,
        name: "value",
        kind: "enum",
        T: () => ["room.streams.public.server.v1.Status", O]
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.value = 0, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.value = e.int32();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.value !== 0 && t.tag(1, a.WireType.Varint).int32(e.value);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const H = new fi;

  class hi extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.CreateStreamPacket", [{no: 3, name: "stream", kind: "message", T: () => w}, {
        no: 4,
        name: "timeframe",
        kind: "message",
        T: () => F
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 3:
            n.stream = w.internalBinaryRead(e, e.uint32(), o, n.stream);
            break;
          case 4:
            n.timeframe = F.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.stream && w.internalBinaryWrite(e.stream, t.tag(3, a.WireType.LengthDelimited).fork(), o).join(), e.timeframe && F.internalBinaryWrite(e.timeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const mi = new hi;

  class yi extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.UpdateStreamPacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "room_id",
        kind: "scalar",
        T: 9
      }, {no: 3, name: "status", kind: "message", T: () => H}, {no: 4, name: "timeframe", kind: "message", T: () => F}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.roomId = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.roomId = e.string();
            break;
          case 3:
            n.status = H.internalBinaryRead(e, e.uint32(), o, n.status);
            break;
          case 4:
            n.timeframe = F.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.roomId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.roomId), e.status && H.internalBinaryWrite(e.status, t.tag(3, a.WireType.LengthDelimited).fork(), o).join(), e.timeframe && F.internalBinaryWrite(e.timeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const ki = new yi;

  class ui extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.DeleteStreamPacket", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "room_id",
        kind: "scalar",
        T: 9
      }, {no: 4, name: "timeframe", kind: "message", T: () => F}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", t.roomId = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.roomId = e.string();
            break;
          case 4:
            n.timeframe = F.internalBinaryRead(e, e.uint32(), o, n.timeframe);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.roomId !== "" && t.tag(2, a.WireType.LengthDelimited).string(e.roomId), e.timeframe && F.internalBinaryWrite(e.timeframe, t.tag(4, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const gi = new ui, wi = Object.freeze(Object.defineProperty({
    __proto__: null,
    CreateStreamPacket: mi,
    DeleteStreamPacket: gi,
    UpdateStreamPacket: ki
  }, Symbol.toStringTag, {value: "Module"}));

  class Ti extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.CountRequest", [{no: 1, name: "query", kind: "message", T: () => P}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = P.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && P.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Le = new Ti;

  class bi extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.CountResponse", [{no: 1, name: "total", kind: "scalar", T: 3, L: 0}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.total = 0n, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.total = e.int64().toBigInt();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.total !== 0n && t.tag(1, a.WireType.Varint).int64(e.total);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const He = new bi;

  class Ri extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.SelectRequest", [{no: 1, name: "query", kind: "message", T: () => P}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = P.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && P.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Oe = new Ri;

  class $i extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.SelectResponse", [{no: 1, name: "streams", kind: "message", repeat: 1, T: () => w}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.streams = [], e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.streams.push(w.internalBinaryRead(e, e.uint32(), o));
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      for (let n = 0; n < e.streams.length; n++) w.internalBinaryWrite(e.streams[n], t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Ee = new $i;

  class vi extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.RangeRequest", [{no: 1, name: "query", kind: "message", T: () => P}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.query = P.internalBinaryRead(e, e.uint32(), o, n.query);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.query && P.internalBinaryWrite(e.query, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const qe = new vi;

  class Ui extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.RangeResponse", [{no: 1, name: "chunk", kind: "message", T: () => V}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.chunk = V.internalBinaryRead(e, e.uint32(), o, n.chunk);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.chunk && V.internalBinaryWrite(e.chunk, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const je = new Ui;

  class Wi extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.CreateRequest", [{no: 1, name: "room_id", kind: "scalar", T: 9}, {
        no: 2,
        name: "kind",
        kind: "enum",
        T: () => ["room.streams.public.server.v1.Kind", A]
      }, {no: 3, name: "status", kind: "enum", T: () => ["room.streams.public.server.v1.Status", O]}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.roomId = "", t.kind = 0, t.status = 0, e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.roomId = e.string();
            break;
          case 2:
            n.kind = e.int32();
            break;
          case 3:
            n.status = e.int32();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.roomId !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.roomId), e.kind !== 0 && t.tag(2, a.WireType.Varint).int32(e.kind), e.status !== 0 && t.tag(3, a.WireType.Varint).int32(e.status);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Ae = new Wi;

  class Bi extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.CreateResponse", [{no: 1, name: "stream", kind: "message", T: () => w}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.stream = w.internalBinaryRead(e, e.uint32(), o, n.stream);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.stream && w.internalBinaryWrite(e.stream, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Ve = new Bi;

  class Ni extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.UpdateRequest", [{no: 1, name: "id", kind: "scalar", T: 9}, {
        no: 2,
        name: "status",
        kind: "message",
        T: () => H
      }])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          case 2:
            n.status = H.internalBinaryRead(e, e.uint32(), o, n.status);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id), e.status && H.internalBinaryWrite(e.status, t.tag(2, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const ze = new Ni;

  class Pi extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.UpdateResponse", [{no: 1, name: "stream", kind: "message", T: () => w}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.stream = w.internalBinaryRead(e, e.uint32(), o, n.stream);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.stream && w.internalBinaryWrite(e.stream, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const xe = new Pi;

  class Fi extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.DeleteRequest", [{no: 1, name: "id", kind: "scalar", T: 9}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return t.id = "", e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.id = e.string();
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.id !== "" && t.tag(1, a.WireType.LengthDelimited).string(e.id);
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Qe = new Fi;

  class Mi extends a.MessageType {
    constructor() {
      super("room.streams.public.server.v1.DeleteResponse", [{no: 1, name: "stream", kind: "message", T: () => w}])
    }

    create(e) {
      const t = globalThis.Object.create(this.messagePrototype);
      return e !== void 0 && a.reflectionMergePartial(this, t, e), t
    }

    internalBinaryRead(e, t, o, i) {
      let n = i ?? this.create(), d = e.pos + t;
      for (; e.pos < d;) {
        let [l, r] = e.tag();
        switch (l) {
          case 1:
            n.stream = w.internalBinaryRead(e, e.uint32(), o, n.stream);
            break;
          default:
            let s = o.readUnknownField;
            if (s === "throw") throw new globalThis.Error(`Unknown field ${l} (wire type ${r}) for ${this.typeName}`);
            let p = e.skip(r);
            s !== !1 && (s === !0 ? a.UnknownFieldHandler.onRead : s)(this.typeName, n, l, r, p)
        }
      }
      return n
    }

    internalBinaryWrite(e, t, o) {
      e.stream && w.internalBinaryWrite(e.stream, t.tag(1, a.WireType.LengthDelimited).fork(), o).join();
      let i = o.writeUnknownFields;
      return i !== !1 && (i == !0 ? a.UnknownFieldHandler.onWrite : i)(this.typeName, e, t), t
    }
  }

  const Ge = new Mi, _i = Object.freeze(Object.defineProperty({
    __proto__: null,
    CountRequest: Le,
    CountResponse: He,
    CreateRequest: Ae,
    CreateResponse: Ve,
    DeleteRequest: Qe,
    DeleteResponse: Ge,
    RangeRequest: qe,
    RangeResponse: je,
    SelectRequest: Oe,
    SelectResponse: Ee,
    UpdateRequest: ze,
    UpdateResponse: xe
  }, Symbol.toStringTag, {value: "Module"})), Z = new u.ServiceType("room.streams.public.server.v1.Service", [{
    name: "Count",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Count",
        description: "Description: Count",
        operationId: "Count"
      }
    },
    I: Le,
    O: He
  }, {
    name: "Range",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Range",
        description: "Description: Range",
        operationId: "Range"
      }
    },
    I: qe,
    O: je
  }, {
    name: "Select",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Select",
        description: "Description: Select",
        operationId: "Select"
      }
    },
    I: Oe,
    O: Ee
  }, {
    name: "Create",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Create",
        description: "Description: Create",
        operationId: "Create"
      }
    },
    I: Ae,
    O: Ve
  }, {
    name: "Update",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Update",
        description: "Description: Update",
        operationId: "Update"
      }
    },
    I: ze,
    O: xe
  }, {
    name: "Delete",
    options: {
      "grpc.gateway.protoc_gen_openapiv2.options.openapiv2_operation": {
        summary: "Delete",
        description: "Description: Delete",
        operationId: "Delete"
      }
    },
    I: Qe,
    O: Ge
  }]);

  class Ii {
    constructor(e) {
      this._transport = e, this.typeName = Z.typeName, this.methods = Z.methods, this.options = Z.options
    }

    count(e, t) {
      const o = this.methods[0], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    range(e, t) {
      const o = this.methods[1], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    select(e, t) {
      const o = this.methods[2], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    create(e, t) {
      const o = this.methods[3], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    update(e, t) {
      const o = this.methods[4], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }

    delete(e, t) {
      const o = this.methods[5], i = this._transport.mergeOptions(t);
      return u.stackIntercept("unary", this._transport, o, i, e)
    }
  }

  class Ci extends m.Service {
    constructor(e) {
      super("https://room." + e.userModule.data._host.val(), Jt, e.userModule.data._token)
    }

    context$(e) {
      return this.sendRequest(this.service.context, e).pipe(f.map(t => t.context), f.map(t => ({
        room: {...t.room},
        roomTimeframe: {...t.roomTimeframe},
        chat: {...t.chat},
        chatTimeframe: {...t.chatTimeframe},
        member: {...t.member},
        memberTimeframe: {...t.memberTimeframe},
        members: t.members.map(o => ({...o})),
        membersTimeframe: {...t.membersTimeframe},
        streams: t.streams.map(o => ({...o})),
        streamsTimeframe: {...t.streamsTimeframe},
        connections: t.connections.map(o => ({...o})),
        connectionsTimeframe: {...t.connectionsTimeframe},
        restrictions: t.restrictions.map(o => ({...o})),
        restrictionsTimeframe: {...t.restrictionsTimeframe}
      })))
    }

    selectRoomsById$(e) {
      const t = {query: {order: le.Unknown, limit: BigInt(50), offset: BigInt(0), condition: {ids: e}}};
      return this.sendRequest(this.service.select, t).pipe(f.map(o => o.rooms))
    }
  }

  class Si extends m.ModuleActions {
    constructor(e) {
      super(e), this._setRoomModuleToIdle = () => {
        g.runInAction(() => {
          this.parent.state.moduleStatus = "idle", this.parent.state.syncStatuses = {
            room: "idle",
            members: "idle",
            restrictions: "idle"
          }, this.parent.state.roomChatId = void 0, this.parent.state.room = void 0, this.parent.state.roomTimeframe = void 0, this.parent.state.members = void 0, this.parent.state.membersTimeframe = void 0, this.parent.state.restrictions = void 0, this.parent.state.restrictionsTimeframe = void 0
        })
      }, this._setRoomModuleToLoading = t => {
        g.runInAction(() => {
          this.parent.state.moduleStatus = "loading", this.parent.state.room = {id: t}
        })
      }, this._setRoomModuleToReady = t => {
        g.runInAction(() => {
          this.parent.state.moduleStatus = "ready", this.parent.state.roomChatId = t.chat.id, this.parent.state.room = t.room, this.parent.state.roomTimeframe = t.roomTimeframe, this.parent.state.members = t.members, this.parent.state.membersTimeframe = t.membersTimeframe, this.parent.state.restrictions = t.restrictions, this.parent.state.restrictionsTimeframe = t.restrictionsTimeframe
        })
      }
    }

    async joinRoom(e, t = !1) {
      if (this.parent.data._serviceConnectionStatus.val() === "disconnected") throw new m.ActionCallError("Can not perform this action (joinRoom) while module is not connected with WebSocket.");
      if (this.parent.state.room?.id === e) throw new m.ActionCallError("You've already joined a room");
      await this._leaveRoomIfNeed(e), this._setRoomModuleToLoading(e), await this._sendJoinPacketIfNeed(e, t).catch(i => {
        throw this._setRoomModuleToIdle(), i
      });
      const o = await f.firstValueFrom(this.parent.roomService.context$({id: e})).catch(i => {
        throw this._setRoomModuleToIdle(), i
      });
      g.runInAction(() => this.parent.state.latestRoomContextResponse = o), this._setRoomModuleToReady(o)
    }

    async leaveRoom() {
      if (this.parent.data._serviceConnectionStatus.val() === "disconnected") throw new m.ActionCallError("Can not perform this action (leaveRoom) while module is not connected with WebSocket.");
      if (!this.parent.state.room) throw new m.ActionCallError("Can not perform this action (leaveRoom) because you are not in any room.");
      this.parent.webSocketRoomBridge.actions._sendLeaveRoomPacket(this.parent.state.room.id), this._setRoomModuleToIdle()
    }

    async sendCustomRoomPacket(e, t) {
      if (this.parent.data._serviceConnectionStatus.val() === "disconnected") throw new m.ActionCallError("Can not perform this action (sendCustomRoomPacket) while module is not connected with WebSocket.");
      if (this.parent.state.moduleStatus === "idle" || this.parent.state.moduleStatus === "loading") throw new m.ActionCallError("Can not perform this action (sendCustomRoomPacket) because you did not join any room.");
      await this.parent.webSocketRoomBridge.actions._sendInvokeRoomActionPacket({name: e, data: t})
    }

    async kickMember(e, t = "") {
      if (this.parent.data._serviceConnectionStatus.val() === "disconnected") throw new m.ActionCallError("Can not perform this action (kickMember) while module is not connected with WebSocket.");
      if (this.parent.state.moduleStatus === "idle" || this.parent.state.moduleStatus === "loading") throw new m.ActionCallError("Can not perform this action (kickMember) because you did not join any room.");
      if (this.parent.userModule.data.clientId.val() === e) throw new m.ActionCallError("Can not perform this action (kickMember) on yourself.");
      await f.firstValueFrom(this.parent.roomMemberService.kickMember$(this.parent.state.room.id, e, t))
    }

    async blockMember(e, t, o = "") {
      if (this.parent.data._serviceConnectionStatus.val() === "disconnected") throw new m.ActionCallError("Can not perform this action (blockMember) while module is not connected with WebSocket.");
      if (this.parent.state.moduleStatus === "idle" || this.parent.state.moduleStatus === "loading") throw new m.ActionCallError("Can not perform this action (blockMember) because you did not join any room.");
      if (this.parent.userModule.data.clientId.val() === e) throw new m.ActionCallError("Can not perform this action (blockMember) on yourself.");
      await f.firstValueFrom(this.parent.roomRestrictionsService.createRestriction$(this.parent.state.room.id, e, D.Enter, t, o))
    }

    async unblockMember(e) {
      if (this.parent.data._serviceConnectionStatus.val() === "disconnected") throw new m.ActionCallError("Can not perform this action (unblockMember) while module is not connected with WebSocket.");
      if (this.parent.state.moduleStatus === "idle" || this.parent.state.moduleStatus === "loading") throw new m.ActionCallError("Can not perform this action (unblockMember) because you did not join any room.");
      if (this.parent.userModule.data.clientId.val() === e) throw new m.ActionCallError("Can not perform this action (unblockMember) on yourself.");
      const t = this.parent.state.restrictions?.find(o => o.userId === e && o.roomId === this.parent.state.room?.id && o.kind === D.Enter);
      if (!t) throw new m.ActionCallError("Can not perform this action (unblockMember) on member which is not blocked.");
      await f.firstValueFrom(this.parent.roomRestrictionsService.removeRestriction$(t.id))
    }

    async _reconnect() {
      if (this.parent.data._serviceConnectionStatus.val() === "disconnected") throw new m.ActionCallError("Can not perform this action (reconnectWithRoom) while module is not connected with WebSocket.");
      if (!this.parent.state.room) throw new m.ActionCallError("Can not reconnect with room, because you did not joined any room before.");
      g.runInAction(() => this.parent.state.moduleStatus = "reloading"), await this._sendJoinPacketIfNeed(this.parent.state.room.id, !1);
      const e = await f.firstValueFrom(this.parent.roomService.context$({id: this.parent.state.room.id}));
      g.runInAction(() => this.parent.state.latestRoomContextResponse = e), this._setRoomModuleToReady(e)
    }

    async _sendJoinPacketIfNeed(e, t) {
      if (this.parent.data._serviceConnectionStatus.val() === "disconnected") throw new m.ActionCallError("Can not perform this action (_sendJoinPacketIfNeed) while module is not connected with WebSocket.");
      const o = this.parent.webSocketModule.data._subjects.val().filter(i => i.includes("room/")).find(i => i.includes(e));
      (t || !o) && await this.parent.webSocketRoomBridge.actions._sendEnterRoomPacket({id: e, override: t})
    }

    async _leaveRoomIfNeed(e) {
      if (this.parent.data._serviceConnectionStatus.val() === "disconnected") throw new m.ActionCallError("Can not perform this action (_leaveRoomIfNeed) while module is not connected with WebSocket.");
      this.parent.state.room && this.parent.state.room.id !== e && await this.leaveRoom()
    }
  }

  class Di extends m.ModuleData {
    constructor(e) {
      super(e), this.chatId = new m.Getter(() => this.parent.state.roomChatId), this.roomId = new m.Getter(() => this.parent.state.room?.id), this.status = new m.Getter(() => this.parent.state.moduleStatus), this.members = new m.Getter(() => this.parent.state.members || []), this.membersAmount = new m.Getter(() => this.parent.state.members?.length || 0), this.membersIds = new m.Getter(() => this.parent.state.members?.map(t => t.userId) || [], g.comparer.shallow), this.blockedMembersIds = new m.Getter(() => this.parent.state.restrictions?.filter(t => t.kind === D.Enter).map(t => t.userId) || [], g.comparer.shallow), this.capacity = new m.Getter(() => this.parent.state.room?.capacity), this.isRoomSyncing = new m.Getter(() => {
        const t = this._roomSyncStatuses.valProxy();
        return t?.room === "loading" || t?.members === "loading"
      }), this._latestRoomContextResponse = new m.Getter(() => this.parent.state.latestRoomContextResponse), this._roomSyncStatuses = new m.Getter(() => this.parent.state.syncStatuses), this._serviceConnectionStatus = new m.Getter(() => this.parent.state.serviceConnectionStatus)
    }
  }

  class Li extends m.ModuleEvents {
    constructor(e) {
      super(e), this._onBufferedEnterRoomPacket$$ = new f.Subject, this._onBufferedLeaveRoomPacket$$ = new f.Subject, this._onBufferedUpdateRoomPacket$$ = new f.Subject, this._onBufferedKickMemberPacket$$ = new f.Subject, this._onBufferedUpdateMemberPacket$$ = new f.Subject, this._onBufferedCreateRestrictionPacket$$ = new f.Subject, this._onBufferedDeleteRestrictionPacket$$ = new f.Subject, this._isRoomJoined$ = m.Getter.asObservable(!0, this.parent.data.status).pipe(f.map(t => t === "ready" || t === "reloading"), f.distinctUntilChanged()), this.onCustomRoomPacket = m.asListenerCreator(this.parent.webSocketRoomBridge.events._onInvokeRoomActionPacket$.pipe(f.map(t => ({
        userId: t.userId,
        name: t.name,
        data: t.data
      })))), this.onUserEntered = m.asListenerCreator(this._onBufferedEnterRoomPacket$$.asObservable()), this.onUserLeft = m.asListenerCreator(this._onBufferedLeaveRoomPacket$$.asObservable()), this.onUserKicked = m.asListenerCreator(this._onBufferedKickMemberPacket$$.asObservable().pipe(f.map(t => ({
        userId: t.userId,
        roomId: t.roomId,
        reason: t.reason
      }))))
    }
  }

  function Hi(c) {
    return c.webSocketModule.data.status.onAutoChange(t => {
      t !== "connected" ? c.state.serviceConnectionStatus !== "disconnected" && g.runInAction(() => c.state.serviceConnectionStatus = "disconnected") : c.state.serviceConnectionStatus !== "connected" && (g.runInAction(() => c.state.serviceConnectionStatus = "connected"), c.state.room?.id && c.actions._reconnect())
    })
  }

  function C(c) {
    return c ? c.moduleStatus === "ready" || c.moduleStatus === "reloading" : !1
  }

  function Oi(c) {
    const e = c.events._onBufferedEnterRoomPacket$$.pipe(f.tap(r => {
      const s = c.state;
      !C(s) || s.members.find(h => h.id === r.member.id) || g.runInAction(() => s.members.push(r.member))
    })), t = c.events._onBufferedLeaveRoomPacket$$.pipe(f.tap(r => {
      const s = c.state;
      if (!C(s)) return;
      const p = s.members.findIndex(h => h.id === r.member.id);
      p < 0 || g.runInAction(() => {
        s.members.splice(p, 1)
      })
    })), o = c.events._onBufferedUpdateRoomPacket$$.pipe(f.tap(r => {
      const s = r.timeframe.complete / BigInt(1e6), p = r.metadata, h = r.capacity;
      if (!p && !h) return;
      const k = c.state;
      C(k) && g.runInAction(() => {
        h && (k.room.capacity = h.value), p && (k.room.metadata = p.value), k.room.updateTime = s
      })
    })), i = c.events._onBufferedKickMemberPacket$$.pipe(f.tap(r => {
      const s = c.state;
      if (!C(s)) return;
      if (c.userModule.data.clientId.val() === r.userId) {
        c.actions._setRoomModuleToIdle();
        return
      }
      const p = s.members.findIndex(h => h.userId === r.userId);
      p < 0 || g.runInAction(() => {
        s.members.splice(p, 1)
      })
    })), n = c.events._onBufferedUpdateMemberPacket$$.pipe(f.tap(r => {
      const s = r.timeframe.complete / BigInt(1e6), p = r.metadata;
      if (!p) return;
      const h = c.state;
      if (!C(h)) return;
      const k = h.members.find(b => b.userId === r.userId);
      k && g.runInAction(() => {
        k.metadata = p.value, k.updateTime = s
      })
    })), d = c.events._onBufferedCreateRestrictionPacket$$.pipe(f.tap(r => {
      const s = c.state;
      C(s) && g.runInAction(() => s.restrictions.push(r.restriction))
    })), l = c.events._onBufferedDeleteRestrictionPacket$$.pipe(f.tap(r => {
      const s = c.state;
      if (!C(s)) return;
      const p = s.restrictions.findIndex(h => h.id === r.id);
      p < 0 || g.runInAction(() => s.restrictions.splice(p, 1))
    }));
    return f.merge(e, t, o, i, n, d, l).subscribe()
  }

  function Ei(c) {
    const e = f.merge(c.webSocketRoomBridge.events._onEnterRoomPacket$.pipe(f.map(h => ({
      ...h,
      type: "EnterRoomPacket"
    }))), c.webSocketRoomBridge.events._onLeaveRoomPacket$.pipe(f.map(h => ({
      ...h,
      type: "LeaveRoomPacket"
    }))), c.webSocketRoomBridge.events._onUpdateMemberPacket$.pipe(f.map(h => ({
      ...h,
      type: "UpdateMemberPacket"
    }))), c.webSocketRoomBridge.events._onKickMemberPacket$.pipe(f.map(h => ({...h, type: "KickMemberPacket"})))), t = () => f.filter(h => {
      const k = c.state.membersTimeframe.commence;
      return h.timeframe.complete > k
    }), o = () => f.map(h => {
      const k = c.state.membersTimeframe.commence, b = c.state.membersTimeframe.complete, S = h.timeframe.commence,
        me = h.timeframe.complete, ye = S <= b && k <= me;
      return {...h, timeConflicted: ye}
    });

    function i() {
      return function (h) {
        return h.pipe(f.mergeMap(k => {
          if (!k.timeConflicted) return f.of(k);
          switch (k.type) {
            case"UpdateMemberPacket":
              return f.of(k).pipe(f.mergeMap(() => d()), f.mergeMap(() => f.EMPTY));
            default:
              return f.of(k)
          }
        }))
      }
    }

    const n = new f.Subject, d = () => {
        const h = c.state.syncStatuses;
        if (h.members === "loading") return n.next(), f.EMPTY;
        const k = c.state.room?.id;
        return k ? (g.runInAction(() => h.members = "loading"), f.combineLatest([n, m.Getter.asObservable(!0, c.data._serviceConnectionStatus)]).pipe(f.map(b => b[1]), f.switchMap(b => b === "connected" ? c.roomMemberService.selectRoomMembersByRoomId$(k) : f.EMPTY), f.tap({
          next: b => g.runInAction(() => c.state.members = b),
          complete: () => g.runInAction(() => h.members = "idle")
        }))) : (g.runInAction(() => h.members = "idle"), f.EMPTY)
      }, l = m.Getter.asObservable(!0, c.data.status).pipe(f.filter(h => h === "ready")),
      r = m.Getter.asObservable(!0, c.data.status).pipe(f.filter(h => h !== "ready")),
      s = f.merge(e.pipe(f.switchMap(h => c.data.status.val() === "ready" ? f.of(h).pipe(t(), o(), i()) : f.EMPTY)), e.pipe(f.bufferToggle(r, () => l), f.switchMap(h => f.from(h).pipe(t(), o(), i())), f.tap({
        next: h => {
          console.log(`%c Packet from buffer (user: ${c.userModule.data.clientNickname.val()})`, "background: black; color: orange; padding: 2px"), console.log(h)
        }
      }))).pipe(f.tap({
        next: h => {
          switch (h.type) {
            case"EnterRoomPacket": {
              c.events._onBufferedEnterRoomPacket$$.next(h);
              break
            }
            case"LeaveRoomPacket": {
              c.events._onBufferedLeaveRoomPacket$$.next(h);
              break
            }
            case"UpdateMemberPacket": {
              c.events._onBufferedUpdateMemberPacket$$.next(h);
              break
            }
            case"KickMemberPacket": {
              c.events._onBufferedKickMemberPacket$$.next(h);
              break
            }
          }
        }
      })).subscribe();
    return () => {
      s.unsubscribe()
    }
  }

  class qi extends m.Service {
    constructor(e) {
      super("https://room." + e.userModule.data._host.val(), Wn, e.userModule.data._token)
    }

    selectRoomMembersByIds$(e) {
      const t = {query: {order: x.Unknown, limit: BigInt(50), offset: BigInt(0), condition: {ids: e, roomIds: [], statuses: []}}};
      return this.sendRequest(this.service.select, t).pipe(f.map(o => o.members))
    }

    selectRoomMembersByRoomId$(e) {
      const t = {query: {order: x.Unknown, limit: BigInt(50), offset: BigInt(0), condition: {ids: [], roomIds: [e], statuses: []}}};
      return this.sendRequest(this.service.select, t).pipe(f.map(o => o.members))
    }

    kickMember$(e, t, o = "") {
      const i = {userId: t, roomId: e, reason: o};
      return this.sendRequest(this.service.kick, i)
    }
  }

  function ji(c) {
    const e = f.merge(c.webSocketRoomBridge.events._onCreateRestrictionPacket$.pipe(f.map(s => ({
        ...s,
        type: "CreateRestrictionPacket"
      }))), c.webSocketRoomBridge.events._onDeleteRestrictionPacket$.pipe(f.map(s => ({...s, type: "DeleteRestrictionPacket"})))),
      t = () => f.filter(s => {
        const p = c.state.restrictionsTimeframe.commence;
        return s.timeframe.complete > p
      }), o = () => f.map(s => {
        const p = c.state.restrictionsTimeframe.commence, h = c.state.restrictionsTimeframe.complete, k = s.timeframe.commence,
          b = s.timeframe.complete, S = k <= h && p <= b;
        return {...s, timeConflicted: S}
      });

    function i() {
      return function (s) {
        return s.pipe(f.mergeMap(p => f.of(p)))
      }
    }

    const n = m.Getter.asObservable(!0, c.data.status).pipe(f.filter(s => s === "ready")),
      d = m.Getter.asObservable(!0, c.data.status).pipe(f.filter(s => s !== "ready")),
      l = f.merge(e.pipe(f.switchMap(s => c.data.status.val() === "ready" ? f.of(s).pipe(t(), o(), i()) : f.EMPTY)), e.pipe(f.bufferToggle(d, () => n), f.switchMap(s => f.from(s).pipe(t(), o(), i())), f.tap({
        next: s => {
          console.log(`%c Packet from buffer (user: ${c.userModule.data.clientNickname.val()})`, "background: black; color: orange; padding: 2px"), console.log(s)
        }
      }))).pipe(f.tap({
        next: s => {
          switch (s.type) {
            case"CreateRestrictionPacket": {
              c.events._onBufferedCreateRestrictionPacket$$.next(s);
              break
            }
            case"DeleteRestrictionPacket": {
              c.events._onBufferedDeleteRestrictionPacket$$.next(s);
              break
            }
          }
        }
      })).subscribe();
    return () => {
      l.unsubscribe()
    }
  }

  function Ai(c) {
    const e = f.merge(c.webSocketRoomBridge.events._onUpdateRoomPacket$.pipe(f.map(h => ({...h, type: "UpdateRoomPacket"})))),
      t = () => f.filter(h => {
        const k = c.state.roomTimeframe.commence;
        return h.timeframe.complete > k
      }), o = () => f.map(h => {
        const k = c.state.roomTimeframe.commence, b = c.state.roomTimeframe.complete, S = h.timeframe.commence, me = h.timeframe.complete,
          ye = S <= b && k <= me;
        return {...h, timeConflicted: ye}
      });

    function i() {
      return function (h) {
        return h.pipe(f.mergeMap(k => {
          if (!k.timeConflicted) return f.of(k);
          switch (k.type) {
            case"UpdateRoomPacket":
              return f.of(k).pipe(f.mergeMap(() => d()), f.mergeMap(() => f.EMPTY));
            default:
              return f.of(k)
          }
        }))
      }
    }

    const n = new f.Subject, d = () => {
        const h = c.state.syncStatuses;
        if (h.room === "loading") return n.next(), f.EMPTY;
        const k = c.state.room?.id;
        return k ? (g.runInAction(() => h.room = "loading"), f.combineLatest([n, m.Getter.asObservable(!0, c.data._serviceConnectionStatus)]).pipe(f.map(b => b[1]), f.switchMap(b => b === "connected" ? c.roomService.selectRoomsById$([k]).pipe(f.map(S => S[0])) : f.EMPTY), f.tap({
          next: b => g.runInAction(() => c.state.room = b),
          complete: () => g.runInAction(() => h.room = "idle")
        }))) : (g.runInAction(() => h.room = "idle"), f.EMPTY)
      }, l = m.Getter.asObservable(!0, c.data.status).pipe(f.filter(h => h === "ready")),
      r = m.Getter.asObservable(!0, c.data.status).pipe(f.filter(h => h !== "ready")),
      s = f.merge(e.pipe(f.switchMap(h => c.data.status.val() === "ready" ? f.of(h).pipe(t(), o(), i()) : f.EMPTY)), e.pipe(f.bufferToggle(r, () => l), f.switchMap(h => f.from(h).pipe(t(), o(), i())), f.tap({
        next: h => {
          console.log(`%c Packet from buffer (user: ${c.userModule.data.clientNickname.val()})`, "background: black; color: orange; padding: 2px"), console.log(h)
        }
      }))).pipe(f.tap({
        next: h => {
          switch (h.type) {
            case"UpdateRoomPacket": {
              c.events._onBufferedUpdateRoomPacket$$.next(h);
              break
            }
          }
        }
      })).subscribe();
    return () => {
      s.unsubscribe()
    }
  }

  class Vi extends m.Service {
    constructor(e) {
      super("https://room." + e.userModule.data._host.val(), Kn, e.userModule.data._token)
    }

    createRestriction$(e, t, o, i, n = "") {
      const d = {userId: t, roomId: e, reason: n, kind: o, duration: i};
      return this.sendRequest(this.service.create, d)
    }

    removeRestriction$(e) {
      const t = {id: e};
      return this.sendRequest(this.service.delete, t)
    }
  }

  function zi(c) {
    return c.transport.events._onMessage(e => {
      switch (e.name) {
        case we.typeName: {
          const t = c.transport.actions._deserializeMessage(e, we);
          c.events._onEnterRoomPacket$$.next(t);
          break
        }
        case Te.typeName: {
          const t = c.transport.actions._deserializeMessage(e, Te);
          c.events._onLeaveRoomPacket$$.next(t);
          break
        }
        case Re.typeName: {
          const t = c.transport.actions._deserializeMessage(e, Re);
          c.events._onUpdateRoomPacket$$.next(t);
          break
        }
        case be.typeName: {
          const t = c.transport.actions._deserializeMessage(e, be);
          c.events._onCreateRoomPacket$$.next(t);
          break
        }
        case $e.typeName: {
          const t = c.transport.actions._deserializeMessage(e, $e);
          c.events._onDeleteRoomPacket$$.next(t);
          break
        }
        case ve.typeName: {
          const t = c.transport.actions._deserializeMessage(e, ve);
          c.events._onInvokeRoomActionPacket$$.next(t);
          break
        }
        case Ue.typeName: {
          const t = c.transport.actions._deserializeMessage(e, Ue);
          c.events._onCreateMemberPacket$$.next(t);
          break
        }
        case Be.typeName: {
          const t = c.transport.actions._deserializeMessage(e, Be);
          c.events._onDeleteMemberPacket$$.next(t);
          break
        }
        case We.typeName: {
          const t = c.transport.actions._deserializeMessage(e, We);
          c.events._onUpdateMemberPacket$$.next(t);
          break
        }
        case Ne.typeName: {
          const t = c.transport.actions._deserializeMessage(e, Ne);
          c.events._onKickMemberPacket$$.next(t);
          break
        }
        case Pe.typeName: {
          const t = c.transport.actions._deserializeMessage(e, Pe);
          c.events._onCreateRestrictionPacket$$.next(t);
          break
        }
        case Fe.typeName: {
          const t = c.transport.actions._deserializeMessage(e, Fe);
          c.events._onDeleteRestrictionPacket$$.next(t);
          break
        }
      }
    })
  }

  class xi extends m.Bridge {
    constructor(e) {
      super({
        name: "WebSocketRoomBridge", transport: e,
        events: Qi, actions: Gi
      }), this.unlisteners.set("messagesHandlers", zi(this))
    }
  }

  class Qi extends m.BridgeEvents {
    constructor(e) {
      super(e), this._onEnterRoomPacket$$ = new f.Subject, this._onLeaveRoomPacket$$ = new f.Subject, this._onUpdateRoomPacket$$ = new f.Subject, this._onInvokeRoomActionPacket$$ = new f.Subject, this._onUpdateMemberPacket$$ = new f.Subject, this._onKickMemberPacket$$ = new f.Subject, this._onCreateRestrictionPacket$$ = new f.Subject, this._onDeleteRestrictionPacket$$ = new f.Subject, this._onCreateRoomPacket$$ = new f.Subject, this._onDeleteRoomPacket$$ = new f.Subject, this._onCreateMemberPacket$$ = new f.Subject, this._onDeleteMemberPacket$$ = new f.Subject, this._onEnterRoomPacket$ = this._onEnterRoomPacket$$.asObservable(), this._onLeaveRoomPacket$ = this._onLeaveRoomPacket$$.asObservable(), this._onUpdateRoomPacket$ = this._onUpdateRoomPacket$$.asObservable(), this._onInvokeRoomActionPacket$ = this._onInvokeRoomActionPacket$$.asObservable(), this._onUpdateMemberPacket$ = this._onUpdateMemberPacket$$.asObservable(), this._onKickMemberPacket$ = this._onKickMemberPacket$$.asObservable(), this._onCreateRestrictionPacket$ = this._onCreateRestrictionPacket$$.asObservable(), this._onDeleteRestrictionPacket$ = this._onDeleteRestrictionPacket$$.asObservable()
    }
  }

  class Gi extends m.BridgeActions {
    constructor(e) {
      super(e)
    }

    async _sendInvokeRoomActionPacket(e) {
      const t = on.create();
      return t.data = e.data, t.name = e.name, this.parent.transport.actions._sendPacket(t)
    }

    async _sendEnterRoomPacket(e) {
      const t = Zt.create();
      return t.id = e.id, t.override = e.override, this.parent.transport.actions._sendPacket(t)
    }

    async _sendLeaveRoomPacket(e) {
      const t = tn.create();
      return t.id = e, this.parent.transport.actions._sendPacket(t)
    }
  }

  function Ki(c) {
    return new xi(c)
  }

  const Yi = {
    serviceConnectionStatus: "disconnected",
    moduleStatus: "idle",
    syncStatuses: {room: "idle", members: "idle", restrictions: "idle"}
  };

  class Ji extends m.Module {
    constructor(e) {
      super({
        beforeSuper: t => {
          t.userModule = e.userModule, t.webSocketModule = e.webSocketModule, t.webSocketRoomBridge = Ki(e.webSocketModule)
        }, name: "Room", initialState: Yi, config: void 0, data: Di, events: Li, actions: Si, statePriority: {}
      }), this.args = e, window.zdkLatestModules ? window.zdkLatestModules[this.name] = this : window.zdkLatestModules = {[this.name]: this}, this.roomService = new Ci(this), this.roomMemberService = new qi(this), this.roomRestrictionsService = new Vi(this), this.unlisteners.set("handleQueuedPackets", Oi(this)), this.unlisteners.set("membersSyncQueue", Ei(this)), this.unlisteners.set("restrictionsSyncQueue", ji(this)), this.unlisteners.set("roomSyncQueue", Ai(this)), this.unlisteners.set("initRoomReconnection", Hi(this))
    }
  }

  function Xi(c) {
    return new Ji(c)
  }

  return $.RoomConnections_Entities = lt, $.RoomConnections_Enums = nt, $.RoomConnections_Packets = ii, $.RoomConnections_Procedures = di, $.RoomConnections_Services = X, $.RoomConnections_ServicesClient = pi, $.RoomMembers_Entities = bt, $.RoomServer_Entities = Nt, $.RoomStreams_Entities = yt, $.RoomStreams_Enums = ct, $.RoomStreams_Packets = wi, $.RoomStreams_Procedures = _i, $.RoomStreams_Services = Z, $.RoomStreams_ServicesClient = Ii, $.createRoom = Xi, Object.defineProperty($, Symbol.toStringTag, {value: "Module"}), $
}({}, core, core.rxjs, core.protobuf_ts_runtime, chats, core.protobuf_ts_runtime_rpc, core.mobx);
