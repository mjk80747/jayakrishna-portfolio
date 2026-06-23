(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) r(i);
  new MutationObserver((i) => {
    for (const o of i)
      if (o.type === "childList")
        for (const s of o.addedNodes)
          s.tagName === "LINK" && s.rel === "modulepreload" && r(s);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(i) {
    const o = {};
    return (
      i.integrity && (o.integrity = i.integrity),
      i.referrerPolicy && (o.referrerPolicy = i.referrerPolicy),
      i.crossOrigin === "use-credentials"
        ? (o.credentials = "include")
        : i.crossOrigin === "anonymous"
          ? (o.credentials = "omit")
          : (o.credentials = "same-origin"),
      o
    );
  }
  function r(i) {
    if (i.ep) return;
    i.ep = !0;
    const o = n(i);
    fetch(i.href, o);
  }
})();
function Cm(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Td = { exports: {} },
  Eo = {},
  bd = { exports: {} },
  _ = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ni = Symbol.for("react.element"),
  Pm = Symbol.for("react.portal"),
  Nm = Symbol.for("react.fragment"),
  Tm = Symbol.for("react.strict_mode"),
  bm = Symbol.for("react.profiler"),
  Em = Symbol.for("react.provider"),
  Mm = Symbol.for("react.context"),
  Vm = Symbol.for("react.forward_ref"),
  Lm = Symbol.for("react.suspense"),
  Rm = Symbol.for("react.memo"),
  Am = Symbol.for("react.lazy"),
  du = Symbol.iterator;
function Dm(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (du && e[du]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Ed = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Md = Object.assign,
  Vd = {};
function nr(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = Vd),
    (this.updater = n || Ed));
}
nr.prototype.isReactComponent = {};
nr.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
nr.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Ld() {}
Ld.prototype = nr.prototype;
function Ka(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = Vd),
    (this.updater = n || Ed));
}
var Ga = (Ka.prototype = new Ld());
Ga.constructor = Ka;
Md(Ga, nr.prototype);
Ga.isPureReactComponent = !0;
var fu = Array.isArray,
  Rd = Object.prototype.hasOwnProperty,
  Qa = { current: null },
  Ad = { key: !0, ref: !0, __self: !0, __source: !0 };
function Dd(e, t, n) {
  var r,
    i = {},
    o = null,
    s = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (s = t.ref),
    t.key !== void 0 && (o = "" + t.key),
    t))
      Rd.call(t, r) && !Ad.hasOwnProperty(r) && (i[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) i.children = n;
  else if (1 < a) {
    for (var l = Array(a), u = 0; u < a; u++) l[u] = arguments[u + 2];
    i.children = l;
  }
  if (e && e.defaultProps)
    for (r in ((a = e.defaultProps), a)) i[r] === void 0 && (i[r] = a[r]);
  return {
    $$typeof: ni,
    type: e,
    key: o,
    ref: s,
    props: i,
    _owner: Qa.current,
  };
}
function Im(e, t) {
  return {
    $$typeof: ni,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function Xa(e) {
  return typeof e == "object" && e !== null && e.$$typeof === ni;
}
function _m(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var hu = /\/+/g;
function es(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? _m("" + e.key)
    : t.toString(36);
}
function Ai(e, t, n, r, i) {
  var o = typeof e;
  (o === "undefined" || o === "boolean") && (e = null);
  var s = !1;
  if (e === null) s = !0;
  else
    switch (o) {
      case "string":
      case "number":
        s = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case ni:
          case Pm:
            s = !0;
        }
    }
  if (s)
    return (
      (s = e),
      (i = i(s)),
      (e = r === "" ? "." + es(s, 0) : r),
      fu(i)
        ? ((n = ""),
          e != null && (n = e.replace(hu, "$&/") + "/"),
          Ai(i, t, n, "", function (u) {
            return u;
          }))
        : i != null &&
          (Xa(i) &&
            (i = Im(
              i,
              n +
                (!i.key || (s && s.key === i.key)
                  ? ""
                  : ("" + i.key).replace(hu, "$&/") + "/") +
                e,
            )),
          t.push(i)),
      1
    );
  if (((s = 0), (r = r === "" ? "." : r + ":"), fu(e)))
    for (var a = 0; a < e.length; a++) {
      o = e[a];
      var l = r + es(o, a);
      s += Ai(o, t, n, l, i);
    }
  else if (((l = Dm(e)), typeof l == "function"))
    for (e = l.call(e), a = 0; !(o = e.next()).done; )
      ((o = o.value), (l = r + es(o, a++)), (s += Ai(o, t, n, l, i)));
  else if (o === "object")
    throw (
      (t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  return s;
}
function hi(e, t, n) {
  if (e == null) return e;
  var r = [],
    i = 0;
  return (
    Ai(e, r, "", "", function (o) {
      return t.call(n, o, i++);
    }),
    r
  );
}
function zm(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var Ce = { current: null },
  Di = { transition: null },
  Fm = {
    ReactCurrentDispatcher: Ce,
    ReactCurrentBatchConfig: Di,
    ReactCurrentOwner: Qa,
  };
function Id() {
  throw Error("act(...) is not supported in production builds of React.");
}
_.Children = {
  map: hi,
  forEach: function (e, t, n) {
    hi(
      e,
      function () {
        t.apply(this, arguments);
      },
      n,
    );
  },
  count: function (e) {
    var t = 0;
    return (
      hi(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      hi(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!Xa(e))
      throw Error(
        "React.Children.only expected to receive a single React element child.",
      );
    return e;
  },
};
_.Component = nr;
_.Fragment = Nm;
_.Profiler = bm;
_.PureComponent = Ka;
_.StrictMode = Tm;
_.Suspense = Lm;
_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Fm;
_.act = Id;
_.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        ".",
    );
  var r = Md({}, e.props),
    i = e.key,
    o = e.ref,
    s = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((o = t.ref), (s = Qa.current)),
      t.key !== void 0 && (i = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var a = e.type.defaultProps;
    for (l in t)
      Rd.call(t, l) &&
        !Ad.hasOwnProperty(l) &&
        (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l]);
  }
  var l = arguments.length - 2;
  if (l === 1) r.children = n;
  else if (1 < l) {
    a = Array(l);
    for (var u = 0; u < l; u++) a[u] = arguments[u + 2];
    r.children = a;
  }
  return { $$typeof: ni, type: e.type, key: i, ref: o, props: r, _owner: s };
};
_.createContext = function (e) {
  return (
    (e = {
      $$typeof: Mm,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: Em, _context: e }),
    (e.Consumer = e)
  );
};
_.createElement = Dd;
_.createFactory = function (e) {
  var t = Dd.bind(null, e);
  return ((t.type = e), t);
};
_.createRef = function () {
  return { current: null };
};
_.forwardRef = function (e) {
  return { $$typeof: Vm, render: e };
};
_.isValidElement = Xa;
_.lazy = function (e) {
  return { $$typeof: Am, _payload: { _status: -1, _result: e }, _init: zm };
};
_.memo = function (e, t) {
  return { $$typeof: Rm, type: e, compare: t === void 0 ? null : t };
};
_.startTransition = function (e) {
  var t = Di.transition;
  Di.transition = {};
  try {
    e();
  } finally {
    Di.transition = t;
  }
};
_.unstable_act = Id;
_.useCallback = function (e, t) {
  return Ce.current.useCallback(e, t);
};
_.useContext = function (e) {
  return Ce.current.useContext(e);
};
_.useDebugValue = function () {};
_.useDeferredValue = function (e) {
  return Ce.current.useDeferredValue(e);
};
_.useEffect = function (e, t) {
  return Ce.current.useEffect(e, t);
};
_.useId = function () {
  return Ce.current.useId();
};
_.useImperativeHandle = function (e, t, n) {
  return Ce.current.useImperativeHandle(e, t, n);
};
_.useInsertionEffect = function (e, t) {
  return Ce.current.useInsertionEffect(e, t);
};
_.useLayoutEffect = function (e, t) {
  return Ce.current.useLayoutEffect(e, t);
};
_.useMemo = function (e, t) {
  return Ce.current.useMemo(e, t);
};
_.useReducer = function (e, t, n) {
  return Ce.current.useReducer(e, t, n);
};
_.useRef = function (e) {
  return Ce.current.useRef(e);
};
_.useState = function (e) {
  return Ce.current.useState(e);
};
_.useSyncExternalStore = function (e, t, n) {
  return Ce.current.useSyncExternalStore(e, t, n);
};
_.useTransition = function () {
  return Ce.current.useTransition();
};
_.version = "18.3.1";
bd.exports = _;
var S = bd.exports;
const _d = Cm(S);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Om = S,
  Bm = Symbol.for("react.element"),
  Hm = Symbol.for("react.fragment"),
  Um = Object.prototype.hasOwnProperty,
  $m = Om.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  Wm = { key: !0, ref: !0, __self: !0, __source: !0 };
function zd(e, t, n) {
  var r,
    i = {},
    o = null,
    s = null;
  (n !== void 0 && (o = "" + n),
    t.key !== void 0 && (o = "" + t.key),
    t.ref !== void 0 && (s = t.ref));
  for (r in t) Um.call(t, r) && !Wm.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) i[r] === void 0 && (i[r] = t[r]);
  return {
    $$typeof: Bm,
    type: e,
    key: o,
    ref: s,
    props: i,
    _owner: $m.current,
  };
}
Eo.Fragment = Hm;
Eo.jsx = zd;
Eo.jsxs = zd;
Td.exports = Eo;
var c = Td.exports,
  Fd = { exports: {} },
  ze = {},
  Od = { exports: {} },
  Bd = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(E, A) {
    var I = E.length;
    E.push(A);
    e: for (; 0 < I; ) {
      var D = (I - 1) >>> 1,
        W = E[D];
      if (0 < i(W, A)) ((E[D] = A), (E[I] = W), (I = D));
      else break e;
    }
  }
  function n(E) {
    return E.length === 0 ? null : E[0];
  }
  function r(E) {
    if (E.length === 0) return null;
    var A = E[0],
      I = E.pop();
    if (I !== A) {
      E[0] = I;
      e: for (var D = 0, W = E.length, Zt = W >>> 1; D < Zt; ) {
        var nt = 2 * (D + 1) - 1,
          jn = E[nt],
          Le = nt + 1,
          qt = E[Le];
        if (0 > i(jn, I))
          Le < W && 0 > i(qt, jn)
            ? ((E[D] = qt), (E[Le] = I), (D = Le))
            : ((E[D] = jn), (E[nt] = I), (D = nt));
        else if (Le < W && 0 > i(qt, I)) ((E[D] = qt), (E[Le] = I), (D = Le));
        else break e;
      }
    }
    return A;
  }
  function i(E, A) {
    var I = E.sortIndex - A.sortIndex;
    return I !== 0 ? I : E.id - A.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function () {
      return o.now();
    };
  } else {
    var s = Date,
      a = s.now();
    e.unstable_now = function () {
      return s.now() - a;
    };
  }
  var l = [],
    u = [],
    d = 1,
    f = null,
    h = 3,
    y = !1,
    x = !1,
    v = !1,
    C = typeof setTimeout == "function" ? setTimeout : null,
    g = typeof clearTimeout == "function" ? clearTimeout : null,
    p = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function m(E) {
    for (var A = n(u); A !== null; ) {
      if (A.callback === null) r(u);
      else if (A.startTime <= E)
        (r(u), (A.sortIndex = A.expirationTime), t(l, A));
      else break;
      A = n(u);
    }
  }
  function w(E) {
    if (((v = !1), m(E), !x))
      if (n(l) !== null) ((x = !0), q(j));
      else {
        var A = n(u);
        A !== null && Oe(w, A.startTime - E);
      }
  }
  function j(E, A) {
    ((x = !1), v && ((v = !1), g(N), (N = -1)), (y = !0));
    var I = h;
    try {
      for (
        m(A), f = n(l);
        f !== null && (!(f.expirationTime > A) || (E && !oe()));
      ) {
        var D = f.callback;
        if (typeof D == "function") {
          ((f.callback = null), (h = f.priorityLevel));
          var W = D(f.expirationTime <= A);
          ((A = e.unstable_now()),
            typeof W == "function" ? (f.callback = W) : f === n(l) && r(l),
            m(A));
        } else r(l);
        f = n(l);
      }
      if (f !== null) var Zt = !0;
      else {
        var nt = n(u);
        (nt !== null && Oe(w, nt.startTime - A), (Zt = !1));
      }
      return Zt;
    } finally {
      ((f = null), (h = I), (y = !1));
    }
  }
  var T = !1,
    b = null,
    N = -1,
    V = 5,
    R = -1;
  function oe() {
    return !(e.unstable_now() - R < V);
  }
  function ue() {
    if (b !== null) {
      var E = e.unstable_now();
      R = E;
      var A = !0;
      try {
        A = b(!0, E);
      } finally {
        A ? we() : ((T = !1), (b = null));
      }
    } else T = !1;
  }
  var we;
  if (typeof p == "function")
    we = function () {
      p(ue);
    };
  else if (typeof MessageChannel < "u") {
    var se = new MessageChannel(),
      Ct = se.port2;
    ((se.port1.onmessage = ue),
      (we = function () {
        Ct.postMessage(null);
      }));
  } else
    we = function () {
      C(ue, 0);
    };
  function q(E) {
    ((b = E), T || ((T = !0), we()));
  }
  function Oe(E, A) {
    N = C(function () {
      E(e.unstable_now());
    }, A);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (E) {
      E.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      x || y || ((x = !0), q(j));
    }),
    (e.unstable_forceFrameRate = function (E) {
      0 > E || 125 < E
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (V = 0 < E ? Math.floor(1e3 / E) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return h;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(l);
    }),
    (e.unstable_next = function (E) {
      switch (h) {
        case 1:
        case 2:
        case 3:
          var A = 3;
          break;
        default:
          A = h;
      }
      var I = h;
      h = A;
      try {
        return E();
      } finally {
        h = I;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (E, A) {
      switch (E) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          E = 3;
      }
      var I = h;
      h = E;
      try {
        return A();
      } finally {
        h = I;
      }
    }),
    (e.unstable_scheduleCallback = function (E, A, I) {
      var D = e.unstable_now();
      switch (
        (typeof I == "object" && I !== null
          ? ((I = I.delay), (I = typeof I == "number" && 0 < I ? D + I : D))
          : (I = D),
        E)
      ) {
        case 1:
          var W = -1;
          break;
        case 2:
          W = 250;
          break;
        case 5:
          W = 1073741823;
          break;
        case 4:
          W = 1e4;
          break;
        default:
          W = 5e3;
      }
      return (
        (W = I + W),
        (E = {
          id: d++,
          callback: A,
          priorityLevel: E,
          startTime: I,
          expirationTime: W,
          sortIndex: -1,
        }),
        I > D
          ? ((E.sortIndex = I),
            t(u, E),
            n(l) === null &&
              E === n(u) &&
              (v ? (g(N), (N = -1)) : (v = !0), Oe(w, I - D)))
          : ((E.sortIndex = W), t(l, E), x || y || ((x = !0), q(j))),
        E
      );
    }),
    (e.unstable_shouldYield = oe),
    (e.unstable_wrapCallback = function (E) {
      var A = h;
      return function () {
        var I = h;
        h = A;
        try {
          return E.apply(this, arguments);
        } finally {
          h = I;
        }
      };
    }));
})(Bd);
Od.exports = Bd;
var Km = Od.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Gm = S,
  Ie = Km;
function P(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Hd = new Set(),
  Rr = {};
function xn(e, t) {
  (Gn(e, t), Gn(e + "Capture", t));
}
function Gn(e, t) {
  for (Rr[e] = t, e = 0; e < t.length; e++) Hd.add(t[e]);
}
var gt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  Fs = Object.prototype.hasOwnProperty,
  Qm =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  pu = {},
  mu = {};
function Xm(e) {
  return Fs.call(mu, e)
    ? !0
    : Fs.call(pu, e)
      ? !1
      : Qm.test(e)
        ? (mu[e] = !0)
        : ((pu[e] = !0), !1);
}
function Ym(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Zm(e, t, n, r) {
  if (t === null || typeof t > "u" || Ym(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function Pe(e, t, n, r, i, o, s) {
  ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = i),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = o),
    (this.removeEmptyString = s));
}
var pe = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    pe[e] = new Pe(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  pe[t] = new Pe(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  pe[e] = new Pe(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  pe[e] = new Pe(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    pe[e] = new Pe(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  pe[e] = new Pe(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  pe[e] = new Pe(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  pe[e] = new Pe(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  pe[e] = new Pe(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Ya = /[\-:]([a-z])/g;
function Za(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Ya, Za);
    pe[t] = new Pe(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Ya, Za);
    pe[t] = new Pe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Ya, Za);
  pe[t] = new Pe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  pe[e] = new Pe(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
pe.xlinkHref = new Pe(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1,
);
["src", "href", "action", "formAction"].forEach(function (e) {
  pe[e] = new Pe(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function qa(e, t, n, r) {
  var i = pe.hasOwnProperty(t) ? pe[t] : null;
  (i !== null
    ? i.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (Zm(t, n, i, r) && (n = null),
    r || i === null
      ? Xm(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : i.mustUseProperty
        ? (e[i.propertyName] = n === null ? (i.type === 3 ? !1 : "") : n)
        : ((t = i.attributeName),
          (r = i.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((i = i.type),
              (n = i === 3 || (i === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var jt = Gm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  pi = Symbol.for("react.element"),
  Pn = Symbol.for("react.portal"),
  Nn = Symbol.for("react.fragment"),
  Ja = Symbol.for("react.strict_mode"),
  Os = Symbol.for("react.profiler"),
  Ud = Symbol.for("react.provider"),
  $d = Symbol.for("react.context"),
  el = Symbol.for("react.forward_ref"),
  Bs = Symbol.for("react.suspense"),
  Hs = Symbol.for("react.suspense_list"),
  tl = Symbol.for("react.memo"),
  Tt = Symbol.for("react.lazy"),
  Wd = Symbol.for("react.offscreen"),
  yu = Symbol.iterator;
function or(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (yu && e[yu]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Y = Object.assign,
  ts;
function mr(e) {
  if (ts === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      ts = (t && t[1]) || "";
    }
  return (
    `
` +
    ts +
    e
  );
}
var ns = !1;
function rs(e, t) {
  if (!e || ns) return "";
  ns = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (u) {
          var r = u;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (u) {
          r = u;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (
        var i = u.stack.split(`
`),
          o = r.stack.split(`
`),
          s = i.length - 1,
          a = o.length - 1;
        1 <= s && 0 <= a && i[s] !== o[a];
      )
        a--;
      for (; 1 <= s && 0 <= a; s--, a--)
        if (i[s] !== o[a]) {
          if (s !== 1 || a !== 1)
            do
              if ((s--, a--, 0 > a || i[s] !== o[a])) {
                var l =
                  `
` + i[s].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    l.includes("<anonymous>") &&
                    (l = l.replace("<anonymous>", e.displayName)),
                  l
                );
              }
            while (1 <= s && 0 <= a);
          break;
        }
    }
  } finally {
    ((ns = !1), (Error.prepareStackTrace = n));
  }
  return (e = e ? e.displayName || e.name : "") ? mr(e) : "";
}
function qm(e) {
  switch (e.tag) {
    case 5:
      return mr(e.type);
    case 16:
      return mr("Lazy");
    case 13:
      return mr("Suspense");
    case 19:
      return mr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((e = rs(e.type, !1)), e);
    case 11:
      return ((e = rs(e.type.render, !1)), e);
    case 1:
      return ((e = rs(e.type, !0)), e);
    default:
      return "";
  }
}
function Us(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Nn:
      return "Fragment";
    case Pn:
      return "Portal";
    case Os:
      return "Profiler";
    case Ja:
      return "StrictMode";
    case Bs:
      return "Suspense";
    case Hs:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case $d:
        return (e.displayName || "Context") + ".Consumer";
      case Ud:
        return (e._context.displayName || "Context") + ".Provider";
      case el:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case tl:
        return (
          (t = e.displayName || null),
          t !== null ? t : Us(e.type) || "Memo"
        );
      case Tt:
        ((t = e._payload), (e = e._init));
        try {
          return Us(e(t));
        } catch {}
    }
  return null;
}
function Jm(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Us(t);
    case 8:
      return t === Ja ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Ut(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Kd(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function e0(e) {
  var t = Kd(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var i = n.get,
      o = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return i.call(this);
        },
        set: function (s) {
          ((r = "" + s), o.call(this, s));
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (s) {
          r = "" + s;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function mi(e) {
  e._valueTracker || (e._valueTracker = e0(e));
}
function Gd(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = Kd(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function Qi(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function $s(e, t) {
  var n = t.checked;
  return Y({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function gu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  ((n = Ut(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    }));
}
function Qd(e, t) {
  ((t = t.checked), t != null && qa(e, "checked", t, !1));
}
function Ws(e, t) {
  Qd(e, t);
  var n = Ut(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  (t.hasOwnProperty("value")
    ? Ks(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && Ks(e, t.type, Ut(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked));
}
function vu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    ((t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n));
}
function Ks(e, t, n) {
  (t !== "number" || Qi(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var yr = Array.isArray;
function Bn(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++)
      ((i = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== i && (e[n].selected = i),
        i && r && (e[n].defaultSelected = !0));
  } else {
    for (n = "" + Ut(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function Gs(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(P(91));
  return Y({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function xu(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(P(92));
      if (yr(n)) {
        if (1 < n.length) throw Error(P(93));
        n = n[0];
      }
      t = n;
    }
    (t == null && (t = ""), (n = t));
  }
  e._wrapperState = { initialValue: Ut(n) };
}
function Xd(e, t) {
  var n = Ut(t.value),
    r = Ut(t.defaultValue);
  (n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r));
}
function wu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Yd(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Qs(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? Yd(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
}
var yi,
  Zd = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, i) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, i);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        yi = yi || document.createElement("div"),
          yi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = yi.firstChild;
        e.firstChild;
      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function Ar(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var wr = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  t0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(wr).forEach(function (e) {
  t0.forEach(function (t) {
    ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (wr[t] = wr[e]));
  });
});
function qd(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (wr.hasOwnProperty(e) && wr[e])
      ? ("" + t).trim()
      : t + "px";
}
function Jd(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        i = qd(n, t[n], r);
      (n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : (e[n] = i));
    }
}
var n0 = Y(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  },
);
function Xs(e, t) {
  if (t) {
    if (n0[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(P(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(P(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(P(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(P(62));
  }
}
function Ys(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Zs = null;
function nl(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var qs = null,
  Hn = null,
  Un = null;
function ku(e) {
  if ((e = oi(e))) {
    if (typeof qs != "function") throw Error(P(280));
    var t = e.stateNode;
    t && ((t = Ao(t)), qs(e.stateNode, e.type, t));
  }
}
function ef(e) {
  Hn ? (Un ? Un.push(e) : (Un = [e])) : (Hn = e);
}
function tf() {
  if (Hn) {
    var e = Hn,
      t = Un;
    if (((Un = Hn = null), ku(e), t)) for (e = 0; e < t.length; e++) ku(t[e]);
  }
}
function nf(e, t) {
  return e(t);
}
function rf() {}
var is = !1;
function of(e, t, n) {
  if (is) return e(t, n);
  is = !0;
  try {
    return nf(e, t, n);
  } finally {
    ((is = !1), (Hn !== null || Un !== null) && (rf(), tf()));
  }
}
function Dr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Ao(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      ((r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(P(231, t, typeof n));
  return n;
}
var Js = !1;
if (gt)
  try {
    var sr = {};
    (Object.defineProperty(sr, "passive", {
      get: function () {
        Js = !0;
      },
    }),
      window.addEventListener("test", sr, sr),
      window.removeEventListener("test", sr, sr));
  } catch {
    Js = !1;
  }
function r0(e, t, n, r, i, o, s, a, l) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (d) {
    this.onError(d);
  }
}
var kr = !1,
  Xi = null,
  Yi = !1,
  ea = null,
  i0 = {
    onError: function (e) {
      ((kr = !0), (Xi = e));
    },
  };
function o0(e, t, n, r, i, o, s, a, l) {
  ((kr = !1), (Xi = null), r0.apply(i0, arguments));
}
function s0(e, t, n, r, i, o, s, a, l) {
  if ((o0.apply(this, arguments), kr)) {
    if (kr) {
      var u = Xi;
      ((kr = !1), (Xi = null));
    } else throw Error(P(198));
    Yi || ((Yi = !0), (ea = u));
  }
}
function wn(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function sf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function Su(e) {
  if (wn(e) !== e) throw Error(P(188));
}
function a0(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = wn(e)), t === null)) throw Error(P(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var i = n.return;
    if (i === null) break;
    var o = i.alternate;
    if (o === null) {
      if (((r = i.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === o.child) {
      for (o = i.child; o; ) {
        if (o === n) return (Su(i), e);
        if (o === r) return (Su(i), t);
        o = o.sibling;
      }
      throw Error(P(188));
    }
    if (n.return !== r.return) ((n = i), (r = o));
    else {
      for (var s = !1, a = i.child; a; ) {
        if (a === n) {
          ((s = !0), (n = i), (r = o));
          break;
        }
        if (a === r) {
          ((s = !0), (r = i), (n = o));
          break;
        }
        a = a.sibling;
      }
      if (!s) {
        for (a = o.child; a; ) {
          if (a === n) {
            ((s = !0), (n = o), (r = i));
            break;
          }
          if (a === r) {
            ((s = !0), (r = o), (n = i));
            break;
          }
          a = a.sibling;
        }
        if (!s) throw Error(P(189));
      }
    }
    if (n.alternate !== r) throw Error(P(190));
  }
  if (n.tag !== 3) throw Error(P(188));
  return n.stateNode.current === n ? e : t;
}
function af(e) {
  return ((e = a0(e)), e !== null ? lf(e) : null);
}
function lf(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = lf(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var uf = Ie.unstable_scheduleCallback,
  ju = Ie.unstable_cancelCallback,
  l0 = Ie.unstable_shouldYield,
  u0 = Ie.unstable_requestPaint,
  J = Ie.unstable_now,
  c0 = Ie.unstable_getCurrentPriorityLevel,
  rl = Ie.unstable_ImmediatePriority,
  cf = Ie.unstable_UserBlockingPriority,
  Zi = Ie.unstable_NormalPriority,
  d0 = Ie.unstable_LowPriority,
  df = Ie.unstable_IdlePriority,
  Mo = null,
  st = null;
function f0(e) {
  if (st && typeof st.onCommitFiberRoot == "function")
    try {
      st.onCommitFiberRoot(Mo, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Je = Math.clz32 ? Math.clz32 : m0,
  h0 = Math.log,
  p0 = Math.LN2;
function m0(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((h0(e) / p0) | 0)) | 0);
}
var gi = 64,
  vi = 4194304;
function gr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function qi(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    i = e.suspendedLanes,
    o = e.pingedLanes,
    s = n & 268435455;
  if (s !== 0) {
    var a = s & ~i;
    a !== 0 ? (r = gr(a)) : ((o &= s), o !== 0 && (r = gr(o)));
  } else ((s = n & ~i), s !== 0 ? (r = gr(s)) : o !== 0 && (r = gr(o)));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & i) &&
    ((i = r & -r), (o = t & -t), i >= o || (i === 16 && (o & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      ((n = 31 - Je(t)), (i = 1 << n), (r |= e[n]), (t &= ~i));
  return r;
}
function y0(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function g0(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      i = e.expirationTimes,
      o = e.pendingLanes;
    0 < o;
  ) {
    var s = 31 - Je(o),
      a = 1 << s,
      l = i[s];
    (l === -1
      ? (!(a & n) || a & r) && (i[s] = y0(a, t))
      : l <= t && (e.expiredLanes |= a),
      (o &= ~a));
  }
}
function ta(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function ff() {
  var e = gi;
  return ((gi <<= 1), !(gi & 4194240) && (gi = 64), e);
}
function os(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function ri(e, t, n) {
  ((e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - Je(t)),
    (e[t] = n));
}
function v0(e, t) {
  var n = e.pendingLanes & ~t;
  ((e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements));
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - Je(n),
      o = 1 << i;
    ((t[i] = 0), (r[i] = -1), (e[i] = -1), (n &= ~o));
  }
}
function il(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - Je(n),
      i = 1 << r;
    ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
  }
}
var O = 0;
function hf(e) {
  return (
    (e &= -e),
    1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
  );
}
var pf,
  ol,
  mf,
  yf,
  gf,
  na = !1,
  xi = [],
  At = null,
  Dt = null,
  It = null,
  Ir = new Map(),
  _r = new Map(),
  Mt = [],
  x0 =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function Cu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      At = null;
      break;
    case "dragenter":
    case "dragleave":
      Dt = null;
      break;
    case "mouseover":
    case "mouseout":
      It = null;
      break;
    case "pointerover":
    case "pointerout":
      Ir.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      _r.delete(t.pointerId);
  }
}
function ar(e, t, n, r, i, o) {
  return e === null || e.nativeEvent !== o
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: o,
        targetContainers: [i],
      }),
      t !== null && ((t = oi(t)), t !== null && ol(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      i !== null && t.indexOf(i) === -1 && t.push(i),
      e);
}
function w0(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return ((At = ar(At, e, t, n, r, i)), !0);
    case "dragenter":
      return ((Dt = ar(Dt, e, t, n, r, i)), !0);
    case "mouseover":
      return ((It = ar(It, e, t, n, r, i)), !0);
    case "pointerover":
      var o = i.pointerId;
      return (Ir.set(o, ar(Ir.get(o) || null, e, t, n, r, i)), !0);
    case "gotpointercapture":
      return (
        (o = i.pointerId),
        _r.set(o, ar(_r.get(o) || null, e, t, n, r, i)),
        !0
      );
  }
  return !1;
}
function vf(e) {
  var t = an(e.target);
  if (t !== null) {
    var n = wn(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = sf(n)), t !== null)) {
          ((e.blockedOn = t),
            gf(e.priority, function () {
              mf(n);
            }));
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Ii(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = ra(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ((Zs = r), n.target.dispatchEvent(r), (Zs = null));
    } else return ((t = oi(n)), t !== null && ol(t), (e.blockedOn = n), !1);
    t.shift();
  }
  return !0;
}
function Pu(e, t, n) {
  Ii(e) && n.delete(t);
}
function k0() {
  ((na = !1),
    At !== null && Ii(At) && (At = null),
    Dt !== null && Ii(Dt) && (Dt = null),
    It !== null && Ii(It) && (It = null),
    Ir.forEach(Pu),
    _r.forEach(Pu));
}
function lr(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    na ||
      ((na = !0),
      Ie.unstable_scheduleCallback(Ie.unstable_NormalPriority, k0)));
}
function zr(e) {
  function t(i) {
    return lr(i, e);
  }
  if (0 < xi.length) {
    lr(xi[0], e);
    for (var n = 1; n < xi.length; n++) {
      var r = xi[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    At !== null && lr(At, e),
      Dt !== null && lr(Dt, e),
      It !== null && lr(It, e),
      Ir.forEach(t),
      _r.forEach(t),
      n = 0;
    n < Mt.length;
    n++
  )
    ((r = Mt[n]), r.blockedOn === e && (r.blockedOn = null));
  for (; 0 < Mt.length && ((n = Mt[0]), n.blockedOn === null); )
    (vf(n), n.blockedOn === null && Mt.shift());
}
var $n = jt.ReactCurrentBatchConfig,
  Ji = !0;
function S0(e, t, n, r) {
  var i = O,
    o = $n.transition;
  $n.transition = null;
  try {
    ((O = 1), sl(e, t, n, r));
  } finally {
    ((O = i), ($n.transition = o));
  }
}
function j0(e, t, n, r) {
  var i = O,
    o = $n.transition;
  $n.transition = null;
  try {
    ((O = 4), sl(e, t, n, r));
  } finally {
    ((O = i), ($n.transition = o));
  }
}
function sl(e, t, n, r) {
  if (Ji) {
    var i = ra(e, t, n, r);
    if (i === null) (ms(e, t, r, eo, n), Cu(e, r));
    else if (w0(i, e, t, n, r)) r.stopPropagation();
    else if ((Cu(e, r), t & 4 && -1 < x0.indexOf(e))) {
      for (; i !== null; ) {
        var o = oi(i);
        if (
          (o !== null && pf(o),
          (o = ra(e, t, n, r)),
          o === null && ms(e, t, r, eo, n),
          o === i)
        )
          break;
        i = o;
      }
      i !== null && r.stopPropagation();
    } else ms(e, t, r, null, n);
  }
}
var eo = null;
function ra(e, t, n, r) {
  if (((eo = null), (e = nl(r)), (e = an(e)), e !== null))
    if (((t = wn(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = sf(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return ((eo = e), null);
}
function xf(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (c0()) {
        case rl:
          return 1;
        case cf:
          return 4;
        case Zi:
        case d0:
          return 16;
        case df:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Lt = null,
  al = null,
  _i = null;
function wf() {
  if (_i) return _i;
  var e,
    t = al,
    n = t.length,
    r,
    i = "value" in Lt ? Lt.value : Lt.textContent,
    o = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++);
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === i[o - r]; r++);
  return (_i = i.slice(e, 1 < r ? 1 - r : void 0));
}
function zi(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function wi() {
  return !0;
}
function Nu() {
  return !1;
}
function Fe(e) {
  function t(n, r, i, o, s) {
    ((this._reactName = n),
      (this._targetInst = i),
      (this.type = r),
      (this.nativeEvent = o),
      (this.target = s),
      (this.currentTarget = null));
    for (var a in e)
      e.hasOwnProperty(a) && ((n = e[a]), (this[a] = n ? n(o) : o[a]));
    return (
      (this.isDefaultPrevented = (
        o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1
      )
        ? wi
        : Nu),
      (this.isPropagationStopped = Nu),
      this
    );
  }
  return (
    Y(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = wi));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = wi));
      },
      persist: function () {},
      isPersistent: wi,
    }),
    t
  );
}
var rr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  ll = Fe(rr),
  ii = Y({}, rr, { view: 0, detail: 0 }),
  C0 = Fe(ii),
  ss,
  as,
  ur,
  Vo = Y({}, ii, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: ul,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== ur &&
            (ur && e.type === "mousemove"
              ? ((ss = e.screenX - ur.screenX), (as = e.screenY - ur.screenY))
              : (as = ss = 0),
            (ur = e)),
          ss);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : as;
    },
  }),
  Tu = Fe(Vo),
  P0 = Y({}, Vo, { dataTransfer: 0 }),
  N0 = Fe(P0),
  T0 = Y({}, ii, { relatedTarget: 0 }),
  ls = Fe(T0),
  b0 = Y({}, rr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  E0 = Fe(b0),
  M0 = Y({}, rr, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  V0 = Fe(M0),
  L0 = Y({}, rr, { data: 0 }),
  bu = Fe(L0),
  R0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  A0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  D0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function I0(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = D0[e]) ? !!t[e] : !1;
}
function ul() {
  return I0;
}
var _0 = Y({}, ii, {
    key: function (e) {
      if (e.key) {
        var t = R0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = zi(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? A0[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ul,
    charCode: function (e) {
      return e.type === "keypress" ? zi(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? zi(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
  z0 = Fe(_0),
  F0 = Y({}, Vo, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  Eu = Fe(F0),
  O0 = Y({}, ii, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ul,
  }),
  B0 = Fe(O0),
  H0 = Y({}, rr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  U0 = Fe(H0),
  $0 = Y({}, Vo, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  W0 = Fe($0),
  K0 = [9, 13, 27, 32],
  cl = gt && "CompositionEvent" in window,
  Sr = null;
gt && "documentMode" in document && (Sr = document.documentMode);
var G0 = gt && "TextEvent" in window && !Sr,
  kf = gt && (!cl || (Sr && 8 < Sr && 11 >= Sr)),
  Mu = " ",
  Vu = !1;
function Sf(e, t) {
  switch (e) {
    case "keyup":
      return K0.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function jf(e) {
  return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
}
var Tn = !1;
function Q0(e, t) {
  switch (e) {
    case "compositionend":
      return jf(t);
    case "keypress":
      return t.which !== 32 ? null : ((Vu = !0), Mu);
    case "textInput":
      return ((e = t.data), e === Mu && Vu ? null : e);
    default:
      return null;
  }
}
function X0(e, t) {
  if (Tn)
    return e === "compositionend" || (!cl && Sf(e, t))
      ? ((e = wf()), (_i = al = Lt = null), (Tn = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return kf && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Y0 = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function Lu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Y0[e.type] : t === "textarea";
}
function Cf(e, t, n, r) {
  (ef(r),
    (t = to(t, "onChange")),
    0 < t.length &&
      ((n = new ll("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t })));
}
var jr = null,
  Fr = null;
function Z0(e) {
  Df(e, 0);
}
function Lo(e) {
  var t = Mn(e);
  if (Gd(t)) return e;
}
function q0(e, t) {
  if (e === "change") return t;
}
var Pf = !1;
if (gt) {
  var us;
  if (gt) {
    var cs = "oninput" in document;
    if (!cs) {
      var Ru = document.createElement("div");
      (Ru.setAttribute("oninput", "return;"),
        (cs = typeof Ru.oninput == "function"));
    }
    us = cs;
  } else us = !1;
  Pf = us && (!document.documentMode || 9 < document.documentMode);
}
function Au() {
  jr && (jr.detachEvent("onpropertychange", Nf), (Fr = jr = null));
}
function Nf(e) {
  if (e.propertyName === "value" && Lo(Fr)) {
    var t = [];
    (Cf(t, Fr, e, nl(e)), of(Z0, t));
  }
}
function J0(e, t, n) {
  e === "focusin"
    ? (Au(), (jr = t), (Fr = n), jr.attachEvent("onpropertychange", Nf))
    : e === "focusout" && Au();
}
function ey(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Lo(Fr);
}
function ty(e, t) {
  if (e === "click") return Lo(t);
}
function ny(e, t) {
  if (e === "input" || e === "change") return Lo(t);
}
function ry(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var tt = typeof Object.is == "function" ? Object.is : ry;
function Or(e, t) {
  if (tt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!Fs.call(t, i) || !tt(e[i], t[i])) return !1;
  }
  return !0;
}
function Du(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Iu(e, t) {
  var n = Du(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Du(n);
  }
}
function Tf(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? Tf(e, t.parentNode)
          : "contains" in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function bf() {
  for (var e = window, t = Qi(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Qi(e.document);
  }
  return t;
}
function dl(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function iy(e) {
  var t = bf(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    Tf(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && dl(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        ((n.selectionStart = t),
          (n.selectionEnd = Math.min(e, n.value.length)));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var i = n.textContent.length,
          o = Math.min(r.start, i);
        ((r = r.end === void 0 ? o : Math.min(r.end, i)),
          !e.extend && o > r && ((i = r), (r = o), (o = i)),
          (i = Iu(n, o)));
        var s = Iu(n, r);
        i &&
          s &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== i.node ||
            e.anchorOffset !== i.offset ||
            e.focusNode !== s.node ||
            e.focusOffset !== s.offset) &&
          ((t = t.createRange()),
          t.setStart(i.node, i.offset),
          e.removeAllRanges(),
          o > r
            ? (e.addRange(t), e.extend(s.node, s.offset))
            : (t.setEnd(s.node, s.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      ((e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top));
  }
}
var oy = gt && "documentMode" in document && 11 >= document.documentMode,
  bn = null,
  ia = null,
  Cr = null,
  oa = !1;
function _u(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  oa ||
    bn == null ||
    bn !== Qi(r) ||
    ((r = bn),
    "selectionStart" in r && dl(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (Cr && Or(Cr, r)) ||
      ((Cr = r),
      (r = to(ia, "onSelect")),
      0 < r.length &&
        ((t = new ll("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = bn))));
}
function ki(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var En = {
    animationend: ki("Animation", "AnimationEnd"),
    animationiteration: ki("Animation", "AnimationIteration"),
    animationstart: ki("Animation", "AnimationStart"),
    transitionend: ki("Transition", "TransitionEnd"),
  },
  ds = {},
  Ef = {};
gt &&
  ((Ef = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete En.animationend.animation,
    delete En.animationiteration.animation,
    delete En.animationstart.animation),
  "TransitionEvent" in window || delete En.transitionend.transition);
function Ro(e) {
  if (ds[e]) return ds[e];
  if (!En[e]) return e;
  var t = En[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in Ef) return (ds[e] = t[n]);
  return e;
}
var Mf = Ro("animationend"),
  Vf = Ro("animationiteration"),
  Lf = Ro("animationstart"),
  Rf = Ro("transitionend"),
  Af = new Map(),
  zu =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function Gt(e, t) {
  (Af.set(e, t), xn(t, [e]));
}
for (var fs = 0; fs < zu.length; fs++) {
  var hs = zu[fs],
    sy = hs.toLowerCase(),
    ay = hs[0].toUpperCase() + hs.slice(1);
  Gt(sy, "on" + ay);
}
Gt(Mf, "onAnimationEnd");
Gt(Vf, "onAnimationIteration");
Gt(Lf, "onAnimationStart");
Gt("dblclick", "onDoubleClick");
Gt("focusin", "onFocus");
Gt("focusout", "onBlur");
Gt(Rf, "onTransitionEnd");
Gn("onMouseEnter", ["mouseout", "mouseover"]);
Gn("onMouseLeave", ["mouseout", "mouseover"]);
Gn("onPointerEnter", ["pointerout", "pointerover"]);
Gn("onPointerLeave", ["pointerout", "pointerover"]);
xn(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
xn(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
xn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
xn(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
xn(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
xn(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var vr =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  ly = new Set("cancel close invalid load scroll toggle".split(" ").concat(vr));
function Fu(e, t, n) {
  var r = e.type || "unknown-event";
  ((e.currentTarget = n), s0(r, t, void 0, e), (e.currentTarget = null));
}
function Df(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      i = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t)
        for (var s = r.length - 1; 0 <= s; s--) {
          var a = r[s],
            l = a.instance,
            u = a.currentTarget;
          if (((a = a.listener), l !== o && i.isPropagationStopped())) break e;
          (Fu(i, a, u), (o = l));
        }
      else
        for (s = 0; s < r.length; s++) {
          if (
            ((a = r[s]),
            (l = a.instance),
            (u = a.currentTarget),
            (a = a.listener),
            l !== o && i.isPropagationStopped())
          )
            break e;
          (Fu(i, a, u), (o = l));
        }
    }
  }
  if (Yi) throw ((e = ea), (Yi = !1), (ea = null), e);
}
function U(e, t) {
  var n = t[ca];
  n === void 0 && (n = t[ca] = new Set());
  var r = e + "__bubble";
  n.has(r) || (If(t, e, 2, !1), n.add(r));
}
function ps(e, t, n) {
  var r = 0;
  (t && (r |= 4), If(n, e, r, t));
}
var Si = "_reactListening" + Math.random().toString(36).slice(2);
function Br(e) {
  if (!e[Si]) {
    ((e[Si] = !0),
      Hd.forEach(function (n) {
        n !== "selectionchange" && (ly.has(n) || ps(n, !1, e), ps(n, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Si] || ((t[Si] = !0), ps("selectionchange", !1, t));
  }
}
function If(e, t, n, r) {
  switch (xf(t)) {
    case 1:
      var i = S0;
      break;
    case 4:
      i = j0;
      break;
    default:
      i = sl;
  }
  ((n = i.bind(null, t, n, e)),
    (i = void 0),
    !Js ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (i = !0),
    r
      ? i !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: i })
        : e.addEventListener(t, n, !0)
      : i !== void 0
        ? e.addEventListener(t, n, { passive: i })
        : e.addEventListener(t, n, !1));
}
function ms(e, t, n, r, i) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var s = r.tag;
      if (s === 3 || s === 4) {
        var a = r.stateNode.containerInfo;
        if (a === i || (a.nodeType === 8 && a.parentNode === i)) break;
        if (s === 4)
          for (s = r.return; s !== null; ) {
            var l = s.tag;
            if (
              (l === 3 || l === 4) &&
              ((l = s.stateNode.containerInfo),
              l === i || (l.nodeType === 8 && l.parentNode === i))
            )
              return;
            s = s.return;
          }
        for (; a !== null; ) {
          if (((s = an(a)), s === null)) return;
          if (((l = s.tag), l === 5 || l === 6)) {
            r = o = s;
            continue e;
          }
          a = a.parentNode;
        }
      }
      r = r.return;
    }
  of(function () {
    var u = o,
      d = nl(n),
      f = [];
    e: {
      var h = Af.get(e);
      if (h !== void 0) {
        var y = ll,
          x = e;
        switch (e) {
          case "keypress":
            if (zi(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = z0;
            break;
          case "focusin":
            ((x = "focus"), (y = ls));
            break;
          case "focusout":
            ((x = "blur"), (y = ls));
            break;
          case "beforeblur":
          case "afterblur":
            y = ls;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            y = Tu;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = N0;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = B0;
            break;
          case Mf:
          case Vf:
          case Lf:
            y = E0;
            break;
          case Rf:
            y = U0;
            break;
          case "scroll":
            y = C0;
            break;
          case "wheel":
            y = W0;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = V0;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = Eu;
        }
        var v = (t & 4) !== 0,
          C = !v && e === "scroll",
          g = v ? (h !== null ? h + "Capture" : null) : h;
        v = [];
        for (var p = u, m; p !== null; ) {
          m = p;
          var w = m.stateNode;
          if (
            (m.tag === 5 &&
              w !== null &&
              ((m = w),
              g !== null && ((w = Dr(p, g)), w != null && v.push(Hr(p, w, m)))),
            C)
          )
            break;
          p = p.return;
        }
        0 < v.length &&
          ((h = new y(h, x, null, n, d)), f.push({ event: h, listeners: v }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((h = e === "mouseover" || e === "pointerover"),
          (y = e === "mouseout" || e === "pointerout"),
          h &&
            n !== Zs &&
            (x = n.relatedTarget || n.fromElement) &&
            (an(x) || x[vt]))
        )
          break e;
        if (
          (y || h) &&
          ((h =
            d.window === d
              ? d
              : (h = d.ownerDocument)
                ? h.defaultView || h.parentWindow
                : window),
          y
            ? ((x = n.relatedTarget || n.toElement),
              (y = u),
              (x = x ? an(x) : null),
              x !== null &&
                ((C = wn(x)), x !== C || (x.tag !== 5 && x.tag !== 6)) &&
                (x = null))
            : ((y = null), (x = u)),
          y !== x)
        ) {
          if (
            ((v = Tu),
            (w = "onMouseLeave"),
            (g = "onMouseEnter"),
            (p = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((v = Eu),
              (w = "onPointerLeave"),
              (g = "onPointerEnter"),
              (p = "pointer")),
            (C = y == null ? h : Mn(y)),
            (m = x == null ? h : Mn(x)),
            (h = new v(w, p + "leave", y, n, d)),
            (h.target = C),
            (h.relatedTarget = m),
            (w = null),
            an(d) === u &&
              ((v = new v(g, p + "enter", x, n, d)),
              (v.target = m),
              (v.relatedTarget = C),
              (w = v)),
            (C = w),
            y && x)
          )
            t: {
              for (v = y, g = x, p = 0, m = v; m; m = Cn(m)) p++;
              for (m = 0, w = g; w; w = Cn(w)) m++;
              for (; 0 < p - m; ) ((v = Cn(v)), p--);
              for (; 0 < m - p; ) ((g = Cn(g)), m--);
              for (; p--; ) {
                if (v === g || (g !== null && v === g.alternate)) break t;
                ((v = Cn(v)), (g = Cn(g)));
              }
              v = null;
            }
          else v = null;
          (y !== null && Ou(f, h, y, v, !1),
            x !== null && C !== null && Ou(f, C, x, v, !0));
        }
      }
      e: {
        if (
          ((h = u ? Mn(u) : window),
          (y = h.nodeName && h.nodeName.toLowerCase()),
          y === "select" || (y === "input" && h.type === "file"))
        )
          var j = q0;
        else if (Lu(h))
          if (Pf) j = ny;
          else {
            j = ey;
            var T = J0;
          }
        else
          (y = h.nodeName) &&
            y.toLowerCase() === "input" &&
            (h.type === "checkbox" || h.type === "radio") &&
            (j = ty);
        if (j && (j = j(e, u))) {
          Cf(f, j, n, d);
          break e;
        }
        (T && T(e, h, u),
          e === "focusout" &&
            (T = h._wrapperState) &&
            T.controlled &&
            h.type === "number" &&
            Ks(h, "number", h.value));
      }
      switch (((T = u ? Mn(u) : window), e)) {
        case "focusin":
          (Lu(T) || T.contentEditable === "true") &&
            ((bn = T), (ia = u), (Cr = null));
          break;
        case "focusout":
          Cr = ia = bn = null;
          break;
        case "mousedown":
          oa = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((oa = !1), _u(f, n, d));
          break;
        case "selectionchange":
          if (oy) break;
        case "keydown":
        case "keyup":
          _u(f, n, d);
      }
      var b;
      if (cl)
        e: {
          switch (e) {
            case "compositionstart":
              var N = "onCompositionStart";
              break e;
            case "compositionend":
              N = "onCompositionEnd";
              break e;
            case "compositionupdate":
              N = "onCompositionUpdate";
              break e;
          }
          N = void 0;
        }
      else
        Tn
          ? Sf(e, n) && (N = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (N = "onCompositionStart");
      (N &&
        (kf &&
          n.locale !== "ko" &&
          (Tn || N !== "onCompositionStart"
            ? N === "onCompositionEnd" && Tn && (b = wf())
            : ((Lt = d),
              (al = "value" in Lt ? Lt.value : Lt.textContent),
              (Tn = !0))),
        (T = to(u, N)),
        0 < T.length &&
          ((N = new bu(N, e, null, n, d)),
          f.push({ event: N, listeners: T }),
          b ? (N.data = b) : ((b = jf(n)), b !== null && (N.data = b)))),
        (b = G0 ? Q0(e, n) : X0(e, n)) &&
          ((u = to(u, "onBeforeInput")),
          0 < u.length &&
            ((d = new bu("onBeforeInput", "beforeinput", null, n, d)),
            f.push({ event: d, listeners: u }),
            (d.data = b))));
    }
    Df(f, t);
  });
}
function Hr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function to(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e,
      o = i.stateNode;
    (i.tag === 5 &&
      o !== null &&
      ((i = o),
      (o = Dr(e, n)),
      o != null && r.unshift(Hr(e, o, i)),
      (o = Dr(e, t)),
      o != null && r.push(Hr(e, o, i))),
      (e = e.return));
  }
  return r;
}
function Cn(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Ou(e, t, n, r, i) {
  for (var o = t._reactName, s = []; n !== null && n !== r; ) {
    var a = n,
      l = a.alternate,
      u = a.stateNode;
    if (l !== null && l === r) break;
    (a.tag === 5 &&
      u !== null &&
      ((a = u),
      i
        ? ((l = Dr(n, o)), l != null && s.unshift(Hr(n, l, a)))
        : i || ((l = Dr(n, o)), l != null && s.push(Hr(n, l, a)))),
      (n = n.return));
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var uy = /\r\n?/g,
  cy = /\u0000|\uFFFD/g;
function Bu(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      uy,
      `
`,
    )
    .replace(cy, "");
}
function ji(e, t, n) {
  if (((t = Bu(t)), Bu(e) !== t && n)) throw Error(P(425));
}
function no() {}
var sa = null,
  aa = null;
function la(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var ua = typeof setTimeout == "function" ? setTimeout : void 0,
  dy = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Hu = typeof Promise == "function" ? Promise : void 0,
  fy =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Hu < "u"
        ? function (e) {
            return Hu.resolve(null).then(e).catch(hy);
          }
        : ua;
function hy(e) {
  setTimeout(function () {
    throw e;
  });
}
function ys(e, t) {
  var n = t,
    r = 0;
  do {
    var i = n.nextSibling;
    if ((e.removeChild(n), i && i.nodeType === 8))
      if (((n = i.data), n === "/$")) {
        if (r === 0) {
          (e.removeChild(i), zr(t));
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = i;
  } while (n);
  zr(t);
}
function _t(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function Uu(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var ir = Math.random().toString(36).slice(2),
  ot = "__reactFiber$" + ir,
  Ur = "__reactProps$" + ir,
  vt = "__reactContainer$" + ir,
  ca = "__reactEvents$" + ir,
  py = "__reactListeners$" + ir,
  my = "__reactHandles$" + ir;
function an(e) {
  var t = e[ot];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[vt] || n[ot])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = Uu(e); e !== null; ) {
          if ((n = e[ot])) return n;
          e = Uu(e);
        }
      return t;
    }
    ((e = n), (n = e.parentNode));
  }
  return null;
}
function oi(e) {
  return (
    (e = e[ot] || e[vt]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function Mn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(P(33));
}
function Ao(e) {
  return e[Ur] || null;
}
var da = [],
  Vn = -1;
function Qt(e) {
  return { current: e };
}
function $(e) {
  0 > Vn || ((e.current = da[Vn]), (da[Vn] = null), Vn--);
}
function B(e, t) {
  (Vn++, (da[Vn] = e.current), (e.current = t));
}
var $t = {},
  xe = Qt($t),
  be = Qt(!1),
  pn = $t;
function Qn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return $t;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var i = {},
    o;
  for (o in n) i[o] = t[o];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    i
  );
}
function Ee(e) {
  return ((e = e.childContextTypes), e != null);
}
function ro() {
  ($(be), $(xe));
}
function $u(e, t, n) {
  if (xe.current !== $t) throw Error(P(168));
  (B(xe, t), B(be, n));
}
function _f(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(P(108, Jm(e) || "Unknown", i));
  return Y({}, n, r);
}
function io(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || $t),
    (pn = xe.current),
    B(xe, e),
    B(be, be.current),
    !0
  );
}
function Wu(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(P(169));
  (n
    ? ((e = _f(e, t, pn)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      $(be),
      $(xe),
      B(xe, e))
    : $(be),
    B(be, n));
}
var ct = null,
  Do = !1,
  gs = !1;
function zf(e) {
  ct === null ? (ct = [e]) : ct.push(e);
}
function yy(e) {
  ((Do = !0), zf(e));
}
function Xt() {
  if (!gs && ct !== null) {
    gs = !0;
    var e = 0,
      t = O;
    try {
      var n = ct;
      for (O = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      ((ct = null), (Do = !1));
    } catch (i) {
      throw (ct !== null && (ct = ct.slice(e + 1)), uf(rl, Xt), i);
    } finally {
      ((O = t), (gs = !1));
    }
  }
  return null;
}
var Ln = [],
  Rn = 0,
  oo = null,
  so = 0,
  Ue = [],
  $e = 0,
  mn = null,
  dt = 1,
  ft = "";
function tn(e, t) {
  ((Ln[Rn++] = so), (Ln[Rn++] = oo), (oo = e), (so = t));
}
function Ff(e, t, n) {
  ((Ue[$e++] = dt), (Ue[$e++] = ft), (Ue[$e++] = mn), (mn = e));
  var r = dt;
  e = ft;
  var i = 32 - Je(r) - 1;
  ((r &= ~(1 << i)), (n += 1));
  var o = 32 - Je(t) + i;
  if (30 < o) {
    var s = i - (i % 5);
    ((o = (r & ((1 << s) - 1)).toString(32)),
      (r >>= s),
      (i -= s),
      (dt = (1 << (32 - Je(t) + i)) | (n << i) | r),
      (ft = o + e));
  } else ((dt = (1 << o) | (n << i) | r), (ft = e));
}
function fl(e) {
  e.return !== null && (tn(e, 1), Ff(e, 1, 0));
}
function hl(e) {
  for (; e === oo; )
    ((oo = Ln[--Rn]), (Ln[Rn] = null), (so = Ln[--Rn]), (Ln[Rn] = null));
  for (; e === mn; )
    ((mn = Ue[--$e]),
      (Ue[$e] = null),
      (ft = Ue[--$e]),
      (Ue[$e] = null),
      (dt = Ue[--$e]),
      (Ue[$e] = null));
}
var De = null,
  Ae = null,
  K = !1,
  qe = null;
function Of(e, t) {
  var n = We(5, null, null, 0);
  ((n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
}
function Ku(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (De = e), (Ae = _t(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (De = e), (Ae = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = mn !== null ? { id: dt, overflow: ft } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = We(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (De = e),
            (Ae = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function fa(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function ha(e) {
  if (K) {
    var t = Ae;
    if (t) {
      var n = t;
      if (!Ku(e, t)) {
        if (fa(e)) throw Error(P(418));
        t = _t(n.nextSibling);
        var r = De;
        t && Ku(e, t)
          ? Of(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (K = !1), (De = e));
      }
    } else {
      if (fa(e)) throw Error(P(418));
      ((e.flags = (e.flags & -4097) | 2), (K = !1), (De = e));
    }
  }
}
function Gu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  De = e;
}
function Ci(e) {
  if (e !== De) return !1;
  if (!K) return (Gu(e), (K = !0), !1);
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !la(e.type, e.memoizedProps))),
    t && (t = Ae))
  ) {
    if (fa(e)) throw (Bf(), Error(P(418)));
    for (; t; ) (Of(e, t), (t = _t(t.nextSibling)));
  }
  if ((Gu(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(P(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ae = _t(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Ae = null;
    }
  } else Ae = De ? _t(e.stateNode.nextSibling) : null;
  return !0;
}
function Bf() {
  for (var e = Ae; e; ) e = _t(e.nextSibling);
}
function Xn() {
  ((Ae = De = null), (K = !1));
}
function pl(e) {
  qe === null ? (qe = [e]) : qe.push(e);
}
var gy = jt.ReactCurrentBatchConfig;
function cr(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(P(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(P(147, e));
      var i = r,
        o = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === o
        ? t.ref
        : ((t = function (s) {
            var a = i.refs;
            s === null ? delete a[o] : (a[o] = s);
          }),
          (t._stringRef = o),
          t);
    }
    if (typeof e != "string") throw Error(P(284));
    if (!n._owner) throw Error(P(290, e));
  }
  return e;
}
function Pi(e, t) {
  throw (
    (e = Object.prototype.toString.call(t)),
    Error(
      P(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e,
      ),
    )
  );
}
function Qu(e) {
  var t = e._init;
  return t(e._payload);
}
function Hf(e) {
  function t(g, p) {
    if (e) {
      var m = g.deletions;
      m === null ? ((g.deletions = [p]), (g.flags |= 16)) : m.push(p);
    }
  }
  function n(g, p) {
    if (!e) return null;
    for (; p !== null; ) (t(g, p), (p = p.sibling));
    return null;
  }
  function r(g, p) {
    for (g = new Map(); p !== null; )
      (p.key !== null ? g.set(p.key, p) : g.set(p.index, p), (p = p.sibling));
    return g;
  }
  function i(g, p) {
    return ((g = Bt(g, p)), (g.index = 0), (g.sibling = null), g);
  }
  function o(g, p, m) {
    return (
      (g.index = m),
      e
        ? ((m = g.alternate),
          m !== null
            ? ((m = m.index), m < p ? ((g.flags |= 2), p) : m)
            : ((g.flags |= 2), p))
        : ((g.flags |= 1048576), p)
    );
  }
  function s(g) {
    return (e && g.alternate === null && (g.flags |= 2), g);
  }
  function a(g, p, m, w) {
    return p === null || p.tag !== 6
      ? ((p = Cs(m, g.mode, w)), (p.return = g), p)
      : ((p = i(p, m)), (p.return = g), p);
  }
  function l(g, p, m, w) {
    var j = m.type;
    return j === Nn
      ? d(g, p, m.props.children, w, m.key)
      : p !== null &&
          (p.elementType === j ||
            (typeof j == "object" &&
              j !== null &&
              j.$$typeof === Tt &&
              Qu(j) === p.type))
        ? ((w = i(p, m.props)), (w.ref = cr(g, p, m)), (w.return = g), w)
        : ((w = Wi(m.type, m.key, m.props, null, g.mode, w)),
          (w.ref = cr(g, p, m)),
          (w.return = g),
          w);
  }
  function u(g, p, m, w) {
    return p === null ||
      p.tag !== 4 ||
      p.stateNode.containerInfo !== m.containerInfo ||
      p.stateNode.implementation !== m.implementation
      ? ((p = Ps(m, g.mode, w)), (p.return = g), p)
      : ((p = i(p, m.children || [])), (p.return = g), p);
  }
  function d(g, p, m, w, j) {
    return p === null || p.tag !== 7
      ? ((p = fn(m, g.mode, w, j)), (p.return = g), p)
      : ((p = i(p, m)), (p.return = g), p);
  }
  function f(g, p, m) {
    if ((typeof p == "string" && p !== "") || typeof p == "number")
      return ((p = Cs("" + p, g.mode, m)), (p.return = g), p);
    if (typeof p == "object" && p !== null) {
      switch (p.$$typeof) {
        case pi:
          return (
            (m = Wi(p.type, p.key, p.props, null, g.mode, m)),
            (m.ref = cr(g, null, p)),
            (m.return = g),
            m
          );
        case Pn:
          return ((p = Ps(p, g.mode, m)), (p.return = g), p);
        case Tt:
          var w = p._init;
          return f(g, w(p._payload), m);
      }
      if (yr(p) || or(p))
        return ((p = fn(p, g.mode, m, null)), (p.return = g), p);
      Pi(g, p);
    }
    return null;
  }
  function h(g, p, m, w) {
    var j = p !== null ? p.key : null;
    if ((typeof m == "string" && m !== "") || typeof m == "number")
      return j !== null ? null : a(g, p, "" + m, w);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case pi:
          return m.key === j ? l(g, p, m, w) : null;
        case Pn:
          return m.key === j ? u(g, p, m, w) : null;
        case Tt:
          return ((j = m._init), h(g, p, j(m._payload), w));
      }
      if (yr(m) || or(m)) return j !== null ? null : d(g, p, m, w, null);
      Pi(g, m);
    }
    return null;
  }
  function y(g, p, m, w, j) {
    if ((typeof w == "string" && w !== "") || typeof w == "number")
      return ((g = g.get(m) || null), a(p, g, "" + w, j));
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case pi:
          return (
            (g = g.get(w.key === null ? m : w.key) || null),
            l(p, g, w, j)
          );
        case Pn:
          return (
            (g = g.get(w.key === null ? m : w.key) || null),
            u(p, g, w, j)
          );
        case Tt:
          var T = w._init;
          return y(g, p, m, T(w._payload), j);
      }
      if (yr(w) || or(w)) return ((g = g.get(m) || null), d(p, g, w, j, null));
      Pi(p, w);
    }
    return null;
  }
  function x(g, p, m, w) {
    for (
      var j = null, T = null, b = p, N = (p = 0), V = null;
      b !== null && N < m.length;
      N++
    ) {
      b.index > N ? ((V = b), (b = null)) : (V = b.sibling);
      var R = h(g, b, m[N], w);
      if (R === null) {
        b === null && (b = V);
        break;
      }
      (e && b && R.alternate === null && t(g, b),
        (p = o(R, p, N)),
        T === null ? (j = R) : (T.sibling = R),
        (T = R),
        (b = V));
    }
    if (N === m.length) return (n(g, b), K && tn(g, N), j);
    if (b === null) {
      for (; N < m.length; N++)
        ((b = f(g, m[N], w)),
          b !== null &&
            ((p = o(b, p, N)),
            T === null ? (j = b) : (T.sibling = b),
            (T = b)));
      return (K && tn(g, N), j);
    }
    for (b = r(g, b); N < m.length; N++)
      ((V = y(b, g, N, m[N], w)),
        V !== null &&
          (e && V.alternate !== null && b.delete(V.key === null ? N : V.key),
          (p = o(V, p, N)),
          T === null ? (j = V) : (T.sibling = V),
          (T = V)));
    return (
      e &&
        b.forEach(function (oe) {
          return t(g, oe);
        }),
      K && tn(g, N),
      j
    );
  }
  function v(g, p, m, w) {
    var j = or(m);
    if (typeof j != "function") throw Error(P(150));
    if (((m = j.call(m)), m == null)) throw Error(P(151));
    for (
      var T = (j = null), b = p, N = (p = 0), V = null, R = m.next();
      b !== null && !R.done;
      N++, R = m.next()
    ) {
      b.index > N ? ((V = b), (b = null)) : (V = b.sibling);
      var oe = h(g, b, R.value, w);
      if (oe === null) {
        b === null && (b = V);
        break;
      }
      (e && b && oe.alternate === null && t(g, b),
        (p = o(oe, p, N)),
        T === null ? (j = oe) : (T.sibling = oe),
        (T = oe),
        (b = V));
    }
    if (R.done) return (n(g, b), K && tn(g, N), j);
    if (b === null) {
      for (; !R.done; N++, R = m.next())
        ((R = f(g, R.value, w)),
          R !== null &&
            ((p = o(R, p, N)),
            T === null ? (j = R) : (T.sibling = R),
            (T = R)));
      return (K && tn(g, N), j);
    }
    for (b = r(g, b); !R.done; N++, R = m.next())
      ((R = y(b, g, N, R.value, w)),
        R !== null &&
          (e && R.alternate !== null && b.delete(R.key === null ? N : R.key),
          (p = o(R, p, N)),
          T === null ? (j = R) : (T.sibling = R),
          (T = R)));
    return (
      e &&
        b.forEach(function (ue) {
          return t(g, ue);
        }),
      K && tn(g, N),
      j
    );
  }
  function C(g, p, m, w) {
    if (
      (typeof m == "object" &&
        m !== null &&
        m.type === Nn &&
        m.key === null &&
        (m = m.props.children),
      typeof m == "object" && m !== null)
    ) {
      switch (m.$$typeof) {
        case pi:
          e: {
            for (var j = m.key, T = p; T !== null; ) {
              if (T.key === j) {
                if (((j = m.type), j === Nn)) {
                  if (T.tag === 7) {
                    (n(g, T.sibling),
                      (p = i(T, m.props.children)),
                      (p.return = g),
                      (g = p));
                    break e;
                  }
                } else if (
                  T.elementType === j ||
                  (typeof j == "object" &&
                    j !== null &&
                    j.$$typeof === Tt &&
                    Qu(j) === T.type)
                ) {
                  (n(g, T.sibling),
                    (p = i(T, m.props)),
                    (p.ref = cr(g, T, m)),
                    (p.return = g),
                    (g = p));
                  break e;
                }
                n(g, T);
                break;
              } else t(g, T);
              T = T.sibling;
            }
            m.type === Nn
              ? ((p = fn(m.props.children, g.mode, w, m.key)),
                (p.return = g),
                (g = p))
              : ((w = Wi(m.type, m.key, m.props, null, g.mode, w)),
                (w.ref = cr(g, p, m)),
                (w.return = g),
                (g = w));
          }
          return s(g);
        case Pn:
          e: {
            for (T = m.key; p !== null; ) {
              if (p.key === T)
                if (
                  p.tag === 4 &&
                  p.stateNode.containerInfo === m.containerInfo &&
                  p.stateNode.implementation === m.implementation
                ) {
                  (n(g, p.sibling),
                    (p = i(p, m.children || [])),
                    (p.return = g),
                    (g = p));
                  break e;
                } else {
                  n(g, p);
                  break;
                }
              else t(g, p);
              p = p.sibling;
            }
            ((p = Ps(m, g.mode, w)), (p.return = g), (g = p));
          }
          return s(g);
        case Tt:
          return ((T = m._init), C(g, p, T(m._payload), w));
      }
      if (yr(m)) return x(g, p, m, w);
      if (or(m)) return v(g, p, m, w);
      Pi(g, m);
    }
    return (typeof m == "string" && m !== "") || typeof m == "number"
      ? ((m = "" + m),
        p !== null && p.tag === 6
          ? (n(g, p.sibling), (p = i(p, m)), (p.return = g), (g = p))
          : (n(g, p), (p = Cs(m, g.mode, w)), (p.return = g), (g = p)),
        s(g))
      : n(g, p);
  }
  return C;
}
var Yn = Hf(!0),
  Uf = Hf(!1),
  ao = Qt(null),
  lo = null,
  An = null,
  ml = null;
function yl() {
  ml = An = lo = null;
}
function gl(e) {
  var t = ao.current;
  ($(ao), (e._currentValue = t));
}
function pa(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function Wn(e, t) {
  ((lo = e),
    (ml = An = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (Te = !0), (e.firstContext = null)));
}
function Ge(e) {
  var t = e._currentValue;
  if (ml !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), An === null)) {
      if (lo === null) throw Error(P(308));
      ((An = e), (lo.dependencies = { lanes: 0, firstContext: e }));
    } else An = An.next = e;
  return t;
}
var ln = null;
function vl(e) {
  ln === null ? (ln = [e]) : ln.push(e);
}
function $f(e, t, n, r) {
  var i = t.interleaved;
  return (
    i === null ? ((n.next = n), vl(t)) : ((n.next = i.next), (i.next = n)),
    (t.interleaved = n),
    xt(e, r)
  );
}
function xt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    ((e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return));
  return n.tag === 3 ? n.stateNode : null;
}
var bt = !1;
function xl(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Wf(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      }));
}
function pt(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function zt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), F & 2)) {
    var i = r.pending;
    return (
      i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
      (r.pending = t),
      xt(e, n)
    );
  }
  return (
    (i = r.interleaved),
    i === null ? ((t.next = t), vl(r)) : ((t.next = i.next), (i.next = t)),
    (r.interleaved = t),
    xt(e, n)
  );
}
function Fi(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), il(e, n));
  }
}
function Xu(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var i = null,
      o = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var s = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (o === null ? (i = o = s) : (o = o.next = s), (n = n.next));
      } while (n !== null);
      o === null ? (i = o = t) : (o = o.next = t);
    } else i = o = t;
    ((n = {
      baseState: r.baseState,
      firstBaseUpdate: i,
      lastBaseUpdate: o,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n));
    return;
  }
  ((e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t));
}
function uo(e, t, n, r) {
  var i = e.updateQueue;
  bt = !1;
  var o = i.firstBaseUpdate,
    s = i.lastBaseUpdate,
    a = i.shared.pending;
  if (a !== null) {
    i.shared.pending = null;
    var l = a,
      u = l.next;
    ((l.next = null), s === null ? (o = u) : (s.next = u), (s = l));
    var d = e.alternate;
    d !== null &&
      ((d = d.updateQueue),
      (a = d.lastBaseUpdate),
      a !== s &&
        (a === null ? (d.firstBaseUpdate = u) : (a.next = u),
        (d.lastBaseUpdate = l)));
  }
  if (o !== null) {
    var f = i.baseState;
    ((s = 0), (d = u = l = null), (a = o));
    do {
      var h = a.lane,
        y = a.eventTime;
      if ((r & h) === h) {
        d !== null &&
          (d = d.next =
            {
              eventTime: y,
              lane: 0,
              tag: a.tag,
              payload: a.payload,
              callback: a.callback,
              next: null,
            });
        e: {
          var x = e,
            v = a;
          switch (((h = t), (y = n), v.tag)) {
            case 1:
              if (((x = v.payload), typeof x == "function")) {
                f = x.call(y, f, h);
                break e;
              }
              f = x;
              break e;
            case 3:
              x.flags = (x.flags & -65537) | 128;
            case 0:
              if (
                ((x = v.payload),
                (h = typeof x == "function" ? x.call(y, f, h) : x),
                h == null)
              )
                break e;
              f = Y({}, f, h);
              break e;
            case 2:
              bt = !0;
          }
        }
        a.callback !== null &&
          a.lane !== 0 &&
          ((e.flags |= 64),
          (h = i.effects),
          h === null ? (i.effects = [a]) : h.push(a));
      } else
        ((y = {
          eventTime: y,
          lane: h,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null,
        }),
          d === null ? ((u = d = y), (l = f)) : (d = d.next = y),
          (s |= h));
      if (((a = a.next), a === null)) {
        if (((a = i.shared.pending), a === null)) break;
        ((h = a),
          (a = h.next),
          (h.next = null),
          (i.lastBaseUpdate = h),
          (i.shared.pending = null));
      }
    } while (!0);
    if (
      (d === null && (l = f),
      (i.baseState = l),
      (i.firstBaseUpdate = u),
      (i.lastBaseUpdate = d),
      (t = i.shared.interleaved),
      t !== null)
    ) {
      i = t;
      do ((s |= i.lane), (i = i.next));
      while (i !== t);
    } else o === null && (i.shared.lanes = 0);
    ((gn |= s), (e.lanes = s), (e.memoizedState = f));
  }
}
function Yu(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        i = r.callback;
      if (i !== null) {
        if (((r.callback = null), (r = n), typeof i != "function"))
          throw Error(P(191, i));
        i.call(r);
      }
    }
}
var si = {},
  at = Qt(si),
  $r = Qt(si),
  Wr = Qt(si);
function un(e) {
  if (e === si) throw Error(P(174));
  return e;
}
function wl(e, t) {
  switch ((B(Wr, t), B($r, e), B(at, si), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Qs(null, "");
      break;
    default:
      ((e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Qs(t, e)));
  }
  ($(at), B(at, t));
}
function Zn() {
  ($(at), $($r), $(Wr));
}
function Kf(e) {
  un(Wr.current);
  var t = un(at.current),
    n = Qs(t, e.type);
  t !== n && (B($r, e), B(at, n));
}
function kl(e) {
  $r.current === e && ($(at), $($r));
}
var G = Qt(0);
function co(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
var vs = [];
function Sl() {
  for (var e = 0; e < vs.length; e++)
    vs[e]._workInProgressVersionPrimary = null;
  vs.length = 0;
}
var Oi = jt.ReactCurrentDispatcher,
  xs = jt.ReactCurrentBatchConfig,
  yn = 0,
  X = null,
  re = null,
  ae = null,
  fo = !1,
  Pr = !1,
  Kr = 0,
  vy = 0;
function me() {
  throw Error(P(321));
}
function jl(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!tt(e[n], t[n])) return !1;
  return !0;
}
function Cl(e, t, n, r, i, o) {
  if (
    ((yn = o),
    (X = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (Oi.current = e === null || e.memoizedState === null ? Sy : jy),
    (e = n(r, i)),
    Pr)
  ) {
    o = 0;
    do {
      if (((Pr = !1), (Kr = 0), 25 <= o)) throw Error(P(301));
      ((o += 1),
        (ae = re = null),
        (t.updateQueue = null),
        (Oi.current = Cy),
        (e = n(r, i)));
    } while (Pr);
  }
  if (
    ((Oi.current = ho),
    (t = re !== null && re.next !== null),
    (yn = 0),
    (ae = re = X = null),
    (fo = !1),
    t)
  )
    throw Error(P(300));
  return e;
}
function Pl() {
  var e = Kr !== 0;
  return ((Kr = 0), e);
}
function it() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return (ae === null ? (X.memoizedState = ae = e) : (ae = ae.next = e), ae);
}
function Qe() {
  if (re === null) {
    var e = X.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = re.next;
  var t = ae === null ? X.memoizedState : ae.next;
  if (t !== null) ((ae = t), (re = e));
  else {
    if (e === null) throw Error(P(310));
    ((re = e),
      (e = {
        memoizedState: re.memoizedState,
        baseState: re.baseState,
        baseQueue: re.baseQueue,
        queue: re.queue,
        next: null,
      }),
      ae === null ? (X.memoizedState = ae = e) : (ae = ae.next = e));
  }
  return ae;
}
function Gr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function ws(e) {
  var t = Qe(),
    n = t.queue;
  if (n === null) throw Error(P(311));
  n.lastRenderedReducer = e;
  var r = re,
    i = r.baseQueue,
    o = n.pending;
  if (o !== null) {
    if (i !== null) {
      var s = i.next;
      ((i.next = o.next), (o.next = s));
    }
    ((r.baseQueue = i = o), (n.pending = null));
  }
  if (i !== null) {
    ((o = i.next), (r = r.baseState));
    var a = (s = null),
      l = null,
      u = o;
    do {
      var d = u.lane;
      if ((yn & d) === d)
        (l !== null &&
          (l = l.next =
            {
              lane: 0,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
          (r = u.hasEagerState ? u.eagerState : e(r, u.action)));
      else {
        var f = {
          lane: d,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null,
        };
        (l === null ? ((a = l = f), (s = r)) : (l = l.next = f),
          (X.lanes |= d),
          (gn |= d));
      }
      u = u.next;
    } while (u !== null && u !== o);
    (l === null ? (s = r) : (l.next = a),
      tt(r, t.memoizedState) || (Te = !0),
      (t.memoizedState = r),
      (t.baseState = s),
      (t.baseQueue = l),
      (n.lastRenderedState = r));
  }
  if (((e = n.interleaved), e !== null)) {
    i = e;
    do ((o = i.lane), (X.lanes |= o), (gn |= o), (i = i.next));
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function ks(e) {
  var t = Qe(),
    n = t.queue;
  if (n === null) throw Error(P(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    i = n.pending,
    o = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var s = (i = i.next);
    do ((o = e(o, s.action)), (s = s.next));
    while (s !== i);
    (tt(o, t.memoizedState) || (Te = !0),
      (t.memoizedState = o),
      t.baseQueue === null && (t.baseState = o),
      (n.lastRenderedState = o));
  }
  return [o, r];
}
function Gf() {}
function Qf(e, t) {
  var n = X,
    r = Qe(),
    i = t(),
    o = !tt(r.memoizedState, i);
  if (
    (o && ((r.memoizedState = i), (Te = !0)),
    (r = r.queue),
    Nl(Zf.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || o || (ae !== null && ae.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      Qr(9, Yf.bind(null, n, r, i, t), void 0, null),
      le === null)
    )
      throw Error(P(349));
    yn & 30 || Xf(n, t, i);
  }
  return i;
}
function Xf(e, t, n) {
  ((e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = X.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (X.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
}
function Yf(e, t, n, r) {
  ((t.value = n), (t.getSnapshot = r), qf(t) && Jf(e));
}
function Zf(e, t, n) {
  return n(function () {
    qf(t) && Jf(e);
  });
}
function qf(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !tt(e, n);
  } catch {
    return !0;
  }
}
function Jf(e) {
  var t = xt(e, 1);
  t !== null && et(t, e, 1, -1);
}
function Zu(e) {
  var t = it();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Gr,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = ky.bind(null, X, e)),
    [t.memoizedState, e]
  );
}
function Qr(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = X.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (X.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function eh() {
  return Qe().memoizedState;
}
function Bi(e, t, n, r) {
  var i = it();
  ((X.flags |= e),
    (i.memoizedState = Qr(1 | t, n, void 0, r === void 0 ? null : r)));
}
function Io(e, t, n, r) {
  var i = Qe();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (re !== null) {
    var s = re.memoizedState;
    if (((o = s.destroy), r !== null && jl(r, s.deps))) {
      i.memoizedState = Qr(t, n, o, r);
      return;
    }
  }
  ((X.flags |= e), (i.memoizedState = Qr(1 | t, n, o, r)));
}
function qu(e, t) {
  return Bi(8390656, 8, e, t);
}
function Nl(e, t) {
  return Io(2048, 8, e, t);
}
function th(e, t) {
  return Io(4, 2, e, t);
}
function nh(e, t) {
  return Io(4, 4, e, t);
}
function rh(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function ih(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null),
    Io(4, 4, rh.bind(null, t, e), n)
  );
}
function Tl() {}
function oh(e, t) {
  var n = Qe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && jl(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function sh(e, t) {
  var n = Qe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && jl(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function ah(e, t, n) {
  return yn & 21
    ? (tt(n, t) || ((n = ff()), (X.lanes |= n), (gn |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (Te = !0)), (e.memoizedState = n));
}
function xy(e, t) {
  var n = O;
  ((O = n !== 0 && 4 > n ? n : 4), e(!0));
  var r = xs.transition;
  xs.transition = {};
  try {
    (e(!1), t());
  } finally {
    ((O = n), (xs.transition = r));
  }
}
function lh() {
  return Qe().memoizedState;
}
function wy(e, t, n) {
  var r = Ot(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    uh(e))
  )
    ch(t, n);
  else if (((n = $f(e, t, n, r)), n !== null)) {
    var i = je();
    (et(n, e, r, i), dh(n, t, r));
  }
}
function ky(e, t, n) {
  var r = Ot(e),
    i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (uh(e)) ch(t, i);
  else {
    var o = e.alternate;
    if (
      e.lanes === 0 &&
      (o === null || o.lanes === 0) &&
      ((o = t.lastRenderedReducer), o !== null)
    )
      try {
        var s = t.lastRenderedState,
          a = o(s, n);
        if (((i.hasEagerState = !0), (i.eagerState = a), tt(a, s))) {
          var l = t.interleaved;
          (l === null
            ? ((i.next = i), vl(t))
            : ((i.next = l.next), (l.next = i)),
            (t.interleaved = i));
          return;
        }
      } catch {
      } finally {
      }
    ((n = $f(e, t, i, r)),
      n !== null && ((i = je()), et(n, e, r, i), dh(n, t, r)));
  }
}
function uh(e) {
  var t = e.alternate;
  return e === X || (t !== null && t === X);
}
function ch(e, t) {
  Pr = fo = !0;
  var n = e.pending;
  (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t));
}
function dh(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), il(e, n));
  }
}
var ho = {
    readContext: Ge,
    useCallback: me,
    useContext: me,
    useEffect: me,
    useImperativeHandle: me,
    useInsertionEffect: me,
    useLayoutEffect: me,
    useMemo: me,
    useReducer: me,
    useRef: me,
    useState: me,
    useDebugValue: me,
    useDeferredValue: me,
    useTransition: me,
    useMutableSource: me,
    useSyncExternalStore: me,
    useId: me,
    unstable_isNewReconciler: !1,
  },
  Sy = {
    readContext: Ge,
    useCallback: function (e, t) {
      return ((it().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: Ge,
    useEffect: qu,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        Bi(4194308, 4, rh.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return Bi(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return Bi(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = it();
      return (
        (t = t === void 0 ? null : t),
        (e = e()),
        (n.memoizedState = [e, t]),
        e
      );
    },
    useReducer: function (e, t, n) {
      var r = it();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = wy.bind(null, X, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = it();
      return ((e = { current: e }), (t.memoizedState = e));
    },
    useState: Zu,
    useDebugValue: Tl,
    useDeferredValue: function (e) {
      return (it().memoizedState = e);
    },
    useTransition: function () {
      var e = Zu(!1),
        t = e[0];
      return ((e = xy.bind(null, e[1])), (it().memoizedState = e), [t, e]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = X,
        i = it();
      if (K) {
        if (n === void 0) throw Error(P(407));
        n = n();
      } else {
        if (((n = t()), le === null)) throw Error(P(349));
        yn & 30 || Xf(r, t, n);
      }
      i.memoizedState = n;
      var o = { value: n, getSnapshot: t };
      return (
        (i.queue = o),
        qu(Zf.bind(null, r, o, e), [e]),
        (r.flags |= 2048),
        Qr(9, Yf.bind(null, r, o, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = it(),
        t = le.identifierPrefix;
      if (K) {
        var n = ft,
          r = dt;
        ((n = (r & ~(1 << (32 - Je(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = Kr++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":"));
      } else ((n = vy++), (t = ":" + t + "r" + n.toString(32) + ":"));
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  jy = {
    readContext: Ge,
    useCallback: oh,
    useContext: Ge,
    useEffect: Nl,
    useImperativeHandle: ih,
    useInsertionEffect: th,
    useLayoutEffect: nh,
    useMemo: sh,
    useReducer: ws,
    useRef: eh,
    useState: function () {
      return ws(Gr);
    },
    useDebugValue: Tl,
    useDeferredValue: function (e) {
      var t = Qe();
      return ah(t, re.memoizedState, e);
    },
    useTransition: function () {
      var e = ws(Gr)[0],
        t = Qe().memoizedState;
      return [e, t];
    },
    useMutableSource: Gf,
    useSyncExternalStore: Qf,
    useId: lh,
    unstable_isNewReconciler: !1,
  },
  Cy = {
    readContext: Ge,
    useCallback: oh,
    useContext: Ge,
    useEffect: Nl,
    useImperativeHandle: ih,
    useInsertionEffect: th,
    useLayoutEffect: nh,
    useMemo: sh,
    useReducer: ks,
    useRef: eh,
    useState: function () {
      return ks(Gr);
    },
    useDebugValue: Tl,
    useDeferredValue: function (e) {
      var t = Qe();
      return re === null ? (t.memoizedState = e) : ah(t, re.memoizedState, e);
    },
    useTransition: function () {
      var e = ks(Gr)[0],
        t = Qe().memoizedState;
      return [e, t];
    },
    useMutableSource: Gf,
    useSyncExternalStore: Qf,
    useId: lh,
    unstable_isNewReconciler: !1,
  };
function Ye(e, t) {
  if (e && e.defaultProps) {
    ((t = Y({}, t)), (e = e.defaultProps));
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function ma(e, t, n, r) {
  ((t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : Y({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n));
}
var _o = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? wn(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = je(),
      i = Ot(e),
      o = pt(r, i);
    ((o.payload = t),
      n != null && (o.callback = n),
      (t = zt(e, o, i)),
      t !== null && (et(t, e, i, r), Fi(t, e, i)));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = je(),
      i = Ot(e),
      o = pt(r, i);
    ((o.tag = 1),
      (o.payload = t),
      n != null && (o.callback = n),
      (t = zt(e, o, i)),
      t !== null && (et(t, e, i, r), Fi(t, e, i)));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = je(),
      r = Ot(e),
      i = pt(n, r);
    ((i.tag = 2),
      t != null && (i.callback = t),
      (t = zt(e, i, r)),
      t !== null && (et(t, e, r, n), Fi(t, e, r)));
  },
};
function Ju(e, t, n, r, i, o, s) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, o, s)
      : t.prototype && t.prototype.isPureReactComponent
        ? !Or(n, r) || !Or(i, o)
        : !0
  );
}
function fh(e, t, n) {
  var r = !1,
    i = $t,
    o = t.contextType;
  return (
    typeof o == "object" && o !== null
      ? (o = Ge(o))
      : ((i = Ee(t) ? pn : xe.current),
        (r = t.contextTypes),
        (o = (r = r != null) ? Qn(e, i) : $t)),
    (t = new t(n, o)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = _o),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = i),
      (e.__reactInternalMemoizedMaskedChildContext = o)),
    t
  );
}
function ec(e, t, n, r) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && _o.enqueueReplaceState(t, t.state, null));
}
function ya(e, t, n, r) {
  var i = e.stateNode;
  ((i.props = n), (i.state = e.memoizedState), (i.refs = {}), xl(e));
  var o = t.contextType;
  (typeof o == "object" && o !== null
    ? (i.context = Ge(o))
    : ((o = Ee(t) ? pn : xe.current), (i.context = Qn(e, o))),
    (i.state = e.memoizedState),
    (o = t.getDerivedStateFromProps),
    typeof o == "function" && (ma(e, t, o, n), (i.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function" ||
      (typeof i.UNSAFE_componentWillMount != "function" &&
        typeof i.componentWillMount != "function") ||
      ((t = i.state),
      typeof i.componentWillMount == "function" && i.componentWillMount(),
      typeof i.UNSAFE_componentWillMount == "function" &&
        i.UNSAFE_componentWillMount(),
      t !== i.state && _o.enqueueReplaceState(i, i.state, null),
      uo(e, n, i, r),
      (i.state = e.memoizedState)),
    typeof i.componentDidMount == "function" && (e.flags |= 4194308));
}
function qn(e, t) {
  try {
    var n = "",
      r = t;
    do ((n += qm(r)), (r = r.return));
    while (r);
    var i = n;
  } catch (o) {
    i =
      `
Error generating stack: ` +
      o.message +
      `
` +
      o.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function Ss(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function ga(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var Py = typeof WeakMap == "function" ? WeakMap : Map;
function hh(e, t, n) {
  ((n = pt(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var r = t.value;
  return (
    (n.callback = function () {
      (mo || ((mo = !0), (Ta = r)), ga(e, t));
    }),
    n
  );
}
function ph(e, t, n) {
  ((n = pt(-1, n)), (n.tag = 3));
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    ((n.payload = function () {
      return r(i);
    }),
      (n.callback = function () {
        ga(e, t);
      }));
  }
  var o = e.stateNode;
  return (
    o !== null &&
      typeof o.componentDidCatch == "function" &&
      (n.callback = function () {
        (ga(e, t),
          typeof r != "function" &&
            (Ft === null ? (Ft = new Set([this])) : Ft.add(this)));
        var s = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: s !== null ? s : "",
        });
      }),
    n
  );
}
function tc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Py();
    var i = new Set();
    r.set(t, i);
  } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
  i.has(n) || (i.add(n), (e = Fy.bind(null, e, t, n)), t.then(e, e));
}
function nc(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function rc(e, t, n, r, i) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = i), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = pt(-1, 1)), (t.tag = 2), zt(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var Ny = jt.ReactCurrentOwner,
  Te = !1;
function Se(e, t, n, r) {
  t.child = e === null ? Uf(t, null, n, r) : Yn(t, e.child, n, r);
}
function ic(e, t, n, r, i) {
  n = n.render;
  var o = t.ref;
  return (
    Wn(t, i),
    (r = Cl(e, t, n, r, o, i)),
    (n = Pl()),
    e !== null && !Te
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~i),
        wt(e, t, i))
      : (K && n && fl(t), (t.flags |= 1), Se(e, t, r, i), t.child)
  );
}
function oc(e, t, n, r, i) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" &&
      !Dl(o) &&
      o.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = o), mh(e, t, o, r, i))
      : ((e = Wi(n.type, null, r, t, t.mode, i)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((o = e.child), !(e.lanes & i))) {
    var s = o.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : Or), n(s, r) && e.ref === t.ref)
    )
      return wt(e, t, i);
  }
  return (
    (t.flags |= 1),
    (e = Bt(o, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function mh(e, t, n, r, i) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (Or(o, r) && e.ref === t.ref)
      if (((Te = !1), (t.pendingProps = r = o), (e.lanes & i) !== 0))
        e.flags & 131072 && (Te = !0);
      else return ((t.lanes = e.lanes), wt(e, t, i));
  }
  return va(e, t, n, r, i);
}
function yh(e, t, n) {
  var r = t.pendingProps,
    i = r.children,
    o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        B(In, Re),
        (Re |= n));
    else {
      if (!(n & 1073741824))
        return (
          (e = o !== null ? o.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          B(In, Re),
          (Re |= e),
          null
        );
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = o !== null ? o.baseLanes : n),
        B(In, Re),
        (Re |= r));
    }
  else
    (o !== null ? ((r = o.baseLanes | n), (t.memoizedState = null)) : (r = n),
      B(In, Re),
      (Re |= r));
  return (Se(e, t, i, n), t.child);
}
function gh(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function va(e, t, n, r, i) {
  var o = Ee(n) ? pn : xe.current;
  return (
    (o = Qn(t, o)),
    Wn(t, i),
    (n = Cl(e, t, n, r, o, i)),
    (r = Pl()),
    e !== null && !Te
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~i),
        wt(e, t, i))
      : (K && r && fl(t), (t.flags |= 1), Se(e, t, n, i), t.child)
  );
}
function sc(e, t, n, r, i) {
  if (Ee(n)) {
    var o = !0;
    io(t);
  } else o = !1;
  if ((Wn(t, i), t.stateNode === null))
    (Hi(e, t), fh(t, n, r), ya(t, n, r, i), (r = !0));
  else if (e === null) {
    var s = t.stateNode,
      a = t.memoizedProps;
    s.props = a;
    var l = s.context,
      u = n.contextType;
    typeof u == "object" && u !== null
      ? (u = Ge(u))
      : ((u = Ee(n) ? pn : xe.current), (u = Qn(t, u)));
    var d = n.getDerivedStateFromProps,
      f =
        typeof d == "function" ||
        typeof s.getSnapshotBeforeUpdate == "function";
    (f ||
      (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
        typeof s.componentWillReceiveProps != "function") ||
      ((a !== r || l !== u) && ec(t, s, r, u)),
      (bt = !1));
    var h = t.memoizedState;
    ((s.state = h),
      uo(t, r, s, i),
      (l = t.memoizedState),
      a !== r || h !== l || be.current || bt
        ? (typeof d == "function" && (ma(t, n, d, r), (l = t.memoizedState)),
          (a = bt || Ju(t, n, a, r, h, l, u))
            ? (f ||
                (typeof s.UNSAFE_componentWillMount != "function" &&
                  typeof s.componentWillMount != "function") ||
                (typeof s.componentWillMount == "function" &&
                  s.componentWillMount(),
                typeof s.UNSAFE_componentWillMount == "function" &&
                  s.UNSAFE_componentWillMount()),
              typeof s.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = l)),
          (s.props = r),
          (s.state = l),
          (s.context = u),
          (r = a))
        : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1)));
  } else {
    ((s = t.stateNode),
      Wf(e, t),
      (a = t.memoizedProps),
      (u = t.type === t.elementType ? a : Ye(t.type, a)),
      (s.props = u),
      (f = t.pendingProps),
      (h = s.context),
      (l = n.contextType),
      typeof l == "object" && l !== null
        ? (l = Ge(l))
        : ((l = Ee(n) ? pn : xe.current), (l = Qn(t, l))));
    var y = n.getDerivedStateFromProps;
    ((d =
      typeof y == "function" ||
      typeof s.getSnapshotBeforeUpdate == "function") ||
      (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
        typeof s.componentWillReceiveProps != "function") ||
      ((a !== f || h !== l) && ec(t, s, r, l)),
      (bt = !1),
      (h = t.memoizedState),
      (s.state = h),
      uo(t, r, s, i));
    var x = t.memoizedState;
    a !== f || h !== x || be.current || bt
      ? (typeof y == "function" && (ma(t, n, y, r), (x = t.memoizedState)),
        (u = bt || Ju(t, n, u, r, h, x, l) || !1)
          ? (d ||
              (typeof s.UNSAFE_componentWillUpdate != "function" &&
                typeof s.componentWillUpdate != "function") ||
              (typeof s.componentWillUpdate == "function" &&
                s.componentWillUpdate(r, x, l),
              typeof s.UNSAFE_componentWillUpdate == "function" &&
                s.UNSAFE_componentWillUpdate(r, x, l)),
            typeof s.componentDidUpdate == "function" && (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof s.componentDidUpdate != "function" ||
              (a === e.memoizedProps && h === e.memoizedState) ||
              (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate != "function" ||
              (a === e.memoizedProps && h === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = x)),
        (s.props = r),
        (s.state = x),
        (s.context = l),
        (r = u))
      : (typeof s.componentDidUpdate != "function" ||
          (a === e.memoizedProps && h === e.memoizedState) ||
          (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" ||
          (a === e.memoizedProps && h === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return xa(e, t, n, r, o, i);
}
function xa(e, t, n, r, i, o) {
  gh(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return (i && Wu(t, n, !1), wt(e, t, o));
  ((r = t.stateNode), (Ny.current = t));
  var a =
    s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && s
      ? ((t.child = Yn(t, e.child, null, o)), (t.child = Yn(t, null, a, o)))
      : Se(e, t, a, o),
    (t.memoizedState = r.state),
    i && Wu(t, n, !0),
    t.child
  );
}
function vh(e) {
  var t = e.stateNode;
  (t.pendingContext
    ? $u(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && $u(e, t.context, !1),
    wl(e, t.containerInfo));
}
function ac(e, t, n, r, i) {
  return (Xn(), pl(i), (t.flags |= 256), Se(e, t, n, r), t.child);
}
var wa = { dehydrated: null, treeContext: null, retryLane: 0 };
function ka(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function xh(e, t, n) {
  var r = t.pendingProps,
    i = G.current,
    o = !1,
    s = (t.flags & 128) !== 0,
    a;
  if (
    ((a = s) ||
      (a = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
    a
      ? ((o = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (i |= 1),
    B(G, i & 1),
    e === null)
  )
    return (
      ha(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((s = r.children),
          (e = r.fallback),
          o
            ? ((r = t.mode),
              (o = t.child),
              (s = { mode: "hidden", children: s }),
              !(r & 1) && o !== null
                ? ((o.childLanes = 0), (o.pendingProps = s))
                : (o = Oo(s, r, 0, null)),
              (e = fn(e, r, n, null)),
              (o.return = t),
              (e.return = t),
              (o.sibling = e),
              (t.child = o),
              (t.child.memoizedState = ka(n)),
              (t.memoizedState = wa),
              e)
            : bl(t, s))
    );
  if (((i = e.memoizedState), i !== null && ((a = i.dehydrated), a !== null)))
    return Ty(e, t, s, r, a, i, n);
  if (o) {
    ((o = r.fallback), (s = t.mode), (i = e.child), (a = i.sibling));
    var l = { mode: "hidden", children: r.children };
    return (
      !(s & 1) && t.child !== i
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = l),
          (t.deletions = null))
        : ((r = Bt(i, l)), (r.subtreeFlags = i.subtreeFlags & 14680064)),
      a !== null ? (o = Bt(a, o)) : ((o = fn(o, s, n, null)), (o.flags |= 2)),
      (o.return = t),
      (r.return = t),
      (r.sibling = o),
      (t.child = r),
      (r = o),
      (o = t.child),
      (s = e.child.memoizedState),
      (s =
        s === null
          ? ka(n)
          : {
              baseLanes: s.baseLanes | n,
              cachePool: null,
              transitions: s.transitions,
            }),
      (o.memoizedState = s),
      (o.childLanes = e.childLanes & ~n),
      (t.memoizedState = wa),
      r
    );
  }
  return (
    (o = e.child),
    (e = o.sibling),
    (r = Bt(o, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function bl(e, t) {
  return (
    (t = Oo({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Ni(e, t, n, r) {
  return (
    r !== null && pl(r),
    Yn(t, e.child, null, n),
    (e = bl(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function Ty(e, t, n, r, i, o, s) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = Ss(Error(P(422)))), Ni(e, t, s, r))
      : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((o = r.fallback),
          (i = t.mode),
          (r = Oo({ mode: "visible", children: r.children }, i, 0, null)),
          (o = fn(o, i, s, null)),
          (o.flags |= 2),
          (r.return = t),
          (o.return = t),
          (r.sibling = o),
          (t.child = r),
          t.mode & 1 && Yn(t, e.child, null, s),
          (t.child.memoizedState = ka(s)),
          (t.memoizedState = wa),
          o);
  if (!(t.mode & 1)) return Ni(e, t, s, null);
  if (i.data === "$!") {
    if (((r = i.nextSibling && i.nextSibling.dataset), r)) var a = r.dgst;
    return (
      (r = a),
      (o = Error(P(419))),
      (r = Ss(o, r, void 0)),
      Ni(e, t, s, r)
    );
  }
  if (((a = (s & e.childLanes) !== 0), Te || a)) {
    if (((r = le), r !== null)) {
      switch (s & -s) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      ((i = i & (r.suspendedLanes | s) ? 0 : i),
        i !== 0 &&
          i !== o.retryLane &&
          ((o.retryLane = i), xt(e, i), et(r, e, i, -1)));
    }
    return (Al(), (r = Ss(Error(P(421)))), Ni(e, t, s, r));
  }
  return i.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = Oy.bind(null, e)),
      (i._reactRetry = t),
      null)
    : ((e = o.treeContext),
      (Ae = _t(i.nextSibling)),
      (De = t),
      (K = !0),
      (qe = null),
      e !== null &&
        ((Ue[$e++] = dt),
        (Ue[$e++] = ft),
        (Ue[$e++] = mn),
        (dt = e.id),
        (ft = e.overflow),
        (mn = t)),
      (t = bl(t, r.children)),
      (t.flags |= 4096),
      t);
}
function lc(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  (r !== null && (r.lanes |= t), pa(e.return, t, n));
}
function js(e, t, n, r, i) {
  var o = e.memoizedState;
  o === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i,
      })
    : ((o.isBackwards = t),
      (o.rendering = null),
      (o.renderingStartTime = 0),
      (o.last = r),
      (o.tail = n),
      (o.tailMode = i));
}
function wh(e, t, n) {
  var r = t.pendingProps,
    i = r.revealOrder,
    o = r.tail;
  if ((Se(e, t, r.children, n), (r = G.current), r & 2))
    ((r = (r & 1) | 2), (t.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && lc(e, n, t);
        else if (e.tag === 19) lc(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    r &= 1;
  }
  if ((B(G, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; )
          ((e = n.alternate),
            e !== null && co(e) === null && (i = n),
            (n = n.sibling));
        ((n = i),
          n === null
            ? ((i = t.child), (t.child = null))
            : ((i = n.sibling), (n.sibling = null)),
          js(t, !1, i, n, o));
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (((e = i.alternate), e !== null && co(e) === null)) {
            t.child = i;
            break;
          }
          ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
        }
        js(t, !0, n, null, o);
        break;
      case "together":
        js(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Hi(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function wt(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (gn |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(P(153));
  if (t.child !== null) {
    for (
      e = t.child, n = Bt(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;
    )
      ((e = e.sibling),
        (n = n.sibling = Bt(e, e.pendingProps)),
        (n.return = t));
    n.sibling = null;
  }
  return t.child;
}
function by(e, t, n) {
  switch (t.tag) {
    case 3:
      (vh(t), Xn());
      break;
    case 5:
      Kf(t);
      break;
    case 1:
      Ee(t.type) && io(t);
      break;
    case 4:
      wl(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        i = t.memoizedProps.value;
      (B(ao, r._currentValue), (r._currentValue = i));
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (B(G, G.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
            ? xh(e, t, n)
            : (B(G, G.current & 1),
              (e = wt(e, t, n)),
              e !== null ? e.sibling : null);
      B(G, G.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return wh(e, t, n);
        t.flags |= 128;
      }
      if (
        ((i = t.memoizedState),
        i !== null &&
          ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
        B(G, G.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((t.lanes = 0), yh(e, t, n));
  }
  return wt(e, t, n);
}
var kh, Sa, Sh, jh;
kh = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
};
Sa = function () {};
Sh = function (e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    ((e = t.stateNode), un(at.current));
    var o = null;
    switch (n) {
      case "input":
        ((i = $s(e, i)), (r = $s(e, r)), (o = []));
        break;
      case "select":
        ((i = Y({}, i, { value: void 0 })),
          (r = Y({}, r, { value: void 0 })),
          (o = []));
        break;
      case "textarea":
        ((i = Gs(e, i)), (r = Gs(e, r)), (o = []));
        break;
      default:
        typeof i.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = no);
    }
    Xs(n, r);
    var s;
    n = null;
    for (u in i)
      if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
        if (u === "style") {
          var a = i[u];
          for (s in a) a.hasOwnProperty(s) && (n || (n = {}), (n[s] = ""));
        } else
          u !== "dangerouslySetInnerHTML" &&
            u !== "children" &&
            u !== "suppressContentEditableWarning" &&
            u !== "suppressHydrationWarning" &&
            u !== "autoFocus" &&
            (Rr.hasOwnProperty(u)
              ? o || (o = [])
              : (o = o || []).push(u, null));
    for (u in r) {
      var l = r[u];
      if (
        ((a = i != null ? i[u] : void 0),
        r.hasOwnProperty(u) && l !== a && (l != null || a != null))
      )
        if (u === "style")
          if (a) {
            for (s in a)
              !a.hasOwnProperty(s) ||
                (l && l.hasOwnProperty(s)) ||
                (n || (n = {}), (n[s] = ""));
            for (s in l)
              l.hasOwnProperty(s) &&
                a[s] !== l[s] &&
                (n || (n = {}), (n[s] = l[s]));
          } else (n || (o || (o = []), o.push(u, n)), (n = l));
        else
          u === "dangerouslySetInnerHTML"
            ? ((l = l ? l.__html : void 0),
              (a = a ? a.__html : void 0),
              l != null && a !== l && (o = o || []).push(u, l))
            : u === "children"
              ? (typeof l != "string" && typeof l != "number") ||
                (o = o || []).push(u, "" + l)
              : u !== "suppressContentEditableWarning" &&
                u !== "suppressHydrationWarning" &&
                (Rr.hasOwnProperty(u)
                  ? (l != null && u === "onScroll" && U("scroll", e),
                    o || a === l || (o = []))
                  : (o = o || []).push(u, l));
    }
    n && (o = o || []).push("style", n);
    var u = o;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
jh = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function dr(e, t) {
  if (!K)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          (t.alternate !== null && (n = t), (t = t.sibling));
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          (n.alternate !== null && (r = n), (n = n.sibling));
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function ye(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var i = e.child; i !== null; )
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags & 14680064),
        (r |= i.flags & 14680064),
        (i.return = e),
        (i = i.sibling));
  else
    for (i = e.child; i !== null; )
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags),
        (r |= i.flags),
        (i.return = e),
        (i = i.sibling));
  return ((e.subtreeFlags |= r), (e.childLanes = n), t);
}
function Ey(e, t, n) {
  var r = t.pendingProps;
  switch ((hl(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return (ye(t), null);
    case 1:
      return (Ee(t.type) && ro(), ye(t), null);
    case 3:
      return (
        (r = t.stateNode),
        Zn(),
        $(be),
        $(xe),
        Sl(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Ci(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), qe !== null && (Ma(qe), (qe = null)))),
        Sa(e, t),
        ye(t),
        null
      );
    case 5:
      kl(t);
      var i = un(Wr.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        (Sh(e, t, n, r, i),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(P(166));
          return (ye(t), null);
        }
        if (((e = un(at.current)), Ci(t))) {
          ((r = t.stateNode), (n = t.type));
          var o = t.memoizedProps;
          switch (((r[ot] = t), (r[Ur] = o), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              (U("cancel", r), U("close", r));
              break;
            case "iframe":
            case "object":
            case "embed":
              U("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < vr.length; i++) U(vr[i], r);
              break;
            case "source":
              U("error", r);
              break;
            case "img":
            case "image":
            case "link":
              (U("error", r), U("load", r));
              break;
            case "details":
              U("toggle", r);
              break;
            case "input":
              (gu(r, o), U("invalid", r));
              break;
            case "select":
              ((r._wrapperState = { wasMultiple: !!o.multiple }),
                U("invalid", r));
              break;
            case "textarea":
              (xu(r, o), U("invalid", r));
          }
          (Xs(n, o), (i = null));
          for (var s in o)
            if (o.hasOwnProperty(s)) {
              var a = o[s];
              s === "children"
                ? typeof a == "string"
                  ? r.textContent !== a &&
                    (o.suppressHydrationWarning !== !0 &&
                      ji(r.textContent, a, e),
                    (i = ["children", a]))
                  : typeof a == "number" &&
                    r.textContent !== "" + a &&
                    (o.suppressHydrationWarning !== !0 &&
                      ji(r.textContent, a, e),
                    (i = ["children", "" + a]))
                : Rr.hasOwnProperty(s) &&
                  a != null &&
                  s === "onScroll" &&
                  U("scroll", r);
            }
          switch (n) {
            case "input":
              (mi(r), vu(r, o, !0));
              break;
            case "textarea":
              (mi(r), wu(r));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = no);
          }
          ((r = i), (t.updateQueue = r), r !== null && (t.flags |= 4));
        } else {
          ((s = i.nodeType === 9 ? i : i.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = Yd(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = s.createElement("div")),
                  (e.innerHTML = "<script><\/script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                  ? (e = s.createElement(n, { is: r.is }))
                  : ((e = s.createElement(n)),
                    n === "select" &&
                      ((s = e),
                      r.multiple
                        ? (s.multiple = !0)
                        : r.size && (s.size = r.size)))
              : (e = s.createElementNS(e, n)),
            (e[ot] = t),
            (e[Ur] = r),
            kh(e, t, !1, !1),
            (t.stateNode = e));
          e: {
            switch (((s = Ys(n, r)), n)) {
              case "dialog":
                (U("cancel", e), U("close", e), (i = r));
                break;
              case "iframe":
              case "object":
              case "embed":
                (U("load", e), (i = r));
                break;
              case "video":
              case "audio":
                for (i = 0; i < vr.length; i++) U(vr[i], e);
                i = r;
                break;
              case "source":
                (U("error", e), (i = r));
                break;
              case "img":
              case "image":
              case "link":
                (U("error", e), U("load", e), (i = r));
                break;
              case "details":
                (U("toggle", e), (i = r));
                break;
              case "input":
                (gu(e, r), (i = $s(e, r)), U("invalid", e));
                break;
              case "option":
                i = r;
                break;
              case "select":
                ((e._wrapperState = { wasMultiple: !!r.multiple }),
                  (i = Y({}, r, { value: void 0 })),
                  U("invalid", e));
                break;
              case "textarea":
                (xu(e, r), (i = Gs(e, r)), U("invalid", e));
                break;
              default:
                i = r;
            }
            (Xs(n, i), (a = i));
            for (o in a)
              if (a.hasOwnProperty(o)) {
                var l = a[o];
                o === "style"
                  ? Jd(e, l)
                  : o === "dangerouslySetInnerHTML"
                    ? ((l = l ? l.__html : void 0), l != null && Zd(e, l))
                    : o === "children"
                      ? typeof l == "string"
                        ? (n !== "textarea" || l !== "") && Ar(e, l)
                        : typeof l == "number" && Ar(e, "" + l)
                      : o !== "suppressContentEditableWarning" &&
                        o !== "suppressHydrationWarning" &&
                        o !== "autoFocus" &&
                        (Rr.hasOwnProperty(o)
                          ? l != null && o === "onScroll" && U("scroll", e)
                          : l != null && qa(e, o, l, s));
              }
            switch (n) {
              case "input":
                (mi(e), vu(e, r, !1));
                break;
              case "textarea":
                (mi(e), wu(e));
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Ut(r.value));
                break;
              case "select":
                ((e.multiple = !!r.multiple),
                  (o = r.value),
                  o != null
                    ? Bn(e, !!r.multiple, o, !1)
                    : r.defaultValue != null &&
                      Bn(e, !!r.multiple, r.defaultValue, !0));
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = no);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return (ye(t), null);
    case 6:
      if (e && t.stateNode != null) jh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(P(166));
        if (((n = un(Wr.current)), un(at.current), Ci(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[ot] = t),
            (o = r.nodeValue !== n) && ((e = De), e !== null))
          )
            switch (e.tag) {
              case 3:
                ji(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  ji(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          o && (t.flags |= 4);
        } else
          ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[ot] = t),
            (t.stateNode = r));
      }
      return (ye(t), null);
    case 13:
      if (
        ($(G),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (K && Ae !== null && t.mode & 1 && !(t.flags & 128))
          (Bf(), Xn(), (t.flags |= 98560), (o = !1));
        else if (((o = Ci(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!o) throw Error(P(318));
            if (
              ((o = t.memoizedState),
              (o = o !== null ? o.dehydrated : null),
              !o)
            )
              throw Error(P(317));
            o[ot] = t;
          } else
            (Xn(),
              !(t.flags & 128) && (t.memoizedState = null),
              (t.flags |= 4));
          (ye(t), (o = !1));
        } else (qe !== null && (Ma(qe), (qe = null)), (o = !0));
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || G.current & 1 ? ie === 0 && (ie = 3) : Al())),
          t.updateQueue !== null && (t.flags |= 4),
          ye(t),
          null);
    case 4:
      return (
        Zn(),
        Sa(e, t),
        e === null && Br(t.stateNode.containerInfo),
        ye(t),
        null
      );
    case 10:
      return (gl(t.type._context), ye(t), null);
    case 17:
      return (Ee(t.type) && ro(), ye(t), null);
    case 19:
      if (($(G), (o = t.memoizedState), o === null)) return (ye(t), null);
      if (((r = (t.flags & 128) !== 0), (s = o.rendering), s === null))
        if (r) dr(o, !1);
        else {
          if (ie !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((s = co(e)), s !== null)) {
                for (
                  t.flags |= 128,
                    dr(o, !1),
                    r = s.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;
                )
                  ((o = n),
                    (e = r),
                    (o.flags &= 14680066),
                    (s = o.alternate),
                    s === null
                      ? ((o.childLanes = 0),
                        (o.lanes = e),
                        (o.child = null),
                        (o.subtreeFlags = 0),
                        (o.memoizedProps = null),
                        (o.memoizedState = null),
                        (o.updateQueue = null),
                        (o.dependencies = null),
                        (o.stateNode = null))
                      : ((o.childLanes = s.childLanes),
                        (o.lanes = s.lanes),
                        (o.child = s.child),
                        (o.subtreeFlags = 0),
                        (o.deletions = null),
                        (o.memoizedProps = s.memoizedProps),
                        (o.memoizedState = s.memoizedState),
                        (o.updateQueue = s.updateQueue),
                        (o.type = s.type),
                        (e = s.dependencies),
                        (o.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling));
                return (B(G, (G.current & 1) | 2), t.child);
              }
              e = e.sibling;
            }
          o.tail !== null &&
            J() > Jn &&
            ((t.flags |= 128), (r = !0), dr(o, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = co(s)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              dr(o, !0),
              o.tail === null && o.tailMode === "hidden" && !s.alternate && !K)
            )
              return (ye(t), null);
          } else
            2 * J() - o.renderingStartTime > Jn &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), dr(o, !1), (t.lanes = 4194304));
        o.isBackwards
          ? ((s.sibling = t.child), (t.child = s))
          : ((n = o.last),
            n !== null ? (n.sibling = s) : (t.child = s),
            (o.last = s));
      }
      return o.tail !== null
        ? ((t = o.tail),
          (o.rendering = t),
          (o.tail = t.sibling),
          (o.renderingStartTime = J()),
          (t.sibling = null),
          (n = G.current),
          B(G, r ? (n & 1) | 2 : n & 1),
          t)
        : (ye(t), null);
    case 22:
    case 23:
      return (
        Rl(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? Re & 1073741824 && (ye(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : ye(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(P(156, t.tag));
}
function My(e, t) {
  switch ((hl(t), t.tag)) {
    case 1:
      return (
        Ee(t.type) && ro(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Zn(),
        $(be),
        $(xe),
        Sl(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return (kl(t), null);
    case 13:
      if (($(G), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(P(340));
        Xn();
      }
      return (
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return ($(G), null);
    case 4:
      return (Zn(), null);
    case 10:
      return (gl(t.type._context), null);
    case 22:
    case 23:
      return (Rl(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var Ti = !1,
  ve = !1,
  Vy = typeof WeakSet == "function" ? WeakSet : Set,
  M = null;
function Dn(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        Z(e, t, r);
      }
    else n.current = null;
}
function ja(e, t, n) {
  try {
    n();
  } catch (r) {
    Z(e, t, r);
  }
}
var uc = !1;
function Ly(e, t) {
  if (((sa = Ji), (e = bf()), dl(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var i = r.anchorOffset,
            o = r.focusNode;
          r = r.focusOffset;
          try {
            (n.nodeType, o.nodeType);
          } catch {
            n = null;
            break e;
          }
          var s = 0,
            a = -1,
            l = -1,
            u = 0,
            d = 0,
            f = e,
            h = null;
          t: for (;;) {
            for (
              var y;
              f !== n || (i !== 0 && f.nodeType !== 3) || (a = s + i),
                f !== o || (r !== 0 && f.nodeType !== 3) || (l = s + r),
                f.nodeType === 3 && (s += f.nodeValue.length),
                (y = f.firstChild) !== null;
            )
              ((h = f), (f = y));
            for (;;) {
              if (f === e) break t;
              if (
                (h === n && ++u === i && (a = s),
                h === o && ++d === r && (l = s),
                (y = f.nextSibling) !== null)
              )
                break;
              ((f = h), (h = f.parentNode));
            }
            f = y;
          }
          n = a === -1 || l === -1 ? null : { start: a, end: l };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (aa = { focusedElem: e, selectionRange: n }, Ji = !1, M = t; M !== null; )
    if (((t = M), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = t), (M = e));
    else
      for (; M !== null; ) {
        t = M;
        try {
          var x = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (x !== null) {
                  var v = x.memoizedProps,
                    C = x.memoizedState,
                    g = t.stateNode,
                    p = g.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? v : Ye(t.type, v),
                      C,
                    );
                  g.__reactInternalSnapshotBeforeUpdate = p;
                }
                break;
              case 3:
                var m = t.stateNode.containerInfo;
                m.nodeType === 1
                  ? (m.textContent = "")
                  : m.nodeType === 9 &&
                    m.documentElement &&
                    m.removeChild(m.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(P(163));
            }
        } catch (w) {
          Z(t, t.return, w);
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), (M = e));
          break;
        }
        M = t.return;
      }
  return ((x = uc), (uc = !1), x);
}
function Nr(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var i = (r = r.next);
    do {
      if ((i.tag & e) === e) {
        var o = i.destroy;
        ((i.destroy = void 0), o !== void 0 && ja(t, n, o));
      }
      i = i.next;
    } while (i !== r);
  }
}
function zo(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Ca(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function Ch(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), Ch(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[ot], delete t[Ur], delete t[ca], delete t[py], delete t[my])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function Ph(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function cc(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || Ph(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Pa(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = no)));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Pa(e, t, n), e = e.sibling; e !== null; )
      (Pa(e, t, n), (e = e.sibling));
}
function Na(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Na(e, t, n), e = e.sibling; e !== null; )
      (Na(e, t, n), (e = e.sibling));
}
var ce = null,
  Ze = !1;
function Pt(e, t, n) {
  for (n = n.child; n !== null; ) (Nh(e, t, n), (n = n.sibling));
}
function Nh(e, t, n) {
  if (st && typeof st.onCommitFiberUnmount == "function")
    try {
      st.onCommitFiberUnmount(Mo, n);
    } catch {}
  switch (n.tag) {
    case 5:
      ve || Dn(n, t);
    case 6:
      var r = ce,
        i = Ze;
      ((ce = null),
        Pt(e, t, n),
        (ce = r),
        (Ze = i),
        ce !== null &&
          (Ze
            ? ((e = ce),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : ce.removeChild(n.stateNode)));
      break;
    case 18:
      ce !== null &&
        (Ze
          ? ((e = ce),
            (n = n.stateNode),
            e.nodeType === 8
              ? ys(e.parentNode, n)
              : e.nodeType === 1 && ys(e, n),
            zr(e))
          : ys(ce, n.stateNode));
      break;
    case 4:
      ((r = ce),
        (i = Ze),
        (ce = n.stateNode.containerInfo),
        (Ze = !0),
        Pt(e, t, n),
        (ce = r),
        (Ze = i));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !ve &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        i = r = r.next;
        do {
          var o = i,
            s = o.destroy;
          ((o = o.tag),
            s !== void 0 && (o & 2 || o & 4) && ja(n, t, s),
            (i = i.next));
        } while (i !== r);
      }
      Pt(e, t, n);
      break;
    case 1:
      if (
        !ve &&
        (Dn(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          ((r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount());
        } catch (a) {
          Z(n, t, a);
        }
      Pt(e, t, n);
      break;
    case 21:
      Pt(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((ve = (r = ve) || n.memoizedState !== null), Pt(e, t, n), (ve = r))
        : Pt(e, t, n);
      break;
    default:
      Pt(e, t, n);
  }
}
function dc(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    (n === null && (n = e.stateNode = new Vy()),
      t.forEach(function (r) {
        var i = By.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      }));
  }
}
function Xe(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var o = e,
          s = t,
          a = s;
        e: for (; a !== null; ) {
          switch (a.tag) {
            case 5:
              ((ce = a.stateNode), (Ze = !1));
              break e;
            case 3:
              ((ce = a.stateNode.containerInfo), (Ze = !0));
              break e;
            case 4:
              ((ce = a.stateNode.containerInfo), (Ze = !0));
              break e;
          }
          a = a.return;
        }
        if (ce === null) throw Error(P(160));
        (Nh(o, s, i), (ce = null), (Ze = !1));
        var l = i.alternate;
        (l !== null && (l.return = null), (i.return = null));
      } catch (u) {
        Z(i, t, u);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) (Th(t, e), (t = t.sibling));
}
function Th(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((Xe(t, e), rt(e), r & 4)) {
        try {
          (Nr(3, e, e.return), zo(3, e));
        } catch (v) {
          Z(e, e.return, v);
        }
        try {
          Nr(5, e, e.return);
        } catch (v) {
          Z(e, e.return, v);
        }
      }
      break;
    case 1:
      (Xe(t, e), rt(e), r & 512 && n !== null && Dn(n, n.return));
      break;
    case 5:
      if (
        (Xe(t, e),
        rt(e),
        r & 512 && n !== null && Dn(n, n.return),
        e.flags & 32)
      ) {
        var i = e.stateNode;
        try {
          Ar(i, "");
        } catch (v) {
          Z(e, e.return, v);
        }
      }
      if (r & 4 && ((i = e.stateNode), i != null)) {
        var o = e.memoizedProps,
          s = n !== null ? n.memoizedProps : o,
          a = e.type,
          l = e.updateQueue;
        if (((e.updateQueue = null), l !== null))
          try {
            (a === "input" && o.type === "radio" && o.name != null && Qd(i, o),
              Ys(a, s));
            var u = Ys(a, o);
            for (s = 0; s < l.length; s += 2) {
              var d = l[s],
                f = l[s + 1];
              d === "style"
                ? Jd(i, f)
                : d === "dangerouslySetInnerHTML"
                  ? Zd(i, f)
                  : d === "children"
                    ? Ar(i, f)
                    : qa(i, d, f, u);
            }
            switch (a) {
              case "input":
                Ws(i, o);
                break;
              case "textarea":
                Xd(i, o);
                break;
              case "select":
                var h = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!o.multiple;
                var y = o.value;
                y != null
                  ? Bn(i, !!o.multiple, y, !1)
                  : h !== !!o.multiple &&
                    (o.defaultValue != null
                      ? Bn(i, !!o.multiple, o.defaultValue, !0)
                      : Bn(i, !!o.multiple, o.multiple ? [] : "", !1));
            }
            i[Ur] = o;
          } catch (v) {
            Z(e, e.return, v);
          }
      }
      break;
    case 6:
      if ((Xe(t, e), rt(e), r & 4)) {
        if (e.stateNode === null) throw Error(P(162));
        ((i = e.stateNode), (o = e.memoizedProps));
        try {
          i.nodeValue = o;
        } catch (v) {
          Z(e, e.return, v);
        }
      }
      break;
    case 3:
      if (
        (Xe(t, e), rt(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          zr(t.containerInfo);
        } catch (v) {
          Z(e, e.return, v);
        }
      break;
    case 4:
      (Xe(t, e), rt(e));
      break;
    case 13:
      (Xe(t, e),
        rt(e),
        (i = e.child),
        i.flags & 8192 &&
          ((o = i.memoizedState !== null),
          (i.stateNode.isHidden = o),
          !o ||
            (i.alternate !== null && i.alternate.memoizedState !== null) ||
            (Vl = J())),
        r & 4 && dc(e));
      break;
    case 22:
      if (
        ((d = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((ve = (u = ve) || d), Xe(t, e), (ve = u)) : Xe(t, e),
        rt(e),
        r & 8192)
      ) {
        if (
          ((u = e.memoizedState !== null),
          (e.stateNode.isHidden = u) && !d && e.mode & 1)
        )
          for (M = e, d = e.child; d !== null; ) {
            for (f = M = d; M !== null; ) {
              switch (((h = M), (y = h.child), h.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Nr(4, h, h.return);
                  break;
                case 1:
                  Dn(h, h.return);
                  var x = h.stateNode;
                  if (typeof x.componentWillUnmount == "function") {
                    ((r = h), (n = h.return));
                    try {
                      ((t = r),
                        (x.props = t.memoizedProps),
                        (x.state = t.memoizedState),
                        x.componentWillUnmount());
                    } catch (v) {
                      Z(r, n, v);
                    }
                  }
                  break;
                case 5:
                  Dn(h, h.return);
                  break;
                case 22:
                  if (h.memoizedState !== null) {
                    hc(f);
                    continue;
                  }
              }
              y !== null ? ((y.return = h), (M = y)) : hc(f);
            }
            d = d.sibling;
          }
        e: for (d = null, f = e; ; ) {
          if (f.tag === 5) {
            if (d === null) {
              d = f;
              try {
                ((i = f.stateNode),
                  u
                    ? ((o = i.style),
                      typeof o.setProperty == "function"
                        ? o.setProperty("display", "none", "important")
                        : (o.display = "none"))
                    : ((a = f.stateNode),
                      (l = f.memoizedProps.style),
                      (s =
                        l != null && l.hasOwnProperty("display")
                          ? l.display
                          : null),
                      (a.style.display = qd("display", s))));
              } catch (v) {
                Z(e, e.return, v);
              }
            }
          } else if (f.tag === 6) {
            if (d === null)
              try {
                f.stateNode.nodeValue = u ? "" : f.memoizedProps;
              } catch (v) {
                Z(e, e.return, v);
              }
          } else if (
            ((f.tag !== 22 && f.tag !== 23) ||
              f.memoizedState === null ||
              f === e) &&
            f.child !== null
          ) {
            ((f.child.return = f), (f = f.child));
            continue;
          }
          if (f === e) break e;
          for (; f.sibling === null; ) {
            if (f.return === null || f.return === e) break e;
            (d === f && (d = null), (f = f.return));
          }
          (d === f && (d = null),
            (f.sibling.return = f.return),
            (f = f.sibling));
        }
      }
      break;
    case 19:
      (Xe(t, e), rt(e), r & 4 && dc(e));
      break;
    case 21:
      break;
    default:
      (Xe(t, e), rt(e));
  }
}
function rt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Ph(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(P(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (Ar(i, ""), (r.flags &= -33));
          var o = cc(e);
          Na(e, o, i);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo,
            a = cc(e);
          Pa(e, a, s);
          break;
        default:
          throw Error(P(161));
      }
    } catch (l) {
      Z(e, e.return, l);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Ry(e, t, n) {
  ((M = e), bh(e));
}
function bh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; M !== null; ) {
    var i = M,
      o = i.child;
    if (i.tag === 22 && r) {
      var s = i.memoizedState !== null || Ti;
      if (!s) {
        var a = i.alternate,
          l = (a !== null && a.memoizedState !== null) || ve;
        a = Ti;
        var u = ve;
        if (((Ti = s), (ve = l) && !u))
          for (M = i; M !== null; )
            ((s = M),
              (l = s.child),
              s.tag === 22 && s.memoizedState !== null
                ? pc(i)
                : l !== null
                  ? ((l.return = s), (M = l))
                  : pc(i));
        for (; o !== null; ) ((M = o), bh(o), (o = o.sibling));
        ((M = i), (Ti = a), (ve = u));
      }
      fc(e);
    } else
      i.subtreeFlags & 8772 && o !== null ? ((o.return = i), (M = o)) : fc(e);
  }
}
function fc(e) {
  for (; M !== null; ) {
    var t = M;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ve || zo(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !ve)
                if (n === null) r.componentDidMount();
                else {
                  var i =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : Ye(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    i,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var o = t.updateQueue;
              o !== null && Yu(t, o, r);
              break;
            case 3:
              var s = t.updateQueue;
              if (s !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Yu(t, s, n);
              }
              break;
            case 5:
              var a = t.stateNode;
              if (n === null && t.flags & 4) {
                n = a;
                var l = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    l.autoFocus && n.focus();
                    break;
                  case "img":
                    l.src && (n.src = l.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var u = t.alternate;
                if (u !== null) {
                  var d = u.memoizedState;
                  if (d !== null) {
                    var f = d.dehydrated;
                    f !== null && zr(f);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(P(163));
          }
        ve || (t.flags & 512 && Ca(t));
      } catch (h) {
        Z(t, t.return, h);
      }
    }
    if (t === e) {
      M = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      ((n.return = t.return), (M = n));
      break;
    }
    M = t.return;
  }
}
function hc(e) {
  for (; M !== null; ) {
    var t = M;
    if (t === e) {
      M = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      ((n.return = t.return), (M = n));
      break;
    }
    M = t.return;
  }
}
function pc(e) {
  for (; M !== null; ) {
    var t = M;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            zo(4, t);
          } catch (l) {
            Z(t, n, l);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (l) {
              Z(t, i, l);
            }
          }
          var o = t.return;
          try {
            Ca(t);
          } catch (l) {
            Z(t, o, l);
          }
          break;
        case 5:
          var s = t.return;
          try {
            Ca(t);
          } catch (l) {
            Z(t, s, l);
          }
      }
    } catch (l) {
      Z(t, t.return, l);
    }
    if (t === e) {
      M = null;
      break;
    }
    var a = t.sibling;
    if (a !== null) {
      ((a.return = t.return), (M = a));
      break;
    }
    M = t.return;
  }
}
var Ay = Math.ceil,
  po = jt.ReactCurrentDispatcher,
  El = jt.ReactCurrentOwner,
  Ke = jt.ReactCurrentBatchConfig,
  F = 0,
  le = null,
  ne = null,
  he = 0,
  Re = 0,
  In = Qt(0),
  ie = 0,
  Xr = null,
  gn = 0,
  Fo = 0,
  Ml = 0,
  Tr = null,
  Ne = null,
  Vl = 0,
  Jn = 1 / 0,
  ut = null,
  mo = !1,
  Ta = null,
  Ft = null,
  bi = !1,
  Rt = null,
  yo = 0,
  br = 0,
  ba = null,
  Ui = -1,
  $i = 0;
function je() {
  return F & 6 ? J() : Ui !== -1 ? Ui : (Ui = J());
}
function Ot(e) {
  return e.mode & 1
    ? F & 2 && he !== 0
      ? he & -he
      : gy.transition !== null
        ? ($i === 0 && ($i = ff()), $i)
        : ((e = O),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : xf(e.type))),
          e)
    : 1;
}
function et(e, t, n, r) {
  if (50 < br) throw ((br = 0), (ba = null), Error(P(185)));
  (ri(e, n, r),
    (!(F & 2) || e !== le) &&
      (e === le && (!(F & 2) && (Fo |= n), ie === 4 && Vt(e, he)),
      Me(e, r),
      n === 1 && F === 0 && !(t.mode & 1) && ((Jn = J() + 500), Do && Xt())));
}
function Me(e, t) {
  var n = e.callbackNode;
  g0(e, t);
  var r = qi(e, e === le ? he : 0);
  if (r === 0)
    (n !== null && ju(n), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && ju(n), t === 1))
      (e.tag === 0 ? yy(mc.bind(null, e)) : zf(mc.bind(null, e)),
        fy(function () {
          !(F & 6) && Xt();
        }),
        (n = null));
    else {
      switch (hf(r)) {
        case 1:
          n = rl;
          break;
        case 4:
          n = cf;
          break;
        case 16:
          n = Zi;
          break;
        case 536870912:
          n = df;
          break;
        default:
          n = Zi;
      }
      n = Ih(n, Eh.bind(null, e));
    }
    ((e.callbackPriority = t), (e.callbackNode = n));
  }
}
function Eh(e, t) {
  if (((Ui = -1), ($i = 0), F & 6)) throw Error(P(327));
  var n = e.callbackNode;
  if (Kn() && e.callbackNode !== n) return null;
  var r = qi(e, e === le ? he : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = go(e, r);
  else {
    t = r;
    var i = F;
    F |= 2;
    var o = Vh();
    (le !== e || he !== t) && ((ut = null), (Jn = J() + 500), dn(e, t));
    do
      try {
        _y();
        break;
      } catch (a) {
        Mh(e, a);
      }
    while (!0);
    (yl(),
      (po.current = o),
      (F = i),
      ne !== null ? (t = 0) : ((le = null), (he = 0), (t = ie)));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((i = ta(e)), i !== 0 && ((r = i), (t = Ea(e, i)))), t === 1)
    )
      throw ((n = Xr), dn(e, 0), Vt(e, r), Me(e, J()), n);
    if (t === 6) Vt(e, r);
    else {
      if (
        ((i = e.current.alternate),
        !(r & 30) &&
          !Dy(i) &&
          ((t = go(e, r)),
          t === 2 && ((o = ta(e)), o !== 0 && ((r = o), (t = Ea(e, o)))),
          t === 1))
      )
        throw ((n = Xr), dn(e, 0), Vt(e, r), Me(e, J()), n);
      switch (((e.finishedWork = i), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(P(345));
        case 2:
          nn(e, Ne, ut);
          break;
        case 3:
          if (
            (Vt(e, r), (r & 130023424) === r && ((t = Vl + 500 - J()), 10 < t))
          ) {
            if (qi(e, 0) !== 0) break;
            if (((i = e.suspendedLanes), (i & r) !== r)) {
              (je(), (e.pingedLanes |= e.suspendedLanes & i));
              break;
            }
            e.timeoutHandle = ua(nn.bind(null, e, Ne, ut), t);
            break;
          }
          nn(e, Ne, ut);
          break;
        case 4:
          if ((Vt(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var s = 31 - Je(r);
            ((o = 1 << s), (s = t[s]), s > i && (i = s), (r &= ~o));
          }
          if (
            ((r = i),
            (r = J() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * Ay(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = ua(nn.bind(null, e, Ne, ut), r);
            break;
          }
          nn(e, Ne, ut);
          break;
        case 5:
          nn(e, Ne, ut);
          break;
        default:
          throw Error(P(329));
      }
    }
  }
  return (Me(e, J()), e.callbackNode === n ? Eh.bind(null, e) : null);
}
function Ea(e, t) {
  var n = Tr;
  return (
    e.current.memoizedState.isDehydrated && (dn(e, t).flags |= 256),
    (e = go(e, t)),
    e !== 2 && ((t = Ne), (Ne = n), t !== null && Ma(t)),
    e
  );
}
function Ma(e) {
  Ne === null ? (Ne = e) : Ne.push.apply(Ne, e);
}
function Dy(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var i = n[r],
            o = i.getSnapshot;
          i = i.value;
          try {
            if (!tt(o(), i)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      ((n.return = t), (t = n));
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function Vt(e, t) {
  for (
    t &= ~Ml,
      t &= ~Fo,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;
  ) {
    var n = 31 - Je(t),
      r = 1 << n;
    ((e[n] = -1), (t &= ~r));
  }
}
function mc(e) {
  if (F & 6) throw Error(P(327));
  Kn();
  var t = qi(e, 0);
  if (!(t & 1)) return (Me(e, J()), null);
  var n = go(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = ta(e);
    r !== 0 && ((t = r), (n = Ea(e, r)));
  }
  if (n === 1) throw ((n = Xr), dn(e, 0), Vt(e, t), Me(e, J()), n);
  if (n === 6) throw Error(P(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    nn(e, Ne, ut),
    Me(e, J()),
    null
  );
}
function Ll(e, t) {
  var n = F;
  F |= 1;
  try {
    return e(t);
  } finally {
    ((F = n), F === 0 && ((Jn = J() + 500), Do && Xt()));
  }
}
function vn(e) {
  Rt !== null && Rt.tag === 0 && !(F & 6) && Kn();
  var t = F;
  F |= 1;
  var n = Ke.transition,
    r = O;
  try {
    if (((Ke.transition = null), (O = 1), e)) return e();
  } finally {
    ((O = r), (Ke.transition = n), (F = t), !(F & 6) && Xt());
  }
}
function Rl() {
  ((Re = In.current), $(In));
}
function dn(e, t) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), dy(n)), ne !== null))
    for (n = ne.return; n !== null; ) {
      var r = n;
      switch ((hl(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && ro());
          break;
        case 3:
          (Zn(), $(be), $(xe), Sl());
          break;
        case 5:
          kl(r);
          break;
        case 4:
          Zn();
          break;
        case 13:
          $(G);
          break;
        case 19:
          $(G);
          break;
        case 10:
          gl(r.type._context);
          break;
        case 22:
        case 23:
          Rl();
      }
      n = n.return;
    }
  if (
    ((le = e),
    (ne = e = Bt(e.current, null)),
    (he = Re = t),
    (ie = 0),
    (Xr = null),
    (Ml = Fo = gn = 0),
    (Ne = Tr = null),
    ln !== null)
  ) {
    for (t = 0; t < ln.length; t++)
      if (((n = ln[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var i = r.next,
          o = n.pending;
        if (o !== null) {
          var s = o.next;
          ((o.next = i), (r.next = s));
        }
        n.pending = r;
      }
    ln = null;
  }
  return e;
}
function Mh(e, t) {
  do {
    var n = ne;
    try {
      if ((yl(), (Oi.current = ho), fo)) {
        for (var r = X.memoizedState; r !== null; ) {
          var i = r.queue;
          (i !== null && (i.pending = null), (r = r.next));
        }
        fo = !1;
      }
      if (
        ((yn = 0),
        (ae = re = X = null),
        (Pr = !1),
        (Kr = 0),
        (El.current = null),
        n === null || n.return === null)
      ) {
        ((ie = 1), (Xr = t), (ne = null));
        break;
      }
      e: {
        var o = e,
          s = n.return,
          a = n,
          l = t;
        if (
          ((t = he),
          (a.flags |= 32768),
          l !== null && typeof l == "object" && typeof l.then == "function")
        ) {
          var u = l,
            d = a,
            f = d.tag;
          if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var h = d.alternate;
            h
              ? ((d.updateQueue = h.updateQueue),
                (d.memoizedState = h.memoizedState),
                (d.lanes = h.lanes))
              : ((d.updateQueue = null), (d.memoizedState = null));
          }
          var y = nc(s);
          if (y !== null) {
            ((y.flags &= -257),
              rc(y, s, a, o, t),
              y.mode & 1 && tc(o, u, t),
              (t = y),
              (l = u));
            var x = t.updateQueue;
            if (x === null) {
              var v = new Set();
              (v.add(l), (t.updateQueue = v));
            } else x.add(l);
            break e;
          } else {
            if (!(t & 1)) {
              (tc(o, u, t), Al());
              break e;
            }
            l = Error(P(426));
          }
        } else if (K && a.mode & 1) {
          var C = nc(s);
          if (C !== null) {
            (!(C.flags & 65536) && (C.flags |= 256),
              rc(C, s, a, o, t),
              pl(qn(l, a)));
            break e;
          }
        }
        ((o = l = qn(l, a)),
          ie !== 4 && (ie = 2),
          Tr === null ? (Tr = [o]) : Tr.push(o),
          (o = s));
        do {
          switch (o.tag) {
            case 3:
              ((o.flags |= 65536), (t &= -t), (o.lanes |= t));
              var g = hh(o, l, t);
              Xu(o, g);
              break e;
            case 1:
              a = l;
              var p = o.type,
                m = o.stateNode;
              if (
                !(o.flags & 128) &&
                (typeof p.getDerivedStateFromError == "function" ||
                  (m !== null &&
                    typeof m.componentDidCatch == "function" &&
                    (Ft === null || !Ft.has(m))))
              ) {
                ((o.flags |= 65536), (t &= -t), (o.lanes |= t));
                var w = ph(o, a, t);
                Xu(o, w);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Rh(n);
    } catch (j) {
      ((t = j), ne === n && n !== null && (ne = n = n.return));
      continue;
    }
    break;
  } while (!0);
}
function Vh() {
  var e = po.current;
  return ((po.current = ho), e === null ? ho : e);
}
function Al() {
  ((ie === 0 || ie === 3 || ie === 2) && (ie = 4),
    le === null || (!(gn & 268435455) && !(Fo & 268435455)) || Vt(le, he));
}
function go(e, t) {
  var n = F;
  F |= 2;
  var r = Vh();
  (le !== e || he !== t) && ((ut = null), dn(e, t));
  do
    try {
      Iy();
      break;
    } catch (i) {
      Mh(e, i);
    }
  while (!0);
  if ((yl(), (F = n), (po.current = r), ne !== null)) throw Error(P(261));
  return ((le = null), (he = 0), ie);
}
function Iy() {
  for (; ne !== null; ) Lh(ne);
}
function _y() {
  for (; ne !== null && !l0(); ) Lh(ne);
}
function Lh(e) {
  var t = Dh(e.alternate, e, Re);
  ((e.memoizedProps = e.pendingProps),
    t === null ? Rh(e) : (ne = t),
    (El.current = null));
}
function Rh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = My(n, t)), n !== null)) {
        ((n.flags &= 32767), (ne = n));
        return;
      }
      if (e !== null)
        ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
      else {
        ((ie = 6), (ne = null));
        return;
      }
    } else if (((n = Ey(n, t, Re)), n !== null)) {
      ne = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      ne = t;
      return;
    }
    ne = t = e;
  } while (t !== null);
  ie === 0 && (ie = 5);
}
function nn(e, t, n) {
  var r = O,
    i = Ke.transition;
  try {
    ((Ke.transition = null), (O = 1), zy(e, t, n, r));
  } finally {
    ((Ke.transition = i), (O = r));
  }
  return null;
}
function zy(e, t, n, r) {
  do Kn();
  while (Rt !== null);
  if (F & 6) throw Error(P(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(P(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var o = n.lanes | n.childLanes;
  if (
    (v0(e, o),
    e === le && ((ne = le = null), (he = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      bi ||
      ((bi = !0),
      Ih(Zi, function () {
        return (Kn(), null);
      })),
    (o = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || o)
  ) {
    ((o = Ke.transition), (Ke.transition = null));
    var s = O;
    O = 1;
    var a = F;
    ((F |= 4),
      (El.current = null),
      Ly(e, n),
      Th(n, e),
      iy(aa),
      (Ji = !!sa),
      (aa = sa = null),
      (e.current = n),
      Ry(n),
      u0(),
      (F = a),
      (O = s),
      (Ke.transition = o));
  } else e.current = n;
  if (
    (bi && ((bi = !1), (Rt = e), (yo = i)),
    (o = e.pendingLanes),
    o === 0 && (Ft = null),
    f0(n.stateNode),
    Me(e, J()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      ((i = t[n]), r(i.value, { componentStack: i.stack, digest: i.digest }));
  if (mo) throw ((mo = !1), (e = Ta), (Ta = null), e);
  return (
    yo & 1 && e.tag !== 0 && Kn(),
    (o = e.pendingLanes),
    o & 1 ? (e === ba ? br++ : ((br = 0), (ba = e))) : (br = 0),
    Xt(),
    null
  );
}
function Kn() {
  if (Rt !== null) {
    var e = hf(yo),
      t = Ke.transition,
      n = O;
    try {
      if (((Ke.transition = null), (O = 16 > e ? 16 : e), Rt === null))
        var r = !1;
      else {
        if (((e = Rt), (Rt = null), (yo = 0), F & 6)) throw Error(P(331));
        var i = F;
        for (F |= 4, M = e.current; M !== null; ) {
          var o = M,
            s = o.child;
          if (M.flags & 16) {
            var a = o.deletions;
            if (a !== null) {
              for (var l = 0; l < a.length; l++) {
                var u = a[l];
                for (M = u; M !== null; ) {
                  var d = M;
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Nr(8, d, o);
                  }
                  var f = d.child;
                  if (f !== null) ((f.return = d), (M = f));
                  else
                    for (; M !== null; ) {
                      d = M;
                      var h = d.sibling,
                        y = d.return;
                      if ((Ch(d), d === u)) {
                        M = null;
                        break;
                      }
                      if (h !== null) {
                        ((h.return = y), (M = h));
                        break;
                      }
                      M = y;
                    }
                }
              }
              var x = o.alternate;
              if (x !== null) {
                var v = x.child;
                if (v !== null) {
                  x.child = null;
                  do {
                    var C = v.sibling;
                    ((v.sibling = null), (v = C));
                  } while (v !== null);
                }
              }
              M = o;
            }
          }
          if (o.subtreeFlags & 2064 && s !== null) ((s.return = o), (M = s));
          else
            e: for (; M !== null; ) {
              if (((o = M), o.flags & 2048))
                switch (o.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Nr(9, o, o.return);
                }
              var g = o.sibling;
              if (g !== null) {
                ((g.return = o.return), (M = g));
                break e;
              }
              M = o.return;
            }
        }
        var p = e.current;
        for (M = p; M !== null; ) {
          s = M;
          var m = s.child;
          if (s.subtreeFlags & 2064 && m !== null) ((m.return = s), (M = m));
          else
            e: for (s = p; M !== null; ) {
              if (((a = M), a.flags & 2048))
                try {
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      zo(9, a);
                  }
                } catch (j) {
                  Z(a, a.return, j);
                }
              if (a === s) {
                M = null;
                break e;
              }
              var w = a.sibling;
              if (w !== null) {
                ((w.return = a.return), (M = w));
                break e;
              }
              M = a.return;
            }
        }
        if (
          ((F = i), Xt(), st && typeof st.onPostCommitFiberRoot == "function")
        )
          try {
            st.onPostCommitFiberRoot(Mo, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      ((O = n), (Ke.transition = t));
    }
  }
  return !1;
}
function yc(e, t, n) {
  ((t = qn(n, t)),
    (t = hh(e, t, 1)),
    (e = zt(e, t, 1)),
    (t = je()),
    e !== null && (ri(e, 1, t), Me(e, t)));
}
function Z(e, t, n) {
  if (e.tag === 3) yc(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        yc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (Ft === null || !Ft.has(r)))
        ) {
          ((e = qn(n, e)),
            (e = ph(t, e, 1)),
            (t = zt(t, e, 1)),
            (e = je()),
            t !== null && (ri(t, 1, e), Me(t, e)));
          break;
        }
      }
      t = t.return;
    }
}
function Fy(e, t, n) {
  var r = e.pingCache;
  (r !== null && r.delete(t),
    (t = je()),
    (e.pingedLanes |= e.suspendedLanes & n),
    le === e &&
      (he & n) === n &&
      (ie === 4 || (ie === 3 && (he & 130023424) === he && 500 > J() - Vl)
        ? dn(e, 0)
        : (Ml |= n)),
    Me(e, t));
}
function Ah(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = vi), (vi <<= 1), !(vi & 130023424) && (vi = 4194304))
      : (t = 1));
  var n = je();
  ((e = xt(e, t)), e !== null && (ri(e, t, n), Me(e, n)));
}
function Oy(e) {
  var t = e.memoizedState,
    n = 0;
  (t !== null && (n = t.retryLane), Ah(e, n));
}
function By(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(P(314));
  }
  (r !== null && r.delete(t), Ah(e, n));
}
var Dh;
Dh = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || be.current) Te = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return ((Te = !1), by(e, t, n));
      Te = !!(e.flags & 131072);
    }
  else ((Te = !1), K && t.flags & 1048576 && Ff(t, so, t.index));
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      (Hi(e, t), (e = t.pendingProps));
      var i = Qn(t, xe.current);
      (Wn(t, n), (i = Cl(null, t, r, e, i, n)));
      var o = Pl();
      return (
        (t.flags |= 1),
        typeof i == "object" &&
        i !== null &&
        typeof i.render == "function" &&
        i.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            Ee(r) ? ((o = !0), io(t)) : (o = !1),
            (t.memoizedState =
              i.state !== null && i.state !== void 0 ? i.state : null),
            xl(t),
            (i.updater = _o),
            (t.stateNode = i),
            (i._reactInternals = t),
            ya(t, r, e, n),
            (t = xa(null, t, r, !0, o, n)))
          : ((t.tag = 0), K && o && fl(t), Se(null, t, i, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (Hi(e, t),
          (e = t.pendingProps),
          (i = r._init),
          (r = i(r._payload)),
          (t.type = r),
          (i = t.tag = Uy(r)),
          (e = Ye(r, e)),
          i)
        ) {
          case 0:
            t = va(null, t, r, e, n);
            break e;
          case 1:
            t = sc(null, t, r, e, n);
            break e;
          case 11:
            t = ic(null, t, r, e, n);
            break e;
          case 14:
            t = oc(null, t, r, Ye(r.type, e), n);
            break e;
        }
        throw Error(P(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Ye(r, i)),
        va(e, t, r, i, n)
      );
    case 1:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Ye(r, i)),
        sc(e, t, r, i, n)
      );
    case 3:
      e: {
        if ((vh(t), e === null)) throw Error(P(387));
        ((r = t.pendingProps),
          (o = t.memoizedState),
          (i = o.element),
          Wf(e, t),
          uo(t, r, null, n));
        var s = t.memoizedState;
        if (((r = s.element), o.isDehydrated))
          if (
            ((o = {
              element: r,
              isDehydrated: !1,
              cache: s.cache,
              pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
              transitions: s.transitions,
            }),
            (t.updateQueue.baseState = o),
            (t.memoizedState = o),
            t.flags & 256)
          ) {
            ((i = qn(Error(P(423)), t)), (t = ac(e, t, r, n, i)));
            break e;
          } else if (r !== i) {
            ((i = qn(Error(P(424)), t)), (t = ac(e, t, r, n, i)));
            break e;
          } else
            for (
              Ae = _t(t.stateNode.containerInfo.firstChild),
                De = t,
                K = !0,
                qe = null,
                n = Uf(t, null, r, n),
                t.child = n;
              n;
            )
              ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
        else {
          if ((Xn(), r === i)) {
            t = wt(e, t, n);
            break e;
          }
          Se(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        Kf(t),
        e === null && ha(t),
        (r = t.type),
        (i = t.pendingProps),
        (o = e !== null ? e.memoizedProps : null),
        (s = i.children),
        la(r, i) ? (s = null) : o !== null && la(r, o) && (t.flags |= 32),
        gh(e, t),
        Se(e, t, s, n),
        t.child
      );
    case 6:
      return (e === null && ha(t), null);
    case 13:
      return xh(e, t, n);
    case 4:
      return (
        wl(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = Yn(t, null, r, n)) : Se(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Ye(r, i)),
        ic(e, t, r, i, n)
      );
    case 7:
      return (Se(e, t, t.pendingProps, n), t.child);
    case 8:
      return (Se(e, t, t.pendingProps.children, n), t.child);
    case 12:
      return (Se(e, t, t.pendingProps.children, n), t.child);
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (i = t.pendingProps),
          (o = t.memoizedProps),
          (s = i.value),
          B(ao, r._currentValue),
          (r._currentValue = s),
          o !== null)
        )
          if (tt(o.value, s)) {
            if (o.children === i.children && !be.current) {
              t = wt(e, t, n);
              break e;
            }
          } else
            for (o = t.child, o !== null && (o.return = t); o !== null; ) {
              var a = o.dependencies;
              if (a !== null) {
                s = o.child;
                for (var l = a.firstContext; l !== null; ) {
                  if (l.context === r) {
                    if (o.tag === 1) {
                      ((l = pt(-1, n & -n)), (l.tag = 2));
                      var u = o.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var d = u.pending;
                        (d === null
                          ? (l.next = l)
                          : ((l.next = d.next), (d.next = l)),
                          (u.pending = l));
                      }
                    }
                    ((o.lanes |= n),
                      (l = o.alternate),
                      l !== null && (l.lanes |= n),
                      pa(o.return, n, t),
                      (a.lanes |= n));
                    break;
                  }
                  l = l.next;
                }
              } else if (o.tag === 10) s = o.type === t.type ? null : o.child;
              else if (o.tag === 18) {
                if (((s = o.return), s === null)) throw Error(P(341));
                ((s.lanes |= n),
                  (a = s.alternate),
                  a !== null && (a.lanes |= n),
                  pa(s, n, t),
                  (s = o.sibling));
              } else s = o.child;
              if (s !== null) s.return = o;
              else
                for (s = o; s !== null; ) {
                  if (s === t) {
                    s = null;
                    break;
                  }
                  if (((o = s.sibling), o !== null)) {
                    ((o.return = s.return), (s = o));
                    break;
                  }
                  s = s.return;
                }
              o = s;
            }
        (Se(e, t, i.children, n), (t = t.child));
      }
      return t;
    case 9:
      return (
        (i = t.type),
        (r = t.pendingProps.children),
        Wn(t, n),
        (i = Ge(i)),
        (r = r(i)),
        (t.flags |= 1),
        Se(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (i = Ye(r, t.pendingProps)),
        (i = Ye(r.type, i)),
        oc(e, t, r, i, n)
      );
    case 15:
      return mh(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Ye(r, i)),
        Hi(e, t),
        (t.tag = 1),
        Ee(r) ? ((e = !0), io(t)) : (e = !1),
        Wn(t, n),
        fh(t, r, i),
        ya(t, r, i, n),
        xa(null, t, r, !0, e, n)
      );
    case 19:
      return wh(e, t, n);
    case 22:
      return yh(e, t, n);
  }
  throw Error(P(156, t.tag));
};
function Ih(e, t) {
  return uf(e, t);
}
function Hy(e, t, n, r) {
  ((this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function We(e, t, n, r) {
  return new Hy(e, t, n, r);
}
function Dl(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function Uy(e) {
  if (typeof e == "function") return Dl(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === el)) return 11;
    if (e === tl) return 14;
  }
  return 2;
}
function Bt(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = We(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function Wi(e, t, n, r, i, o) {
  var s = 2;
  if (((r = e), typeof e == "function")) Dl(e) && (s = 1);
  else if (typeof e == "string") s = 5;
  else
    e: switch (e) {
      case Nn:
        return fn(n.children, i, o, t);
      case Ja:
        ((s = 8), (i |= 8));
        break;
      case Os:
        return (
          (e = We(12, n, t, i | 2)),
          (e.elementType = Os),
          (e.lanes = o),
          e
        );
      case Bs:
        return ((e = We(13, n, t, i)), (e.elementType = Bs), (e.lanes = o), e);
      case Hs:
        return ((e = We(19, n, t, i)), (e.elementType = Hs), (e.lanes = o), e);
      case Wd:
        return Oo(n, i, o, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case Ud:
              s = 10;
              break e;
            case $d:
              s = 9;
              break e;
            case el:
              s = 11;
              break e;
            case tl:
              s = 14;
              break e;
            case Tt:
              ((s = 16), (r = null));
              break e;
          }
        throw Error(P(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = We(s, n, t, i)),
    (t.elementType = e),
    (t.type = r),
    (t.lanes = o),
    t
  );
}
function fn(e, t, n, r) {
  return ((e = We(7, e, r, t)), (e.lanes = n), e);
}
function Oo(e, t, n, r) {
  return (
    (e = We(22, e, r, t)),
    (e.elementType = Wd),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function Cs(e, t, n) {
  return ((e = We(6, e, null, t)), (e.lanes = n), e);
}
function Ps(e, t, n) {
  return (
    (t = We(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function $y(e, t, n, r, i) {
  ((this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = os(0)),
    (this.expirationTimes = os(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = os(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = i),
    (this.mutableSourceEagerHydrationData = null));
}
function Il(e, t, n, r, i, o, s, a, l) {
  return (
    (e = new $y(e, t, n, a, l)),
    t === 1 ? ((t = 1), o === !0 && (t |= 8)) : (t = 0),
    (o = We(3, null, null, t)),
    (e.current = o),
    (o.stateNode = e),
    (o.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    xl(o),
    e
  );
}
function Wy(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: Pn,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function _h(e) {
  if (!e) return $t;
  e = e._reactInternals;
  e: {
    if (wn(e) !== e || e.tag !== 1) throw Error(P(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ee(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(P(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ee(n)) return _f(e, n, t);
  }
  return t;
}
function zh(e, t, n, r, i, o, s, a, l) {
  return (
    (e = Il(n, r, !0, e, i, o, s, a, l)),
    (e.context = _h(null)),
    (n = e.current),
    (r = je()),
    (i = Ot(n)),
    (o = pt(r, i)),
    (o.callback = t ?? null),
    zt(n, o, i),
    (e.current.lanes = i),
    ri(e, i, r),
    Me(e, r),
    e
  );
}
function Bo(e, t, n, r) {
  var i = t.current,
    o = je(),
    s = Ot(i);
  return (
    (n = _h(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = pt(o, s)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = zt(i, t, s)),
    e !== null && (et(e, i, s, o), Fi(e, i, s)),
    s
  );
}
function vo(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function gc(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function _l(e, t) {
  (gc(e, t), (e = e.alternate) && gc(e, t));
}
function Ky() {
  return null;
}
var Fh =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function zl(e) {
  this._internalRoot = e;
}
Ho.prototype.render = zl.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(P(409));
  Bo(e, t, null, null);
};
Ho.prototype.unmount = zl.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    (vn(function () {
      Bo(null, e, null, null);
    }),
      (t[vt] = null));
  }
};
function Ho(e) {
  this._internalRoot = e;
}
Ho.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = yf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Mt.length && t !== 0 && t < Mt[n].priority; n++);
    (Mt.splice(n, 0, e), n === 0 && vf(e));
  }
};
function Fl(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function Uo(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function vc() {}
function Gy(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var o = r;
      r = function () {
        var u = vo(s);
        o.call(u);
      };
    }
    var s = zh(t, r, e, 0, null, !1, !1, "", vc);
    return (
      (e._reactRootContainer = s),
      (e[vt] = s.current),
      Br(e.nodeType === 8 ? e.parentNode : e),
      vn(),
      s
    );
  }
  for (; (i = e.lastChild); ) e.removeChild(i);
  if (typeof r == "function") {
    var a = r;
    r = function () {
      var u = vo(l);
      a.call(u);
    };
  }
  var l = Il(e, 0, !1, null, null, !1, !1, "", vc);
  return (
    (e._reactRootContainer = l),
    (e[vt] = l.current),
    Br(e.nodeType === 8 ? e.parentNode : e),
    vn(function () {
      Bo(t, l, n, r);
    }),
    l
  );
}
function $o(e, t, n, r, i) {
  var o = n._reactRootContainer;
  if (o) {
    var s = o;
    if (typeof i == "function") {
      var a = i;
      i = function () {
        var l = vo(s);
        a.call(l);
      };
    }
    Bo(t, s, e, i);
  } else s = Gy(n, t, e, i, r);
  return vo(s);
}
pf = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = gr(t.pendingLanes);
        n !== 0 &&
          (il(t, n | 1), Me(t, J()), !(F & 6) && ((Jn = J() + 500), Xt()));
      }
      break;
    case 13:
      (vn(function () {
        var r = xt(e, 1);
        if (r !== null) {
          var i = je();
          et(r, e, 1, i);
        }
      }),
        _l(e, 1));
  }
};
ol = function (e) {
  if (e.tag === 13) {
    var t = xt(e, 134217728);
    if (t !== null) {
      var n = je();
      et(t, e, 134217728, n);
    }
    _l(e, 134217728);
  }
};
mf = function (e) {
  if (e.tag === 13) {
    var t = Ot(e),
      n = xt(e, t);
    if (n !== null) {
      var r = je();
      et(n, e, t, r);
    }
    _l(e, t);
  }
};
yf = function () {
  return O;
};
gf = function (e, t) {
  var n = O;
  try {
    return ((O = e), t());
  } finally {
    O = n;
  }
};
qs = function (e, t, n) {
  switch (t) {
    case "input":
      if ((Ws(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = Ao(r);
            if (!i) throw Error(P(90));
            (Gd(r), Ws(r, i));
          }
        }
      }
      break;
    case "textarea":
      Xd(e, n);
      break;
    case "select":
      ((t = n.value), t != null && Bn(e, !!n.multiple, t, !1));
  }
};
nf = Ll;
rf = vn;
var Qy = { usingClientEntryPoint: !1, Events: [oi, Mn, Ao, ef, tf, Ll] },
  fr = {
    findFiberByHostInstance: an,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  Xy = {
    bundleType: fr.bundleType,
    version: fr.version,
    rendererPackageName: fr.rendererPackageName,
    rendererConfig: fr.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: jt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return ((e = af(e)), e === null ? null : e.stateNode);
    },
    findFiberByHostInstance: fr.findFiberByHostInstance || Ky,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Ei = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Ei.isDisabled && Ei.supportsFiber)
    try {
      ((Mo = Ei.inject(Xy)), (st = Ei));
    } catch {}
}
ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Qy;
ze.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Fl(t)) throw Error(P(200));
  return Wy(e, t, null, n);
};
ze.createRoot = function (e, t) {
  if (!Fl(e)) throw Error(P(299));
  var n = !1,
    r = "",
    i = Fh;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    (t = Il(e, 1, !1, null, null, n, !1, r, i)),
    (e[vt] = t.current),
    Br(e.nodeType === 8 ? e.parentNode : e),
    new zl(t)
  );
};
ze.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(P(188))
      : ((e = Object.keys(e).join(",")), Error(P(268, e)));
  return ((e = af(t)), (e = e === null ? null : e.stateNode), e);
};
ze.flushSync = function (e) {
  return vn(e);
};
ze.hydrate = function (e, t, n) {
  if (!Uo(t)) throw Error(P(200));
  return $o(null, e, t, !0, n);
};
ze.hydrateRoot = function (e, t, n) {
  if (!Fl(e)) throw Error(P(405));
  var r = (n != null && n.hydratedSources) || null,
    i = !1,
    o = "",
    s = Fh;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (i = !0),
      n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    (t = zh(t, null, e, 1, n ?? null, i, !1, o, s)),
    (e[vt] = t.current),
    Br(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      ((n = r[e]),
        (i = n._getVersion),
        (i = i(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, i])
          : t.mutableSourceEagerHydrationData.push(n, i));
  return new Ho(t);
};
ze.render = function (e, t, n) {
  if (!Uo(t)) throw Error(P(200));
  return $o(null, e, t, !1, n);
};
ze.unmountComponentAtNode = function (e) {
  if (!Uo(e)) throw Error(P(40));
  return e._reactRootContainer
    ? (vn(function () {
        $o(null, null, e, !1, function () {
          ((e._reactRootContainer = null), (e[vt] = null));
        });
      }),
      !0)
    : !1;
};
ze.unstable_batchedUpdates = Ll;
ze.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!Uo(n)) throw Error(P(200));
  if (e == null || e._reactInternals === void 0) throw Error(P(38));
  return $o(e, t, n, !1, r);
};
ze.version = "18.3.1-next-f1338f8080-20240426";
function Oh() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Oh);
    } catch (e) {
      console.error(e);
    }
}
(Oh(), (Fd.exports = ze));
var Yy = Fd.exports,
  Bh,
  xc = Yy;
((Bh = xc.createRoot), xc.hydrateRoot);
const Hh = S.createContext({
    transformPagePoint: (e) => e,
    isStatic: !1,
    reducedMotion: "never",
  }),
  Wo = S.createContext({}),
  Ko = S.createContext(null),
  Go = typeof document < "u",
  Ol = Go ? S.useLayoutEffect : S.useEffect,
  Uh = S.createContext({ strict: !1 }),
  Bl = (e) => e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(),
  Zy = "framerAppearId",
  $h = "data-" + Bl(Zy);
function qy(e, t, n, r) {
  const { visualElement: i } = S.useContext(Wo),
    o = S.useContext(Uh),
    s = S.useContext(Ko),
    a = S.useContext(Hh).reducedMotion,
    l = S.useRef();
  ((r = r || o.renderer),
    !l.current &&
      r &&
      (l.current = r(e, {
        visualState: t,
        parent: i,
        props: n,
        presenceContext: s,
        blockInitialAnimation: s ? s.initial === !1 : !1,
        reducedMotionConfig: a,
      })));
  const u = l.current;
  S.useInsertionEffect(() => {
    u && u.update(n, s);
  });
  const d = S.useRef(!!(n[$h] && !window.HandoffComplete));
  return (
    Ol(() => {
      u &&
        (u.render(),
        d.current && u.animationState && u.animationState.animateChanges());
    }),
    S.useEffect(() => {
      u &&
        (u.updateFeatures(),
        !d.current && u.animationState && u.animationState.animateChanges(),
        d.current && ((d.current = !1), (window.HandoffComplete = !0)));
    }),
    u
  );
}
function _n(e) {
  return (
    e &&
    typeof e == "object" &&
    Object.prototype.hasOwnProperty.call(e, "current")
  );
}
function Jy(e, t, n) {
  return S.useCallback(
    (r) => {
      (r && e.mount && e.mount(r),
        t && (r ? t.mount(r) : t.unmount()),
        n && (typeof n == "function" ? n(r) : _n(n) && (n.current = r)));
    },
    [t],
  );
}
function Yr(e) {
  return typeof e == "string" || Array.isArray(e);
}
function Qo(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
const Hl = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  Ul = ["initial", ...Hl];
function Xo(e) {
  return Qo(e.animate) || Ul.some((t) => Yr(e[t]));
}
function Wh(e) {
  return !!(Xo(e) || e.variants);
}
function eg(e, t) {
  if (Xo(e)) {
    const { initial: n, animate: r } = e;
    return {
      initial: n === !1 || Yr(n) ? n : void 0,
      animate: Yr(r) ? r : void 0,
    };
  }
  return e.inherit !== !1 ? t : {};
}
function tg(e) {
  const { initial: t, animate: n } = eg(e, S.useContext(Wo));
  return S.useMemo(() => ({ initial: t, animate: n }), [wc(t), wc(n)]);
}
function wc(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const kc = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  },
  Zr = {};
for (const e in kc) Zr[e] = { isEnabled: (t) => kc[e].some((n) => !!t[n]) };
function ng(e) {
  for (const t in e) Zr[t] = { ...Zr[t], ...e[t] };
}
const $l = S.createContext({}),
  Kh = S.createContext({}),
  rg = Symbol.for("motionComponentSymbol");
function ig({
  preloadedFeatures: e,
  createVisualElement: t,
  useRender: n,
  useVisualState: r,
  Component: i,
}) {
  e && ng(e);
  function o(a, l) {
    let u;
    const d = { ...S.useContext(Hh), ...a, layoutId: og(a) },
      { isStatic: f } = d,
      h = tg(a),
      y = r(a, f);
    if (!f && Go) {
      h.visualElement = qy(i, y, d, t);
      const x = S.useContext(Kh),
        v = S.useContext(Uh).strict;
      h.visualElement && (u = h.visualElement.loadFeatures(d, v, e, x));
    }
    return S.createElement(
      Wo.Provider,
      { value: h },
      u && h.visualElement
        ? S.createElement(u, { visualElement: h.visualElement, ...d })
        : null,
      n(i, a, Jy(y, h.visualElement, l), y, f, h.visualElement),
    );
  }
  const s = S.forwardRef(o);
  return ((s[rg] = i), s);
}
function og({ layoutId: e }) {
  const t = S.useContext($l).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function sg(e) {
  function t(r, i = {}) {
    return ig(e(r, i));
  }
  if (typeof Proxy > "u") return t;
  const n = new Map();
  return new Proxy(t, {
    get: (r, i) => (n.has(i) || n.set(i, t(i)), n.get(i)),
  });
}
const ag = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function Wl(e) {
  return typeof e != "string" || e.includes("-")
    ? !1
    : !!(ag.indexOf(e) > -1 || /[A-Z]/.test(e));
}
const xo = {};
function lg(e) {
  Object.assign(xo, e);
}
const ai = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  kn = new Set(ai);
function Gh(e, { layout: t, layoutId: n }) {
  return (
    kn.has(e) ||
    e.startsWith("origin") ||
    ((t || n !== void 0) && (!!xo[e] || e === "opacity"))
  );
}
const Ve = (e) => !!(e && e.getVelocity),
  ug = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  cg = ai.length;
function dg(
  e,
  { enableHardwareAcceleration: t = !0, allowTransformNone: n = !0 },
  r,
  i,
) {
  let o = "";
  for (let s = 0; s < cg; s++) {
    const a = ai[s];
    if (e[a] !== void 0) {
      const l = ug[a] || a;
      o += `${l}(${e[a]}) `;
    }
  }
  return (
    t && !e.z && (o += "translateZ(0)"),
    (o = o.trim()),
    i ? (o = i(e, r ? "" : o)) : n && r && (o = "none"),
    o
  );
}
const Qh = (e) => (t) => typeof t == "string" && t.startsWith(e),
  Xh = Qh("--"),
  Va = Qh("var(--"),
  fg =
    /var\s*\(\s*--[\w-]+(\s*,\s*(?:(?:[^)(]|\((?:[^)(]+|\([^)(]*\))*\))*)+)?\s*\)/g,
  hg = (e, t) => (t && typeof e == "number" ? t.transform(e) : e),
  Wt = (e, t, n) => Math.min(Math.max(n, e), t),
  Sn = {
    test: (e) => typeof e == "number",
    parse: parseFloat,
    transform: (e) => e,
  },
  Er = { ...Sn, transform: (e) => Wt(0, 1, e) },
  Mi = { ...Sn, default: 1 },
  Mr = (e) => Math.round(e * 1e5) / 1e5,
  Yo = /(-)?([\d]*\.?[\d])+/g,
  Yh =
    /(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi,
  pg =
    /^(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;
function li(e) {
  return typeof e == "string";
}
const ui = (e) => ({
    test: (t) => li(t) && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  Nt = ui("deg"),
  lt = ui("%"),
  L = ui("px"),
  mg = ui("vh"),
  yg = ui("vw"),
  Sc = {
    ...lt,
    parse: (e) => lt.parse(e) / 100,
    transform: (e) => lt.transform(e * 100),
  },
  jc = { ...Sn, transform: Math.round },
  Zh = {
    borderWidth: L,
    borderTopWidth: L,
    borderRightWidth: L,
    borderBottomWidth: L,
    borderLeftWidth: L,
    borderRadius: L,
    radius: L,
    borderTopLeftRadius: L,
    borderTopRightRadius: L,
    borderBottomRightRadius: L,
    borderBottomLeftRadius: L,
    width: L,
    maxWidth: L,
    height: L,
    maxHeight: L,
    size: L,
    top: L,
    right: L,
    bottom: L,
    left: L,
    padding: L,
    paddingTop: L,
    paddingRight: L,
    paddingBottom: L,
    paddingLeft: L,
    margin: L,
    marginTop: L,
    marginRight: L,
    marginBottom: L,
    marginLeft: L,
    rotate: Nt,
    rotateX: Nt,
    rotateY: Nt,
    rotateZ: Nt,
    scale: Mi,
    scaleX: Mi,
    scaleY: Mi,
    scaleZ: Mi,
    skew: Nt,
    skewX: Nt,
    skewY: Nt,
    distance: L,
    translateX: L,
    translateY: L,
    translateZ: L,
    x: L,
    y: L,
    z: L,
    perspective: L,
    transformPerspective: L,
    opacity: Er,
    originX: Sc,
    originY: Sc,
    originZ: L,
    zIndex: jc,
    fillOpacity: Er,
    strokeOpacity: Er,
    numOctaves: jc,
  };
function Kl(e, t, n, r) {
  const { style: i, vars: o, transform: s, transformOrigin: a } = e;
  let l = !1,
    u = !1,
    d = !0;
  for (const f in t) {
    const h = t[f];
    if (Xh(f)) {
      o[f] = h;
      continue;
    }
    const y = Zh[f],
      x = hg(h, y);
    if (kn.has(f)) {
      if (((l = !0), (s[f] = x), !d)) continue;
      h !== (y.default || 0) && (d = !1);
    } else f.startsWith("origin") ? ((u = !0), (a[f] = x)) : (i[f] = x);
  }
  if (
    (t.transform ||
      (l || r
        ? (i.transform = dg(e.transform, n, d, r))
        : i.transform && (i.transform = "none")),
    u)
  ) {
    const { originX: f = "50%", originY: h = "50%", originZ: y = 0 } = a;
    i.transformOrigin = `${f} ${h} ${y}`;
  }
}
const Gl = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function qh(e, t, n) {
  for (const r in t) !Ve(t[r]) && !Gh(r, n) && (e[r] = t[r]);
}
function gg({ transformTemplate: e }, t, n) {
  return S.useMemo(() => {
    const r = Gl();
    return (
      Kl(r, t, { enableHardwareAcceleration: !n }, e),
      Object.assign({}, r.vars, r.style)
    );
  }, [t]);
}
function vg(e, t, n) {
  const r = e.style || {},
    i = {};
  return (
    qh(i, r, e),
    Object.assign(i, gg(e, t, n)),
    e.transformValues ? e.transformValues(i) : i
  );
}
function xg(e, t, n) {
  const r = {},
    i = vg(e, t, n);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((r.draggable = !1),
      (i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none"),
      (i.touchAction =
        e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
    e.tabIndex === void 0 &&
      (e.onTap || e.onTapStart || e.whileTap) &&
      (r.tabIndex = 0),
    (r.style = i),
    r
  );
}
const wg = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "transformValues",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport",
]);
function wo(e) {
  return (
    e.startsWith("while") ||
    (e.startsWith("drag") && e !== "draggable") ||
    e.startsWith("layout") ||
    e.startsWith("onTap") ||
    e.startsWith("onPan") ||
    e.startsWith("onLayout") ||
    wg.has(e)
  );
}
let Jh = (e) => !wo(e);
function kg(e) {
  e && (Jh = (t) => (t.startsWith("on") ? !wo(t) : e(t)));
}
try {
  kg(require("@emotion/is-prop-valid").default);
} catch {}
function Sg(e, t, n) {
  const r = {};
  for (const i in e)
    (i === "values" && typeof e.values == "object") ||
      ((Jh(i) ||
        (n === !0 && wo(i)) ||
        (!t && !wo(i)) ||
        (e.draggable && i.startsWith("onDrag"))) &&
        (r[i] = e[i]));
  return r;
}
function Cc(e, t, n) {
  return typeof e == "string" ? e : L.transform(t + n * e);
}
function jg(e, t, n) {
  const r = Cc(t, e.x, e.width),
    i = Cc(n, e.y, e.height);
  return `${r} ${i}`;
}
const Cg = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  Pg = { offset: "strokeDashoffset", array: "strokeDasharray" };
function Ng(e, t, n = 1, r = 0, i = !0) {
  e.pathLength = 1;
  const o = i ? Cg : Pg;
  e[o.offset] = L.transform(-r);
  const s = L.transform(t),
    a = L.transform(n);
  e[o.array] = `${s} ${a}`;
}
function Ql(
  e,
  {
    attrX: t,
    attrY: n,
    attrScale: r,
    originX: i,
    originY: o,
    pathLength: s,
    pathSpacing: a = 1,
    pathOffset: l = 0,
    ...u
  },
  d,
  f,
  h,
) {
  if ((Kl(e, u, d, h), f)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  ((e.attrs = e.style), (e.style = {}));
  const { attrs: y, style: x, dimensions: v } = e;
  (y.transform && (v && (x.transform = y.transform), delete y.transform),
    v &&
      (i !== void 0 || o !== void 0 || x.transform) &&
      (x.transformOrigin = jg(
        v,
        i !== void 0 ? i : 0.5,
        o !== void 0 ? o : 0.5,
      )),
    t !== void 0 && (y.x = t),
    n !== void 0 && (y.y = n),
    r !== void 0 && (y.scale = r),
    s !== void 0 && Ng(y, s, a, l, !1));
}
const ep = () => ({ ...Gl(), attrs: {} }),
  Xl = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function Tg(e, t, n, r) {
  const i = S.useMemo(() => {
    const o = ep();
    return (
      Ql(o, t, { enableHardwareAcceleration: !1 }, Xl(r), e.transformTemplate),
      { ...o.attrs, style: { ...o.style } }
    );
  }, [t]);
  if (e.style) {
    const o = {};
    (qh(o, e.style, e), (i.style = { ...o, ...i.style }));
  }
  return i;
}
function bg(e = !1) {
  return (n, r, i, { latestValues: o }, s) => {
    const l = (Wl(n) ? Tg : xg)(r, o, s, n),
      d = { ...Sg(r, typeof n == "string", e), ...l, ref: i },
      { children: f } = r,
      h = S.useMemo(() => (Ve(f) ? f.get() : f), [f]);
    return S.createElement(n, { ...d, children: h });
  };
}
function tp(e, { style: t, vars: n }, r, i) {
  Object.assign(e.style, t, i && i.getProjectionStyles(r));
  for (const o in n) e.style.setProperty(o, n[o]);
}
const np = new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust",
]);
function rp(e, t, n, r) {
  tp(e, t, void 0, r);
  for (const i in t.attrs) e.setAttribute(np.has(i) ? i : Bl(i), t.attrs[i]);
}
function Yl(e, t) {
  const { style: n } = e,
    r = {};
  for (const i in n)
    (Ve(n[i]) || (t.style && Ve(t.style[i])) || Gh(i, e)) && (r[i] = n[i]);
  return r;
}
function ip(e, t) {
  const n = Yl(e, t);
  for (const r in e)
    if (Ve(e[r]) || Ve(t[r])) {
      const i =
        ai.indexOf(r) !== -1
          ? "attr" + r.charAt(0).toUpperCase() + r.substring(1)
          : r;
      n[i] = e[r];
    }
  return n;
}
function Zl(e, t, n, r = {}, i = {}) {
  return (
    typeof t == "function" && (t = t(n !== void 0 ? n : e.custom, r, i)),
    typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function" && (t = t(n !== void 0 ? n : e.custom, r, i)),
    t
  );
}
function op(e) {
  const t = S.useRef(null);
  return (t.current === null && (t.current = e()), t.current);
}
const ko = (e) => Array.isArray(e),
  Eg = (e) => !!(e && typeof e == "object" && e.mix && e.toValue),
  Mg = (e) => (ko(e) ? e[e.length - 1] || 0 : e);
function Ki(e) {
  const t = Ve(e) ? e.get() : e;
  return Eg(t) ? t.toValue() : t;
}
function Vg(
  { scrapeMotionValuesFromProps: e, createRenderState: t, onMount: n },
  r,
  i,
  o,
) {
  const s = { latestValues: Lg(r, i, o, e), renderState: t() };
  return (n && (s.mount = (a) => n(r, a, s)), s);
}
const sp = (e) => (t, n) => {
  const r = S.useContext(Wo),
    i = S.useContext(Ko),
    o = () => Vg(e, t, r, i);
  return n ? o() : op(o);
};
function Lg(e, t, n, r) {
  const i = {},
    o = r(e, {});
  for (const h in o) i[h] = Ki(o[h]);
  let { initial: s, animate: a } = e;
  const l = Xo(e),
    u = Wh(e);
  t &&
    u &&
    !l &&
    e.inherit !== !1 &&
    (s === void 0 && (s = t.initial), a === void 0 && (a = t.animate));
  let d = n ? n.initial === !1 : !1;
  d = d || s === !1;
  const f = d ? a : s;
  return (
    f &&
      typeof f != "boolean" &&
      !Qo(f) &&
      (Array.isArray(f) ? f : [f]).forEach((y) => {
        const x = Zl(e, y);
        if (!x) return;
        const { transitionEnd: v, transition: C, ...g } = x;
        for (const p in g) {
          let m = g[p];
          if (Array.isArray(m)) {
            const w = d ? m.length - 1 : 0;
            m = m[w];
          }
          m !== null && (i[p] = m);
        }
        for (const p in v) i[p] = v[p];
      }),
    i
  );
}
const ee = (e) => e;
class Pc {
  constructor() {
    ((this.order = []), (this.scheduled = new Set()));
  }
  add(t) {
    if (!this.scheduled.has(t))
      return (this.scheduled.add(t), this.order.push(t), !0);
  }
  remove(t) {
    const n = this.order.indexOf(t);
    n !== -1 && (this.order.splice(n, 1), this.scheduled.delete(t));
  }
  clear() {
    ((this.order.length = 0), this.scheduled.clear());
  }
}
function Rg(e) {
  let t = new Pc(),
    n = new Pc(),
    r = 0,
    i = !1,
    o = !1;
  const s = new WeakSet(),
    a = {
      schedule: (l, u = !1, d = !1) => {
        const f = d && i,
          h = f ? t : n;
        return (u && s.add(l), h.add(l) && f && i && (r = t.order.length), l);
      },
      cancel: (l) => {
        (n.remove(l), s.delete(l));
      },
      process: (l) => {
        if (i) {
          o = !0;
          return;
        }
        if (((i = !0), ([t, n] = [n, t]), n.clear(), (r = t.order.length), r))
          for (let u = 0; u < r; u++) {
            const d = t.order[u];
            (d(l), s.has(d) && (a.schedule(d), e()));
          }
        ((i = !1), o && ((o = !1), a.process(l)));
      },
    };
  return a;
}
const Vi = ["prepare", "read", "update", "preRender", "render", "postRender"],
  Ag = 40;
function Dg(e, t) {
  let n = !1,
    r = !0;
  const i = { delta: 0, timestamp: 0, isProcessing: !1 },
    o = Vi.reduce((f, h) => ((f[h] = Rg(() => (n = !0))), f), {}),
    s = (f) => o[f].process(i),
    a = () => {
      const f = performance.now();
      ((n = !1),
        (i.delta = r ? 1e3 / 60 : Math.max(Math.min(f - i.timestamp, Ag), 1)),
        (i.timestamp = f),
        (i.isProcessing = !0),
        Vi.forEach(s),
        (i.isProcessing = !1),
        n && t && ((r = !1), e(a)));
    },
    l = () => {
      ((n = !0), (r = !0), i.isProcessing || e(a));
    };
  return {
    schedule: Vi.reduce((f, h) => {
      const y = o[h];
      return (
        (f[h] = (x, v = !1, C = !1) => (n || l(), y.schedule(x, v, C))),
        f
      );
    }, {}),
    cancel: (f) => Vi.forEach((h) => o[h].cancel(f)),
    state: i,
    steps: o,
  };
}
const {
    schedule: H,
    cancel: kt,
    state: ge,
    steps: Ns,
  } = Dg(typeof requestAnimationFrame < "u" ? requestAnimationFrame : ee, !0),
  Ig = {
    useVisualState: sp({
      scrapeMotionValuesFromProps: ip,
      createRenderState: ep,
      onMount: (e, t, { renderState: n, latestValues: r }) => {
        (H.read(() => {
          try {
            n.dimensions =
              typeof t.getBBox == "function"
                ? t.getBBox()
                : t.getBoundingClientRect();
          } catch {
            n.dimensions = { x: 0, y: 0, width: 0, height: 0 };
          }
        }),
          H.render(() => {
            (Ql(
              n,
              r,
              { enableHardwareAcceleration: !1 },
              Xl(t.tagName),
              e.transformTemplate,
            ),
              rp(t, n));
          }));
      },
    }),
  },
  _g = {
    useVisualState: sp({
      scrapeMotionValuesFromProps: Yl,
      createRenderState: Gl,
    }),
  };
function zg(e, { forwardMotionProps: t = !1 }, n, r) {
  return {
    ...(Wl(e) ? Ig : _g),
    preloadedFeatures: n,
    useRender: bg(t),
    createVisualElement: r,
    Component: e,
  };
}
function ht(e, t, n, r = { passive: !0 }) {
  return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n));
}
const ap = (e) =>
  e.pointerType === "mouse"
    ? typeof e.button != "number" || e.button <= 0
    : e.isPrimary !== !1;
function Zo(e, t = "page") {
  return { point: { x: e[t + "X"], y: e[t + "Y"] } };
}
const Fg = (e) => (t) => ap(t) && e(t, Zo(t));
function mt(e, t, n, r) {
  return ht(e, t, Fg(n), r);
}
const Og = (e, t) => (n) => t(e(n)),
  Ht = (...e) => e.reduce(Og);
function lp(e) {
  let t = null;
  return () => {
    const n = () => {
      t = null;
    };
    return t === null ? ((t = e), n) : !1;
  };
}
const Nc = lp("dragHorizontal"),
  Tc = lp("dragVertical");
function up(e) {
  let t = !1;
  if (e === "y") t = Tc();
  else if (e === "x") t = Nc();
  else {
    const n = Nc(),
      r = Tc();
    n && r
      ? (t = () => {
          (n(), r());
        })
      : (n && n(), r && r());
  }
  return t;
}
function cp() {
  const e = up(!0);
  return e ? (e(), !1) : !0;
}
class Yt {
  constructor(t) {
    ((this.isMounted = !1), (this.node = t));
  }
  update() {}
}
function bc(e, t) {
  const n = "pointer" + (t ? "enter" : "leave"),
    r = "onHover" + (t ? "Start" : "End"),
    i = (o, s) => {
      if (o.pointerType === "touch" || cp()) return;
      const a = e.getProps();
      (e.animationState &&
        a.whileHover &&
        e.animationState.setActive("whileHover", t),
        a[r] && H.update(() => a[r](o, s)));
    };
  return mt(e.current, n, i, { passive: !e.getProps()[r] });
}
class Bg extends Yt {
  mount() {
    this.unmount = Ht(bc(this.node, !0), bc(this.node, !1));
  }
  unmount() {}
}
class Hg extends Yt {
  constructor() {
    (super(...arguments), (this.isActive = !1));
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = !0;
    }
    !t ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = Ht(
      ht(this.node.current, "focus", () => this.onFocus()),
      ht(this.node.current, "blur", () => this.onBlur()),
    );
  }
  unmount() {}
}
const dp = (e, t) => (t ? (e === t ? !0 : dp(e, t.parentElement)) : !1);
function Ts(e, t) {
  if (!t) return;
  const n = new PointerEvent("pointer" + e);
  t(n, Zo(n));
}
class Ug extends Yt {
  constructor() {
    (super(...arguments),
      (this.removeStartListeners = ee),
      (this.removeEndListeners = ee),
      (this.removeAccessibleListeners = ee),
      (this.startPointerPress = (t, n) => {
        if (this.isPressing) return;
        this.removeEndListeners();
        const r = this.node.getProps(),
          o = mt(
            window,
            "pointerup",
            (a, l) => {
              if (!this.checkPressEnd()) return;
              const {
                onTap: u,
                onTapCancel: d,
                globalTapTarget: f,
              } = this.node.getProps();
              H.update(() => {
                !f && !dp(this.node.current, a.target)
                  ? d && d(a, l)
                  : u && u(a, l);
              });
            },
            { passive: !(r.onTap || r.onPointerUp) },
          ),
          s = mt(window, "pointercancel", (a, l) => this.cancelPress(a, l), {
            passive: !(r.onTapCancel || r.onPointerCancel),
          });
        ((this.removeEndListeners = Ht(o, s)), this.startPress(t, n));
      }),
      (this.startAccessiblePress = () => {
        const t = (o) => {
            if (o.key !== "Enter" || this.isPressing) return;
            const s = (a) => {
              a.key !== "Enter" ||
                !this.checkPressEnd() ||
                Ts("up", (l, u) => {
                  const { onTap: d } = this.node.getProps();
                  d && H.update(() => d(l, u));
                });
            };
            (this.removeEndListeners(),
              (this.removeEndListeners = ht(this.node.current, "keyup", s)),
              Ts("down", (a, l) => {
                this.startPress(a, l);
              }));
          },
          n = ht(this.node.current, "keydown", t),
          r = () => {
            this.isPressing && Ts("cancel", (o, s) => this.cancelPress(o, s));
          },
          i = ht(this.node.current, "blur", r);
        this.removeAccessibleListeners = Ht(n, i);
      }));
  }
  startPress(t, n) {
    this.isPressing = !0;
    const { onTapStart: r, whileTap: i } = this.node.getProps();
    (i &&
      this.node.animationState &&
      this.node.animationState.setActive("whileTap", !0),
      r && H.update(() => r(t, n)));
  }
  checkPressEnd() {
    return (
      this.removeEndListeners(),
      (this.isPressing = !1),
      this.node.getProps().whileTap &&
        this.node.animationState &&
        this.node.animationState.setActive("whileTap", !1),
      !cp()
    );
  }
  cancelPress(t, n) {
    if (!this.checkPressEnd()) return;
    const { onTapCancel: r } = this.node.getProps();
    r && H.update(() => r(t, n));
  }
  mount() {
    const t = this.node.getProps(),
      n = mt(
        t.globalTapTarget ? window : this.node.current,
        "pointerdown",
        this.startPointerPress,
        { passive: !(t.onTapStart || t.onPointerStart) },
      ),
      r = ht(this.node.current, "focus", this.startAccessiblePress);
    this.removeStartListeners = Ht(n, r);
  }
  unmount() {
    (this.removeStartListeners(),
      this.removeEndListeners(),
      this.removeAccessibleListeners());
  }
}
const La = new WeakMap(),
  bs = new WeakMap(),
  $g = (e) => {
    const t = La.get(e.target);
    t && t(e);
  },
  Wg = (e) => {
    e.forEach($g);
  };
function Kg({ root: e, ...t }) {
  const n = e || document;
  bs.has(n) || bs.set(n, {});
  const r = bs.get(n),
    i = JSON.stringify(t);
  return (
    r[i] || (r[i] = new IntersectionObserver(Wg, { root: e, ...t })),
    r[i]
  );
}
function Gg(e, t, n) {
  const r = Kg(t);
  return (
    La.set(e, n),
    r.observe(e),
    () => {
      (La.delete(e), r.unobserve(e));
    }
  );
}
const Qg = { some: 0, all: 1 };
class Xg extends Yt {
  constructor() {
    (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(),
      { root: n, margin: r, amount: i = "some", once: o } = t,
      s = {
        root: n ? n.current : void 0,
        rootMargin: r,
        threshold: typeof i == "number" ? i : Qg[i],
      },
      a = (l) => {
        const { isIntersecting: u } = l;
        if (
          this.isInView === u ||
          ((this.isInView = u), o && !u && this.hasEnteredView)
        )
          return;
        (u && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", u));
        const { onViewportEnter: d, onViewportLeave: f } = this.node.getProps(),
          h = u ? d : f;
        h && h(l);
      };
    return Gg(this.node.current, s, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(Yg(t, n)) && this.startObserver();
  }
  unmount() {}
}
function Yg({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const Zg = {
  inView: { Feature: Xg },
  tap: { Feature: Ug },
  focus: { Feature: Hg },
  hover: { Feature: Bg },
};
function fp(e, t) {
  if (!Array.isArray(t)) return !1;
  const n = t.length;
  if (n !== e.length) return !1;
  for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
  return !0;
}
function qg(e) {
  const t = {};
  return (e.values.forEach((n, r) => (t[r] = n.get())), t);
}
function Jg(e) {
  const t = {};
  return (e.values.forEach((n, r) => (t[r] = n.getVelocity())), t);
}
function qo(e, t, n) {
  const r = e.getProps();
  return Zl(r, t, n !== void 0 ? n : r.custom, qg(e), Jg(e));
}
let So = ee;
const hn = (e) => e * 1e3,
  yt = (e) => e / 1e3,
  ev = { current: !1 },
  hp = (e) => Array.isArray(e) && typeof e[0] == "number";
function pp(e) {
  return !!(
    !e ||
    (typeof e == "string" && mp[e]) ||
    hp(e) ||
    (Array.isArray(e) && e.every(pp))
  );
}
const xr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
  mp = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: xr([0, 0.65, 0.55, 1]),
    circOut: xr([0.55, 0, 1, 0.45]),
    backIn: xr([0.31, 0.01, 0.66, -0.59]),
    backOut: xr([0.33, 1.53, 0.69, 0.99]),
  };
function yp(e) {
  if (e) return hp(e) ? xr(e) : Array.isArray(e) ? e.map(yp) : mp[e];
}
function tv(
  e,
  t,
  n,
  {
    delay: r = 0,
    duration: i,
    repeat: o = 0,
    repeatType: s = "loop",
    ease: a,
    times: l,
  } = {},
) {
  const u = { [t]: n };
  l && (u.offset = l);
  const d = yp(a);
  return (
    Array.isArray(d) && (u.easing = d),
    e.animate(u, {
      delay: r,
      duration: i,
      easing: Array.isArray(d) ? "linear" : d,
      fill: "both",
      iterations: o + 1,
      direction: s === "reverse" ? "alternate" : "normal",
    })
  );
}
function nv(e, { repeat: t, repeatType: n = "loop" }) {
  const r = t && n !== "loop" && t % 2 === 1 ? 0 : e.length - 1;
  return e[r];
}
const gp = (e, t, n) =>
    (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
  rv = 1e-7,
  iv = 12;
function ov(e, t, n, r, i) {
  let o,
    s,
    a = 0;
  do ((s = t + (n - t) / 2), (o = gp(s, r, i) - e), o > 0 ? (n = s) : (t = s));
  while (Math.abs(o) > rv && ++a < iv);
  return s;
}
function ci(e, t, n, r) {
  if (e === t && n === r) return ee;
  const i = (o) => ov(o, 0, 1, e, n);
  return (o) => (o === 0 || o === 1 ? o : gp(i(o), t, r));
}
const sv = ci(0.42, 0, 1, 1),
  av = ci(0, 0, 0.58, 1),
  vp = ci(0.42, 0, 0.58, 1),
  lv = (e) => Array.isArray(e) && typeof e[0] != "number",
  xp = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2),
  wp = (e) => (t) => 1 - e(1 - t),
  ql = (e) => 1 - Math.sin(Math.acos(e)),
  kp = wp(ql),
  uv = xp(ql),
  Sp = ci(0.33, 1.53, 0.69, 0.99),
  Jl = wp(Sp),
  cv = xp(Jl),
  dv = (e) =>
    (e *= 2) < 1 ? 0.5 * Jl(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))),
  Ec = {
    linear: ee,
    easeIn: sv,
    easeInOut: vp,
    easeOut: av,
    circIn: ql,
    circInOut: uv,
    circOut: kp,
    backIn: Jl,
    backInOut: cv,
    backOut: Sp,
    anticipate: dv,
  },
  Mc = (e) => {
    if (Array.isArray(e)) {
      So(e.length === 4);
      const [t, n, r, i] = e;
      return ci(t, n, r, i);
    } else if (typeof e == "string") return (So(Ec[e] !== void 0), Ec[e]);
    return e;
  },
  eu = (e, t) => (n) =>
    !!(
      (li(n) && pg.test(n) && n.startsWith(e)) ||
      (t && Object.prototype.hasOwnProperty.call(n, t))
    ),
  jp = (e, t, n) => (r) => {
    if (!li(r)) return r;
    const [i, o, s, a] = r.match(Yo);
    return {
      [e]: parseFloat(i),
      [t]: parseFloat(o),
      [n]: parseFloat(s),
      alpha: a !== void 0 ? parseFloat(a) : 1,
    };
  },
  fv = (e) => Wt(0, 255, e),
  Es = { ...Sn, transform: (e) => Math.round(fv(e)) },
  cn = {
    test: eu("rgb", "red"),
    parse: jp("red", "green", "blue"),
    transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
      "rgba(" +
      Es.transform(e) +
      ", " +
      Es.transform(t) +
      ", " +
      Es.transform(n) +
      ", " +
      Mr(Er.transform(r)) +
      ")",
  };
function hv(e) {
  let t = "",
    n = "",
    r = "",
    i = "";
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (n = e.substring(3, 5)),
        (r = e.substring(5, 7)),
        (i = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (n = e.substring(2, 3)),
        (r = e.substring(3, 4)),
        (i = e.substring(4, 5)),
        (t += t),
        (n += n),
        (r += r),
        (i += i)),
    {
      red: parseInt(t, 16),
      green: parseInt(n, 16),
      blue: parseInt(r, 16),
      alpha: i ? parseInt(i, 16) / 255 : 1,
    }
  );
}
const Ra = { test: eu("#"), parse: hv, transform: cn.transform },
  zn = {
    test: eu("hsl", "hue"),
    parse: jp("hue", "saturation", "lightness"),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
      "hsla(" +
      Math.round(e) +
      ", " +
      lt.transform(Mr(t)) +
      ", " +
      lt.transform(Mr(n)) +
      ", " +
      Mr(Er.transform(r)) +
      ")",
  },
  ke = {
    test: (e) => cn.test(e) || Ra.test(e) || zn.test(e),
    parse: (e) =>
      cn.test(e) ? cn.parse(e) : zn.test(e) ? zn.parse(e) : Ra.parse(e),
    transform: (e) =>
      li(e) ? e : e.hasOwnProperty("red") ? cn.transform(e) : zn.transform(e),
  },
  Q = (e, t, n) => -n * e + n * t + e;
function Ms(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6
      ? e + (t - e) * 6 * n
      : n < 1 / 2
        ? t
        : n < 2 / 3
          ? e + (t - e) * (2 / 3 - n) * 6
          : e
  );
}
function pv({ hue: e, saturation: t, lightness: n, alpha: r }) {
  ((e /= 360), (t /= 100), (n /= 100));
  let i = 0,
    o = 0,
    s = 0;
  if (!t) i = o = s = n;
  else {
    const a = n < 0.5 ? n * (1 + t) : n + t - n * t,
      l = 2 * n - a;
    ((i = Ms(l, a, e + 1 / 3)), (o = Ms(l, a, e)), (s = Ms(l, a, e - 1 / 3)));
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(o * 255),
    blue: Math.round(s * 255),
    alpha: r,
  };
}
const Vs = (e, t, n) => {
    const r = e * e;
    return Math.sqrt(Math.max(0, n * (t * t - r) + r));
  },
  mv = [Ra, cn, zn],
  yv = (e) => mv.find((t) => t.test(e));
function Vc(e) {
  const t = yv(e);
  let n = t.parse(e);
  return (t === zn && (n = pv(n)), n);
}
const Cp = (e, t) => {
  const n = Vc(e),
    r = Vc(t),
    i = { ...n };
  return (o) => (
    (i.red = Vs(n.red, r.red, o)),
    (i.green = Vs(n.green, r.green, o)),
    (i.blue = Vs(n.blue, r.blue, o)),
    (i.alpha = Q(n.alpha, r.alpha, o)),
    cn.transform(i)
  );
};
function gv(e) {
  var t, n;
  return (
    isNaN(e) &&
    li(e) &&
    (((t = e.match(Yo)) === null || t === void 0 ? void 0 : t.length) || 0) +
      (((n = e.match(Yh)) === null || n === void 0 ? void 0 : n.length) || 0) >
      0
  );
}
const Pp = { regex: fg, countKey: "Vars", token: "${v}", parse: ee },
  Np = { regex: Yh, countKey: "Colors", token: "${c}", parse: ke.parse },
  Tp = { regex: Yo, countKey: "Numbers", token: "${n}", parse: Sn.parse };
function Ls(e, { regex: t, countKey: n, token: r, parse: i }) {
  const o = e.tokenised.match(t);
  o &&
    ((e["num" + n] = o.length),
    (e.tokenised = e.tokenised.replace(t, r)),
    e.values.push(...o.map(i)));
}
function jo(e) {
  const t = e.toString(),
    n = {
      value: t,
      tokenised: t,
      values: [],
      numVars: 0,
      numColors: 0,
      numNumbers: 0,
    };
  return (n.value.includes("var(--") && Ls(n, Pp), Ls(n, Np), Ls(n, Tp), n);
}
function bp(e) {
  return jo(e).values;
}
function Ep(e) {
  const { values: t, numColors: n, numVars: r, tokenised: i } = jo(e),
    o = t.length;
  return (s) => {
    let a = i;
    for (let l = 0; l < o; l++)
      l < r
        ? (a = a.replace(Pp.token, s[l]))
        : l < r + n
          ? (a = a.replace(Np.token, ke.transform(s[l])))
          : (a = a.replace(Tp.token, Mr(s[l])));
    return a;
  };
}
const vv = (e) => (typeof e == "number" ? 0 : e);
function xv(e) {
  const t = bp(e);
  return Ep(e)(t.map(vv));
}
const Kt = {
    test: gv,
    parse: bp,
    createTransformer: Ep,
    getAnimatableNone: xv,
  },
  Mp = (e, t) => (n) => `${n > 0 ? t : e}`;
function Vp(e, t) {
  return typeof e == "number"
    ? (n) => Q(e, t, n)
    : ke.test(e)
      ? Cp(e, t)
      : e.startsWith("var(")
        ? Mp(e, t)
        : Rp(e, t);
}
const Lp = (e, t) => {
    const n = [...e],
      r = n.length,
      i = e.map((o, s) => Vp(o, t[s]));
    return (o) => {
      for (let s = 0; s < r; s++) n[s] = i[s](o);
      return n;
    };
  },
  wv = (e, t) => {
    const n = { ...e, ...t },
      r = {};
    for (const i in n)
      e[i] !== void 0 && t[i] !== void 0 && (r[i] = Vp(e[i], t[i]));
    return (i) => {
      for (const o in r) n[o] = r[o](i);
      return n;
    };
  },
  Rp = (e, t) => {
    const n = Kt.createTransformer(t),
      r = jo(e),
      i = jo(t);
    return r.numVars === i.numVars &&
      r.numColors === i.numColors &&
      r.numNumbers >= i.numNumbers
      ? Ht(Lp(r.values, i.values), n)
      : Mp(e, t);
  },
  qr = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r;
  },
  Lc = (e, t) => (n) => Q(e, t, n);
function kv(e) {
  return typeof e == "number"
    ? Lc
    : typeof e == "string"
      ? ke.test(e)
        ? Cp
        : Rp
      : Array.isArray(e)
        ? Lp
        : typeof e == "object"
          ? wv
          : Lc;
}
function Sv(e, t, n) {
  const r = [],
    i = n || kv(e[0]),
    o = e.length - 1;
  for (let s = 0; s < o; s++) {
    let a = i(e[s], e[s + 1]);
    if (t) {
      const l = Array.isArray(t) ? t[s] || ee : t;
      a = Ht(l, a);
    }
    r.push(a);
  }
  return r;
}
function Ap(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
  const o = e.length;
  if ((So(o === t.length), o === 1)) return () => t[0];
  e[0] > e[o - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  const s = Sv(t, r, i),
    a = s.length,
    l = (u) => {
      let d = 0;
      if (a > 1) for (; d < e.length - 2 && !(u < e[d + 1]); d++);
      const f = qr(e[d], e[d + 1], u);
      return s[d](f);
    };
  return n ? (u) => l(Wt(e[0], e[o - 1], u)) : l;
}
function jv(e, t) {
  const n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    const i = qr(0, t, r);
    e.push(Q(n, 1, i));
  }
}
function Cv(e) {
  const t = [0];
  return (jv(t, e.length - 1), t);
}
function Pv(e, t) {
  return e.map((n) => n * t);
}
function Nv(e, t) {
  return e.map(() => t || vp).splice(0, e.length - 1);
}
function Co({
  duration: e = 300,
  keyframes: t,
  times: n,
  ease: r = "easeInOut",
}) {
  const i = lv(r) ? r.map(Mc) : Mc(r),
    o = { done: !1, value: t[0] },
    s = Pv(n && n.length === t.length ? n : Cv(t), e),
    a = Ap(s, t, { ease: Array.isArray(i) ? i : Nv(t, i) });
  return {
    calculatedDuration: e,
    next: (l) => ((o.value = a(l)), (o.done = l >= e), o),
  };
}
function Dp(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const Tv = 5;
function Ip(e, t, n) {
  const r = Math.max(t - Tv, 0);
  return Dp(n - e(r), t - r);
}
const Rs = 0.001,
  bv = 0.01,
  Ev = 10,
  Mv = 0.05,
  Vv = 1;
function Lv({
  duration: e = 800,
  bounce: t = 0.25,
  velocity: n = 0,
  mass: r = 1,
}) {
  let i,
    o,
    s = 1 - t;
  ((s = Wt(Mv, Vv, s)),
    (e = Wt(bv, Ev, yt(e))),
    s < 1
      ? ((i = (u) => {
          const d = u * s,
            f = d * e,
            h = d - n,
            y = Aa(u, s),
            x = Math.exp(-f);
          return Rs - (h / y) * x;
        }),
        (o = (u) => {
          const f = u * s * e,
            h = f * n + n,
            y = Math.pow(s, 2) * Math.pow(u, 2) * e,
            x = Math.exp(-f),
            v = Aa(Math.pow(u, 2), s);
          return ((-i(u) + Rs > 0 ? -1 : 1) * ((h - y) * x)) / v;
        }))
      : ((i = (u) => {
          const d = Math.exp(-u * e),
            f = (u - n) * e + 1;
          return -Rs + d * f;
        }),
        (o = (u) => {
          const d = Math.exp(-u * e),
            f = (n - u) * (e * e);
          return d * f;
        })));
  const a = 5 / e,
    l = Av(i, o, a);
  if (((e = hn(e)), isNaN(l)))
    return { stiffness: 100, damping: 10, duration: e };
  {
    const u = Math.pow(l, 2) * r;
    return { stiffness: u, damping: s * 2 * Math.sqrt(r * u), duration: e };
  }
}
const Rv = 12;
function Av(e, t, n) {
  let r = n;
  for (let i = 1; i < Rv; i++) r = r - e(r) / t(r);
  return r;
}
function Aa(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const Dv = ["duration", "bounce"],
  Iv = ["stiffness", "damping", "mass"];
function Rc(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function _v(e) {
  let t = {
    velocity: 0,
    stiffness: 100,
    damping: 10,
    mass: 1,
    isResolvedFromDuration: !1,
    ...e,
  };
  if (!Rc(e, Iv) && Rc(e, Dv)) {
    const n = Lv(e);
    ((t = { ...t, ...n, mass: 1 }), (t.isResolvedFromDuration = !0));
  }
  return t;
}
function _p({ keyframes: e, restDelta: t, restSpeed: n, ...r }) {
  const i = e[0],
    o = e[e.length - 1],
    s = { done: !1, value: i },
    {
      stiffness: a,
      damping: l,
      mass: u,
      duration: d,
      velocity: f,
      isResolvedFromDuration: h,
    } = _v({ ...r, velocity: -yt(r.velocity || 0) }),
    y = f || 0,
    x = l / (2 * Math.sqrt(a * u)),
    v = o - i,
    C = yt(Math.sqrt(a / u)),
    g = Math.abs(v) < 5;
  (n || (n = g ? 0.01 : 2), t || (t = g ? 0.005 : 0.5));
  let p;
  if (x < 1) {
    const m = Aa(C, x);
    p = (w) => {
      const j = Math.exp(-x * C * w);
      return (
        o - j * (((y + x * C * v) / m) * Math.sin(m * w) + v * Math.cos(m * w))
      );
    };
  } else if (x === 1) p = (m) => o - Math.exp(-C * m) * (v + (y + C * v) * m);
  else {
    const m = C * Math.sqrt(x * x - 1);
    p = (w) => {
      const j = Math.exp(-x * C * w),
        T = Math.min(m * w, 300);
      return (
        o - (j * ((y + x * C * v) * Math.sinh(T) + m * v * Math.cosh(T))) / m
      );
    };
  }
  return {
    calculatedDuration: (h && d) || null,
    next: (m) => {
      const w = p(m);
      if (h) s.done = m >= d;
      else {
        let j = y;
        m !== 0 && (x < 1 ? (j = Ip(p, m, w)) : (j = 0));
        const T = Math.abs(j) <= n,
          b = Math.abs(o - w) <= t;
        s.done = T && b;
      }
      return ((s.value = s.done ? o : w), s);
    },
  };
}
function Ac({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: i = 10,
  bounceStiffness: o = 500,
  modifyTarget: s,
  min: a,
  max: l,
  restDelta: u = 0.5,
  restSpeed: d,
}) {
  const f = e[0],
    h = { done: !1, value: f },
    y = (N) => (a !== void 0 && N < a) || (l !== void 0 && N > l),
    x = (N) =>
      a === void 0
        ? l
        : l === void 0 || Math.abs(a - N) < Math.abs(l - N)
          ? a
          : l;
  let v = n * t;
  const C = f + v,
    g = s === void 0 ? C : s(C);
  g !== C && (v = g - f);
  const p = (N) => -v * Math.exp(-N / r),
    m = (N) => g + p(N),
    w = (N) => {
      const V = p(N),
        R = m(N);
      ((h.done = Math.abs(V) <= u), (h.value = h.done ? g : R));
    };
  let j, T;
  const b = (N) => {
    y(h.value) &&
      ((j = N),
      (T = _p({
        keyframes: [h.value, x(h.value)],
        velocity: Ip(m, N, h.value),
        damping: i,
        stiffness: o,
        restDelta: u,
        restSpeed: d,
      })));
  };
  return (
    b(0),
    {
      calculatedDuration: null,
      next: (N) => {
        let V = !1;
        return (
          !T && j === void 0 && ((V = !0), w(N), b(N)),
          j !== void 0 && N > j ? T.next(N - j) : (!V && w(N), h)
        );
      },
    }
  );
}
const zv = (e) => {
    const t = ({ timestamp: n }) => e(n);
    return {
      start: () => H.update(t, !0),
      stop: () => kt(t),
      now: () => (ge.isProcessing ? ge.timestamp : performance.now()),
    };
  },
  Dc = 2e4;
function Ic(e) {
  let t = 0;
  const n = 50;
  let r = e.next(t);
  for (; !r.done && t < Dc; ) ((t += n), (r = e.next(t)));
  return t >= Dc ? 1 / 0 : t;
}
const Fv = { decay: Ac, inertia: Ac, tween: Co, keyframes: Co, spring: _p };
function Po({
  autoplay: e = !0,
  delay: t = 0,
  driver: n = zv,
  keyframes: r,
  type: i = "keyframes",
  repeat: o = 0,
  repeatDelay: s = 0,
  repeatType: a = "loop",
  onPlay: l,
  onStop: u,
  onComplete: d,
  onUpdate: f,
  ...h
}) {
  let y = 1,
    x = !1,
    v,
    C;
  const g = () => {
    C = new Promise((D) => {
      v = D;
    });
  };
  g();
  let p;
  const m = Fv[i] || Co;
  let w;
  m !== Co &&
    typeof r[0] != "number" &&
    ((w = Ap([0, 100], r, { clamp: !1 })), (r = [0, 100]));
  const j = m({ ...h, keyframes: r });
  let T;
  a === "mirror" &&
    (T = m({
      ...h,
      keyframes: [...r].reverse(),
      velocity: -(h.velocity || 0),
    }));
  let b = "idle",
    N = null,
    V = null,
    R = null;
  j.calculatedDuration === null && o && (j.calculatedDuration = Ic(j));
  const { calculatedDuration: oe } = j;
  let ue = 1 / 0,
    we = 1 / 0;
  oe !== null && ((ue = oe + s), (we = ue * (o + 1) - s));
  let se = 0;
  const Ct = (D) => {
      if (V === null) return;
      (y > 0 && (V = Math.min(V, D)),
        y < 0 && (V = Math.min(D - we / y, V)),
        N !== null ? (se = N) : (se = Math.round(D - V) * y));
      const W = se - t * (y >= 0 ? 1 : -1),
        Zt = y >= 0 ? W < 0 : W > we;
      ((se = Math.max(W, 0)), b === "finished" && N === null && (se = we));
      let nt = se,
        jn = j;
      if (o) {
        const Jo = Math.min(se, we) / ue;
        let fi = Math.floor(Jo),
          Jt = Jo % 1;
        (!Jt && Jo >= 1 && (Jt = 1),
          Jt === 1 && fi--,
          (fi = Math.min(fi, o + 1)),
          !!(fi % 2) &&
            (a === "reverse"
              ? ((Jt = 1 - Jt), s && (Jt -= s / ue))
              : a === "mirror" && (jn = T)),
          (nt = Wt(0, 1, Jt) * ue));
      }
      const Le = Zt ? { done: !1, value: r[0] } : jn.next(nt);
      w && (Le.value = w(Le.value));
      let { done: qt } = Le;
      !Zt && oe !== null && (qt = y >= 0 ? se >= we : se <= 0);
      const jm = N === null && (b === "finished" || (b === "running" && qt));
      return (f && f(Le.value), jm && E(), Le);
    },
    q = () => {
      (p && p.stop(), (p = void 0));
    },
    Oe = () => {
      ((b = "idle"), q(), v(), g(), (V = R = null));
    },
    E = () => {
      ((b = "finished"), d && d(), q(), v());
    },
    A = () => {
      if (x) return;
      p || (p = n(Ct));
      const D = p.now();
      (l && l(),
        N !== null ? (V = D - N) : (!V || b === "finished") && (V = D),
        b === "finished" && g(),
        (R = V),
        (N = null),
        (b = "running"),
        p.start());
    };
  e && A();
  const I = {
    then(D, W) {
      return C.then(D, W);
    },
    get time() {
      return yt(se);
    },
    set time(D) {
      ((D = hn(D)),
        (se = D),
        N !== null || !p || y === 0 ? (N = D) : (V = p.now() - D / y));
    },
    get duration() {
      const D = j.calculatedDuration === null ? Ic(j) : j.calculatedDuration;
      return yt(D);
    },
    get speed() {
      return y;
    },
    set speed(D) {
      D === y || !p || ((y = D), (I.time = yt(se)));
    },
    get state() {
      return b;
    },
    play: A,
    pause: () => {
      ((b = "paused"), (N = se));
    },
    stop: () => {
      ((x = !0), b !== "idle" && ((b = "idle"), u && u(), Oe()));
    },
    cancel: () => {
      (R !== null && Ct(R), Oe());
    },
    complete: () => {
      b = "finished";
    },
    sample: (D) => ((V = 0), Ct(D)),
  };
  return I;
}
function Ov(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const Bv = Ov(() => Object.hasOwnProperty.call(Element.prototype, "animate")),
  Hv = new Set([
    "opacity",
    "clipPath",
    "filter",
    "transform",
    "backgroundColor",
  ]),
  Li = 10,
  Uv = 2e4,
  $v = (e, t) => t.type === "spring" || e === "backgroundColor" || !pp(t.ease);
function Wv(e, t, { onUpdate: n, onComplete: r, ...i }) {
  if (
    !(
      Bv() &&
      Hv.has(t) &&
      !i.repeatDelay &&
      i.repeatType !== "mirror" &&
      i.damping !== 0 &&
      i.type !== "inertia"
    )
  )
    return !1;
  let s = !1,
    a,
    l,
    u = !1;
  const d = () => {
    l = new Promise((m) => {
      a = m;
    });
  };
  d();
  let { keyframes: f, duration: h = 300, ease: y, times: x } = i;
  if ($v(t, i)) {
    const m = Po({ ...i, repeat: 0, delay: 0 });
    let w = { done: !1, value: f[0] };
    const j = [];
    let T = 0;
    for (; !w.done && T < Uv; ) ((w = m.sample(T)), j.push(w.value), (T += Li));
    ((x = void 0), (f = j), (h = T - Li), (y = "linear"));
  }
  const v = tv(e.owner.current, t, f, { ...i, duration: h, ease: y, times: x }),
    C = () => {
      ((u = !1), v.cancel());
    },
    g = () => {
      ((u = !0), H.update(C), a(), d());
    };
  return (
    (v.onfinish = () => {
      u || (e.set(nv(f, i)), r && r(), g());
    }),
    {
      then(m, w) {
        return l.then(m, w);
      },
      attachTimeline(m) {
        return ((v.timeline = m), (v.onfinish = null), ee);
      },
      get time() {
        return yt(v.currentTime || 0);
      },
      set time(m) {
        v.currentTime = hn(m);
      },
      get speed() {
        return v.playbackRate;
      },
      set speed(m) {
        v.playbackRate = m;
      },
      get duration() {
        return yt(h);
      },
      play: () => {
        s || (v.play(), kt(C));
      },
      pause: () => v.pause(),
      stop: () => {
        if (((s = !0), v.playState === "idle")) return;
        const { currentTime: m } = v;
        if (m) {
          const w = Po({ ...i, autoplay: !1 });
          e.setWithVelocity(w.sample(m - Li).value, w.sample(m).value, Li);
        }
        g();
      },
      complete: () => {
        u || v.finish();
      },
      cancel: g,
    }
  );
}
function Kv({ keyframes: e, delay: t, onUpdate: n, onComplete: r }) {
  const i = () => (
    n && n(e[e.length - 1]),
    r && r(),
    {
      time: 0,
      speed: 1,
      duration: 0,
      play: ee,
      pause: ee,
      stop: ee,
      then: (o) => (o(), Promise.resolve()),
      cancel: ee,
      complete: ee,
    }
  );
  return t
    ? Po({ keyframes: [0, 1], duration: 0, delay: t, onComplete: i })
    : i();
}
const Gv = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  Qv = (e) => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  Xv = { type: "keyframes", duration: 0.8 },
  Yv = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  Zv = (e, { keyframes: t }) =>
    t.length > 2
      ? Xv
      : kn.has(e)
        ? e.startsWith("scale")
          ? Qv(t[1])
          : Gv
        : Yv,
  Da = (e, t) =>
    e === "zIndex"
      ? !1
      : !!(
          typeof t == "number" ||
          Array.isArray(t) ||
          (typeof t == "string" &&
            (Kt.test(t) || t === "0") &&
            !t.startsWith("url("))
        ),
  qv = new Set(["brightness", "contrast", "saturate", "opacity"]);
function Jv(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow") return e;
  const [r] = n.match(Yo) || [];
  if (!r) return e;
  const i = n.replace(r, "");
  let o = qv.has(t) ? 1 : 0;
  return (r !== n && (o *= 100), t + "(" + o + i + ")");
}
const e1 = /([a-z-]*)\(.*?\)/g,
  Ia = {
    ...Kt,
    getAnimatableNone: (e) => {
      const t = e.match(e1);
      return t ? t.map(Jv).join(" ") : e;
    },
  },
  t1 = {
    ...Zh,
    color: ke,
    backgroundColor: ke,
    outlineColor: ke,
    fill: ke,
    stroke: ke,
    borderColor: ke,
    borderTopColor: ke,
    borderRightColor: ke,
    borderBottomColor: ke,
    borderLeftColor: ke,
    filter: Ia,
    WebkitFilter: Ia,
  },
  tu = (e) => t1[e];
function zp(e, t) {
  let n = tu(e);
  return (
    n !== Ia && (n = Kt),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
  );
}
const Fp = (e) => /^0[^.\s]+$/.test(e);
function n1(e) {
  if (typeof e == "number") return e === 0;
  if (e !== null) return e === "none" || e === "0" || Fp(e);
}
function r1(e, t, n, r) {
  const i = Da(t, n);
  let o;
  Array.isArray(n) ? (o = [...n]) : (o = [null, n]);
  const s = r.from !== void 0 ? r.from : e.get();
  let a;
  const l = [];
  for (let u = 0; u < o.length; u++)
    (o[u] === null && (o[u] = u === 0 ? s : o[u - 1]),
      n1(o[u]) && l.push(u),
      typeof o[u] == "string" && o[u] !== "none" && o[u] !== "0" && (a = o[u]));
  if (i && l.length && a)
    for (let u = 0; u < l.length; u++) {
      const d = l[u];
      o[d] = zp(t, a);
    }
  return o;
}
function i1({
  when: e,
  delay: t,
  delayChildren: n,
  staggerChildren: r,
  staggerDirection: i,
  repeat: o,
  repeatType: s,
  repeatDelay: a,
  from: l,
  elapsed: u,
  ...d
}) {
  return !!Object.keys(d).length;
}
function nu(e, t) {
  return e[t] || e.default || e;
}
const o1 = { skipAnimations: !1 },
  ru =
    (e, t, n, r = {}) =>
    (i) => {
      const o = nu(r, e) || {},
        s = o.delay || r.delay || 0;
      let { elapsed: a = 0 } = r;
      a = a - hn(s);
      const l = r1(t, e, n, o),
        u = l[0],
        d = l[l.length - 1],
        f = Da(e, u),
        h = Da(e, d);
      let y = {
        keyframes: l,
        velocity: t.getVelocity(),
        ease: "easeOut",
        ...o,
        delay: -a,
        onUpdate: (x) => {
          (t.set(x), o.onUpdate && o.onUpdate(x));
        },
        onComplete: () => {
          (i(), o.onComplete && o.onComplete());
        },
      };
      if (
        (i1(o) || (y = { ...y, ...Zv(e, y) }),
        y.duration && (y.duration = hn(y.duration)),
        y.repeatDelay && (y.repeatDelay = hn(y.repeatDelay)),
        !f || !h || ev.current || o.type === !1 || o1.skipAnimations)
      )
        return Kv(y);
      if (
        !r.isHandoff &&
        t.owner &&
        t.owner.current instanceof HTMLElement &&
        !t.owner.getProps().onUpdate
      ) {
        const x = Wv(t, e, y);
        if (x) return x;
      }
      return Po(y);
    };
function No(e) {
  return !!(Ve(e) && e.add);
}
const Op = (e) => /^\-?\d*\.?\d+$/.test(e);
function iu(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function ou(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
class su {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return (iu(this.subscriptions, t), () => ou(this.subscriptions, t));
  }
  notify(t, n, r) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1) this.subscriptions[0](t, n, r);
      else
        for (let o = 0; o < i; o++) {
          const s = this.subscriptions[o];
          s && s(t, n, r);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const s1 = (e) => !isNaN(parseFloat(e));
class a1 {
  constructor(t, n = {}) {
    ((this.version = "10.18.0"),
      (this.timeDelta = 0),
      (this.lastUpdated = 0),
      (this.canTrackVelocity = !1),
      (this.events = {}),
      (this.updateAndNotify = (r, i = !0) => {
        ((this.prev = this.current), (this.current = r));
        const { delta: o, timestamp: s } = ge;
        (this.lastUpdated !== s &&
          ((this.timeDelta = o),
          (this.lastUpdated = s),
          H.postRender(this.scheduleVelocityCheck)),
          this.prev !== this.current &&
            this.events.change &&
            this.events.change.notify(this.current),
          this.events.velocityChange &&
            this.events.velocityChange.notify(this.getVelocity()),
          i &&
            this.events.renderRequest &&
            this.events.renderRequest.notify(this.current));
      }),
      (this.scheduleVelocityCheck = () => H.postRender(this.velocityCheck)),
      (this.velocityCheck = ({ timestamp: r }) => {
        r !== this.lastUpdated &&
          ((this.prev = this.current),
          this.events.velocityChange &&
            this.events.velocityChange.notify(this.getVelocity()));
      }),
      (this.hasAnimated = !1),
      (this.prev = this.current = t),
      (this.canTrackVelocity = s1(this.current)),
      (this.owner = n.owner));
  }
  onChange(t) {
    return this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new su());
    const r = this.events[t].add(n);
    return t === "change"
      ? () => {
          (r(),
            H.read(() => {
              this.events.change.getSize() || this.stop();
            }));
        }
      : r;
  }
  clearListeners() {
    for (const t in this.events) this.events[t].clear();
  }
  attach(t, n) {
    ((this.passiveEffect = t), (this.stopPassiveEffect = n));
  }
  set(t, n = !0) {
    !n || !this.passiveEffect
      ? this.updateAndNotify(t, n)
      : this.passiveEffect(t, this.updateAndNotify);
  }
  setWithVelocity(t, n, r) {
    (this.set(n), (this.prev = t), (this.timeDelta = r));
  }
  jump(t) {
    (this.updateAndNotify(t),
      (this.prev = t),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    return this.canTrackVelocity
      ? Dp(parseFloat(this.current) - parseFloat(this.prev), this.timeDelta)
      : 0;
  }
  start(t) {
    return (
      this.stop(),
      new Promise((n) => {
        ((this.hasAnimated = !0),
          (this.animation = t(n)),
          this.events.animationStart && this.events.animationStart.notify());
      }).then(() => {
        (this.events.animationComplete &&
          this.events.animationComplete.notify(),
          this.clearAnimation());
      })
    );
  }
  stop() {
    (this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation());
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    (this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
}
function er(e, t) {
  return new a1(e, t);
}
const Bp = (e) => (t) => t.test(e),
  l1 = { test: (e) => e === "auto", parse: (e) => e },
  Hp = [Sn, L, lt, Nt, yg, mg, l1],
  hr = (e) => Hp.find(Bp(e)),
  u1 = [...Hp, ke, Kt],
  c1 = (e) => u1.find(Bp(e));
function d1(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, er(n));
}
function f1(e, t) {
  const n = qo(e, t);
  let {
    transitionEnd: r = {},
    transition: i = {},
    ...o
  } = n ? e.makeTargetAnimatable(n, !1) : {};
  o = { ...o, ...r };
  for (const s in o) {
    const a = Mg(o[s]);
    d1(e, s, a);
  }
}
function h1(e, t, n) {
  var r, i;
  const o = Object.keys(t).filter((a) => !e.hasValue(a)),
    s = o.length;
  if (s)
    for (let a = 0; a < s; a++) {
      const l = o[a],
        u = t[l];
      let d = null;
      (Array.isArray(u) && (d = u[0]),
        d === null &&
          (d =
            (i = (r = n[l]) !== null && r !== void 0 ? r : e.readValue(l)) !==
              null && i !== void 0
              ? i
              : t[l]),
        d != null &&
          (typeof d == "string" && (Op(d) || Fp(d))
            ? (d = parseFloat(d))
            : !c1(d) && Kt.test(u) && (d = zp(l, u)),
          e.addValue(l, er(d, { owner: e })),
          n[l] === void 0 && (n[l] = d),
          d !== null && e.setBaseTarget(l, d)));
    }
}
function p1(e, t) {
  return t ? (t[e] || t.default || t).from : void 0;
}
function m1(e, t, n) {
  const r = {};
  for (const i in e) {
    const o = p1(i, t);
    if (o !== void 0) r[i] = o;
    else {
      const s = n.getValue(i);
      s && (r[i] = s.get());
    }
  }
  return r;
}
function y1({ protectedKeys: e, needsAnimating: t }, n) {
  const r = e.hasOwnProperty(n) && t[n] !== !0;
  return ((t[n] = !1), r);
}
function g1(e, t) {
  const n = e.get();
  if (Array.isArray(t)) {
    for (let r = 0; r < t.length; r++) if (t[r] !== n) return !0;
  } else return n !== t;
}
function Up(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
  let {
    transition: o = e.getDefaultTransition(),
    transitionEnd: s,
    ...a
  } = e.makeTargetAnimatable(t);
  const l = e.getValue("willChange");
  r && (o = r);
  const u = [],
    d = i && e.animationState && e.animationState.getState()[i];
  for (const f in a) {
    const h = e.getValue(f),
      y = a[f];
    if (!h || y === void 0 || (d && y1(d, f))) continue;
    const x = { delay: n, elapsed: 0, ...nu(o || {}, f) };
    if (window.HandoffAppearAnimations) {
      const g = e.getProps()[$h];
      if (g) {
        const p = window.HandoffAppearAnimations(g, f, h, H);
        p !== null && ((x.elapsed = p), (x.isHandoff = !0));
      }
    }
    let v = !x.isHandoff && !g1(h, y);
    if (
      (x.type === "spring" && (h.getVelocity() || x.velocity) && (v = !1),
      h.animation && (v = !1),
      v)
    )
      continue;
    h.start(ru(f, h, y, e.shouldReduceMotion && kn.has(f) ? { type: !1 } : x));
    const C = h.animation;
    (No(l) && (l.add(f), C.then(() => l.remove(f))), u.push(C));
  }
  return (
    s &&
      Promise.all(u).then(() => {
        s && f1(e, s);
      }),
    u
  );
}
function _a(e, t, n = {}) {
  const r = qo(e, t, n.custom);
  let { transition: i = e.getDefaultTransition() || {} } = r || {};
  n.transitionOverride && (i = n.transitionOverride);
  const o = r ? () => Promise.all(Up(e, r, n)) : () => Promise.resolve(),
    s =
      e.variantChildren && e.variantChildren.size
        ? (l = 0) => {
            const {
              delayChildren: u = 0,
              staggerChildren: d,
              staggerDirection: f,
            } = i;
            return v1(e, t, u + l, d, f, n);
          }
        : () => Promise.resolve(),
    { when: a } = i;
  if (a) {
    const [l, u] = a === "beforeChildren" ? [o, s] : [s, o];
    return l().then(() => u());
  } else return Promise.all([o(), s(n.delay)]);
}
function v1(e, t, n = 0, r = 0, i = 1, o) {
  const s = [],
    a = (e.variantChildren.size - 1) * r,
    l = i === 1 ? (u = 0) => u * r : (u = 0) => a - u * r;
  return (
    Array.from(e.variantChildren)
      .sort(x1)
      .forEach((u, d) => {
        (u.notify("AnimationStart", t),
          s.push(
            _a(u, t, { ...o, delay: n + l(d) }).then(() =>
              u.notify("AnimationComplete", t),
            ),
          ));
      }),
    Promise.all(s)
  );
}
function x1(e, t) {
  return e.sortNodePosition(t);
}
function w1(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let r;
  if (Array.isArray(t)) {
    const i = t.map((o) => _a(e, o, n));
    r = Promise.all(i);
  } else if (typeof t == "string") r = _a(e, t, n);
  else {
    const i = typeof t == "function" ? qo(e, t, n.custom) : t;
    r = Promise.all(Up(e, i, n));
  }
  return r.then(() => e.notify("AnimationComplete", t));
}
const k1 = [...Hl].reverse(),
  S1 = Hl.length;
function j1(e) {
  return (t) =>
    Promise.all(t.map(({ animation: n, options: r }) => w1(e, n, r)));
}
function C1(e) {
  let t = j1(e);
  const n = N1();
  let r = !0;
  const i = (l, u) => {
    const d = qo(e, u);
    if (d) {
      const { transition: f, transitionEnd: h, ...y } = d;
      l = { ...l, ...y, ...h };
    }
    return l;
  };
  function o(l) {
    t = l(e);
  }
  function s(l, u) {
    const d = e.getProps(),
      f = e.getVariantContext(!0) || {},
      h = [],
      y = new Set();
    let x = {},
      v = 1 / 0;
    for (let g = 0; g < S1; g++) {
      const p = k1[g],
        m = n[p],
        w = d[p] !== void 0 ? d[p] : f[p],
        j = Yr(w),
        T = p === u ? m.isActive : null;
      T === !1 && (v = g);
      let b = w === f[p] && w !== d[p] && j;
      if (
        (b && r && e.manuallyAnimateOnMount && (b = !1),
        (m.protectedKeys = { ...x }),
        (!m.isActive && T === null) ||
          (!w && !m.prevProp) ||
          Qo(w) ||
          typeof w == "boolean")
      )
        continue;
      let V =
          P1(m.prevProp, w) ||
          (p === u && m.isActive && !b && j) ||
          (g > v && j),
        R = !1;
      const oe = Array.isArray(w) ? w : [w];
      let ue = oe.reduce(i, {});
      T === !1 && (ue = {});
      const { prevResolvedValues: we = {} } = m,
        se = { ...we, ...ue },
        Ct = (q) => {
          ((V = !0),
            y.has(q) && ((R = !0), y.delete(q)),
            (m.needsAnimating[q] = !0));
        };
      for (const q in se) {
        const Oe = ue[q],
          E = we[q];
        if (x.hasOwnProperty(q)) continue;
        let A = !1;
        (ko(Oe) && ko(E) ? (A = !fp(Oe, E)) : (A = Oe !== E),
          A
            ? Oe !== void 0
              ? Ct(q)
              : y.add(q)
            : Oe !== void 0 && y.has(q)
              ? Ct(q)
              : (m.protectedKeys[q] = !0));
      }
      ((m.prevProp = w),
        (m.prevResolvedValues = ue),
        m.isActive && (x = { ...x, ...ue }),
        r && e.blockInitialAnimation && (V = !1),
        V &&
          (!b || R) &&
          h.push(
            ...oe.map((q) => ({ animation: q, options: { type: p, ...l } })),
          ));
    }
    if (y.size) {
      const g = {};
      (y.forEach((p) => {
        const m = e.getBaseTarget(p);
        m !== void 0 && (g[p] = m);
      }),
        h.push({ animation: g }));
    }
    let C = !!h.length;
    return (
      r &&
        (d.initial === !1 || d.initial === d.animate) &&
        !e.manuallyAnimateOnMount &&
        (C = !1),
      (r = !1),
      C ? t(h) : Promise.resolve()
    );
  }
  function a(l, u, d) {
    var f;
    if (n[l].isActive === u) return Promise.resolve();
    ((f = e.variantChildren) === null ||
      f === void 0 ||
      f.forEach((y) => {
        var x;
        return (x = y.animationState) === null || x === void 0
          ? void 0
          : x.setActive(l, u);
      }),
      (n[l].isActive = u));
    const h = s(d, l);
    for (const y in n) n[y].protectedKeys = {};
    return h;
  }
  return {
    animateChanges: s,
    setActive: a,
    setAnimateFunction: o,
    getState: () => n,
  };
}
function P1(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !fp(t, e) : !1;
}
function en(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function N1() {
  return {
    animate: en(!0),
    whileInView: en(),
    whileHover: en(),
    whileTap: en(),
    whileDrag: en(),
    whileFocus: en(),
    exit: en(),
  };
}
class T1 extends Yt {
  constructor(t) {
    (super(t), t.animationState || (t.animationState = C1(t)));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    (this.unmount(), Qo(t) && (this.unmount = t.subscribe(this.node)));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(),
      { animate: n } = this.node.prevProps || {};
    t !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {}
}
let b1 = 0;
class E1 extends Yt {
  constructor() {
    (super(...arguments), (this.id = b1++));
  }
  update() {
    if (!this.node.presenceContext) return;
    const {
        isPresent: t,
        onExitComplete: n,
        custom: r,
      } = this.node.presenceContext,
      { isPresent: i } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === i) return;
    const o = this.node.animationState.setActive("exit", !t, {
      custom: r ?? this.node.getProps().custom,
    });
    n && !t && o.then(() => n(this.id));
  }
  mount() {
    const { register: t } = this.node.presenceContext || {};
    t && (this.unmount = t(this.id));
  }
  unmount() {}
}
const M1 = { animation: { Feature: T1 }, exit: { Feature: E1 } },
  _c = (e, t) => Math.abs(e - t);
function V1(e, t) {
  const n = _c(e.x, t.x),
    r = _c(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
class $p {
  constructor(
    t,
    n,
    { transformPagePoint: r, contextWindow: i, dragSnapToOrigin: o = !1 } = {},
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const f = Ds(this.lastMoveEventInfo, this.history),
          h = this.startEvent !== null,
          y = V1(f.offset, { x: 0, y: 0 }) >= 3;
        if (!h && !y) return;
        const { point: x } = f,
          { timestamp: v } = ge;
        this.history.push({ ...x, timestamp: v });
        const { onStart: C, onMove: g } = this.handlers;
        (h ||
          (C && C(this.lastMoveEvent, f),
          (this.startEvent = this.lastMoveEvent)),
          g && g(this.lastMoveEvent, f));
      }),
      (this.handlePointerMove = (f, h) => {
        ((this.lastMoveEvent = f),
          (this.lastMoveEventInfo = As(h, this.transformPagePoint)),
          H.update(this.updatePoint, !0));
      }),
      (this.handlePointerUp = (f, h) => {
        this.end();
        const { onEnd: y, onSessionEnd: x, resumeAnimation: v } = this.handlers;
        if (
          (this.dragSnapToOrigin && v && v(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const C = Ds(
          f.type === "pointercancel"
            ? this.lastMoveEventInfo
            : As(h, this.transformPagePoint),
          this.history,
        );
        (this.startEvent && y && y(f, C), x && x(f, C));
      }),
      !ap(t))
    )
      return;
    ((this.dragSnapToOrigin = o),
      (this.handlers = n),
      (this.transformPagePoint = r),
      (this.contextWindow = i || window));
    const s = Zo(t),
      a = As(s, this.transformPagePoint),
      { point: l } = a,
      { timestamp: u } = ge;
    this.history = [{ ...l, timestamp: u }];
    const { onSessionStart: d } = n;
    (d && d(t, Ds(a, this.history)),
      (this.removeListeners = Ht(
        mt(this.contextWindow, "pointermove", this.handlePointerMove),
        mt(this.contextWindow, "pointerup", this.handlePointerUp),
        mt(this.contextWindow, "pointercancel", this.handlePointerUp),
      )));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    (this.removeListeners && this.removeListeners(), kt(this.updatePoint));
  }
}
function As(e, t) {
  return t ? { point: t(e.point) } : e;
}
function zc(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function Ds({ point: e }, t) {
  return {
    point: e,
    delta: zc(e, Wp(t)),
    offset: zc(e, L1(t)),
    velocity: R1(t, 0.1),
  };
}
function L1(e) {
  return e[0];
}
function Wp(e) {
  return e[e.length - 1];
}
function R1(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n = e.length - 1,
    r = null;
  const i = Wp(e);
  for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > hn(t))); ) n--;
  if (!r) return { x: 0, y: 0 };
  const o = yt(i.timestamp - r.timestamp);
  if (o === 0) return { x: 0, y: 0 };
  const s = { x: (i.x - r.x) / o, y: (i.y - r.y) / o };
  return (s.x === 1 / 0 && (s.x = 0), s.y === 1 / 0 && (s.y = 0), s);
}
function _e(e) {
  return e.max - e.min;
}
function za(e, t = 0, n = 0.01) {
  return Math.abs(e - t) <= n;
}
function Fc(e, t, n, r = 0.5) {
  ((e.origin = r),
    (e.originPoint = Q(t.min, t.max, e.origin)),
    (e.scale = _e(n) / _e(t)),
    (za(e.scale, 1, 1e-4) || isNaN(e.scale)) && (e.scale = 1),
    (e.translate = Q(n.min, n.max, e.origin) - e.originPoint),
    (za(e.translate) || isNaN(e.translate)) && (e.translate = 0));
}
function Vr(e, t, n, r) {
  (Fc(e.x, t.x, n.x, r ? r.originX : void 0),
    Fc(e.y, t.y, n.y, r ? r.originY : void 0));
}
function Oc(e, t, n) {
  ((e.min = n.min + t.min), (e.max = e.min + _e(t)));
}
function A1(e, t, n) {
  (Oc(e.x, t.x, n.x), Oc(e.y, t.y, n.y));
}
function Bc(e, t, n) {
  ((e.min = t.min - n.min), (e.max = e.min + _e(t)));
}
function Lr(e, t, n) {
  (Bc(e.x, t.x, n.x), Bc(e.y, t.y, n.y));
}
function D1(e, { min: t, max: n }, r) {
  return (
    t !== void 0 && e < t
      ? (e = r ? Q(t, e, r.min) : Math.max(e, t))
      : n !== void 0 && e > n && (e = r ? Q(n, e, r.max) : Math.min(e, n)),
    e
  );
}
function Hc(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0,
  };
}
function I1(e, { top: t, left: n, bottom: r, right: i }) {
  return { x: Hc(e.x, n, i), y: Hc(e.y, t, r) };
}
function Uc(e, t) {
  let n = t.min - e.min,
    r = t.max - e.max;
  return (
    t.max - t.min < e.max - e.min && ([n, r] = [r, n]),
    { min: n, max: r }
  );
}
function _1(e, t) {
  return { x: Uc(e.x, t.x), y: Uc(e.y, t.y) };
}
function z1(e, t) {
  let n = 0.5;
  const r = _e(e),
    i = _e(t);
  return (
    i > r
      ? (n = qr(t.min, t.max - r, e.min))
      : r > i && (n = qr(e.min, e.max - i, t.min)),
    Wt(0, 1, n)
  );
}
function F1(e, t) {
  const n = {};
  return (
    t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
  );
}
const Fa = 0.35;
function O1(e = Fa) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = Fa),
    { x: $c(e, "left", "right"), y: $c(e, "top", "bottom") }
  );
}
function $c(e, t, n) {
  return { min: Wc(e, t), max: Wc(e, n) };
}
function Wc(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const Kc = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  Fn = () => ({ x: Kc(), y: Kc() }),
  Gc = () => ({ min: 0, max: 0 }),
  te = () => ({ x: Gc(), y: Gc() });
function He(e) {
  return [e("x"), e("y")];
}
function Kp({ top: e, left: t, right: n, bottom: r }) {
  return { x: { min: t, max: n }, y: { min: e, max: r } };
}
function B1({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function H1(e, t) {
  if (!t) return e;
  const n = t({ x: e.left, y: e.top }),
    r = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: r.y, right: r.x };
}
function Is(e) {
  return e === void 0 || e === 1;
}
function Oa({ scale: e, scaleX: t, scaleY: n }) {
  return !Is(e) || !Is(t) || !Is(n);
}
function rn(e) {
  return Oa(e) || Gp(e) || e.z || e.rotate || e.rotateX || e.rotateY;
}
function Gp(e) {
  return Qc(e.x) || Qc(e.y);
}
function Qc(e) {
  return e && e !== "0%";
}
function To(e, t, n) {
  const r = e - n,
    i = t * r;
  return n + i;
}
function Xc(e, t, n, r, i) {
  return (i !== void 0 && (e = To(e, i, r)), To(e, n, r) + t);
}
function Ba(e, t = 0, n = 1, r, i) {
  ((e.min = Xc(e.min, t, n, r, i)), (e.max = Xc(e.max, t, n, r, i)));
}
function Qp(e, { x: t, y: n }) {
  (Ba(e.x, t.translate, t.scale, t.originPoint),
    Ba(e.y, n.translate, n.scale, n.originPoint));
}
function U1(e, t, n, r = !1) {
  const i = n.length;
  if (!i) return;
  t.x = t.y = 1;
  let o, s;
  for (let a = 0; a < i; a++) {
    ((o = n[a]), (s = o.projectionDelta));
    const l = o.instance;
    (l && l.style && l.style.display === "contents") ||
      (r &&
        o.options.layoutScroll &&
        o.scroll &&
        o !== o.root &&
        On(e, { x: -o.scroll.offset.x, y: -o.scroll.offset.y }),
      s && ((t.x *= s.x.scale), (t.y *= s.y.scale), Qp(e, s)),
      r && rn(o.latestValues) && On(e, o.latestValues));
  }
  ((t.x = Yc(t.x)), (t.y = Yc(t.y)));
}
function Yc(e) {
  return Number.isInteger(e) || e > 1.0000000000001 || e < 0.999999999999
    ? e
    : 1;
}
function Et(e, t) {
  ((e.min = e.min + t), (e.max = e.max + t));
}
function Zc(e, t, [n, r, i]) {
  const o = t[i] !== void 0 ? t[i] : 0.5,
    s = Q(e.min, e.max, o);
  Ba(e, t[n], t[r], s, t.scale);
}
const $1 = ["x", "scaleX", "originX"],
  W1 = ["y", "scaleY", "originY"];
function On(e, t) {
  (Zc(e.x, t, $1), Zc(e.y, t, W1));
}
function Xp(e, t) {
  return Kp(H1(e.getBoundingClientRect(), t));
}
function K1(e, t, n) {
  const r = Xp(e, n),
    { scroll: i } = t;
  return (i && (Et(r.x, i.offset.x), Et(r.y, i.offset.y)), r);
}
const Yp = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
  G1 = new WeakMap();
class Q1 {
  constructor(t) {
    ((this.openGlobalLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = te()),
      (this.visualElement = t));
  }
  start(t, { snapToCursor: n = !1 } = {}) {
    const { presenceContext: r } = this.visualElement;
    if (r && r.isPresent === !1) return;
    const i = (d) => {
        const { dragSnapToOrigin: f } = this.getProps();
        (f ? this.pauseAnimation() : this.stopAnimation(),
          n && this.snapToCursor(Zo(d, "page").point));
      },
      o = (d, f) => {
        const { drag: h, dragPropagation: y, onDragStart: x } = this.getProps();
        if (
          h &&
          !y &&
          (this.openGlobalLock && this.openGlobalLock(),
          (this.openGlobalLock = up(h)),
          !this.openGlobalLock)
        )
          return;
        ((this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          He((C) => {
            let g = this.getAxisMotionValue(C).get() || 0;
            if (lt.test(g)) {
              const { projection: p } = this.visualElement;
              if (p && p.layout) {
                const m = p.layout.layoutBox[C];
                m && (g = _e(m) * (parseFloat(g) / 100));
              }
            }
            this.originPoint[C] = g;
          }),
          x && H.update(() => x(d, f), !1, !0));
        const { animationState: v } = this.visualElement;
        v && v.setActive("whileDrag", !0);
      },
      s = (d, f) => {
        const {
          dragPropagation: h,
          dragDirectionLock: y,
          onDirectionLock: x,
          onDrag: v,
        } = this.getProps();
        if (!h && !this.openGlobalLock) return;
        const { offset: C } = f;
        if (y && this.currentDirection === null) {
          ((this.currentDirection = X1(C)),
            this.currentDirection !== null && x && x(this.currentDirection));
          return;
        }
        (this.updateAxis("x", f.point, C),
          this.updateAxis("y", f.point, C),
          this.visualElement.render(),
          v && v(d, f));
      },
      a = (d, f) => this.stop(d, f),
      l = () =>
        He((d) => {
          var f;
          return (
            this.getAnimationState(d) === "paused" &&
            ((f = this.getAxisMotionValue(d).animation) === null || f === void 0
              ? void 0
              : f.play())
          );
        }),
      { dragSnapToOrigin: u } = this.getProps();
    this.panSession = new $p(
      t,
      {
        onSessionStart: i,
        onStart: o,
        onMove: s,
        onSessionEnd: a,
        resumeAnimation: l,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: u,
        contextWindow: Yp(this.visualElement),
      },
    );
  }
  stop(t, n) {
    const r = this.isDragging;
    if ((this.cancel(), !r)) return;
    const { velocity: i } = n;
    this.startAnimation(i);
    const { onDragEnd: o } = this.getProps();
    o && H.update(() => o(t, n));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: n } = this.visualElement;
    (t && (t.isAnimationBlocked = !1),
      this.panSession && this.panSession.end(),
      (this.panSession = void 0));
    const { dragPropagation: r } = this.getProps();
    (!r &&
      this.openGlobalLock &&
      (this.openGlobalLock(), (this.openGlobalLock = null)),
      n && n.setActive("whileDrag", !1));
  }
  updateAxis(t, n, r) {
    const { drag: i } = this.getProps();
    if (!r || !Ri(t, i, this.currentDirection)) return;
    const o = this.getAxisMotionValue(t);
    let s = this.originPoint[t] + r[t];
    (this.constraints &&
      this.constraints[t] &&
      (s = D1(s, this.constraints[t], this.elastic[t])),
      o.set(s));
  }
  resolveConstraints() {
    var t;
    const { dragConstraints: n, dragElastic: r } = this.getProps(),
      i =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : (t = this.visualElement.projection) === null || t === void 0
            ? void 0
            : t.layout,
      o = this.constraints;
    (n && _n(n)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : n && i
        ? (this.constraints = I1(i.layoutBox, n))
        : (this.constraints = !1),
      (this.elastic = O1(r)),
      o !== this.constraints &&
        i &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        He((s) => {
          this.getAxisMotionValue(s) &&
            (this.constraints[s] = F1(i.layoutBox[s], this.constraints[s]));
        }));
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !_n(t)) return !1;
    const r = t.current,
      { projection: i } = this.visualElement;
    if (!i || !i.layout) return !1;
    const o = K1(r, i.root, this.visualElement.getTransformPagePoint());
    let s = _1(i.layout.layoutBox, o);
    if (n) {
      const a = n(B1(s));
      ((this.hasMutatedConstraints = !!a), a && (s = Kp(a)));
    }
    return s;
  }
  startAnimation(t) {
    const {
        drag: n,
        dragMomentum: r,
        dragElastic: i,
        dragTransition: o,
        dragSnapToOrigin: s,
        onDragTransitionEnd: a,
      } = this.getProps(),
      l = this.constraints || {},
      u = He((d) => {
        if (!Ri(d, n, this.currentDirection)) return;
        let f = (l && l[d]) || {};
        s && (f = { min: 0, max: 0 });
        const h = i ? 200 : 1e6,
          y = i ? 40 : 1e7,
          x = {
            type: "inertia",
            velocity: r ? t[d] : 0,
            bounceStiffness: h,
            bounceDamping: y,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...o,
            ...f,
          };
        return this.startAxisValueAnimation(d, x);
      });
    return Promise.all(u).then(a);
  }
  startAxisValueAnimation(t, n) {
    const r = this.getAxisMotionValue(t);
    return r.start(ru(t, r, 0, n));
  }
  stopAnimation() {
    He((t) => this.getAxisMotionValue(t).stop());
  }
  pauseAnimation() {
    He((t) => {
      var n;
      return (n = this.getAxisMotionValue(t).animation) === null || n === void 0
        ? void 0
        : n.pause();
    });
  }
  getAnimationState(t) {
    var n;
    return (n = this.getAxisMotionValue(t).animation) === null || n === void 0
      ? void 0
      : n.state;
  }
  getAxisMotionValue(t) {
    const n = "_drag" + t.toUpperCase(),
      r = this.visualElement.getProps(),
      i = r[n];
    return (
      i ||
      this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    );
  }
  snapToCursor(t) {
    He((n) => {
      const { drag: r } = this.getProps();
      if (!Ri(n, r, this.currentDirection)) return;
      const { projection: i } = this.visualElement,
        o = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: s, max: a } = i.layout.layoutBox[n];
        o.set(t[n] - Q(s, a, 0.5));
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: t, dragConstraints: n } = this.getProps(),
      { projection: r } = this.visualElement;
    if (!_n(n) || !r || !this.constraints) return;
    this.stopAnimation();
    const i = { x: 0, y: 0 };
    He((s) => {
      const a = this.getAxisMotionValue(s);
      if (a) {
        const l = a.get();
        i[s] = z1({ min: l, max: l }, this.constraints[s]);
      }
    });
    const { transformTemplate: o } = this.visualElement.getProps();
    ((this.visualElement.current.style.transform = o ? o({}, "") : "none"),
      r.root && r.root.updateScroll(),
      r.updateLayout(),
      this.resolveConstraints(),
      He((s) => {
        if (!Ri(s, t, null)) return;
        const a = this.getAxisMotionValue(s),
          { min: l, max: u } = this.constraints[s];
        a.set(Q(l, u, i[s]));
      }));
  }
  addListeners() {
    if (!this.visualElement.current) return;
    G1.set(this.visualElement, this);
    const t = this.visualElement.current,
      n = mt(t, "pointerdown", (l) => {
        const { drag: u, dragListener: d = !0 } = this.getProps();
        u && d && this.start(l);
      }),
      r = () => {
        const { dragConstraints: l } = this.getProps();
        _n(l) && (this.constraints = this.resolveRefConstraints());
      },
      { projection: i } = this.visualElement,
      o = i.addEventListener("measure", r);
    (i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()),
      r());
    const s = ht(window, "resize", () => this.scalePositionWithinConstraints()),
      a = i.addEventListener(
        "didUpdate",
        ({ delta: l, hasLayoutChanged: u }) => {
          this.isDragging &&
            u &&
            (He((d) => {
              const f = this.getAxisMotionValue(d);
              f &&
                ((this.originPoint[d] += l[d].translate),
                f.set(f.get() + l[d].translate));
            }),
            this.visualElement.render());
        },
      );
    return () => {
      (s(), n(), o(), a && a());
    };
  }
  getProps() {
    const t = this.visualElement.getProps(),
      {
        drag: n = !1,
        dragDirectionLock: r = !1,
        dragPropagation: i = !1,
        dragConstraints: o = !1,
        dragElastic: s = Fa,
        dragMomentum: a = !0,
      } = t;
    return {
      ...t,
      drag: n,
      dragDirectionLock: r,
      dragPropagation: i,
      dragConstraints: o,
      dragElastic: s,
      dragMomentum: a,
    };
  }
}
function Ri(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function X1(e, t = 10) {
  let n = null;
  return (Math.abs(e.y) > t ? (n = "y") : Math.abs(e.x) > t && (n = "x"), n);
}
class Y1 extends Yt {
  constructor(t) {
    (super(t),
      (this.removeGroupControls = ee),
      (this.removeListeners = ee),
      (this.controls = new Q1(t)));
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    (t && (this.removeGroupControls = t.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || ee));
  }
  unmount() {
    (this.removeGroupControls(), this.removeListeners());
  }
}
const qc = (e) => (t, n) => {
  e && H.update(() => e(t, n));
};
class Z1 extends Yt {
  constructor() {
    (super(...arguments), (this.removePointerDownListener = ee));
  }
  onPointerDown(t) {
    this.session = new $p(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Yp(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: t,
      onPanStart: n,
      onPan: r,
      onPanEnd: i,
    } = this.node.getProps();
    return {
      onSessionStart: qc(t),
      onStart: qc(n),
      onMove: r,
      onEnd: (o, s) => {
        (delete this.session, i && H.update(() => i(o, s)));
      },
    };
  }
  mount() {
    this.removePointerDownListener = mt(this.node.current, "pointerdown", (t) =>
      this.onPointerDown(t),
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    (this.removePointerDownListener(), this.session && this.session.end());
  }
}
function q1() {
  const e = S.useContext(Ko);
  if (e === null) return [!0, null];
  const { isPresent: t, onExitComplete: n, register: r } = e,
    i = S.useId();
  return (S.useEffect(() => r(i), []), !t && n ? [!1, () => n && n(i)] : [!0]);
}
const Gi = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
function Jc(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
const pr = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == "string")
        if (L.test(e)) e = parseFloat(e);
        else return e;
      const n = Jc(e, t.target.x),
        r = Jc(e, t.target.y);
      return `${n}% ${r}%`;
    },
  },
  J1 = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      const r = e,
        i = Kt.parse(e);
      if (i.length > 5) return r;
      const o = Kt.createTransformer(e),
        s = typeof i[0] != "number" ? 1 : 0,
        a = n.x.scale * t.x,
        l = n.y.scale * t.y;
      ((i[0 + s] /= a), (i[1 + s] /= l));
      const u = Q(a, l, 0.5);
      return (
        typeof i[2 + s] == "number" && (i[2 + s] /= u),
        typeof i[3 + s] == "number" && (i[3 + s] /= u),
        o(i)
      );
    },
  };
class ex extends _d.Component {
  componentDidMount() {
    const {
        visualElement: t,
        layoutGroup: n,
        switchLayoutGroup: r,
        layoutId: i,
      } = this.props,
      { projection: o } = t;
    (lg(tx),
      o &&
        (n.group && n.group.add(o),
        r && r.register && i && r.register(o),
        o.root.didUpdate(),
        o.addEventListener("animationComplete", () => {
          this.safeToRemove();
        }),
        o.setOptions({
          ...o.options,
          onExitComplete: () => this.safeToRemove(),
        })),
      (Gi.hasEverUpdated = !0));
  }
  getSnapshotBeforeUpdate(t) {
    const {
        layoutDependency: n,
        visualElement: r,
        drag: i,
        isPresent: o,
      } = this.props,
      s = r.projection;
    return (
      s &&
        ((s.isPresent = o),
        i || t.layoutDependency !== n || n === void 0
          ? s.willUpdate()
          : this.safeToRemove(),
        t.isPresent !== o &&
          (o
            ? s.promote()
            : s.relegate() ||
              H.postRender(() => {
                const a = s.getStack();
                (!a || !a.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t &&
      (t.root.didUpdate(),
      queueMicrotask(() => {
        !t.currentAnimation && t.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: t,
        layoutGroup: n,
        switchLayoutGroup: r,
      } = this.props,
      { projection: i } = t;
    i &&
      (i.scheduleCheckAfterUnmount(),
      n && n.group && n.group.remove(i),
      r && r.deregister && r.deregister(i));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function Zp(e) {
  const [t, n] = q1(),
    r = S.useContext($l);
  return _d.createElement(ex, {
    ...e,
    layoutGroup: r,
    switchLayoutGroup: S.useContext(Kh),
    isPresent: t,
    safeToRemove: n,
  });
}
const tx = {
    borderRadius: {
      ...pr,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
    },
    borderTopLeftRadius: pr,
    borderTopRightRadius: pr,
    borderBottomLeftRadius: pr,
    borderBottomRightRadius: pr,
    boxShadow: J1,
  },
  qp = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
  nx = qp.length,
  ed = (e) => (typeof e == "string" ? parseFloat(e) : e),
  td = (e) => typeof e == "number" || L.test(e);
function rx(e, t, n, r, i, o) {
  i
    ? ((e.opacity = Q(0, n.opacity !== void 0 ? n.opacity : 1, ix(r))),
      (e.opacityExit = Q(t.opacity !== void 0 ? t.opacity : 1, 0, ox(r))))
    : o &&
      (e.opacity = Q(
        t.opacity !== void 0 ? t.opacity : 1,
        n.opacity !== void 0 ? n.opacity : 1,
        r,
      ));
  for (let s = 0; s < nx; s++) {
    const a = `border${qp[s]}Radius`;
    let l = nd(t, a),
      u = nd(n, a);
    if (l === void 0 && u === void 0) continue;
    (l || (l = 0),
      u || (u = 0),
      l === 0 || u === 0 || td(l) === td(u)
        ? ((e[a] = Math.max(Q(ed(l), ed(u), r), 0)),
          (lt.test(u) || lt.test(l)) && (e[a] += "%"))
        : (e[a] = u));
  }
  (t.rotate || n.rotate) && (e.rotate = Q(t.rotate || 0, n.rotate || 0, r));
}
function nd(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const ix = Jp(0, 0.5, kp),
  ox = Jp(0.5, 0.95, ee);
function Jp(e, t, n) {
  return (r) => (r < e ? 0 : r > t ? 1 : n(qr(e, t, r)));
}
function rd(e, t) {
  ((e.min = t.min), (e.max = t.max));
}
function Be(e, t) {
  (rd(e.x, t.x), rd(e.y, t.y));
}
function id(e, t, n, r, i) {
  return (
    (e -= t),
    (e = To(e, 1 / n, r)),
    i !== void 0 && (e = To(e, 1 / i, r)),
    e
  );
}
function sx(e, t = 0, n = 1, r = 0.5, i, o = e, s = e) {
  if (
    (lt.test(t) &&
      ((t = parseFloat(t)), (t = Q(s.min, s.max, t / 100) - s.min)),
    typeof t != "number")
  )
    return;
  let a = Q(o.min, o.max, r);
  (e === o && (a -= t),
    (e.min = id(e.min, t, n, a, i)),
    (e.max = id(e.max, t, n, a, i)));
}
function od(e, t, [n, r, i], o, s) {
  sx(e, t[n], t[r], t[i], t.scale, o, s);
}
const ax = ["x", "scaleX", "originX"],
  lx = ["y", "scaleY", "originY"];
function sd(e, t, n, r) {
  (od(e.x, t, ax, n ? n.x : void 0, r ? r.x : void 0),
    od(e.y, t, lx, n ? n.y : void 0, r ? r.y : void 0));
}
function ad(e) {
  return e.translate === 0 && e.scale === 1;
}
function em(e) {
  return ad(e.x) && ad(e.y);
}
function ux(e, t) {
  return (
    e.x.min === t.x.min &&
    e.x.max === t.x.max &&
    e.y.min === t.y.min &&
    e.y.max === t.y.max
  );
}
function tm(e, t) {
  return (
    Math.round(e.x.min) === Math.round(t.x.min) &&
    Math.round(e.x.max) === Math.round(t.x.max) &&
    Math.round(e.y.min) === Math.round(t.y.min) &&
    Math.round(e.y.max) === Math.round(t.y.max)
  );
}
function ld(e) {
  return _e(e.x) / _e(e.y);
}
class cx {
  constructor() {
    this.members = [];
  }
  add(t) {
    (iu(this.members, t), t.scheduleRender());
  }
  remove(t) {
    if (
      (ou(this.members, t),
      t === this.prevLead && (this.prevLead = void 0),
      t === this.lead)
    ) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(t) {
    const n = this.members.findIndex((i) => t === i);
    if (n === 0) return !1;
    let r;
    for (let i = n; i >= 0; i--) {
      const o = this.members[i];
      if (o.isPresent !== !1) {
        r = o;
        break;
      }
    }
    return r ? (this.promote(r), !0) : !1;
  }
  promote(t, n) {
    const r = this.lead;
    if (t !== r && ((this.prevLead = r), (this.lead = t), t.show(), r)) {
      (r.instance && r.scheduleRender(),
        t.scheduleRender(),
        (t.resumeFrom = r),
        n && (t.resumeFrom.preserveOpacity = !0),
        r.snapshot &&
          ((t.snapshot = r.snapshot),
          (t.snapshot.latestValues = r.animationValues || r.latestValues)),
        t.root && t.root.isUpdating && (t.isLayoutDirty = !0));
      const { crossfade: i } = t.options;
      i === !1 && r.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      const { options: n, resumingFrom: r } = t;
      (n.onExitComplete && n.onExitComplete(),
        r && r.options.onExitComplete && r.options.onExitComplete());
    });
  }
  scheduleRender() {
    this.members.forEach((t) => {
      t.instance && t.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
function ud(e, t, n) {
  let r = "";
  const i = e.x.translate / t.x,
    o = e.y.translate / t.y;
  if (
    ((i || o) && (r = `translate3d(${i}px, ${o}px, 0) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n)
  ) {
    const { rotate: l, rotateX: u, rotateY: d } = n;
    (l && (r += `rotate(${l}deg) `),
      u && (r += `rotateX(${u}deg) `),
      d && (r += `rotateY(${d}deg) `));
  }
  const s = e.x.scale * t.x,
    a = e.y.scale * t.y;
  return ((s !== 1 || a !== 1) && (r += `scale(${s}, ${a})`), r || "none");
}
const dx = (e, t) => e.depth - t.depth;
class fx {
  constructor() {
    ((this.children = []), (this.isDirty = !1));
  }
  add(t) {
    (iu(this.children, t), (this.isDirty = !0));
  }
  remove(t) {
    (ou(this.children, t), (this.isDirty = !0));
  }
  forEach(t) {
    (this.isDirty && this.children.sort(dx),
      (this.isDirty = !1),
      this.children.forEach(t));
  }
}
function hx(e, t) {
  const n = performance.now(),
    r = ({ timestamp: i }) => {
      const o = i - n;
      o >= t && (kt(r), e(o - t));
    };
  return (H.read(r, !0), () => kt(r));
}
function px(e) {
  window.MotionDebug && window.MotionDebug.record(e);
}
function mx(e) {
  return e instanceof SVGElement && e.tagName !== "svg";
}
function yx(e, t, n) {
  const r = Ve(e) ? e : er(e);
  return (r.start(ru("", r, t, n)), r.animation);
}
const cd = ["", "X", "Y", "Z"],
  gx = { visibility: "hidden" },
  dd = 1e3;
let vx = 0;
const on = {
  type: "projectionFrame",
  totalNodes: 0,
  resolvedTargetDeltas: 0,
  recalculatedProjection: 0,
};
function nm({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: r,
  resetTransform: i,
}) {
  return class {
    constructor(s = {}, a = t == null ? void 0 : t()) {
      ((this.id = vx++),
        (this.animationId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.updateScheduled = !1),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            (on.totalNodes =
              on.resolvedTargetDeltas =
              on.recalculatedProjection =
                0),
            this.nodes.forEach(kx),
            this.nodes.forEach(Nx),
            this.nodes.forEach(Tx),
            this.nodes.forEach(Sx),
            px(on));
        }),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = s),
        (this.root = a ? a.root || a : this),
        (this.path = a ? [...a.path, a] : []),
        (this.parent = a),
        (this.depth = a ? a.depth + 1 : 0));
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new fx());
    }
    addEventListener(s, a) {
      return (
        this.eventHandlers.has(s) || this.eventHandlers.set(s, new su()),
        this.eventHandlers.get(s).add(a)
      );
    }
    notifyListeners(s, ...a) {
      const l = this.eventHandlers.get(s);
      l && l.notify(...a);
    }
    hasListeners(s) {
      return this.eventHandlers.has(s);
    }
    mount(s, a = this.root.hasTreeAnimated) {
      if (this.instance) return;
      ((this.isSVG = mx(s)), (this.instance = s));
      const { layoutId: l, layout: u, visualElement: d } = this.options;
      if (
        (d && !d.current && d.mount(s),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        a && (u || l) && (this.isLayoutDirty = !0),
        e)
      ) {
        let f;
        const h = () => (this.root.updateBlockedByResize = !1);
        e(s, () => {
          ((this.root.updateBlockedByResize = !0),
            f && f(),
            (f = hx(h, 250)),
            Gi.hasAnimatedSinceResize &&
              ((Gi.hasAnimatedSinceResize = !1), this.nodes.forEach(hd)));
        });
      }
      (l && this.root.registerSharedNode(l, this),
        this.options.animate !== !1 &&
          d &&
          (l || u) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: f,
              hasLayoutChanged: h,
              hasRelativeTargetChanged: y,
              layout: x,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              const v =
                  this.options.transition || d.getDefaultTransition() || Lx,
                { onLayoutAnimationStart: C, onLayoutAnimationComplete: g } =
                  d.getProps(),
                p = !this.targetLayout || !tm(this.targetLayout, x) || y,
                m = !h && y;
              if (
                this.options.layoutRoot ||
                (this.resumeFrom && this.resumeFrom.instance) ||
                m ||
                (h && (p || !this.currentAnimation))
              ) {
                (this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0)),
                  this.setAnimationOrigin(f, m));
                const w = { ...nu(v, "layout"), onPlay: C, onComplete: g };
                ((d.shouldReduceMotion || this.options.layoutRoot) &&
                  ((w.delay = 0), (w.type = !1)),
                  this.startAnimation(w));
              } else
                (h || hd(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete());
              this.targetLayout = x;
            },
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(),
        this.root.nodes.remove(this));
      const s = this.getStack();
      (s && s.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        kt(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(bx),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: s } = this.options;
      return s && s.getProps().transformTemplate;
    }
    willUpdate(s = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (!this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let d = 0; d < this.path.length; d++) {
        const f = this.path[d];
        ((f.shouldResetTransform = !0),
          f.updateScroll("snapshot"),
          f.options.layoutRoot && f.willUpdate(!1));
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l) return;
      const u = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = u
        ? u(this.latestValues, "")
        : void 0),
        this.updateSnapshot(),
        s && this.notifyListeners("willUpdate"));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        (this.unblockUpdate(),
          this.clearAllSnapshots(),
          this.nodes.forEach(fd));
        return;
      }
      (this.isUpdating || this.nodes.forEach(Cx),
        (this.isUpdating = !1),
        this.nodes.forEach(Px),
        this.nodes.forEach(xx),
        this.nodes.forEach(wx),
        this.clearAllSnapshots());
      const a = performance.now();
      ((ge.delta = Wt(0, 1e3 / 60, a - ge.timestamp)),
        (ge.timestamp = a),
        (ge.isProcessing = !0),
        Ns.update.process(ge),
        Ns.preRender.process(ge),
        Ns.render.process(ge),
        (ge.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), queueMicrotask(() => this.update()));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(jx), this.sharedNodes.forEach(Ex));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        H.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      H.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure());
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++) this.path[l].updateScroll();
      const s = this.layout;
      ((this.layout = this.measure(!1)),
        (this.layoutCorrected = te()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox));
      const { visualElement: a } = this.options;
      a &&
        a.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          s ? s.layoutBox : void 0,
        );
    }
    updateScroll(s = "measure") {
      let a = !!(this.options.layoutScroll && this.instance);
      (this.scroll &&
        this.scroll.animationId === this.root.animationId &&
        this.scroll.phase === s &&
        (a = !1),
        a &&
          (this.scroll = {
            animationId: this.root.animationId,
            phase: s,
            isRoot: r(this.instance),
            offset: n(this.instance),
          }));
    }
    resetTransform() {
      if (!i) return;
      const s = this.isLayoutDirty || this.shouldResetTransform,
        a = this.projectionDelta && !em(this.projectionDelta),
        l = this.getTransformTemplate(),
        u = l ? l(this.latestValues, "") : void 0,
        d = u !== this.prevTransformTemplateValue;
      s &&
        (a || rn(this.latestValues) || d) &&
        (i(this.instance, u),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(s = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return (
        s && (l = this.removeTransform(l)),
        Rx(l),
        {
          animationId: this.root.animationId,
          measuredBox: a,
          layoutBox: l,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      const { visualElement: s } = this.options;
      if (!s) return te();
      const a = s.measureViewportBox(),
        { scroll: l } = this.root;
      return (l && (Et(a.x, l.offset.x), Et(a.y, l.offset.y)), a);
    }
    removeElementScroll(s) {
      const a = te();
      Be(a, s);
      for (let l = 0; l < this.path.length; l++) {
        const u = this.path[l],
          { scroll: d, options: f } = u;
        if (u !== this.root && d && f.layoutScroll) {
          if (d.isRoot) {
            Be(a, s);
            const { scroll: h } = this.root;
            h && (Et(a.x, -h.offset.x), Et(a.y, -h.offset.y));
          }
          (Et(a.x, d.offset.x), Et(a.y, d.offset.y));
        }
      }
      return a;
    }
    applyTransform(s, a = !1) {
      const l = te();
      Be(l, s);
      for (let u = 0; u < this.path.length; u++) {
        const d = this.path[u];
        (!a &&
          d.options.layoutScroll &&
          d.scroll &&
          d !== d.root &&
          On(l, { x: -d.scroll.offset.x, y: -d.scroll.offset.y }),
          rn(d.latestValues) && On(l, d.latestValues));
      }
      return (rn(this.latestValues) && On(l, this.latestValues), l);
    }
    removeTransform(s) {
      const a = te();
      Be(a, s);
      for (let l = 0; l < this.path.length; l++) {
        const u = this.path[l];
        if (!u.instance || !rn(u.latestValues)) continue;
        Oa(u.latestValues) && u.updateSnapshot();
        const d = te(),
          f = u.measurePageBox();
        (Be(d, f),
          sd(a, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, d));
      }
      return (rn(this.latestValues) && sd(a, this.latestValues), a);
    }
    setTargetDelta(s) {
      ((this.targetDelta = s),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0));
    }
    setOptions(s) {
      this.options = {
        ...this.options,
        ...s,
        crossfade: s.crossfade !== void 0 ? s.crossfade : !0,
      };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== ge.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(s = !1) {
      var a;
      const l = this.getLead();
      (this.isProjectionDirty || (this.isProjectionDirty = l.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = l.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = l.isSharedProjectionDirty));
      const u = !!this.resumingFrom || this !== l;
      if (
        !(
          s ||
          (u && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          (!((a = this.parent) === null || a === void 0) &&
            a.isProjectionDirty) ||
          this.attemptToResolveRelativeTarget
        )
      )
        return;
      const { layout: f, layoutId: h } = this.options;
      if (!(!this.layout || !(f || h))) {
        if (
          ((this.resolvedRelativeTargetAt = ge.timestamp),
          !this.targetDelta && !this.relativeTarget)
        ) {
          const y = this.getClosestProjectingParent();
          y && y.layout && this.animationProgress !== 1
            ? ((this.relativeParent = y),
              this.forceRelativeParentToResolveTarget(),
              (this.relativeTarget = te()),
              (this.relativeTargetOrigin = te()),
              Lr(
                this.relativeTargetOrigin,
                this.layout.layoutBox,
                y.layout.layoutBox,
              ),
              Be(this.relativeTarget, this.relativeTargetOrigin))
            : (this.relativeParent = this.relativeTarget = void 0);
        }
        if (!(!this.relativeTarget && !this.targetDelta)) {
          if (
            (this.target ||
              ((this.target = te()), (this.targetWithTransforms = te())),
            this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.relativeParent &&
            this.relativeParent.target
              ? (this.forceRelativeParentToResolveTarget(),
                A1(
                  this.target,
                  this.relativeTarget,
                  this.relativeParent.target,
                ))
              : this.targetDelta
                ? (this.resumingFrom
                    ? (this.target = this.applyTransform(this.layout.layoutBox))
                    : Be(this.target, this.layout.layoutBox),
                  Qp(this.target, this.targetDelta))
                : Be(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget)
          ) {
            this.attemptToResolveRelativeTarget = !1;
            const y = this.getClosestProjectingParent();
            y &&
            !!y.resumingFrom == !!this.resumingFrom &&
            !y.options.layoutScroll &&
            y.target &&
            this.animationProgress !== 1
              ? ((this.relativeParent = y),
                this.forceRelativeParentToResolveTarget(),
                (this.relativeTarget = te()),
                (this.relativeTargetOrigin = te()),
                Lr(this.relativeTargetOrigin, this.target, y.target),
                Be(this.relativeTarget, this.relativeTargetOrigin))
              : (this.relativeParent = this.relativeTarget = void 0);
          }
          on.resolvedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          Oa(this.parent.latestValues) ||
          Gp(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    calcProjection() {
      var s;
      const a = this.getLead(),
        l = !!this.resumingFrom || this !== a;
      let u = !0;
      if (
        ((this.isProjectionDirty ||
          (!((s = this.parent) === null || s === void 0) &&
            s.isProjectionDirty)) &&
          (u = !1),
        l &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (u = !1),
        this.resolvedRelativeTargetAt === ge.timestamp && (u = !1),
        u)
      )
        return;
      const { layout: d, layoutId: f } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(d || f))
      )
        return;
      Be(this.layoutCorrected, this.layout.layoutBox);
      const h = this.treeScale.x,
        y = this.treeScale.y;
      (U1(this.layoutCorrected, this.treeScale, this.path, l),
        a.layout &&
          !a.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          (a.target = a.layout.layoutBox));
      const { target: x } = a;
      if (!x) {
        this.projectionTransform &&
          ((this.projectionDelta = Fn()),
          (this.projectionTransform = "none"),
          this.scheduleRender());
        return;
      }
      this.projectionDelta ||
        ((this.projectionDelta = Fn()),
        (this.projectionDeltaWithTransform = Fn()));
      const v = this.projectionTransform;
      (Vr(this.projectionDelta, this.layoutCorrected, x, this.latestValues),
        (this.projectionTransform = ud(this.projectionDelta, this.treeScale)),
        (this.projectionTransform !== v ||
          this.treeScale.x !== h ||
          this.treeScale.y !== y) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", x)),
        on.recalculatedProjection++);
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(s = !0) {
      if ((this.options.scheduleRender && this.options.scheduleRender(), s)) {
        const a = this.getStack();
        a && a.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    setAnimationOrigin(s, a = !1) {
      const l = this.snapshot,
        u = l ? l.latestValues : {},
        d = { ...this.latestValues },
        f = Fn();
      ((!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !a));
      const h = te(),
        y = l ? l.source : void 0,
        x = this.layout ? this.layout.source : void 0,
        v = y !== x,
        C = this.getStack(),
        g = !C || C.members.length <= 1,
        p = !!(v && !g && this.options.crossfade === !0 && !this.path.some(Vx));
      this.animationProgress = 0;
      let m;
      ((this.mixTargetDelta = (w) => {
        const j = w / 1e3;
        (pd(f.x, s.x, j),
          pd(f.y, s.y, j),
          this.setTargetDelta(f),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Lr(h, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            Mx(this.relativeTarget, this.relativeTargetOrigin, h, j),
            m && ux(this.relativeTarget, m) && (this.isProjectionDirty = !1),
            m || (m = te()),
            Be(m, this.relativeTarget)),
          v &&
            ((this.animationValues = d), rx(d, u, this.latestValues, j, p, g)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = j));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(s) {
      (this.notifyListeners("animationStart"),
        this.currentAnimation && this.currentAnimation.stop(),
        this.resumingFrom &&
          this.resumingFrom.currentAnimation &&
          this.resumingFrom.currentAnimation.stop(),
        this.pendingAnimation &&
          (kt(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = H.update(() => {
          ((Gi.hasAnimatedSinceResize = !0),
            (this.currentAnimation = yx(0, dd, {
              ...s,
              onUpdate: (a) => {
                (this.mixTargetDelta(a), s.onUpdate && s.onUpdate(a));
              },
              onComplete: () => {
                (s.onComplete && s.onComplete(), this.completeAnimation());
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const s = this.getStack();
      (s && s.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete"));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(dd),
        this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      const s = this.getLead();
      let {
        targetWithTransforms: a,
        target: l,
        layout: u,
        latestValues: d,
      } = s;
      if (!(!a || !l || !u)) {
        if (
          this !== s &&
          this.layout &&
          u &&
          rm(this.options.animationType, this.layout.layoutBox, u.layoutBox)
        ) {
          l = this.target || te();
          const f = _e(this.layout.layoutBox.x);
          ((l.x.min = s.target.x.min), (l.x.max = l.x.min + f));
          const h = _e(this.layout.layoutBox.y);
          ((l.y.min = s.target.y.min), (l.y.max = l.y.min + h));
        }
        (Be(a, l),
          On(a, d),
          Vr(this.projectionDeltaWithTransform, this.layoutCorrected, a, d));
      }
    }
    registerSharedNode(s, a) {
      (this.sharedNodes.has(s) || this.sharedNodes.set(s, new cx()),
        this.sharedNodes.get(s).add(a));
      const u = a.options.initialPromotionConfig;
      a.promote({
        transition: u ? u.transition : void 0,
        preserveFollowOpacity:
          u && u.shouldPreserveFollowOpacity
            ? u.shouldPreserveFollowOpacity(a)
            : void 0,
      });
    }
    isLead() {
      const s = this.getStack();
      return s ? s.lead === this : !0;
    }
    getLead() {
      var s;
      const { layoutId: a } = this.options;
      return a
        ? ((s = this.getStack()) === null || s === void 0 ? void 0 : s.lead) ||
            this
        : this;
    }
    getPrevLead() {
      var s;
      const { layoutId: a } = this.options;
      return a
        ? (s = this.getStack()) === null || s === void 0
          ? void 0
          : s.prevLead
        : void 0;
    }
    getStack() {
      const { layoutId: s } = this.options;
      if (s) return this.root.sharedNodes.get(s);
    }
    promote({ needsReset: s, transition: a, preserveFollowOpacity: l } = {}) {
      const u = this.getStack();
      (u && u.promote(this, l),
        s && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        a && this.setOptions({ transition: a }));
    }
    relegate() {
      const s = this.getStack();
      return s ? s.relegate(this) : !1;
    }
    resetRotation() {
      const { visualElement: s } = this.options;
      if (!s) return;
      let a = !1;
      const { latestValues: l } = s;
      if (((l.rotate || l.rotateX || l.rotateY || l.rotateZ) && (a = !0), !a))
        return;
      const u = {};
      for (let d = 0; d < cd.length; d++) {
        const f = "rotate" + cd[d];
        l[f] && ((u[f] = l[f]), s.setStaticValue(f, 0));
      }
      s.render();
      for (const d in u) s.setStaticValue(d, u[d]);
      s.scheduleRender();
    }
    getProjectionStyles(s) {
      var a, l;
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) return gx;
      const u = { visibility: "" },
        d = this.getTransformTemplate();
      if (this.needsReset)
        return (
          (this.needsReset = !1),
          (u.opacity = ""),
          (u.pointerEvents = Ki(s == null ? void 0 : s.pointerEvents) || ""),
          (u.transform = d ? d(this.latestValues, "") : "none"),
          u
        );
      const f = this.getLead();
      if (!this.projectionDelta || !this.layout || !f.target) {
        const v = {};
        return (
          this.options.layoutId &&
            ((v.opacity =
              this.latestValues.opacity !== void 0
                ? this.latestValues.opacity
                : 1),
            (v.pointerEvents = Ki(s == null ? void 0 : s.pointerEvents) || "")),
          this.hasProjected &&
            !rn(this.latestValues) &&
            ((v.transform = d ? d({}, "") : "none"), (this.hasProjected = !1)),
          v
        );
      }
      const h = f.animationValues || f.latestValues;
      (this.applyTransformsToTarget(),
        (u.transform = ud(
          this.projectionDeltaWithTransform,
          this.treeScale,
          h,
        )),
        d && (u.transform = d(h, u.transform)));
      const { x: y, y: x } = this.projectionDelta;
      ((u.transformOrigin = `${y.origin * 100}% ${x.origin * 100}% 0`),
        f.animationValues
          ? (u.opacity =
              f === this
                ? (l =
                    (a = h.opacity) !== null && a !== void 0
                      ? a
                      : this.latestValues.opacity) !== null && l !== void 0
                  ? l
                  : 1
                : this.preserveOpacity
                  ? this.latestValues.opacity
                  : h.opacityExit)
          : (u.opacity =
              f === this
                ? h.opacity !== void 0
                  ? h.opacity
                  : ""
                : h.opacityExit !== void 0
                  ? h.opacityExit
                  : 0));
      for (const v in xo) {
        if (h[v] === void 0) continue;
        const { correct: C, applyTo: g } = xo[v],
          p = u.transform === "none" ? h[v] : C(h[v], f);
        if (g) {
          const m = g.length;
          for (let w = 0; w < m; w++) u[g[w]] = p;
        } else u[v] = p;
      }
      return (
        this.options.layoutId &&
          (u.pointerEvents =
            f === this
              ? Ki(s == null ? void 0 : s.pointerEvents) || ""
              : "none"),
        u
      );
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach((s) => {
        var a;
        return (a = s.currentAnimation) === null || a === void 0
          ? void 0
          : a.stop();
      }),
        this.root.nodes.forEach(fd),
        this.root.sharedNodes.clear());
    }
  };
}
function xx(e) {
  e.updateLayout();
}
function wx(e) {
  var t;
  const n =
    ((t = e.resumeFrom) === null || t === void 0 ? void 0 : t.snapshot) ||
    e.snapshot;
  if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
    const { layoutBox: r, measuredBox: i } = e.layout,
      { animationType: o } = e.options,
      s = n.source !== e.layout.source;
    o === "size"
      ? He((f) => {
          const h = s ? n.measuredBox[f] : n.layoutBox[f],
            y = _e(h);
          ((h.min = r[f].min), (h.max = h.min + y));
        })
      : rm(o, n.layoutBox, r) &&
        He((f) => {
          const h = s ? n.measuredBox[f] : n.layoutBox[f],
            y = _e(r[f]);
          ((h.max = h.min + y),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[f].max = e.relativeTarget[f].min + y)));
        });
    const a = Fn();
    Vr(a, r, n.layoutBox);
    const l = Fn();
    s ? Vr(l, e.applyTransform(i, !0), n.measuredBox) : Vr(l, r, n.layoutBox);
    const u = !em(a);
    let d = !1;
    if (!e.resumeFrom) {
      const f = e.getClosestProjectingParent();
      if (f && !f.resumeFrom) {
        const { snapshot: h, layout: y } = f;
        if (h && y) {
          const x = te();
          Lr(x, n.layoutBox, h.layoutBox);
          const v = te();
          (Lr(v, r, y.layoutBox),
            tm(x, v) || (d = !0),
            f.options.layoutRoot &&
              ((e.relativeTarget = v),
              (e.relativeTargetOrigin = x),
              (e.relativeParent = f)));
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: r,
      snapshot: n,
      delta: l,
      layoutDelta: a,
      hasLayoutChanged: u,
      hasRelativeTargetChanged: d,
    });
  } else if (e.isLead()) {
    const { onExitComplete: r } = e.options;
    r && r();
  }
  e.options.transition = void 0;
}
function kx(e) {
  (on.totalNodes++,
    e.parent &&
      (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
      e.isSharedProjectionDirty ||
        (e.isSharedProjectionDirty = !!(
          e.isProjectionDirty ||
          e.parent.isProjectionDirty ||
          e.parent.isSharedProjectionDirty
        )),
      e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty)));
}
function Sx(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function jx(e) {
  e.clearSnapshot();
}
function fd(e) {
  e.clearMeasurements();
}
function Cx(e) {
  e.isLayoutDirty = !1;
}
function Px(e) {
  const { visualElement: t } = e.options;
  (t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform());
}
function hd(e) {
  (e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0));
}
function Nx(e) {
  e.resolveTargetDelta();
}
function Tx(e) {
  e.calcProjection();
}
function bx(e) {
  e.resetRotation();
}
function Ex(e) {
  e.removeLeadSnapshot();
}
function pd(e, t, n) {
  ((e.translate = Q(t.translate, 0, n)),
    (e.scale = Q(t.scale, 1, n)),
    (e.origin = t.origin),
    (e.originPoint = t.originPoint));
}
function md(e, t, n, r) {
  ((e.min = Q(t.min, n.min, r)), (e.max = Q(t.max, n.max, r)));
}
function Mx(e, t, n, r) {
  (md(e.x, t.x, n.x, r), md(e.y, t.y, n.y, r));
}
function Vx(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const Lx = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  yd = (e) =>
    typeof navigator < "u" && navigator.userAgent.toLowerCase().includes(e),
  gd = yd("applewebkit/") && !yd("chrome/") ? Math.round : ee;
function vd(e) {
  ((e.min = gd(e.min)), (e.max = gd(e.max)));
}
function Rx(e) {
  (vd(e.x), vd(e.y));
}
function rm(e, t, n) {
  return (
    e === "position" || (e === "preserve-aspect" && !za(ld(t), ld(n), 0.2))
  );
}
const Ax = nm({
    attachResizeListener: (e, t) => ht(e, "resize", t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body.scrollLeft,
      y: document.documentElement.scrollTop || document.body.scrollTop,
    }),
    checkIsScrollRoot: () => !0,
  }),
  _s = { current: void 0 },
  im = nm({
    measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
    defaultParent: () => {
      if (!_s.current) {
        const e = new Ax({});
        (e.mount(window), e.setOptions({ layoutScroll: !0 }), (_s.current = e));
      }
      return _s.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t !== void 0 ? t : "none";
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed",
  }),
  Dx = {
    pan: { Feature: Z1 },
    drag: { Feature: Y1, ProjectionNode: im, MeasureLayout: Zp },
  },
  Ix = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;
function _x(e) {
  const t = Ix.exec(e);
  if (!t) return [,];
  const [, n, r] = t;
  return [n, r];
}
function Ha(e, t, n = 1) {
  const [r, i] = _x(e);
  if (!r) return;
  const o = window.getComputedStyle(t).getPropertyValue(r);
  if (o) {
    const s = o.trim();
    return Op(s) ? parseFloat(s) : s;
  } else return Va(i) ? Ha(i, t, n + 1) : i;
}
function zx(e, { ...t }, n) {
  const r = e.current;
  if (!(r instanceof Element)) return { target: t, transitionEnd: n };
  (n && (n = { ...n }),
    e.values.forEach((i) => {
      const o = i.get();
      if (!Va(o)) return;
      const s = Ha(o, r);
      s && i.set(s);
    }));
  for (const i in t) {
    const o = t[i];
    if (!Va(o)) continue;
    const s = Ha(o, r);
    s && ((t[i] = s), n || (n = {}), n[i] === void 0 && (n[i] = o));
  }
  return { target: t, transitionEnd: n };
}
const Fx = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    "x",
    "y",
    "translateX",
    "translateY",
  ]),
  om = (e) => Fx.has(e),
  Ox = (e) => Object.keys(e).some(om),
  xd = (e) => e === Sn || e === L,
  wd = (e, t) => parseFloat(e.split(", ")[t]),
  kd =
    (e, t) =>
    (n, { transform: r }) => {
      if (r === "none" || !r) return 0;
      const i = r.match(/^matrix3d\((.+)\)$/);
      if (i) return wd(i[1], t);
      {
        const o = r.match(/^matrix\((.+)\)$/);
        return o ? wd(o[1], e) : 0;
      }
    },
  Bx = new Set(["x", "y", "z"]),
  Hx = ai.filter((e) => !Bx.has(e));
function Ux(e) {
  const t = [];
  return (
    Hx.forEach((n) => {
      const r = e.getValue(n);
      r !== void 0 &&
        (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
    }),
    t.length && e.render(),
    t
  );
}
const tr = {
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  x: kd(4, 13),
  y: kd(5, 14),
};
tr.translateX = tr.x;
tr.translateY = tr.y;
const $x = (e, t, n) => {
    const r = t.measureViewportBox(),
      i = t.current,
      o = getComputedStyle(i),
      { display: s } = o,
      a = {};
    (s === "none" && t.setStaticValue("display", e.display || "block"),
      n.forEach((u) => {
        a[u] = tr[u](r, o);
      }),
      t.render());
    const l = t.measureViewportBox();
    return (
      n.forEach((u) => {
        const d = t.getValue(u);
        (d && d.jump(a[u]), (e[u] = tr[u](l, o)));
      }),
      e
    );
  },
  Wx = (e, t, n = {}, r = {}) => {
    ((t = { ...t }), (r = { ...r }));
    const i = Object.keys(t).filter(om);
    let o = [],
      s = !1;
    const a = [];
    if (
      (i.forEach((l) => {
        const u = e.getValue(l);
        if (!e.hasValue(l)) return;
        let d = n[l],
          f = hr(d);
        const h = t[l];
        let y;
        if (ko(h)) {
          const x = h.length,
            v = h[0] === null ? 1 : 0;
          ((d = h[v]), (f = hr(d)));
          for (let C = v; C < x && h[C] !== null; C++)
            y ? So(hr(h[C]) === y) : (y = hr(h[C]));
        } else y = hr(h);
        if (f !== y)
          if (xd(f) && xd(y)) {
            const x = u.get();
            (typeof x == "string" && u.set(parseFloat(x)),
              typeof h == "string"
                ? (t[l] = parseFloat(h))
                : Array.isArray(h) && y === L && (t[l] = h.map(parseFloat)));
          } else
            f != null &&
            f.transform &&
            y != null &&
            y.transform &&
            (d === 0 || h === 0)
              ? d === 0
                ? u.set(y.transform(d))
                : (t[l] = f.transform(h))
              : (s || ((o = Ux(e)), (s = !0)),
                a.push(l),
                (r[l] = r[l] !== void 0 ? r[l] : t[l]),
                u.jump(h));
      }),
      a.length)
    ) {
      const l = a.indexOf("height") >= 0 ? window.pageYOffset : null,
        u = $x(t, e, a);
      return (
        o.length &&
          o.forEach(([d, f]) => {
            e.getValue(d).set(f);
          }),
        e.render(),
        Go && l !== null && window.scrollTo({ top: l }),
        { target: u, transitionEnd: r }
      );
    } else return { target: t, transitionEnd: r };
  };
function Kx(e, t, n, r) {
  return Ox(t) ? Wx(e, t, n, r) : { target: t, transitionEnd: r };
}
const Gx = (e, t, n, r) => {
    const i = zx(e, t, r);
    return ((t = i.target), (r = i.transitionEnd), Kx(e, t, n, r));
  },
  Ua = { current: null },
  sm = { current: !1 };
function Qx() {
  if (((sm.current = !0), !!Go))
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"),
        t = () => (Ua.current = e.matches);
      (e.addListener(t), t());
    } else Ua.current = !1;
}
function Xx(e, t, n) {
  const { willChange: r } = t;
  for (const i in t) {
    const o = t[i],
      s = n[i];
    if (Ve(o)) (e.addValue(i, o), No(r) && r.add(i));
    else if (Ve(s)) (e.addValue(i, er(o, { owner: e })), No(r) && r.remove(i));
    else if (s !== o)
      if (e.hasValue(i)) {
        const a = e.getValue(i);
        !a.hasAnimated && a.set(o);
      } else {
        const a = e.getStaticValue(i);
        e.addValue(i, er(a !== void 0 ? a : o, { owner: e }));
      }
  }
  for (const i in n) t[i] === void 0 && e.removeValue(i);
  return t;
}
const Sd = new WeakMap(),
  am = Object.keys(Zr),
  Yx = am.length,
  jd = [
    "AnimationStart",
    "AnimationComplete",
    "Update",
    "BeforeLayoutMeasure",
    "LayoutMeasure",
    "LayoutAnimationStart",
    "LayoutAnimationComplete",
  ],
  Zx = Ul.length;
class qx {
  constructor(
    {
      parent: t,
      props: n,
      presenceContext: r,
      reducedMotionConfig: i,
      visualState: o,
    },
    s = {},
  ) {
    ((this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.values = new Map()),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection,
          ));
      }),
      (this.scheduleRender = () => H.render(this.render, !1, !0)));
    const { latestValues: a, renderState: l } = o;
    ((this.latestValues = a),
      (this.baseTarget = { ...a }),
      (this.initialValues = n.initial ? { ...a } : {}),
      (this.renderState = l),
      (this.parent = t),
      (this.props = n),
      (this.presenceContext = r),
      (this.depth = t ? t.depth + 1 : 0),
      (this.reducedMotionConfig = i),
      (this.options = s),
      (this.isControllingVariants = Xo(n)),
      (this.isVariantNode = Wh(n)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(t && t.current)));
    const { willChange: u, ...d } = this.scrapeMotionValuesFromProps(n, {});
    for (const f in d) {
      const h = d[f];
      a[f] !== void 0 && Ve(h) && (h.set(a[f], !1), No(u) && u.add(f));
    }
  }
  scrapeMotionValuesFromProps(t, n) {
    return {};
  }
  mount(t) {
    ((this.current = t),
      Sd.set(t, this),
      this.projection && !this.projection.instance && this.projection.mount(t),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((n, r) => this.bindToMotionValue(r, n)),
      sm.current || Qx(),
      (this.shouldReduceMotion =
        this.reducedMotionConfig === "never"
          ? !1
          : this.reducedMotionConfig === "always"
            ? !0
            : Ua.current),
      this.parent && this.parent.children.add(this),
      this.update(this.props, this.presenceContext));
  }
  unmount() {
    (Sd.delete(this.current),
      this.projection && this.projection.unmount(),
      kt(this.notifyUpdate),
      kt(this.render),
      this.valueSubscriptions.forEach((t) => t()),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent && this.parent.children.delete(this));
    for (const t in this.events) this.events[t].clear();
    for (const t in this.features) this.features[t].unmount();
    this.current = null;
  }
  bindToMotionValue(t, n) {
    const r = kn.has(t),
      i = n.on("change", (s) => {
        ((this.latestValues[t] = s),
          this.props.onUpdate && H.update(this.notifyUpdate, !1, !0),
          r && this.projection && (this.projection.isTransformDirty = !0));
      }),
      o = n.on("renderRequest", this.scheduleRender);
    this.valueSubscriptions.set(t, () => {
      (i(), o());
    });
  }
  sortNodePosition(t) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== t.type
      ? 0
      : this.sortInstanceNodePosition(this.current, t.current);
  }
  loadFeatures({ children: t, ...n }, r, i, o) {
    let s, a;
    for (let l = 0; l < Yx; l++) {
      const u = am[l],
        {
          isEnabled: d,
          Feature: f,
          ProjectionNode: h,
          MeasureLayout: y,
        } = Zr[u];
      (h && (s = h),
        d(n) &&
          (!this.features[u] && f && (this.features[u] = new f(this)),
          y && (a = y)));
    }
    if (
      (this.type === "html" || this.type === "svg") &&
      !this.projection &&
      s
    ) {
      this.projection = new s(
        this.latestValues,
        this.parent && this.parent.projection,
      );
      const {
        layoutId: l,
        layout: u,
        drag: d,
        dragConstraints: f,
        layoutScroll: h,
        layoutRoot: y,
      } = n;
      this.projection.setOptions({
        layoutId: l,
        layout: u,
        alwaysMeasureLayout: !!d || (f && _n(f)),
        visualElement: this,
        scheduleRender: () => this.scheduleRender(),
        animationType: typeof u == "string" ? u : "both",
        initialPromotionConfig: o,
        layoutScroll: h,
        layoutRoot: y,
      });
    }
    return a;
  }
  updateFeatures() {
    for (const t in this.features) {
      const n = this.features[t];
      n.isMounted ? n.update() : (n.mount(), (n.isMounted = !0));
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.options, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : te();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  makeTargetAnimatable(t, n = !0) {
    return this.makeTargetAnimatableFromInstance(t, this.props, n);
  }
  update(t, n) {
    ((t.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = t),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = n));
    for (let r = 0; r < jd.length; r++) {
      const i = jd[r];
      this.propEventSubscriptions[i] &&
        (this.propEventSubscriptions[i](),
        delete this.propEventSubscriptions[i]);
      const o = t["on" + i];
      o && (this.propEventSubscriptions[i] = this.on(i, o));
    }
    ((this.prevMotionValues = Xx(
      this,
      this.scrapeMotionValuesFromProps(t, this.prevProps),
      this.prevMotionValues,
    )),
      this.handleChildMotionValue && this.handleChildMotionValue());
  }
  getProps() {
    return this.props;
  }
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
        ? this.parent.getClosestVariantNode()
        : void 0;
  }
  getVariantContext(t = !1) {
    if (t) return this.parent ? this.parent.getVariantContext() : void 0;
    if (!this.isControllingVariants) {
      const r = this.parent ? this.parent.getVariantContext() || {} : {};
      return (
        this.props.initial !== void 0 && (r.initial = this.props.initial),
        r
      );
    }
    const n = {};
    for (let r = 0; r < Zx; r++) {
      const i = Ul[r],
        o = this.props[i];
      (Yr(o) || o === !1) && (n[i] = o);
    }
    return n;
  }
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n)
      return (
        n.variantChildren && n.variantChildren.add(t),
        () => n.variantChildren.delete(t)
      );
  }
  addValue(t, n) {
    (n !== this.values.get(t) &&
      (this.removeValue(t), this.bindToMotionValue(t, n)),
      this.values.set(t, n),
      (this.latestValues[t] = n.get()));
  }
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    (n && (n(), this.valueSubscriptions.delete(t)),
      delete this.latestValues[t],
      this.removeValueFromRenderState(t, this.renderState));
  }
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t]) return this.props.values[t];
    let r = this.values.get(t);
    return (
      r === void 0 &&
        n !== void 0 &&
        ((r = er(n, { owner: this })), this.addValue(t, r)),
      r
    );
  }
  readValue(t) {
    var n;
    return this.latestValues[t] !== void 0 || !this.current
      ? this.latestValues[t]
      : (n = this.getBaseTargetFromProps(this.props, t)) !== null &&
          n !== void 0
        ? n
        : this.readValueFromInstance(this.current, t, this.options);
  }
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  getBaseTarget(t) {
    var n;
    const { initial: r } = this.props,
      i =
        typeof r == "string" || typeof r == "object"
          ? (n = Zl(this.props, r)) === null || n === void 0
            ? void 0
            : n[t]
          : void 0;
    if (r && i !== void 0) return i;
    const o = this.getBaseTargetFromProps(this.props, t);
    return o !== void 0 && !Ve(o)
      ? o
      : this.initialValues[t] !== void 0 && i === void 0
        ? void 0
        : this.baseTarget[t];
  }
  on(t, n) {
    return (
      this.events[t] || (this.events[t] = new su()),
      this.events[t].add(n)
    );
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
}
class lm extends qx {
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    return t.style ? t.style[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: r }) {
    (delete n[t], delete r[t]);
  }
  makeTargetAnimatableFromInstance(
    { transition: t, transitionEnd: n, ...r },
    { transformValues: i },
    o,
  ) {
    let s = m1(r, t || {}, this);
    if ((i && (n && (n = i(n)), r && (r = i(r)), s && (s = i(s))), o)) {
      h1(this, r, s);
      const a = Gx(this, r, s, n);
      ((n = a.transitionEnd), (r = a.target));
    }
    return { transition: t, transitionEnd: n, ...r };
  }
}
function Jx(e) {
  return window.getComputedStyle(e);
}
class ew extends lm {
  constructor() {
    (super(...arguments), (this.type = "html"));
  }
  readValueFromInstance(t, n) {
    if (kn.has(n)) {
      const r = tu(n);
      return (r && r.default) || 0;
    } else {
      const r = Jx(t),
        i = (Xh(n) ? r.getPropertyValue(n) : r[n]) || 0;
      return typeof i == "string" ? i.trim() : i;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return Xp(t, n);
  }
  build(t, n, r, i) {
    Kl(t, n, r, i.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n) {
    return Yl(t, n);
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    Ve(t) &&
      (this.childSubscription = t.on("change", (n) => {
        this.current && (this.current.textContent = `${n}`);
      }));
  }
  renderInstance(t, n, r, i) {
    tp(t, n, r, i);
  }
}
class tw extends lm {
  constructor() {
    (super(...arguments), (this.type = "svg"), (this.isSVGTag = !1));
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (kn.has(n)) {
      const r = tu(n);
      return (r && r.default) || 0;
    }
    return ((n = np.has(n) ? n : Bl(n)), t.getAttribute(n));
  }
  measureInstanceViewportBox() {
    return te();
  }
  scrapeMotionValuesFromProps(t, n) {
    return ip(t, n);
  }
  build(t, n, r, i) {
    Ql(t, n, r, this.isSVGTag, i.transformTemplate);
  }
  renderInstance(t, n, r, i) {
    rp(t, n, r, i);
  }
  mount(t) {
    ((this.isSVGTag = Xl(t.tagName)), super.mount(t));
  }
}
const nw = (e, t) =>
    Wl(e)
      ? new tw(t, { enableHardwareAcceleration: !1 })
      : new ew(t, { enableHardwareAcceleration: !0 }),
  rw = { layout: { ProjectionNode: im, MeasureLayout: Zp } },
  iw = { ...M1, ...Zg, ...Dx, ...rw },
  k = sg((e, t) => zg(e, t, iw, nw));
function um() {
  const e = S.useRef(!1);
  return (
    Ol(
      () => (
        (e.current = !0),
        () => {
          e.current = !1;
        }
      ),
      [],
    ),
    e
  );
}
function ow() {
  const e = um(),
    [t, n] = S.useState(0),
    r = S.useCallback(() => {
      e.current && n(t + 1);
    }, [t]);
  return [S.useCallback(() => H.postRender(r), [r]), t];
}
class sw extends S.Component {
  getSnapshotBeforeUpdate(t) {
    const n = this.props.childRef.current;
    if (n && t.isPresent && !this.props.isPresent) {
      const r = this.props.sizeRef.current;
      ((r.height = n.offsetHeight || 0),
        (r.width = n.offsetWidth || 0),
        (r.top = n.offsetTop),
        (r.left = n.offsetLeft));
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}
function aw({ children: e, isPresent: t }) {
  const n = S.useId(),
    r = S.useRef(null),
    i = S.useRef({ width: 0, height: 0, top: 0, left: 0 });
  return (
    S.useInsertionEffect(() => {
      const { width: o, height: s, top: a, left: l } = i.current;
      if (t || !r.current || !o || !s) return;
      r.current.dataset.motionPopId = n;
      const u = document.createElement("style");
      return (
        document.head.appendChild(u),
        u.sheet &&
          u.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${o}px !important;
            height: ${s}px !important;
            top: ${a}px !important;
            left: ${l}px !important;
          }
        `),
        () => {
          document.head.removeChild(u);
        }
      );
    }, [t]),
    S.createElement(
      sw,
      { isPresent: t, childRef: r, sizeRef: i },
      S.cloneElement(e, { ref: r }),
    )
  );
}
const zs = ({
  children: e,
  initial: t,
  isPresent: n,
  onExitComplete: r,
  custom: i,
  presenceAffectsLayout: o,
  mode: s,
}) => {
  const a = op(lw),
    l = S.useId(),
    u = S.useMemo(
      () => ({
        id: l,
        initial: t,
        isPresent: n,
        custom: i,
        onExitComplete: (d) => {
          a.set(d, !0);
          for (const f of a.values()) if (!f) return;
          r && r();
        },
        register: (d) => (a.set(d, !1), () => a.delete(d)),
      }),
      o ? void 0 : [n],
    );
  return (
    S.useMemo(() => {
      a.forEach((d, f) => a.set(f, !1));
    }, [n]),
    S.useEffect(() => {
      !n && !a.size && r && r();
    }, [n]),
    s === "popLayout" && (e = S.createElement(aw, { isPresent: n }, e)),
    S.createElement(Ko.Provider, { value: u }, e)
  );
};
function lw() {
  return new Map();
}
function uw(e) {
  return S.useEffect(() => () => e(), []);
}
const sn = (e) => e.key || "";
function cw(e, t) {
  e.forEach((n) => {
    const r = sn(n);
    t.set(r, n);
  });
}
function dw(e) {
  const t = [];
  return (
    S.Children.forEach(e, (n) => {
      S.isValidElement(n) && t.push(n);
    }),
    t
  );
}
const Jr = ({
  children: e,
  custom: t,
  initial: n = !0,
  onExitComplete: r,
  exitBeforeEnter: i,
  presenceAffectsLayout: o = !0,
  mode: s = "sync",
}) => {
  const a = S.useContext($l).forceRender || ow()[0],
    l = um(),
    u = dw(e);
  let d = u;
  const f = S.useRef(new Map()).current,
    h = S.useRef(d),
    y = S.useRef(new Map()).current,
    x = S.useRef(!0);
  if (
    (Ol(() => {
      ((x.current = !1), cw(u, y), (h.current = d));
    }),
    uw(() => {
      ((x.current = !0), y.clear(), f.clear());
    }),
    x.current)
  )
    return S.createElement(
      S.Fragment,
      null,
      d.map((p) =>
        S.createElement(
          zs,
          {
            key: sn(p),
            isPresent: !0,
            initial: n ? void 0 : !1,
            presenceAffectsLayout: o,
            mode: s,
          },
          p,
        ),
      ),
    );
  d = [...d];
  const v = h.current.map(sn),
    C = u.map(sn),
    g = v.length;
  for (let p = 0; p < g; p++) {
    const m = v[p];
    C.indexOf(m) === -1 && !f.has(m) && f.set(m, void 0);
  }
  return (
    s === "wait" && f.size && (d = []),
    f.forEach((p, m) => {
      if (C.indexOf(m) !== -1) return;
      const w = y.get(m);
      if (!w) return;
      const j = v.indexOf(m);
      let T = p;
      if (!T) {
        const b = () => {
          f.delete(m);
          const N = Array.from(y.keys()).filter((V) => !C.includes(V));
          if (
            (N.forEach((V) => y.delete(V)),
            (h.current = u.filter((V) => {
              const R = sn(V);
              return R === m || N.includes(R);
            })),
            !f.size)
          ) {
            if (l.current === !1) return;
            (a(), r && r());
          }
        };
        ((T = S.createElement(
          zs,
          {
            key: sn(w),
            isPresent: !1,
            onExitComplete: b,
            custom: t,
            presenceAffectsLayout: o,
            mode: s,
          },
          w,
        )),
          f.set(m, T));
      }
      d.splice(j, 0, T);
    }),
    (d = d.map((p) => {
      const m = p.key;
      return f.has(m)
        ? p
        : S.createElement(
            zs,
            { key: sn(p), isPresent: !0, presenceAffectsLayout: o, mode: s },
            p,
          );
    })),
    S.createElement(
      S.Fragment,
      null,
      f.size ? d : d.map((p) => S.cloneElement(p)),
    )
  );
};
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var fw = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const hw = (e) =>
    e
      .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
      .toLowerCase()
      .trim(),
  z = (e, t) => {
    const n = S.forwardRef(
      (
        {
          color: r = "currentColor",
          size: i = 24,
          strokeWidth: o = 2,
          absoluteStrokeWidth: s,
          className: a = "",
          children: l,
          ...u
        },
        d,
      ) =>
        S.createElement(
          "svg",
          {
            ref: d,
            ...fw,
            width: i,
            height: i,
            stroke: r,
            strokeWidth: s ? (Number(o) * 24) / Number(i) : o,
            className: ["lucide", `lucide-${hw(e)}`, a].join(" "),
            ...u,
          },
          [
            ...t.map(([f, h]) => S.createElement(f, h)),
            ...(Array.isArray(l) ? l : [l]),
          ],
        ),
    );
    return ((n.displayName = `${e}`), n);
  };
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const pw = z("AlertCircle", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const mw = z("ArrowUp", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const au = z("Award", [
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
  ["path", { d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11", key: "em7aur" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const yw = z("BookOpen", [
  ["path", { d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z", key: "vv98re" }],
  ["path", { d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z", key: "1cyq3y" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const gw = z("Bot", [
  ["path", { d: "M12 8V4H8", key: "hb8ula" }],
  [
    "rect",
    { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" },
  ],
  ["path", { d: "M2 14h2", key: "vft8re" }],
  ["path", { d: "M20 14h2", key: "4cs60a" }],
  ["path", { d: "M15 13v2", key: "1xurst" }],
  ["path", { d: "M9 13v2", key: "rq6x2g" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const vw = z("Calendar", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  [
    "rect",
    { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" },
  ],
  ["path", { d: "M3 10h18", key: "8toen8" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const xw = z("CheckCircle", [
  ["path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14", key: "g774vq" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ww = z("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const kw = z("Cloud", [
  [
    "path",
    { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" },
  ],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const St = z("Code", [
  ["polyline", { points: "16 18 22 12 16 6", key: "z7tu5w" }],
  ["polyline", { points: "8 6 2 12 8 18", key: "1eg1df" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const cm = z("Cpu", [
  [
    "rect",
    { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" },
  ],
  ["rect", { x: "9", y: "9", width: "6", height: "6", key: "o3kz5p" }],
  ["path", { d: "M15 2v2", key: "13l42r" }],
  ["path", { d: "M15 20v2", key: "15mkzm" }],
  ["path", { d: "M2 15h2", key: "1gxd5l" }],
  ["path", { d: "M2 9h2", key: "1bbxkp" }],
  ["path", { d: "M20 15h2", key: "19e6y8" }],
  ["path", { d: "M20 9h2", key: "19tzq7" }],
  ["path", { d: "M9 2v2", key: "165o2o" }],
  ["path", { d: "M9 20v2", key: "i2bqo8" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const dm = z("Database", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $a = z("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const lu = z("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  [
    "path",
    {
      d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
      key: "a6xqqp",
    },
  ],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Cd = z("Eye", [
  [
    "path",
    { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z", key: "rwhkz3" },
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Sw = z("FolderOpen", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0",
    },
  ],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Pd = z("GitBranch", [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ei = z("Github", [
  [
    "path",
    {
      d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
      key: "tonef",
    },
  ],
  ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "9comsn" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fm = z("Globe", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  [
    "path",
    { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" },
  ],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Nd = z("GraduationCap", [
  [
    "path",
    {
      d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
      key: "j76jl0",
    },
  ],
  ["path", { d: "M22 10v6", key: "1lu8f3" }],
  ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const jw = z("Heart", [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky",
    },
  ],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const hm = z("Home", [
  [
    "path",
    { d: "m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", key: "y5dka4" },
  ],
  ["polyline", { points: "9 22 9 12 15 12 15 22", key: "e2us08" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const uu = z("Linkedin", [
  [
    "path",
    {
      d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
      key: "c2jq9f",
    },
  ],
  ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }],
  ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ti = z("Mail", [
  [
    "rect",
    { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" },
  ],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const pm = z("MapPin", [
  [
    "path",
    { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z", key: "2oe9fu" },
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Cw = z("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Pw = z("Phone", [
  [
    "path",
    {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
      key: "foiqr5",
    },
  ],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Nw = z("Play", [
  ["polygon", { points: "5 3 19 12 5 21 5 3", key: "191637" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Tw = z("Send", [
  ["path", { d: "m22 2-7 20-4-9-9-4Z", key: "1q3vgg" }],
  ["path", { d: "M22 2 11 13", key: "nzbqef" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const bw = z("Shield", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const bo = z("Star", [
  [
    "polygon",
    {
      points:
        "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
      key: "8f66p6",
    },
  ],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ew = z("Target", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Mw = z("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Vw = z("Trophy", [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  [
    "path",
    {
      d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",
      key: "1nw9bq",
    },
  ],
  [
    "path",
    {
      d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",
      key: "1np0yb",
    },
  ],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Lw = z("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Rw = z("Users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Wa = z("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  Aw = () => {
    const [e, t] = S.useState(!1),
      [n, r] = S.useState(!1),
      [i, o] = S.useState("hero");
    (S.useEffect(() => {
      const u = () => {
        r(window.scrollY > 50);
        const f = [
          "hero",
          "about",
          "projects",
          "skills",
          "achievements",
          "contact",
        ].find((h) => {
          const y = document.getElementById(h === "hero" ? "" : h);
          if (y) {
            const x = y.getBoundingClientRect();
            return x.top <= 100 && x.bottom >= 100;
          }
          return !1;
        });
        f && o(f);
      };
      return (
        window.addEventListener("scroll", u),
        () => window.removeEventListener("scroll", u)
      );
    }, []),
      S.useEffect(() => {
        const u = (d) => {
          e && !d.target.closest(".mobile-nav-container") && t(!1);
        };
        return (
          document.addEventListener("click", u),
          () => document.removeEventListener("click", u)
        );
      }, [e]),
      S.useEffect(
        () => (
          e
            ? (document.body.style.overflow = "hidden")
            : (document.body.style.overflow = "unset"),
          () => {
            document.body.style.overflow = "unset";
          }
        ),
        [e],
      ));
    const s = [
        { href: "#", label: "Home", icon: hm, id: "hero" },
        { href: "#about", label: "About", icon: Lw, id: "about" },
        { href: "#projects", label: "Projects", icon: Sw, id: "projects" },
        { href: "#skills", label: "Skills", icon: St, id: "skills" },
        {
          href: "#achievements",
          label: "Achievements",
          icon: au,
          id: "achievements",
        },
        { href: "#contact", label: "Contact", icon: ti, id: "contact" },
      ],
      a = (u, d) => {
        var f;
        (u === "#"
          ? window.scrollTo({ top: 0, behavior: "smooth" })
          : (f = document.getElementById(d)) == null ||
            f.scrollIntoView({ behavior: "smooth" }),
          t(!1));
      },
      l = () => {
        const u = document.createElement("a");
        ((u.href =
          "https://docs.google.com/document/d/1Q77H36xSN5M85ekXW4moe5Eh36l-5FPP/export?format=pdf"),
          (u.download = "Vikash_Kumar_Reddy_Resume.pdf"),
          u.click(),
          t(!1));
      };
    return c.jsxs(c.Fragment, {
      children: [
        c.jsx(k.nav, {
          initial: { y: -100 },
          animate: { y: 0 },
          transition: { duration: 0.6, type: "spring" },
          className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${n ? "bg-white/95 backdrop-blur-xl shadow-2xl border-b border-white/20" : "bg-transparent"}`,
          children: c.jsx("div", {
            className: "container mx-auto px-4 sm:px-6",
            children: c.jsxs("div", {
              className: "flex items-center justify-between h-16 sm:h-20",
              children: [
                c.jsx(k.a, {
                  href: "#",
                  onClick: (u) => {
                    (u.preventDefault(), a("#", "hero"));
                  },
                  initial: { opacity: 0, x: -20 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: 0.2 },
                  whileHover: { scale: 1.05 },
                  className: `text-xl sm:text-2xl font-bold transition-all duration-300 ${n ? "text-gray-900" : "text-white"}`,
                  children: c.jsx("span", {
                    className: "relative",
                    children: "Vikash Ummadi",
                  }),
                }),
                c.jsxs("div", {
                  className:
                    "hidden lg:flex items-center space-x-1 xl:space-x-2",
                  children: [
                    s.map((u, d) =>
                      c.jsxs(
                        k.a,
                        {
                          href: u.href,
                          onClick: (f) => {
                            (f.preventDefault(), a(u.href, u.id));
                          },
                          initial: { opacity: 0, y: -20 },
                          animate: { opacity: 1, y: 0 },
                          transition: { delay: 0.1 * d },
                          whileHover: { scale: 1.05, y: -2 },
                          className: `relative px-3 xl:px-4 py-2 font-medium transition-all duration-300 rounded-lg flex items-center space-x-2 text-sm xl:text-base ${i === u.id ? (n ? "text-blue-600 bg-blue-50" : "text-blue-400 bg-white/10") : n ? "text-gray-700 hover:text-blue-600 hover:bg-gray-50" : "text-white/80 hover:text-white hover:bg-white/10"}`,
                          children: [
                            c.jsx(u.icon, { size: 16 }),
                            c.jsx("span", {
                              className: "hidden xl:inline",
                              children: u.label,
                            }),
                            i === u.id &&
                              c.jsx(k.div, {
                                layoutId: "activeIndicator",
                                className:
                                  "absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full",
                                initial: !1,
                                transition: {
                                  type: "spring",
                                  stiffness: 500,
                                  damping: 30,
                                },
                              }),
                          ],
                        },
                        u.href,
                      ),
                    ),
                    c.jsxs(k.button, {
                      onClick: l,
                      initial: { opacity: 0, scale: 0.8 },
                      animate: { opacity: 1, scale: 1 },
                      transition: { delay: 0.6 },
                      whileHover: {
                        scale: 1.05,
                        boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
                      },
                      whileTap: { scale: 0.95 },
                      className:
                        "ml-2 xl:ml-4 px-4 xl:px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg flex items-center space-x-2 text-sm xl:text-base",
                      children: [
                        c.jsx($a, { size: 16 }),
                        c.jsx("span", {
                          className: "hidden xl:inline",
                          children: "Resume",
                        }),
                      ],
                    }),
                  ],
                }),
                c.jsx("div", {
                  className: "mobile-nav-container lg:hidden",
                  children: c.jsx(k.button, {
                    onClick: () => t(!e),
                    whileHover: { scale: 1.1 },
                    whileTap: { scale: 0.9 },
                    className: `p-2 rounded-lg transition-all duration-300 ${n ? "text-gray-900 hover:bg-gray-100" : "text-white hover:bg-white/10"}`,
                    children: c.jsx(Jr, {
                      mode: "wait",
                      children: e
                        ? c.jsx(
                            k.div,
                            {
                              initial: { rotate: -90, opacity: 0 },
                              animate: { rotate: 0, opacity: 1 },
                              exit: { rotate: 90, opacity: 0 },
                              transition: { duration: 0.2 },
                              children: c.jsx(Wa, { size: 24 }),
                            },
                            "close",
                          )
                        : c.jsx(
                            k.div,
                            {
                              initial: { rotate: 90, opacity: 0 },
                              animate: { rotate: 0, opacity: 1 },
                              exit: { rotate: -90, opacity: 0 },
                              transition: { duration: 0.2 },
                              children: c.jsx(Cw, { size: 24 }),
                            },
                            "menu",
                          ),
                    }),
                  }),
                }),
              ],
            }),
          }),
        }),
        c.jsx(Jr, {
          children:
            e &&
            c.jsxs(c.Fragment, {
              children: [
                c.jsx(k.div, {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  exit: { opacity: 0 },
                  transition: { duration: 0.3 },
                  className:
                    "fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden",
                  onClick: () => t(!1),
                }),
                c.jsx(k.div, {
                  initial: { opacity: 0, x: "100%" },
                  animate: { opacity: 1, x: 0 },
                  exit: { opacity: 0, x: "100%" },
                  transition: { duration: 0.3, type: "spring", stiffness: 100 },
                  className:
                    "mobile-nav-container fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white/95 backdrop-blur-xl shadow-2xl z-50 lg:hidden",
                  children: c.jsxs("div", {
                    className: "flex flex-col h-full",
                    children: [
                      c.jsxs("div", {
                        className:
                          "flex items-center justify-between p-6 border-b border-gray-200",
                        children: [
                          c.jsx("h3", {
                            className: "text-xl font-bold text-gray-900",
                            children: "Menu",
                          }),
                          c.jsx(k.button, {
                            onClick: () => t(!1),
                            whileHover: { scale: 1.1, rotate: 90 },
                            whileTap: { scale: 0.9 },
                            className:
                              "p-2 rounded-full hover:bg-gray-100 transition-colors",
                            children: c.jsx(Wa, {
                              size: 20,
                              className: "text-gray-600",
                            }),
                          }),
                        ],
                      }),
                      c.jsx("div", {
                        className: "flex-1 py-6 overflow-y-auto",
                        children: c.jsx("div", {
                          className: "space-y-2 px-6",
                          children: s.map((u, d) =>
                            c.jsxs(
                              k.a,
                              {
                                href: u.href,
                                onClick: (f) => {
                                  (f.preventDefault(), a(u.href, u.id));
                                },
                                initial: { opacity: 0, x: 50 },
                                animate: { opacity: 1, x: 0 },
                                transition: { delay: d * 0.1 },
                                whileHover: { x: 10, scale: 1.02 },
                                whileTap: { scale: 0.98 },
                                className: `flex items-center space-x-4 px-4 py-4 rounded-xl transition-all duration-300 ${i === u.id ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600" : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"}`,
                                children: [
                                  c.jsx(u.icon, { size: 20 }),
                                  c.jsx("span", {
                                    className: "font-medium text-lg",
                                    children: u.label,
                                  }),
                                ],
                              },
                              u.href,
                            ),
                          ),
                        }),
                      }),
                      c.jsx("div", {
                        className: "p-6 border-t border-gray-200",
                        children: c.jsxs(k.button, {
                          onClick: l,
                          initial: { opacity: 0, y: 20 },
                          animate: { opacity: 1, y: 0 },
                          transition: { delay: s.length * 0.1 },
                          whileHover: { scale: 1.02 },
                          whileTap: { scale: 0.98 },
                          className:
                            "w-full flex items-center justify-center space-x-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg",
                          children: [
                            c.jsx($a, { size: 20 }),
                            c.jsx("span", { children: "Download Resume" }),
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
        }),
      ],
    });
  },
  Dw = () => {
    const [e, t] = S.useState("");
    S.useState(0);
    const n = ["Aspiring MERN Stack Developer", "Java DSA", "Problem Solving"],
      [r, i] = S.useState(!0);
    (S.useEffect(() => {
      let a = 0,
        l = !1,
        u = "";
      const d = () => {
        const f = n[a % n.length];
        (l
          ? (u = f.substring(0, u.length - 1))
          : (u = f.substring(0, u.length + 1)),
          t(u));
        let h = l ? 50 : 100;
        (!l && u === f
          ? ((h = 2e3), (l = !0))
          : l && u === "" && ((l = !1), a++, (h = 500)),
          setTimeout(d, h));
      };
      d();
    }, []),
      S.useEffect(() => {
        const a = setInterval(() => {
          i((l) => !l);
        }, 500);
        return () => clearInterval(a);
      }, []));
    const o = (a) => {
        var l;
        (l = document.getElementById(a)) == null ||
          l.scrollIntoView({ behavior: "smooth" });
      },
      s = () => {
        const a = document.createElement("a");
        ((a.href =
          "https://docs.google.com/document/d/1Q77H36xSN5M85ekXW4moe5Eh36l-5FPP/export?format=pdf"),
          (a.download = "Vikash_Kumar_Reddy_Resume.pdf"),
          a.click());
      };
    return c.jsxs("section", {
      className:
        "min-h-screen relative overflow-hidden flex items-center justify-center",
      children: [
        c.jsxs("div", {
          className:
            "absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800",
          children: [
            c.jsx(k.div, {
              animate: { rotate: 360, scale: [1, 1.2, 1] },
              transition: {
                rotate: { duration: 20, repeat: 1 / 0, ease: "linear" },
                scale: { duration: 4, repeat: 1 / 0, ease: "easeInOut" },
              },
              className:
                "absolute top-20 left-10 w-32 h-32 border border-blue-400/30 rounded-full",
            }),
            c.jsx(k.div, {
              animate: { rotate: -360, y: [0, -20, 0] },
              transition: {
                rotate: { duration: 25, repeat: 1 / 0, ease: "linear" },
                y: { duration: 3, repeat: 1 / 0, ease: "easeInOut" },
              },
              className:
                "absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg backdrop-blur-sm",
            }),
            c.jsx(k.div, {
              animate: { scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] },
              transition: { duration: 6, repeat: 1 / 0, ease: "easeInOut" },
              className:
                "absolute top-1/2 right-10 w-16 h-16 bg-cyan-400/20 rounded-full blur-xl",
            }),
          ],
        }),
        c.jsx("div", {
          className: "container mx-auto px-6 relative z-10",
          children: c.jsxs(k.div, {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 1 },
            className: "text-center",
            children: [
              c.jsx(k.div, {
                initial: { scale: 0, rotate: -180 },
                animate: { scale: 1, rotate: 0 },
                transition: {
                  duration: 1.2,
                  delay: 0.2,
                  type: "spring",
                  stiffness: 100,
                },
                className: "mb-8 relative inline-block",
                children: c.jsxs("div", {
                  className: "w-40 h-40 mx-auto relative",
                  children: [
                    c.jsx(k.div, {
                      animate: { rotate: 360 },
                      transition: {
                        duration: 20,
                        repeat: 1 / 0,
                        ease: "linear",
                      },
                      className:
                        "absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-1",
                      children: c.jsx("div", {
                        className:
                          "w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-6xl",
                        children: "👨‍💻",
                      }),
                    }),
                    [St, dm, cm].map((a, l) =>
                      c.jsx(
                        k.div,
                        {
                          animate: { rotate: 360, scale: [1, 1.2, 1] },
                          transition: {
                            rotate: {
                              duration: 10,
                              repeat: 1 / 0,
                              ease: "linear",
                            },
                            scale: {
                              duration: 2,
                              repeat: 1 / 0,
                              delay: l * 0.5,
                            },
                          },
                          className:
                            "absolute w-8 h-8 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center",
                          style: {
                            top: `${20 + Math.sin(l * 2.1) * 60}%`,
                            left: `${20 + Math.cos(l * 2.1) * 60}%`,
                          },
                          children: c.jsx(a, {
                            size: 16,
                            className: "text-white",
                          }),
                        },
                        l,
                      ),
                    ),
                  ],
                }),
              }),
              c.jsx(k.div, {
                className: "mb-6",
                children: ["Vikash", "Kumar", "Reddy"].map((a, l) =>
                  c.jsx(
                    k.span,
                    {
                      initial: { opacity: 0, y: 50, rotateX: -90 },
                      animate: { opacity: 1, y: 0, rotateX: 0 },
                      transition: {
                        duration: 0.8,
                        delay: 0.4 + l * 0.2,
                        type: "spring",
                        stiffness: 100,
                      },
                      className: `inline-block text-4xl md:text-6xl font-bold mr-4 ${l === 2 ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400" : "text-white"}`,
                      children: a,
                    },
                    l,
                  ),
                ),
              }),
              c.jsxs(k.div, {
                initial: { opacity: 0, scale: 0.7 },
                animate: { opacity: 1, scale: 1 },
                transition: {
                  duration: 3,
                  delay: 1.5,
                  ease: [0.25, 0.1, 0.25, 1],
                },
                className:
                  "text-xl md:text-2xl text-gray-300 mb-8 h-12 flex items-center justify-center",
                children: [
                  c.jsx("span", {
                    className:
                      "bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold",
                    children: e,
                  }),
                  c.jsx("span", {
                    className: `ml-1 ${r ? "opacity-100" : "opacity-0"} transition-opacity duration-700 text-blue-400`,
                    children: "|",
                  }),
                ],
              }),
              c.jsxs(k.p, {
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.8, delay: 1.4 },
                className:
                  "text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed",
                children: [
                  "4th-year B.Tech CSE student at Mohan Babu University with",
                  " ",
                  c.jsx(k.span, {
                    animate: {
                      color: ["#60a5fa", "#a855f7", "#ec4899", "#60a5fa"],
                    },
                    transition: { duration: 3, repeat: 1 / 0 },
                    className: "font-semibold",
                    children: "9.66 CGPA",
                  }),
                  ". Passionate about building scalable web applications using",
                  " ",
                  c.jsx(k.span, {
                    animate: {
                      color: ["#ec4899", "#60a5fa", "#a855f7", "#ec4899"],
                    },
                    transition: { duration: 3, repeat: 1 / 0, delay: 1.5 },
                    className: "font-semibold",
                    children: "MERN Stack",
                  }),
                  " ",
                  "and solving complex problems with",
                  " ",
                  c.jsx(k.span, {
                    animate: {
                      color: ["#a855f7", "#ec4899", "#60a5fa", "#a855f7"],
                    },
                    transition: { duration: 3, repeat: 1 / 0, delay: 3 },
                    className: "font-semibold",
                    children: "Java & DSA",
                  }),
                  ".",
                ],
              }),
              c.jsxs(k.div, {
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.8, delay: 1.6 },
                className:
                  "flex flex-col sm:flex-row gap-6 justify-center mb-16",
                children: [
                  c.jsxs(k.button, {
                    whileHover: {
                      scale: 1.05,
                      boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)",
                    },
                    whileTap: { scale: 0.95 },
                    onClick: () => o("projects"),
                    className:
                      "group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full overflow-hidden",
                    children: [
                      c.jsx(k.div, {
                        className:
                          "absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600",
                        initial: { x: "-100%" },
                        whileHover: { x: 0 },
                        transition: { duration: 0.3 },
                      }),
                      c.jsxs("span", {
                        className: "relative flex items-center",
                        children: [
                          c.jsx(St, { size: 20, className: "mr-2" }),
                          "View My Projects",
                        ],
                      }),
                    ],
                  }),
                  c.jsxs(k.button, {
                    whileHover: {
                      scale: 1.05,
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                    },
                    whileTap: { scale: 0.95 },
                    onClick: s,
                    className:
                      "px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full backdrop-blur-sm hover:border-white/50 transition-all duration-300 flex items-center justify-center",
                    children: [
                      c.jsx($a, { size: 20, className: "mr-2" }),
                      "Download Resume",
                    ],
                  }),
                ],
              }),
              c.jsx(k.div, {
                initial: { opacity: 0, scale: 0.8 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.8, delay: 1.8 },
                className: "flex justify-center space-x-6 mb-16",
                children: [
                  {
                    Icon: ei,
                    href: "https://github.com/vikashummadi/",
                    color: "hover:text-gray-300",
                  },
                  {
                    Icon: uu,
                    href: "https://www.linkedin.com/in/vikash-4946752a5/",
                    color: "hover:text-blue-400",
                  },
                  { Icon: ti, href: "#contact", color: "hover:text-green-400" },
                ].map(({ Icon: a, href: l, color: u }, d) =>
                  c.jsx(
                    k.a,
                    {
                      href: l,
                      target: l.startsWith("http") ? "_blank" : "_self",
                      rel: l.startsWith("http") ? "noopener noreferrer" : "",
                      whileHover: { scale: 1.2, rotate: 5, y: -5 },
                      whileTap: { scale: 0.9 },
                      className: `w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-300 ${u} border border-white/20 hover:border-white/40`,
                      children: c.jsx(a, { size: 24 }),
                    },
                    d,
                  ),
                ),
              }),
            ],
          }),
        }),
        c.jsx(k.div, {
          animate: { y: [0, 15, 0] },
          transition: { duration: 2, repeat: 1 / 0 },
          className:
            "absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer",
          onClick: () => o("about"),
          children: c.jsx(k.div, {
            whileHover: { scale: 1.2 },
            className:
              "w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center backdrop-blur-sm hover:border-white/50 transition-all duration-300",
            children: c.jsx(ww, { size: 24, className: "text-white" }),
          }),
        }),
      ],
    });
  },
  fe = ({
    children: e,
    className: t = "",
    delay: n = 0,
    animation: r = "fadeInUp",
  }) => {
    const [i, o] = S.useState(!1),
      s = S.useRef(null),
      a = {
        fadeInUp: {
          initial: { opacity: 0, y: 60 },
          animate: { opacity: 1, y: 0 },
        },
        fadeInLeft: {
          initial: { opacity: 0, x: -60 },
          animate: { opacity: 1, x: 0 },
        },
        fadeInRight: {
          initial: { opacity: 0, x: 60 },
          animate: { opacity: 1, x: 0 },
        },
        scaleIn: {
          initial: { opacity: 0, scale: 0.8 },
          animate: { opacity: 1, scale: 1 },
        },
        rotateIn: {
          initial: { opacity: 0, rotate: -10, scale: 0.9 },
          animate: { opacity: 1, rotate: 0, scale: 1 },
        },
      };
    S.useEffect(() => {
      const u = new IntersectionObserver(
        ([d]) => {
          d.isIntersecting && o(!0);
        },
        { threshold: 0.1, rootMargin: "50px" },
      );
      return (s.current && u.observe(s.current), () => u.disconnect());
    }, []);
    const l = a[r] || a.fadeInUp;
    return c.jsx(k.div, {
      ref: s,
      initial: l.initial,
      animate: i ? l.animate : l.initial,
      transition: { duration: 0.8, delay: n, ease: [0.25, 0.46, 0.45, 0.94] },
      className: t,
      children: e,
    });
  },
  Iw = () => {
    const e = {
        degree: "Bachelor of Technology in Computer Science & Engineering",
        university: "Mohan Babu University",
        cgpa: "9.66",
        year: "2021 - 2025",
        location: "Tirupati, Andhra Pradesh",
      },
      t = [
        {
          title: "Web Full Stack Developer Virtual Internship",
          provider: "AICTE",
          year: "2024",
          color: "from-blue-500 to-cyan-500",
          icon: St,
        },
        {
          title: "Build a free website with WordPress",
          provider: "Coursera",
          year: "2024",
          color: "from-orange-500 to-red-500",
          icon: fm,
        },
        {
          title: "Introduction to Hardware and Operating Systems",
          provider: "Coursera IBM",
          year: "2024",
          color: "from-green-500 to-emerald-500",
          icon: cm,
        },
        {
          title: "Agile development and Scrum",
          provider: "Coursera IBM",
          year: "2024",
          color: "from-purple-500 to-fuchsia-600",
          icon: Rw,
        },
        {
          title: "Introduction to Cybersecurity",
          provider: "Cisco Networking Academy",
          year: "2025",
          color: "from-gray-400 to-slate-600",
          icon: bw,
        },
      ],
      n = [
        {
          icon: Nd,
          text: "Top 5% in Computer Science Engineering",
          color: "text-blue-400",
        },
        {
          icon: au,
          text: "Multiple coding competition winner",
          color: "text-yellow-400",
        },
        {
          icon: yw,
          text: "Self-taught MERN Stack Developer",
          color: "text-green-400",
        },
        {
          icon: bo,
          text: "Active contributor to open source",
          color: "text-purple-400",
        },
      ];
    return c.jsxs("section", {
      id: "about",
      className:
        "py-20 bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden",
      children: [
        c.jsxs("div", {
          className: "absolute inset-0",
          children: [
            c.jsx(k.div, {
              animate: { rotate: 360, scale: [1, 1.2, 1] },
              transition: {
                rotate: { duration: 30, repeat: 1 / 0, ease: "linear" },
                scale: { duration: 8, repeat: 1 / 0 },
              },
              className:
                "absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl",
            }),
            c.jsx(k.div, {
              animate: { rotate: -360, y: [0, -30, 0] },
              transition: {
                rotate: { duration: 25, repeat: 1 / 0, ease: "linear" },
                y: { duration: 6, repeat: 1 / 0 },
              },
              className:
                "absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-r from-pink-200/20 to-orange-200/20 rounded-full blur-2xl",
            }),
          ],
        }),
        c.jsxs("div", {
          className: "container mx-auto px-6 relative z-10",
          children: [
            c.jsxs(fe, {
              className: "text-center mb-16",
              animation: "scaleIn",
              children: [
                c.jsxs(k.h2, {
                  className:
                    "text-4xl md:text-6xl font-bold text-gray-900 mb-6",
                  whileHover: { scale: 1.05 },
                  children: [
                    "About ",
                    c.jsx("span", {
                      className:
                        "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600",
                      children: "Me",
                    }),
                  ],
                }),
                c.jsx(k.div, {
                  initial: { width: 0 },
                  whileInView: { width: 100 },
                  transition: { duration: 1, delay: 0.5 },
                  className:
                    "h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6",
                }),
                c.jsx("p", {
                  className:
                    "text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed",
                  children:
                    "A passionate computer science student with a strong foundation in software development and a keen interest in building innovative solutions that make a difference.",
                }),
              ],
            }),
            c.jsxs("div", {
              className: "grid lg:grid-cols-2 gap-16 items-center mb-20",
              children: [
                c.jsx(fe, {
                  delay: 0.2,
                  animation: "fadeInLeft",
                  children: c.jsxs("div", {
                    className: "space-y-8",
                    children: [
                      c.jsx("h3", {
                        className: "text-3xl font-bold text-gray-900 mb-6",
                        children: "Education & Background",
                      }),
                      c.jsx(k.div, {
                        whileHover: { scale: 1.02, rotateY: 5 },
                        className:
                          "bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300",
                        children: c.jsxs("div", {
                          className: "flex items-start space-x-4",
                          children: [
                            c.jsx(k.div, {
                              animate: { rotate: [0, 10, -10, 0] },
                              transition: { duration: 4, repeat: 1 / 0 },
                              className:
                                "w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg",
                              children: c.jsx(Nd, {
                                size: 28,
                                className: "text-white",
                              }),
                            }),
                            c.jsxs("div", {
                              className: "flex-1",
                              children: [
                                c.jsx("h4", {
                                  className:
                                    "text-xl font-bold text-gray-900 mb-2",
                                  children: e.degree,
                                }),
                                c.jsx("p", {
                                  className: "text-blue-600 font-semibold mb-1",
                                  children: e.university,
                                }),
                                c.jsxs("div", {
                                  className:
                                    "flex items-center space-x-4 text-gray-600 text-sm",
                                  children: [
                                    c.jsxs("div", {
                                      className: "flex items-center",
                                      children: [
                                        c.jsx(vw, {
                                          size: 14,
                                          className: "mr-1",
                                        }),
                                        e.year,
                                      ],
                                    }),
                                    c.jsxs("div", {
                                      className: "flex items-center",
                                      children: [
                                        c.jsx(pm, {
                                          size: 14,
                                          className: "mr-1",
                                        }),
                                        e.location,
                                      ],
                                    }),
                                  ],
                                }),
                                c.jsxs(k.div, {
                                  className:
                                    "mt-3 inline-flex items-center bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold",
                                  whileHover: { scale: 1.05 },
                                  children: [
                                    c.jsx(bo, { size: 16, className: "mr-2" }),
                                    "CGPA: ",
                                    e.cgpa,
                                    "/10.0",
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      c.jsxs("div", {
                        className: "space-y-4",
                        children: [
                          c.jsx("h4", {
                            className: "text-xl font-semibold text-gray-900",
                            children: "Key Highlights",
                          }),
                          n.map((r, i) =>
                            c.jsxs(
                              k.div,
                              {
                                initial: { opacity: 0, x: -20 },
                                whileInView: { opacity: 1, x: 0 },
                                transition: {
                                  duration: 0.5,
                                  delay: 0.3 + i * 0.1,
                                },
                                whileHover: { x: 10, scale: 1.02 },
                                className:
                                  "flex items-center space-x-3 p-3 bg-white/60 rounded-lg hover:bg-white/80 transition-all duration-300",
                                children: [
                                  c.jsx(r.icon, {
                                    size: 20,
                                    className: r.color,
                                  }),
                                  c.jsx("span", {
                                    className: "text-gray-700",
                                    children: r.text,
                                  }),
                                ],
                              },
                              i,
                            ),
                          ),
                        ],
                      }),
                    ],
                  }),
                }),
                c.jsx(fe, {
                  delay: 0.4,
                  animation: "fadeInRight",
                  children: c.jsxs("div", {
                    className: "relative",
                    children: [
                      c.jsx(k.div, {
                        whileHover: { scale: 1.05, rotateY: 5 },
                        transition: { duration: 0.3 },
                        className: "relative z-10",
                        children: c.jsx("div", {
                          className:
                            "w-80 h-80 mx-auto rounded-3xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1 shadow-2xl",
                          children: c.jsxs("div", {
                            className:
                              "w-full h-full rounded-3xl bg-white flex items-center justify-center relative overflow-hidden",
                            children: [
                              c.jsx(k.div, {
                                animate: { rotate: 360 },
                                transition: {
                                  duration: 20,
                                  repeat: 1 / 0,
                                  ease: "linear",
                                },
                                className:
                                  "absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10",
                              }),
                              c.jsx("div", {
                                className: "text-8xl relative z-10",
                                children: "👨‍🎓",
                              }),
                            ],
                          }),
                        }),
                      }),
                      c.jsx(k.div, {
                        animate: { y: [0, -20, 0], rotate: [0, 5, -5, 0] },
                        transition: { duration: 4, repeat: 1 / 0 },
                        className:
                          "absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow-lg flex items-center justify-center",
                        children: c.jsx("span", {
                          className: "text-2xl",
                          children: "🎯",
                        }),
                      }),
                      c.jsx(k.div, {
                        animate: { y: [0, 15, 0], x: [0, 10, 0] },
                        transition: { duration: 3, repeat: 1 / 0, delay: 1 },
                        className:
                          "absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full shadow-lg flex items-center justify-center",
                        children: c.jsx("span", {
                          className: "text-xl",
                          children: "💡",
                        }),
                      }),
                      c.jsx(k.div, {
                        animate: { scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] },
                        transition: { duration: 2, repeat: 1 / 0, delay: 0.5 },
                        className:
                          "absolute top-1/2 -left-8 w-16 h-16 bg-gradient-to-r from-pink-400 to-red-400 rounded-full shadow-lg flex items-center justify-center",
                        children: c.jsx("span", {
                          className: "text-lg",
                          children: "🚀",
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
            c.jsxs(fe, {
              delay: 0.6,
              children: [
                c.jsx("h3", {
                  className:
                    "text-3xl font-bold text-gray-900 text-center mb-12",
                  children: "Certifications & Learning",
                }),
                c.jsx("div", {
                  className: "grid md:grid-cols-3 gap-8",
                  children: t.map((r, i) =>
                    c.jsxs(
                      k.div,
                      {
                        initial: { opacity: 0, y: 30, rotateX: -15 },
                        whileInView: { opacity: 1, y: 0, rotateX: 0 },
                        transition: { duration: 0.6, delay: i * 0.1 },
                        whileHover: {
                          y: -10,
                          rotateY: 5,
                          boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
                        },
                        className:
                          "bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 text-center group",
                        children: [
                          c.jsx(k.div, {
                            whileHover: { scale: 1.1, rotate: 5 },
                            className: `inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${r.color} mb-6 shadow-lg text-white`,
                            children: c.jsx(r.icon, { size: 32 }),
                          }),
                          c.jsx("h4", {
                            className:
                              "text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300",
                            children: r.title,
                          }),
                          c.jsx("p", {
                            className: "text-blue-600 font-semibold mb-2",
                            children: r.provider,
                          }),
                          c.jsx("p", {
                            className: "text-gray-500 text-sm",
                            children: r.year,
                          }),
                        ],
                      },
                      i,
                    ),
                  ),
                }),
              ],
            }),
            c.jsx(fe, {
              delay: 0.8,
              className: "mt-20",
              children: c.jsxs(k.div, {
                whileHover: { scale: 1.02 },
                className:
                  "bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white text-center shadow-2xl",
                children: [
                  c.jsx(k.h3, {
                    className: "text-2xl font-bold mb-4",
                    initial: { opacity: 0, y: -20 },
                    whileInView: { opacity: 1, y: 0 },
                    transition: { delay: 0.2 },
                    children: "Career Objective",
                  }),
                  c.jsx(k.p, {
                    className: "text-lg leading-relaxed max-w-4xl mx-auto",
                    initial: { opacity: 0, y: 20 },
                    whileInView: { opacity: 1, y: 0 },
                    transition: { delay: 0.4 },
                    children:
                      "To leverage my strong foundation in computer science and hands-on experience in full-stack development to contribute to innovative projects while continuously learning and growing in a dynamic technology environment. I aim to build scalable solutions that solve real-world problems and make a positive impact on users' lives.",
                  }),
                ],
              }),
            }),
          ],
        }),
      ],
    });
  },
  _w = () => {
    const [e, t] = S.useState(null),
      n = [
        {
          id: 1,
          title: "Real-Time Chat Room",
          category: "Fullstack",
          description:
            "A modern web chat with private messaging, role-based nicknames and user authentication",
          image:
            "https://cdn.scopicsoftware.com/wp-content/uploads/2019/04/chat-app-1.jpg",
          technologies: [
            "HTML",
            "Node.js",
            "Socket.io",
            "Express.js",
            "CSS",
            "JavaScript",
          ],
          liveUrl: "#",
          githubUrl: "https://github.com/vikashummadi/chat_room",
          featured: !0,
          stats: { stars: 45, forks: 12, views: 890 },
          details:
            "This project is a full-stack real-time chat application built using Node.js, Express.js, and Socket.io. It enables users to join public or private chat rooms with real-time messaging features. The app supports role-based nicknames, live user tracking, and typing indicators. The frontend is fully responsive and themeable with light/dark mode support, and the backend is structured for scalability and ease of maintenance.",
          highlights: [
            "Real-time public and private messaging with Socket.io",
            "Role-based nickname assignment and validation",
            'Live user tracking and "user is typing" indicators',
            "Fully responsive UI with light/dark mode switch",
            "Authentication and join/leave notifications",
            "Clear modular separation of server and client logic",
            "Deployed on Vercel/Render for public access",
          ],
          icon: gw,
        },
        {
          id: 2,
          title: "Nestora - Vacation Rental App",
          category: "Fullstack",
          description:
            "An Airbnb-inspired vacation rental platform with advanced search, secure authentication, and cloud-based image management.",
          image:
            "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
          technologies: [
            "EJS",
            "Node.js",
            "MongoDB",
            "Cloudinary",
            "Passport.js",
            "Express.js",
          ],
          liveUrl: "#",
          githubUrl:
            "https://github.com/vikashummadi/nestora-vacational-rental-booking-platform",
          featured: !0,
          stats: { stars: 67, forks: 23, views: 1240 },
          details:
            "Nestora is a full-featured vacation rental platform that allows users to list and book properties. It includes advanced search and filtering, secure user authentication with Passport.js, image upload and management with Cloudinary, booking management, payment integration with Stripe, user reviews and ratings, and responsive design for all devices.",
          highlights: [
            "Advanced property search and filters",
            "Secure authentication with Passport.js",
            "Cloud image management with Cloudinary",
            "Integrated payment system",
            "Review and rating system",
            "Responsive mobile-first design",
          ],
          icon: hm,
        },
      ];
    return c.jsxs("section", {
      id: "projects",
      className:
        "py-20 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden",
      children: [
        c.jsxs("div", {
          className: "absolute inset-0",
          children: [
            c.jsx(k.div, {
              animate: { rotate: 360, scale: [1, 1.2, 1] },
              transition: {
                rotate: { duration: 30, repeat: 1 / 0, ease: "linear" },
                scale: { duration: 10, repeat: 1 / 0 },
              },
              className:
                "absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl",
            }),
            c.jsx(k.div, {
              animate: { rotate: -360, y: [0, -40, 0] },
              transition: {
                rotate: { duration: 25, repeat: 1 / 0, ease: "linear" },
                y: { duration: 8, repeat: 1 / 0 },
              },
              className:
                "absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-pink-500/10 to-orange-500/10 rounded-full blur-3xl",
            }),
          ],
        }),
        c.jsxs("div", {
          className: "container mx-auto px-6 relative z-10",
          children: [
            c.jsxs(fe, {
              className: "text-center mb-16",
              animation: "scaleIn",
              children: [
                c.jsxs(k.h2, {
                  className: "text-4xl md:text-6xl font-bold text-white mb-6",
                  whileHover: { scale: 1.05 },
                  children: [
                    "Featured ",
                    c.jsx("span", {
                      className:
                        "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400",
                      children: "Projects",
                    }),
                  ],
                }),
                c.jsx(k.div, {
                  initial: { width: 0 },
                  whileInView: { width: 160 },
                  transition: { duration: 1, delay: 0.5 },
                  className:
                    "h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-6",
                }),
                c.jsx("p", {
                  className:
                    "text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",
                  children:
                    "Showcasing my expertise in full-stack development through innovative projects that solve real-world problems.",
                }),
              ],
            }),
            c.jsx("div", {
              className: "grid lg:grid-cols-2 gap-8 mb-16",
              children: n.map((r, i) =>
                c.jsx(
                  fe,
                  {
                    delay: 0.2 + i * 0.1,
                    children: c.jsxs(k.div, {
                      initial: { opacity: 0, y: 30, rotateX: -10 },
                      whileInView: { opacity: 1, y: 0, rotateX: 0 },
                      transition: { duration: 0.6 },
                      whileHover: {
                        y: -10,
                        rotateY: 5,
                        boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
                      },
                      className:
                        "bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden cursor-pointer group",
                      onClick: () => t(r.id),
                      children: [
                        c.jsxs("div", {
                          className: "relative overflow-hidden",
                          children: [
                            c.jsx(k.img, {
                              src: r.image,
                              alt: r.title,
                              className:
                                "w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110",
                              whileHover: { scale: 1.1 },
                            }),
                            c.jsx("div", {
                              className:
                                "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent",
                            }),
                            c.jsx(k.div, {
                              initial: { opacity: 0, scale: 0 },
                              whileHover: { opacity: 1, scale: 1 },
                              className:
                                "absolute top-4 left-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center",
                              children: c.jsx(r.icon, {
                                size: 24,
                                className: "text-white",
                              }),
                            }),
                            c.jsxs(k.div, {
                              initial: { opacity: 0, y: 20 },
                              whileHover: { opacity: 1, y: 0 },
                              className:
                                "absolute bottom-4 left-4 flex space-x-4 text-white text-sm",
                              children: [
                                c.jsxs("div", {
                                  className:
                                    "flex items-center bg-black/30 backdrop-blur-sm px-2 py-1 rounded",
                                  children: [
                                    c.jsx(bo, { size: 14, className: "mr-1" }),
                                    r.stats.stars,
                                  ],
                                }),
                                c.jsxs("div", {
                                  className:
                                    "flex items-center bg-black/30 backdrop-blur-sm px-2 py-1 rounded",
                                  children: [
                                    c.jsx(Pd, { size: 14, className: "mr-1" }),
                                    r.stats.forks,
                                  ],
                                }),
                                c.jsxs("div", {
                                  className:
                                    "flex items-center bg-black/30 backdrop-blur-sm px-2 py-1 rounded",
                                  children: [
                                    c.jsx(Cd, { size: 14, className: "mr-1" }),
                                    r.stats.views,
                                  ],
                                }),
                              ],
                            }),
                            c.jsx(k.div, {
                              initial: { opacity: 0, scale: 0 },
                              whileHover: { opacity: 1, scale: 1 },
                              className:
                                "absolute inset-0 flex items-center justify-center",
                              children: c.jsx("div", {
                                className:
                                  "w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center",
                                children: c.jsx(Nw, {
                                  size: 24,
                                  className: "text-white ml-1",
                                }),
                              }),
                            }),
                          ],
                        }),
                        c.jsxs("div", {
                          className: "p-6",
                          children: [
                            c.jsx("h3", {
                              className:
                                "text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors",
                              children: r.title,
                            }),
                            c.jsx("p", {
                              className: "text-gray-300 mb-4 leading-relaxed",
                              children: r.description,
                            }),
                            c.jsxs("div", {
                              className: "flex flex-wrap gap-2 mb-4",
                              children: [
                                r.technologies
                                  .slice(0, 4)
                                  .map((o, s) =>
                                    c.jsx(
                                      k.span,
                                      {
                                        initial: { opacity: 0, scale: 0 },
                                        whileInView: { opacity: 1, scale: 1 },
                                        transition: { delay: 0.1 * s },
                                        whileHover: { scale: 1.1, y: -2 },
                                        className:
                                          "px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 border border-blue-500/30",
                                        children: o,
                                      },
                                      s,
                                    ),
                                  ),
                                r.technologies.length > 4 &&
                                  c.jsxs("span", {
                                    className: "text-gray-400 text-sm",
                                    children: [
                                      "+",
                                      r.technologies.length - 4,
                                      " more",
                                    ],
                                  }),
                              ],
                            }),
                            c.jsx("div", {
                              className: "flex space-x-4",
                              children: c.jsxs(k.a, {
                                href: r.githubUrl,
                                whileHover: { scale: 1.05 },
                                whileTap: { scale: 0.95 },
                                className:
                                  "flex items-center text-gray-300 hover:text-white transition-colors",
                                onClick: (o) => o.stopPropagation(),
                                children: [
                                  c.jsx(ei, { size: 16, className: "mr-1" }),
                                  "Code",
                                ],
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  },
                  r.id,
                ),
              ),
            }),
            c.jsx(Jr, {
              children:
                e &&
                c.jsx(k.div, {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  exit: { opacity: 0 },
                  className:
                    "fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4",
                  onClick: () => t(null),
                  children: c.jsx(k.div, {
                    initial: { scale: 0.8, opacity: 0, rotateY: -15 },
                    animate: { scale: 1, opacity: 1, rotateY: 0 },
                    exit: { scale: 0.8, opacity: 0, rotateY: 15 },
                    transition: { type: "spring", stiffness: 100 },
                    className:
                      "bg-white/10 backdrop-blur-xl rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/20",
                    onClick: (r) => r.stopPropagation(),
                    children: (() => {
                      const r = n.find((i) => i.id === e);
                      return r
                        ? c.jsxs(c.Fragment, {
                            children: [
                              c.jsxs("div", {
                                className: "relative",
                                children: [
                                  c.jsx(k.img, {
                                    src: r.image,
                                    alt: r.title,
                                    className:
                                      "w-full h-80 object-cover rounded-t-3xl",
                                    layoutId: `project-image-${r.id}`,
                                  }),
                                  c.jsx("div", {
                                    className:
                                      "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-t-3xl",
                                  }),
                                  c.jsx(k.button, {
                                    onClick: () => t(null),
                                    whileHover: { scale: 1.1, rotate: 90 },
                                    whileTap: { scale: 0.9 },
                                    className:
                                      "absolute top-6 right-6 bg-white/20 backdrop-blur-sm rounded-full p-3 hover:bg-white/30 transition-colors",
                                    children: c.jsx(Wa, {
                                      size: 24,
                                      className: "text-white",
                                    }),
                                  }),
                                  c.jsx("div", {
                                    className:
                                      "absolute bottom-6 left-6 flex space-x-4",
                                    children: [
                                      {
                                        icon: bo,
                                        value: r.stats.stars,
                                        label: "Stars",
                                      },
                                      {
                                        icon: Pd,
                                        value: r.stats.forks,
                                        label: "Forks",
                                      },
                                      {
                                        icon: Cd,
                                        value: r.stats.views,
                                        label: "Views",
                                      },
                                    ].map(({ icon: i, value: o, label: s }) =>
                                      c.jsxs(
                                        k.div,
                                        {
                                          initial: { opacity: 0, y: 20 },
                                          animate: { opacity: 1, y: 0 },
                                          transition: { delay: 0.2 },
                                          className:
                                            "flex items-center bg-black/40 backdrop-blur-sm px-3 py-2 rounded-full text-white",
                                          children: [
                                            c.jsx(i, {
                                              size: 16,
                                              className: "mr-2",
                                            }),
                                            c.jsx("span", {
                                              className: "font-semibold",
                                              children: o,
                                            }),
                                            c.jsx("span", {
                                              className:
                                                "text-xs ml-1 opacity-75",
                                              children: s,
                                            }),
                                          ],
                                        },
                                        s,
                                      ),
                                    ),
                                  }),
                                ],
                              }),
                              c.jsxs("div", {
                                className: "p-8",
                                children: [
                                  c.jsx(k.h3, {
                                    className:
                                      "text-3xl font-bold text-white mb-4",
                                    initial: { opacity: 0, y: -20 },
                                    animate: { opacity: 1, y: 0 },
                                    transition: { delay: 0.1 },
                                    children: r.title,
                                  }),
                                  c.jsx(k.p, {
                                    className:
                                      "text-gray-300 mb-6 leading-relaxed text-lg",
                                    initial: { opacity: 0, y: -20 },
                                    animate: { opacity: 1, y: 0 },
                                    transition: { delay: 0.2 },
                                    children: r.details,
                                  }),
                                  c.jsxs(k.div, {
                                    initial: { opacity: 0, y: 20 },
                                    animate: { opacity: 1, y: 0 },
                                    transition: { delay: 0.3 },
                                    className: "mb-6",
                                    children: [
                                      c.jsx("h4", {
                                        className:
                                          "text-xl font-semibold text-white mb-3",
                                        children: "Key Features",
                                      }),
                                      c.jsx("ul", {
                                        className: "grid md:grid-cols-2 gap-2",
                                        children: r.highlights.map((i, o) =>
                                          c.jsxs(
                                            k.li,
                                            {
                                              initial: { opacity: 0, x: -20 },
                                              animate: { opacity: 1, x: 0 },
                                              transition: {
                                                delay: 0.4 + o * 0.1,
                                              },
                                              className:
                                                "flex items-center text-gray-300",
                                              children: [
                                                c.jsx(k.span, {
                                                  className:
                                                    "text-green-400 mr-3",
                                                  animate: {
                                                    scale: [1, 1.2, 1],
                                                  },
                                                  transition: {
                                                    duration: 2,
                                                    repeat: 1 / 0,
                                                    delay: o * 0.3,
                                                  },
                                                  children: "✓",
                                                }),
                                                i,
                                              ],
                                            },
                                            o,
                                          ),
                                        ),
                                      }),
                                    ],
                                  }),
                                  c.jsxs(k.div, {
                                    initial: { opacity: 0, y: 20 },
                                    animate: { opacity: 1, y: 0 },
                                    transition: { delay: 0.5 },
                                    className: "mb-8",
                                    children: [
                                      c.jsx("h4", {
                                        className:
                                          "text-xl font-semibold text-white mb-3",
                                        children: "Technologies Used",
                                      }),
                                      c.jsx("div", {
                                        className: "flex flex-wrap gap-3",
                                        children: r.technologies.map((i, o) =>
                                          c.jsx(
                                            k.span,
                                            {
                                              initial: { opacity: 0, scale: 0 },
                                              animate: { opacity: 1, scale: 1 },
                                              transition: {
                                                delay: 0.6 + o * 0.05,
                                              },
                                              whileHover: { scale: 1.1, y: -2 },
                                              className:
                                                "px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300",
                                              children: i,
                                            },
                                            i,
                                          ),
                                        ),
                                      }),
                                    ],
                                  }),
                                  c.jsxs(k.div, {
                                    initial: { opacity: 0, y: 20 },
                                    animate: { opacity: 1, y: 0 },
                                    transition: { delay: 0.7 },
                                    className: "flex space-x-4",
                                    children: [
                                      c.jsxs(k.a, {
                                        href: r.liveUrl,
                                        whileHover: {
                                          scale: 1.05,
                                          boxShadow:
                                            "0 10px 30px rgba(59, 130, 246, 0.3)",
                                        },
                                        whileTap: { scale: 0.95 },
                                        className:
                                          "px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold rounded-full transition-all duration-300 flex items-center",
                                        children: [
                                          c.jsx(lu, {
                                            size: 20,
                                            className: "mr-2",
                                          }),
                                          "Live Demo",
                                        ],
                                      }),
                                      c.jsxs(k.a, {
                                        href: r.githubUrl,
                                        whileHover: { scale: 1.05 },
                                        whileTap: { scale: 0.95 },
                                        className:
                                          "px-6 py-3 border-2 border-white/30 text-white hover:bg-white/10 font-semibold rounded-full transition-all duration-300 flex items-center",
                                        children: [
                                          c.jsx(ei, {
                                            size: 20,
                                            className: "mr-2",
                                          }),
                                          "View Code",
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          })
                        : null;
                    })(),
                  }),
                }),
            }),
          ],
        }),
      ],
    });
  },
  zw = () => {
    const [e, t] = S.useState(0),
      n = [
        {
          title: "Frontend",
          icon: St,
          color: "from-blue-500 to-cyan-500",
          skills: [
            {
              name: "React.js",
              level: 90,
              description: "Building modern, interactive user interfaces",
            },
            {
              name: "JavaScript (ES6+)",
              level: 88,
              description: "Modern JavaScript development",
            },
            {
              name: "HTML5 & CSS3",
              level: 92,
              description: "Semantic markup and responsive styling",
            },
            {
              name: "Tailwind CSS",
              level: 85,
              description: "Utility-first CSS framework",
            },
          ],
        },
        {
          title: "Backend",
          icon: dm,
          color: "from-green-500 to-emerald-500",
          skills: [
            {
              name: "Node.js",
              level: 85,
              description: "Server-side JavaScript runtime",
            },
            {
              name: "Express.js",
              level: 88,
              description: "Fast, minimalist web framework",
            },
            {
              name: "MongoDB",
              level: 82,
              description: "NoSQL database management",
            },
            {
              name: "Java Script",
              level: 80,
              description: "Server-side language",
            },
          ],
        },
        {
          title: "Tools & Others",
          icon: kw,
          color: "from-purple-500 to-pink-500",
          skills: [
            {
              name: "Git & GitHub",
              level: 90,
              description: "Version control and collaboration",
            },
            {
              name: "Cloudinary",
              level: 75,
              description: "Cloud-based image management",
            },
            {
              name: "Socket.io",
              level: 78,
              description: "Real-time communication",
            },
            {
              name: "Passport.js",
              level: 80,
              description: "Authentication middleware",
            },
          ],
        },
        {
          title: "Languages",
          icon: fm,
          color: "from-orange-500 to-red-500",
          skills: [
            {
              name: "JavaScript",
              level: 88,
              description: "Primary programming language",
            },
            {
              name: "Java",
              level: 80,
              description: "Object-oriented programming",
            },
          ],
        },
      ],
      r = [
        { name: "VS Code", icon: "💻", color: "bg-blue-500" },
        { name: "Git", icon: "🔧", color: "bg-orange-500" },
        { name: "MongoDB", icon: "🍃", color: "bg-green-500" },
        { name: "Postman", icon: "📡", color: "bg-orange-600" },
        { name: "Netlify", icon: "🚀", color: "bg-teal-500" },
      ];
    return c.jsxs("section", {
      id: "skills",
      className:
        "py-20 bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden",
      children: [
        c.jsxs("div", {
          className: "absolute inset-0",
          children: [
            c.jsx(k.div, {
              animate: { rotate: 360, scale: [1, 1.1, 1] },
              transition: {
                rotate: { duration: 30, repeat: 1 / 0, ease: "linear" },
                scale: { duration: 8, repeat: 1 / 0 },
              },
              className:
                "absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-blue-200/30 to-purple-200/30 rounded-full blur-3xl",
            }),
            c.jsx(k.div, {
              animate: { rotate: -360, y: [0, -30, 0] },
              transition: {
                rotate: { duration: 25, repeat: 1 / 0, ease: "linear" },
                y: { duration: 6, repeat: 1 / 0 },
              },
              className:
                "absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-r from-pink-200/30 to-orange-200/30 rounded-full blur-2xl",
            }),
          ],
        }),
        c.jsxs("div", {
          className: "container mx-auto px-6 relative z-10",
          children: [
            c.jsxs(fe, {
              className: "text-center mb-16",
              animation: "scaleIn",
              children: [
                c.jsxs(k.h2, {
                  className:
                    "text-4xl md:text-6xl font-bold text-gray-900 mb-6",
                  whileHover: { scale: 1.05 },
                  children: [
                    "Technical ",
                    c.jsx("span", {
                      className:
                        "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600",
                      children: "Skills",
                    }),
                  ],
                }),
                c.jsx(k.div, {
                  initial: { width: 0 },
                  whileInView: { width: 150 },
                  transition: { duration: 1, delay: 0.5 },
                  className:
                    "h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6",
                }),
                c.jsx("p", {
                  className:
                    "text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed",
                  children:
                    "A comprehensive overview of my technical expertise and proficiency levels across various technologies and programming languages.",
                }),
              ],
            }),
            c.jsx(fe, {
              delay: 0.2,
              className: "mb-12",
              children: c.jsx("div", {
                className: "flex flex-wrap justify-center gap-4 mb-8",
                children: n.map((i, o) =>
                  c.jsxs(
                    k.button,
                    {
                      onClick: () => t(o),
                      whileHover: { scale: 1.05, y: -2 },
                      whileTap: { scale: 0.95 },
                      className: `flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${e === o ? `bg-gradient-to-r ${i.color} text-white shadow-lg` : "bg-white/80 text-gray-700 hover:bg-white hover:shadow-md"}`,
                      children: [
                        c.jsx(i.icon, { size: 20, className: "mr-2" }),
                        i.title,
                      ],
                    },
                    i.title,
                  ),
                ),
              }),
            }),
            c.jsx(Jr, {
              mode: "wait",
              children: c.jsx(
                k.div,
                {
                  initial: { opacity: 0, y: 20, rotateX: -15 },
                  animate: { opacity: 1, y: 0, rotateX: 0 },
                  exit: { opacity: 0, y: -20, rotateX: 15 },
                  transition: { duration: 0.5 },
                  className: "max-w-4xl mx-auto mb-16",
                  children: c.jsx("div", {
                    className: "grid md:grid-cols-2 gap-8",
                    children: n[e].skills.map((i, o) =>
                      c.jsxs(
                        k.div,
                        {
                          initial: { opacity: 0, x: o % 2 === 0 ? -30 : 30 },
                          animate: { opacity: 1, x: 0 },
                          transition: { duration: 0.6, delay: o * 0.1 },
                          whileHover: {
                            scale: 1.02,
                            boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                          },
                          className:
                            "bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300",
                          children: [
                            c.jsxs("div", {
                              className:
                                "flex justify-between items-center mb-3",
                              children: [
                                c.jsx("h4", {
                                  className: "text-lg font-bold text-gray-900",
                                  children: i.name,
                                }),
                                c.jsxs(k.span, {
                                  className: `text-sm font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${n[e].color} text-white`,
                                  initial: { scale: 0 },
                                  animate: { scale: 1 },
                                  transition: {
                                    delay: 0.3 + o * 0.1,
                                    type: "spring",
                                  },
                                  children: [i.level, "%"],
                                }),
                              ],
                            }),
                            c.jsx("p", {
                              className: "text-gray-600 text-sm mb-4",
                              children: i.description,
                            }),
                            c.jsx("div", {
                              className: "relative",
                              children: c.jsx("div", {
                                className:
                                  "w-full bg-gray-200 rounded-full h-3 overflow-hidden",
                                children: c.jsx(k.div, {
                                  initial: { width: 0 },
                                  animate: { width: `${i.level}%` },
                                  transition: {
                                    duration: 1.5,
                                    delay: 0.5 + o * 0.1,
                                    ease: "easeOut",
                                  },
                                  className: `h-full bg-gradient-to-r ${n[e].color} rounded-full relative`,
                                  children: c.jsx(k.div, {
                                    animate: { x: [0, 10, 0] },
                                    transition: { duration: 2, repeat: 1 / 0 },
                                    className:
                                      "absolute right-0 top-0 h-full w-2 bg-white/30 rounded-full",
                                  }),
                                }),
                              }),
                            }),
                          ],
                        },
                        i.name,
                      ),
                    ),
                  }),
                },
                e,
              ),
            }),
            c.jsxs(fe, {
              delay: 0.4,
              children: [
                c.jsx("h3", {
                  className:
                    "text-3xl font-bold text-gray-900 text-center mb-8",
                  children: "Tools & Technologies",
                }),
                c.jsx("div", {
                  className: "flex flex-wrap justify-center gap-4",
                  children: r.map((i, o) =>
                    c.jsxs(
                      k.div,
                      {
                        initial: { opacity: 0, scale: 0, rotate: -180 },
                        whileInView: { opacity: 1, scale: 1, rotate: 0 },
                        transition: {
                          duration: 0.6,
                          delay: o * 0.1,
                          type: "spring",
                          stiffness: 100,
                        },
                        whileHover: { scale: 1.1, rotate: 5, y: -5 },
                        className: `${i.color} text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer`,
                        children: [
                          c.jsx("span", {
                            className: "mr-2",
                            children: i.icon,
                          }),
                          i.name,
                        ],
                      },
                      i.name,
                    ),
                  ),
                }),
              ],
            }),
            c.jsx(fe, {
              delay: 0.6,
              className: "mt-16",
              children: c.jsxs("div", {
                className:
                  "bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-white/50 shadow-2xl",
                children: [
                  c.jsx("h3", {
                    className:
                      "text-2xl font-bold text-gray-900 text-center mb-8",
                    children: "Skill Summary",
                  }),
                  c.jsx("div", {
                    className: "grid grid-cols-2 md:grid-cols-4 gap-6",
                    children: n.map((i, o) =>
                      c.jsxs(
                        k.div,
                        {
                          initial: { opacity: 0, y: 30 },
                          whileInView: { opacity: 1, y: 0 },
                          transition: { duration: 0.6, delay: o * 0.1 },
                          whileHover: { scale: 1.05, rotateY: 5 },
                          className: "text-center",
                          children: [
                            c.jsx(k.div, {
                              className: `w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r ${i.color} flex items-center justify-center shadow-lg`,
                              animate: { rotate: [0, 5, -5, 0] },
                              transition: {
                                duration: 4,
                                repeat: 1 / 0,
                                delay: o * 0.5,
                              },
                              children: c.jsx(i.icon, {
                                size: 28,
                                className: "text-white",
                              }),
                            }),
                            c.jsx("h4", {
                              className: "font-semibold text-gray-900",
                              children: i.title,
                            }),
                            c.jsxs(k.div, {
                              initial: { scale: 0 },
                              whileInView: { scale: 1 },
                              transition: {
                                delay: 0.5 + o * 0.1,
                                type: "spring",
                              },
                              className:
                                "text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600",
                              children: [
                                Math.round(
                                  i.skills.reduce((s, a) => s + a.level, 0) /
                                    i.skills.length,
                                ),
                                "%",
                              ],
                            }),
                          ],
                        },
                        i.title,
                      ),
                    ),
                  }),
                ],
              }),
            }),
          ],
        }),
      ],
    });
  },
  Fw = () => {
    const e = [
      {
        title: "LeetCode Problem Solver",
        description: "50+ problems solved across various difficulty levels",
        icon: St,
        color: "from-yellow-500 to-orange-500",
        stats: "50+",
        category: "Coding",
        link: "https://leetcode.com/u/Vikashummadi/",
      },
      {
        title: "GeeksforGeeks Contributor",
        description: "190+ problems solved with consistent practice",
        icon: Ew,
        color: "from-green-500 to-emerald-500",
        stats: "190+",
        category: "Problem Solving",
        link: "https://www.geeksforgeeks.org/user/vikashu01j7/",
      },
      {
        title: "AINCAT Rank Achievement",
        description:
          "Secured 26,000 rank in All India National Coding Assessment Test",
        icon: Vw,
        color: "from-blue-500 to-purple-500",
        stats: "26K",
        category: "Competition",
        link: "#",
      },
      {
        title: "Codequezt Top Performer",
        description:
          "Achieved top 1.2K rank in competitive programming contest",
        icon: au,
        color: "from-purple-500 to-pink-500",
        stats: "1.2K",
        category: "Contest",
        link: "#",
      },
    ];
    return c.jsxs("section", {
      id: "achievements",
      className:
        "py-20 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden",
      children: [
        c.jsxs("div", {
          className: "absolute inset-0",
          children: [
            c.jsx(k.div, {
              animate: { rotate: 360, scale: [1, 1.2, 1] },
              transition: {
                rotate: { duration: 30, repeat: 1 / 0, ease: "linear" },
                scale: { duration: 8, repeat: 1 / 0 },
              },
              className:
                "absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-full blur-3xl",
            }),
            c.jsx(k.div, {
              animate: { rotate: -360, y: [0, -30, 0] },
              transition: {
                rotate: { duration: 25, repeat: 1 / 0, ease: "linear" },
                y: { duration: 6, repeat: 1 / 0 },
              },
              className:
                "absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl",
            }),
          ],
        }),
        c.jsxs("div", {
          className: "container mx-auto px-6 relative z-10",
          children: [
            c.jsxs(fe, {
              className: "text-center mb-16",
              animation: "scaleIn",
              children: [
                c.jsxs(k.h2, {
                  className: "text-4xl md:text-6xl font-bold text-white mb-6",
                  whileHover: { scale: 1.05 },
                  children: [
                    "Achievements & ",
                    c.jsx("span", {
                      className:
                        "text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400",
                      children: "Recognition",
                    }),
                  ],
                }),
                c.jsx(k.div, {
                  initial: { width: 0 },
                  whileInView: { width: 180 },
                  transition: { duration: 1, delay: 0.5 },
                  className:
                    "h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto mb-6",
                }),
                c.jsx("p", {
                  className:
                    "text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",
                  children:
                    "Showcasing my competitive programming journey and problem-solving achievements across various platforms.",
                }),
              ],
            }),
            c.jsx(fe, {
              delay: 0.4,
              children: c.jsx("div", {
                className: "grid md:grid-cols-2 gap-8",
                children: e.map((t, n) =>
                  c.jsxs(
                    k.div,
                    {
                      initial: { opacity: 0, y: 30, rotateX: -15 },
                      whileInView: { opacity: 1, y: 0, rotateX: 0 },
                      transition: { duration: 0.6, delay: n * 0.1 },
                      whileHover: {
                        y: -10,
                        rotateY: 5,
                        boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
                      },
                      className:
                        "bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer",
                      onClick: () => {
                        t.link &&
                          t.link !== "#" &&
                          window.open(t.link, "_blank");
                      },
                      children: [
                        c.jsxs("div", {
                          className: "flex items-start space-x-6",
                          children: [
                            c.jsx(k.div, {
                              whileHover: { scale: 1.1, rotate: 5 },
                              className: `w-20 h-20 bg-gradient-to-r ${t.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300`,
                              children: c.jsx(t.icon, {
                                size: 32,
                                className: "text-white",
                              }),
                            }),
                            c.jsxs("div", {
                              className: "flex-1",
                              children: [
                                c.jsxs("div", {
                                  className:
                                    "flex items-center justify-between mb-3",
                                  children: [
                                    c.jsx("h3", {
                                      className:
                                        "text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:to-orange-400 transition-all duration-300",
                                      children: t.title,
                                    }),
                                    c.jsx(k.span, {
                                      initial: { scale: 0 },
                                      whileInView: { scale: 1 },
                                      transition: {
                                        delay: 0.3 + n * 0.1,
                                        type: "spring",
                                      },
                                      className: `text-2xl font-bold bg-gradient-to-r ${t.color} bg-clip-text text-transparent`,
                                      children: t.stats,
                                    }),
                                  ],
                                }),
                                c.jsx("p", {
                                  className:
                                    "text-gray-300 mb-4 leading-relaxed",
                                  children: t.description,
                                }),
                                c.jsxs(k.div, {
                                  initial: { opacity: 0, x: -20 },
                                  whileInView: { opacity: 1, x: 0 },
                                  transition: { delay: 0.5 + n * 0.1 },
                                  className: `inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${t.color} text-white shadow-lg`,
                                  children: [
                                    c.jsx(Mw, { size: 16, className: "mr-2" }),
                                    t.category,
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        c.jsx(k.div, {
                          initial: { scale: 0, opacity: 0 },
                          whileHover: { scale: 1, opacity: 1 },
                          className:
                            "absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center",
                          children: c.jsx("span", {
                            className: "text-white text-sm",
                            children: "🔗",
                          }),
                        }),
                      ],
                    },
                    n,
                  ),
                ),
              }),
            }),
            c.jsxs(fe, {
              delay: 0.6,
              className: "mt-20",
              children: [
                c.jsx("h3", {
                  className: "text-3xl font-bold text-white text-center mb-12",
                  children: "Coding Journey",
                }),
                c.jsx("div", {
                  className: "max-w-4xl mx-auto",
                  children: c.jsxs("div", {
                    className: "relative",
                    children: [
                      c.jsx("div", {
                        className:
                          "absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-yellow-400 to-orange-400 rounded-full",
                      }),
                      [
                        {
                          year: "2022",
                          event: "Started B.Tech CSE",
                          description: "Began my journey in Computer Science",
                        },
                        {
                          year: "2023",
                          event: "First Programming Contest",
                          description:
                            "Participated in college coding competition",
                        },
                        {
                          year: "2023-24",
                          event: "MERN Stack Learning",
                          description: "Mastered full-stack web development",
                        },
                        {
                          year: "2024-25",
                          event: "Major Projects",
                          description:
                            "Built Nestora applications and Chat Room",
                        },
                      ].map((t, n) =>
                        c.jsxs(
                          k.div,
                          {
                            initial: { opacity: 0, x: n % 2 === 0 ? -50 : 50 },
                            whileInView: { opacity: 1, x: 0 },
                            transition: { duration: 0.6, delay: n * 0.2 },
                            className: `relative flex items-center mb-12 ${n % 2 === 0 ? "justify-start" : "justify-end"}`,
                            children: [
                              c.jsx("div", {
                                className: `w-5/12 ${n % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`,
                                children: c.jsxs(k.div, {
                                  whileHover: { scale: 1.05 },
                                  className:
                                    "bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg",
                                  children: [
                                    c.jsx("h4", {
                                      className:
                                        "text-lg font-bold text-white mb-2",
                                      children: t.event,
                                    }),
                                    c.jsx("p", {
                                      className: "text-gray-300 mb-3",
                                      children: t.description,
                                    }),
                                    c.jsx("span", {
                                      className:
                                        "text-yellow-400 font-semibold",
                                      children: t.year,
                                    }),
                                  ],
                                }),
                              }),
                              c.jsx(k.div, {
                                whileHover: { scale: 1.2 },
                                className:
                                  "absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full border-4 border-slate-800 shadow-lg",
                              }),
                            ],
                          },
                          n,
                        ),
                      ),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  };
class di {
  constructor(t = 0, n = "Network Error") {
    ((this.status = t), (this.text = n));
  }
}
const Ow = () => {
    if (!(typeof localStorage > "u"))
      return {
        get: (e) => Promise.resolve(localStorage.getItem(e)),
        set: (e, t) => Promise.resolve(localStorage.setItem(e, t)),
        remove: (e) => Promise.resolve(localStorage.removeItem(e)),
      };
  },
  de = {
    origin: "https://api.emailjs.com",
    blockHeadless: !1,
    storageProvider: Ow(),
  },
  cu = (e) =>
    e
      ? typeof e == "string"
        ? { publicKey: e }
        : e.toString() === "[object Object]"
          ? e
          : {}
      : {},
  Bw = (e, t = "https://api.emailjs.com") => {
    if (!e) return;
    const n = cu(e);
    ((de.publicKey = n.publicKey),
      (de.blockHeadless = n.blockHeadless),
      (de.storageProvider = n.storageProvider),
      (de.blockList = n.blockList),
      (de.limitRate = n.limitRate),
      (de.origin = n.origin || t));
  },
  mm = async (e, t, n = {}) => {
    const r = await fetch(de.origin + e, {
        method: "POST",
        headers: n,
        body: t,
      }),
      i = await r.text(),
      o = new di(r.status, i);
    if (r.ok) return o;
    throw o;
  },
  ym = (e, t, n) => {
    if (!e || typeof e != "string")
      throw "The public key is required. Visit https://dashboard.emailjs.com/admin/account";
    if (!t || typeof t != "string")
      throw "The service ID is required. Visit https://dashboard.emailjs.com/admin";
    if (!n || typeof n != "string")
      throw "The template ID is required. Visit https://dashboard.emailjs.com/admin/templates";
  },
  Hw = (e) => {
    if (e && e.toString() !== "[object Object]")
      throw "The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/";
  },
  gm = (e) => e.webdriver || !e.languages || e.languages.length === 0,
  vm = () => new di(451, "Unavailable For Headless Browser"),
  Uw = (e, t) => {
    if (!Array.isArray(e)) throw "The BlockList list has to be an array";
    if (typeof t != "string")
      throw "The BlockList watchVariable has to be a string";
  },
  $w = (e) => {
    var t;
    return !((t = e.list) != null && t.length) || !e.watchVariable;
  },
  Ww = (e, t) => (e instanceof FormData ? e.get(t) : e[t]),
  xm = (e, t) => {
    if ($w(e)) return !1;
    Uw(e.list, e.watchVariable);
    const n = Ww(t, e.watchVariable);
    return typeof n != "string" ? !1 : e.list.includes(n);
  },
  wm = () => new di(403, "Forbidden"),
  Kw = (e, t) => {
    if (typeof e != "number" || e < 0)
      throw "The LimitRate throttle has to be a positive number";
    if (t && typeof t != "string")
      throw "The LimitRate ID has to be a non-empty string";
  },
  Gw = async (e, t, n) => {
    const r = Number((await n.get(e)) || 0);
    return t - Date.now() + r;
  },
  km = async (e, t, n) => {
    if (!t.throttle || !n) return !1;
    Kw(t.throttle, t.id);
    const r = t.id || e;
    return (await Gw(r, t.throttle, n)) > 0
      ? !0
      : (await n.set(r, Date.now().toString()), !1);
  },
  Sm = () => new di(429, "Too Many Requests"),
  Qw = async (e, t, n, r) => {
    const i = cu(r),
      o = i.publicKey || de.publicKey,
      s = i.blockHeadless || de.blockHeadless,
      a = i.storageProvider || de.storageProvider,
      l = { ...de.blockList, ...i.blockList },
      u = { ...de.limitRate, ...i.limitRate };
    return s && gm(navigator)
      ? Promise.reject(vm())
      : (ym(o, e, t),
        Hw(n),
        n && xm(l, n)
          ? Promise.reject(wm())
          : (await km(location.pathname, u, a))
            ? Promise.reject(Sm())
            : mm(
                "/api/v1.0/email/send",
                JSON.stringify({
                  lib_version: "4.4.1",
                  user_id: o,
                  service_id: e,
                  template_id: t,
                  template_params: n,
                }),
                { "Content-type": "application/json" },
              ));
  },
  Xw = (e) => {
    if (!e || e.nodeName !== "FORM")
      throw "The 3rd parameter is expected to be the HTML form element or the style selector of the form";
  },
  Yw = (e) => (typeof e == "string" ? document.querySelector(e) : e),
  Zw = async (e, t, n, r) => {
    const i = cu(r),
      o = i.publicKey || de.publicKey,
      s = i.blockHeadless || de.blockHeadless,
      a = de.storageProvider || i.storageProvider,
      l = { ...de.blockList, ...i.blockList },
      u = { ...de.limitRate, ...i.limitRate };
    if (s && gm(navigator)) return Promise.reject(vm());
    const d = Yw(n);
    (ym(o, e, t), Xw(d));
    const f = new FormData(d);
    return xm(l, f)
      ? Promise.reject(wm())
      : (await km(location.pathname, u, a))
        ? Promise.reject(Sm())
        : (f.append("lib_version", "4.4.1"),
          f.append("service_id", e),
          f.append("template_id", t),
          f.append("user_id", o),
          mm("/api/v1.0/email/send-form", f));
  },
  qw = { init: Bw, send: Qw, sendForm: Zw, EmailJSResponseStatus: di },
  Jw = () => {
    const e = S.useRef(),
      [t, n] = S.useState({ name: "", email: "", subject: "", message: "" }),
      [r, i] = S.useState(!1),
      [o, s] = S.useState(!1),
      [a, l] = S.useState(""),
      [u, d] = S.useState(null),
      f = async (v) => {
        (v.preventDefault(), s(!0), l(""));
        try {
          const C = await qw.sendForm(
            "service_0jjpnyw",
            "template_vfqmlsr",
            e.current,
            "pV3z33OV8WEqPwZb3",
          );
          (console.log("Email sent successfully:", C.text),
            i(!0),
            n({ name: "", email: "", subject: "", message: "" }),
            setTimeout(() => i(!1), 4e3));
        } catch (C) {
          (console.error("Email sending failed:", C),
            l(
              "Failed to send message. Please try again or contact me directly at vikashummadi@gmail.com",
            ));
        } finally {
          s(!1);
        }
      },
      h = (v) => {
        n((C) => ({ ...C, [v.target.name]: v.target.value }));
      },
      y = [
        {
          icon: ti,
          title: "Email",
          value: "vikashummadi@gmail.com",
          description: "Send me an email anytime!",
          color: "from-blue-500 to-cyan-500",
          link: "mailto:vikashummadi@gmail.com",
        },
        {
          icon: Pw,
          title: "Phone",
          value: "+91 8522026947",
          description: "Available for calls",
          color: "from-green-500 to-emerald-500",
          link: "tel:+91 8522026947",
        },
        {
          icon: pm,
          title: "Location",
          value: "Tirupati, Andhra Pradesh",
          description: "Open to remote opportunities",
          color: "from-purple-500 to-pink-500",
          link: "#",
        },
      ],
      x = [
        {
          icon: ei,
          name: "GitHub",
          url: "https://github.com/vikashummadi/",
          color: "hover:text-gray-300",
          description: "Check out my code",
        },
        {
          icon: uu,
          name: "LinkedIn",
          url: "https://www.linkedin.com/in/vikash-4946752a5/",
          color: "hover:text-blue-400",
          description: "Professional network",
        },
        {
          icon: St,
          name: "LeetCode",
          url: "https://leetcode.com/u/Vikashummadi/",
          color: "hover:text-yellow-400",
          description: "Coding practice",
        },
        {
          icon: lu,
          name: "GeeksforGeeks",
          url: "https://www.geeksforgeeks.org/user/vikashu01j7/",
          color: "hover:text-green-400",
          description: "Problem solving",
        },
      ];
    return c.jsxs("section", {
      id: "contact",
      className:
        "py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 relative overflow-hidden",
      children: [
        c.jsxs("div", {
          className: "absolute inset-0",
          children: [
            c.jsx(k.div, {
              animate: {
                rotate: 360,
                scale: [1, 1.3, 1],
                opacity: [0.1, 0.2, 0.1],
              },
              transition: {
                rotate: { duration: 30, repeat: 1 / 0, ease: "linear" },
                scale: { duration: 8, repeat: 1 / 0 },
                opacity: { duration: 6, repeat: 1 / 0 },
              },
              className:
                "absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl",
            }),
            c.jsx(k.div, {
              animate: {
                rotate: -360,
                scale: [1.2, 1, 1.2],
                x: [0, 50, 0],
                y: [0, -30, 0],
              },
              transition: {
                rotate: { duration: 25, repeat: 1 / 0, ease: "linear" },
                scale: { duration: 10, repeat: 1 / 0 },
                x: { duration: 8, repeat: 1 / 0 },
                y: { duration: 6, repeat: 1 / 0 },
              },
              className:
                "absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full blur-3xl",
            }),
          ],
        }),
        c.jsxs("div", {
          className: "container mx-auto px-6 relative z-10",
          children: [
            c.jsxs(fe, {
              className: "text-center mb-16",
              animation: "scaleIn",
              children: [
                c.jsxs(k.h2, {
                  className: "text-4xl md:text-6xl font-bold text-white mb-6",
                  whileHover: { scale: 1.05 },
                  children: [
                    "Get In ",
                    c.jsx("span", {
                      className:
                        "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400",
                      children: "Touch",
                    }),
                  ],
                }),
                c.jsx(k.div, {
                  initial: { width: 0 },
                  whileInView: { width: 140 },
                  transition: { duration: 1, delay: 0.5 },
                  className:
                    "h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-6",
                }),
                c.jsx("p", {
                  className:
                    "text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",
                  children:
                    "Ready to collaborate on exciting projects? Let's connect and discuss how we can work together to build something amazing.",
                }),
              ],
            }),
            c.jsxs("div", {
              className: "grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto",
              children: [
                c.jsx(fe, {
                  delay: 0.2,
                  animation: "fadeInLeft",
                  children: c.jsxs("div", {
                    className: "space-y-8",
                    children: [
                      c.jsx(k.h3, {
                        className: "text-3xl font-bold text-white mb-8",
                        initial: { opacity: 0, x: -30 },
                        whileInView: { opacity: 1, x: 0 },
                        transition: { duration: 0.6 },
                        children: "Let's Connect",
                      }),
                      c.jsx("div", {
                        className: "space-y-6",
                        children: y.map((v, C) =>
                          c.jsxs(
                            k.a,
                            {
                              href: v.link,
                              initial: { opacity: 0, x: -50 },
                              whileInView: { opacity: 1, x: 0 },
                              transition: { duration: 0.6, delay: C * 0.1 },
                              whileHover: {
                                scale: 1.02,
                                x: 10,
                                boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                              },
                              className:
                                "flex items-center space-x-6 p-6 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:border-white/30 transition-all duration-300 block",
                              children: [
                                c.jsx(k.div, {
                                  whileHover: { rotate: 360, scale: 1.1 },
                                  transition: { duration: 0.5 },
                                  className: `w-16 h-16 bg-gradient-to-r ${v.color} rounded-full flex items-center justify-center shadow-lg`,
                                  children: c.jsx(v.icon, {
                                    size: 24,
                                    className: "text-white",
                                  }),
                                }),
                                c.jsxs("div", {
                                  className: "flex-1",
                                  children: [
                                    c.jsx("h4", {
                                      className:
                                        "text-lg font-semibold text-white mb-1",
                                      children: v.title,
                                    }),
                                    c.jsx("p", {
                                      className:
                                        "text-blue-300 font-medium mb-1",
                                      children: v.value,
                                    }),
                                    c.jsx("p", {
                                      className: "text-gray-400 text-sm",
                                      children: v.description,
                                    }),
                                  ],
                                }),
                              ],
                            },
                            v.title,
                          ),
                        ),
                      }),
                      c.jsxs(k.div, {
                        initial: { opacity: 0, y: 30 },
                        whileInView: { opacity: 1, y: 0 },
                        transition: { duration: 0.6, delay: 0.4 },
                        className: "pt-8",
                        children: [
                          c.jsx("h4", {
                            className: "text-xl font-semibold text-white mb-6",
                            children: "Find Me Online",
                          }),
                          c.jsx("div", {
                            className: "grid grid-cols-2 gap-4",
                            children: x.map((v, C) =>
                              c.jsxs(
                                k.a,
                                {
                                  href: v.url,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  initial: { opacity: 0, scale: 0 },
                                  whileInView: { opacity: 1, scale: 1 },
                                  transition: {
                                    duration: 0.5,
                                    delay: 0.5 + C * 0.1,
                                  },
                                  whileHover: {
                                    scale: 1.05,
                                    y: -5,
                                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                                  },
                                  className: `flex items-center space-x-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-white/30 transition-all duration-300 text-white ${v.color}`,
                                  children: [
                                    c.jsx(v.icon, { size: 20 }),
                                    c.jsxs("div", {
                                      children: [
                                        c.jsx("p", {
                                          className: "font-medium",
                                          children: v.name,
                                        }),
                                        c.jsx("p", {
                                          className: "text-xs text-gray-400",
                                          children: v.description,
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                v.name,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                c.jsx(fe, {
                  delay: 0.4,
                  animation: "fadeInRight",
                  children: c.jsxs(k.div, {
                    initial: { opacity: 0, scale: 0.95 },
                    whileInView: { opacity: 1, scale: 1 },
                    transition: { duration: 0.6 },
                    className:
                      "bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl",
                    children: [
                      c.jsx(k.h3, {
                        className:
                          "text-2xl font-bold text-white mb-6 text-center",
                        initial: { opacity: 0, y: -20 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.2 },
                        children: "Send a Message",
                      }),
                      c.jsxs("form", {
                        ref: e,
                        onSubmit: f,
                        className: "space-y-6",
                        children: [
                          c.jsxs("div", {
                            className: "grid md:grid-cols-2 gap-6",
                            children: [
                              c.jsxs(k.div, {
                                initial: { opacity: 0, x: -20 },
                                animate: { opacity: 1, x: 0 },
                                transition: { delay: 0.3 },
                                children: [
                                  c.jsx("label", {
                                    htmlFor: "name",
                                    className:
                                      "block text-sm font-medium text-gray-300 mb-2",
                                    children: "Full Name",
                                  }),
                                  c.jsx(k.input, {
                                    type: "text",
                                    id: "name",
                                    name: "name",
                                    value: t.name,
                                    onChange: h,
                                    onFocus: () => d("name"),
                                    onBlur: () => d(null),
                                    required: !0,
                                    whileFocus: { scale: 1.02 },
                                    className: `w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 ${u === "name" ? "ring-2 ring-blue-400 border-blue-400" : ""}`,
                                    placeholder: "Your Name",
                                  }),
                                ],
                              }),
                              c.jsxs(k.div, {
                                initial: { opacity: 0, x: 20 },
                                animate: { opacity: 1, x: 0 },
                                transition: { delay: 0.4 },
                                children: [
                                  c.jsx("label", {
                                    htmlFor: "email",
                                    className:
                                      "block text-sm font-medium text-gray-300 mb-2",
                                    children: "Email Address",
                                  }),
                                  c.jsx(k.input, {
                                    type: "email",
                                    id: "email",
                                    name: "email",
                                    value: t.email,
                                    onChange: h,
                                    onFocus: () => d("email"),
                                    onBlur: () => d(null),
                                    required: !0,
                                    whileFocus: { scale: 1.02 },
                                    className: `w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 ${u === "email" ? "ring-2 ring-blue-400 border-blue-400" : ""}`,
                                    placeholder: "your@email.com",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          c.jsxs(k.div, {
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 0.5 },
                            children: [
                              c.jsx("label", {
                                htmlFor: "subject",
                                className:
                                  "block text-sm font-medium text-gray-300 mb-2",
                                children: "Subject",
                              }),
                              c.jsx(k.input, {
                                type: "text",
                                id: "subject",
                                name: "subject",
                                value: t.subject,
                                onChange: h,
                                onFocus: () => d("subject"),
                                onBlur: () => d(null),
                                required: !0,
                                whileFocus: { scale: 1.02 },
                                className: `w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 ${u === "subject" ? "ring-2 ring-blue-400 border-blue-400" : ""}`,
                                placeholder: "What's this about?",
                              }),
                            ],
                          }),
                          c.jsxs(k.div, {
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 0.6 },
                            children: [
                              c.jsx("label", {
                                htmlFor: "message",
                                className:
                                  "block text-sm font-medium text-gray-300 mb-2",
                                children: "Message",
                              }),
                              c.jsx(k.textarea, {
                                id: "message",
                                name: "message",
                                value: t.message,
                                onChange: h,
                                onFocus: () => d("message"),
                                onBlur: () => d(null),
                                required: !0,
                                rows: 5,
                                whileFocus: { scale: 1.02 },
                                className: `w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 resize-none ${u === "message" ? "ring-2 ring-blue-400 border-blue-400" : ""}`,
                                placeholder:
                                  "Tell me about your project or opportunity...",
                              }),
                            ],
                          }),
                          a &&
                            c.jsxs(k.div, {
                              initial: { opacity: 0, y: -10 },
                              animate: { opacity: 1, y: 0 },
                              className:
                                "flex items-center space-x-2 p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300",
                              children: [
                                c.jsx(pw, { size: 20 }),
                                c.jsx("span", { children: a }),
                              ],
                            }),
                          c.jsx(k.div, {
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 0.7 },
                            children: c.jsx(k.button, {
                              type: "submit",
                              disabled: o || r,
                              whileHover: {
                                scale: 1.02,
                                boxShadow:
                                  "0 20px 40px rgba(59, 130, 246, 0.3)",
                              },
                              whileTap: { scale: 0.98 },
                              className:
                                "w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-green-600 disabled:to-green-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center relative overflow-hidden",
                              children: c.jsx(Jr, {
                                mode: "wait",
                                children: r
                                  ? c.jsxs(
                                      k.div,
                                      {
                                        initial: { opacity: 0, y: 20 },
                                        animate: { opacity: 1, y: 0 },
                                        exit: { opacity: 0, y: -20 },
                                        className: "flex items-center",
                                        children: [
                                          c.jsx(k.div, {
                                            animate: { rotate: 360 },
                                            transition: { duration: 0.5 },
                                            children: c.jsx(xw, {
                                              size: 20,
                                              className: "mr-2",
                                            }),
                                          }),
                                          "Message Sent Successfully!",
                                        ],
                                      },
                                      "success",
                                    )
                                  : o
                                    ? c.jsxs(
                                        k.div,
                                        {
                                          initial: { opacity: 0, y: 20 },
                                          animate: { opacity: 1, y: 0 },
                                          exit: { opacity: 0, y: -20 },
                                          className: "flex items-center",
                                          children: [
                                            c.jsx(k.div, {
                                              animate: { rotate: 360 },
                                              transition: {
                                                duration: 1,
                                                repeat: 1 / 0,
                                                ease: "linear",
                                              },
                                              className:
                                                "w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2",
                                            }),
                                            "Sending Message...",
                                          ],
                                        },
                                        "loading",
                                      )
                                    : c.jsxs(
                                        k.div,
                                        {
                                          initial: { opacity: 0, y: 20 },
                                          animate: { opacity: 1, y: 0 },
                                          exit: { opacity: 0, y: -20 },
                                          className: "flex items-center",
                                          children: [
                                            c.jsx(Tw, {
                                              size: 20,
                                              className: "mr-2",
                                            }),
                                            "Send Message",
                                          ],
                                        },
                                        "default",
                                      ),
                              }),
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  e2 = () => {
    const e = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
      t = [
        { icon: ei, href: "https://github.com/vikashummadi/", label: "GitHub" },
        {
          icon: uu,
          href: "https://www.linkedin.com/in/vikash-4946752a5/",
          label: "LinkedIn",
        },
        { icon: ti, href: "mailto:vikashummadi@gmail.com", label: "Email" },
        {
          icon: St,
          href: "https://leetcode.com/u/Vikashummadi/",
          label: "LeetCode",
        },
        {
          icon: lu,
          href: "https://www.geeksforgeeks.org/user/vikashu01j7/",
          label: "GeeksforGeeks",
        },
      ],
      n = [
        { href: "#about", label: "About" },
        { href: "#projects", label: "Projects" },
        { href: "#skills", label: "Skills" },
        { href: "#achievements", label: "Achievements" },
        { href: "#contact", label: "Contact" },
      ];
    return c.jsxs("footer", {
      className: "bg-slate-900 text-white py-16 relative overflow-hidden",
      children: [
        c.jsx("div", {
          className: "absolute inset-0",
          children: c.jsx(k.div, {
            animate: { scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] },
            transition: { duration: 8, repeat: 1 / 0 },
            className:
              "absolute top-10 right-10 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl",
          }),
        }),
        c.jsxs("div", {
          className: "container mx-auto px-6 relative z-10",
          children: [
            c.jsxs("div", {
              className: "grid md:grid-cols-3 gap-12 mb-12",
              children: [
                c.jsxs(k.div, {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  transition: { duration: 0.6 },
                  children: [
                    c.jsx(k.h3, {
                      className: "text-3xl font-bold mb-4",
                      whileHover: { scale: 1.05 },
                      children: "Vikash Kumar Reddy",
                    }),
                    c.jsx("p", {
                      className: "text-gray-400 mb-6 leading-relaxed",
                      children:
                        "Aspiring Full-Stack Developer passionate about creating innovative solutions and solving complex problems through code.",
                    }),
                    c.jsx("div", {
                      className: "flex space-x-4",
                      children: t.map((r, i) =>
                        c.jsx(
                          k.a,
                          {
                            href: r.href,
                            target: r.href.startsWith("http")
                              ? "_blank"
                              : "_self",
                            rel: r.href.startsWith("http")
                              ? "noopener noreferrer"
                              : "",
                            initial: { opacity: 0, scale: 0 },
                            whileInView: { opacity: 1, scale: 1 },
                            transition: { duration: 0.5, delay: i * 0.1 },
                            whileHover: { scale: 1.2, rotate: 5, y: -3 },
                            className:
                              "w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/20 hover:border-white/40",
                            "aria-label": r.label,
                            children: c.jsx(r.icon, { size: 20 }),
                          },
                          r.label,
                        ),
                      ),
                    }),
                  ],
                }),
                c.jsxs(k.div, {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  transition: { duration: 0.6, delay: 0.2 },
                  children: [
                    c.jsx("h4", {
                      className: "text-xl font-semibold mb-6",
                      children: "Quick Links",
                    }),
                    c.jsx("ul", {
                      className: "space-y-3",
                      children: n.map((r, i) =>
                        c.jsx(
                          k.li,
                          {
                            initial: { opacity: 0, x: -20 },
                            whileInView: { opacity: 1, x: 0 },
                            transition: { duration: 0.5, delay: 0.3 + i * 0.1 },
                            children: c.jsxs(k.a, {
                              href: r.href,
                              whileHover: { x: 5, color: "#60a5fa" },
                              className:
                                "text-gray-400 hover:text-blue-400 transition-all duration-300 flex items-center",
                              children: [
                                c.jsx("span", {
                                  className:
                                    "w-2 h-2 bg-blue-400 rounded-full mr-3 opacity-0 transition-opacity duration-300 hover:opacity-100",
                                }),
                                r.label,
                              ],
                            }),
                          },
                          r.href,
                        ),
                      ),
                    }),
                  ],
                }),
                c.jsxs(k.div, {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  transition: { duration: 0.6, delay: 0.4 },
                  children: [
                    c.jsx("h4", {
                      className: "text-xl font-semibold mb-6",
                      children: "Get In Touch",
                    }),
                    c.jsxs("div", {
                      className: "space-y-4",
                      children: [
                        c.jsxs(k.div, {
                          className:
                            "flex items-center space-x-3 text-gray-400",
                          whileHover: { x: 5 },
                          children: [
                            c.jsx(ti, { size: 18, className: "text-blue-400" }),
                            c.jsx("span", {
                              children: "vikashummadi@gmail.com",
                            }),
                          ],
                        }),
                        c.jsxs(k.div, {
                          className:
                            "flex items-center space-x-3 text-gray-400",
                          whileHover: { x: 5 },
                          children: [
                            c.jsx(St, {
                              size: 18,
                              className: "text-green-400",
                            }),
                            c.jsx("span", {
                              children: "Available for opportunities",
                            }),
                          ],
                        }),
                      ],
                    }),
                    c.jsxs(k.div, {
                      className:
                        "mt-6 p-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-500/30",
                      whileHover: { scale: 1.02 },
                      children: [
                        c.jsx("p", {
                          className: "text-sm text-blue-300 mb-2",
                          children: "Currently seeking",
                        }),
                        c.jsx("p", {
                          className: "text-white font-semibold",
                          children: "Full-Stack Developer Opportunities",
                        }),
                        c.jsx("p", {
                          className: "text-white font-semibold",
                          children: "Software Development Engineer (SDE)",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            c.jsx(k.div, {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              transition: { duration: 0.6, delay: 0.6 },
              className: "border-t border-gray-800 pt-8",
              children: c.jsxs("div", {
                className:
                  "flex flex-col md:flex-row justify-between items-center",
                children: [
                  c.jsxs(k.p, {
                    className: "text-gray-400 flex items-center mb-4 md:mb-0",
                    whileHover: { scale: 1.05 },
                    children: [
                      "Made with ",
                      c.jsx(jw, {
                        size: 16,
                        className: "text-red-500 mx-2 animate-pulse",
                      }),
                      " by Vikash Kumar Reddy",
                      c.jsx("span", { className: "mx-2", children: "•" }),
                      "© 2025 All rights reserved",
                    ],
                  }),
                  c.jsxs(k.button, {
                    onClick: e,
                    whileHover: {
                      scale: 1.1,
                      y: -3,
                      boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
                    },
                    whileTap: { scale: 0.9 },
                    className:
                      "flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg",
                    children: [
                      c.jsx(mw, { size: 16 }),
                      c.jsx("span", { children: "Back to Top" }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
      ],
    });
  },
  t2 = () => {
    const e = S.useRef(null),
      t = S.useRef([]),
      n = S.useRef({ x: 0, y: 0 });
    return (
      S.useEffect(() => {
        const r = e.current,
          i = r.getContext("2d");
        let o;
        const s = () => {
            ((r.width = window.innerWidth), (r.height = window.innerHeight));
          },
          a = () => {
            const h = [],
              y = Math.floor((r.width * r.height) / 15e3);
            for (let x = 0; x < y; x++)
              h.push({
                x: Math.random() * r.width,
                y: Math.random() * r.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2,
                hue: Math.random() * 60 + 200,
              });
            t.current = h;
          },
          l = () => {
            (i.clearRect(0, 0, r.width, r.height),
              t.current.forEach((h, y) => {
                ((h.x += h.vx), (h.y += h.vy));
                const x = n.current.x - h.x,
                  v = n.current.y - h.y,
                  C = Math.sqrt(x * x + v * v);
                if (C < 100) {
                  const g = (100 - C) / 100;
                  ((h.x -= x * g * 0.01), (h.y -= v * g * 0.01));
                }
                ((h.x < 0 || h.x > r.width) && (h.vx *= -1),
                  (h.y < 0 || h.y > r.height) && (h.vy *= -1),
                  i.beginPath(),
                  i.arc(h.x, h.y, h.size, 0, Math.PI * 2),
                  (i.fillStyle = `hsla(${h.hue}, 70%, 60%, ${h.opacity})`),
                  i.fill(),
                  t.current.slice(y + 1).forEach((g) => {
                    const p = h.x - g.x,
                      m = h.y - g.y,
                      w = Math.sqrt(p * p + m * m);
                    w < 120 &&
                      (i.beginPath(),
                      i.moveTo(h.x, h.y),
                      i.lineTo(g.x, g.y),
                      (i.strokeStyle = `hsla(${h.hue}, 70%, 60%, ${0.1 * (1 - w / 120)})`),
                      (i.lineWidth = 0.5),
                      i.stroke());
                  }));
              }));
          },
          u = () => {
            (l(), (o = requestAnimationFrame(u)));
          },
          d = (h) => {
            ((n.current.x = h.clientX), (n.current.y = h.clientY));
          },
          f = () => {
            (s(), a());
          };
        return (
          s(),
          a(),
          u(),
          window.addEventListener("mousemove", d),
          window.addEventListener("resize", f),
          () => {
            (cancelAnimationFrame(o),
              window.removeEventListener("mousemove", d),
              window.removeEventListener("resize", f));
          }
        );
      }, []),
      c.jsx("canvas", {
        ref: e,
        className: "fixed inset-0 pointer-events-none z-0",
        style: { background: "transparent" },
      })
    );
  };
function n2() {
  return c.jsxs("div", {
    className: "min-h-screen relative",
    children: [
      c.jsx(t2, {}),
      c.jsx(Aw, {}),
      c.jsx(Dw, {}),
      c.jsx(Iw, {}),
      c.jsx(_w, {}),
      c.jsx(zw, {}),
      c.jsx(Fw, {}),
      c.jsx(Jw, {}),
      c.jsx(e2, {}),
    ],
  });
}
Bh(document.getElementById("root")).render(
  c.jsx(S.StrictMode, { children: c.jsx(n2, {}) }),
);
