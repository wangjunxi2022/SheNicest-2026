function Ix(e, r) {
  for (var i = 0; i < r.length; i++) {
    const l = r[i];
    if (typeof l != "string" && !Array.isArray(l)) {
      for (const s in l)
        if (s !== "default" && !(s in e)) {
          const u = Object.getOwnPropertyDescriptor(l, s);
          u && Object.defineProperty(e, s, u.get ? u : { enumerable: !0, get: () => l[s] });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) l(s);
  new MutationObserver((s) => {
    for (const u of s)
      if (u.type === "childList")
        for (const c of u.addedNodes) c.tagName === "LINK" && c.rel === "modulepreload" && l(c);
  }).observe(document, { childList: !0, subtree: !0 });
  function i(s) {
    const u = {};
    return (
      s.integrity && (u.integrity = s.integrity),
      s.referrerPolicy && (u.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (u.credentials = "include")
        : s.crossOrigin === "anonymous"
          ? (u.credentials = "omit")
          : (u.credentials = "same-origin"),
      u
    );
  }
  function l(s) {
    if (s.ep) return;
    s.ep = !0;
    const u = i(s);
    fetch(s.href, u);
  }
})();
function Jl(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var eu = { exports: {} },
  to = {},
  tu = { exports: {} },
  Re = {};
var vp;
function Mx() {
  if (vp) return Re;
  vp = 1;
  var e = Symbol.for("react.element"),
    r = Symbol.for("react.portal"),
    i = Symbol.for("react.fragment"),
    l = Symbol.for("react.strict_mode"),
    s = Symbol.for("react.profiler"),
    u = Symbol.for("react.provider"),
    c = Symbol.for("react.context"),
    f = Symbol.for("react.forward_ref"),
    m = Symbol.for("react.suspense"),
    h = Symbol.for("react.memo"),
    g = Symbol.for("react.lazy"),
    y = Symbol.iterator;
  function x(A) {
    return A === null || typeof A != "object"
      ? null
      : ((A = (y && A[y]) || A["@@iterator"]), typeof A == "function" ? A : null);
  }
  var v = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    R = Object.assign,
    C = {};
  function b(A, $, P) {
    ((this.props = A), (this.context = $), (this.refs = C), (this.updater = P || v));
  }
  ((b.prototype.isReactComponent = {}),
    (b.prototype.setState = function (A, $) {
      if (typeof A != "object" && typeof A != "function" && A != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, A, $, "setState");
    }),
    (b.prototype.forceUpdate = function (A) {
      this.updater.enqueueForceUpdate(this, A, "forceUpdate");
    }));
  function N() {}
  N.prototype = b.prototype;
  function j(A, $, P) {
    ((this.props = A), (this.context = $), (this.refs = C), (this.updater = P || v));
  }
  var M = (j.prototype = new N());
  ((M.constructor = j), R(M, b.prototype), (M.isPureReactComponent = !0));
  var F = Array.isArray,
    q = Object.prototype.hasOwnProperty,
    I = { current: null },
    K = { key: !0, ref: !0, __self: !0, __source: !0 };
  function le(A, $, P) {
    var he,
      ke = {},
      ge = null,
      Ee = null;
    if ($ != null)
      for (he in ($.ref !== void 0 && (Ee = $.ref), $.key !== void 0 && (ge = "" + $.key), $))
        q.call($, he) && !K.hasOwnProperty(he) && (ke[he] = $[he]);
    var Ce = arguments.length - 2;
    if (Ce === 1) ke.children = P;
    else if (1 < Ce) {
      for (var Te = Array(Ce), Le = 0; Le < Ce; Le++) Te[Le] = arguments[Le + 2];
      ke.children = Te;
    }
    if (A && A.defaultProps)
      for (he in ((Ce = A.defaultProps), Ce)) ke[he] === void 0 && (ke[he] = Ce[he]);
    return { $$typeof: e, type: A, key: ge, ref: Ee, props: ke, _owner: I.current };
  }
  function ae(A, $) {
    return { $$typeof: e, type: A.type, key: $, ref: A.ref, props: A.props, _owner: A._owner };
  }
  function ie(A) {
    return typeof A == "object" && A !== null && A.$$typeof === e;
  }
  function Y(A) {
    var $ = { "=": "=0", ":": "=2" };
    return (
      "$" +
      A.replace(/[=:]/g, function (P) {
        return $[P];
      })
    );
  }
  var W = /\/+/g;
  function se(A, $) {
    return typeof A == "object" && A !== null && A.key != null ? Y("" + A.key) : $.toString(36);
  }
  function H(A, $, P, he, ke) {
    var ge = typeof A;
    (ge === "undefined" || ge === "boolean") && (A = null);
    var Ee = !1;
    if (A === null) Ee = !0;
    else
      switch (ge) {
        case "string":
        case "number":
          Ee = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case e:
            case r:
              Ee = !0;
          }
      }
    if (Ee)
      return (
        (Ee = A),
        (ke = ke(Ee)),
        (A = he === "" ? "." + se(Ee, 0) : he),
        F(ke)
          ? ((P = ""),
            A != null && (P = A.replace(W, "$&/") + "/"),
            H(ke, $, P, "", function (Le) {
              return Le;
            }))
          : ke != null &&
            (ie(ke) &&
              (ke = ae(
                ke,
                P +
                  (!ke.key || (Ee && Ee.key === ke.key)
                    ? ""
                    : ("" + ke.key).replace(W, "$&/") + "/") +
                  A,
              )),
            $.push(ke)),
        1
      );
    if (((Ee = 0), (he = he === "" ? "." : he + ":"), F(A)))
      for (var Ce = 0; Ce < A.length; Ce++) {
        ge = A[Ce];
        var Te = he + se(ge, Ce);
        Ee += H(ge, $, P, Te, ke);
      }
    else if (((Te = x(A)), typeof Te == "function"))
      for (A = Te.call(A), Ce = 0; !(ge = A.next()).done; )
        ((ge = ge.value), (Te = he + se(ge, Ce++)), (Ee += H(ge, $, P, Te, ke)));
    else if (ge === "object")
      throw (
        ($ = String(A)),
        Error(
          "Objects are not valid as a React child (found: " +
            ($ === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : $) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return Ee;
  }
  function Q(A, $, P) {
    if (A == null) return A;
    var he = [],
      ke = 0;
    return (
      H(A, he, "", "", function (ge) {
        return $.call(P, ge, ke++);
      }),
      he
    );
  }
  function ne(A) {
    if (A._status === -1) {
      var $ = A._result;
      (($ = $()),
        $.then(
          function (P) {
            (A._status === 0 || A._status === -1) && ((A._status = 1), (A._result = P));
          },
          function (P) {
            (A._status === 0 || A._status === -1) && ((A._status = 2), (A._result = P));
          },
        ),
        A._status === -1 && ((A._status = 0), (A._result = $)));
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var oe = { current: null },
    U = { transition: null },
    J = { ReactCurrentDispatcher: oe, ReactCurrentBatchConfig: U, ReactCurrentOwner: I };
  function k() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (Re.Children = {
      map: Q,
      forEach: function (A, $, P) {
        Q(
          A,
          function () {
            $.apply(this, arguments);
          },
          P,
        );
      },
      count: function (A) {
        var $ = 0;
        return (
          Q(A, function () {
            $++;
          }),
          $
        );
      },
      toArray: function (A) {
        return (
          Q(A, function ($) {
            return $;
          }) || []
        );
      },
      only: function (A) {
        if (!ie(A))
          throw Error("React.Children.only expected to receive a single React element child.");
        return A;
      },
    }),
    (Re.Component = b),
    (Re.Fragment = i),
    (Re.Profiler = s),
    (Re.PureComponent = j),
    (Re.StrictMode = l),
    (Re.Suspense = m),
    (Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = J),
    (Re.act = k),
    (Re.cloneElement = function (A, $, P) {
      if (A == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            A +
            ".",
        );
      var he = R({}, A.props),
        ke = A.key,
        ge = A.ref,
        Ee = A._owner;
      if ($ != null) {
        if (
          ($.ref !== void 0 && ((ge = $.ref), (Ee = I.current)),
          $.key !== void 0 && (ke = "" + $.key),
          A.type && A.type.defaultProps)
        )
          var Ce = A.type.defaultProps;
        for (Te in $)
          q.call($, Te) &&
            !K.hasOwnProperty(Te) &&
            (he[Te] = $[Te] === void 0 && Ce !== void 0 ? Ce[Te] : $[Te]);
      }
      var Te = arguments.length - 2;
      if (Te === 1) he.children = P;
      else if (1 < Te) {
        Ce = Array(Te);
        for (var Le = 0; Le < Te; Le++) Ce[Le] = arguments[Le + 2];
        he.children = Ce;
      }
      return { $$typeof: e, type: A.type, key: ke, ref: ge, props: he, _owner: Ee };
    }),
    (Re.createContext = function (A) {
      return (
        (A = {
          $$typeof: c,
          _currentValue: A,
          _currentValue2: A,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (A.Provider = { $$typeof: u, _context: A }),
        (A.Consumer = A)
      );
    }),
    (Re.createElement = le),
    (Re.createFactory = function (A) {
      var $ = le.bind(null, A);
      return (($.type = A), $);
    }),
    (Re.createRef = function () {
      return { current: null };
    }),
    (Re.forwardRef = function (A) {
      return { $$typeof: f, render: A };
    }),
    (Re.isValidElement = ie),
    (Re.lazy = function (A) {
      return { $$typeof: g, _payload: { _status: -1, _result: A }, _init: ne };
    }),
    (Re.memo = function (A, $) {
      return { $$typeof: h, type: A, compare: $ === void 0 ? null : $ };
    }),
    (Re.startTransition = function (A) {
      var $ = U.transition;
      U.transition = {};
      try {
        A();
      } finally {
        U.transition = $;
      }
    }),
    (Re.unstable_act = k),
    (Re.useCallback = function (A, $) {
      return oe.current.useCallback(A, $);
    }),
    (Re.useContext = function (A) {
      return oe.current.useContext(A);
    }),
    (Re.useDebugValue = function () {}),
    (Re.useDeferredValue = function (A) {
      return oe.current.useDeferredValue(A);
    }),
    (Re.useEffect = function (A, $) {
      return oe.current.useEffect(A, $);
    }),
    (Re.useId = function () {
      return oe.current.useId();
    }),
    (Re.useImperativeHandle = function (A, $, P) {
      return oe.current.useImperativeHandle(A, $, P);
    }),
    (Re.useInsertionEffect = function (A, $) {
      return oe.current.useInsertionEffect(A, $);
    }),
    (Re.useLayoutEffect = function (A, $) {
      return oe.current.useLayoutEffect(A, $);
    }),
    (Re.useMemo = function (A, $) {
      return oe.current.useMemo(A, $);
    }),
    (Re.useReducer = function (A, $, P) {
      return oe.current.useReducer(A, $, P);
    }),
    (Re.useRef = function (A) {
      return oe.current.useRef(A);
    }),
    (Re.useState = function (A) {
      return oe.current.useState(A);
    }),
    (Re.useSyncExternalStore = function (A, $, P) {
      return oe.current.useSyncExternalStore(A, $, P);
    }),
    (Re.useTransition = function () {
      return oe.current.useTransition();
    }),
    (Re.version = "18.3.1"),
    Re
  );
}
var xp;
function es() {
  return (xp || ((xp = 1), (tu.exports = Mx())), tu.exports);
}
var wp;
function Dx() {
  if (wp) return to;
  wp = 1;
  var e = es(),
    r = Symbol.for("react.element"),
    i = Symbol.for("react.fragment"),
    l = Object.prototype.hasOwnProperty,
    s = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    u = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(f, m, h) {
    var g,
      y = {},
      x = null,
      v = null;
    (h !== void 0 && (x = "" + h),
      m.key !== void 0 && (x = "" + m.key),
      m.ref !== void 0 && (v = m.ref));
    for (g in m) l.call(m, g) && !u.hasOwnProperty(g) && (y[g] = m[g]);
    if (f && f.defaultProps) for (g in ((m = f.defaultProps), m)) y[g] === void 0 && (y[g] = m[g]);
    return { $$typeof: r, type: f, key: x, ref: v, props: y, _owner: s.current };
  }
  return ((to.Fragment = i), (to.jsx = c), (to.jsxs = c), to);
}
var Sp;
function jx() {
  return (Sp || ((Sp = 1), (eu.exports = Dx())), eu.exports);
}
var E = jx(),
  _l = {},
  nu = { exports: {} },
  Pt = {},
  ru = { exports: {} },
  iu = {};
var kp;
function zx() {
  return (
    kp ||
      ((kp = 1),
      (function (e) {
        function r(U, J) {
          var k = U.length;
          U.push(J);
          e: for (; 0 < k; ) {
            var A = (k - 1) >>> 1,
              $ = U[A];
            if (0 < s($, J)) ((U[A] = J), (U[k] = $), (k = A));
            else break e;
          }
        }
        function i(U) {
          return U.length === 0 ? null : U[0];
        }
        function l(U) {
          if (U.length === 0) return null;
          var J = U[0],
            k = U.pop();
          if (k !== J) {
            U[0] = k;
            e: for (var A = 0, $ = U.length, P = $ >>> 1; A < P; ) {
              var he = 2 * (A + 1) - 1,
                ke = U[he],
                ge = he + 1,
                Ee = U[ge];
              if (0 > s(ke, k))
                ge < $ && 0 > s(Ee, ke)
                  ? ((U[A] = Ee), (U[ge] = k), (A = ge))
                  : ((U[A] = ke), (U[he] = k), (A = he));
              else if (ge < $ && 0 > s(Ee, k)) ((U[A] = Ee), (U[ge] = k), (A = ge));
              else break e;
            }
          }
          return J;
        }
        function s(U, J) {
          var k = U.sortIndex - J.sortIndex;
          return k !== 0 ? k : U.id - J.id;
        }
        if (typeof performance == "object" && typeof performance.now == "function") {
          var u = performance;
          e.unstable_now = function () {
            return u.now();
          };
        } else {
          var c = Date,
            f = c.now();
          e.unstable_now = function () {
            return c.now() - f;
          };
        }
        var m = [],
          h = [],
          g = 1,
          y = null,
          x = 3,
          v = !1,
          R = !1,
          C = !1,
          b = typeof setTimeout == "function" ? setTimeout : null,
          N = typeof clearTimeout == "function" ? clearTimeout : null,
          j = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function M(U) {
          for (var J = i(h); J !== null; ) {
            if (J.callback === null) l(h);
            else if (J.startTime <= U) (l(h), (J.sortIndex = J.expirationTime), r(m, J));
            else break;
            J = i(h);
          }
        }
        function F(U) {
          if (((C = !1), M(U), !R))
            if (i(m) !== null) ((R = !0), ne(q));
            else {
              var J = i(h);
              J !== null && oe(F, J.startTime - U);
            }
        }
        function q(U, J) {
          ((R = !1), C && ((C = !1), N(le), (le = -1)), (v = !0));
          var k = x;
          try {
            for (M(J), y = i(m); y !== null && (!(y.expirationTime > J) || (U && !Y())); ) {
              var A = y.callback;
              if (typeof A == "function") {
                ((y.callback = null), (x = y.priorityLevel));
                var $ = A(y.expirationTime <= J);
                ((J = e.unstable_now()),
                  typeof $ == "function" ? (y.callback = $) : y === i(m) && l(m),
                  M(J));
              } else l(m);
              y = i(m);
            }
            if (y !== null) var P = !0;
            else {
              var he = i(h);
              (he !== null && oe(F, he.startTime - J), (P = !1));
            }
            return P;
          } finally {
            ((y = null), (x = k), (v = !1));
          }
        }
        var I = !1,
          K = null,
          le = -1,
          ae = 5,
          ie = -1;
        function Y() {
          return !(e.unstable_now() - ie < ae);
        }
        function W() {
          if (K !== null) {
            var U = e.unstable_now();
            ie = U;
            var J = !0;
            try {
              J = K(!0, U);
            } finally {
              J ? se() : ((I = !1), (K = null));
            }
          } else I = !1;
        }
        var se;
        if (typeof j == "function")
          se = function () {
            j(W);
          };
        else if (typeof MessageChannel < "u") {
          var H = new MessageChannel(),
            Q = H.port2;
          ((H.port1.onmessage = W),
            (se = function () {
              Q.postMessage(null);
            }));
        } else
          se = function () {
            b(W, 0);
          };
        function ne(U) {
          ((K = U), I || ((I = !0), se()));
        }
        function oe(U, J) {
          le = b(function () {
            U(e.unstable_now());
          }, J);
        }
        ((e.unstable_IdlePriority = 5),
          (e.unstable_ImmediatePriority = 1),
          (e.unstable_LowPriority = 4),
          (e.unstable_NormalPriority = 3),
          (e.unstable_Profiling = null),
          (e.unstable_UserBlockingPriority = 2),
          (e.unstable_cancelCallback = function (U) {
            U.callback = null;
          }),
          (e.unstable_continueExecution = function () {
            R || v || ((R = !0), ne(q));
          }),
          (e.unstable_forceFrameRate = function (U) {
            0 > U || 125 < U
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (ae = 0 < U ? Math.floor(1e3 / U) : 5);
          }),
          (e.unstable_getCurrentPriorityLevel = function () {
            return x;
          }),
          (e.unstable_getFirstCallbackNode = function () {
            return i(m);
          }),
          (e.unstable_next = function (U) {
            switch (x) {
              case 1:
              case 2:
              case 3:
                var J = 3;
                break;
              default:
                J = x;
            }
            var k = x;
            x = J;
            try {
              return U();
            } finally {
              x = k;
            }
          }),
          (e.unstable_pauseExecution = function () {}),
          (e.unstable_requestPaint = function () {}),
          (e.unstable_runWithPriority = function (U, J) {
            switch (U) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                U = 3;
            }
            var k = x;
            x = U;
            try {
              return J();
            } finally {
              x = k;
            }
          }),
          (e.unstable_scheduleCallback = function (U, J, k) {
            var A = e.unstable_now();
            switch (
              (typeof k == "object" && k !== null
                ? ((k = k.delay), (k = typeof k == "number" && 0 < k ? A + k : A))
                : (k = A),
              U)
            ) {
              case 1:
                var $ = -1;
                break;
              case 2:
                $ = 250;
                break;
              case 5:
                $ = 1073741823;
                break;
              case 4:
                $ = 1e4;
                break;
              default:
                $ = 5e3;
            }
            return (
              ($ = k + $),
              (U = {
                id: g++,
                callback: J,
                priorityLevel: U,
                startTime: k,
                expirationTime: $,
                sortIndex: -1,
              }),
              k > A
                ? ((U.sortIndex = k),
                  r(h, U),
                  i(m) === null && U === i(h) && (C ? (N(le), (le = -1)) : (C = !0), oe(F, k - A)))
                : ((U.sortIndex = $), r(m, U), R || v || ((R = !0), ne(q))),
              U
            );
          }),
          (e.unstable_shouldYield = Y),
          (e.unstable_wrapCallback = function (U) {
            var J = x;
            return function () {
              var k = x;
              x = J;
              try {
                return U.apply(this, arguments);
              } finally {
                x = k;
              }
            };
          }));
      })(iu)),
    iu
  );
}
var Cp;
function Fx() {
  return (Cp || ((Cp = 1), (ru.exports = zx())), ru.exports);
}
var Ep;
function Bx() {
  if (Ep) return Pt;
  Ep = 1;
  var e = es(),
    r = Fx();
  function i(t) {
    for (
      var n = "https://reactjs.org/docs/error-decoder.html?invariant=" + t, o = 1;
      o < arguments.length;
      o++
    )
      n += "&args[]=" + encodeURIComponent(arguments[o]);
    return (
      "Minified React error #" +
      t +
      "; visit " +
      n +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var l = new Set(),
    s = {};
  function u(t, n) {
    (c(t, n), c(t + "Capture", n));
  }
  function c(t, n) {
    for (s[t] = n, t = 0; t < n.length; t++) l.add(n[t]);
  }
  var f = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    m = Object.prototype.hasOwnProperty,
    h =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    g = {},
    y = {};
  function x(t) {
    return m.call(y, t) ? !0 : m.call(g, t) ? !1 : h.test(t) ? (y[t] = !0) : ((g[t] = !0), !1);
  }
  function v(t, n, o, a) {
    if (o !== null && o.type === 0) return !1;
    switch (typeof n) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return a
          ? !1
          : o !== null
            ? !o.acceptsBooleans
            : ((t = t.toLowerCase().slice(0, 5)), t !== "data-" && t !== "aria-");
      default:
        return !1;
    }
  }
  function R(t, n, o, a) {
    if (n === null || typeof n > "u" || v(t, n, o, a)) return !0;
    if (a) return !1;
    if (o !== null)
      switch (o.type) {
        case 3:
          return !n;
        case 4:
          return n === !1;
        case 5:
          return isNaN(n);
        case 6:
          return isNaN(n) || 1 > n;
      }
    return !1;
  }
  function C(t, n, o, a, d, p, w) {
    ((this.acceptsBooleans = n === 2 || n === 3 || n === 4),
      (this.attributeName = a),
      (this.attributeNamespace = d),
      (this.mustUseProperty = o),
      (this.propertyName = t),
      (this.type = n),
      (this.sanitizeURL = p),
      (this.removeEmptyString = w));
  }
  var b = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (t) {
      b[t] = new C(t, 0, !1, t, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (t) {
      var n = t[0];
      b[n] = new C(n, 1, !1, t[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (t) {
      b[t] = new C(t, 2, !1, t.toLowerCase(), null, !1, !1);
    }),
    ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(
      function (t) {
        b[t] = new C(t, 2, !1, t, null, !1, !1);
      },
    ),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (t) {
        b[t] = new C(t, 3, !1, t.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (t) {
      b[t] = new C(t, 3, !0, t, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (t) {
      b[t] = new C(t, 4, !1, t, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (t) {
      b[t] = new C(t, 6, !1, t, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (t) {
      b[t] = new C(t, 5, !1, t.toLowerCase(), null, !1, !1);
    }));
  var N = /[\-:]([a-z])/g;
  function j(t) {
    return t[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (t) {
      var n = t.replace(N, j);
      b[n] = new C(n, 1, !1, t, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (t) {
        var n = t.replace(N, j);
        b[n] = new C(n, 1, !1, t, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (t) {
      var n = t.replace(N, j);
      b[n] = new C(n, 1, !1, t, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (t) {
      b[t] = new C(t, 1, !1, t.toLowerCase(), null, !1, !1);
    }),
    (b.xlinkHref = new C("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1)),
    ["src", "href", "action", "formAction"].forEach(function (t) {
      b[t] = new C(t, 1, !1, t.toLowerCase(), null, !0, !0);
    }));
  function M(t, n, o, a) {
    var d = b.hasOwnProperty(n) ? b[n] : null;
    (d !== null
      ? d.type !== 0
      : a || !(2 < n.length) || (n[0] !== "o" && n[0] !== "O") || (n[1] !== "n" && n[1] !== "N")) &&
      (R(n, o, d, a) && (o = null),
      a || d === null
        ? x(n) && (o === null ? t.removeAttribute(n) : t.setAttribute(n, "" + o))
        : d.mustUseProperty
          ? (t[d.propertyName] = o === null ? (d.type === 3 ? !1 : "") : o)
          : ((n = d.attributeName),
            (a = d.attributeNamespace),
            o === null
              ? t.removeAttribute(n)
              : ((d = d.type),
                (o = d === 3 || (d === 4 && o === !0) ? "" : "" + o),
                a ? t.setAttributeNS(a, n, o) : t.setAttribute(n, o))));
  }
  var F = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    q = Symbol.for("react.element"),
    I = Symbol.for("react.portal"),
    K = Symbol.for("react.fragment"),
    le = Symbol.for("react.strict_mode"),
    ae = Symbol.for("react.profiler"),
    ie = Symbol.for("react.provider"),
    Y = Symbol.for("react.context"),
    W = Symbol.for("react.forward_ref"),
    se = Symbol.for("react.suspense"),
    H = Symbol.for("react.suspense_list"),
    Q = Symbol.for("react.memo"),
    ne = Symbol.for("react.lazy"),
    oe = Symbol.for("react.offscreen"),
    U = Symbol.iterator;
  function J(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (U && t[U]) || t["@@iterator"]), typeof t == "function" ? t : null);
  }
  var k = Object.assign,
    A;
  function $(t) {
    if (A === void 0)
      try {
        throw Error();
      } catch (o) {
        var n = o.stack.trim().match(/\n( *(at )?)/);
        A = (n && n[1]) || "";
      }
    return (
      `
` +
      A +
      t
    );
  }
  var P = !1;
  function he(t, n) {
    if (!t || P) return "";
    P = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (n)
        if (
          ((n = function () {
            throw Error();
          }),
          Object.defineProperty(n.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(n, []);
          } catch (B) {
            var a = B;
          }
          Reflect.construct(t, [], n);
        } else {
          try {
            n.call();
          } catch (B) {
            a = B;
          }
          t.call(n.prototype);
        }
      else {
        try {
          throw Error();
        } catch (B) {
          a = B;
        }
        t();
      }
    } catch (B) {
      if (B && a && typeof B.stack == "string") {
        for (
          var d = B.stack.split(`
`),
            p = a.stack.split(`
`),
            w = d.length - 1,
            T = p.length - 1;
          1 <= w && 0 <= T && d[w] !== p[T];
        )
          T--;
        for (; 1 <= w && 0 <= T; w--, T--)
          if (d[w] !== p[T]) {
            if (w !== 1 || T !== 1)
              do
                if ((w--, T--, 0 > T || d[w] !== p[T])) {
                  var L =
                    `
` + d[w].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      L.includes("<anonymous>") &&
                      (L = L.replace("<anonymous>", t.displayName)),
                    L
                  );
                }
              while (1 <= w && 0 <= T);
            break;
          }
      }
    } finally {
      ((P = !1), (Error.prepareStackTrace = o));
    }
    return (t = t ? t.displayName || t.name : "") ? $(t) : "";
  }
  function ke(t) {
    switch (t.tag) {
      case 5:
        return $(t.type);
      case 16:
        return $("Lazy");
      case 13:
        return $("Suspense");
      case 19:
        return $("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((t = he(t.type, !1)), t);
      case 11:
        return ((t = he(t.type.render, !1)), t);
      case 1:
        return ((t = he(t.type, !0)), t);
      default:
        return "";
    }
  }
  function ge(t) {
    if (t == null) return null;
    if (typeof t == "function") return t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case K:
        return "Fragment";
      case I:
        return "Portal";
      case ae:
        return "Profiler";
      case le:
        return "StrictMode";
      case se:
        return "Suspense";
      case H:
        return "SuspenseList";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Y:
          return (t.displayName || "Context") + ".Consumer";
        case ie:
          return (t._context.displayName || "Context") + ".Provider";
        case W:
          var n = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = n.displayName || n.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case Q:
          return ((n = t.displayName || null), n !== null ? n : ge(t.type) || "Memo");
        case ne:
          ((n = t._payload), (t = t._init));
          try {
            return ge(t(n));
          } catch {}
      }
    return null;
  }
  function Ee(t) {
    var n = t.type;
    switch (t.tag) {
      case 24:
        return "Cache";
      case 9:
        return (n.displayName || "Context") + ".Consumer";
      case 10:
        return (n._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (t = n.render),
          (t = t.displayName || t.name || ""),
          n.displayName || (t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return n;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return ge(n);
      case 8:
        return n === le ? "StrictMode" : "Mode";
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
        if (typeof n == "function") return n.displayName || n.name || null;
        if (typeof n == "string") return n;
    }
    return null;
  }
  function Ce(t) {
    switch (typeof t) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Te(t) {
    var n = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function Le(t) {
    var n = Te(t) ? "checked" : "value",
      o = Object.getOwnPropertyDescriptor(t.constructor.prototype, n),
      a = "" + t[n];
    if (
      !t.hasOwnProperty(n) &&
      typeof o < "u" &&
      typeof o.get == "function" &&
      typeof o.set == "function"
    ) {
      var d = o.get,
        p = o.set;
      return (
        Object.defineProperty(t, n, {
          configurable: !0,
          get: function () {
            return d.call(this);
          },
          set: function (w) {
            ((a = "" + w), p.call(this, w));
          },
        }),
        Object.defineProperty(t, n, { enumerable: o.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (w) {
            a = "" + w;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[n]);
          },
        }
      );
    }
  }
  function Lt(t) {
    t._valueTracker || (t._valueTracker = Le(t));
  }
  function On(t) {
    if (!t) return !1;
    var n = t._valueTracker;
    if (!n) return !0;
    var o = n.getValue(),
      a = "";
    return (
      t && (a = Te(t) ? (t.checked ? "true" : "false") : t.value),
      (t = a),
      t !== o ? (n.setValue(t), !0) : !1
    );
  }
  function At(t) {
    if (((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")) return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function ur(t, n) {
    var o = n.checked;
    return k({}, n, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: o ?? t._wrapperState.initialChecked,
    });
  }
  function cr(t, n) {
    var o = n.defaultValue == null ? "" : n.defaultValue,
      a = n.checked != null ? n.checked : n.defaultChecked;
    ((o = Ce(n.value != null ? n.value : o)),
      (t._wrapperState = {
        initialChecked: a,
        initialValue: o,
        controlled:
          n.type === "checkbox" || n.type === "radio" ? n.checked != null : n.value != null,
      }));
  }
  function Gt(t, n) {
    ((n = n.checked), n != null && M(t, "checked", n, !1));
  }
  function In(t, n) {
    Gt(t, n);
    var o = Ce(n.value),
      a = n.type;
    if (o != null)
      a === "number"
        ? ((o === 0 && t.value === "") || t.value != o) && (t.value = "" + o)
        : t.value !== "" + o && (t.value = "" + o);
    else if (a === "submit" || a === "reset") {
      t.removeAttribute("value");
      return;
    }
    (n.hasOwnProperty("value")
      ? wn(t, n.type, o)
      : n.hasOwnProperty("defaultValue") && wn(t, n.type, Ce(n.defaultValue)),
      n.checked == null && n.defaultChecked != null && (t.defaultChecked = !!n.defaultChecked));
  }
  function fr(t, n, o) {
    if (n.hasOwnProperty("value") || n.hasOwnProperty("defaultValue")) {
      var a = n.type;
      if (!((a !== "submit" && a !== "reset") || (n.value !== void 0 && n.value !== null))) return;
      ((n = "" + t._wrapperState.initialValue),
        o || n === t.value || (t.value = n),
        (t.defaultValue = n));
    }
    ((o = t.name),
      o !== "" && (t.name = ""),
      (t.defaultChecked = !!t._wrapperState.initialChecked),
      o !== "" && (t.name = o));
  }
  function wn(t, n, o) {
    (n !== "number" || At(t.ownerDocument) !== t) &&
      (o == null
        ? (t.defaultValue = "" + t._wrapperState.initialValue)
        : t.defaultValue !== "" + o && (t.defaultValue = "" + o));
  }
  var Ot = Array.isArray;
  function an(t, n, o, a) {
    if (((t = t.options), n)) {
      n = {};
      for (var d = 0; d < o.length; d++) n["$" + o[d]] = !0;
      for (o = 0; o < t.length; o++)
        ((d = n.hasOwnProperty("$" + t[o].value)),
          t[o].selected !== d && (t[o].selected = d),
          d && a && (t[o].defaultSelected = !0));
    } else {
      for (o = "" + Ce(o), n = null, d = 0; d < t.length; d++) {
        if (t[d].value === o) {
          ((t[d].selected = !0), a && (t[d].defaultSelected = !0));
          return;
        }
        n !== null || t[d].disabled || (n = t[d]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function dr(t, n) {
    if (n.dangerouslySetInnerHTML != null) throw Error(i(91));
    return k({}, n, {
      value: void 0,
      defaultValue: void 0,
      children: "" + t._wrapperState.initialValue,
    });
  }
  function Ar(t, n) {
    var o = n.value;
    if (o == null) {
      if (((o = n.children), (n = n.defaultValue), o != null)) {
        if (n != null) throw Error(i(92));
        if (Ot(o)) {
          if (1 < o.length) throw Error(i(93));
          o = o[0];
        }
        n = o;
      }
      (n == null && (n = ""), (o = n));
    }
    t._wrapperState = { initialValue: Ce(o) };
  }
  function Or(t, n) {
    var o = Ce(n.value),
      a = Ce(n.defaultValue);
    (o != null &&
      ((o = "" + o),
      o !== t.value && (t.value = o),
      n.defaultValue == null && t.defaultValue !== o && (t.defaultValue = o)),
      a != null && (t.defaultValue = "" + a));
  }
  function Ir(t) {
    var n = t.textContent;
    n === t._wrapperState.initialValue && n !== "" && n !== null && (t.value = n);
  }
  function _(t) {
    switch (t) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function V(t, n) {
    return t == null || t === "http://www.w3.org/1999/xhtml"
      ? _(n)
      : t === "http://www.w3.org/2000/svg" && n === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : t;
  }
  var re,
    me = (function (t) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (n, o, a, d) {
            MSApp.execUnsafeLocalFunction(function () {
              return t(n, o, a, d);
            });
          }
        : t;
    })(function (t, n) {
      if (t.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in t) t.innerHTML = n;
      else {
        for (
          re = re || document.createElement("div"),
            re.innerHTML = "<svg>" + n.valueOf().toString() + "</svg>",
            n = re.firstChild;
          t.firstChild;
        )
          t.removeChild(t.firstChild);
        for (; n.firstChild; ) t.appendChild(n.firstChild);
      }
    });
  function ye(t, n) {
    if (n) {
      var o = t.firstChild;
      if (o && o === t.lastChild && o.nodeType === 3) {
        o.nodeValue = n;
        return;
      }
    }
    t.textContent = n;
  }
  var Ne = {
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
    rt = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ne).forEach(function (t) {
    rt.forEach(function (n) {
      ((n = n + t.charAt(0).toUpperCase() + t.substring(1)), (Ne[n] = Ne[t]));
    });
  });
  function Me(t, n, o) {
    return n == null || typeof n == "boolean" || n === ""
      ? ""
      : o || typeof n != "number" || n === 0 || (Ne.hasOwnProperty(t) && Ne[t])
        ? ("" + n).trim()
        : n + "px";
  }
  function We(t, n) {
    t = t.style;
    for (var o in n)
      if (n.hasOwnProperty(o)) {
        var a = o.indexOf("--") === 0,
          d = Me(o, n[o], a);
        (o === "float" && (o = "cssFloat"), a ? t.setProperty(o, d) : (t[o] = d));
      }
  }
  var it = k(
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
  function De(t, n) {
    if (n) {
      if (it[t] && (n.children != null || n.dangerouslySetInnerHTML != null))
        throw Error(i(137, t));
      if (n.dangerouslySetInnerHTML != null) {
        if (n.children != null) throw Error(i(60));
        if (
          typeof n.dangerouslySetInnerHTML != "object" ||
          !("__html" in n.dangerouslySetInnerHTML)
        )
          throw Error(i(61));
      }
      if (n.style != null && typeof n.style != "object") throw Error(i(62));
    }
  }
  function at(t, n) {
    if (t.indexOf("-") === -1) return typeof n.is == "string";
    switch (t) {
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
  var Xe = null;
  function pr(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var hr = null,
    Mr = null,
    Dr = null;
  function Ic(t) {
    if ((t = Bi(t))) {
      if (typeof hr != "function") throw Error(i(280));
      var n = t.stateNode;
      n && ((n = Wo(n)), hr(t.stateNode, t.type, n));
    }
  }
  function Mc(t) {
    Mr ? (Dr ? Dr.push(t) : (Dr = [t])) : (Mr = t);
  }
  function Dc() {
    if (Mr) {
      var t = Mr,
        n = Dr;
      if (((Dr = Mr = null), Ic(t), n)) for (t = 0; t < n.length; t++) Ic(n[t]);
    }
  }
  function jc(t, n) {
    return t(n);
  }
  function zc() {}
  var ys = !1;
  function Fc(t, n, o) {
    if (ys) return t(n, o);
    ys = !0;
    try {
      return jc(t, n, o);
    } finally {
      ((ys = !1), (Mr !== null || Dr !== null) && (zc(), Dc()));
    }
  }
  function xi(t, n) {
    var o = t.stateNode;
    if (o === null) return null;
    var a = Wo(o);
    if (a === null) return null;
    o = a[n];
    e: switch (n) {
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
        ((a = !a.disabled) ||
          ((t = t.type),
          (a = !(t === "button" || t === "input" || t === "select" || t === "textarea"))),
          (t = !a));
        break e;
      default:
        t = !1;
    }
    if (t) return null;
    if (o && typeof o != "function") throw Error(i(231, n, typeof o));
    return o;
  }
  var vs = !1;
  if (f)
    try {
      var wi = {};
      (Object.defineProperty(wi, "passive", {
        get: function () {
          vs = !0;
        },
      }),
        window.addEventListener("test", wi, wi),
        window.removeEventListener("test", wi, wi));
    } catch {
      vs = !1;
    }
  function By(t, n, o, a, d, p, w, T, L) {
    var B = Array.prototype.slice.call(arguments, 3);
    try {
      n.apply(o, B);
    } catch (X) {
      this.onError(X);
    }
  }
  var Si = !1,
    Co = null,
    Eo = !1,
    xs = null,
    Uy = {
      onError: function (t) {
        ((Si = !0), (Co = t));
      },
    };
  function Vy(t, n, o, a, d, p, w, T, L) {
    ((Si = !1), (Co = null), By.apply(Uy, arguments));
  }
  function Hy(t, n, o, a, d, p, w, T, L) {
    if ((Vy.apply(this, arguments), Si)) {
      if (Si) {
        var B = Co;
        ((Si = !1), (Co = null));
      } else throw Error(i(198));
      Eo || ((Eo = !0), (xs = B));
    }
  }
  function mr(t) {
    var n = t,
      o = t;
    if (t.alternate) for (; n.return; ) n = n.return;
    else {
      t = n;
      do ((n = t), (n.flags & 4098) !== 0 && (o = n.return), (t = n.return));
      while (t);
    }
    return n.tag === 3 ? o : null;
  }
  function Bc(t) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if ((n === null && ((t = t.alternate), t !== null && (n = t.memoizedState)), n !== null))
        return n.dehydrated;
    }
    return null;
  }
  function Uc(t) {
    if (mr(t) !== t) throw Error(i(188));
  }
  function $y(t) {
    var n = t.alternate;
    if (!n) {
      if (((n = mr(t)), n === null)) throw Error(i(188));
      return n !== t ? null : t;
    }
    for (var o = t, a = n; ; ) {
      var d = o.return;
      if (d === null) break;
      var p = d.alternate;
      if (p === null) {
        if (((a = d.return), a !== null)) {
          o = a;
          continue;
        }
        break;
      }
      if (d.child === p.child) {
        for (p = d.child; p; ) {
          if (p === o) return (Uc(d), t);
          if (p === a) return (Uc(d), n);
          p = p.sibling;
        }
        throw Error(i(188));
      }
      if (o.return !== a.return) ((o = d), (a = p));
      else {
        for (var w = !1, T = d.child; T; ) {
          if (T === o) {
            ((w = !0), (o = d), (a = p));
            break;
          }
          if (T === a) {
            ((w = !0), (a = d), (o = p));
            break;
          }
          T = T.sibling;
        }
        if (!w) {
          for (T = p.child; T; ) {
            if (T === o) {
              ((w = !0), (o = p), (a = d));
              break;
            }
            if (T === a) {
              ((w = !0), (a = p), (o = d));
              break;
            }
            T = T.sibling;
          }
          if (!w) throw Error(i(189));
        }
      }
      if (o.alternate !== a) throw Error(i(190));
    }
    if (o.tag !== 3) throw Error(i(188));
    return o.stateNode.current === o ? t : n;
  }
  function Vc(t) {
    return ((t = $y(t)), t !== null ? Hc(t) : null);
  }
  function Hc(t) {
    if (t.tag === 5 || t.tag === 6) return t;
    for (t = t.child; t !== null; ) {
      var n = Hc(t);
      if (n !== null) return n;
      t = t.sibling;
    }
    return null;
  }
  var $c = r.unstable_scheduleCallback,
    Wc = r.unstable_cancelCallback,
    Wy = r.unstable_shouldYield,
    Qy = r.unstable_requestPaint,
    Ye = r.unstable_now,
    qy = r.unstable_getCurrentPriorityLevel,
    ws = r.unstable_ImmediatePriority,
    Qc = r.unstable_UserBlockingPriority,
    bo = r.unstable_NormalPriority,
    Ky = r.unstable_LowPriority,
    qc = r.unstable_IdlePriority,
    Po = null,
    un = null;
  function Yy(t) {
    if (un && typeof un.onCommitFiberRoot == "function")
      try {
        un.onCommitFiberRoot(Po, t, void 0, (t.current.flags & 128) === 128);
      } catch {}
  }
  var Xt = Math.clz32 ? Math.clz32 : Zy,
    Gy = Math.log,
    Xy = Math.LN2;
  function Zy(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Gy(t) / Xy) | 0)) | 0);
  }
  var To = 64,
    Ro = 4194304;
  function ki(t) {
    switch (t & -t) {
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
        return t & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return t & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return t;
    }
  }
  function No(t, n) {
    var o = t.pendingLanes;
    if (o === 0) return 0;
    var a = 0,
      d = t.suspendedLanes,
      p = t.pingedLanes,
      w = o & 268435455;
    if (w !== 0) {
      var T = w & ~d;
      T !== 0 ? (a = ki(T)) : ((p &= w), p !== 0 && (a = ki(p)));
    } else ((w = o & ~d), w !== 0 ? (a = ki(w)) : p !== 0 && (a = ki(p)));
    if (a === 0) return 0;
    if (
      n !== 0 &&
      n !== a &&
      (n & d) === 0 &&
      ((d = a & -a), (p = n & -n), d >= p || (d === 16 && (p & 4194240) !== 0))
    )
      return n;
    if (((a & 4) !== 0 && (a |= o & 16), (n = t.entangledLanes), n !== 0))
      for (t = t.entanglements, n &= a; 0 < n; )
        ((o = 31 - Xt(n)), (d = 1 << o), (a |= t[o]), (n &= ~d));
    return a;
  }
  function Jy(t, n) {
    switch (t) {
      case 1:
      case 2:
      case 4:
        return n + 250;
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
        return n + 5e3;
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
  function ev(t, n) {
    for (
      var o = t.suspendedLanes, a = t.pingedLanes, d = t.expirationTimes, p = t.pendingLanes;
      0 < p;
    ) {
      var w = 31 - Xt(p),
        T = 1 << w,
        L = d[w];
      (L === -1
        ? ((T & o) === 0 || (T & a) !== 0) && (d[w] = Jy(T, n))
        : L <= n && (t.expiredLanes |= T),
        (p &= ~T));
    }
  }
  function Ss(t) {
    return ((t = t.pendingLanes & -1073741825), t !== 0 ? t : t & 1073741824 ? 1073741824 : 0);
  }
  function Kc() {
    var t = To;
    return ((To <<= 1), (To & 4194240) === 0 && (To = 64), t);
  }
  function ks(t) {
    for (var n = [], o = 0; 31 > o; o++) n.push(t);
    return n;
  }
  function Ci(t, n, o) {
    ((t.pendingLanes |= n),
      n !== 536870912 && ((t.suspendedLanes = 0), (t.pingedLanes = 0)),
      (t = t.eventTimes),
      (n = 31 - Xt(n)),
      (t[n] = o));
  }
  function tv(t, n) {
    var o = t.pendingLanes & ~n;
    ((t.pendingLanes = n),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.expiredLanes &= n),
      (t.mutableReadLanes &= n),
      (t.entangledLanes &= n),
      (n = t.entanglements));
    var a = t.eventTimes;
    for (t = t.expirationTimes; 0 < o; ) {
      var d = 31 - Xt(o),
        p = 1 << d;
      ((n[d] = 0), (a[d] = -1), (t[d] = -1), (o &= ~p));
    }
  }
  function Cs(t, n) {
    var o = (t.entangledLanes |= n);
    for (t = t.entanglements; o; ) {
      var a = 31 - Xt(o),
        d = 1 << a;
      ((d & n) | (t[a] & n) && (t[a] |= n), (o &= ~d));
    }
  }
  var Ie = 0;
  function Yc(t) {
    return ((t &= -t), 1 < t ? (4 < t ? ((t & 268435455) !== 0 ? 16 : 536870912) : 4) : 1);
  }
  var Gc,
    Es,
    Xc,
    Zc,
    Jc,
    bs = !1,
    _o = [],
    Mn = null,
    Dn = null,
    jn = null,
    Ei = new Map(),
    bi = new Map(),
    zn = [],
    nv =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function ef(t, n) {
    switch (t) {
      case "focusin":
      case "focusout":
        Mn = null;
        break;
      case "dragenter":
      case "dragleave":
        Dn = null;
        break;
      case "mouseover":
      case "mouseout":
        jn = null;
        break;
      case "pointerover":
      case "pointerout":
        Ei.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        bi.delete(n.pointerId);
    }
  }
  function Pi(t, n, o, a, d, p) {
    return t === null || t.nativeEvent !== p
      ? ((t = {
          blockedOn: n,
          domEventName: o,
          eventSystemFlags: a,
          nativeEvent: p,
          targetContainers: [d],
        }),
        n !== null && ((n = Bi(n)), n !== null && Es(n)),
        t)
      : ((t.eventSystemFlags |= a),
        (n = t.targetContainers),
        d !== null && n.indexOf(d) === -1 && n.push(d),
        t);
  }
  function rv(t, n, o, a, d) {
    switch (n) {
      case "focusin":
        return ((Mn = Pi(Mn, t, n, o, a, d)), !0);
      case "dragenter":
        return ((Dn = Pi(Dn, t, n, o, a, d)), !0);
      case "mouseover":
        return ((jn = Pi(jn, t, n, o, a, d)), !0);
      case "pointerover":
        var p = d.pointerId;
        return (Ei.set(p, Pi(Ei.get(p) || null, t, n, o, a, d)), !0);
      case "gotpointercapture":
        return ((p = d.pointerId), bi.set(p, Pi(bi.get(p) || null, t, n, o, a, d)), !0);
    }
    return !1;
  }
  function tf(t) {
    var n = gr(t.target);
    if (n !== null) {
      var o = mr(n);
      if (o !== null) {
        if (((n = o.tag), n === 13)) {
          if (((n = Bc(o)), n !== null)) {
            ((t.blockedOn = n),
              Jc(t.priority, function () {
                Xc(o);
              }));
            return;
          }
        } else if (n === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Lo(t) {
    if (t.blockedOn !== null) return !1;
    for (var n = t.targetContainers; 0 < n.length; ) {
      var o = Ts(t.domEventName, t.eventSystemFlags, n[0], t.nativeEvent);
      if (o === null) {
        o = t.nativeEvent;
        var a = new o.constructor(o.type, o);
        ((Xe = a), o.target.dispatchEvent(a), (Xe = null));
      } else return ((n = Bi(o)), n !== null && Es(n), (t.blockedOn = o), !1);
      n.shift();
    }
    return !0;
  }
  function nf(t, n, o) {
    Lo(t) && o.delete(n);
  }
  function iv() {
    ((bs = !1),
      Mn !== null && Lo(Mn) && (Mn = null),
      Dn !== null && Lo(Dn) && (Dn = null),
      jn !== null && Lo(jn) && (jn = null),
      Ei.forEach(nf),
      bi.forEach(nf));
  }
  function Ti(t, n) {
    t.blockedOn === n &&
      ((t.blockedOn = null),
      bs || ((bs = !0), r.unstable_scheduleCallback(r.unstable_NormalPriority, iv)));
  }
  function Ri(t) {
    function n(d) {
      return Ti(d, t);
    }
    if (0 < _o.length) {
      Ti(_o[0], t);
      for (var o = 1; o < _o.length; o++) {
        var a = _o[o];
        a.blockedOn === t && (a.blockedOn = null);
      }
    }
    for (
      Mn !== null && Ti(Mn, t),
        Dn !== null && Ti(Dn, t),
        jn !== null && Ti(jn, t),
        Ei.forEach(n),
        bi.forEach(n),
        o = 0;
      o < zn.length;
      o++
    )
      ((a = zn[o]), a.blockedOn === t && (a.blockedOn = null));
    for (; 0 < zn.length && ((o = zn[0]), o.blockedOn === null); )
      (tf(o), o.blockedOn === null && zn.shift());
  }
  var jr = F.ReactCurrentBatchConfig,
    Ao = !0;
  function ov(t, n, o, a) {
    var d = Ie,
      p = jr.transition;
    jr.transition = null;
    try {
      ((Ie = 1), Ps(t, n, o, a));
    } finally {
      ((Ie = d), (jr.transition = p));
    }
  }
  function lv(t, n, o, a) {
    var d = Ie,
      p = jr.transition;
    jr.transition = null;
    try {
      ((Ie = 4), Ps(t, n, o, a));
    } finally {
      ((Ie = d), (jr.transition = p));
    }
  }
  function Ps(t, n, o, a) {
    if (Ao) {
      var d = Ts(t, n, o, a);
      if (d === null) ($s(t, n, a, Oo, o), ef(t, a));
      else if (rv(d, t, n, o, a)) a.stopPropagation();
      else if ((ef(t, a), n & 4 && -1 < nv.indexOf(t))) {
        for (; d !== null; ) {
          var p = Bi(d);
          if (
            (p !== null && Gc(p), (p = Ts(t, n, o, a)), p === null && $s(t, n, a, Oo, o), p === d)
          )
            break;
          d = p;
        }
        d !== null && a.stopPropagation();
      } else $s(t, n, a, null, o);
    }
  }
  var Oo = null;
  function Ts(t, n, o, a) {
    if (((Oo = null), (t = pr(a)), (t = gr(t)), t !== null))
      if (((n = mr(t)), n === null)) t = null;
      else if (((o = n.tag), o === 13)) {
        if (((t = Bc(n)), t !== null)) return t;
        t = null;
      } else if (o === 3) {
        if (n.stateNode.current.memoizedState.isDehydrated)
          return n.tag === 3 ? n.stateNode.containerInfo : null;
        t = null;
      } else n !== t && (t = null);
    return ((Oo = t), null);
  }
  function rf(t) {
    switch (t) {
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
        switch (qy()) {
          case ws:
            return 1;
          case Qc:
            return 4;
          case bo:
          case Ky:
            return 16;
          case qc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Fn = null,
    Rs = null,
    Io = null;
  function of() {
    if (Io) return Io;
    var t,
      n = Rs,
      o = n.length,
      a,
      d = "value" in Fn ? Fn.value : Fn.textContent,
      p = d.length;
    for (t = 0; t < o && n[t] === d[t]; t++);
    var w = o - t;
    for (a = 1; a <= w && n[o - a] === d[p - a]; a++);
    return (Io = d.slice(t, 1 < a ? 1 - a : void 0));
  }
  function Mo(t) {
    var n = t.keyCode;
    return (
      "charCode" in t ? ((t = t.charCode), t === 0 && n === 13 && (t = 13)) : (t = n),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function Do() {
    return !0;
  }
  function lf() {
    return !1;
  }
  function It(t) {
    function n(o, a, d, p, w) {
      ((this._reactName = o),
        (this._targetInst = d),
        (this.type = a),
        (this.nativeEvent = p),
        (this.target = w),
        (this.currentTarget = null));
      for (var T in t) t.hasOwnProperty(T) && ((o = t[T]), (this[T] = o ? o(p) : p[T]));
      return (
        (this.isDefaultPrevented = (
          p.defaultPrevented != null ? p.defaultPrevented : p.returnValue === !1
        )
          ? Do
          : lf),
        (this.isPropagationStopped = lf),
        this
      );
    }
    return (
      k(n.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var o = this.nativeEvent;
          o &&
            (o.preventDefault
              ? o.preventDefault()
              : typeof o.returnValue != "unknown" && (o.returnValue = !1),
            (this.isDefaultPrevented = Do));
        },
        stopPropagation: function () {
          var o = this.nativeEvent;
          o &&
            (o.stopPropagation
              ? o.stopPropagation()
              : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0),
            (this.isPropagationStopped = Do));
        },
        persist: function () {},
        isPersistent: Do,
      }),
      n
    );
  }
  var zr = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Ns = It(zr),
    Ni = k({}, zr, { view: 0, detail: 0 }),
    sv = It(Ni),
    _s,
    Ls,
    _i,
    jo = k({}, Ni, {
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
      getModifierState: Os,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== _i &&
              (_i && t.type === "mousemove"
                ? ((_s = t.screenX - _i.screenX), (Ls = t.screenY - _i.screenY))
                : (Ls = _s = 0),
              (_i = t)),
            _s);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Ls;
      },
    }),
    sf = It(jo),
    av = k({}, jo, { dataTransfer: 0 }),
    uv = It(av),
    cv = k({}, Ni, { relatedTarget: 0 }),
    As = It(cv),
    fv = k({}, zr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    dv = It(fv),
    pv = k({}, zr, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    hv = It(pv),
    mv = k({}, zr, { data: 0 }),
    af = It(mv),
    gv = {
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
    yv = {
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
    vv = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function xv(t) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(t) : (t = vv[t]) ? !!n[t] : !1;
  }
  function Os() {
    return xv;
  }
  var wv = k({}, Ni, {
      key: function (t) {
        if (t.key) {
          var n = gv[t.key] || t.key;
          if (n !== "Unidentified") return n;
        }
        return t.type === "keypress"
          ? ((t = Mo(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? yv[t.keyCode] || "Unidentified"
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
      getModifierState: Os,
      charCode: function (t) {
        return t.type === "keypress" ? Mo(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Mo(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    Sv = It(wv),
    kv = k({}, jo, {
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
    uf = It(kv),
    Cv = k({}, Ni, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Os,
    }),
    Ev = It(Cv),
    bv = k({}, zr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Pv = It(bv),
    Tv = k({}, jo, {
      deltaX: function (t) {
        return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Rv = It(Tv),
    Nv = [9, 13, 27, 32],
    Is = f && "CompositionEvent" in window,
    Li = null;
  f && "documentMode" in document && (Li = document.documentMode);
  var _v = f && "TextEvent" in window && !Li,
    cf = f && (!Is || (Li && 8 < Li && 11 >= Li)),
    ff = " ",
    df = !1;
  function pf(t, n) {
    switch (t) {
      case "keyup":
        return Nv.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function hf(t) {
    return ((t = t.detail), typeof t == "object" && "data" in t ? t.data : null);
  }
  var Fr = !1;
  function Lv(t, n) {
    switch (t) {
      case "compositionend":
        return hf(n);
      case "keypress":
        return n.which !== 32 ? null : ((df = !0), ff);
      case "textInput":
        return ((t = n.data), t === ff && df ? null : t);
      default:
        return null;
    }
  }
  function Av(t, n) {
    if (Fr)
      return t === "compositionend" || (!Is && pf(t, n))
        ? ((t = of()), (Io = Rs = Fn = null), (Fr = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || (n.ctrlKey && n.altKey)) {
          if (n.char && 1 < n.char.length) return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return cf && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var Ov = {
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
  function mf(t) {
    var n = t && t.nodeName && t.nodeName.toLowerCase();
    return n === "input" ? !!Ov[t.type] : n === "textarea";
  }
  function gf(t, n, o, a) {
    (Mc(a),
      (n = Vo(n, "onChange")),
      0 < n.length &&
        ((o = new Ns("onChange", "change", null, o, a)), t.push({ event: o, listeners: n })));
  }
  var Ai = null,
    Oi = null;
  function Iv(t) {
    If(t, 0);
  }
  function zo(t) {
    var n = $r(t);
    if (On(n)) return t;
  }
  function Mv(t, n) {
    if (t === "change") return n;
  }
  var yf = !1;
  if (f) {
    var Ms;
    if (f) {
      var Ds = "oninput" in document;
      if (!Ds) {
        var vf = document.createElement("div");
        (vf.setAttribute("oninput", "return;"), (Ds = typeof vf.oninput == "function"));
      }
      Ms = Ds;
    } else Ms = !1;
    yf = Ms && (!document.documentMode || 9 < document.documentMode);
  }
  function xf() {
    Ai && (Ai.detachEvent("onpropertychange", wf), (Oi = Ai = null));
  }
  function wf(t) {
    if (t.propertyName === "value" && zo(Oi)) {
      var n = [];
      (gf(n, Oi, t, pr(t)), Fc(Iv, n));
    }
  }
  function Dv(t, n, o) {
    t === "focusin"
      ? (xf(), (Ai = n), (Oi = o), Ai.attachEvent("onpropertychange", wf))
      : t === "focusout" && xf();
  }
  function jv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown") return zo(Oi);
  }
  function zv(t, n) {
    if (t === "click") return zo(n);
  }
  function Fv(t, n) {
    if (t === "input" || t === "change") return zo(n);
  }
  function Bv(t, n) {
    return (t === n && (t !== 0 || 1 / t === 1 / n)) || (t !== t && n !== n);
  }
  var Zt = typeof Object.is == "function" ? Object.is : Bv;
  function Ii(t, n) {
    if (Zt(t, n)) return !0;
    if (typeof t != "object" || t === null || typeof n != "object" || n === null) return !1;
    var o = Object.keys(t),
      a = Object.keys(n);
    if (o.length !== a.length) return !1;
    for (a = 0; a < o.length; a++) {
      var d = o[a];
      if (!m.call(n, d) || !Zt(t[d], n[d])) return !1;
    }
    return !0;
  }
  function Sf(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function kf(t, n) {
    var o = Sf(t);
    t = 0;
    for (var a; o; ) {
      if (o.nodeType === 3) {
        if (((a = t + o.textContent.length), t <= n && a >= n)) return { node: o, offset: n - t };
        t = a;
      }
      e: {
        for (; o; ) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break e;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = Sf(o);
    }
  }
  function Cf(t, n) {
    return t && n
      ? t === n
        ? !0
        : t && t.nodeType === 3
          ? !1
          : n && n.nodeType === 3
            ? Cf(t, n.parentNode)
            : "contains" in t
              ? t.contains(n)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(n) & 16)
                : !1
      : !1;
  }
  function Ef() {
    for (var t = window, n = At(); n instanceof t.HTMLIFrameElement; ) {
      try {
        var o = typeof n.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) t = n.contentWindow;
      else break;
      n = At(t.document);
    }
    return n;
  }
  function js(t) {
    var n = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      n &&
      ((n === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        n === "textarea" ||
        t.contentEditable === "true")
    );
  }
  function Uv(t) {
    var n = Ef(),
      o = t.focusedElem,
      a = t.selectionRange;
    if (n !== o && o && o.ownerDocument && Cf(o.ownerDocument.documentElement, o)) {
      if (a !== null && js(o)) {
        if (((n = a.start), (t = a.end), t === void 0 && (t = n), "selectionStart" in o))
          ((o.selectionStart = n), (o.selectionEnd = Math.min(t, o.value.length)));
        else if (
          ((t = ((n = o.ownerDocument || document) && n.defaultView) || window), t.getSelection)
        ) {
          t = t.getSelection();
          var d = o.textContent.length,
            p = Math.min(a.start, d);
          ((a = a.end === void 0 ? p : Math.min(a.end, d)),
            !t.extend && p > a && ((d = a), (a = p), (p = d)),
            (d = kf(o, p)));
          var w = kf(o, a);
          d &&
            w &&
            (t.rangeCount !== 1 ||
              t.anchorNode !== d.node ||
              t.anchorOffset !== d.offset ||
              t.focusNode !== w.node ||
              t.focusOffset !== w.offset) &&
            ((n = n.createRange()),
            n.setStart(d.node, d.offset),
            t.removeAllRanges(),
            p > a
              ? (t.addRange(n), t.extend(w.node, w.offset))
              : (n.setEnd(w.node, w.offset), t.addRange(n)));
        }
      }
      for (n = [], t = o; (t = t.parentNode); )
        t.nodeType === 1 && n.push({ element: t, left: t.scrollLeft, top: t.scrollTop });
      for (typeof o.focus == "function" && o.focus(), o = 0; o < n.length; o++)
        ((t = n[o]), (t.element.scrollLeft = t.left), (t.element.scrollTop = t.top));
    }
  }
  var Vv = f && "documentMode" in document && 11 >= document.documentMode,
    Br = null,
    zs = null,
    Mi = null,
    Fs = !1;
  function bf(t, n, o) {
    var a = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    Fs ||
      Br == null ||
      Br !== At(a) ||
      ((a = Br),
      "selectionStart" in a && js(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = ((a.ownerDocument && a.ownerDocument.defaultView) || window).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (Mi && Ii(Mi, a)) ||
        ((Mi = a),
        (a = Vo(zs, "onSelect")),
        0 < a.length &&
          ((n = new Ns("onSelect", "select", null, n, o)),
          t.push({ event: n, listeners: a }),
          (n.target = Br))));
  }
  function Fo(t, n) {
    var o = {};
    return (
      (o[t.toLowerCase()] = n.toLowerCase()),
      (o["Webkit" + t] = "webkit" + n),
      (o["Moz" + t] = "moz" + n),
      o
    );
  }
  var Ur = {
      animationend: Fo("Animation", "AnimationEnd"),
      animationiteration: Fo("Animation", "AnimationIteration"),
      animationstart: Fo("Animation", "AnimationStart"),
      transitionend: Fo("Transition", "TransitionEnd"),
    },
    Bs = {},
    Pf = {};
  f &&
    ((Pf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Ur.animationend.animation,
      delete Ur.animationiteration.animation,
      delete Ur.animationstart.animation),
    "TransitionEvent" in window || delete Ur.transitionend.transition);
  function Bo(t) {
    if (Bs[t]) return Bs[t];
    if (!Ur[t]) return t;
    var n = Ur[t],
      o;
    for (o in n) if (n.hasOwnProperty(o) && o in Pf) return (Bs[t] = n[o]);
    return t;
  }
  var Tf = Bo("animationend"),
    Rf = Bo("animationiteration"),
    Nf = Bo("animationstart"),
    _f = Bo("transitionend"),
    Lf = new Map(),
    Af =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function Bn(t, n) {
    (Lf.set(t, n), u(n, [t]));
  }
  for (var Us = 0; Us < Af.length; Us++) {
    var Vs = Af[Us],
      Hv = Vs.toLowerCase(),
      $v = Vs[0].toUpperCase() + Vs.slice(1);
    Bn(Hv, "on" + $v);
  }
  (Bn(Tf, "onAnimationEnd"),
    Bn(Rf, "onAnimationIteration"),
    Bn(Nf, "onAnimationStart"),
    Bn("dblclick", "onDoubleClick"),
    Bn("focusin", "onFocus"),
    Bn("focusout", "onBlur"),
    Bn(_f, "onTransitionEnd"),
    c("onMouseEnter", ["mouseout", "mouseover"]),
    c("onMouseLeave", ["mouseout", "mouseover"]),
    c("onPointerEnter", ["pointerout", "pointerover"]),
    c("onPointerLeave", ["pointerout", "pointerover"]),
    u("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    u(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    u("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    u("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    u(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    u(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Di =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Wv = new Set("cancel close invalid load scroll toggle".split(" ").concat(Di));
  function Of(t, n, o) {
    var a = t.type || "unknown-event";
    ((t.currentTarget = o), Hy(a, n, void 0, t), (t.currentTarget = null));
  }
  function If(t, n) {
    n = (n & 4) !== 0;
    for (var o = 0; o < t.length; o++) {
      var a = t[o],
        d = a.event;
      a = a.listeners;
      e: {
        var p = void 0;
        if (n)
          for (var w = a.length - 1; 0 <= w; w--) {
            var T = a[w],
              L = T.instance,
              B = T.currentTarget;
            if (((T = T.listener), L !== p && d.isPropagationStopped())) break e;
            (Of(d, T, B), (p = L));
          }
        else
          for (w = 0; w < a.length; w++) {
            if (
              ((T = a[w]),
              (L = T.instance),
              (B = T.currentTarget),
              (T = T.listener),
              L !== p && d.isPropagationStopped())
            )
              break e;
            (Of(d, T, B), (p = L));
          }
      }
    }
    if (Eo) throw ((t = xs), (Eo = !1), (xs = null), t);
  }
  function Be(t, n) {
    var o = n[Gs];
    o === void 0 && (o = n[Gs] = new Set());
    var a = t + "__bubble";
    o.has(a) || (Mf(n, t, 2, !1), o.add(a));
  }
  function Hs(t, n, o) {
    var a = 0;
    (n && (a |= 4), Mf(o, t, a, n));
  }
  var Uo = "_reactListening" + Math.random().toString(36).slice(2);
  function ji(t) {
    if (!t[Uo]) {
      ((t[Uo] = !0),
        l.forEach(function (o) {
          o !== "selectionchange" && (Wv.has(o) || Hs(o, !1, t), Hs(o, !0, t));
        }));
      var n = t.nodeType === 9 ? t : t.ownerDocument;
      n === null || n[Uo] || ((n[Uo] = !0), Hs("selectionchange", !1, n));
    }
  }
  function Mf(t, n, o, a) {
    switch (rf(n)) {
      case 1:
        var d = ov;
        break;
      case 4:
        d = lv;
        break;
      default:
        d = Ps;
    }
    ((o = d.bind(null, n, o, t)),
      (d = void 0),
      !vs || (n !== "touchstart" && n !== "touchmove" && n !== "wheel") || (d = !0),
      a
        ? d !== void 0
          ? t.addEventListener(n, o, { capture: !0, passive: d })
          : t.addEventListener(n, o, !0)
        : d !== void 0
          ? t.addEventListener(n, o, { passive: d })
          : t.addEventListener(n, o, !1));
  }
  function $s(t, n, o, a, d) {
    var p = a;
    if ((n & 1) === 0 && (n & 2) === 0 && a !== null)
      e: for (;;) {
        if (a === null) return;
        var w = a.tag;
        if (w === 3 || w === 4) {
          var T = a.stateNode.containerInfo;
          if (T === d || (T.nodeType === 8 && T.parentNode === d)) break;
          if (w === 4)
            for (w = a.return; w !== null; ) {
              var L = w.tag;
              if (
                (L === 3 || L === 4) &&
                ((L = w.stateNode.containerInfo),
                L === d || (L.nodeType === 8 && L.parentNode === d))
              )
                return;
              w = w.return;
            }
          for (; T !== null; ) {
            if (((w = gr(T)), w === null)) return;
            if (((L = w.tag), L === 5 || L === 6)) {
              a = p = w;
              continue e;
            }
            T = T.parentNode;
          }
        }
        a = a.return;
      }
    Fc(function () {
      var B = p,
        X = pr(o),
        Z = [];
      e: {
        var G = Lf.get(t);
        if (G !== void 0) {
          var ue = Ns,
            fe = t;
          switch (t) {
            case "keypress":
              if (Mo(o) === 0) break e;
            case "keydown":
            case "keyup":
              ue = Sv;
              break;
            case "focusin":
              ((fe = "focus"), (ue = As));
              break;
            case "focusout":
              ((fe = "blur"), (ue = As));
              break;
            case "beforeblur":
            case "afterblur":
              ue = As;
              break;
            case "click":
              if (o.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              ue = sf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ue = uv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ue = Ev;
              break;
            case Tf:
            case Rf:
            case Nf:
              ue = dv;
              break;
            case _f:
              ue = Pv;
              break;
            case "scroll":
              ue = sv;
              break;
            case "wheel":
              ue = Rv;
              break;
            case "copy":
            case "cut":
            case "paste":
              ue = hv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ue = uf;
          }
          var de = (n & 4) !== 0,
            Ge = !de && t === "scroll",
            D = de ? (G !== null ? G + "Capture" : null) : G;
          de = [];
          for (var O = B, z; O !== null; ) {
            z = O;
            var te = z.stateNode;
            if (
              (z.tag === 5 &&
                te !== null &&
                ((z = te), D !== null && ((te = xi(O, D)), te != null && de.push(zi(O, te, z)))),
              Ge)
            )
              break;
            O = O.return;
          }
          0 < de.length && ((G = new ue(G, fe, null, o, X)), Z.push({ event: G, listeners: de }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (
            ((G = t === "mouseover" || t === "pointerover"),
            (ue = t === "mouseout" || t === "pointerout"),
            G && o !== Xe && (fe = o.relatedTarget || o.fromElement) && (gr(fe) || fe[Sn]))
          )
            break e;
          if (
            (ue || G) &&
            ((G =
              X.window === X
                ? X
                : (G = X.ownerDocument)
                  ? G.defaultView || G.parentWindow
                  : window),
            ue
              ? ((fe = o.relatedTarget || o.toElement),
                (ue = B),
                (fe = fe ? gr(fe) : null),
                fe !== null &&
                  ((Ge = mr(fe)), fe !== Ge || (fe.tag !== 5 && fe.tag !== 6)) &&
                  (fe = null))
              : ((ue = null), (fe = B)),
            ue !== fe)
          ) {
            if (
              ((de = sf),
              (te = "onMouseLeave"),
              (D = "onMouseEnter"),
              (O = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((de = uf), (te = "onPointerLeave"), (D = "onPointerEnter"), (O = "pointer")),
              (Ge = ue == null ? G : $r(ue)),
              (z = fe == null ? G : $r(fe)),
              (G = new de(te, O + "leave", ue, o, X)),
              (G.target = Ge),
              (G.relatedTarget = z),
              (te = null),
              gr(X) === B &&
                ((de = new de(D, O + "enter", fe, o, X)),
                (de.target = z),
                (de.relatedTarget = Ge),
                (te = de)),
              (Ge = te),
              ue && fe)
            )
              t: {
                for (de = ue, D = fe, O = 0, z = de; z; z = Vr(z)) O++;
                for (z = 0, te = D; te; te = Vr(te)) z++;
                for (; 0 < O - z; ) ((de = Vr(de)), O--);
                for (; 0 < z - O; ) ((D = Vr(D)), z--);
                for (; O--; ) {
                  if (de === D || (D !== null && de === D.alternate)) break t;
                  ((de = Vr(de)), (D = Vr(D)));
                }
                de = null;
              }
            else de = null;
            (ue !== null && Df(Z, G, ue, de, !1),
              fe !== null && Ge !== null && Df(Z, Ge, fe, de, !0));
          }
        }
        e: {
          if (
            ((G = B ? $r(B) : window),
            (ue = G.nodeName && G.nodeName.toLowerCase()),
            ue === "select" || (ue === "input" && G.type === "file"))
          )
            var pe = Mv;
          else if (mf(G))
            if (yf) pe = Fv;
            else {
              pe = jv;
              var ve = Dv;
            }
          else
            (ue = G.nodeName) &&
              ue.toLowerCase() === "input" &&
              (G.type === "checkbox" || G.type === "radio") &&
              (pe = zv);
          if (pe && (pe = pe(t, B))) {
            gf(Z, pe, o, X);
            break e;
          }
          (ve && ve(t, G, B),
            t === "focusout" &&
              (ve = G._wrapperState) &&
              ve.controlled &&
              G.type === "number" &&
              wn(G, "number", G.value));
        }
        switch (((ve = B ? $r(B) : window), t)) {
          case "focusin":
            (mf(ve) || ve.contentEditable === "true") && ((Br = ve), (zs = B), (Mi = null));
            break;
          case "focusout":
            Mi = zs = Br = null;
            break;
          case "mousedown":
            Fs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Fs = !1), bf(Z, o, X));
            break;
          case "selectionchange":
            if (Vv) break;
          case "keydown":
          case "keyup":
            bf(Z, o, X);
        }
        var xe;
        if (Is)
          e: {
            switch (t) {
              case "compositionstart":
                var we = "onCompositionStart";
                break e;
              case "compositionend":
                we = "onCompositionEnd";
                break e;
              case "compositionupdate":
                we = "onCompositionUpdate";
                break e;
            }
            we = void 0;
          }
        else
          Fr
            ? pf(t, o) && (we = "onCompositionEnd")
            : t === "keydown" && o.keyCode === 229 && (we = "onCompositionStart");
        (we &&
          (cf &&
            o.locale !== "ko" &&
            (Fr || we !== "onCompositionStart"
              ? we === "onCompositionEnd" && Fr && (xe = of())
              : ((Fn = X), (Rs = "value" in Fn ? Fn.value : Fn.textContent), (Fr = !0))),
          (ve = Vo(B, we)),
          0 < ve.length &&
            ((we = new af(we, t, null, o, X)),
            Z.push({ event: we, listeners: ve }),
            xe ? (we.data = xe) : ((xe = hf(o)), xe !== null && (we.data = xe)))),
          (xe = _v ? Lv(t, o) : Av(t, o)) &&
            ((B = Vo(B, "onBeforeInput")),
            0 < B.length &&
              ((X = new af("onBeforeInput", "beforeinput", null, o, X)),
              Z.push({ event: X, listeners: B }),
              (X.data = xe))));
      }
      If(Z, n);
    });
  }
  function zi(t, n, o) {
    return { instance: t, listener: n, currentTarget: o };
  }
  function Vo(t, n) {
    for (var o = n + "Capture", a = []; t !== null; ) {
      var d = t,
        p = d.stateNode;
      (d.tag === 5 &&
        p !== null &&
        ((d = p),
        (p = xi(t, o)),
        p != null && a.unshift(zi(t, p, d)),
        (p = xi(t, n)),
        p != null && a.push(zi(t, p, d))),
        (t = t.return));
    }
    return a;
  }
  function Vr(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5);
    return t || null;
  }
  function Df(t, n, o, a, d) {
    for (var p = n._reactName, w = []; o !== null && o !== a; ) {
      var T = o,
        L = T.alternate,
        B = T.stateNode;
      if (L !== null && L === a) break;
      (T.tag === 5 &&
        B !== null &&
        ((T = B),
        d
          ? ((L = xi(o, p)), L != null && w.unshift(zi(o, L, T)))
          : d || ((L = xi(o, p)), L != null && w.push(zi(o, L, T)))),
        (o = o.return));
    }
    w.length !== 0 && t.push({ event: n, listeners: w });
  }
  var Qv = /\r\n?/g,
    qv = /\u0000|\uFFFD/g;
  function jf(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        Qv,
        `
`,
      )
      .replace(qv, "");
  }
  function Ho(t, n, o) {
    if (((n = jf(n)), jf(t) !== n && o)) throw Error(i(425));
  }
  function $o() {}
  var Ws = null,
    Qs = null;
  function qs(t, n) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof n.children == "string" ||
      typeof n.children == "number" ||
      (typeof n.dangerouslySetInnerHTML == "object" &&
        n.dangerouslySetInnerHTML !== null &&
        n.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ks = typeof setTimeout == "function" ? setTimeout : void 0,
    Kv = typeof clearTimeout == "function" ? clearTimeout : void 0,
    zf = typeof Promise == "function" ? Promise : void 0,
    Yv =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof zf < "u"
          ? function (t) {
              return zf.resolve(null).then(t).catch(Gv);
            }
          : Ks;
  function Gv(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Ys(t, n) {
    var o = n,
      a = 0;
    do {
      var d = o.nextSibling;
      if ((t.removeChild(o), d && d.nodeType === 8))
        if (((o = d.data), o === "/$")) {
          if (a === 0) {
            (t.removeChild(d), Ri(n));
            return;
          }
          a--;
        } else (o !== "$" && o !== "$?" && o !== "$!") || a++;
      o = d;
    } while (o);
    Ri(n);
  }
  function Un(t) {
    for (; t != null; t = t.nextSibling) {
      var n = t.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (((n = t.data), n === "$" || n === "$!" || n === "$?")) break;
        if (n === "/$") return null;
      }
    }
    return t;
  }
  function Ff(t) {
    t = t.previousSibling;
    for (var n = 0; t; ) {
      if (t.nodeType === 8) {
        var o = t.data;
        if (o === "$" || o === "$!" || o === "$?") {
          if (n === 0) return t;
          n--;
        } else o === "/$" && n++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  var Hr = Math.random().toString(36).slice(2),
    cn = "__reactFiber$" + Hr,
    Fi = "__reactProps$" + Hr,
    Sn = "__reactContainer$" + Hr,
    Gs = "__reactEvents$" + Hr,
    Xv = "__reactListeners$" + Hr,
    Zv = "__reactHandles$" + Hr;
  function gr(t) {
    var n = t[cn];
    if (n) return n;
    for (var o = t.parentNode; o; ) {
      if ((n = o[Sn] || o[cn])) {
        if (((o = n.alternate), n.child !== null || (o !== null && o.child !== null)))
          for (t = Ff(t); t !== null; ) {
            if ((o = t[cn])) return o;
            t = Ff(t);
          }
        return n;
      }
      ((t = o), (o = t.parentNode));
    }
    return null;
  }
  function Bi(t) {
    return (
      (t = t[cn] || t[Sn]),
      !t || (t.tag !== 5 && t.tag !== 6 && t.tag !== 13 && t.tag !== 3) ? null : t
    );
  }
  function $r(t) {
    if (t.tag === 5 || t.tag === 6) return t.stateNode;
    throw Error(i(33));
  }
  function Wo(t) {
    return t[Fi] || null;
  }
  var Xs = [],
    Wr = -1;
  function Vn(t) {
    return { current: t };
  }
  function Ue(t) {
    0 > Wr || ((t.current = Xs[Wr]), (Xs[Wr] = null), Wr--);
  }
  function je(t, n) {
    (Wr++, (Xs[Wr] = t.current), (t.current = n));
  }
  var Hn = {},
    dt = Vn(Hn),
    St = Vn(!1),
    yr = Hn;
  function Qr(t, n) {
    var o = t.type.contextTypes;
    if (!o) return Hn;
    var a = t.stateNode;
    if (a && a.__reactInternalMemoizedUnmaskedChildContext === n)
      return a.__reactInternalMemoizedMaskedChildContext;
    var d = {},
      p;
    for (p in o) d[p] = n[p];
    return (
      a &&
        ((t = t.stateNode),
        (t.__reactInternalMemoizedUnmaskedChildContext = n),
        (t.__reactInternalMemoizedMaskedChildContext = d)),
      d
    );
  }
  function kt(t) {
    return ((t = t.childContextTypes), t != null);
  }
  function Qo() {
    (Ue(St), Ue(dt));
  }
  function Bf(t, n, o) {
    if (dt.current !== Hn) throw Error(i(168));
    (je(dt, n), je(St, o));
  }
  function Uf(t, n, o) {
    var a = t.stateNode;
    if (((n = n.childContextTypes), typeof a.getChildContext != "function")) return o;
    a = a.getChildContext();
    for (var d in a) if (!(d in n)) throw Error(i(108, Ee(t) || "Unknown", d));
    return k({}, o, a);
  }
  function qo(t) {
    return (
      (t = ((t = t.stateNode) && t.__reactInternalMemoizedMergedChildContext) || Hn),
      (yr = dt.current),
      je(dt, t),
      je(St, St.current),
      !0
    );
  }
  function Vf(t, n, o) {
    var a = t.stateNode;
    if (!a) throw Error(i(169));
    (o
      ? ((t = Uf(t, n, yr)),
        (a.__reactInternalMemoizedMergedChildContext = t),
        Ue(St),
        Ue(dt),
        je(dt, t))
      : Ue(St),
      je(St, o));
  }
  var kn = null,
    Ko = !1,
    Zs = !1;
  function Hf(t) {
    kn === null ? (kn = [t]) : kn.push(t);
  }
  function Jv(t) {
    ((Ko = !0), Hf(t));
  }
  function $n() {
    if (!Zs && kn !== null) {
      Zs = !0;
      var t = 0,
        n = Ie;
      try {
        var o = kn;
        for (Ie = 1; t < o.length; t++) {
          var a = o[t];
          do a = a(!0);
          while (a !== null);
        }
        ((kn = null), (Ko = !1));
      } catch (d) {
        throw (kn !== null && (kn = kn.slice(t + 1)), $c(ws, $n), d);
      } finally {
        ((Ie = n), (Zs = !1));
      }
    }
    return null;
  }
  var qr = [],
    Kr = 0,
    Yo = null,
    Go = 0,
    Ht = [],
    $t = 0,
    vr = null,
    Cn = 1,
    En = "";
  function xr(t, n) {
    ((qr[Kr++] = Go), (qr[Kr++] = Yo), (Yo = t), (Go = n));
  }
  function $f(t, n, o) {
    ((Ht[$t++] = Cn), (Ht[$t++] = En), (Ht[$t++] = vr), (vr = t));
    var a = Cn;
    t = En;
    var d = 32 - Xt(a) - 1;
    ((a &= ~(1 << d)), (o += 1));
    var p = 32 - Xt(n) + d;
    if (30 < p) {
      var w = d - (d % 5);
      ((p = (a & ((1 << w) - 1)).toString(32)),
        (a >>= w),
        (d -= w),
        (Cn = (1 << (32 - Xt(n) + d)) | (o << d) | a),
        (En = p + t));
    } else ((Cn = (1 << p) | (o << d) | a), (En = t));
  }
  function Js(t) {
    t.return !== null && (xr(t, 1), $f(t, 1, 0));
  }
  function ea(t) {
    for (; t === Yo; ) ((Yo = qr[--Kr]), (qr[Kr] = null), (Go = qr[--Kr]), (qr[Kr] = null));
    for (; t === vr; )
      ((vr = Ht[--$t]),
        (Ht[$t] = null),
        (En = Ht[--$t]),
        (Ht[$t] = null),
        (Cn = Ht[--$t]),
        (Ht[$t] = null));
  }
  var Mt = null,
    Dt = null,
    $e = !1,
    Jt = null;
  function Wf(t, n) {
    var o = Kt(5, null, null, 0);
    ((o.elementType = "DELETED"),
      (o.stateNode = n),
      (o.return = t),
      (n = t.deletions),
      n === null ? ((t.deletions = [o]), (t.flags |= 16)) : n.push(o));
  }
  function Qf(t, n) {
    switch (t.tag) {
      case 5:
        var o = t.type;
        return (
          (n = n.nodeType !== 1 || o.toLowerCase() !== n.nodeName.toLowerCase() ? null : n),
          n !== null ? ((t.stateNode = n), (Mt = t), (Dt = Un(n.firstChild)), !0) : !1
        );
      case 6:
        return (
          (n = t.pendingProps === "" || n.nodeType !== 3 ? null : n),
          n !== null ? ((t.stateNode = n), (Mt = t), (Dt = null), !0) : !1
        );
      case 13:
        return (
          (n = n.nodeType !== 8 ? null : n),
          n !== null
            ? ((o = vr !== null ? { id: Cn, overflow: En } : null),
              (t.memoizedState = { dehydrated: n, treeContext: o, retryLane: 1073741824 }),
              (o = Kt(18, null, null, 0)),
              (o.stateNode = n),
              (o.return = t),
              (t.child = o),
              (Mt = t),
              (Dt = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function ta(t) {
    return (t.mode & 1) !== 0 && (t.flags & 128) === 0;
  }
  function na(t) {
    if ($e) {
      var n = Dt;
      if (n) {
        var o = n;
        if (!Qf(t, n)) {
          if (ta(t)) throw Error(i(418));
          n = Un(o.nextSibling);
          var a = Mt;
          n && Qf(t, n) ? Wf(a, o) : ((t.flags = (t.flags & -4097) | 2), ($e = !1), (Mt = t));
        }
      } else {
        if (ta(t)) throw Error(i(418));
        ((t.flags = (t.flags & -4097) | 2), ($e = !1), (Mt = t));
      }
    }
  }
  function qf(t) {
    for (t = t.return; t !== null && t.tag !== 5 && t.tag !== 3 && t.tag !== 13; ) t = t.return;
    Mt = t;
  }
  function Xo(t) {
    if (t !== Mt) return !1;
    if (!$e) return (qf(t), ($e = !0), !1);
    var n;
    if (
      ((n = t.tag !== 3) &&
        !(n = t.tag !== 5) &&
        ((n = t.type), (n = n !== "head" && n !== "body" && !qs(t.type, t.memoizedProps))),
      n && (n = Dt))
    ) {
      if (ta(t)) throw (Kf(), Error(i(418)));
      for (; n; ) (Wf(t, n), (n = Un(n.nextSibling)));
    }
    if ((qf(t), t.tag === 13)) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t)) throw Error(i(317));
      e: {
        for (t = t.nextSibling, n = 0; t; ) {
          if (t.nodeType === 8) {
            var o = t.data;
            if (o === "/$") {
              if (n === 0) {
                Dt = Un(t.nextSibling);
                break e;
              }
              n--;
            } else (o !== "$" && o !== "$!" && o !== "$?") || n++;
          }
          t = t.nextSibling;
        }
        Dt = null;
      }
    } else Dt = Mt ? Un(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Kf() {
    for (var t = Dt; t; ) t = Un(t.nextSibling);
  }
  function Yr() {
    ((Dt = Mt = null), ($e = !1));
  }
  function ra(t) {
    Jt === null ? (Jt = [t]) : Jt.push(t);
  }
  var ex = F.ReactCurrentBatchConfig;
  function Ui(t, n, o) {
    if (((t = o.ref), t !== null && typeof t != "function" && typeof t != "object")) {
      if (o._owner) {
        if (((o = o._owner), o)) {
          if (o.tag !== 1) throw Error(i(309));
          var a = o.stateNode;
        }
        if (!a) throw Error(i(147, t));
        var d = a,
          p = "" + t;
        return n !== null && n.ref !== null && typeof n.ref == "function" && n.ref._stringRef === p
          ? n.ref
          : ((n = function (w) {
              var T = d.refs;
              w === null ? delete T[p] : (T[p] = w);
            }),
            (n._stringRef = p),
            n);
      }
      if (typeof t != "string") throw Error(i(284));
      if (!o._owner) throw Error(i(290, t));
    }
    return t;
  }
  function Zo(t, n) {
    throw (
      (t = Object.prototype.toString.call(n)),
      Error(
        i(31, t === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : t),
      )
    );
  }
  function Yf(t) {
    var n = t._init;
    return n(t._payload);
  }
  function Gf(t) {
    function n(D, O) {
      if (t) {
        var z = D.deletions;
        z === null ? ((D.deletions = [O]), (D.flags |= 16)) : z.push(O);
      }
    }
    function o(D, O) {
      if (!t) return null;
      for (; O !== null; ) (n(D, O), (O = O.sibling));
      return null;
    }
    function a(D, O) {
      for (D = new Map(); O !== null; )
        (O.key !== null ? D.set(O.key, O) : D.set(O.index, O), (O = O.sibling));
      return D;
    }
    function d(D, O) {
      return ((D = Zn(D, O)), (D.index = 0), (D.sibling = null), D);
    }
    function p(D, O, z) {
      return (
        (D.index = z),
        t
          ? ((z = D.alternate),
            z !== null ? ((z = z.index), z < O ? ((D.flags |= 2), O) : z) : ((D.flags |= 2), O))
          : ((D.flags |= 1048576), O)
      );
    }
    function w(D) {
      return (t && D.alternate === null && (D.flags |= 2), D);
    }
    function T(D, O, z, te) {
      return O === null || O.tag !== 6
        ? ((O = Ka(z, D.mode, te)), (O.return = D), O)
        : ((O = d(O, z)), (O.return = D), O);
    }
    function L(D, O, z, te) {
      var pe = z.type;
      return pe === K
        ? X(D, O, z.props.children, te, z.key)
        : O !== null &&
            (O.elementType === pe ||
              (typeof pe == "object" && pe !== null && pe.$$typeof === ne && Yf(pe) === O.type))
          ? ((te = d(O, z.props)), (te.ref = Ui(D, O, z)), (te.return = D), te)
          : ((te = kl(z.type, z.key, z.props, null, D.mode, te)),
            (te.ref = Ui(D, O, z)),
            (te.return = D),
            te);
    }
    function B(D, O, z, te) {
      return O === null ||
        O.tag !== 4 ||
        O.stateNode.containerInfo !== z.containerInfo ||
        O.stateNode.implementation !== z.implementation
        ? ((O = Ya(z, D.mode, te)), (O.return = D), O)
        : ((O = d(O, z.children || [])), (O.return = D), O);
    }
    function X(D, O, z, te, pe) {
      return O === null || O.tag !== 7
        ? ((O = Tr(z, D.mode, te, pe)), (O.return = D), O)
        : ((O = d(O, z)), (O.return = D), O);
    }
    function Z(D, O, z) {
      if ((typeof O == "string" && O !== "") || typeof O == "number")
        return ((O = Ka("" + O, D.mode, z)), (O.return = D), O);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case q:
            return (
              (z = kl(O.type, O.key, O.props, null, D.mode, z)),
              (z.ref = Ui(D, null, O)),
              (z.return = D),
              z
            );
          case I:
            return ((O = Ya(O, D.mode, z)), (O.return = D), O);
          case ne:
            var te = O._init;
            return Z(D, te(O._payload), z);
        }
        if (Ot(O) || J(O)) return ((O = Tr(O, D.mode, z, null)), (O.return = D), O);
        Zo(D, O);
      }
      return null;
    }
    function G(D, O, z, te) {
      var pe = O !== null ? O.key : null;
      if ((typeof z == "string" && z !== "") || typeof z == "number")
        return pe !== null ? null : T(D, O, "" + z, te);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case q:
            return z.key === pe ? L(D, O, z, te) : null;
          case I:
            return z.key === pe ? B(D, O, z, te) : null;
          case ne:
            return ((pe = z._init), G(D, O, pe(z._payload), te));
        }
        if (Ot(z) || J(z)) return pe !== null ? null : X(D, O, z, te, null);
        Zo(D, z);
      }
      return null;
    }
    function ue(D, O, z, te, pe) {
      if ((typeof te == "string" && te !== "") || typeof te == "number")
        return ((D = D.get(z) || null), T(O, D, "" + te, pe));
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case q:
            return ((D = D.get(te.key === null ? z : te.key) || null), L(O, D, te, pe));
          case I:
            return ((D = D.get(te.key === null ? z : te.key) || null), B(O, D, te, pe));
          case ne:
            var ve = te._init;
            return ue(D, O, z, ve(te._payload), pe);
        }
        if (Ot(te) || J(te)) return ((D = D.get(z) || null), X(O, D, te, pe, null));
        Zo(O, te);
      }
      return null;
    }
    function fe(D, O, z, te) {
      for (
        var pe = null, ve = null, xe = O, we = (O = 0), st = null;
        xe !== null && we < z.length;
        we++
      ) {
        xe.index > we ? ((st = xe), (xe = null)) : (st = xe.sibling);
        var Ae = G(D, xe, z[we], te);
        if (Ae === null) {
          xe === null && (xe = st);
          break;
        }
        (t && xe && Ae.alternate === null && n(D, xe),
          (O = p(Ae, O, we)),
          ve === null ? (pe = Ae) : (ve.sibling = Ae),
          (ve = Ae),
          (xe = st));
      }
      if (we === z.length) return (o(D, xe), $e && xr(D, we), pe);
      if (xe === null) {
        for (; we < z.length; we++)
          ((xe = Z(D, z[we], te)),
            xe !== null &&
              ((O = p(xe, O, we)), ve === null ? (pe = xe) : (ve.sibling = xe), (ve = xe)));
        return ($e && xr(D, we), pe);
      }
      for (xe = a(D, xe); we < z.length; we++)
        ((st = ue(xe, D, we, z[we], te)),
          st !== null &&
            (t && st.alternate !== null && xe.delete(st.key === null ? we : st.key),
            (O = p(st, O, we)),
            ve === null ? (pe = st) : (ve.sibling = st),
            (ve = st)));
      return (
        t &&
          xe.forEach(function (Jn) {
            return n(D, Jn);
          }),
        $e && xr(D, we),
        pe
      );
    }
    function de(D, O, z, te) {
      var pe = J(z);
      if (typeof pe != "function") throw Error(i(150));
      if (((z = pe.call(z)), z == null)) throw Error(i(151));
      for (
        var ve = (pe = null), xe = O, we = (O = 0), st = null, Ae = z.next();
        xe !== null && !Ae.done;
        we++, Ae = z.next()
      ) {
        xe.index > we ? ((st = xe), (xe = null)) : (st = xe.sibling);
        var Jn = G(D, xe, Ae.value, te);
        if (Jn === null) {
          xe === null && (xe = st);
          break;
        }
        (t && xe && Jn.alternate === null && n(D, xe),
          (O = p(Jn, O, we)),
          ve === null ? (pe = Jn) : (ve.sibling = Jn),
          (ve = Jn),
          (xe = st));
      }
      if (Ae.done) return (o(D, xe), $e && xr(D, we), pe);
      if (xe === null) {
        for (; !Ae.done; we++, Ae = z.next())
          ((Ae = Z(D, Ae.value, te)),
            Ae !== null &&
              ((O = p(Ae, O, we)), ve === null ? (pe = Ae) : (ve.sibling = Ae), (ve = Ae)));
        return ($e && xr(D, we), pe);
      }
      for (xe = a(D, xe); !Ae.done; we++, Ae = z.next())
        ((Ae = ue(xe, D, we, Ae.value, te)),
          Ae !== null &&
            (t && Ae.alternate !== null && xe.delete(Ae.key === null ? we : Ae.key),
            (O = p(Ae, O, we)),
            ve === null ? (pe = Ae) : (ve.sibling = Ae),
            (ve = Ae)));
      return (
        t &&
          xe.forEach(function (Ox) {
            return n(D, Ox);
          }),
        $e && xr(D, we),
        pe
      );
    }
    function Ge(D, O, z, te) {
      if (
        (typeof z == "object" &&
          z !== null &&
          z.type === K &&
          z.key === null &&
          (z = z.props.children),
        typeof z == "object" && z !== null)
      ) {
        switch (z.$$typeof) {
          case q:
            e: {
              for (var pe = z.key, ve = O; ve !== null; ) {
                if (ve.key === pe) {
                  if (((pe = z.type), pe === K)) {
                    if (ve.tag === 7) {
                      (o(D, ve.sibling), (O = d(ve, z.props.children)), (O.return = D), (D = O));
                      break e;
                    }
                  } else if (
                    ve.elementType === pe ||
                    (typeof pe == "object" &&
                      pe !== null &&
                      pe.$$typeof === ne &&
                      Yf(pe) === ve.type)
                  ) {
                    (o(D, ve.sibling),
                      (O = d(ve, z.props)),
                      (O.ref = Ui(D, ve, z)),
                      (O.return = D),
                      (D = O));
                    break e;
                  }
                  o(D, ve);
                  break;
                } else n(D, ve);
                ve = ve.sibling;
              }
              z.type === K
                ? ((O = Tr(z.props.children, D.mode, te, z.key)), (O.return = D), (D = O))
                : ((te = kl(z.type, z.key, z.props, null, D.mode, te)),
                  (te.ref = Ui(D, O, z)),
                  (te.return = D),
                  (D = te));
            }
            return w(D);
          case I:
            e: {
              for (ve = z.key; O !== null; ) {
                if (O.key === ve)
                  if (
                    O.tag === 4 &&
                    O.stateNode.containerInfo === z.containerInfo &&
                    O.stateNode.implementation === z.implementation
                  ) {
                    (o(D, O.sibling), (O = d(O, z.children || [])), (O.return = D), (D = O));
                    break e;
                  } else {
                    o(D, O);
                    break;
                  }
                else n(D, O);
                O = O.sibling;
              }
              ((O = Ya(z, D.mode, te)), (O.return = D), (D = O));
            }
            return w(D);
          case ne:
            return ((ve = z._init), Ge(D, O, ve(z._payload), te));
        }
        if (Ot(z)) return fe(D, O, z, te);
        if (J(z)) return de(D, O, z, te);
        Zo(D, z);
      }
      return (typeof z == "string" && z !== "") || typeof z == "number"
        ? ((z = "" + z),
          O !== null && O.tag === 6
            ? (o(D, O.sibling), (O = d(O, z)), (O.return = D), (D = O))
            : (o(D, O), (O = Ka(z, D.mode, te)), (O.return = D), (D = O)),
          w(D))
        : o(D, O);
    }
    return Ge;
  }
  var Gr = Gf(!0),
    Xf = Gf(!1),
    Jo = Vn(null),
    el = null,
    Xr = null,
    ia = null;
  function oa() {
    ia = Xr = el = null;
  }
  function la(t) {
    var n = Jo.current;
    (Ue(Jo), (t._currentValue = n));
  }
  function sa(t, n, o) {
    for (; t !== null; ) {
      var a = t.alternate;
      if (
        ((t.childLanes & n) !== n
          ? ((t.childLanes |= n), a !== null && (a.childLanes |= n))
          : a !== null && (a.childLanes & n) !== n && (a.childLanes |= n),
        t === o)
      )
        break;
      t = t.return;
    }
  }
  function Zr(t, n) {
    ((el = t),
      (ia = Xr = null),
      (t = t.dependencies),
      t !== null &&
        t.firstContext !== null &&
        ((t.lanes & n) !== 0 && (Ct = !0), (t.firstContext = null)));
  }
  function Wt(t) {
    var n = t._currentValue;
    if (ia !== t)
      if (((t = { context: t, memoizedValue: n, next: null }), Xr === null)) {
        if (el === null) throw Error(i(308));
        ((Xr = t), (el.dependencies = { lanes: 0, firstContext: t }));
      } else Xr = Xr.next = t;
    return n;
  }
  var wr = null;
  function aa(t) {
    wr === null ? (wr = [t]) : wr.push(t);
  }
  function Zf(t, n, o, a) {
    var d = n.interleaved;
    return (
      d === null ? ((o.next = o), aa(n)) : ((o.next = d.next), (d.next = o)),
      (n.interleaved = o),
      bn(t, a)
    );
  }
  function bn(t, n) {
    t.lanes |= n;
    var o = t.alternate;
    for (o !== null && (o.lanes |= n), o = t, t = t.return; t !== null; )
      ((t.childLanes |= n),
        (o = t.alternate),
        o !== null && (o.childLanes |= n),
        (o = t),
        (t = t.return));
    return o.tag === 3 ? o.stateNode : null;
  }
  var Wn = !1;
  function ua(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function Jf(t, n) {
    ((t = t.updateQueue),
      n.updateQueue === t &&
        (n.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          effects: t.effects,
        }));
  }
  function Pn(t, n) {
    return { eventTime: t, lane: n, tag: 0, payload: null, callback: null, next: null };
  }
  function Qn(t, n, o) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (_e & 2) !== 0)) {
      var d = a.pending;
      return (
        d === null ? (n.next = n) : ((n.next = d.next), (d.next = n)),
        (a.pending = n),
        bn(t, o)
      );
    }
    return (
      (d = a.interleaved),
      d === null ? ((n.next = n), aa(a)) : ((n.next = d.next), (d.next = n)),
      (a.interleaved = n),
      bn(t, o)
    );
  }
  function tl(t, n, o) {
    if (((n = n.updateQueue), n !== null && ((n = n.shared), (o & 4194240) !== 0))) {
      var a = n.lanes;
      ((a &= t.pendingLanes), (o |= a), (n.lanes = o), Cs(t, o));
    }
  }
  function ed(t, n) {
    var o = t.updateQueue,
      a = t.alternate;
    if (a !== null && ((a = a.updateQueue), o === a)) {
      var d = null,
        p = null;
      if (((o = o.firstBaseUpdate), o !== null)) {
        do {
          var w = {
            eventTime: o.eventTime,
            lane: o.lane,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null,
          };
          (p === null ? (d = p = w) : (p = p.next = w), (o = o.next));
        } while (o !== null);
        p === null ? (d = p = n) : (p = p.next = n);
      } else d = p = n;
      ((o = {
        baseState: a.baseState,
        firstBaseUpdate: d,
        lastBaseUpdate: p,
        shared: a.shared,
        effects: a.effects,
      }),
        (t.updateQueue = o));
      return;
    }
    ((t = o.lastBaseUpdate),
      t === null ? (o.firstBaseUpdate = n) : (t.next = n),
      (o.lastBaseUpdate = n));
  }
  function nl(t, n, o, a) {
    var d = t.updateQueue;
    Wn = !1;
    var p = d.firstBaseUpdate,
      w = d.lastBaseUpdate,
      T = d.shared.pending;
    if (T !== null) {
      d.shared.pending = null;
      var L = T,
        B = L.next;
      ((L.next = null), w === null ? (p = B) : (w.next = B), (w = L));
      var X = t.alternate;
      X !== null &&
        ((X = X.updateQueue),
        (T = X.lastBaseUpdate),
        T !== w && (T === null ? (X.firstBaseUpdate = B) : (T.next = B), (X.lastBaseUpdate = L)));
    }
    if (p !== null) {
      var Z = d.baseState;
      ((w = 0), (X = B = L = null), (T = p));
      do {
        var G = T.lane,
          ue = T.eventTime;
        if ((a & G) === G) {
          X !== null &&
            (X = X.next =
              {
                eventTime: ue,
                lane: 0,
                tag: T.tag,
                payload: T.payload,
                callback: T.callback,
                next: null,
              });
          e: {
            var fe = t,
              de = T;
            switch (((G = n), (ue = o), de.tag)) {
              case 1:
                if (((fe = de.payload), typeof fe == "function")) {
                  Z = fe.call(ue, Z, G);
                  break e;
                }
                Z = fe;
                break e;
              case 3:
                fe.flags = (fe.flags & -65537) | 128;
              case 0:
                if (
                  ((fe = de.payload),
                  (G = typeof fe == "function" ? fe.call(ue, Z, G) : fe),
                  G == null)
                )
                  break e;
                Z = k({}, Z, G);
                break e;
              case 2:
                Wn = !0;
            }
          }
          T.callback !== null &&
            T.lane !== 0 &&
            ((t.flags |= 64), (G = d.effects), G === null ? (d.effects = [T]) : G.push(T));
        } else
          ((ue = {
            eventTime: ue,
            lane: G,
            tag: T.tag,
            payload: T.payload,
            callback: T.callback,
            next: null,
          }),
            X === null ? ((B = X = ue), (L = Z)) : (X = X.next = ue),
            (w |= G));
        if (((T = T.next), T === null)) {
          if (((T = d.shared.pending), T === null)) break;
          ((G = T),
            (T = G.next),
            (G.next = null),
            (d.lastBaseUpdate = G),
            (d.shared.pending = null));
        }
      } while (!0);
      if (
        (X === null && (L = Z),
        (d.baseState = L),
        (d.firstBaseUpdate = B),
        (d.lastBaseUpdate = X),
        (n = d.shared.interleaved),
        n !== null)
      ) {
        d = n;
        do ((w |= d.lane), (d = d.next));
        while (d !== n);
      } else p === null && (d.shared.lanes = 0);
      ((Cr |= w), (t.lanes = w), (t.memoizedState = Z));
    }
  }
  function td(t, n, o) {
    if (((t = n.effects), (n.effects = null), t !== null))
      for (n = 0; n < t.length; n++) {
        var a = t[n],
          d = a.callback;
        if (d !== null) {
          if (((a.callback = null), (a = o), typeof d != "function")) throw Error(i(191, d));
          d.call(a);
        }
      }
  }
  var Vi = {},
    fn = Vn(Vi),
    Hi = Vn(Vi),
    $i = Vn(Vi);
  function Sr(t) {
    if (t === Vi) throw Error(i(174));
    return t;
  }
  function ca(t, n) {
    switch ((je($i, n), je(Hi, t), je(fn, Vi), (t = n.nodeType), t)) {
      case 9:
      case 11:
        n = (n = n.documentElement) ? n.namespaceURI : V(null, "");
        break;
      default:
        ((t = t === 8 ? n.parentNode : n),
          (n = t.namespaceURI || null),
          (t = t.tagName),
          (n = V(n, t)));
    }
    (Ue(fn), je(fn, n));
  }
  function Jr() {
    (Ue(fn), Ue(Hi), Ue($i));
  }
  function nd(t) {
    Sr($i.current);
    var n = Sr(fn.current),
      o = V(n, t.type);
    n !== o && (je(Hi, t), je(fn, o));
  }
  function fa(t) {
    Hi.current === t && (Ue(fn), Ue(Hi));
  }
  var Qe = Vn(0);
  function rl(t) {
    for (var n = t; n !== null; ) {
      if (n.tag === 13) {
        var o = n.memoizedState;
        if (o !== null && ((o = o.dehydrated), o === null || o.data === "$?" || o.data === "$!"))
          return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== void 0) {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return null;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
    return null;
  }
  var da = [];
  function pa() {
    for (var t = 0; t < da.length; t++) da[t]._workInProgressVersionPrimary = null;
    da.length = 0;
  }
  var il = F.ReactCurrentDispatcher,
    ha = F.ReactCurrentBatchConfig,
    kr = 0,
    qe = null,
    et = null,
    ot = null,
    ol = !1,
    Wi = !1,
    Qi = 0,
    tx = 0;
  function pt() {
    throw Error(i(321));
  }
  function ma(t, n) {
    if (n === null) return !1;
    for (var o = 0; o < n.length && o < t.length; o++) if (!Zt(t[o], n[o])) return !1;
    return !0;
  }
  function ga(t, n, o, a, d, p) {
    if (
      ((kr = p),
      (qe = n),
      (n.memoizedState = null),
      (n.updateQueue = null),
      (n.lanes = 0),
      (il.current = t === null || t.memoizedState === null ? ox : lx),
      (t = o(a, d)),
      Wi)
    ) {
      p = 0;
      do {
        if (((Wi = !1), (Qi = 0), 25 <= p)) throw Error(i(301));
        ((p += 1), (ot = et = null), (n.updateQueue = null), (il.current = sx), (t = o(a, d)));
      } while (Wi);
    }
    if (
      ((il.current = al),
      (n = et !== null && et.next !== null),
      (kr = 0),
      (ot = et = qe = null),
      (ol = !1),
      n)
    )
      throw Error(i(300));
    return t;
  }
  function ya() {
    var t = Qi !== 0;
    return ((Qi = 0), t);
  }
  function dn() {
    var t = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return (ot === null ? (qe.memoizedState = ot = t) : (ot = ot.next = t), ot);
  }
  function Qt() {
    if (et === null) {
      var t = qe.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = et.next;
    var n = ot === null ? qe.memoizedState : ot.next;
    if (n !== null) ((ot = n), (et = t));
    else {
      if (t === null) throw Error(i(310));
      ((et = t),
        (t = {
          memoizedState: et.memoizedState,
          baseState: et.baseState,
          baseQueue: et.baseQueue,
          queue: et.queue,
          next: null,
        }),
        ot === null ? (qe.memoizedState = ot = t) : (ot = ot.next = t));
    }
    return ot;
  }
  function qi(t, n) {
    return typeof n == "function" ? n(t) : n;
  }
  function va(t) {
    var n = Qt(),
      o = n.queue;
    if (o === null) throw Error(i(311));
    o.lastRenderedReducer = t;
    var a = et,
      d = a.baseQueue,
      p = o.pending;
    if (p !== null) {
      if (d !== null) {
        var w = d.next;
        ((d.next = p.next), (p.next = w));
      }
      ((a.baseQueue = d = p), (o.pending = null));
    }
    if (d !== null) {
      ((p = d.next), (a = a.baseState));
      var T = (w = null),
        L = null,
        B = p;
      do {
        var X = B.lane;
        if ((kr & X) === X)
          (L !== null &&
            (L = L.next =
              {
                lane: 0,
                action: B.action,
                hasEagerState: B.hasEagerState,
                eagerState: B.eagerState,
                next: null,
              }),
            (a = B.hasEagerState ? B.eagerState : t(a, B.action)));
        else {
          var Z = {
            lane: X,
            action: B.action,
            hasEagerState: B.hasEagerState,
            eagerState: B.eagerState,
            next: null,
          };
          (L === null ? ((T = L = Z), (w = a)) : (L = L.next = Z), (qe.lanes |= X), (Cr |= X));
        }
        B = B.next;
      } while (B !== null && B !== p);
      (L === null ? (w = a) : (L.next = T),
        Zt(a, n.memoizedState) || (Ct = !0),
        (n.memoizedState = a),
        (n.baseState = w),
        (n.baseQueue = L),
        (o.lastRenderedState = a));
    }
    if (((t = o.interleaved), t !== null)) {
      d = t;
      do ((p = d.lane), (qe.lanes |= p), (Cr |= p), (d = d.next));
      while (d !== t);
    } else d === null && (o.lanes = 0);
    return [n.memoizedState, o.dispatch];
  }
  function xa(t) {
    var n = Qt(),
      o = n.queue;
    if (o === null) throw Error(i(311));
    o.lastRenderedReducer = t;
    var a = o.dispatch,
      d = o.pending,
      p = n.memoizedState;
    if (d !== null) {
      o.pending = null;
      var w = (d = d.next);
      do ((p = t(p, w.action)), (w = w.next));
      while (w !== d);
      (Zt(p, n.memoizedState) || (Ct = !0),
        (n.memoizedState = p),
        n.baseQueue === null && (n.baseState = p),
        (o.lastRenderedState = p));
    }
    return [p, a];
  }
  function rd() {}
  function id(t, n) {
    var o = qe,
      a = Qt(),
      d = n(),
      p = !Zt(a.memoizedState, d);
    if (
      (p && ((a.memoizedState = d), (Ct = !0)),
      (a = a.queue),
      wa(sd.bind(null, o, a, t), [t]),
      a.getSnapshot !== n || p || (ot !== null && ot.memoizedState.tag & 1))
    ) {
      if (((o.flags |= 2048), Ki(9, ld.bind(null, o, a, d, n), void 0, null), lt === null))
        throw Error(i(349));
      (kr & 30) !== 0 || od(o, n, d);
    }
    return d;
  }
  function od(t, n, o) {
    ((t.flags |= 16384),
      (t = { getSnapshot: n, value: o }),
      (n = qe.updateQueue),
      n === null
        ? ((n = { lastEffect: null, stores: null }), (qe.updateQueue = n), (n.stores = [t]))
        : ((o = n.stores), o === null ? (n.stores = [t]) : o.push(t)));
  }
  function ld(t, n, o, a) {
    ((n.value = o), (n.getSnapshot = a), ad(n) && ud(t));
  }
  function sd(t, n, o) {
    return o(function () {
      ad(n) && ud(t);
    });
  }
  function ad(t) {
    var n = t.getSnapshot;
    t = t.value;
    try {
      var o = n();
      return !Zt(t, o);
    } catch {
      return !0;
    }
  }
  function ud(t) {
    var n = bn(t, 1);
    n !== null && rn(n, t, 1, -1);
  }
  function cd(t) {
    var n = dn();
    return (
      typeof t == "function" && (t = t()),
      (n.memoizedState = n.baseState = t),
      (t = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: qi,
        lastRenderedState: t,
      }),
      (n.queue = t),
      (t = t.dispatch = ix.bind(null, qe, t)),
      [n.memoizedState, t]
    );
  }
  function Ki(t, n, o, a) {
    return (
      (t = { tag: t, create: n, destroy: o, deps: a, next: null }),
      (n = qe.updateQueue),
      n === null
        ? ((n = { lastEffect: null, stores: null }),
          (qe.updateQueue = n),
          (n.lastEffect = t.next = t))
        : ((o = n.lastEffect),
          o === null
            ? (n.lastEffect = t.next = t)
            : ((a = o.next), (o.next = t), (t.next = a), (n.lastEffect = t))),
      t
    );
  }
  function fd() {
    return Qt().memoizedState;
  }
  function ll(t, n, o, a) {
    var d = dn();
    ((qe.flags |= t), (d.memoizedState = Ki(1 | n, o, void 0, a === void 0 ? null : a)));
  }
  function sl(t, n, o, a) {
    var d = Qt();
    a = a === void 0 ? null : a;
    var p = void 0;
    if (et !== null) {
      var w = et.memoizedState;
      if (((p = w.destroy), a !== null && ma(a, w.deps))) {
        d.memoizedState = Ki(n, o, p, a);
        return;
      }
    }
    ((qe.flags |= t), (d.memoizedState = Ki(1 | n, o, p, a)));
  }
  function dd(t, n) {
    return ll(8390656, 8, t, n);
  }
  function wa(t, n) {
    return sl(2048, 8, t, n);
  }
  function pd(t, n) {
    return sl(4, 2, t, n);
  }
  function hd(t, n) {
    return sl(4, 4, t, n);
  }
  function md(t, n) {
    if (typeof n == "function")
      return (
        (t = t()),
        n(t),
        function () {
          n(null);
        }
      );
    if (n != null)
      return (
        (t = t()),
        (n.current = t),
        function () {
          n.current = null;
        }
      );
  }
  function gd(t, n, o) {
    return ((o = o != null ? o.concat([t]) : null), sl(4, 4, md.bind(null, n, t), o));
  }
  function Sa() {}
  function yd(t, n) {
    var o = Qt();
    n = n === void 0 ? null : n;
    var a = o.memoizedState;
    return a !== null && n !== null && ma(n, a[1]) ? a[0] : ((o.memoizedState = [t, n]), t);
  }
  function vd(t, n) {
    var o = Qt();
    n = n === void 0 ? null : n;
    var a = o.memoizedState;
    return a !== null && n !== null && ma(n, a[1])
      ? a[0]
      : ((t = t()), (o.memoizedState = [t, n]), t);
  }
  function xd(t, n, o) {
    return (kr & 21) === 0
      ? (t.baseState && ((t.baseState = !1), (Ct = !0)), (t.memoizedState = o))
      : (Zt(o, n) || ((o = Kc()), (qe.lanes |= o), (Cr |= o), (t.baseState = !0)), n);
  }
  function nx(t, n) {
    var o = Ie;
    ((Ie = o !== 0 && 4 > o ? o : 4), t(!0));
    var a = ha.transition;
    ha.transition = {};
    try {
      (t(!1), n());
    } finally {
      ((Ie = o), (ha.transition = a));
    }
  }
  function wd() {
    return Qt().memoizedState;
  }
  function rx(t, n, o) {
    var a = Gn(t);
    if (((o = { lane: a, action: o, hasEagerState: !1, eagerState: null, next: null }), Sd(t)))
      kd(n, o);
    else if (((o = Zf(t, n, o, a)), o !== null)) {
      var d = vt();
      (rn(o, t, a, d), Cd(o, n, a));
    }
  }
  function ix(t, n, o) {
    var a = Gn(t),
      d = { lane: a, action: o, hasEagerState: !1, eagerState: null, next: null };
    if (Sd(t)) kd(n, d);
    else {
      var p = t.alternate;
      if (
        t.lanes === 0 &&
        (p === null || p.lanes === 0) &&
        ((p = n.lastRenderedReducer), p !== null)
      )
        try {
          var w = n.lastRenderedState,
            T = p(w, o);
          if (((d.hasEagerState = !0), (d.eagerState = T), Zt(T, w))) {
            var L = n.interleaved;
            (L === null ? ((d.next = d), aa(n)) : ((d.next = L.next), (L.next = d)),
              (n.interleaved = d));
            return;
          }
        } catch {}
      ((o = Zf(t, n, d, a)), o !== null && ((d = vt()), rn(o, t, a, d), Cd(o, n, a)));
    }
  }
  function Sd(t) {
    var n = t.alternate;
    return t === qe || (n !== null && n === qe);
  }
  function kd(t, n) {
    Wi = ol = !0;
    var o = t.pending;
    (o === null ? (n.next = n) : ((n.next = o.next), (o.next = n)), (t.pending = n));
  }
  function Cd(t, n, o) {
    if ((o & 4194240) !== 0) {
      var a = n.lanes;
      ((a &= t.pendingLanes), (o |= a), (n.lanes = o), Cs(t, o));
    }
  }
  var al = {
      readContext: Wt,
      useCallback: pt,
      useContext: pt,
      useEffect: pt,
      useImperativeHandle: pt,
      useInsertionEffect: pt,
      useLayoutEffect: pt,
      useMemo: pt,
      useReducer: pt,
      useRef: pt,
      useState: pt,
      useDebugValue: pt,
      useDeferredValue: pt,
      useTransition: pt,
      useMutableSource: pt,
      useSyncExternalStore: pt,
      useId: pt,
      unstable_isNewReconciler: !1,
    },
    ox = {
      readContext: Wt,
      useCallback: function (t, n) {
        return ((dn().memoizedState = [t, n === void 0 ? null : n]), t);
      },
      useContext: Wt,
      useEffect: dd,
      useImperativeHandle: function (t, n, o) {
        return ((o = o != null ? o.concat([t]) : null), ll(4194308, 4, md.bind(null, n, t), o));
      },
      useLayoutEffect: function (t, n) {
        return ll(4194308, 4, t, n);
      },
      useInsertionEffect: function (t, n) {
        return ll(4, 2, t, n);
      },
      useMemo: function (t, n) {
        var o = dn();
        return ((n = n === void 0 ? null : n), (t = t()), (o.memoizedState = [t, n]), t);
      },
      useReducer: function (t, n, o) {
        var a = dn();
        return (
          (n = o !== void 0 ? o(n) : n),
          (a.memoizedState = a.baseState = n),
          (t = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: n,
          }),
          (a.queue = t),
          (t = t.dispatch = rx.bind(null, qe, t)),
          [a.memoizedState, t]
        );
      },
      useRef: function (t) {
        var n = dn();
        return ((t = { current: t }), (n.memoizedState = t));
      },
      useState: cd,
      useDebugValue: Sa,
      useDeferredValue: function (t) {
        return (dn().memoizedState = t);
      },
      useTransition: function () {
        var t = cd(!1),
          n = t[0];
        return ((t = nx.bind(null, t[1])), (dn().memoizedState = t), [n, t]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (t, n, o) {
        var a = qe,
          d = dn();
        if ($e) {
          if (o === void 0) throw Error(i(407));
          o = o();
        } else {
          if (((o = n()), lt === null)) throw Error(i(349));
          (kr & 30) !== 0 || od(a, n, o);
        }
        d.memoizedState = o;
        var p = { value: o, getSnapshot: n };
        return (
          (d.queue = p),
          dd(sd.bind(null, a, p, t), [t]),
          (a.flags |= 2048),
          Ki(9, ld.bind(null, a, p, o, n), void 0, null),
          o
        );
      },
      useId: function () {
        var t = dn(),
          n = lt.identifierPrefix;
        if ($e) {
          var o = En,
            a = Cn;
          ((o = (a & ~(1 << (32 - Xt(a) - 1))).toString(32) + o),
            (n = ":" + n + "R" + o),
            (o = Qi++),
            0 < o && (n += "H" + o.toString(32)),
            (n += ":"));
        } else ((o = tx++), (n = ":" + n + "r" + o.toString(32) + ":"));
        return (t.memoizedState = n);
      },
      unstable_isNewReconciler: !1,
    },
    lx = {
      readContext: Wt,
      useCallback: yd,
      useContext: Wt,
      useEffect: wa,
      useImperativeHandle: gd,
      useInsertionEffect: pd,
      useLayoutEffect: hd,
      useMemo: vd,
      useReducer: va,
      useRef: fd,
      useState: function () {
        return va(qi);
      },
      useDebugValue: Sa,
      useDeferredValue: function (t) {
        var n = Qt();
        return xd(n, et.memoizedState, t);
      },
      useTransition: function () {
        var t = va(qi)[0],
          n = Qt().memoizedState;
        return [t, n];
      },
      useMutableSource: rd,
      useSyncExternalStore: id,
      useId: wd,
      unstable_isNewReconciler: !1,
    },
    sx = {
      readContext: Wt,
      useCallback: yd,
      useContext: Wt,
      useEffect: wa,
      useImperativeHandle: gd,
      useInsertionEffect: pd,
      useLayoutEffect: hd,
      useMemo: vd,
      useReducer: xa,
      useRef: fd,
      useState: function () {
        return xa(qi);
      },
      useDebugValue: Sa,
      useDeferredValue: function (t) {
        var n = Qt();
        return et === null ? (n.memoizedState = t) : xd(n, et.memoizedState, t);
      },
      useTransition: function () {
        var t = xa(qi)[0],
          n = Qt().memoizedState;
        return [t, n];
      },
      useMutableSource: rd,
      useSyncExternalStore: id,
      useId: wd,
      unstable_isNewReconciler: !1,
    };
  function en(t, n) {
    if (t && t.defaultProps) {
      ((n = k({}, n)), (t = t.defaultProps));
      for (var o in t) n[o] === void 0 && (n[o] = t[o]);
      return n;
    }
    return n;
  }
  function ka(t, n, o, a) {
    ((n = t.memoizedState),
      (o = o(a, n)),
      (o = o == null ? n : k({}, n, o)),
      (t.memoizedState = o),
      t.lanes === 0 && (t.updateQueue.baseState = o));
  }
  var ul = {
    isMounted: function (t) {
      return (t = t._reactInternals) ? mr(t) === t : !1;
    },
    enqueueSetState: function (t, n, o) {
      t = t._reactInternals;
      var a = vt(),
        d = Gn(t),
        p = Pn(a, d);
      ((p.payload = n),
        o != null && (p.callback = o),
        (n = Qn(t, p, d)),
        n !== null && (rn(n, t, d, a), tl(n, t, d)));
    },
    enqueueReplaceState: function (t, n, o) {
      t = t._reactInternals;
      var a = vt(),
        d = Gn(t),
        p = Pn(a, d);
      ((p.tag = 1),
        (p.payload = n),
        o != null && (p.callback = o),
        (n = Qn(t, p, d)),
        n !== null && (rn(n, t, d, a), tl(n, t, d)));
    },
    enqueueForceUpdate: function (t, n) {
      t = t._reactInternals;
      var o = vt(),
        a = Gn(t),
        d = Pn(o, a);
      ((d.tag = 2),
        n != null && (d.callback = n),
        (n = Qn(t, d, a)),
        n !== null && (rn(n, t, a, o), tl(n, t, a)));
    },
  };
  function Ed(t, n, o, a, d, p, w) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(a, p, w)
        : n.prototype && n.prototype.isPureReactComponent
          ? !Ii(o, a) || !Ii(d, p)
          : !0
    );
  }
  function bd(t, n, o) {
    var a = !1,
      d = Hn,
      p = n.contextType;
    return (
      typeof p == "object" && p !== null
        ? (p = Wt(p))
        : ((d = kt(n) ? yr : dt.current),
          (a = n.contextTypes),
          (p = (a = a != null) ? Qr(t, d) : Hn)),
      (n = new n(o, p)),
      (t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null),
      (n.updater = ul),
      (t.stateNode = n),
      (n._reactInternals = t),
      a &&
        ((t = t.stateNode),
        (t.__reactInternalMemoizedUnmaskedChildContext = d),
        (t.__reactInternalMemoizedMaskedChildContext = p)),
      n
    );
  }
  function Pd(t, n, o, a) {
    ((t = n.state),
      typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(o, a),
      typeof n.UNSAFE_componentWillReceiveProps == "function" &&
        n.UNSAFE_componentWillReceiveProps(o, a),
      n.state !== t && ul.enqueueReplaceState(n, n.state, null));
  }
  function Ca(t, n, o, a) {
    var d = t.stateNode;
    ((d.props = o), (d.state = t.memoizedState), (d.refs = {}), ua(t));
    var p = n.contextType;
    (typeof p == "object" && p !== null
      ? (d.context = Wt(p))
      : ((p = kt(n) ? yr : dt.current), (d.context = Qr(t, p))),
      (d.state = t.memoizedState),
      (p = n.getDerivedStateFromProps),
      typeof p == "function" && (ka(t, n, p, o), (d.state = t.memoizedState)),
      typeof n.getDerivedStateFromProps == "function" ||
        typeof d.getSnapshotBeforeUpdate == "function" ||
        (typeof d.UNSAFE_componentWillMount != "function" &&
          typeof d.componentWillMount != "function") ||
        ((n = d.state),
        typeof d.componentWillMount == "function" && d.componentWillMount(),
        typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount(),
        n !== d.state && ul.enqueueReplaceState(d, d.state, null),
        nl(t, o, d, a),
        (d.state = t.memoizedState)),
      typeof d.componentDidMount == "function" && (t.flags |= 4194308));
  }
  function ei(t, n) {
    try {
      var o = "",
        a = n;
      do ((o += ke(a)), (a = a.return));
      while (a);
      var d = o;
    } catch (p) {
      d =
        `
Error generating stack: ` +
        p.message +
        `
` +
        p.stack;
    }
    return { value: t, source: n, stack: d, digest: null };
  }
  function Ea(t, n, o) {
    return { value: t, source: null, stack: o ?? null, digest: n ?? null };
  }
  function ba(t, n) {
    try {
      console.error(n.value);
    } catch (o) {
      setTimeout(function () {
        throw o;
      });
    }
  }
  var ax = typeof WeakMap == "function" ? WeakMap : Map;
  function Td(t, n, o) {
    ((o = Pn(-1, o)), (o.tag = 3), (o.payload = { element: null }));
    var a = n.value;
    return (
      (o.callback = function () {
        (gl || ((gl = !0), (Ba = a)), ba(t, n));
      }),
      o
    );
  }
  function Rd(t, n, o) {
    ((o = Pn(-1, o)), (o.tag = 3));
    var a = t.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var d = n.value;
      ((o.payload = function () {
        return a(d);
      }),
        (o.callback = function () {
          ba(t, n);
        }));
    }
    var p = t.stateNode;
    return (
      p !== null &&
        typeof p.componentDidCatch == "function" &&
        (o.callback = function () {
          (ba(t, n),
            typeof a != "function" && (Kn === null ? (Kn = new Set([this])) : Kn.add(this)));
          var w = n.stack;
          this.componentDidCatch(n.value, { componentStack: w !== null ? w : "" });
        }),
      o
    );
  }
  function Nd(t, n, o) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new ax();
      var d = new Set();
      a.set(n, d);
    } else ((d = a.get(n)), d === void 0 && ((d = new Set()), a.set(n, d)));
    d.has(o) || (d.add(o), (t = kx.bind(null, t, n, o)), n.then(t, t));
  }
  function _d(t) {
    do {
      var n;
      if (
        ((n = t.tag === 13) &&
          ((n = t.memoizedState), (n = n !== null ? n.dehydrated !== null : !0)),
        n)
      )
        return t;
      t = t.return;
    } while (t !== null);
    return null;
  }
  function Ld(t, n, o, a, d) {
    return (t.mode & 1) === 0
      ? (t === n
          ? (t.flags |= 65536)
          : ((t.flags |= 128),
            (o.flags |= 131072),
            (o.flags &= -52805),
            o.tag === 1 &&
              (o.alternate === null ? (o.tag = 17) : ((n = Pn(-1, 1)), (n.tag = 2), Qn(o, n, 1))),
            (o.lanes |= 1)),
        t)
      : ((t.flags |= 65536), (t.lanes = d), t);
  }
  var ux = F.ReactCurrentOwner,
    Ct = !1;
  function yt(t, n, o, a) {
    n.child = t === null ? Xf(n, null, o, a) : Gr(n, t.child, o, a);
  }
  function Ad(t, n, o, a, d) {
    o = o.render;
    var p = n.ref;
    return (
      Zr(n, d),
      (a = ga(t, n, o, a, p, d)),
      (o = ya()),
      t !== null && !Ct
        ? ((n.updateQueue = t.updateQueue), (n.flags &= -2053), (t.lanes &= ~d), Tn(t, n, d))
        : ($e && o && Js(n), (n.flags |= 1), yt(t, n, a, d), n.child)
    );
  }
  function Od(t, n, o, a, d) {
    if (t === null) {
      var p = o.type;
      return typeof p == "function" &&
        !qa(p) &&
        p.defaultProps === void 0 &&
        o.compare === null &&
        o.defaultProps === void 0
        ? ((n.tag = 15), (n.type = p), Id(t, n, p, a, d))
        : ((t = kl(o.type, null, a, n, n.mode, d)), (t.ref = n.ref), (t.return = n), (n.child = t));
    }
    if (((p = t.child), (t.lanes & d) === 0)) {
      var w = p.memoizedProps;
      if (((o = o.compare), (o = o !== null ? o : Ii), o(w, a) && t.ref === n.ref))
        return Tn(t, n, d);
    }
    return ((n.flags |= 1), (t = Zn(p, a)), (t.ref = n.ref), (t.return = n), (n.child = t));
  }
  function Id(t, n, o, a, d) {
    if (t !== null) {
      var p = t.memoizedProps;
      if (Ii(p, a) && t.ref === n.ref)
        if (((Ct = !1), (n.pendingProps = a = p), (t.lanes & d) !== 0))
          (t.flags & 131072) !== 0 && (Ct = !0);
        else return ((n.lanes = t.lanes), Tn(t, n, d));
    }
    return Pa(t, n, o, a, d);
  }
  function Md(t, n, o) {
    var a = n.pendingProps,
      d = a.children,
      p = t !== null ? t.memoizedState : null;
    if (a.mode === "hidden")
      if ((n.mode & 1) === 0)
        ((n.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
          je(ni, jt),
          (jt |= o));
      else {
        if ((o & 1073741824) === 0)
          return (
            (t = p !== null ? p.baseLanes | o : o),
            (n.lanes = n.childLanes = 1073741824),
            (n.memoizedState = { baseLanes: t, cachePool: null, transitions: null }),
            (n.updateQueue = null),
            je(ni, jt),
            (jt |= t),
            null
          );
        ((n.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
          (a = p !== null ? p.baseLanes : o),
          je(ni, jt),
          (jt |= a));
      }
    else
      (p !== null ? ((a = p.baseLanes | o), (n.memoizedState = null)) : (a = o),
        je(ni, jt),
        (jt |= a));
    return (yt(t, n, d, o), n.child);
  }
  function Dd(t, n) {
    var o = n.ref;
    ((t === null && o !== null) || (t !== null && t.ref !== o)) &&
      ((n.flags |= 512), (n.flags |= 2097152));
  }
  function Pa(t, n, o, a, d) {
    var p = kt(o) ? yr : dt.current;
    return (
      (p = Qr(n, p)),
      Zr(n, d),
      (o = ga(t, n, o, a, p, d)),
      (a = ya()),
      t !== null && !Ct
        ? ((n.updateQueue = t.updateQueue), (n.flags &= -2053), (t.lanes &= ~d), Tn(t, n, d))
        : ($e && a && Js(n), (n.flags |= 1), yt(t, n, o, d), n.child)
    );
  }
  function jd(t, n, o, a, d) {
    if (kt(o)) {
      var p = !0;
      qo(n);
    } else p = !1;
    if ((Zr(n, d), n.stateNode === null)) (fl(t, n), bd(n, o, a), Ca(n, o, a, d), (a = !0));
    else if (t === null) {
      var w = n.stateNode,
        T = n.memoizedProps;
      w.props = T;
      var L = w.context,
        B = o.contextType;
      typeof B == "object" && B !== null
        ? (B = Wt(B))
        : ((B = kt(o) ? yr : dt.current), (B = Qr(n, B)));
      var X = o.getDerivedStateFromProps,
        Z = typeof X == "function" || typeof w.getSnapshotBeforeUpdate == "function";
      (Z ||
        (typeof w.UNSAFE_componentWillReceiveProps != "function" &&
          typeof w.componentWillReceiveProps != "function") ||
        ((T !== a || L !== B) && Pd(n, w, a, B)),
        (Wn = !1));
      var G = n.memoizedState;
      ((w.state = G),
        nl(n, a, w, d),
        (L = n.memoizedState),
        T !== a || G !== L || St.current || Wn
          ? (typeof X == "function" && (ka(n, o, X, a), (L = n.memoizedState)),
            (T = Wn || Ed(n, o, T, a, G, L, B))
              ? (Z ||
                  (typeof w.UNSAFE_componentWillMount != "function" &&
                    typeof w.componentWillMount != "function") ||
                  (typeof w.componentWillMount == "function" && w.componentWillMount(),
                  typeof w.UNSAFE_componentWillMount == "function" &&
                    w.UNSAFE_componentWillMount()),
                typeof w.componentDidMount == "function" && (n.flags |= 4194308))
              : (typeof w.componentDidMount == "function" && (n.flags |= 4194308),
                (n.memoizedProps = a),
                (n.memoizedState = L)),
            (w.props = a),
            (w.state = L),
            (w.context = B),
            (a = T))
          : (typeof w.componentDidMount == "function" && (n.flags |= 4194308), (a = !1)));
    } else {
      ((w = n.stateNode),
        Jf(t, n),
        (T = n.memoizedProps),
        (B = n.type === n.elementType ? T : en(n.type, T)),
        (w.props = B),
        (Z = n.pendingProps),
        (G = w.context),
        (L = o.contextType),
        typeof L == "object" && L !== null
          ? (L = Wt(L))
          : ((L = kt(o) ? yr : dt.current), (L = Qr(n, L))));
      var ue = o.getDerivedStateFromProps;
      ((X = typeof ue == "function" || typeof w.getSnapshotBeforeUpdate == "function") ||
        (typeof w.UNSAFE_componentWillReceiveProps != "function" &&
          typeof w.componentWillReceiveProps != "function") ||
        ((T !== Z || G !== L) && Pd(n, w, a, L)),
        (Wn = !1),
        (G = n.memoizedState),
        (w.state = G),
        nl(n, a, w, d));
      var fe = n.memoizedState;
      T !== Z || G !== fe || St.current || Wn
        ? (typeof ue == "function" && (ka(n, o, ue, a), (fe = n.memoizedState)),
          (B = Wn || Ed(n, o, B, a, G, fe, L) || !1)
            ? (X ||
                (typeof w.UNSAFE_componentWillUpdate != "function" &&
                  typeof w.componentWillUpdate != "function") ||
                (typeof w.componentWillUpdate == "function" && w.componentWillUpdate(a, fe, L),
                typeof w.UNSAFE_componentWillUpdate == "function" &&
                  w.UNSAFE_componentWillUpdate(a, fe, L)),
              typeof w.componentDidUpdate == "function" && (n.flags |= 4),
              typeof w.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024))
            : (typeof w.componentDidUpdate != "function" ||
                (T === t.memoizedProps && G === t.memoizedState) ||
                (n.flags |= 4),
              typeof w.getSnapshotBeforeUpdate != "function" ||
                (T === t.memoizedProps && G === t.memoizedState) ||
                (n.flags |= 1024),
              (n.memoizedProps = a),
              (n.memoizedState = fe)),
          (w.props = a),
          (w.state = fe),
          (w.context = L),
          (a = B))
        : (typeof w.componentDidUpdate != "function" ||
            (T === t.memoizedProps && G === t.memoizedState) ||
            (n.flags |= 4),
          typeof w.getSnapshotBeforeUpdate != "function" ||
            (T === t.memoizedProps && G === t.memoizedState) ||
            (n.flags |= 1024),
          (a = !1));
    }
    return Ta(t, n, o, a, p, d);
  }
  function Ta(t, n, o, a, d, p) {
    Dd(t, n);
    var w = (n.flags & 128) !== 0;
    if (!a && !w) return (d && Vf(n, o, !1), Tn(t, n, p));
    ((a = n.stateNode), (ux.current = n));
    var T = w && typeof o.getDerivedStateFromError != "function" ? null : a.render();
    return (
      (n.flags |= 1),
      t !== null && w
        ? ((n.child = Gr(n, t.child, null, p)), (n.child = Gr(n, null, T, p)))
        : yt(t, n, T, p),
      (n.memoizedState = a.state),
      d && Vf(n, o, !0),
      n.child
    );
  }
  function zd(t) {
    var n = t.stateNode;
    (n.pendingContext
      ? Bf(t, n.pendingContext, n.pendingContext !== n.context)
      : n.context && Bf(t, n.context, !1),
      ca(t, n.containerInfo));
  }
  function Fd(t, n, o, a, d) {
    return (Yr(), ra(d), (n.flags |= 256), yt(t, n, o, a), n.child);
  }
  var Ra = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Na(t) {
    return { baseLanes: t, cachePool: null, transitions: null };
  }
  function Bd(t, n, o) {
    var a = n.pendingProps,
      d = Qe.current,
      p = !1,
      w = (n.flags & 128) !== 0,
      T;
    if (
      ((T = w) || (T = t !== null && t.memoizedState === null ? !1 : (d & 2) !== 0),
      T ? ((p = !0), (n.flags &= -129)) : (t === null || t.memoizedState !== null) && (d |= 1),
      je(Qe, d & 1),
      t === null)
    )
      return (
        na(n),
        (t = n.memoizedState),
        t !== null && ((t = t.dehydrated), t !== null)
          ? ((n.mode & 1) === 0
              ? (n.lanes = 1)
              : t.data === "$!"
                ? (n.lanes = 8)
                : (n.lanes = 1073741824),
            null)
          : ((w = a.children),
            (t = a.fallback),
            p
              ? ((a = n.mode),
                (p = n.child),
                (w = { mode: "hidden", children: w }),
                (a & 1) === 0 && p !== null
                  ? ((p.childLanes = 0), (p.pendingProps = w))
                  : (p = Cl(w, a, 0, null)),
                (t = Tr(t, a, o, null)),
                (p.return = n),
                (t.return = n),
                (p.sibling = t),
                (n.child = p),
                (n.child.memoizedState = Na(o)),
                (n.memoizedState = Ra),
                t)
              : _a(n, w))
      );
    if (((d = t.memoizedState), d !== null && ((T = d.dehydrated), T !== null)))
      return cx(t, n, w, a, T, d, o);
    if (p) {
      ((p = a.fallback), (w = n.mode), (d = t.child), (T = d.sibling));
      var L = { mode: "hidden", children: a.children };
      return (
        (w & 1) === 0 && n.child !== d
          ? ((a = n.child), (a.childLanes = 0), (a.pendingProps = L), (n.deletions = null))
          : ((a = Zn(d, L)), (a.subtreeFlags = d.subtreeFlags & 14680064)),
        T !== null ? (p = Zn(T, p)) : ((p = Tr(p, w, o, null)), (p.flags |= 2)),
        (p.return = n),
        (a.return = n),
        (a.sibling = p),
        (n.child = a),
        (a = p),
        (p = n.child),
        (w = t.child.memoizedState),
        (w =
          w === null
            ? Na(o)
            : { baseLanes: w.baseLanes | o, cachePool: null, transitions: w.transitions }),
        (p.memoizedState = w),
        (p.childLanes = t.childLanes & ~o),
        (n.memoizedState = Ra),
        a
      );
    }
    return (
      (p = t.child),
      (t = p.sibling),
      (a = Zn(p, { mode: "visible", children: a.children })),
      (n.mode & 1) === 0 && (a.lanes = o),
      (a.return = n),
      (a.sibling = null),
      t !== null &&
        ((o = n.deletions), o === null ? ((n.deletions = [t]), (n.flags |= 16)) : o.push(t)),
      (n.child = a),
      (n.memoizedState = null),
      a
    );
  }
  function _a(t, n) {
    return (
      (n = Cl({ mode: "visible", children: n }, t.mode, 0, null)),
      (n.return = t),
      (t.child = n)
    );
  }
  function cl(t, n, o, a) {
    return (
      a !== null && ra(a),
      Gr(n, t.child, null, o),
      (t = _a(n, n.pendingProps.children)),
      (t.flags |= 2),
      (n.memoizedState = null),
      t
    );
  }
  function cx(t, n, o, a, d, p, w) {
    if (o)
      return n.flags & 256
        ? ((n.flags &= -257), (a = Ea(Error(i(422)))), cl(t, n, w, a))
        : n.memoizedState !== null
          ? ((n.child = t.child), (n.flags |= 128), null)
          : ((p = a.fallback),
            (d = n.mode),
            (a = Cl({ mode: "visible", children: a.children }, d, 0, null)),
            (p = Tr(p, d, w, null)),
            (p.flags |= 2),
            (a.return = n),
            (p.return = n),
            (a.sibling = p),
            (n.child = a),
            (n.mode & 1) !== 0 && Gr(n, t.child, null, w),
            (n.child.memoizedState = Na(w)),
            (n.memoizedState = Ra),
            p);
    if ((n.mode & 1) === 0) return cl(t, n, w, null);
    if (d.data === "$!") {
      if (((a = d.nextSibling && d.nextSibling.dataset), a)) var T = a.dgst;
      return ((a = T), (p = Error(i(419))), (a = Ea(p, a, void 0)), cl(t, n, w, a));
    }
    if (((T = (w & t.childLanes) !== 0), Ct || T)) {
      if (((a = lt), a !== null)) {
        switch (w & -w) {
          case 4:
            d = 2;
            break;
          case 16:
            d = 8;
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
            d = 32;
            break;
          case 536870912:
            d = 268435456;
            break;
          default:
            d = 0;
        }
        ((d = (d & (a.suspendedLanes | w)) !== 0 ? 0 : d),
          d !== 0 && d !== p.retryLane && ((p.retryLane = d), bn(t, d), rn(a, t, d, -1)));
      }
      return (Qa(), (a = Ea(Error(i(421)))), cl(t, n, w, a));
    }
    return d.data === "$?"
      ? ((n.flags |= 128), (n.child = t.child), (n = Cx.bind(null, t)), (d._reactRetry = n), null)
      : ((t = p.treeContext),
        (Dt = Un(d.nextSibling)),
        (Mt = n),
        ($e = !0),
        (Jt = null),
        t !== null &&
          ((Ht[$t++] = Cn),
          (Ht[$t++] = En),
          (Ht[$t++] = vr),
          (Cn = t.id),
          (En = t.overflow),
          (vr = n)),
        (n = _a(n, a.children)),
        (n.flags |= 4096),
        n);
  }
  function Ud(t, n, o) {
    t.lanes |= n;
    var a = t.alternate;
    (a !== null && (a.lanes |= n), sa(t.return, n, o));
  }
  function La(t, n, o, a, d) {
    var p = t.memoizedState;
    p === null
      ? (t.memoizedState = {
          isBackwards: n,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: o,
          tailMode: d,
        })
      : ((p.isBackwards = n),
        (p.rendering = null),
        (p.renderingStartTime = 0),
        (p.last = a),
        (p.tail = o),
        (p.tailMode = d));
  }
  function Vd(t, n, o) {
    var a = n.pendingProps,
      d = a.revealOrder,
      p = a.tail;
    if ((yt(t, n, a.children, o), (a = Qe.current), (a & 2) !== 0))
      ((a = (a & 1) | 2), (n.flags |= 128));
    else {
      if (t !== null && (t.flags & 128) !== 0)
        e: for (t = n.child; t !== null; ) {
          if (t.tag === 13) t.memoizedState !== null && Ud(t, o, n);
          else if (t.tag === 19) Ud(t, o, n);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === n) break e;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === n) break e;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      a &= 1;
    }
    if ((je(Qe, a), (n.mode & 1) === 0)) n.memoizedState = null;
    else
      switch (d) {
        case "forwards":
          for (o = n.child, d = null; o !== null; )
            ((t = o.alternate), t !== null && rl(t) === null && (d = o), (o = o.sibling));
          ((o = d),
            o === null ? ((d = n.child), (n.child = null)) : ((d = o.sibling), (o.sibling = null)),
            La(n, !1, d, o, p));
          break;
        case "backwards":
          for (o = null, d = n.child, n.child = null; d !== null; ) {
            if (((t = d.alternate), t !== null && rl(t) === null)) {
              n.child = d;
              break;
            }
            ((t = d.sibling), (d.sibling = o), (o = d), (d = t));
          }
          La(n, !0, o, null, p);
          break;
        case "together":
          La(n, !1, null, null, void 0);
          break;
        default:
          n.memoizedState = null;
      }
    return n.child;
  }
  function fl(t, n) {
    (n.mode & 1) === 0 &&
      t !== null &&
      ((t.alternate = null), (n.alternate = null), (n.flags |= 2));
  }
  function Tn(t, n, o) {
    if (
      (t !== null && (n.dependencies = t.dependencies), (Cr |= n.lanes), (o & n.childLanes) === 0)
    )
      return null;
    if (t !== null && n.child !== t.child) throw Error(i(153));
    if (n.child !== null) {
      for (t = n.child, o = Zn(t, t.pendingProps), n.child = o, o.return = n; t.sibling !== null; )
        ((t = t.sibling), (o = o.sibling = Zn(t, t.pendingProps)), (o.return = n));
      o.sibling = null;
    }
    return n.child;
  }
  function fx(t, n, o) {
    switch (n.tag) {
      case 3:
        (zd(n), Yr());
        break;
      case 5:
        nd(n);
        break;
      case 1:
        kt(n.type) && qo(n);
        break;
      case 4:
        ca(n, n.stateNode.containerInfo);
        break;
      case 10:
        var a = n.type._context,
          d = n.memoizedProps.value;
        (je(Jo, a._currentValue), (a._currentValue = d));
        break;
      case 13:
        if (((a = n.memoizedState), a !== null))
          return a.dehydrated !== null
            ? (je(Qe, Qe.current & 1), (n.flags |= 128), null)
            : (o & n.child.childLanes) !== 0
              ? Bd(t, n, o)
              : (je(Qe, Qe.current & 1), (t = Tn(t, n, o)), t !== null ? t.sibling : null);
        je(Qe, Qe.current & 1);
        break;
      case 19:
        if (((a = (o & n.childLanes) !== 0), (t.flags & 128) !== 0)) {
          if (a) return Vd(t, n, o);
          n.flags |= 128;
        }
        if (
          ((d = n.memoizedState),
          d !== null && ((d.rendering = null), (d.tail = null), (d.lastEffect = null)),
          je(Qe, Qe.current),
          a)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((n.lanes = 0), Md(t, n, o));
    }
    return Tn(t, n, o);
  }
  var Hd, Aa, $d, Wd;
  ((Hd = function (t, n) {
    for (var o = n.child; o !== null; ) {
      if (o.tag === 5 || o.tag === 6) t.appendChild(o.stateNode);
      else if (o.tag !== 4 && o.child !== null) {
        ((o.child.return = o), (o = o.child));
        continue;
      }
      if (o === n) break;
      for (; o.sibling === null; ) {
        if (o.return === null || o.return === n) return;
        o = o.return;
      }
      ((o.sibling.return = o.return), (o = o.sibling));
    }
  }),
    (Aa = function () {}),
    ($d = function (t, n, o, a) {
      var d = t.memoizedProps;
      if (d !== a) {
        ((t = n.stateNode), Sr(fn.current));
        var p = null;
        switch (o) {
          case "input":
            ((d = ur(t, d)), (a = ur(t, a)), (p = []));
            break;
          case "select":
            ((d = k({}, d, { value: void 0 })), (a = k({}, a, { value: void 0 })), (p = []));
            break;
          case "textarea":
            ((d = dr(t, d)), (a = dr(t, a)), (p = []));
            break;
          default:
            typeof d.onClick != "function" && typeof a.onClick == "function" && (t.onclick = $o);
        }
        De(o, a);
        var w;
        o = null;
        for (B in d)
          if (!a.hasOwnProperty(B) && d.hasOwnProperty(B) && d[B] != null)
            if (B === "style") {
              var T = d[B];
              for (w in T) T.hasOwnProperty(w) && (o || (o = {}), (o[w] = ""));
            } else
              B !== "dangerouslySetInnerHTML" &&
                B !== "children" &&
                B !== "suppressContentEditableWarning" &&
                B !== "suppressHydrationWarning" &&
                B !== "autoFocus" &&
                (s.hasOwnProperty(B) ? p || (p = []) : (p = p || []).push(B, null));
        for (B in a) {
          var L = a[B];
          if (((T = d?.[B]), a.hasOwnProperty(B) && L !== T && (L != null || T != null)))
            if (B === "style")
              if (T) {
                for (w in T)
                  !T.hasOwnProperty(w) ||
                    (L && L.hasOwnProperty(w)) ||
                    (o || (o = {}), (o[w] = ""));
                for (w in L) L.hasOwnProperty(w) && T[w] !== L[w] && (o || (o = {}), (o[w] = L[w]));
              } else (o || (p || (p = []), p.push(B, o)), (o = L));
            else
              B === "dangerouslySetInnerHTML"
                ? ((L = L ? L.__html : void 0),
                  (T = T ? T.__html : void 0),
                  L != null && T !== L && (p = p || []).push(B, L))
                : B === "children"
                  ? (typeof L != "string" && typeof L != "number") || (p = p || []).push(B, "" + L)
                  : B !== "suppressContentEditableWarning" &&
                    B !== "suppressHydrationWarning" &&
                    (s.hasOwnProperty(B)
                      ? (L != null && B === "onScroll" && Be("scroll", t), p || T === L || (p = []))
                      : (p = p || []).push(B, L));
        }
        o && (p = p || []).push("style", o);
        var B = p;
        (n.updateQueue = B) && (n.flags |= 4);
      }
    }),
    (Wd = function (t, n, o, a) {
      o !== a && (n.flags |= 4);
    }));
  function Yi(t, n) {
    if (!$e)
      switch (t.tailMode) {
        case "hidden":
          n = t.tail;
          for (var o = null; n !== null; ) (n.alternate !== null && (o = n), (n = n.sibling));
          o === null ? (t.tail = null) : (o.sibling = null);
          break;
        case "collapsed":
          o = t.tail;
          for (var a = null; o !== null; ) (o.alternate !== null && (a = o), (o = o.sibling));
          a === null
            ? n || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function ht(t) {
    var n = t.alternate !== null && t.alternate.child === t.child,
      o = 0,
      a = 0;
    if (n)
      for (var d = t.child; d !== null; )
        ((o |= d.lanes | d.childLanes),
          (a |= d.subtreeFlags & 14680064),
          (a |= d.flags & 14680064),
          (d.return = t),
          (d = d.sibling));
    else
      for (d = t.child; d !== null; )
        ((o |= d.lanes | d.childLanes),
          (a |= d.subtreeFlags),
          (a |= d.flags),
          (d.return = t),
          (d = d.sibling));
    return ((t.subtreeFlags |= a), (t.childLanes = o), n);
  }
  function dx(t, n, o) {
    var a = n.pendingProps;
    switch ((ea(n), n.tag)) {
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
        return (ht(n), null);
      case 1:
        return (kt(n.type) && Qo(), ht(n), null);
      case 3:
        return (
          (a = n.stateNode),
          Jr(),
          Ue(St),
          Ue(dt),
          pa(),
          a.pendingContext && ((a.context = a.pendingContext), (a.pendingContext = null)),
          (t === null || t.child === null) &&
            (Xo(n)
              ? (n.flags |= 4)
              : t === null ||
                (t.memoizedState.isDehydrated && (n.flags & 256) === 0) ||
                ((n.flags |= 1024), Jt !== null && (Ha(Jt), (Jt = null)))),
          Aa(t, n),
          ht(n),
          null
        );
      case 5:
        fa(n);
        var d = Sr($i.current);
        if (((o = n.type), t !== null && n.stateNode != null))
          ($d(t, n, o, a, d), t.ref !== n.ref && ((n.flags |= 512), (n.flags |= 2097152)));
        else {
          if (!a) {
            if (n.stateNode === null) throw Error(i(166));
            return (ht(n), null);
          }
          if (((t = Sr(fn.current)), Xo(n))) {
            ((a = n.stateNode), (o = n.type));
            var p = n.memoizedProps;
            switch (((a[cn] = n), (a[Fi] = p), (t = (n.mode & 1) !== 0), o)) {
              case "dialog":
                (Be("cancel", a), Be("close", a));
                break;
              case "iframe":
              case "object":
              case "embed":
                Be("load", a);
                break;
              case "video":
              case "audio":
                for (d = 0; d < Di.length; d++) Be(Di[d], a);
                break;
              case "source":
                Be("error", a);
                break;
              case "img":
              case "image":
              case "link":
                (Be("error", a), Be("load", a));
                break;
              case "details":
                Be("toggle", a);
                break;
              case "input":
                (cr(a, p), Be("invalid", a));
                break;
              case "select":
                ((a._wrapperState = { wasMultiple: !!p.multiple }), Be("invalid", a));
                break;
              case "textarea":
                (Ar(a, p), Be("invalid", a));
            }
            (De(o, p), (d = null));
            for (var w in p)
              if (p.hasOwnProperty(w)) {
                var T = p[w];
                w === "children"
                  ? typeof T == "string"
                    ? a.textContent !== T &&
                      (p.suppressHydrationWarning !== !0 && Ho(a.textContent, T, t),
                      (d = ["children", T]))
                    : typeof T == "number" &&
                      a.textContent !== "" + T &&
                      (p.suppressHydrationWarning !== !0 && Ho(a.textContent, T, t),
                      (d = ["children", "" + T]))
                  : s.hasOwnProperty(w) && T != null && w === "onScroll" && Be("scroll", a);
              }
            switch (o) {
              case "input":
                (Lt(a), fr(a, p, !0));
                break;
              case "textarea":
                (Lt(a), Ir(a));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof p.onClick == "function" && (a.onclick = $o);
            }
            ((a = d), (n.updateQueue = a), a !== null && (n.flags |= 4));
          } else {
            ((w = d.nodeType === 9 ? d : d.ownerDocument),
              t === "http://www.w3.org/1999/xhtml" && (t = _(o)),
              t === "http://www.w3.org/1999/xhtml"
                ? o === "script"
                  ? ((t = w.createElement("div")),
                    (t.innerHTML = "<script><\/script>"),
                    (t = t.removeChild(t.firstChild)))
                  : typeof a.is == "string"
                    ? (t = w.createElement(o, { is: a.is }))
                    : ((t = w.createElement(o)),
                      o === "select" &&
                        ((w = t), a.multiple ? (w.multiple = !0) : a.size && (w.size = a.size)))
                : (t = w.createElementNS(t, o)),
              (t[cn] = n),
              (t[Fi] = a),
              Hd(t, n, !1, !1),
              (n.stateNode = t));
            e: {
              switch (((w = at(o, a)), o)) {
                case "dialog":
                  (Be("cancel", t), Be("close", t), (d = a));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (Be("load", t), (d = a));
                  break;
                case "video":
                case "audio":
                  for (d = 0; d < Di.length; d++) Be(Di[d], t);
                  d = a;
                  break;
                case "source":
                  (Be("error", t), (d = a));
                  break;
                case "img":
                case "image":
                case "link":
                  (Be("error", t), Be("load", t), (d = a));
                  break;
                case "details":
                  (Be("toggle", t), (d = a));
                  break;
                case "input":
                  (cr(t, a), (d = ur(t, a)), Be("invalid", t));
                  break;
                case "option":
                  d = a;
                  break;
                case "select":
                  ((t._wrapperState = { wasMultiple: !!a.multiple }),
                    (d = k({}, a, { value: void 0 })),
                    Be("invalid", t));
                  break;
                case "textarea":
                  (Ar(t, a), (d = dr(t, a)), Be("invalid", t));
                  break;
                default:
                  d = a;
              }
              (De(o, d), (T = d));
              for (p in T)
                if (T.hasOwnProperty(p)) {
                  var L = T[p];
                  p === "style"
                    ? We(t, L)
                    : p === "dangerouslySetInnerHTML"
                      ? ((L = L ? L.__html : void 0), L != null && me(t, L))
                      : p === "children"
                        ? typeof L == "string"
                          ? (o !== "textarea" || L !== "") && ye(t, L)
                          : typeof L == "number" && ye(t, "" + L)
                        : p !== "suppressContentEditableWarning" &&
                          p !== "suppressHydrationWarning" &&
                          p !== "autoFocus" &&
                          (s.hasOwnProperty(p)
                            ? L != null && p === "onScroll" && Be("scroll", t)
                            : L != null && M(t, p, L, w));
                }
              switch (o) {
                case "input":
                  (Lt(t), fr(t, a, !1));
                  break;
                case "textarea":
                  (Lt(t), Ir(t));
                  break;
                case "option":
                  a.value != null && t.setAttribute("value", "" + Ce(a.value));
                  break;
                case "select":
                  ((t.multiple = !!a.multiple),
                    (p = a.value),
                    p != null
                      ? an(t, !!a.multiple, p, !1)
                      : a.defaultValue != null && an(t, !!a.multiple, a.defaultValue, !0));
                  break;
                default:
                  typeof d.onClick == "function" && (t.onclick = $o);
              }
              switch (o) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a = !!a.autoFocus;
                  break e;
                case "img":
                  a = !0;
                  break e;
                default:
                  a = !1;
              }
            }
            a && (n.flags |= 4);
          }
          n.ref !== null && ((n.flags |= 512), (n.flags |= 2097152));
        }
        return (ht(n), null);
      case 6:
        if (t && n.stateNode != null) Wd(t, n, t.memoizedProps, a);
        else {
          if (typeof a != "string" && n.stateNode === null) throw Error(i(166));
          if (((o = Sr($i.current)), Sr(fn.current), Xo(n))) {
            if (
              ((a = n.stateNode),
              (o = n.memoizedProps),
              (a[cn] = n),
              (p = a.nodeValue !== o) && ((t = Mt), t !== null))
            )
              switch (t.tag) {
                case 3:
                  Ho(a.nodeValue, o, (t.mode & 1) !== 0);
                  break;
                case 5:
                  t.memoizedProps.suppressHydrationWarning !== !0 &&
                    Ho(a.nodeValue, o, (t.mode & 1) !== 0);
              }
            p && (n.flags |= 4);
          } else
            ((a = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(a)),
              (a[cn] = n),
              (n.stateNode = a));
        }
        return (ht(n), null);
      case 13:
        if (
          (Ue(Qe),
          (a = n.memoizedState),
          t === null || (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if ($e && Dt !== null && (n.mode & 1) !== 0 && (n.flags & 128) === 0)
            (Kf(), Yr(), (n.flags |= 98560), (p = !1));
          else if (((p = Xo(n)), a !== null && a.dehydrated !== null)) {
            if (t === null) {
              if (!p) throw Error(i(318));
              if (((p = n.memoizedState), (p = p !== null ? p.dehydrated : null), !p))
                throw Error(i(317));
              p[cn] = n;
            } else (Yr(), (n.flags & 128) === 0 && (n.memoizedState = null), (n.flags |= 4));
            (ht(n), (p = !1));
          } else (Jt !== null && (Ha(Jt), (Jt = null)), (p = !0));
          if (!p) return n.flags & 65536 ? n : null;
        }
        return (n.flags & 128) !== 0
          ? ((n.lanes = o), n)
          : ((a = a !== null),
            a !== (t !== null && t.memoizedState !== null) &&
              a &&
              ((n.child.flags |= 8192),
              (n.mode & 1) !== 0 &&
                (t === null || (Qe.current & 1) !== 0 ? tt === 0 && (tt = 3) : Qa())),
            n.updateQueue !== null && (n.flags |= 4),
            ht(n),
            null);
      case 4:
        return (Jr(), Aa(t, n), t === null && ji(n.stateNode.containerInfo), ht(n), null);
      case 10:
        return (la(n.type._context), ht(n), null);
      case 17:
        return (kt(n.type) && Qo(), ht(n), null);
      case 19:
        if ((Ue(Qe), (p = n.memoizedState), p === null)) return (ht(n), null);
        if (((a = (n.flags & 128) !== 0), (w = p.rendering), w === null))
          if (a) Yi(p, !1);
          else {
            if (tt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = n.child; t !== null; ) {
                if (((w = rl(t)), w !== null)) {
                  for (
                    n.flags |= 128,
                      Yi(p, !1),
                      a = w.updateQueue,
                      a !== null && ((n.updateQueue = a), (n.flags |= 4)),
                      n.subtreeFlags = 0,
                      a = o,
                      o = n.child;
                    o !== null;
                  )
                    ((p = o),
                      (t = a),
                      (p.flags &= 14680066),
                      (w = p.alternate),
                      w === null
                        ? ((p.childLanes = 0),
                          (p.lanes = t),
                          (p.child = null),
                          (p.subtreeFlags = 0),
                          (p.memoizedProps = null),
                          (p.memoizedState = null),
                          (p.updateQueue = null),
                          (p.dependencies = null),
                          (p.stateNode = null))
                        : ((p.childLanes = w.childLanes),
                          (p.lanes = w.lanes),
                          (p.child = w.child),
                          (p.subtreeFlags = 0),
                          (p.deletions = null),
                          (p.memoizedProps = w.memoizedProps),
                          (p.memoizedState = w.memoizedState),
                          (p.updateQueue = w.updateQueue),
                          (p.type = w.type),
                          (t = w.dependencies),
                          (p.dependencies =
                            t === null ? null : { lanes: t.lanes, firstContext: t.firstContext })),
                      (o = o.sibling));
                  return (je(Qe, (Qe.current & 1) | 2), n.child);
                }
                t = t.sibling;
              }
            p.tail !== null &&
              Ye() > ri &&
              ((n.flags |= 128), (a = !0), Yi(p, !1), (n.lanes = 4194304));
          }
        else {
          if (!a)
            if (((t = rl(w)), t !== null)) {
              if (
                ((n.flags |= 128),
                (a = !0),
                (o = t.updateQueue),
                o !== null && ((n.updateQueue = o), (n.flags |= 4)),
                Yi(p, !0),
                p.tail === null && p.tailMode === "hidden" && !w.alternate && !$e)
              )
                return (ht(n), null);
            } else
              2 * Ye() - p.renderingStartTime > ri &&
                o !== 1073741824 &&
                ((n.flags |= 128), (a = !0), Yi(p, !1), (n.lanes = 4194304));
          p.isBackwards
            ? ((w.sibling = n.child), (n.child = w))
            : ((o = p.last), o !== null ? (o.sibling = w) : (n.child = w), (p.last = w));
        }
        return p.tail !== null
          ? ((n = p.tail),
            (p.rendering = n),
            (p.tail = n.sibling),
            (p.renderingStartTime = Ye()),
            (n.sibling = null),
            (o = Qe.current),
            je(Qe, a ? (o & 1) | 2 : o & 1),
            n)
          : (ht(n), null);
      case 22:
      case 23:
        return (
          Wa(),
          (a = n.memoizedState !== null),
          t !== null && (t.memoizedState !== null) !== a && (n.flags |= 8192),
          a && (n.mode & 1) !== 0
            ? (jt & 1073741824) !== 0 && (ht(n), n.subtreeFlags & 6 && (n.flags |= 8192))
            : ht(n),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(i(156, n.tag));
  }
  function px(t, n) {
    switch ((ea(n), n.tag)) {
      case 1:
        return (
          kt(n.type) && Qo(),
          (t = n.flags),
          t & 65536 ? ((n.flags = (t & -65537) | 128), n) : null
        );
      case 3:
        return (
          Jr(),
          Ue(St),
          Ue(dt),
          pa(),
          (t = n.flags),
          (t & 65536) !== 0 && (t & 128) === 0 ? ((n.flags = (t & -65537) | 128), n) : null
        );
      case 5:
        return (fa(n), null);
      case 13:
        if ((Ue(Qe), (t = n.memoizedState), t !== null && t.dehydrated !== null)) {
          if (n.alternate === null) throw Error(i(340));
          Yr();
        }
        return ((t = n.flags), t & 65536 ? ((n.flags = (t & -65537) | 128), n) : null);
      case 19:
        return (Ue(Qe), null);
      case 4:
        return (Jr(), null);
      case 10:
        return (la(n.type._context), null);
      case 22:
      case 23:
        return (Wa(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var dl = !1,
    mt = !1,
    hx = typeof WeakSet == "function" ? WeakSet : Set,
    ce = null;
  function ti(t, n) {
    var o = t.ref;
    if (o !== null)
      if (typeof o == "function")
        try {
          o(null);
        } catch (a) {
          Ke(t, n, a);
        }
      else o.current = null;
  }
  function Oa(t, n, o) {
    try {
      o();
    } catch (a) {
      Ke(t, n, a);
    }
  }
  var Qd = !1;
  function mx(t, n) {
    if (((Ws = Ao), (t = Ef()), js(t))) {
      if ("selectionStart" in t) var o = { start: t.selectionStart, end: t.selectionEnd };
      else
        e: {
          o = ((o = t.ownerDocument) && o.defaultView) || window;
          var a = o.getSelection && o.getSelection();
          if (a && a.rangeCount !== 0) {
            o = a.anchorNode;
            var d = a.anchorOffset,
              p = a.focusNode;
            a = a.focusOffset;
            try {
              (o.nodeType, p.nodeType);
            } catch {
              o = null;
              break e;
            }
            var w = 0,
              T = -1,
              L = -1,
              B = 0,
              X = 0,
              Z = t,
              G = null;
            t: for (;;) {
              for (
                var ue;
                Z !== o || (d !== 0 && Z.nodeType !== 3) || (T = w + d),
                  Z !== p || (a !== 0 && Z.nodeType !== 3) || (L = w + a),
                  Z.nodeType === 3 && (w += Z.nodeValue.length),
                  (ue = Z.firstChild) !== null;
              )
                ((G = Z), (Z = ue));
              for (;;) {
                if (Z === t) break t;
                if (
                  (G === o && ++B === d && (T = w),
                  G === p && ++X === a && (L = w),
                  (ue = Z.nextSibling) !== null)
                )
                  break;
                ((Z = G), (G = Z.parentNode));
              }
              Z = ue;
            }
            o = T === -1 || L === -1 ? null : { start: T, end: L };
          } else o = null;
        }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (Qs = { focusedElem: t, selectionRange: o }, Ao = !1, ce = n; ce !== null; )
      if (((n = ce), (t = n.child), (n.subtreeFlags & 1028) !== 0 && t !== null))
        ((t.return = n), (ce = t));
      else
        for (; ce !== null; ) {
          n = ce;
          try {
            var fe = n.alternate;
            if ((n.flags & 1024) !== 0)
              switch (n.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (fe !== null) {
                    var de = fe.memoizedProps,
                      Ge = fe.memoizedState,
                      D = n.stateNode,
                      O = D.getSnapshotBeforeUpdate(
                        n.elementType === n.type ? de : en(n.type, de),
                        Ge,
                      );
                    D.__reactInternalSnapshotBeforeUpdate = O;
                  }
                  break;
                case 3:
                  var z = n.stateNode.containerInfo;
                  z.nodeType === 1
                    ? (z.textContent = "")
                    : z.nodeType === 9 && z.documentElement && z.removeChild(z.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(i(163));
              }
          } catch (te) {
            Ke(n, n.return, te);
          }
          if (((t = n.sibling), t !== null)) {
            ((t.return = n.return), (ce = t));
            break;
          }
          ce = n.return;
        }
    return ((fe = Qd), (Qd = !1), fe);
  }
  function Gi(t, n, o) {
    var a = n.updateQueue;
    if (((a = a !== null ? a.lastEffect : null), a !== null)) {
      var d = (a = a.next);
      do {
        if ((d.tag & t) === t) {
          var p = d.destroy;
          ((d.destroy = void 0), p !== void 0 && Oa(n, o, p));
        }
        d = d.next;
      } while (d !== a);
    }
  }
  function pl(t, n) {
    if (((n = n.updateQueue), (n = n !== null ? n.lastEffect : null), n !== null)) {
      var o = (n = n.next);
      do {
        if ((o.tag & t) === t) {
          var a = o.create;
          o.destroy = a();
        }
        o = o.next;
      } while (o !== n);
    }
  }
  function Ia(t) {
    var n = t.ref;
    if (n !== null) {
      var o = t.stateNode;
      (t.tag, (t = o), typeof n == "function" ? n(t) : (n.current = t));
    }
  }
  function qd(t) {
    var n = t.alternate;
    (n !== null && ((t.alternate = null), qd(n)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 &&
        ((n = t.stateNode),
        n !== null && (delete n[cn], delete n[Fi], delete n[Gs], delete n[Xv], delete n[Zv])),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  function Kd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 4;
  }
  function Yd(t) {
    e: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || Kd(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (t.flags & 2 || t.child === null || t.tag === 4) continue e;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Ma(t, n, o) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((t = t.stateNode),
        n
          ? o.nodeType === 8
            ? o.parentNode.insertBefore(t, n)
            : o.insertBefore(t, n)
          : (o.nodeType === 8
              ? ((n = o.parentNode), n.insertBefore(t, o))
              : ((n = o), n.appendChild(t)),
            (o = o._reactRootContainer),
            o != null || n.onclick !== null || (n.onclick = $o)));
    else if (a !== 4 && ((t = t.child), t !== null))
      for (Ma(t, n, o), t = t.sibling; t !== null; ) (Ma(t, n, o), (t = t.sibling));
  }
  function Da(t, n, o) {
    var a = t.tag;
    if (a === 5 || a === 6) ((t = t.stateNode), n ? o.insertBefore(t, n) : o.appendChild(t));
    else if (a !== 4 && ((t = t.child), t !== null))
      for (Da(t, n, o), t = t.sibling; t !== null; ) (Da(t, n, o), (t = t.sibling));
  }
  var ut = null,
    tn = !1;
  function qn(t, n, o) {
    for (o = o.child; o !== null; ) (Gd(t, n, o), (o = o.sibling));
  }
  function Gd(t, n, o) {
    if (un && typeof un.onCommitFiberUnmount == "function")
      try {
        un.onCommitFiberUnmount(Po, o);
      } catch {}
    switch (o.tag) {
      case 5:
        mt || ti(o, n);
      case 6:
        var a = ut,
          d = tn;
        ((ut = null),
          qn(t, n, o),
          (ut = a),
          (tn = d),
          ut !== null &&
            (tn
              ? ((t = ut),
                (o = o.stateNode),
                t.nodeType === 8 ? t.parentNode.removeChild(o) : t.removeChild(o))
              : ut.removeChild(o.stateNode)));
        break;
      case 18:
        ut !== null &&
          (tn
            ? ((t = ut),
              (o = o.stateNode),
              t.nodeType === 8 ? Ys(t.parentNode, o) : t.nodeType === 1 && Ys(t, o),
              Ri(t))
            : Ys(ut, o.stateNode));
        break;
      case 4:
        ((a = ut),
          (d = tn),
          (ut = o.stateNode.containerInfo),
          (tn = !0),
          qn(t, n, o),
          (ut = a),
          (tn = d));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!mt && ((a = o.updateQueue), a !== null && ((a = a.lastEffect), a !== null))) {
          d = a = a.next;
          do {
            var p = d,
              w = p.destroy;
            ((p = p.tag),
              w !== void 0 && ((p & 2) !== 0 || (p & 4) !== 0) && Oa(o, n, w),
              (d = d.next));
          } while (d !== a);
        }
        qn(t, n, o);
        break;
      case 1:
        if (!mt && (ti(o, n), (a = o.stateNode), typeof a.componentWillUnmount == "function"))
          try {
            ((a.props = o.memoizedProps), (a.state = o.memoizedState), a.componentWillUnmount());
          } catch (T) {
            Ke(o, n, T);
          }
        qn(t, n, o);
        break;
      case 21:
        qn(t, n, o);
        break;
      case 22:
        o.mode & 1
          ? ((mt = (a = mt) || o.memoizedState !== null), qn(t, n, o), (mt = a))
          : qn(t, n, o);
        break;
      default:
        qn(t, n, o);
    }
  }
  function Xd(t) {
    var n = t.updateQueue;
    if (n !== null) {
      t.updateQueue = null;
      var o = t.stateNode;
      (o === null && (o = t.stateNode = new hx()),
        n.forEach(function (a) {
          var d = Ex.bind(null, t, a);
          o.has(a) || (o.add(a), a.then(d, d));
        }));
    }
  }
  function nn(t, n) {
    var o = n.deletions;
    if (o !== null)
      for (var a = 0; a < o.length; a++) {
        var d = o[a];
        try {
          var p = t,
            w = n,
            T = w;
          e: for (; T !== null; ) {
            switch (T.tag) {
              case 5:
                ((ut = T.stateNode), (tn = !1));
                break e;
              case 3:
                ((ut = T.stateNode.containerInfo), (tn = !0));
                break e;
              case 4:
                ((ut = T.stateNode.containerInfo), (tn = !0));
                break e;
            }
            T = T.return;
          }
          if (ut === null) throw Error(i(160));
          (Gd(p, w, d), (ut = null), (tn = !1));
          var L = d.alternate;
          (L !== null && (L.return = null), (d.return = null));
        } catch (B) {
          Ke(d, n, B);
        }
      }
    if (n.subtreeFlags & 12854) for (n = n.child; n !== null; ) (Zd(n, t), (n = n.sibling));
  }
  function Zd(t, n) {
    var o = t.alternate,
      a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((nn(n, t), pn(t), a & 4)) {
          try {
            (Gi(3, t, t.return), pl(3, t));
          } catch (de) {
            Ke(t, t.return, de);
          }
          try {
            Gi(5, t, t.return);
          } catch (de) {
            Ke(t, t.return, de);
          }
        }
        break;
      case 1:
        (nn(n, t), pn(t), a & 512 && o !== null && ti(o, o.return));
        break;
      case 5:
        if ((nn(n, t), pn(t), a & 512 && o !== null && ti(o, o.return), t.flags & 32)) {
          var d = t.stateNode;
          try {
            ye(d, "");
          } catch (de) {
            Ke(t, t.return, de);
          }
        }
        if (a & 4 && ((d = t.stateNode), d != null)) {
          var p = t.memoizedProps,
            w = o !== null ? o.memoizedProps : p,
            T = t.type,
            L = t.updateQueue;
          if (((t.updateQueue = null), L !== null))
            try {
              (T === "input" && p.type === "radio" && p.name != null && Gt(d, p), at(T, w));
              var B = at(T, p);
              for (w = 0; w < L.length; w += 2) {
                var X = L[w],
                  Z = L[w + 1];
                X === "style"
                  ? We(d, Z)
                  : X === "dangerouslySetInnerHTML"
                    ? me(d, Z)
                    : X === "children"
                      ? ye(d, Z)
                      : M(d, X, Z, B);
              }
              switch (T) {
                case "input":
                  In(d, p);
                  break;
                case "textarea":
                  Or(d, p);
                  break;
                case "select":
                  var G = d._wrapperState.wasMultiple;
                  d._wrapperState.wasMultiple = !!p.multiple;
                  var ue = p.value;
                  ue != null
                    ? an(d, !!p.multiple, ue, !1)
                    : G !== !!p.multiple &&
                      (p.defaultValue != null
                        ? an(d, !!p.multiple, p.defaultValue, !0)
                        : an(d, !!p.multiple, p.multiple ? [] : "", !1));
              }
              d[Fi] = p;
            } catch (de) {
              Ke(t, t.return, de);
            }
        }
        break;
      case 6:
        if ((nn(n, t), pn(t), a & 4)) {
          if (t.stateNode === null) throw Error(i(162));
          ((d = t.stateNode), (p = t.memoizedProps));
          try {
            d.nodeValue = p;
          } catch (de) {
            Ke(t, t.return, de);
          }
        }
        break;
      case 3:
        if ((nn(n, t), pn(t), a & 4 && o !== null && o.memoizedState.isDehydrated))
          try {
            Ri(n.containerInfo);
          } catch (de) {
            Ke(t, t.return, de);
          }
        break;
      case 4:
        (nn(n, t), pn(t));
        break;
      case 13:
        (nn(n, t),
          pn(t),
          (d = t.child),
          d.flags & 8192 &&
            ((p = d.memoizedState !== null),
            (d.stateNode.isHidden = p),
            !p || (d.alternate !== null && d.alternate.memoizedState !== null) || (Fa = Ye())),
          a & 4 && Xd(t));
        break;
      case 22:
        if (
          ((X = o !== null && o.memoizedState !== null),
          t.mode & 1 ? ((mt = (B = mt) || X), nn(n, t), (mt = B)) : nn(n, t),
          pn(t),
          a & 8192)
        ) {
          if (
            ((B = t.memoizedState !== null), (t.stateNode.isHidden = B) && !X && (t.mode & 1) !== 0)
          )
            for (ce = t, X = t.child; X !== null; ) {
              for (Z = ce = X; ce !== null; ) {
                switch (((G = ce), (ue = G.child), G.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Gi(4, G, G.return);
                    break;
                  case 1:
                    ti(G, G.return);
                    var fe = G.stateNode;
                    if (typeof fe.componentWillUnmount == "function") {
                      ((a = G), (o = G.return));
                      try {
                        ((n = a),
                          (fe.props = n.memoizedProps),
                          (fe.state = n.memoizedState),
                          fe.componentWillUnmount());
                      } catch (de) {
                        Ke(a, o, de);
                      }
                    }
                    break;
                  case 5:
                    ti(G, G.return);
                    break;
                  case 22:
                    if (G.memoizedState !== null) {
                      tp(Z);
                      continue;
                    }
                }
                ue !== null ? ((ue.return = G), (ce = ue)) : tp(Z);
              }
              X = X.sibling;
            }
          e: for (X = null, Z = t; ; ) {
            if (Z.tag === 5) {
              if (X === null) {
                X = Z;
                try {
                  ((d = Z.stateNode),
                    B
                      ? ((p = d.style),
                        typeof p.setProperty == "function"
                          ? p.setProperty("display", "none", "important")
                          : (p.display = "none"))
                      : ((T = Z.stateNode),
                        (L = Z.memoizedProps.style),
                        (w = L != null && L.hasOwnProperty("display") ? L.display : null),
                        (T.style.display = Me("display", w))));
                } catch (de) {
                  Ke(t, t.return, de);
                }
              }
            } else if (Z.tag === 6) {
              if (X === null)
                try {
                  Z.stateNode.nodeValue = B ? "" : Z.memoizedProps;
                } catch (de) {
                  Ke(t, t.return, de);
                }
            } else if (
              ((Z.tag !== 22 && Z.tag !== 23) || Z.memoizedState === null || Z === t) &&
              Z.child !== null
            ) {
              ((Z.child.return = Z), (Z = Z.child));
              continue;
            }
            if (Z === t) break e;
            for (; Z.sibling === null; ) {
              if (Z.return === null || Z.return === t) break e;
              (X === Z && (X = null), (Z = Z.return));
            }
            (X === Z && (X = null), (Z.sibling.return = Z.return), (Z = Z.sibling));
          }
        }
        break;
      case 19:
        (nn(n, t), pn(t), a & 4 && Xd(t));
        break;
      case 21:
        break;
      default:
        (nn(n, t), pn(t));
    }
  }
  function pn(t) {
    var n = t.flags;
    if (n & 2) {
      try {
        e: {
          for (var o = t.return; o !== null; ) {
            if (Kd(o)) {
              var a = o;
              break e;
            }
            o = o.return;
          }
          throw Error(i(160));
        }
        switch (a.tag) {
          case 5:
            var d = a.stateNode;
            a.flags & 32 && (ye(d, ""), (a.flags &= -33));
            var p = Yd(t);
            Da(t, p, d);
            break;
          case 3:
          case 4:
            var w = a.stateNode.containerInfo,
              T = Yd(t);
            Ma(t, T, w);
            break;
          default:
            throw Error(i(161));
        }
      } catch (L) {
        Ke(t, t.return, L);
      }
      t.flags &= -3;
    }
    n & 4096 && (t.flags &= -4097);
  }
  function gx(t, n, o) {
    ((ce = t), Jd(t));
  }
  function Jd(t, n, o) {
    for (var a = (t.mode & 1) !== 0; ce !== null; ) {
      var d = ce,
        p = d.child;
      if (d.tag === 22 && a) {
        var w = d.memoizedState !== null || dl;
        if (!w) {
          var T = d.alternate,
            L = (T !== null && T.memoizedState !== null) || mt;
          T = dl;
          var B = mt;
          if (((dl = w), (mt = L) && !B))
            for (ce = d; ce !== null; )
              ((w = ce),
                (L = w.child),
                w.tag === 22 && w.memoizedState !== null
                  ? np(d)
                  : L !== null
                    ? ((L.return = w), (ce = L))
                    : np(d));
          for (; p !== null; ) ((ce = p), Jd(p), (p = p.sibling));
          ((ce = d), (dl = T), (mt = B));
        }
        ep(t);
      } else (d.subtreeFlags & 8772) !== 0 && p !== null ? ((p.return = d), (ce = p)) : ep(t);
    }
  }
  function ep(t) {
    for (; ce !== null; ) {
      var n = ce;
      if ((n.flags & 8772) !== 0) {
        var o = n.alternate;
        try {
          if ((n.flags & 8772) !== 0)
            switch (n.tag) {
              case 0:
              case 11:
              case 15:
                mt || pl(5, n);
                break;
              case 1:
                var a = n.stateNode;
                if (n.flags & 4 && !mt)
                  if (o === null) a.componentDidMount();
                  else {
                    var d =
                      n.elementType === n.type ? o.memoizedProps : en(n.type, o.memoizedProps);
                    a.componentDidUpdate(d, o.memoizedState, a.__reactInternalSnapshotBeforeUpdate);
                  }
                var p = n.updateQueue;
                p !== null && td(n, p, a);
                break;
              case 3:
                var w = n.updateQueue;
                if (w !== null) {
                  if (((o = null), n.child !== null))
                    switch (n.child.tag) {
                      case 5:
                        o = n.child.stateNode;
                        break;
                      case 1:
                        o = n.child.stateNode;
                    }
                  td(n, w, o);
                }
                break;
              case 5:
                var T = n.stateNode;
                if (o === null && n.flags & 4) {
                  o = T;
                  var L = n.memoizedProps;
                  switch (n.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      L.autoFocus && o.focus();
                      break;
                    case "img":
                      L.src && (o.src = L.src);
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
                if (n.memoizedState === null) {
                  var B = n.alternate;
                  if (B !== null) {
                    var X = B.memoizedState;
                    if (X !== null) {
                      var Z = X.dehydrated;
                      Z !== null && Ri(Z);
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
                throw Error(i(163));
            }
          mt || (n.flags & 512 && Ia(n));
        } catch (G) {
          Ke(n, n.return, G);
        }
      }
      if (n === t) {
        ce = null;
        break;
      }
      if (((o = n.sibling), o !== null)) {
        ((o.return = n.return), (ce = o));
        break;
      }
      ce = n.return;
    }
  }
  function tp(t) {
    for (; ce !== null; ) {
      var n = ce;
      if (n === t) {
        ce = null;
        break;
      }
      var o = n.sibling;
      if (o !== null) {
        ((o.return = n.return), (ce = o));
        break;
      }
      ce = n.return;
    }
  }
  function np(t) {
    for (; ce !== null; ) {
      var n = ce;
      try {
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            var o = n.return;
            try {
              pl(4, n);
            } catch (L) {
              Ke(n, o, L);
            }
            break;
          case 1:
            var a = n.stateNode;
            if (typeof a.componentDidMount == "function") {
              var d = n.return;
              try {
                a.componentDidMount();
              } catch (L) {
                Ke(n, d, L);
              }
            }
            var p = n.return;
            try {
              Ia(n);
            } catch (L) {
              Ke(n, p, L);
            }
            break;
          case 5:
            var w = n.return;
            try {
              Ia(n);
            } catch (L) {
              Ke(n, w, L);
            }
        }
      } catch (L) {
        Ke(n, n.return, L);
      }
      if (n === t) {
        ce = null;
        break;
      }
      var T = n.sibling;
      if (T !== null) {
        ((T.return = n.return), (ce = T));
        break;
      }
      ce = n.return;
    }
  }
  var yx = Math.ceil,
    hl = F.ReactCurrentDispatcher,
    ja = F.ReactCurrentOwner,
    qt = F.ReactCurrentBatchConfig,
    _e = 0,
    lt = null,
    Ze = null,
    ct = 0,
    jt = 0,
    ni = Vn(0),
    tt = 0,
    Xi = null,
    Cr = 0,
    ml = 0,
    za = 0,
    Zi = null,
    Et = null,
    Fa = 0,
    ri = 1 / 0,
    Rn = null,
    gl = !1,
    Ba = null,
    Kn = null,
    yl = !1,
    Yn = null,
    vl = 0,
    Ji = 0,
    Ua = null,
    xl = -1,
    wl = 0;
  function vt() {
    return (_e & 6) !== 0 ? Ye() : xl !== -1 ? xl : (xl = Ye());
  }
  function Gn(t) {
    return (t.mode & 1) === 0
      ? 1
      : (_e & 2) !== 0 && ct !== 0
        ? ct & -ct
        : ex.transition !== null
          ? (wl === 0 && (wl = Kc()), wl)
          : ((t = Ie), t !== 0 || ((t = window.event), (t = t === void 0 ? 16 : rf(t.type))), t);
  }
  function rn(t, n, o, a) {
    if (50 < Ji) throw ((Ji = 0), (Ua = null), Error(i(185)));
    (Ci(t, o, a),
      ((_e & 2) === 0 || t !== lt) &&
        (t === lt && ((_e & 2) === 0 && (ml |= o), tt === 4 && Xn(t, ct)),
        bt(t, a),
        o === 1 && _e === 0 && (n.mode & 1) === 0 && ((ri = Ye() + 500), Ko && $n())));
  }
  function bt(t, n) {
    var o = t.callbackNode;
    ev(t, n);
    var a = No(t, t === lt ? ct : 0);
    if (a === 0) (o !== null && Wc(o), (t.callbackNode = null), (t.callbackPriority = 0));
    else if (((n = a & -a), t.callbackPriority !== n)) {
      if ((o != null && Wc(o), n === 1))
        (t.tag === 0 ? Jv(ip.bind(null, t)) : Hf(ip.bind(null, t)),
          Yv(function () {
            (_e & 6) === 0 && $n();
          }),
          (o = null));
      else {
        switch (Yc(a)) {
          case 1:
            o = ws;
            break;
          case 4:
            o = Qc;
            break;
          case 16:
            o = bo;
            break;
          case 536870912:
            o = qc;
            break;
          default:
            o = bo;
        }
        o = dp(o, rp.bind(null, t));
      }
      ((t.callbackPriority = n), (t.callbackNode = o));
    }
  }
  function rp(t, n) {
    if (((xl = -1), (wl = 0), (_e & 6) !== 0)) throw Error(i(327));
    var o = t.callbackNode;
    if (ii() && t.callbackNode !== o) return null;
    var a = No(t, t === lt ? ct : 0);
    if (a === 0) return null;
    if ((a & 30) !== 0 || (a & t.expiredLanes) !== 0 || n) n = Sl(t, a);
    else {
      n = a;
      var d = _e;
      _e |= 2;
      var p = lp();
      (lt !== t || ct !== n) && ((Rn = null), (ri = Ye() + 500), br(t, n));
      do
        try {
          wx();
          break;
        } catch (T) {
          op(t, T);
        }
      while (!0);
      (oa(), (hl.current = p), (_e = d), Ze !== null ? (n = 0) : ((lt = null), (ct = 0), (n = tt)));
    }
    if (n !== 0) {
      if ((n === 2 && ((d = Ss(t)), d !== 0 && ((a = d), (n = Va(t, d)))), n === 1))
        throw ((o = Xi), br(t, 0), Xn(t, a), bt(t, Ye()), o);
      if (n === 6) Xn(t, a);
      else {
        if (
          ((d = t.current.alternate),
          (a & 30) === 0 &&
            !vx(d) &&
            ((n = Sl(t, a)),
            n === 2 && ((p = Ss(t)), p !== 0 && ((a = p), (n = Va(t, p)))),
            n === 1))
        )
          throw ((o = Xi), br(t, 0), Xn(t, a), bt(t, Ye()), o);
        switch (((t.finishedWork = d), (t.finishedLanes = a), n)) {
          case 0:
          case 1:
            throw Error(i(345));
          case 2:
            Pr(t, Et, Rn);
            break;
          case 3:
            if ((Xn(t, a), (a & 130023424) === a && ((n = Fa + 500 - Ye()), 10 < n))) {
              if (No(t, 0) !== 0) break;
              if (((d = t.suspendedLanes), (d & a) !== a)) {
                (vt(), (t.pingedLanes |= t.suspendedLanes & d));
                break;
              }
              t.timeoutHandle = Ks(Pr.bind(null, t, Et, Rn), n);
              break;
            }
            Pr(t, Et, Rn);
            break;
          case 4:
            if ((Xn(t, a), (a & 4194240) === a)) break;
            for (n = t.eventTimes, d = -1; 0 < a; ) {
              var w = 31 - Xt(a);
              ((p = 1 << w), (w = n[w]), w > d && (d = w), (a &= ~p));
            }
            if (
              ((a = d),
              (a = Ye() - a),
              (a =
                (120 > a
                  ? 120
                  : 480 > a
                    ? 480
                    : 1080 > a
                      ? 1080
                      : 1920 > a
                        ? 1920
                        : 3e3 > a
                          ? 3e3
                          : 4320 > a
                            ? 4320
                            : 1960 * yx(a / 1960)) - a),
              10 < a)
            ) {
              t.timeoutHandle = Ks(Pr.bind(null, t, Et, Rn), a);
              break;
            }
            Pr(t, Et, Rn);
            break;
          case 5:
            Pr(t, Et, Rn);
            break;
          default:
            throw Error(i(329));
        }
      }
    }
    return (bt(t, Ye()), t.callbackNode === o ? rp.bind(null, t) : null);
  }
  function Va(t, n) {
    var o = Zi;
    return (
      t.current.memoizedState.isDehydrated && (br(t, n).flags |= 256),
      (t = Sl(t, n)),
      t !== 2 && ((n = Et), (Et = o), n !== null && Ha(n)),
      t
    );
  }
  function Ha(t) {
    Et === null ? (Et = t) : Et.push.apply(Et, t);
  }
  function vx(t) {
    for (var n = t; ; ) {
      if (n.flags & 16384) {
        var o = n.updateQueue;
        if (o !== null && ((o = o.stores), o !== null))
          for (var a = 0; a < o.length; a++) {
            var d = o[a],
              p = d.getSnapshot;
            d = d.value;
            try {
              if (!Zt(p(), d)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((o = n.child), n.subtreeFlags & 16384 && o !== null)) ((o.return = n), (n = o));
      else {
        if (n === t) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === t) return !0;
          n = n.return;
        }
        ((n.sibling.return = n.return), (n = n.sibling));
      }
    }
    return !0;
  }
  function Xn(t, n) {
    for (
      n &= ~za, n &= ~ml, t.suspendedLanes |= n, t.pingedLanes &= ~n, t = t.expirationTimes;
      0 < n;
    ) {
      var o = 31 - Xt(n),
        a = 1 << o;
      ((t[o] = -1), (n &= ~a));
    }
  }
  function ip(t) {
    if ((_e & 6) !== 0) throw Error(i(327));
    ii();
    var n = No(t, 0);
    if ((n & 1) === 0) return (bt(t, Ye()), null);
    var o = Sl(t, n);
    if (t.tag !== 0 && o === 2) {
      var a = Ss(t);
      a !== 0 && ((n = a), (o = Va(t, a)));
    }
    if (o === 1) throw ((o = Xi), br(t, 0), Xn(t, n), bt(t, Ye()), o);
    if (o === 6) throw Error(i(345));
    return (
      (t.finishedWork = t.current.alternate),
      (t.finishedLanes = n),
      Pr(t, Et, Rn),
      bt(t, Ye()),
      null
    );
  }
  function $a(t, n) {
    var o = _e;
    _e |= 1;
    try {
      return t(n);
    } finally {
      ((_e = o), _e === 0 && ((ri = Ye() + 500), Ko && $n()));
    }
  }
  function Er(t) {
    Yn !== null && Yn.tag === 0 && (_e & 6) === 0 && ii();
    var n = _e;
    _e |= 1;
    var o = qt.transition,
      a = Ie;
    try {
      if (((qt.transition = null), (Ie = 1), t)) return t();
    } finally {
      ((Ie = a), (qt.transition = o), (_e = n), (_e & 6) === 0 && $n());
    }
  }
  function Wa() {
    ((jt = ni.current), Ue(ni));
  }
  function br(t, n) {
    ((t.finishedWork = null), (t.finishedLanes = 0));
    var o = t.timeoutHandle;
    if ((o !== -1 && ((t.timeoutHandle = -1), Kv(o)), Ze !== null))
      for (o = Ze.return; o !== null; ) {
        var a = o;
        switch ((ea(a), a.tag)) {
          case 1:
            ((a = a.type.childContextTypes), a != null && Qo());
            break;
          case 3:
            (Jr(), Ue(St), Ue(dt), pa());
            break;
          case 5:
            fa(a);
            break;
          case 4:
            Jr();
            break;
          case 13:
            Ue(Qe);
            break;
          case 19:
            Ue(Qe);
            break;
          case 10:
            la(a.type._context);
            break;
          case 22:
          case 23:
            Wa();
        }
        o = o.return;
      }
    if (
      ((lt = t),
      (Ze = t = Zn(t.current, null)),
      (ct = jt = n),
      (tt = 0),
      (Xi = null),
      (za = ml = Cr = 0),
      (Et = Zi = null),
      wr !== null)
    ) {
      for (n = 0; n < wr.length; n++)
        if (((o = wr[n]), (a = o.interleaved), a !== null)) {
          o.interleaved = null;
          var d = a.next,
            p = o.pending;
          if (p !== null) {
            var w = p.next;
            ((p.next = d), (a.next = w));
          }
          o.pending = a;
        }
      wr = null;
    }
    return t;
  }
  function op(t, n) {
    do {
      var o = Ze;
      try {
        if ((oa(), (il.current = al), ol)) {
          for (var a = qe.memoizedState; a !== null; ) {
            var d = a.queue;
            (d !== null && (d.pending = null), (a = a.next));
          }
          ol = !1;
        }
        if (
          ((kr = 0),
          (ot = et = qe = null),
          (Wi = !1),
          (Qi = 0),
          (ja.current = null),
          o === null || o.return === null)
        ) {
          ((tt = 1), (Xi = n), (Ze = null));
          break;
        }
        e: {
          var p = t,
            w = o.return,
            T = o,
            L = n;
          if (
            ((n = ct),
            (T.flags |= 32768),
            L !== null && typeof L == "object" && typeof L.then == "function")
          ) {
            var B = L,
              X = T,
              Z = X.tag;
            if ((X.mode & 1) === 0 && (Z === 0 || Z === 11 || Z === 15)) {
              var G = X.alternate;
              G
                ? ((X.updateQueue = G.updateQueue),
                  (X.memoizedState = G.memoizedState),
                  (X.lanes = G.lanes))
                : ((X.updateQueue = null), (X.memoizedState = null));
            }
            var ue = _d(w);
            if (ue !== null) {
              ((ue.flags &= -257),
                Ld(ue, w, T, p, n),
                ue.mode & 1 && Nd(p, B, n),
                (n = ue),
                (L = B));
              var fe = n.updateQueue;
              if (fe === null) {
                var de = new Set();
                (de.add(L), (n.updateQueue = de));
              } else fe.add(L);
              break e;
            } else {
              if ((n & 1) === 0) {
                (Nd(p, B, n), Qa());
                break e;
              }
              L = Error(i(426));
            }
          } else if ($e && T.mode & 1) {
            var Ge = _d(w);
            if (Ge !== null) {
              ((Ge.flags & 65536) === 0 && (Ge.flags |= 256), Ld(Ge, w, T, p, n), ra(ei(L, T)));
              break e;
            }
          }
          ((p = L = ei(L, T)),
            tt !== 4 && (tt = 2),
            Zi === null ? (Zi = [p]) : Zi.push(p),
            (p = w));
          do {
            switch (p.tag) {
              case 3:
                ((p.flags |= 65536), (n &= -n), (p.lanes |= n));
                var D = Td(p, L, n);
                ed(p, D);
                break e;
              case 1:
                T = L;
                var O = p.type,
                  z = p.stateNode;
                if (
                  (p.flags & 128) === 0 &&
                  (typeof O.getDerivedStateFromError == "function" ||
                    (z !== null &&
                      typeof z.componentDidCatch == "function" &&
                      (Kn === null || !Kn.has(z))))
                ) {
                  ((p.flags |= 65536), (n &= -n), (p.lanes |= n));
                  var te = Rd(p, T, n);
                  ed(p, te);
                  break e;
                }
            }
            p = p.return;
          } while (p !== null);
        }
        ap(o);
      } catch (pe) {
        ((n = pe), Ze === o && o !== null && (Ze = o = o.return));
        continue;
      }
      break;
    } while (!0);
  }
  function lp() {
    var t = hl.current;
    return ((hl.current = al), t === null ? al : t);
  }
  function Qa() {
    ((tt === 0 || tt === 3 || tt === 2) && (tt = 4),
      lt === null || ((Cr & 268435455) === 0 && (ml & 268435455) === 0) || Xn(lt, ct));
  }
  function Sl(t, n) {
    var o = _e;
    _e |= 2;
    var a = lp();
    (lt !== t || ct !== n) && ((Rn = null), br(t, n));
    do
      try {
        xx();
        break;
      } catch (d) {
        op(t, d);
      }
    while (!0);
    if ((oa(), (_e = o), (hl.current = a), Ze !== null)) throw Error(i(261));
    return ((lt = null), (ct = 0), tt);
  }
  function xx() {
    for (; Ze !== null; ) sp(Ze);
  }
  function wx() {
    for (; Ze !== null && !Wy(); ) sp(Ze);
  }
  function sp(t) {
    var n = fp(t.alternate, t, jt);
    ((t.memoizedProps = t.pendingProps), n === null ? ap(t) : (Ze = n), (ja.current = null));
  }
  function ap(t) {
    var n = t;
    do {
      var o = n.alternate;
      if (((t = n.return), (n.flags & 32768) === 0)) {
        if (((o = dx(o, n, jt)), o !== null)) {
          Ze = o;
          return;
        }
      } else {
        if (((o = px(o, n)), o !== null)) {
          ((o.flags &= 32767), (Ze = o));
          return;
        }
        if (t !== null) ((t.flags |= 32768), (t.subtreeFlags = 0), (t.deletions = null));
        else {
          ((tt = 6), (Ze = null));
          return;
        }
      }
      if (((n = n.sibling), n !== null)) {
        Ze = n;
        return;
      }
      Ze = n = t;
    } while (n !== null);
    tt === 0 && (tt = 5);
  }
  function Pr(t, n, o) {
    var a = Ie,
      d = qt.transition;
    try {
      ((qt.transition = null), (Ie = 1), Sx(t, n, o, a));
    } finally {
      ((qt.transition = d), (Ie = a));
    }
    return null;
  }
  function Sx(t, n, o, a) {
    do ii();
    while (Yn !== null);
    if ((_e & 6) !== 0) throw Error(i(327));
    o = t.finishedWork;
    var d = t.finishedLanes;
    if (o === null) return null;
    if (((t.finishedWork = null), (t.finishedLanes = 0), o === t.current)) throw Error(i(177));
    ((t.callbackNode = null), (t.callbackPriority = 0));
    var p = o.lanes | o.childLanes;
    if (
      (tv(t, p),
      t === lt && ((Ze = lt = null), (ct = 0)),
      ((o.subtreeFlags & 2064) === 0 && (o.flags & 2064) === 0) ||
        yl ||
        ((yl = !0),
        dp(bo, function () {
          return (ii(), null);
        })),
      (p = (o.flags & 15990) !== 0),
      (o.subtreeFlags & 15990) !== 0 || p)
    ) {
      ((p = qt.transition), (qt.transition = null));
      var w = Ie;
      Ie = 1;
      var T = _e;
      ((_e |= 4),
        (ja.current = null),
        mx(t, o),
        Zd(o, t),
        Uv(Qs),
        (Ao = !!Ws),
        (Qs = Ws = null),
        (t.current = o),
        gx(o),
        Qy(),
        (_e = T),
        (Ie = w),
        (qt.transition = p));
    } else t.current = o;
    if (
      (yl && ((yl = !1), (Yn = t), (vl = d)),
      (p = t.pendingLanes),
      p === 0 && (Kn = null),
      Yy(o.stateNode),
      bt(t, Ye()),
      n !== null)
    )
      for (a = t.onRecoverableError, o = 0; o < n.length; o++)
        ((d = n[o]), a(d.value, { componentStack: d.stack, digest: d.digest }));
    if (gl) throw ((gl = !1), (t = Ba), (Ba = null), t);
    return (
      (vl & 1) !== 0 && t.tag !== 0 && ii(),
      (p = t.pendingLanes),
      (p & 1) !== 0 ? (t === Ua ? Ji++ : ((Ji = 0), (Ua = t))) : (Ji = 0),
      $n(),
      null
    );
  }
  function ii() {
    if (Yn !== null) {
      var t = Yc(vl),
        n = qt.transition,
        o = Ie;
      try {
        if (((qt.transition = null), (Ie = 16 > t ? 16 : t), Yn === null)) var a = !1;
        else {
          if (((t = Yn), (Yn = null), (vl = 0), (_e & 6) !== 0)) throw Error(i(331));
          var d = _e;
          for (_e |= 4, ce = t.current; ce !== null; ) {
            var p = ce,
              w = p.child;
            if ((ce.flags & 16) !== 0) {
              var T = p.deletions;
              if (T !== null) {
                for (var L = 0; L < T.length; L++) {
                  var B = T[L];
                  for (ce = B; ce !== null; ) {
                    var X = ce;
                    switch (X.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Gi(8, X, p);
                    }
                    var Z = X.child;
                    if (Z !== null) ((Z.return = X), (ce = Z));
                    else
                      for (; ce !== null; ) {
                        X = ce;
                        var G = X.sibling,
                          ue = X.return;
                        if ((qd(X), X === B)) {
                          ce = null;
                          break;
                        }
                        if (G !== null) {
                          ((G.return = ue), (ce = G));
                          break;
                        }
                        ce = ue;
                      }
                  }
                }
                var fe = p.alternate;
                if (fe !== null) {
                  var de = fe.child;
                  if (de !== null) {
                    fe.child = null;
                    do {
                      var Ge = de.sibling;
                      ((de.sibling = null), (de = Ge));
                    } while (de !== null);
                  }
                }
                ce = p;
              }
            }
            if ((p.subtreeFlags & 2064) !== 0 && w !== null) ((w.return = p), (ce = w));
            else
              e: for (; ce !== null; ) {
                if (((p = ce), (p.flags & 2048) !== 0))
                  switch (p.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Gi(9, p, p.return);
                  }
                var D = p.sibling;
                if (D !== null) {
                  ((D.return = p.return), (ce = D));
                  break e;
                }
                ce = p.return;
              }
          }
          var O = t.current;
          for (ce = O; ce !== null; ) {
            w = ce;
            var z = w.child;
            if ((w.subtreeFlags & 2064) !== 0 && z !== null) ((z.return = w), (ce = z));
            else
              e: for (w = O; ce !== null; ) {
                if (((T = ce), (T.flags & 2048) !== 0))
                  try {
                    switch (T.tag) {
                      case 0:
                      case 11:
                      case 15:
                        pl(9, T);
                    }
                  } catch (pe) {
                    Ke(T, T.return, pe);
                  }
                if (T === w) {
                  ce = null;
                  break e;
                }
                var te = T.sibling;
                if (te !== null) {
                  ((te.return = T.return), (ce = te));
                  break e;
                }
                ce = T.return;
              }
          }
          if (((_e = d), $n(), un && typeof un.onPostCommitFiberRoot == "function"))
            try {
              un.onPostCommitFiberRoot(Po, t);
            } catch {}
          a = !0;
        }
        return a;
      } finally {
        ((Ie = o), (qt.transition = n));
      }
    }
    return !1;
  }
  function up(t, n, o) {
    ((n = ei(o, n)),
      (n = Td(t, n, 1)),
      (t = Qn(t, n, 1)),
      (n = vt()),
      t !== null && (Ci(t, 1, n), bt(t, n)));
  }
  function Ke(t, n, o) {
    if (t.tag === 3) up(t, t, o);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          up(n, t, o);
          break;
        } else if (n.tag === 1) {
          var a = n.stateNode;
          if (
            typeof n.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" && (Kn === null || !Kn.has(a)))
          ) {
            ((t = ei(o, t)),
              (t = Rd(n, t, 1)),
              (n = Qn(n, t, 1)),
              (t = vt()),
              n !== null && (Ci(n, 1, t), bt(n, t)));
            break;
          }
        }
        n = n.return;
      }
  }
  function kx(t, n, o) {
    var a = t.pingCache;
    (a !== null && a.delete(n),
      (n = vt()),
      (t.pingedLanes |= t.suspendedLanes & o),
      lt === t &&
        (ct & o) === o &&
        (tt === 4 || (tt === 3 && (ct & 130023424) === ct && 500 > Ye() - Fa)
          ? br(t, 0)
          : (za |= o)),
      bt(t, n));
  }
  function cp(t, n) {
    n === 0 &&
      ((t.mode & 1) === 0
        ? (n = 1)
        : ((n = Ro), (Ro <<= 1), (Ro & 130023424) === 0 && (Ro = 4194304)));
    var o = vt();
    ((t = bn(t, n)), t !== null && (Ci(t, n, o), bt(t, o)));
  }
  function Cx(t) {
    var n = t.memoizedState,
      o = 0;
    (n !== null && (o = n.retryLane), cp(t, o));
  }
  function Ex(t, n) {
    var o = 0;
    switch (t.tag) {
      case 13:
        var a = t.stateNode,
          d = t.memoizedState;
        d !== null && (o = d.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      default:
        throw Error(i(314));
    }
    (a !== null && a.delete(n), cp(t, o));
  }
  var fp;
  fp = function (t, n, o) {
    if (t !== null)
      if (t.memoizedProps !== n.pendingProps || St.current) Ct = !0;
      else {
        if ((t.lanes & o) === 0 && (n.flags & 128) === 0) return ((Ct = !1), fx(t, n, o));
        Ct = (t.flags & 131072) !== 0;
      }
    else ((Ct = !1), $e && (n.flags & 1048576) !== 0 && $f(n, Go, n.index));
    switch (((n.lanes = 0), n.tag)) {
      case 2:
        var a = n.type;
        (fl(t, n), (t = n.pendingProps));
        var d = Qr(n, dt.current);
        (Zr(n, o), (d = ga(null, n, a, t, d, o)));
        var p = ya();
        return (
          (n.flags |= 1),
          typeof d == "object" &&
          d !== null &&
          typeof d.render == "function" &&
          d.$$typeof === void 0
            ? ((n.tag = 1),
              (n.memoizedState = null),
              (n.updateQueue = null),
              kt(a) ? ((p = !0), qo(n)) : (p = !1),
              (n.memoizedState = d.state !== null && d.state !== void 0 ? d.state : null),
              ua(n),
              (d.updater = ul),
              (n.stateNode = d),
              (d._reactInternals = n),
              Ca(n, a, t, o),
              (n = Ta(null, n, a, !0, p, o)))
            : ((n.tag = 0), $e && p && Js(n), yt(null, n, d, o), (n = n.child)),
          n
        );
      case 16:
        a = n.elementType;
        e: {
          switch (
            (fl(t, n),
            (t = n.pendingProps),
            (d = a._init),
            (a = d(a._payload)),
            (n.type = a),
            (d = n.tag = Px(a)),
            (t = en(a, t)),
            d)
          ) {
            case 0:
              n = Pa(null, n, a, t, o);
              break e;
            case 1:
              n = jd(null, n, a, t, o);
              break e;
            case 11:
              n = Ad(null, n, a, t, o);
              break e;
            case 14:
              n = Od(null, n, a, en(a.type, t), o);
              break e;
          }
          throw Error(i(306, a, ""));
        }
        return n;
      case 0:
        return (
          (a = n.type),
          (d = n.pendingProps),
          (d = n.elementType === a ? d : en(a, d)),
          Pa(t, n, a, d, o)
        );
      case 1:
        return (
          (a = n.type),
          (d = n.pendingProps),
          (d = n.elementType === a ? d : en(a, d)),
          jd(t, n, a, d, o)
        );
      case 3:
        e: {
          if ((zd(n), t === null)) throw Error(i(387));
          ((a = n.pendingProps),
            (p = n.memoizedState),
            (d = p.element),
            Jf(t, n),
            nl(n, a, null, o));
          var w = n.memoizedState;
          if (((a = w.element), p.isDehydrated))
            if (
              ((p = {
                element: a,
                isDehydrated: !1,
                cache: w.cache,
                pendingSuspenseBoundaries: w.pendingSuspenseBoundaries,
                transitions: w.transitions,
              }),
              (n.updateQueue.baseState = p),
              (n.memoizedState = p),
              n.flags & 256)
            ) {
              ((d = ei(Error(i(423)), n)), (n = Fd(t, n, a, o, d)));
              break e;
            } else if (a !== d) {
              ((d = ei(Error(i(424)), n)), (n = Fd(t, n, a, o, d)));
              break e;
            } else
              for (
                Dt = Un(n.stateNode.containerInfo.firstChild),
                  Mt = n,
                  $e = !0,
                  Jt = null,
                  o = Xf(n, null, a, o),
                  n.child = o;
                o;
              )
                ((o.flags = (o.flags & -3) | 4096), (o = o.sibling));
          else {
            if ((Yr(), a === d)) {
              n = Tn(t, n, o);
              break e;
            }
            yt(t, n, a, o);
          }
          n = n.child;
        }
        return n;
      case 5:
        return (
          nd(n),
          t === null && na(n),
          (a = n.type),
          (d = n.pendingProps),
          (p = t !== null ? t.memoizedProps : null),
          (w = d.children),
          qs(a, d) ? (w = null) : p !== null && qs(a, p) && (n.flags |= 32),
          Dd(t, n),
          yt(t, n, w, o),
          n.child
        );
      case 6:
        return (t === null && na(n), null);
      case 13:
        return Bd(t, n, o);
      case 4:
        return (
          ca(n, n.stateNode.containerInfo),
          (a = n.pendingProps),
          t === null ? (n.child = Gr(n, null, a, o)) : yt(t, n, a, o),
          n.child
        );
      case 11:
        return (
          (a = n.type),
          (d = n.pendingProps),
          (d = n.elementType === a ? d : en(a, d)),
          Ad(t, n, a, d, o)
        );
      case 7:
        return (yt(t, n, n.pendingProps, o), n.child);
      case 8:
        return (yt(t, n, n.pendingProps.children, o), n.child);
      case 12:
        return (yt(t, n, n.pendingProps.children, o), n.child);
      case 10:
        e: {
          if (
            ((a = n.type._context),
            (d = n.pendingProps),
            (p = n.memoizedProps),
            (w = d.value),
            je(Jo, a._currentValue),
            (a._currentValue = w),
            p !== null)
          )
            if (Zt(p.value, w)) {
              if (p.children === d.children && !St.current) {
                n = Tn(t, n, o);
                break e;
              }
            } else
              for (p = n.child, p !== null && (p.return = n); p !== null; ) {
                var T = p.dependencies;
                if (T !== null) {
                  w = p.child;
                  for (var L = T.firstContext; L !== null; ) {
                    if (L.context === a) {
                      if (p.tag === 1) {
                        ((L = Pn(-1, o & -o)), (L.tag = 2));
                        var B = p.updateQueue;
                        if (B !== null) {
                          B = B.shared;
                          var X = B.pending;
                          (X === null ? (L.next = L) : ((L.next = X.next), (X.next = L)),
                            (B.pending = L));
                        }
                      }
                      ((p.lanes |= o),
                        (L = p.alternate),
                        L !== null && (L.lanes |= o),
                        sa(p.return, o, n),
                        (T.lanes |= o));
                      break;
                    }
                    L = L.next;
                  }
                } else if (p.tag === 10) w = p.type === n.type ? null : p.child;
                else if (p.tag === 18) {
                  if (((w = p.return), w === null)) throw Error(i(341));
                  ((w.lanes |= o),
                    (T = w.alternate),
                    T !== null && (T.lanes |= o),
                    sa(w, o, n),
                    (w = p.sibling));
                } else w = p.child;
                if (w !== null) w.return = p;
                else
                  for (w = p; w !== null; ) {
                    if (w === n) {
                      w = null;
                      break;
                    }
                    if (((p = w.sibling), p !== null)) {
                      ((p.return = w.return), (w = p));
                      break;
                    }
                    w = w.return;
                  }
                p = w;
              }
          (yt(t, n, d.children, o), (n = n.child));
        }
        return n;
      case 9:
        return (
          (d = n.type),
          (a = n.pendingProps.children),
          Zr(n, o),
          (d = Wt(d)),
          (a = a(d)),
          (n.flags |= 1),
          yt(t, n, a, o),
          n.child
        );
      case 14:
        return ((a = n.type), (d = en(a, n.pendingProps)), (d = en(a.type, d)), Od(t, n, a, d, o));
      case 15:
        return Id(t, n, n.type, n.pendingProps, o);
      case 17:
        return (
          (a = n.type),
          (d = n.pendingProps),
          (d = n.elementType === a ? d : en(a, d)),
          fl(t, n),
          (n.tag = 1),
          kt(a) ? ((t = !0), qo(n)) : (t = !1),
          Zr(n, o),
          bd(n, a, d),
          Ca(n, a, d, o),
          Ta(null, n, a, !0, t, o)
        );
      case 19:
        return Vd(t, n, o);
      case 22:
        return Md(t, n, o);
    }
    throw Error(i(156, n.tag));
  };
  function dp(t, n) {
    return $c(t, n);
  }
  function bx(t, n, o, a) {
    ((this.tag = t),
      (this.key = o),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = n),
      (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Kt(t, n, o, a) {
    return new bx(t, n, o, a);
  }
  function qa(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function Px(t) {
    if (typeof t == "function") return qa(t) ? 1 : 0;
    if (t != null) {
      if (((t = t.$$typeof), t === W)) return 11;
      if (t === Q) return 14;
    }
    return 2;
  }
  function Zn(t, n) {
    var o = t.alternate;
    return (
      o === null
        ? ((o = Kt(t.tag, n, t.key, t.mode)),
          (o.elementType = t.elementType),
          (o.type = t.type),
          (o.stateNode = t.stateNode),
          (o.alternate = t),
          (t.alternate = o))
        : ((o.pendingProps = n),
          (o.type = t.type),
          (o.flags = 0),
          (o.subtreeFlags = 0),
          (o.deletions = null)),
      (o.flags = t.flags & 14680064),
      (o.childLanes = t.childLanes),
      (o.lanes = t.lanes),
      (o.child = t.child),
      (o.memoizedProps = t.memoizedProps),
      (o.memoizedState = t.memoizedState),
      (o.updateQueue = t.updateQueue),
      (n = t.dependencies),
      (o.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }),
      (o.sibling = t.sibling),
      (o.index = t.index),
      (o.ref = t.ref),
      o
    );
  }
  function kl(t, n, o, a, d, p) {
    var w = 2;
    if (((a = t), typeof t == "function")) qa(t) && (w = 1);
    else if (typeof t == "string") w = 5;
    else
      e: switch (t) {
        case K:
          return Tr(o.children, d, p, n);
        case le:
          ((w = 8), (d |= 8));
          break;
        case ae:
          return ((t = Kt(12, o, n, d | 2)), (t.elementType = ae), (t.lanes = p), t);
        case se:
          return ((t = Kt(13, o, n, d)), (t.elementType = se), (t.lanes = p), t);
        case H:
          return ((t = Kt(19, o, n, d)), (t.elementType = H), (t.lanes = p), t);
        case oe:
          return Cl(o, d, p, n);
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case ie:
                w = 10;
                break e;
              case Y:
                w = 9;
                break e;
              case W:
                w = 11;
                break e;
              case Q:
                w = 14;
                break e;
              case ne:
                ((w = 16), (a = null));
                break e;
            }
          throw Error(i(130, t == null ? t : typeof t, ""));
      }
    return ((n = Kt(w, o, n, d)), (n.elementType = t), (n.type = a), (n.lanes = p), n);
  }
  function Tr(t, n, o, a) {
    return ((t = Kt(7, t, a, n)), (t.lanes = o), t);
  }
  function Cl(t, n, o, a) {
    return (
      (t = Kt(22, t, a, n)),
      (t.elementType = oe),
      (t.lanes = o),
      (t.stateNode = { isHidden: !1 }),
      t
    );
  }
  function Ka(t, n, o) {
    return ((t = Kt(6, t, null, n)), (t.lanes = o), t);
  }
  function Ya(t, n, o) {
    return (
      (n = Kt(4, t.children !== null ? t.children : [], t.key, n)),
      (n.lanes = o),
      (n.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      n
    );
  }
  function Tx(t, n, o, a, d) {
    ((this.tag = n),
      (this.containerInfo = t),
      (this.finishedWork = this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = ks(0)),
      (this.expirationTimes = ks(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = ks(0)),
      (this.identifierPrefix = a),
      (this.onRecoverableError = d),
      (this.mutableSourceEagerHydrationData = null));
  }
  function Ga(t, n, o, a, d, p, w, T, L) {
    return (
      (t = new Tx(t, n, o, T, L)),
      n === 1 ? ((n = 1), p === !0 && (n |= 8)) : (n = 0),
      (p = Kt(3, null, null, n)),
      (t.current = p),
      (p.stateNode = t),
      (p.memoizedState = {
        element: a,
        isDehydrated: o,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      ua(p),
      t
    );
  }
  function Rx(t, n, o) {
    var a = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: I,
      key: a == null ? null : "" + a,
      children: t,
      containerInfo: n,
      implementation: o,
    };
  }
  function pp(t) {
    if (!t) return Hn;
    t = t._reactInternals;
    e: {
      if (mr(t) !== t || t.tag !== 1) throw Error(i(170));
      var n = t;
      do {
        switch (n.tag) {
          case 3:
            n = n.stateNode.context;
            break e;
          case 1:
            if (kt(n.type)) {
              n = n.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        n = n.return;
      } while (n !== null);
      throw Error(i(171));
    }
    if (t.tag === 1) {
      var o = t.type;
      if (kt(o)) return Uf(t, o, n);
    }
    return n;
  }
  function hp(t, n, o, a, d, p, w, T, L) {
    return (
      (t = Ga(o, a, !0, t, d, p, w, T, L)),
      (t.context = pp(null)),
      (o = t.current),
      (a = vt()),
      (d = Gn(o)),
      (p = Pn(a, d)),
      (p.callback = n ?? null),
      Qn(o, p, d),
      (t.current.lanes = d),
      Ci(t, d, a),
      bt(t, a),
      t
    );
  }
  function El(t, n, o, a) {
    var d = n.current,
      p = vt(),
      w = Gn(d);
    return (
      (o = pp(o)),
      n.context === null ? (n.context = o) : (n.pendingContext = o),
      (n = Pn(p, w)),
      (n.payload = { element: t }),
      (a = a === void 0 ? null : a),
      a !== null && (n.callback = a),
      (t = Qn(d, n, w)),
      t !== null && (rn(t, d, w, p), tl(t, d, w)),
      w
    );
  }
  function bl(t) {
    return ((t = t.current), t.child ? (t.child.tag === 5, t.child.stateNode) : null);
  }
  function mp(t, n) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var o = t.retryLane;
      t.retryLane = o !== 0 && o < n ? o : n;
    }
  }
  function Xa(t, n) {
    (mp(t, n), (t = t.alternate) && mp(t, n));
  }
  function Nx() {
    return null;
  }
  var gp =
    typeof reportError == "function"
      ? reportError
      : function (t) {
          console.error(t);
        };
  function Za(t) {
    this._internalRoot = t;
  }
  ((Pl.prototype.render = Za.prototype.render =
    function (t) {
      var n = this._internalRoot;
      if (n === null) throw Error(i(409));
      El(t, n, null, null);
    }),
    (Pl.prototype.unmount = Za.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var n = t.containerInfo;
          (Er(function () {
            El(null, t, null, null);
          }),
            (n[Sn] = null));
        }
      }));
  function Pl(t) {
    this._internalRoot = t;
  }
  Pl.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var n = Zc();
      t = { blockedOn: null, target: t, priority: n };
      for (var o = 0; o < zn.length && n !== 0 && n < zn[o].priority; o++);
      (zn.splice(o, 0, t), o === 0 && tf(t));
    }
  };
  function Ja(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function Tl(t) {
    return !(
      !t ||
      (t.nodeType !== 1 &&
        t.nodeType !== 9 &&
        t.nodeType !== 11 &&
        (t.nodeType !== 8 || t.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function yp() {}
  function _x(t, n, o, a, d) {
    if (d) {
      if (typeof a == "function") {
        var p = a;
        a = function () {
          var B = bl(w);
          p.call(B);
        };
      }
      var w = hp(n, a, t, 0, null, !1, !1, "", yp);
      return (
        (t._reactRootContainer = w),
        (t[Sn] = w.current),
        ji(t.nodeType === 8 ? t.parentNode : t),
        Er(),
        w
      );
    }
    for (; (d = t.lastChild); ) t.removeChild(d);
    if (typeof a == "function") {
      var T = a;
      a = function () {
        var B = bl(L);
        T.call(B);
      };
    }
    var L = Ga(t, 0, !1, null, null, !1, !1, "", yp);
    return (
      (t._reactRootContainer = L),
      (t[Sn] = L.current),
      ji(t.nodeType === 8 ? t.parentNode : t),
      Er(function () {
        El(n, L, o, a);
      }),
      L
    );
  }
  function Rl(t, n, o, a, d) {
    var p = o._reactRootContainer;
    if (p) {
      var w = p;
      if (typeof d == "function") {
        var T = d;
        d = function () {
          var L = bl(w);
          T.call(L);
        };
      }
      El(n, w, t, d);
    } else w = _x(o, n, t, d, a);
    return bl(w);
  }
  ((Gc = function (t) {
    switch (t.tag) {
      case 3:
        var n = t.stateNode;
        if (n.current.memoizedState.isDehydrated) {
          var o = ki(n.pendingLanes);
          o !== 0 && (Cs(n, o | 1), bt(n, Ye()), (_e & 6) === 0 && ((ri = Ye() + 500), $n()));
        }
        break;
      case 13:
        (Er(function () {
          var a = bn(t, 1);
          if (a !== null) {
            var d = vt();
            rn(a, t, 1, d);
          }
        }),
          Xa(t, 1));
    }
  }),
    (Es = function (t) {
      if (t.tag === 13) {
        var n = bn(t, 134217728);
        if (n !== null) {
          var o = vt();
          rn(n, t, 134217728, o);
        }
        Xa(t, 134217728);
      }
    }),
    (Xc = function (t) {
      if (t.tag === 13) {
        var n = Gn(t),
          o = bn(t, n);
        if (o !== null) {
          var a = vt();
          rn(o, t, n, a);
        }
        Xa(t, n);
      }
    }),
    (Zc = function () {
      return Ie;
    }),
    (Jc = function (t, n) {
      var o = Ie;
      try {
        return ((Ie = t), n());
      } finally {
        Ie = o;
      }
    }),
    (hr = function (t, n, o) {
      switch (n) {
        case "input":
          if ((In(t, o), (n = o.name), o.type === "radio" && n != null)) {
            for (o = t; o.parentNode; ) o = o.parentNode;
            for (
              o = o.querySelectorAll("input[name=" + JSON.stringify("" + n) + '][type="radio"]'),
                n = 0;
              n < o.length;
              n++
            ) {
              var a = o[n];
              if (a !== t && a.form === t.form) {
                var d = Wo(a);
                if (!d) throw Error(i(90));
                (On(a), In(a, d));
              }
            }
          }
          break;
        case "textarea":
          Or(t, o);
          break;
        case "select":
          ((n = o.value), n != null && an(t, !!o.multiple, n, !1));
      }
    }),
    (jc = $a),
    (zc = Er));
  var Lx = { usingClientEntryPoint: !1, Events: [Bi, $r, Wo, Mc, Dc, $a] },
    eo = {
      findFiberByHostInstance: gr,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    Ax = {
      bundleType: eo.bundleType,
      version: eo.version,
      rendererPackageName: eo.rendererPackageName,
      rendererConfig: eo.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: F.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (t) {
        return ((t = Vc(t)), t === null ? null : t.stateNode);
      },
      findFiberByHostInstance: eo.findFiberByHostInstance || Nx,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Nl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Nl.isDisabled && Nl.supportsFiber)
      try {
        ((Po = Nl.inject(Ax)), (un = Nl));
      } catch {}
  }
  return (
    (Pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Lx),
    (Pt.createPortal = function (t, n) {
      var o = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Ja(n)) throw Error(i(200));
      return Rx(t, n, null, o);
    }),
    (Pt.createRoot = function (t, n) {
      if (!Ja(t)) throw Error(i(299));
      var o = !1,
        a = "",
        d = gp;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (o = !0),
          n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (d = n.onRecoverableError)),
        (n = Ga(t, 1, !1, null, null, o, !1, a, d)),
        (t[Sn] = n.current),
        ji(t.nodeType === 8 ? t.parentNode : t),
        new Za(n)
      );
    }),
    (Pt.findDOMNode = function (t) {
      if (t == null) return null;
      if (t.nodeType === 1) return t;
      var n = t._reactInternals;
      if (n === void 0)
        throw typeof t.render == "function"
          ? Error(i(188))
          : ((t = Object.keys(t).join(",")), Error(i(268, t)));
      return ((t = Vc(n)), (t = t === null ? null : t.stateNode), t);
    }),
    (Pt.flushSync = function (t) {
      return Er(t);
    }),
    (Pt.hydrate = function (t, n, o) {
      if (!Tl(n)) throw Error(i(200));
      return Rl(null, t, n, !0, o);
    }),
    (Pt.hydrateRoot = function (t, n, o) {
      if (!Ja(t)) throw Error(i(405));
      var a = (o != null && o.hydratedSources) || null,
        d = !1,
        p = "",
        w = gp;
      if (
        (o != null &&
          (o.unstable_strictMode === !0 && (d = !0),
          o.identifierPrefix !== void 0 && (p = o.identifierPrefix),
          o.onRecoverableError !== void 0 && (w = o.onRecoverableError)),
        (n = hp(n, null, t, 1, o ?? null, d, !1, p, w)),
        (t[Sn] = n.current),
        ji(t),
        a)
      )
        for (t = 0; t < a.length; t++)
          ((o = a[t]),
            (d = o._getVersion),
            (d = d(o._source)),
            n.mutableSourceEagerHydrationData == null
              ? (n.mutableSourceEagerHydrationData = [o, d])
              : n.mutableSourceEagerHydrationData.push(o, d));
      return new Pl(n);
    }),
    (Pt.render = function (t, n, o) {
      if (!Tl(n)) throw Error(i(200));
      return Rl(null, t, n, !1, o);
    }),
    (Pt.unmountComponentAtNode = function (t) {
      if (!Tl(t)) throw Error(i(40));
      return t._reactRootContainer
        ? (Er(function () {
            Rl(null, null, t, !1, function () {
              ((t._reactRootContainer = null), (t[Sn] = null));
            });
          }),
          !0)
        : !1;
    }),
    (Pt.unstable_batchedUpdates = $a),
    (Pt.unstable_renderSubtreeIntoContainer = function (t, n, o, a) {
      if (!Tl(o)) throw Error(i(200));
      if (t == null || t._reactInternals === void 0) throw Error(i(38));
      return Rl(t, n, o, !1, a);
    }),
    (Pt.version = "18.3.1-next-f1338f8080-20240426"),
    Pt
  );
}
var bp;
function nm() {
  if (bp) return nu.exports;
  bp = 1;
  function e() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (r) {
        console.error(r);
      }
  }
  return (e(), (nu.exports = Bx()), nu.exports);
}
var Pp;
function Ux() {
  if (Pp) return _l;
  Pp = 1;
  var e = nm();
  return ((_l.createRoot = e.createRoot), (_l.hydrateRoot = e.hydrateRoot), _l);
}
var Vx = Ux();
function Hx(e, r) {
  if (e instanceof RegExp) return { keys: !1, pattern: e };
  var i,
    l,
    s,
    u,
    c = [],
    f = "",
    m = e.split("/");
  for (m[0] || m.shift(); (s = m.shift()); )
    ((i = s[0]),
      i === "*"
        ? (c.push(i), (f += s[1] === "?" ? "(?:/(.*))?" : "/(.*)"))
        : i === ":"
          ? ((l = s.indexOf("?", 1)),
            (u = s.indexOf(".", 1)),
            c.push(s.substring(1, ~l ? l : ~u ? u : s.length)),
            (f += ~l && !~u ? "(?:/([^/]+?))?" : "/([^/]+?)"),
            ~u && (f += (~l ? "?" : "") + "\\" + s.substring(u)))
          : (f += "/" + s));
  return { keys: c, pattern: new RegExp("^" + f + (r ? "(?=$|/)" : "/?$"), "i") };
}
var S = es();
const rr = Jl(S),
  Ju = Ix({ __proto__: null, default: rr }, [S]);
var ou = { exports: {} },
  lu = {};
var Tp;
function $x() {
  if (Tp) return lu;
  Tp = 1;
  var e = es();
  function r(y, x) {
    return (y === x && (y !== 0 || 1 / y === 1 / x)) || (y !== y && x !== x);
  }
  var i = typeof Object.is == "function" ? Object.is : r,
    l = e.useState,
    s = e.useEffect,
    u = e.useLayoutEffect,
    c = e.useDebugValue;
  function f(y, x) {
    var v = x(),
      R = l({ inst: { value: v, getSnapshot: x } }),
      C = R[0].inst,
      b = R[1];
    return (
      u(
        function () {
          ((C.value = v), (C.getSnapshot = x), m(C) && b({ inst: C }));
        },
        [y, v, x],
      ),
      s(
        function () {
          return (
            m(C) && b({ inst: C }),
            y(function () {
              m(C) && b({ inst: C });
            })
          );
        },
        [y],
      ),
      c(v),
      v
    );
  }
  function m(y) {
    var x = y.getSnapshot;
    y = y.value;
    try {
      var v = x();
      return !i(y, v);
    } catch {
      return !0;
    }
  }
  function h(y, x) {
    return x();
  }
  var g =
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
      ? h
      : f;
  return (
    (lu.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : g),
    lu
  );
}
var Rp;
function Wx() {
  return (Rp || ((Rp = 1), (ou.exports = $x())), ou.exports);
}
var rm = Wx();
const Qx = Ju.useInsertionEffect,
  qx =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  Kx = qx ? S.useLayoutEffect : S.useEffect,
  Yx = Qx || Kx,
  im = (e) => {
    const r = S.useRef([e, (...i) => r[0](...i)]).current;
    return (
      Yx(() => {
        r[0] = e;
      }),
      r[1]
    );
  },
  Gx = "popstate",
  ec = "pushState",
  tc = "replaceState",
  Xx = "hashchange",
  Np = [Gx, ec, tc, Xx],
  Zx = (e) => {
    for (const r of Np) addEventListener(r, e);
    return () => {
      for (const r of Np) removeEventListener(r, e);
    };
  },
  om = (e, r) => rm.useSyncExternalStore(Zx, e, r),
  _p = () => location.search,
  Jx = ({ ssrSearch: e } = {}) => om(_p, e != null ? () => e : _p),
  Lp = () => location.pathname,
  e0 = ({ ssrPath: e } = {}) => om(Lp, e != null ? () => e : Lp),
  t0 = (e, { replace: r = !1, state: i = null } = {}) => history[r ? tc : ec](i, "", e),
  n0 = (e = {}) => [e0(e), t0],
  Ap = Symbol.for("wouter_v3");
if (typeof history < "u" && typeof window[Ap] > "u") {
  for (const e of [ec, tc]) {
    const r = history[e];
    history[e] = function () {
      const i = r.apply(this, arguments),
        l = new Event(e);
      return ((l.arguments = arguments), dispatchEvent(l), i);
    };
  }
  Object.defineProperty(window, Ap, { value: !0 });
}
const r0 = (e, r) =>
    r.toLowerCase().indexOf(e.toLowerCase()) ? "~" + r : r.slice(e.length) || "/",
  lm = (e = "") => (e === "/" ? "" : e),
  i0 = (e, r) => (e[0] === "~" ? e.slice(1) : lm(r) + e),
  o0 = (e = "", r) => r0(Op(lm(e)), Op(r)),
  Op = (e) => {
    try {
      return decodeURI(e);
    } catch {
      return e;
    }
  },
  sm = {
    hook: n0,
    searchHook: Jx,
    parser: Hx,
    base: "",
    ssrPath: void 0,
    ssrSearch: void 0,
    ssrContext: void 0,
    hrefs: (e) => e,
    aroundNav: (e, r, i) => e(r, i),
  },
  am = S.createContext(sm),
  ts = () => S.useContext(am),
  um = {},
  cm = S.createContext(um),
  l0 = () => S.useContext(cm),
  nc = (e) => {
    const [r, i] = e.hook(e);
    return [o0(e.base, r), im((l, s) => e.aroundNav(i, i0(l, e.base), s))];
  },
  fm = (e, r, i, l) => {
    const { pattern: s, keys: u } = r instanceof RegExp ? { keys: !1, pattern: r } : e(r || "*", l),
      c = s.exec(i) || [],
      [f, ...m] = c;
    return f !== void 0
      ? [
          !0,
          (() => {
            const h = u !== !1 ? Object.fromEntries(u.map((y, x) => [y, m[x]])) : c.groups;
            let g = { ...m };
            return (h && Object.assign(g, h), g);
          })(),
          ...(l ? [f] : []),
        ]
      : [!1, null];
  },
  dm = ({ children: e, ...r }) => {
    const i = ts(),
      l = r.hook ? sm : i;
    let s = l;
    const [u, c = r.ssrSearch ?? ""] = r.ssrPath?.split("?") ?? [];
    (u && ((r.ssrSearch = c), (r.ssrPath = u)),
      (r.hrefs = r.hrefs ?? r.hook?.hrefs),
      (r.searchHook = r.searchHook ?? r.hook?.searchHook));
    let f = S.useRef({}),
      m = f.current,
      h = m;
    for (let g in l) {
      const y = g === "base" ? l[g] + (r[g] ?? "") : (r[g] ?? l[g]);
      (m === h && y !== h[g] && (f.current = h = { ...h }),
        (h[g] = y),
        (y !== l[g] || y !== s[g]) && (s = h));
    }
    return S.createElement(am.Provider, { value: s, children: e });
  },
  Ip = ({ children: e, component: r }, i) =>
    r ? S.createElement(r, { params: i }) : typeof e == "function" ? e(i) : e,
  s0 = (e) => {
    let r = S.useRef(um);
    const i = r.current;
    return (r.current =
      Object.keys(e).length !== Object.keys(i).length ||
      Object.entries(e).some(([l, s]) => s !== i[l])
        ? e
        : i);
  },
  Mp = ({ path: e, nest: r, match: i, ...l }) => {
    const s = ts(),
      [u] = nc(s),
      [c, f, m] = i ?? fm(s.parser, e, u, r),
      h = s0({ ...l0(), ...f });
    if (!c) return null;
    const g = m ? S.createElement(dm, { base: m }, Ip(l, h)) : Ip(l, h);
    return S.createElement(cm.Provider, { value: h, children: g });
  };
S.forwardRef((e, r) => {
  const i = ts(),
    [l, s] = nc(i),
    {
      to: u = "",
      href: c = u,
      onClick: f,
      asChild: m,
      children: h,
      className: g,
      replace: y,
      state: x,
      transition: v,
      ...R
    } = e,
    C = im((N) => {
      N.ctrlKey ||
        N.metaKey ||
        N.altKey ||
        N.shiftKey ||
        N.button !== 0 ||
        (f?.(N), N.defaultPrevented || (N.preventDefault(), s(c, e)));
    }),
    b = i.hrefs(c[0] === "~" ? c.slice(1) : i.base + c, i);
  return m && S.isValidElement(h)
    ? S.cloneElement(h, { onClick: C, href: b })
    : S.createElement("a", {
        ...R,
        onClick: C,
        href: b,
        className: g?.call ? g(l === c) : g,
        children: h,
        ref: r,
      });
});
const pm = (e) =>
    Array.isArray(e)
      ? e.flatMap((r) => pm(r && r.type === S.Fragment ? r.props.children : r))
      : [e],
  a0 = ({ children: e, location: r }) => {
    const i = ts(),
      [l] = nc(i);
    for (const s of pm(e)) {
      let u = 0;
      if (S.isValidElement(s) && (u = fm(i.parser, s.props.path, r || l, s.props.nest))[0])
        return S.cloneElement(s, { match: u });
    }
    return null;
  },
  ao = { v: [] },
  Dp = () => ao.v.forEach((e) => e()),
  u0 = (e) => (
    ao.v.push(e) === 1 && addEventListener("hashchange", Dp),
    () => {
      ((ao.v = ao.v.filter((r) => r !== e)), ao.v.length || removeEventListener("hashchange", Dp));
    }
  ),
  c0 = () => "/" + location.hash.replace(/^#?\/?/, ""),
  f0 = (e, { state: r = null, replace: i = !1 } = {}) => {
    const l = location.href,
      [s, u] = e.replace(/^#?\/?/, "").split("?"),
      c = new URL(location.href);
    ((c.hash = `/${s}`), u && (c.search = u));
    const f = c.href;
    i ? history.replaceState(r, "", f) : history.pushState(r, "", f);
    const m =
      typeof HashChangeEvent < "u"
        ? new HashChangeEvent("hashchange", { oldURL: l, newURL: f })
        : new Event("hashchange", { detail: { oldURL: l, newURL: f } });
    dispatchEvent(m);
  },
  hm = ({ ssrPath: e = "/" } = {}) => [rm.useSyncExternalStore(u0, c0, () => e), f0];
hm.hrefs = (e) => "#" + e;
var ns = class {
    constructor() {
      ((this.listeners = new Set()), (this.subscribe = this.subscribe.bind(this)));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          (this.listeners.delete(e), this.onUnsubscribe());
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  d0 = class extends ns {
    #e;
    #n;
    #t;
    constructor() {
      (super(),
        (this.#t = (e) => {
          if (typeof window < "u" && window.addEventListener) {
            const r = () => e();
            return (
              window.addEventListener("visibilitychange", r, !1),
              () => {
                window.removeEventListener("visibilitychange", r);
              }
            );
          }
        }));
    }
    onSubscribe() {
      this.#n || this.setEventListener(this.#t);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#n?.(), (this.#n = void 0));
    }
    setEventListener(e) {
      ((this.#t = e),
        this.#n?.(),
        (this.#n = e((r) => {
          typeof r == "boolean" ? this.setFocused(r) : this.onFocus();
        })));
    }
    setFocused(e) {
      this.#e !== e && ((this.#e = e), this.onFocus());
    }
    onFocus() {
      const e = this.isFocused();
      this.listeners.forEach((r) => {
        r(e);
      });
    }
    isFocused() {
      return typeof this.#e == "boolean"
        ? this.#e
        : globalThis.document?.visibilityState !== "hidden";
    }
  },
  mm = new d0(),
  p0 = {
    setTimeout: (e, r) => setTimeout(e, r),
    clearTimeout: (e) => clearTimeout(e),
    setInterval: (e, r) => setInterval(e, r),
    clearInterval: (e) => clearInterval(e),
  },
  h0 = class {
    #e = p0;
    #n = !1;
    setTimeoutProvider(e) {
      this.#e = e;
    }
    setTimeout(e, r) {
      return this.#e.setTimeout(e, r);
    }
    clearTimeout(e) {
      this.#e.clearTimeout(e);
    }
    setInterval(e, r) {
      return this.#e.setInterval(e, r);
    }
    clearInterval(e) {
      this.#e.clearInterval(e);
    }
  },
  Tu = new h0();
function m0(e) {
  setTimeout(e, 0);
}
var g0 = typeof window > "u" || "Deno" in globalThis;
function on() {}
function y0(e, r) {
  return typeof e == "function" ? e(r) : e;
}
function v0(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function x0(e, r) {
  return Math.max(e + (r || 0) - Date.now(), 0);
}
function Ru(e, r) {
  return typeof e == "function" ? e(r) : e;
}
function w0(e, r) {
  return typeof e == "function" ? e(r) : e;
}
function jp(e, r) {
  const { type: i = "all", exact: l, fetchStatus: s, predicate: u, queryKey: c, stale: f } = e;
  if (c) {
    if (l) {
      if (r.queryHash !== rc(c, r.options)) return !1;
    } else if (!mo(r.queryKey, c)) return !1;
  }
  if (i !== "all") {
    const m = r.isActive();
    if ((i === "active" && !m) || (i === "inactive" && m)) return !1;
  }
  return !(
    (typeof f == "boolean" && r.isStale() !== f) ||
    (s && s !== r.state.fetchStatus) ||
    (u && !u(r))
  );
}
function zp(e, r) {
  const { exact: i, status: l, predicate: s, mutationKey: u } = e;
  if (u) {
    if (!r.options.mutationKey) return !1;
    if (i) {
      if (ho(r.options.mutationKey) !== ho(u)) return !1;
    } else if (!mo(r.options.mutationKey, u)) return !1;
  }
  return !((l && r.state.status !== l) || (s && !s(r)));
}
function rc(e, r) {
  return (r?.queryKeyHashFn || ho)(e);
}
function ho(e) {
  return JSON.stringify(e, (r, i) =>
    Nu(i)
      ? Object.keys(i)
          .sort()
          .reduce((l, s) => ((l[s] = i[s]), l), {})
      : i,
  );
}
function mo(e, r) {
  return e === r
    ? !0
    : typeof e != typeof r
      ? !1
      : e && r && typeof e == "object" && typeof r == "object"
        ? Object.keys(r).every((i) => mo(e[i], r[i]))
        : !1;
}
var S0 = Object.prototype.hasOwnProperty;
function gm(e, r, i = 0) {
  if (e === r) return e;
  if (i > 500) return r;
  const l = Fp(e) && Fp(r);
  if (!l && !(Nu(e) && Nu(r))) return r;
  const u = (l ? e : Object.keys(e)).length,
    c = l ? r : Object.keys(r),
    f = c.length,
    m = l ? new Array(f) : {};
  let h = 0;
  for (let g = 0; g < f; g++) {
    const y = l ? g : c[g],
      x = e[y],
      v = r[y];
    if (x === v) {
      ((m[y] = x), (l ? g < u : S0.call(e, y)) && h++);
      continue;
    }
    if (x === null || v === null || typeof x != "object" || typeof v != "object") {
      m[y] = v;
      continue;
    }
    const R = gm(x, v, i + 1);
    ((m[y] = R), R === x && h++);
  }
  return u === f && h === u ? e : m;
}
function Fp(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function Nu(e) {
  if (!Bp(e)) return !1;
  const r = e.constructor;
  if (r === void 0) return !0;
  const i = r.prototype;
  return !(
    !Bp(i) ||
    !i.hasOwnProperty("isPrototypeOf") ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function Bp(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function k0(e) {
  return new Promise((r) => {
    Tu.setTimeout(r, e);
  });
}
function C0(e, r, i) {
  return typeof i.structuralSharing == "function"
    ? i.structuralSharing(e, r)
    : i.structuralSharing !== !1
      ? gm(e, r)
      : r;
}
function E0(e, r, i = 0) {
  const l = [...e, r];
  return i && l.length > i ? l.slice(1) : l;
}
function b0(e, r, i = 0) {
  const l = [r, ...e];
  return i && l.length > i ? l.slice(0, -1) : l;
}
var ic = Symbol();
function ym(e, r) {
  return !e.queryFn && r?.initialPromise
    ? () => r.initialPromise
    : !e.queryFn || e.queryFn === ic
      ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`))
      : e.queryFn;
}
function P0(e, r, i) {
  let l = !1,
    s;
  return (
    Object.defineProperty(e, "signal", {
      enumerable: !0,
      get: () => (
        (s ??= r()),
        l || ((l = !0), s.aborted ? i() : s.addEventListener("abort", i, { once: !0 })),
        s
      ),
    }),
    e
  );
}
var vm = (() => {
  let e = () => g0;
  return {
    isServer() {
      return e();
    },
    setIsServer(r) {
      e = r;
    },
  };
})();
function T0() {
  let e, r;
  const i = new Promise((s, u) => {
    ((e = s), (r = u));
  });
  ((i.status = "pending"), i.catch(() => {}));
  function l(s) {
    (Object.assign(i, s), delete i.resolve, delete i.reject);
  }
  return (
    (i.resolve = (s) => {
      (l({ status: "fulfilled", value: s }), e(s));
    }),
    (i.reject = (s) => {
      (l({ status: "rejected", reason: s }), r(s));
    }),
    i
  );
}
var R0 = m0;
function N0() {
  let e = [],
    r = 0,
    i = (f) => {
      f();
    },
    l = (f) => {
      f();
    },
    s = R0;
  const u = (f) => {
      r
        ? e.push(f)
        : s(() => {
            i(f);
          });
    },
    c = () => {
      const f = e;
      ((e = []),
        f.length &&
          s(() => {
            l(() => {
              f.forEach((m) => {
                i(m);
              });
            });
          }));
    };
  return {
    batch: (f) => {
      let m;
      r++;
      try {
        m = f();
      } finally {
        (r--, r || c());
      }
      return m;
    },
    batchCalls:
      (f) =>
      (...m) => {
        u(() => {
          f(...m);
        });
      },
    schedule: u,
    setNotifyFunction: (f) => {
      i = f;
    },
    setBatchNotifyFunction: (f) => {
      l = f;
    },
    setScheduler: (f) => {
      s = f;
    },
  };
}
var xt = N0(),
  _0 = class extends ns {
    #e = !0;
    #n;
    #t;
    constructor() {
      (super(),
        (this.#t = (e) => {
          if (typeof window < "u" && window.addEventListener) {
            const r = () => e(!0),
              i = () => e(!1);
            return (
              window.addEventListener("online", r, !1),
              window.addEventListener("offline", i, !1),
              () => {
                (window.removeEventListener("online", r), window.removeEventListener("offline", i));
              }
            );
          }
        }));
    }
    onSubscribe() {
      this.#n || this.setEventListener(this.#t);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#n?.(), (this.#n = void 0));
    }
    setEventListener(e) {
      ((this.#t = e), this.#n?.(), (this.#n = e(this.setOnline.bind(this))));
    }
    setOnline(e) {
      this.#e !== e &&
        ((this.#e = e),
        this.listeners.forEach((i) => {
          i(e);
        }));
    }
    isOnline() {
      return this.#e;
    }
  },
  Wl = new _0();
function L0(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function xm(e) {
  return (e ?? "online") === "online" ? Wl.isOnline() : !0;
}
var _u = class extends Error {
  constructor(e) {
    (super("CancelledError"), (this.revert = e?.revert), (this.silent = e?.silent));
  }
};
function wm(e) {
  let r = !1,
    i = 0,
    l;
  const s = T0(),
    u = () => s.status !== "pending",
    c = (C) => {
      if (!u()) {
        const b = new _u(C);
        (x(b), e.onCancel?.(b));
      }
    },
    f = () => {
      r = !0;
    },
    m = () => {
      r = !1;
    },
    h = () => mm.isFocused() && (e.networkMode === "always" || Wl.isOnline()) && e.canRun(),
    g = () => xm(e.networkMode) && e.canRun(),
    y = (C) => {
      u() || (l?.(), s.resolve(C));
    },
    x = (C) => {
      u() || (l?.(), s.reject(C));
    },
    v = () =>
      new Promise((C) => {
        ((l = (b) => {
          (u() || h()) && C(b);
        }),
          e.onPause?.());
      }).then(() => {
        ((l = void 0), u() || e.onContinue?.());
      }),
    R = () => {
      if (u()) return;
      let C;
      const b = i === 0 ? e.initialPromise : void 0;
      try {
        C = b ?? e.fn();
      } catch (N) {
        C = Promise.reject(N);
      }
      Promise.resolve(C)
        .then(y)
        .catch((N) => {
          if (u()) return;
          const j = e.retry ?? (vm.isServer() ? 0 : 3),
            M = e.retryDelay ?? L0,
            F = typeof M == "function" ? M(i, N) : M,
            q = j === !0 || (typeof j == "number" && i < j) || (typeof j == "function" && j(i, N));
          if (r || !q) {
            x(N);
            return;
          }
          (i++,
            e.onFail?.(i, N),
            k0(F)
              .then(() => (h() ? void 0 : v()))
              .then(() => {
                r ? x(N) : R();
              }));
        });
    };
  return {
    promise: s,
    status: () => s.status,
    cancel: c,
    continue: () => (l?.(), s),
    cancelRetry: f,
    continueRetry: m,
    canStart: g,
    start: () => (g() ? R() : v().then(R), s),
  };
}
var Sm = class {
    #e;
    destroy() {
      this.clearGcTimeout();
    }
    scheduleGc() {
      (this.clearGcTimeout(),
        v0(this.gcTime) &&
          (this.#e = Tu.setTimeout(() => {
            this.optionalRemove();
          }, this.gcTime)));
    }
    updateGcTime(e) {
      this.gcTime = Math.max(this.gcTime || 0, e ?? (vm.isServer() ? 1 / 0 : 300 * 1e3));
    }
    clearGcTimeout() {
      this.#e && (Tu.clearTimeout(this.#e), (this.#e = void 0));
    }
  },
  A0 = class extends Sm {
    #e;
    #n;
    #t;
    #i;
    #r;
    #o;
    #l;
    constructor(e) {
      (super(),
        (this.#l = !1),
        (this.#o = e.defaultOptions),
        this.setOptions(e.options),
        (this.observers = []),
        (this.#i = e.client),
        (this.#t = this.#i.getQueryCache()),
        (this.queryKey = e.queryKey),
        (this.queryHash = e.queryHash),
        (this.#e = Vp(this.options)),
        (this.state = e.state ?? this.#e),
        this.scheduleGc());
    }
    get meta() {
      return this.options.meta;
    }
    get promise() {
      return this.#r?.promise;
    }
    setOptions(e) {
      if (
        ((this.options = { ...this.#o, ...e }),
        this.updateGcTime(this.options.gcTime),
        this.state && this.state.data === void 0)
      ) {
        const r = Vp(this.options);
        r.data !== void 0 && (this.setState(Up(r.data, r.dataUpdatedAt)), (this.#e = r));
      }
    }
    optionalRemove() {
      !this.observers.length && this.state.fetchStatus === "idle" && this.#t.remove(this);
    }
    setData(e, r) {
      const i = C0(this.state.data, e, this.options);
      return (
        this.#s({ data: i, type: "success", dataUpdatedAt: r?.updatedAt, manual: r?.manual }),
        i
      );
    }
    setState(e, r) {
      this.#s({ type: "setState", state: e, setStateOptions: r });
    }
    cancel(e) {
      const r = this.#r?.promise;
      return (this.#r?.cancel(e), r ? r.then(on).catch(on) : Promise.resolve());
    }
    destroy() {
      (super.destroy(), this.cancel({ silent: !0 }));
    }
    get resetState() {
      return this.#e;
    }
    reset() {
      (this.destroy(), this.setState(this.resetState));
    }
    isActive() {
      return this.observers.some((e) => w0(e.options.enabled, this) !== !1);
    }
    isDisabled() {
      return this.getObserversCount() > 0
        ? !this.isActive()
        : this.options.queryFn === ic || !this.isFetched();
    }
    isFetched() {
      return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
    }
    isStatic() {
      return this.getObserversCount() > 0
        ? this.observers.some((e) => Ru(e.options.staleTime, this) === "static")
        : !1;
    }
    isStale() {
      return this.getObserversCount() > 0
        ? this.observers.some((e) => e.getCurrentResult().isStale)
        : this.state.data === void 0 || this.state.isInvalidated;
    }
    isStaleByTime(e = 0) {
      return this.state.data === void 0
        ? !0
        : e === "static"
          ? !1
          : this.state.isInvalidated
            ? !0
            : !x0(this.state.dataUpdatedAt, e);
    }
    onFocus() {
      (this.observers.find((r) => r.shouldFetchOnWindowFocus())?.refetch({ cancelRefetch: !1 }),
        this.#r?.continue());
    }
    onOnline() {
      (this.observers.find((r) => r.shouldFetchOnReconnect())?.refetch({ cancelRefetch: !1 }),
        this.#r?.continue());
    }
    addObserver(e) {
      this.observers.includes(e) ||
        (this.observers.push(e),
        this.clearGcTimeout(),
        this.#t.notify({ type: "observerAdded", query: this, observer: e }));
    }
    removeObserver(e) {
      this.observers.includes(e) &&
        ((this.observers = this.observers.filter((r) => r !== e)),
        this.observers.length ||
          (this.#r &&
            (this.#l || this.#a() ? this.#r.cancel({ revert: !0 }) : this.#r.cancelRetry()),
          this.scheduleGc()),
        this.#t.notify({ type: "observerRemoved", query: this, observer: e }));
    }
    getObserversCount() {
      return this.observers.length;
    }
    #a() {
      return this.state.fetchStatus === "paused" && this.state.status === "pending";
    }
    invalidate() {
      this.state.isInvalidated || this.#s({ type: "invalidate" });
    }
    async fetch(e, r) {
      if (this.state.fetchStatus !== "idle" && this.#r?.status() !== "rejected") {
        if (this.state.data !== void 0 && r?.cancelRefetch) this.cancel({ silent: !0 });
        else if (this.#r) return (this.#r.continueRetry(), this.#r.promise);
      }
      if ((e && this.setOptions(e), !this.options.queryFn)) {
        const f = this.observers.find((m) => m.options.queryFn);
        f && this.setOptions(f.options);
      }
      const i = new AbortController(),
        l = (f) => {
          Object.defineProperty(f, "signal", {
            enumerable: !0,
            get: () => ((this.#l = !0), i.signal),
          });
        },
        s = () => {
          const f = ym(this.options, r),
            h = (() => {
              const g = { client: this.#i, queryKey: this.queryKey, meta: this.meta };
              return (l(g), g);
            })();
          return (
            (this.#l = !1),
            this.options.persister ? this.options.persister(f, h, this) : f(h)
          );
        },
        c = (() => {
          const f = {
            fetchOptions: r,
            options: this.options,
            queryKey: this.queryKey,
            client: this.#i,
            state: this.state,
            fetchFn: s,
          };
          return (l(f), f);
        })();
      (this.options.behavior?.onFetch(c, this),
        (this.#n = this.state),
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== c.fetchOptions?.meta) &&
          this.#s({ type: "fetch", meta: c.fetchOptions?.meta }),
        (this.#r = wm({
          initialPromise: r?.initialPromise,
          fn: c.fetchFn,
          onCancel: (f) => {
            (f instanceof _u && f.revert && this.setState({ ...this.#n, fetchStatus: "idle" }),
              i.abort());
          },
          onFail: (f, m) => {
            this.#s({ type: "failed", failureCount: f, error: m });
          },
          onPause: () => {
            this.#s({ type: "pause" });
          },
          onContinue: () => {
            this.#s({ type: "continue" });
          },
          retry: c.options.retry,
          retryDelay: c.options.retryDelay,
          networkMode: c.options.networkMode,
          canRun: () => !0,
        })));
      try {
        const f = await this.#r.start();
        if (f === void 0) throw new Error(`${this.queryHash} data is undefined`);
        return (
          this.setData(f),
          this.#t.config.onSuccess?.(f, this),
          this.#t.config.onSettled?.(f, this.state.error, this),
          f
        );
      } catch (f) {
        if (f instanceof _u) {
          if (f.silent) return this.#r.promise;
          if (f.revert) {
            if (this.state.data === void 0) throw f;
            return this.state.data;
          }
        }
        throw (
          this.#s({ type: "error", error: f }),
          this.#t.config.onError?.(f, this),
          this.#t.config.onSettled?.(this.state.data, f, this),
          f
        );
      } finally {
        this.scheduleGc();
      }
    }
    #s(e) {
      const r = (i) => {
        switch (e.type) {
          case "failed":
            return { ...i, fetchFailureCount: e.failureCount, fetchFailureReason: e.error };
          case "pause":
            return { ...i, fetchStatus: "paused" };
          case "continue":
            return { ...i, fetchStatus: "fetching" };
          case "fetch":
            return { ...i, ...O0(i.data, this.options), fetchMeta: e.meta ?? null };
          case "success":
            const l = {
              ...i,
              ...Up(e.data, e.dataUpdatedAt),
              dataUpdateCount: i.dataUpdateCount + 1,
              ...(!e.manual && {
                fetchStatus: "idle",
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
            return ((this.#n = e.manual ? l : void 0), l);
          case "error":
            const s = e.error;
            return {
              ...i,
              error: s,
              errorUpdateCount: i.errorUpdateCount + 1,
              errorUpdatedAt: Date.now(),
              fetchFailureCount: i.fetchFailureCount + 1,
              fetchFailureReason: s,
              fetchStatus: "idle",
              status: "error",
              isInvalidated: !0,
            };
          case "invalidate":
            return { ...i, isInvalidated: !0 };
          case "setState":
            return { ...i, ...e.state };
        }
      };
      ((this.state = r(this.state)),
        xt.batch(() => {
          (this.observers.forEach((i) => {
            i.onQueryUpdate();
          }),
            this.#t.notify({ query: this, type: "updated", action: e }));
        }));
    }
  };
function O0(e, r) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: xm(r.networkMode) ? "fetching" : "paused",
    ...(e === void 0 && { error: null, status: "pending" }),
  };
}
function Up(e, r) {
  return {
    data: e,
    dataUpdatedAt: r ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: "success",
  };
}
function Vp(e) {
  const r = typeof e.initialData == "function" ? e.initialData() : e.initialData,
    i = r !== void 0,
    l = i
      ? typeof e.initialDataUpdatedAt == "function"
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: r,
    dataUpdateCount: 0,
    dataUpdatedAt: i ? (l ?? Date.now()) : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: i ? "success" : "pending",
    fetchStatus: "idle",
  };
}
function Hp(e) {
  return {
    onFetch: (r, i) => {
      const l = r.options,
        s = r.fetchOptions?.meta?.fetchMore?.direction,
        u = r.state.data?.pages || [],
        c = r.state.data?.pageParams || [];
      let f = { pages: [], pageParams: [] },
        m = 0;
      const h = async () => {
        let g = !1;
        const y = (R) => {
            P0(
              R,
              () => r.signal,
              () => (g = !0),
            );
          },
          x = ym(r.options, r.fetchOptions),
          v = async (R, C, b) => {
            if (g) return Promise.reject();
            if (C == null && R.pages.length) return Promise.resolve(R);
            const j = (() => {
                const I = {
                  client: r.client,
                  queryKey: r.queryKey,
                  pageParam: C,
                  direction: b ? "backward" : "forward",
                  meta: r.options.meta,
                };
                return (y(I), I);
              })(),
              M = await x(j),
              { maxPages: F } = r.options,
              q = b ? b0 : E0;
            return { pages: q(R.pages, M, F), pageParams: q(R.pageParams, C, F) };
          };
        if (s && u.length) {
          const R = s === "backward",
            C = R ? I0 : $p,
            b = { pages: u, pageParams: c },
            N = C(l, b);
          f = await v(b, N, R);
        } else {
          const R = e ?? u.length;
          do {
            const C = m === 0 ? (c[0] ?? l.initialPageParam) : $p(l, f);
            if (m > 0 && C == null) break;
            ((f = await v(f, C)), m++);
          } while (m < R);
        }
        return f;
      };
      r.options.persister
        ? (r.fetchFn = () =>
            r.options.persister?.(
              h,
              { client: r.client, queryKey: r.queryKey, meta: r.options.meta, signal: r.signal },
              i,
            ))
        : (r.fetchFn = h);
    },
  };
}
function $p(e, { pages: r, pageParams: i }) {
  const l = r.length - 1;
  return r.length > 0 ? e.getNextPageParam(r[l], r, i[l], i) : void 0;
}
function I0(e, { pages: r, pageParams: i }) {
  return r.length > 0 ? e.getPreviousPageParam?.(r[0], r, i[0], i) : void 0;
}
var M0 = class extends Sm {
  #e;
  #n;
  #t;
  #i;
  constructor(e) {
    (super(),
      (this.#e = e.client),
      (this.mutationId = e.mutationId),
      (this.#t = e.mutationCache),
      (this.#n = []),
      (this.state = e.state || D0()),
      this.setOptions(e.options),
      this.scheduleGc());
  }
  setOptions(e) {
    ((this.options = e), this.updateGcTime(this.options.gcTime));
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(e) {
    this.#n.includes(e) ||
      (this.#n.push(e),
      this.clearGcTimeout(),
      this.#t.notify({ type: "observerAdded", mutation: this, observer: e }));
  }
  removeObserver(e) {
    ((this.#n = this.#n.filter((r) => r !== e)),
      this.scheduleGc(),
      this.#t.notify({ type: "observerRemoved", mutation: this, observer: e }));
  }
  optionalRemove() {
    this.#n.length || (this.state.status === "pending" ? this.scheduleGc() : this.#t.remove(this));
  }
  continue() {
    return this.#i?.continue() ?? this.execute(this.state.variables);
  }
  async execute(e) {
    const r = () => {
        this.#r({ type: "continue" });
      },
      i = { client: this.#e, meta: this.options.meta, mutationKey: this.options.mutationKey };
    this.#i = wm({
      fn: () =>
        this.options.mutationFn
          ? this.options.mutationFn(e, i)
          : Promise.reject(new Error("No mutationFn found")),
      onFail: (u, c) => {
        this.#r({ type: "failed", failureCount: u, error: c });
      },
      onPause: () => {
        this.#r({ type: "pause" });
      },
      onContinue: r,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => this.#t.canRun(this),
    });
    const l = this.state.status === "pending",
      s = !this.#i.canStart();
    try {
      if (l) r();
      else {
        (this.#r({ type: "pending", variables: e, isPaused: s }),
          this.#t.config.onMutate && (await this.#t.config.onMutate(e, this, i)));
        const c = await this.options.onMutate?.(e, i);
        c !== this.state.context &&
          this.#r({ type: "pending", context: c, variables: e, isPaused: s });
      }
      const u = await this.#i.start();
      return (
        await this.#t.config.onSuccess?.(u, e, this.state.context, this, i),
        await this.options.onSuccess?.(u, e, this.state.context, i),
        await this.#t.config.onSettled?.(
          u,
          null,
          this.state.variables,
          this.state.context,
          this,
          i,
        ),
        await this.options.onSettled?.(u, null, e, this.state.context, i),
        this.#r({ type: "success", data: u }),
        u
      );
    } catch (u) {
      try {
        await this.#t.config.onError?.(u, e, this.state.context, this, i);
      } catch (c) {
        Promise.reject(c);
      }
      try {
        await this.options.onError?.(u, e, this.state.context, i);
      } catch (c) {
        Promise.reject(c);
      }
      try {
        await this.#t.config.onSettled?.(
          void 0,
          u,
          this.state.variables,
          this.state.context,
          this,
          i,
        );
      } catch (c) {
        Promise.reject(c);
      }
      try {
        await this.options.onSettled?.(void 0, u, e, this.state.context, i);
      } catch (c) {
        Promise.reject(c);
      }
      throw (this.#r({ type: "error", error: u }), u);
    } finally {
      this.#t.runNext(this);
    }
  }
  #r(e) {
    const r = (i) => {
      switch (e.type) {
        case "failed":
          return { ...i, failureCount: e.failureCount, failureReason: e.error };
        case "pause":
          return { ...i, isPaused: !0 };
        case "continue":
          return { ...i, isPaused: !1 };
        case "pending":
          return {
            ...i,
            context: e.context,
            data: void 0,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: e.isPaused,
            status: "pending",
            variables: e.variables,
            submittedAt: Date.now(),
          };
        case "success":
          return {
            ...i,
            data: e.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: "success",
            isPaused: !1,
          };
        case "error":
          return {
            ...i,
            data: void 0,
            error: e.error,
            failureCount: i.failureCount + 1,
            failureReason: e.error,
            isPaused: !1,
            status: "error",
          };
      }
    };
    ((this.state = r(this.state)),
      xt.batch(() => {
        (this.#n.forEach((i) => {
          i.onMutationUpdate(e);
        }),
          this.#t.notify({ mutation: this, type: "updated", action: e }));
      }));
  }
};
function D0() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0,
  };
}
var j0 = class extends ns {
  constructor(e = {}) {
    (super(), (this.config = e), (this.#e = new Set()), (this.#n = new Map()), (this.#t = 0));
  }
  #e;
  #n;
  #t;
  build(e, r, i) {
    const l = new M0({
      client: e,
      mutationCache: this,
      mutationId: ++this.#t,
      options: e.defaultMutationOptions(r),
      state: i,
    });
    return (this.add(l), l);
  }
  add(e) {
    this.#e.add(e);
    const r = Ll(e);
    if (typeof r == "string") {
      const i = this.#n.get(r);
      i ? i.push(e) : this.#n.set(r, [e]);
    }
    this.notify({ type: "added", mutation: e });
  }
  remove(e) {
    if (this.#e.delete(e)) {
      const r = Ll(e);
      if (typeof r == "string") {
        const i = this.#n.get(r);
        if (i)
          if (i.length > 1) {
            const l = i.indexOf(e);
            l !== -1 && i.splice(l, 1);
          } else i[0] === e && this.#n.delete(r);
      }
    }
    this.notify({ type: "removed", mutation: e });
  }
  canRun(e) {
    const r = Ll(e);
    if (typeof r == "string") {
      const l = this.#n.get(r)?.find((s) => s.state.status === "pending");
      return !l || l === e;
    } else return !0;
  }
  runNext(e) {
    const r = Ll(e);
    return typeof r == "string"
      ? (this.#n
          .get(r)
          ?.find((l) => l !== e && l.state.isPaused)
          ?.continue() ?? Promise.resolve())
      : Promise.resolve();
  }
  clear() {
    xt.batch(() => {
      (this.#e.forEach((e) => {
        this.notify({ type: "removed", mutation: e });
      }),
        this.#e.clear(),
        this.#n.clear());
    });
  }
  getAll() {
    return Array.from(this.#e);
  }
  find(e) {
    const r = { exact: !0, ...e };
    return this.getAll().find((i) => zp(r, i));
  }
  findAll(e = {}) {
    return this.getAll().filter((r) => zp(e, r));
  }
  notify(e) {
    xt.batch(() => {
      this.listeners.forEach((r) => {
        r(e);
      });
    });
  }
  resumePausedMutations() {
    const e = this.getAll().filter((r) => r.state.isPaused);
    return xt.batch(() => Promise.all(e.map((r) => r.continue().catch(on))));
  }
};
function Ll(e) {
  return e.options.scope?.id;
}
var z0 = class extends ns {
    constructor(e = {}) {
      (super(), (this.config = e), (this.#e = new Map()));
    }
    #e;
    build(e, r, i) {
      const l = r.queryKey,
        s = r.queryHash ?? rc(l, r);
      let u = this.get(s);
      return (
        u ||
          ((u = new A0({
            client: e,
            queryKey: l,
            queryHash: s,
            options: e.defaultQueryOptions(r),
            state: i,
            defaultOptions: e.getQueryDefaults(l),
          })),
          this.add(u)),
        u
      );
    }
    add(e) {
      this.#e.has(e.queryHash) ||
        (this.#e.set(e.queryHash, e), this.notify({ type: "added", query: e }));
    }
    remove(e) {
      const r = this.#e.get(e.queryHash);
      r &&
        (e.destroy(),
        r === e && this.#e.delete(e.queryHash),
        this.notify({ type: "removed", query: e }));
    }
    clear() {
      xt.batch(() => {
        this.getAll().forEach((e) => {
          this.remove(e);
        });
      });
    }
    get(e) {
      return this.#e.get(e);
    }
    getAll() {
      return [...this.#e.values()];
    }
    find(e) {
      const r = { exact: !0, ...e };
      return this.getAll().find((i) => jp(r, i));
    }
    findAll(e = {}) {
      const r = this.getAll();
      return Object.keys(e).length > 0 ? r.filter((i) => jp(e, i)) : r;
    }
    notify(e) {
      xt.batch(() => {
        this.listeners.forEach((r) => {
          r(e);
        });
      });
    }
    onFocus() {
      xt.batch(() => {
        this.getAll().forEach((e) => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      xt.batch(() => {
        this.getAll().forEach((e) => {
          e.onOnline();
        });
      });
    }
  },
  F0 = class {
    #e;
    #n;
    #t;
    #i;
    #r;
    #o;
    #l;
    #a;
    constructor(e = {}) {
      ((this.#e = e.queryCache || new z0()),
        (this.#n = e.mutationCache || new j0()),
        (this.#t = e.defaultOptions || {}),
        (this.#i = new Map()),
        (this.#r = new Map()),
        (this.#o = 0));
    }
    mount() {
      (this.#o++,
        this.#o === 1 &&
          ((this.#l = mm.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onFocus());
          })),
          (this.#a = Wl.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onOnline());
          }))));
    }
    unmount() {
      (this.#o--,
        this.#o === 0 && (this.#l?.(), (this.#l = void 0), this.#a?.(), (this.#a = void 0)));
    }
    isFetching(e) {
      return this.#e.findAll({ ...e, fetchStatus: "fetching" }).length;
    }
    isMutating(e) {
      return this.#n.findAll({ ...e, status: "pending" }).length;
    }
    getQueryData(e) {
      const r = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(r.queryHash)?.state.data;
    }
    ensureQueryData(e) {
      const r = this.defaultQueryOptions(e),
        i = this.#e.build(this, r),
        l = i.state.data;
      return l === void 0
        ? this.fetchQuery(e)
        : (e.revalidateIfStale && i.isStaleByTime(Ru(r.staleTime, i)) && this.prefetchQuery(r),
          Promise.resolve(l));
    }
    getQueriesData(e) {
      return this.#e.findAll(e).map(({ queryKey: r, state: i }) => {
        const l = i.data;
        return [r, l];
      });
    }
    setQueryData(e, r, i) {
      const l = this.defaultQueryOptions({ queryKey: e }),
        u = this.#e.get(l.queryHash)?.state.data,
        c = y0(r, u);
      if (c !== void 0) return this.#e.build(this, l).setData(c, { ...i, manual: !0 });
    }
    setQueriesData(e, r, i) {
      return xt.batch(() =>
        this.#e.findAll(e).map(({ queryKey: l }) => [l, this.setQueryData(l, r, i)]),
      );
    }
    getQueryState(e) {
      const r = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(r.queryHash)?.state;
    }
    removeQueries(e) {
      const r = this.#e;
      xt.batch(() => {
        r.findAll(e).forEach((i) => {
          r.remove(i);
        });
      });
    }
    resetQueries(e, r) {
      const i = this.#e;
      return xt.batch(
        () => (
          i.findAll(e).forEach((l) => {
            l.reset();
          }),
          this.refetchQueries({ type: "active", ...e }, r)
        ),
      );
    }
    cancelQueries(e, r = {}) {
      const i = { revert: !0, ...r },
        l = xt.batch(() => this.#e.findAll(e).map((s) => s.cancel(i)));
      return Promise.all(l).then(on).catch(on);
    }
    invalidateQueries(e, r = {}) {
      return xt.batch(
        () => (
          this.#e.findAll(e).forEach((i) => {
            i.invalidate();
          }),
          e?.refetchType === "none"
            ? Promise.resolve()
            : this.refetchQueries({ ...e, type: e?.refetchType ?? e?.type ?? "active" }, r)
        ),
      );
    }
    refetchQueries(e, r = {}) {
      const i = { ...r, cancelRefetch: r.cancelRefetch ?? !0 },
        l = xt.batch(() =>
          this.#e
            .findAll(e)
            .filter((s) => !s.isDisabled() && !s.isStatic())
            .map((s) => {
              let u = s.fetch(void 0, i);
              return (
                i.throwOnError || (u = u.catch(on)),
                s.state.fetchStatus === "paused" ? Promise.resolve() : u
              );
            }),
        );
      return Promise.all(l).then(on);
    }
    fetchQuery(e) {
      const r = this.defaultQueryOptions(e);
      r.retry === void 0 && (r.retry = !1);
      const i = this.#e.build(this, r);
      return i.isStaleByTime(Ru(r.staleTime, i)) ? i.fetch(r) : Promise.resolve(i.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(on).catch(on);
    }
    fetchInfiniteQuery(e) {
      return ((e.behavior = Hp(e.pages)), this.fetchQuery(e));
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(on).catch(on);
    }
    ensureInfiniteQueryData(e) {
      return ((e.behavior = Hp(e.pages)), this.ensureQueryData(e));
    }
    resumePausedMutations() {
      return Wl.isOnline() ? this.#n.resumePausedMutations() : Promise.resolve();
    }
    getQueryCache() {
      return this.#e;
    }
    getMutationCache() {
      return this.#n;
    }
    getDefaultOptions() {
      return this.#t;
    }
    setDefaultOptions(e) {
      this.#t = e;
    }
    setQueryDefaults(e, r) {
      this.#i.set(ho(e), { queryKey: e, defaultOptions: r });
    }
    getQueryDefaults(e) {
      const r = [...this.#i.values()],
        i = {};
      return (
        r.forEach((l) => {
          mo(e, l.queryKey) && Object.assign(i, l.defaultOptions);
        }),
        i
      );
    }
    setMutationDefaults(e, r) {
      this.#r.set(ho(e), { mutationKey: e, defaultOptions: r });
    }
    getMutationDefaults(e) {
      const r = [...this.#r.values()],
        i = {};
      return (
        r.forEach((l) => {
          mo(e, l.mutationKey) && Object.assign(i, l.defaultOptions);
        }),
        i
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      const r = { ...this.#t.queries, ...this.getQueryDefaults(e.queryKey), ...e, _defaulted: !0 };
      return (
        r.queryHash || (r.queryHash = rc(r.queryKey, r)),
        r.refetchOnReconnect === void 0 && (r.refetchOnReconnect = r.networkMode !== "always"),
        r.throwOnError === void 0 && (r.throwOnError = !!r.suspense),
        !r.networkMode && r.persister && (r.networkMode = "offlineFirst"),
        r.queryFn === ic && (r.enabled = !1),
        r
      );
    }
    defaultMutationOptions(e) {
      return e?._defaulted
        ? e
        : {
            ...this.#t.mutations,
            ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
            ...e,
            _defaulted: !0,
          };
    }
    clear() {
      (this.#e.clear(), this.#n.clear());
    }
  },
  B0 = S.createContext(void 0),
  U0 = ({ client: e, children: r }) => (
    S.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e],
    ),
    E.jsx(B0.Provider, { value: e, children: r })
  );
const V0 = "port/5000".startsWith("__") ? "" : "port/5000";
async function H0(e) {
  if (!e.ok) {
    const r = (await e.text()) || e.statusText;
    throw new Error(`${e.status}: ${r}`);
  }
}
const $0 =
    ({ on401: e }) =>
    async ({ queryKey: r }) => {
      const i = await fetch(`${V0}${r.join("/")}`);
      return (await H0(i), await i.json());
    },
  W0 = new F0({
    defaultOptions: {
      queries: {
        queryFn: $0({ on401: "throw" }),
        refetchInterval: !1,
        refetchOnWindowFocus: !1,
        staleTime: 1 / 0,
        retry: !1,
      },
      mutations: { retry: !1 },
    },
  }),
  Q0 = 1,
  q0 = 1e6;
let su = 0;
function K0() {
  return ((su = (su + 1) % Number.MAX_SAFE_INTEGER), su.toString());
}
const au = new Map(),
  Wp = (e) => {
    if (au.has(e)) return;
    const r = setTimeout(() => {
      (au.delete(e), uo({ type: "REMOVE_TOAST", toastId: e }));
    }, q0);
    au.set(e, r);
  },
  Y0 = (e, r) => {
    switch (r.type) {
      case "ADD_TOAST":
        return { ...e, toasts: [r.toast, ...e.toasts].slice(0, Q0) };
      case "UPDATE_TOAST":
        return {
          ...e,
          toasts: e.toasts.map((i) => (i.id === r.toast.id ? { ...i, ...r.toast } : i)),
        };
      case "DISMISS_TOAST": {
        const { toastId: i } = r;
        return (
          i
            ? Wp(i)
            : e.toasts.forEach((l) => {
                Wp(l.id);
              }),
          {
            ...e,
            toasts: e.toasts.map((l) => (l.id === i || i === void 0 ? { ...l, open: !1 } : l)),
          }
        );
      }
      case "REMOVE_TOAST":
        return r.toastId === void 0
          ? { ...e, toasts: [] }
          : { ...e, toasts: e.toasts.filter((i) => i.id !== r.toastId) };
    }
  },
  Bl = [];
let Ul = { toasts: [] };
function uo(e) {
  ((Ul = Y0(Ul, e)),
    Bl.forEach((r) => {
      r(Ul);
    }));
}
function G0({ ...e }) {
  const r = K0(),
    i = (s) => uo({ type: "UPDATE_TOAST", toast: { ...s, id: r } }),
    l = () => uo({ type: "DISMISS_TOAST", toastId: r });
  return (
    uo({
      type: "ADD_TOAST",
      toast: {
        ...e,
        id: r,
        open: !0,
        onOpenChange: (s) => {
          s || l();
        },
      },
    }),
    { id: r, dismiss: l, update: i }
  );
}
function km() {
  const [e, r] = S.useState(Ul);
  return (
    S.useEffect(
      () => (
        Bl.push(r),
        () => {
          const i = Bl.indexOf(r);
          i > -1 && Bl.splice(i, 1);
        }
      ),
      [e],
    ),
    { ...e, toast: G0, dismiss: (i) => uo({ type: "DISMISS_TOAST", toastId: i }) }
  );
}
var rs = nm();
const X0 = Jl(rs);
function He(e, r, { checkForDefaultPrevented: i = !0 } = {}) {
  return function (s) {
    if ((e?.(s), i === !1 || !s.defaultPrevented)) return r?.(s);
  };
}
function Qp(e, r) {
  if (typeof e == "function") return e(r);
  e != null && (e.current = r);
}
function is(...e) {
  return (r) => {
    let i = !1;
    const l = e.map((s) => {
      const u = Qp(s, r);
      return (!i && typeof u == "function" && (i = !0), u);
    });
    if (i)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : Qp(e[s], null);
        }
      };
  };
}
function ft(...e) {
  return S.useCallback(is(...e), e);
}
function vo(e, r = []) {
  let i = [];
  function l(u, c) {
    const f = S.createContext(c),
      m = i.length;
    i = [...i, c];
    const h = (y) => {
      const { scope: x, children: v, ...R } = y,
        C = x?.[e]?.[m] || f,
        b = S.useMemo(() => R, Object.values(R));
      return E.jsx(C.Provider, { value: b, children: v });
    };
    h.displayName = u + "Provider";
    function g(y, x) {
      const v = x?.[e]?.[m] || f,
        R = S.useContext(v);
      if (R) return R;
      if (c !== void 0) return c;
      throw new Error(`\`${y}\` must be used within \`${u}\``);
    }
    return [h, g];
  }
  const s = () => {
    const u = i.map((c) => S.createContext(c));
    return function (f) {
      const m = f?.[e] || u;
      return S.useMemo(() => ({ [`__scope${e}`]: { ...f, [e]: m } }), [f, m]);
    };
  };
  return ((s.scopeName = e), [l, Z0(s, ...r)]);
}
function Z0(...e) {
  const r = e[0];
  if (e.length === 1) return r;
  const i = () => {
    const l = e.map((s) => ({ useScope: s(), scopeName: s.scopeName }));
    return function (u) {
      const c = l.reduce((f, { useScope: m, scopeName: h }) => {
        const y = m(u)[`__scope${h}`];
        return { ...f, ...y };
      }, {});
      return S.useMemo(() => ({ [`__scope${r.scopeName}`]: c }), [c]);
    };
  };
  return ((i.scopeName = r.scopeName), i);
}
function qp(e) {
  const r = J0(e),
    i = S.forwardRef((l, s) => {
      const { children: u, ...c } = l,
        f = S.Children.toArray(u),
        m = f.find(tw);
      if (m) {
        const h = m.props.children,
          g = f.map((y) =>
            y === m
              ? S.Children.count(h) > 1
                ? S.Children.only(null)
                : S.isValidElement(h)
                  ? h.props.children
                  : null
              : y,
          );
        return E.jsx(r, {
          ...c,
          ref: s,
          children: S.isValidElement(h) ? S.cloneElement(h, void 0, g) : null,
        });
      }
      return E.jsx(r, { ...c, ref: s, children: u });
    });
  return ((i.displayName = `${e}.Slot`), i);
}
function J0(e) {
  const r = S.forwardRef((i, l) => {
    const { children: s, ...u } = i;
    if (S.isValidElement(s)) {
      const c = rw(s),
        f = nw(u, s.props);
      return (s.type !== S.Fragment && (f.ref = l ? is(l, c) : c), S.cloneElement(s, f));
    }
    return S.Children.count(s) > 1 ? S.Children.only(null) : null;
  });
  return ((r.displayName = `${e}.SlotClone`), r);
}
var ew = Symbol("radix.slottable");
function tw(e) {
  return (
    S.isValidElement(e) &&
    typeof e.type == "function" &&
    "__radixId" in e.type &&
    e.type.__radixId === ew
  );
}
function nw(e, r) {
  const i = { ...r };
  for (const l in r) {
    const s = e[l],
      u = r[l];
    /^on[A-Z]/.test(l)
      ? s && u
        ? (i[l] = (...f) => {
            const m = u(...f);
            return (s(...f), m);
          })
        : s && (i[l] = s)
      : l === "style"
        ? (i[l] = { ...s, ...u })
        : l === "className" && (i[l] = [s, u].filter(Boolean).join(" "));
  }
  return { ...e, ...i };
}
function rw(e) {
  let r = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
    i = r && "isReactWarning" in r && r.isReactWarning;
  return i
    ? e.ref
    : ((r = Object.getOwnPropertyDescriptor(e, "ref")?.get),
      (i = r && "isReactWarning" in r && r.isReactWarning),
      i ? e.props.ref : e.props.ref || e.ref);
}
function Cm(e) {
  const r = e + "CollectionProvider",
    [i, l] = vo(r),
    [s, u] = i(r, { collectionRef: { current: null }, itemMap: new Map() }),
    c = (C) => {
      const { scope: b, children: N } = C,
        j = rr.useRef(null),
        M = rr.useRef(new Map()).current;
      return E.jsx(s, { scope: b, itemMap: M, collectionRef: j, children: N });
    };
  c.displayName = r;
  const f = e + "CollectionSlot",
    m = qp(f),
    h = rr.forwardRef((C, b) => {
      const { scope: N, children: j } = C,
        M = u(f, N),
        F = ft(b, M.collectionRef);
      return E.jsx(m, { ref: F, children: j });
    });
  h.displayName = f;
  const g = e + "CollectionItemSlot",
    y = "data-radix-collection-item",
    x = qp(g),
    v = rr.forwardRef((C, b) => {
      const { scope: N, children: j, ...M } = C,
        F = rr.useRef(null),
        q = ft(b, F),
        I = u(g, N);
      return (
        rr.useEffect(
          () => (
            I.itemMap.set(F, { ref: F, ...M }),
            () => {
              I.itemMap.delete(F);
            }
          ),
        ),
        E.jsx(x, { [y]: "", ref: q, children: j })
      );
    });
  v.displayName = g;
  function R(C) {
    const b = u(e + "CollectionConsumer", C);
    return rr.useCallback(() => {
      const j = b.collectionRef.current;
      if (!j) return [];
      const M = Array.from(j.querySelectorAll(`[${y}]`));
      return Array.from(b.itemMap.values()).sort(
        (I, K) => M.indexOf(I.ref.current) - M.indexOf(K.ref.current),
      );
    }, [b.collectionRef, b.itemMap]);
  }
  return [{ Provider: c, Slot: h, ItemSlot: v }, R, l];
}
function iw(e) {
  const r = ow(e),
    i = S.forwardRef((l, s) => {
      const { children: u, ...c } = l,
        f = S.Children.toArray(u),
        m = f.find(sw);
      if (m) {
        const h = m.props.children,
          g = f.map((y) =>
            y === m
              ? S.Children.count(h) > 1
                ? S.Children.only(null)
                : S.isValidElement(h)
                  ? h.props.children
                  : null
              : y,
          );
        return E.jsx(r, {
          ...c,
          ref: s,
          children: S.isValidElement(h) ? S.cloneElement(h, void 0, g) : null,
        });
      }
      return E.jsx(r, { ...c, ref: s, children: u });
    });
  return ((i.displayName = `${e}.Slot`), i);
}
function ow(e) {
  const r = S.forwardRef((i, l) => {
    const { children: s, ...u } = i;
    if (S.isValidElement(s)) {
      const c = uw(s),
        f = aw(u, s.props);
      return (s.type !== S.Fragment && (f.ref = l ? is(l, c) : c), S.cloneElement(s, f));
    }
    return S.Children.count(s) > 1 ? S.Children.only(null) : null;
  });
  return ((r.displayName = `${e}.SlotClone`), r);
}
var lw = Symbol("radix.slottable");
function sw(e) {
  return (
    S.isValidElement(e) &&
    typeof e.type == "function" &&
    "__radixId" in e.type &&
    e.type.__radixId === lw
  );
}
function aw(e, r) {
  const i = { ...r };
  for (const l in r) {
    const s = e[l],
      u = r[l];
    /^on[A-Z]/.test(l)
      ? s && u
        ? (i[l] = (...f) => {
            const m = u(...f);
            return (s(...f), m);
          })
        : s && (i[l] = s)
      : l === "style"
        ? (i[l] = { ...s, ...u })
        : l === "className" && (i[l] = [s, u].filter(Boolean).join(" "));
  }
  return { ...e, ...i };
}
function uw(e) {
  let r = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
    i = r && "isReactWarning" in r && r.isReactWarning;
  return i
    ? e.ref
    : ((r = Object.getOwnPropertyDescriptor(e, "ref")?.get),
      (i = r && "isReactWarning" in r && r.isReactWarning),
      i ? e.props.ref : e.props.ref || e.ref);
}
var cw = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ],
  nt = cw.reduce((e, r) => {
    const i = iw(`Primitive.${r}`),
      l = S.forwardRef((s, u) => {
        const { asChild: c, ...f } = s,
          m = c ? i : r;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          E.jsx(m, { ...f, ref: u })
        );
      });
    return ((l.displayName = `Primitive.${r}`), { ...e, [r]: l });
  }, {});
function Em(e, r) {
  e && rs.flushSync(() => e.dispatchEvent(r));
}
function ir(e) {
  const r = S.useRef(e);
  return (
    S.useEffect(() => {
      r.current = e;
    }),
    S.useMemo(
      () =>
        (...i) =>
          r.current?.(...i),
      [],
    )
  );
}
function fw(e, r = globalThis?.document) {
  const i = ir(e);
  S.useEffect(() => {
    const l = (s) => {
      s.key === "Escape" && i(s);
    };
    return (
      r.addEventListener("keydown", l, { capture: !0 }),
      () => r.removeEventListener("keydown", l, { capture: !0 })
    );
  }, [i, r]);
}
var dw = "DismissableLayer",
  Lu = "dismissableLayer.update",
  pw = "dismissableLayer.pointerDownOutside",
  hw = "dismissableLayer.focusOutside",
  Kp,
  bm = S.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  oc = S.forwardRef((e, r) => {
    const {
        disableOutsidePointerEvents: i = !1,
        onEscapeKeyDown: l,
        onPointerDownOutside: s,
        onFocusOutside: u,
        onInteractOutside: c,
        onDismiss: f,
        ...m
      } = e,
      h = S.useContext(bm),
      [g, y] = S.useState(null),
      x = g?.ownerDocument ?? globalThis?.document,
      [, v] = S.useState({}),
      R = ft(r, (K) => y(K)),
      C = Array.from(h.layers),
      [b] = [...h.layersWithOutsidePointerEventsDisabled].slice(-1),
      N = C.indexOf(b),
      j = g ? C.indexOf(g) : -1,
      M = h.layersWithOutsidePointerEventsDisabled.size > 0,
      F = j >= N,
      q = gw((K) => {
        const le = K.target,
          ae = [...h.branches].some((ie) => ie.contains(le));
        !F || ae || (s?.(K), c?.(K), K.defaultPrevented || f?.());
      }, x),
      I = yw((K) => {
        const le = K.target;
        [...h.branches].some((ie) => ie.contains(le)) ||
          (u?.(K), c?.(K), K.defaultPrevented || f?.());
      }, x);
    return (
      fw((K) => {
        j === h.layers.size - 1 && (l?.(K), !K.defaultPrevented && f && (K.preventDefault(), f()));
      }, x),
      S.useEffect(() => {
        if (g)
          return (
            i &&
              (h.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((Kp = x.body.style.pointerEvents), (x.body.style.pointerEvents = "none")),
              h.layersWithOutsidePointerEventsDisabled.add(g)),
            h.layers.add(g),
            Yp(),
            () => {
              i &&
                h.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (x.body.style.pointerEvents = Kp);
            }
          );
      }, [g, x, i, h]),
      S.useEffect(
        () => () => {
          g && (h.layers.delete(g), h.layersWithOutsidePointerEventsDisabled.delete(g), Yp());
        },
        [g, h],
      ),
      S.useEffect(() => {
        const K = () => v({});
        return (document.addEventListener(Lu, K), () => document.removeEventListener(Lu, K));
      }, []),
      E.jsx(nt.div, {
        ...m,
        ref: R,
        style: { pointerEvents: M ? (F ? "auto" : "none") : void 0, ...e.style },
        onFocusCapture: He(e.onFocusCapture, I.onFocusCapture),
        onBlurCapture: He(e.onBlurCapture, I.onBlurCapture),
        onPointerDownCapture: He(e.onPointerDownCapture, q.onPointerDownCapture),
      })
    );
  });
oc.displayName = dw;
var mw = "DismissableLayerBranch",
  Pm = S.forwardRef((e, r) => {
    const i = S.useContext(bm),
      l = S.useRef(null),
      s = ft(r, l);
    return (
      S.useEffect(() => {
        const u = l.current;
        if (u)
          return (
            i.branches.add(u),
            () => {
              i.branches.delete(u);
            }
          );
      }, [i.branches]),
      E.jsx(nt.div, { ...e, ref: s })
    );
  });
Pm.displayName = mw;
function gw(e, r = globalThis?.document) {
  const i = ir(e),
    l = S.useRef(!1),
    s = S.useRef(() => {});
  return (
    S.useEffect(() => {
      const u = (f) => {
          if (f.target && !l.current) {
            let m = function () {
              Tm(pw, i, h, { discrete: !0 });
            };
            const h = { originalEvent: f };
            f.pointerType === "touch"
              ? (r.removeEventListener("click", s.current),
                (s.current = m),
                r.addEventListener("click", s.current, { once: !0 }))
              : m();
          } else r.removeEventListener("click", s.current);
          l.current = !1;
        },
        c = window.setTimeout(() => {
          r.addEventListener("pointerdown", u);
        }, 0);
      return () => {
        (window.clearTimeout(c),
          r.removeEventListener("pointerdown", u),
          r.removeEventListener("click", s.current));
      };
    }, [r, i]),
    { onPointerDownCapture: () => (l.current = !0) }
  );
}
function yw(e, r = globalThis?.document) {
  const i = ir(e),
    l = S.useRef(!1);
  return (
    S.useEffect(() => {
      const s = (u) => {
        u.target && !l.current && Tm(hw, i, { originalEvent: u }, { discrete: !1 });
      };
      return (r.addEventListener("focusin", s), () => r.removeEventListener("focusin", s));
    }, [r, i]),
    { onFocusCapture: () => (l.current = !0), onBlurCapture: () => (l.current = !1) }
  );
}
function Yp() {
  const e = new CustomEvent(Lu);
  document.dispatchEvent(e);
}
function Tm(e, r, i, { discrete: l }) {
  const s = i.originalEvent.target,
    u = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: i });
  (r && s.addEventListener(e, r, { once: !0 }), l ? Em(s, u) : s.dispatchEvent(u));
}
var vw = oc,
  xw = Pm,
  or = globalThis?.document ? S.useLayoutEffect : () => {},
  ww = "Portal",
  Rm = S.forwardRef((e, r) => {
    const { container: i, ...l } = e,
      [s, u] = S.useState(!1);
    or(() => u(!0), []);
    const c = i || (s && globalThis?.document?.body);
    return c ? X0.createPortal(E.jsx(nt.div, { ...l, ref: r }), c) : null;
  });
Rm.displayName = ww;
function Sw(e, r) {
  return S.useReducer((i, l) => r[i][l] ?? i, e);
}
var lc = (e) => {
  const { present: r, children: i } = e,
    l = kw(r),
    s = typeof i == "function" ? i({ present: l.isPresent }) : S.Children.only(i),
    u = ft(l.ref, Cw(s));
  return typeof i == "function" || l.isPresent ? S.cloneElement(s, { ref: u }) : null;
};
lc.displayName = "Presence";
function kw(e) {
  const [r, i] = S.useState(),
    l = S.useRef(null),
    s = S.useRef(e),
    u = S.useRef("none"),
    c = e ? "mounted" : "unmounted",
    [f, m] = Sw(c, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    S.useEffect(() => {
      const h = Al(l.current);
      u.current = f === "mounted" ? h : "none";
    }, [f]),
    or(() => {
      const h = l.current,
        g = s.current;
      if (g !== e) {
        const x = u.current,
          v = Al(h);
        (e
          ? m("MOUNT")
          : v === "none" || h?.display === "none"
            ? m("UNMOUNT")
            : m(g && x !== v ? "ANIMATION_OUT" : "UNMOUNT"),
          (s.current = e));
      }
    }, [e, m]),
    or(() => {
      if (r) {
        let h;
        const g = r.ownerDocument.defaultView ?? window,
          y = (v) => {
            const C = Al(l.current).includes(CSS.escape(v.animationName));
            if (v.target === r && C && (m("ANIMATION_END"), !s.current)) {
              const b = r.style.animationFillMode;
              ((r.style.animationFillMode = "forwards"),
                (h = g.setTimeout(() => {
                  r.style.animationFillMode === "forwards" && (r.style.animationFillMode = b);
                })));
            }
          },
          x = (v) => {
            v.target === r && (u.current = Al(l.current));
          };
        return (
          r.addEventListener("animationstart", x),
          r.addEventListener("animationcancel", y),
          r.addEventListener("animationend", y),
          () => {
            (g.clearTimeout(h),
              r.removeEventListener("animationstart", x),
              r.removeEventListener("animationcancel", y),
              r.removeEventListener("animationend", y));
          }
        );
      } else m("ANIMATION_END");
    }, [r, m]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(f),
      ref: S.useCallback((h) => {
        ((l.current = h ? getComputedStyle(h) : null), i(h));
      }, []),
    }
  );
}
function Al(e) {
  return e?.animationName || "none";
}
function Cw(e) {
  let r = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
    i = r && "isReactWarning" in r && r.isReactWarning;
  return i
    ? e.ref
    : ((r = Object.getOwnPropertyDescriptor(e, "ref")?.get),
      (i = r && "isReactWarning" in r && r.isReactWarning),
      i ? e.props.ref : e.props.ref || e.ref);
}
var Ew = Ju[" useInsertionEffect ".trim().toString()] || or;
function Nm({ prop: e, defaultProp: r, onChange: i = () => {}, caller: l }) {
  const [s, u, c] = bw({ defaultProp: r, onChange: i }),
    f = e !== void 0,
    m = f ? e : s;
  {
    const g = S.useRef(e !== void 0);
    S.useEffect(() => {
      const y = g.current;
      (y !== f &&
        console.warn(
          `${l} is changing from ${y ? "controlled" : "uncontrolled"} to ${f ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`,
        ),
        (g.current = f));
    }, [f, l]);
  }
  const h = S.useCallback(
    (g) => {
      if (f) {
        const y = Pw(g) ? g(e) : g;
        y !== e && c.current?.(y);
      } else u(g);
    },
    [f, e, u, c],
  );
  return [m, h];
}
function bw({ defaultProp: e, onChange: r }) {
  const [i, l] = S.useState(e),
    s = S.useRef(i),
    u = S.useRef(r);
  return (
    Ew(() => {
      u.current = r;
    }, [r]),
    S.useEffect(() => {
      s.current !== i && (u.current?.(i), (s.current = i));
    }, [i, s]),
    [i, l, u]
  );
}
function Pw(e) {
  return typeof e == "function";
}
var Tw = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal",
  }),
  Rw = "VisuallyHidden",
  os = S.forwardRef((e, r) => E.jsx(nt.span, { ...e, ref: r, style: { ...Tw, ...e.style } }));
os.displayName = Rw;
var Nw = os,
  sc = "ToastProvider",
  [ac, _w, Lw] = Cm("Toast"),
  [_m] = vo("Toast", [Lw]),
  [Aw, ls] = _m(sc),
  Lm = (e) => {
    const {
        __scopeToast: r,
        label: i = "Notification",
        duration: l = 5e3,
        swipeDirection: s = "right",
        swipeThreshold: u = 50,
        children: c,
      } = e,
      [f, m] = S.useState(null),
      [h, g] = S.useState(0),
      y = S.useRef(!1),
      x = S.useRef(!1);
    return (
      i.trim() ||
        console.error(
          `Invalid prop \`label\` supplied to \`${sc}\`. Expected non-empty \`string\`.`,
        ),
      E.jsx(ac.Provider, {
        scope: r,
        children: E.jsx(Aw, {
          scope: r,
          label: i,
          duration: l,
          swipeDirection: s,
          swipeThreshold: u,
          toastCount: h,
          viewport: f,
          onViewportChange: m,
          onToastAdd: S.useCallback(() => g((v) => v + 1), []),
          onToastRemove: S.useCallback(() => g((v) => v - 1), []),
          isFocusedToastEscapeKeyDownRef: y,
          isClosePausedRef: x,
          children: c,
        }),
      })
    );
  };
Lm.displayName = sc;
var Am = "ToastViewport",
  Ow = ["F8"],
  Au = "toast.viewportPause",
  Ou = "toast.viewportResume",
  Om = S.forwardRef((e, r) => {
    const { __scopeToast: i, hotkey: l = Ow, label: s = "Notifications ({hotkey})", ...u } = e,
      c = ls(Am, i),
      f = _w(i),
      m = S.useRef(null),
      h = S.useRef(null),
      g = S.useRef(null),
      y = S.useRef(null),
      x = ft(r, y, c.onViewportChange),
      v = l.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      R = c.toastCount > 0;
    (S.useEffect(() => {
      const b = (N) => {
        l.length !== 0 && l.every((M) => N[M] || N.code === M) && y.current?.focus();
      };
      return (
        document.addEventListener("keydown", b),
        () => document.removeEventListener("keydown", b)
      );
    }, [l]),
      S.useEffect(() => {
        const b = m.current,
          N = y.current;
        if (R && b && N) {
          const j = () => {
              if (!c.isClosePausedRef.current) {
                const I = new CustomEvent(Au);
                (N.dispatchEvent(I), (c.isClosePausedRef.current = !0));
              }
            },
            M = () => {
              if (c.isClosePausedRef.current) {
                const I = new CustomEvent(Ou);
                (N.dispatchEvent(I), (c.isClosePausedRef.current = !1));
              }
            },
            F = (I) => {
              !b.contains(I.relatedTarget) && M();
            },
            q = () => {
              b.contains(document.activeElement) || M();
            };
          return (
            b.addEventListener("focusin", j),
            b.addEventListener("focusout", F),
            b.addEventListener("pointermove", j),
            b.addEventListener("pointerleave", q),
            window.addEventListener("blur", j),
            window.addEventListener("focus", M),
            () => {
              (b.removeEventListener("focusin", j),
                b.removeEventListener("focusout", F),
                b.removeEventListener("pointermove", j),
                b.removeEventListener("pointerleave", q),
                window.removeEventListener("blur", j),
                window.removeEventListener("focus", M));
            }
          );
        }
      }, [R, c.isClosePausedRef]));
    const C = S.useCallback(
      ({ tabbingDirection: b }) => {
        const j = f().map((M) => {
          const F = M.ref.current,
            q = [F, ...Qw(F)];
          return b === "forwards" ? q : q.reverse();
        });
        return (b === "forwards" ? j.reverse() : j).flat();
      },
      [f],
    );
    return (
      S.useEffect(() => {
        const b = y.current;
        if (b) {
          const N = (j) => {
            const M = j.altKey || j.ctrlKey || j.metaKey;
            if (j.key === "Tab" && !M) {
              const q = document.activeElement,
                I = j.shiftKey;
              if (j.target === b && I) {
                h.current?.focus();
                return;
              }
              const ae = C({ tabbingDirection: I ? "backwards" : "forwards" }),
                ie = ae.findIndex((Y) => Y === q);
              uu(ae.slice(ie + 1))
                ? j.preventDefault()
                : I
                  ? h.current?.focus()
                  : g.current?.focus();
            }
          };
          return (b.addEventListener("keydown", N), () => b.removeEventListener("keydown", N));
        }
      }, [f, C]),
      E.jsxs(xw, {
        ref: m,
        role: "region",
        "aria-label": s.replace("{hotkey}", v),
        tabIndex: -1,
        style: { pointerEvents: R ? void 0 : "none" },
        children: [
          R &&
            E.jsx(Iu, {
              ref: h,
              onFocusFromOutsideViewport: () => {
                const b = C({ tabbingDirection: "forwards" });
                uu(b);
              },
            }),
          E.jsx(ac.Slot, { scope: i, children: E.jsx(nt.ol, { tabIndex: -1, ...u, ref: x }) }),
          R &&
            E.jsx(Iu, {
              ref: g,
              onFocusFromOutsideViewport: () => {
                const b = C({ tabbingDirection: "backwards" });
                uu(b);
              },
            }),
        ],
      })
    );
  });
Om.displayName = Am;
var Im = "ToastFocusProxy",
  Iu = S.forwardRef((e, r) => {
    const { __scopeToast: i, onFocusFromOutsideViewport: l, ...s } = e,
      u = ls(Im, i);
    return E.jsx(os, {
      tabIndex: 0,
      ...s,
      ref: r,
      style: { position: "fixed" },
      onFocus: (c) => {
        const f = c.relatedTarget;
        !u.viewport?.contains(f) && l();
      },
    });
  });
Iu.displayName = Im;
var xo = "Toast",
  Iw = "toast.swipeStart",
  Mw = "toast.swipeMove",
  Dw = "toast.swipeCancel",
  jw = "toast.swipeEnd",
  Mm = S.forwardRef((e, r) => {
    const { forceMount: i, open: l, defaultOpen: s, onOpenChange: u, ...c } = e,
      [f, m] = Nm({ prop: l, defaultProp: s ?? !0, onChange: u, caller: xo });
    return E.jsx(lc, {
      present: i || f,
      children: E.jsx(Bw, {
        open: f,
        ...c,
        ref: r,
        onClose: () => m(!1),
        onPause: ir(e.onPause),
        onResume: ir(e.onResume),
        onSwipeStart: He(e.onSwipeStart, (h) => {
          h.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: He(e.onSwipeMove, (h) => {
          const { x: g, y } = h.detail.delta;
          (h.currentTarget.setAttribute("data-swipe", "move"),
            h.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${g}px`),
            h.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${y}px`));
        }),
        onSwipeCancel: He(e.onSwipeCancel, (h) => {
          (h.currentTarget.setAttribute("data-swipe", "cancel"),
            h.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            h.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            h.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
            h.currentTarget.style.removeProperty("--radix-toast-swipe-end-y"));
        }),
        onSwipeEnd: He(e.onSwipeEnd, (h) => {
          const { x: g, y } = h.detail.delta;
          (h.currentTarget.setAttribute("data-swipe", "end"),
            h.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            h.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            h.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${g}px`),
            h.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${y}px`),
            m(!1));
        }),
      }),
    });
  });
Mm.displayName = xo;
var [zw, Fw] = _m(xo, { onClose() {} }),
  Bw = S.forwardRef((e, r) => {
    const {
        __scopeToast: i,
        type: l = "foreground",
        duration: s,
        open: u,
        onClose: c,
        onEscapeKeyDown: f,
        onPause: m,
        onResume: h,
        onSwipeStart: g,
        onSwipeMove: y,
        onSwipeCancel: x,
        onSwipeEnd: v,
        ...R
      } = e,
      C = ls(xo, i),
      [b, N] = S.useState(null),
      j = ft(r, (H) => N(H)),
      M = S.useRef(null),
      F = S.useRef(null),
      q = s || C.duration,
      I = S.useRef(0),
      K = S.useRef(q),
      le = S.useRef(0),
      { onToastAdd: ae, onToastRemove: ie } = C,
      Y = ir(() => {
        (b?.contains(document.activeElement) && C.viewport?.focus(), c());
      }),
      W = S.useCallback(
        (H) => {
          !H ||
            H === 1 / 0 ||
            (window.clearTimeout(le.current),
            (I.current = new Date().getTime()),
            (le.current = window.setTimeout(Y, H)));
        },
        [Y],
      );
    (S.useEffect(() => {
      const H = C.viewport;
      if (H) {
        const Q = () => {
            (W(K.current), h?.());
          },
          ne = () => {
            const oe = new Date().getTime() - I.current;
            ((K.current = K.current - oe), window.clearTimeout(le.current), m?.());
          };
        return (
          H.addEventListener(Au, ne),
          H.addEventListener(Ou, Q),
          () => {
            (H.removeEventListener(Au, ne), H.removeEventListener(Ou, Q));
          }
        );
      }
    }, [C.viewport, q, m, h, W]),
      S.useEffect(() => {
        u && !C.isClosePausedRef.current && W(q);
      }, [u, q, C.isClosePausedRef, W]),
      S.useEffect(() => (ae(), () => ie()), [ae, ie]));
    const se = S.useMemo(() => (b ? Vm(b) : null), [b]);
    return C.viewport
      ? E.jsxs(E.Fragment, {
          children: [
            se &&
              E.jsx(Uw, {
                __scopeToast: i,
                role: "status",
                "aria-live": l === "foreground" ? "assertive" : "polite",
                children: se,
              }),
            E.jsx(zw, {
              scope: i,
              onClose: Y,
              children: rs.createPortal(
                E.jsx(ac.ItemSlot, {
                  scope: i,
                  children: E.jsx(vw, {
                    asChild: !0,
                    onEscapeKeyDown: He(f, () => {
                      (C.isFocusedToastEscapeKeyDownRef.current || Y(),
                        (C.isFocusedToastEscapeKeyDownRef.current = !1));
                    }),
                    children: E.jsx(nt.li, {
                      tabIndex: 0,
                      "data-state": u ? "open" : "closed",
                      "data-swipe-direction": C.swipeDirection,
                      ...R,
                      ref: j,
                      style: { userSelect: "none", touchAction: "none", ...e.style },
                      onKeyDown: He(e.onKeyDown, (H) => {
                        H.key === "Escape" &&
                          (f?.(H.nativeEvent),
                          H.nativeEvent.defaultPrevented ||
                            ((C.isFocusedToastEscapeKeyDownRef.current = !0), Y()));
                      }),
                      onPointerDown: He(e.onPointerDown, (H) => {
                        H.button === 0 && (M.current = { x: H.clientX, y: H.clientY });
                      }),
                      onPointerMove: He(e.onPointerMove, (H) => {
                        if (!M.current) return;
                        const Q = H.clientX - M.current.x,
                          ne = H.clientY - M.current.y,
                          oe = !!F.current,
                          U = ["left", "right"].includes(C.swipeDirection),
                          J = ["left", "up"].includes(C.swipeDirection) ? Math.min : Math.max,
                          k = U ? J(0, Q) : 0,
                          A = U ? 0 : J(0, ne),
                          $ = H.pointerType === "touch" ? 10 : 2,
                          P = { x: k, y: A },
                          he = { originalEvent: H, delta: P };
                        oe
                          ? ((F.current = P), Ol(Mw, y, he, { discrete: !1 }))
                          : Gp(P, C.swipeDirection, $)
                            ? ((F.current = P),
                              Ol(Iw, g, he, { discrete: !1 }),
                              H.target.setPointerCapture(H.pointerId))
                            : (Math.abs(Q) > $ || Math.abs(ne) > $) && (M.current = null);
                      }),
                      onPointerUp: He(e.onPointerUp, (H) => {
                        const Q = F.current,
                          ne = H.target;
                        if (
                          (ne.hasPointerCapture(H.pointerId) &&
                            ne.releasePointerCapture(H.pointerId),
                          (F.current = null),
                          (M.current = null),
                          Q)
                        ) {
                          const oe = H.currentTarget,
                            U = { originalEvent: H, delta: Q };
                          (Gp(Q, C.swipeDirection, C.swipeThreshold)
                            ? Ol(jw, v, U, { discrete: !0 })
                            : Ol(Dw, x, U, { discrete: !0 }),
                            oe.addEventListener("click", (J) => J.preventDefault(), { once: !0 }));
                        }
                      }),
                    }),
                  }),
                }),
                C.viewport,
              ),
            }),
          ],
        })
      : null;
  }),
  Uw = (e) => {
    const { __scopeToast: r, children: i, ...l } = e,
      s = ls(xo, r),
      [u, c] = S.useState(!1),
      [f, m] = S.useState(!1);
    return (
      $w(() => c(!0)),
      S.useEffect(() => {
        const h = window.setTimeout(() => m(!0), 1e3);
        return () => window.clearTimeout(h);
      }, []),
      f
        ? null
        : E.jsx(Rm, {
            asChild: !0,
            children: E.jsx(os, {
              ...l,
              children: u && E.jsxs(E.Fragment, { children: [s.label, " ", i] }),
            }),
          })
    );
  },
  Vw = "ToastTitle",
  Dm = S.forwardRef((e, r) => {
    const { __scopeToast: i, ...l } = e;
    return E.jsx(nt.div, { ...l, ref: r });
  });
Dm.displayName = Vw;
var Hw = "ToastDescription",
  jm = S.forwardRef((e, r) => {
    const { __scopeToast: i, ...l } = e;
    return E.jsx(nt.div, { ...l, ref: r });
  });
jm.displayName = Hw;
var zm = "ToastAction",
  Fm = S.forwardRef((e, r) => {
    const { altText: i, ...l } = e;
    return i.trim()
      ? E.jsx(Um, { altText: i, asChild: !0, children: E.jsx(uc, { ...l, ref: r }) })
      : (console.error(
          `Invalid prop \`altText\` supplied to \`${zm}\`. Expected non-empty \`string\`.`,
        ),
        null);
  });
Fm.displayName = zm;
var Bm = "ToastClose",
  uc = S.forwardRef((e, r) => {
    const { __scopeToast: i, ...l } = e,
      s = Fw(Bm, i);
    return E.jsx(Um, {
      asChild: !0,
      children: E.jsx(nt.button, {
        type: "button",
        ...l,
        ref: r,
        onClick: He(e.onClick, s.onClose),
      }),
    });
  });
uc.displayName = Bm;
var Um = S.forwardRef((e, r) => {
  const { __scopeToast: i, altText: l, ...s } = e;
  return E.jsx(nt.div, {
    "data-radix-toast-announce-exclude": "",
    "data-radix-toast-announce-alt": l || void 0,
    ...s,
    ref: r,
  });
});
function Vm(e) {
  const r = [];
  return (
    Array.from(e.childNodes).forEach((l) => {
      if ((l.nodeType === l.TEXT_NODE && l.textContent && r.push(l.textContent), Ww(l))) {
        const s = l.ariaHidden || l.hidden || l.style.display === "none",
          u = l.dataset.radixToastAnnounceExclude === "";
        if (!s)
          if (u) {
            const c = l.dataset.radixToastAnnounceAlt;
            c && r.push(c);
          } else r.push(...Vm(l));
      }
    }),
    r
  );
}
function Ol(e, r, i, { discrete: l }) {
  const s = i.originalEvent.currentTarget,
    u = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: i });
  (r && s.addEventListener(e, r, { once: !0 }), l ? Em(s, u) : s.dispatchEvent(u));
}
var Gp = (e, r, i = 0) => {
  const l = Math.abs(e.x),
    s = Math.abs(e.y),
    u = l > s;
  return r === "left" || r === "right" ? u && l > i : !u && s > i;
};
function $w(e = () => {}) {
  const r = ir(e);
  or(() => {
    let i = 0,
      l = 0;
    return (
      (i = window.requestAnimationFrame(() => (l = window.requestAnimationFrame(r)))),
      () => {
        (window.cancelAnimationFrame(i), window.cancelAnimationFrame(l));
      }
    );
  }, [r]);
}
function Ww(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function Qw(e) {
  const r = [],
    i = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (l) => {
        const s = l.tagName === "INPUT" && l.type === "hidden";
        return l.disabled || l.hidden || s
          ? NodeFilter.FILTER_SKIP
          : l.tabIndex >= 0
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
      },
    });
  for (; i.nextNode(); ) r.push(i.currentNode);
  return r;
}
function uu(e) {
  const r = document.activeElement;
  return e.some((i) => (i === r ? !0 : (i.focus(), document.activeElement !== r)));
}
var qw = Lm,
  Hm = Om,
  $m = Mm,
  Wm = Dm,
  Qm = jm,
  qm = Fm,
  Km = uc;
function Ym(e) {
  var r,
    i,
    l = "";
  if (typeof e == "string" || typeof e == "number") l += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var s = e.length;
      for (r = 0; r < s; r++) e[r] && (i = Ym(e[r])) && (l && (l += " "), (l += i));
    } else for (i in e) e[i] && (l && (l += " "), (l += i));
  return l;
}
function Gm() {
  for (var e, r, i = 0, l = "", s = arguments.length; i < s; i++)
    (e = arguments[i]) && (r = Ym(e)) && (l && (l += " "), (l += r));
  return l;
}
const Xp = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
  Zp = Gm,
  Xm = (e, r) => (i) => {
    var l;
    if (r?.variants == null) return Zp(e, i?.class, i?.className);
    const { variants: s, defaultVariants: u } = r,
      c = Object.keys(s).map((h) => {
        const g = i?.[h],
          y = u?.[h];
        if (g === null) return null;
        const x = Xp(g) || Xp(y);
        return s[h][x];
      }),
      f =
        i &&
        Object.entries(i).reduce((h, g) => {
          let [y, x] = g;
          return (x === void 0 || (h[y] = x), h);
        }, {}),
      m =
        r == null || (l = r.compoundVariants) === null || l === void 0
          ? void 0
          : l.reduce((h, g) => {
              let { class: y, className: x, ...v } = g;
              return Object.entries(v).every((R) => {
                let [C, b] = R;
                return Array.isArray(b) ? b.includes({ ...u, ...f }[C]) : { ...u, ...f }[C] === b;
              })
                ? [...h, y, x]
                : h;
            }, []);
    return Zp(e, c, m, i?.class, i?.className);
  };
const Kw = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  Zm = (...e) => e.filter((r, i, l) => !!r && l.indexOf(r) === i).join(" ");
var Yw = {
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
const Gw = S.forwardRef(
  (
    {
      color: e = "currentColor",
      size: r = 24,
      strokeWidth: i = 2,
      absoluteStrokeWidth: l,
      className: s = "",
      children: u,
      iconNode: c,
      ...f
    },
    m,
  ) =>
    S.createElement(
      "svg",
      {
        ref: m,
        ...Yw,
        width: r,
        height: r,
        stroke: e,
        strokeWidth: l ? (Number(i) * 24) / Number(r) : i,
        className: Zm("lucide", s),
        ...f,
      },
      [...c.map(([h, g]) => S.createElement(h, g)), ...(Array.isArray(u) ? u : [u])],
    ),
);
const Vt = (e, r) => {
  const i = S.forwardRef(({ className: l, ...s }, u) =>
    S.createElement(Gw, { ref: u, iconNode: r, className: Zm(`lucide-${Kw(e)}`, l), ...s }),
  );
  return ((i.displayName = `${e}`), i);
};
const Jp = Vt("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }],
]);
const eh = Vt("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
]);
const Il = Vt("Camera", [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg",
    },
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }],
]);
const th = Vt("ChevronDown", [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]);
const nh = Vt("ChevronUp", [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]);
const Xw = Vt("CircleAlert", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
]);
const Zw = Vt("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }],
]);
const Jw = Vt("Grid3x3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }],
]);
const e1 = Vt("LoaderCircle", [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]]);
const t1 = Vt("RotateCcw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
]);
const n1 = Vt("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx",
    },
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }],
]);
const r1 = Vt("Upload", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }],
]);
const Jm = Vt("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  cc = "-",
  i1 = (e) => {
    const r = l1(e),
      { conflictingClassGroups: i, conflictingClassGroupModifiers: l } = e;
    return {
      getClassGroupId: (c) => {
        const f = c.split(cc);
        return (f[0] === "" && f.length !== 1 && f.shift(), eg(f, r) || o1(c));
      },
      getConflictingClassGroupIds: (c, f) => {
        const m = i[c] || [];
        return f && l[c] ? [...m, ...l[c]] : m;
      },
    };
  },
  eg = (e, r) => {
    if (e.length === 0) return r.classGroupId;
    const i = e[0],
      l = r.nextPart.get(i),
      s = l ? eg(e.slice(1), l) : void 0;
    if (s) return s;
    if (r.validators.length === 0) return;
    const u = e.join(cc);
    return r.validators.find(({ validator: c }) => c(u))?.classGroupId;
  },
  rh = /^\[(.+)\]$/,
  o1 = (e) => {
    if (rh.test(e)) {
      const r = rh.exec(e)[1],
        i = r?.substring(0, r.indexOf(":"));
      if (i) return "arbitrary.." + i;
    }
  },
  l1 = (e) => {
    const { theme: r, prefix: i } = e,
      l = { nextPart: new Map(), validators: [] };
    return (
      a1(Object.entries(e.classGroups), i).forEach(([u, c]) => {
        Mu(c, l, u, r);
      }),
      l
    );
  },
  Mu = (e, r, i, l) => {
    e.forEach((s) => {
      if (typeof s == "string") {
        const u = s === "" ? r : ih(r, s);
        u.classGroupId = i;
        return;
      }
      if (typeof s == "function") {
        if (s1(s)) {
          Mu(s(l), r, i, l);
          return;
        }
        r.validators.push({ validator: s, classGroupId: i });
        return;
      }
      Object.entries(s).forEach(([u, c]) => {
        Mu(c, ih(r, u), i, l);
      });
    });
  },
  ih = (e, r) => {
    let i = e;
    return (
      r.split(cc).forEach((l) => {
        (i.nextPart.has(l) || i.nextPart.set(l, { nextPart: new Map(), validators: [] }),
          (i = i.nextPart.get(l)));
      }),
      i
    );
  },
  s1 = (e) => e.isThemeGetter,
  a1 = (e, r) =>
    r
      ? e.map(([i, l]) => {
          const s = l.map((u) =>
            typeof u == "string"
              ? r + u
              : typeof u == "object"
                ? Object.fromEntries(Object.entries(u).map(([c, f]) => [r + c, f]))
                : u,
          );
          return [i, s];
        })
      : e,
  u1 = (e) => {
    if (e < 1) return { get: () => {}, set: () => {} };
    let r = 0,
      i = new Map(),
      l = new Map();
    const s = (u, c) => {
      (i.set(u, c), r++, r > e && ((r = 0), (l = i), (i = new Map())));
    };
    return {
      get(u) {
        let c = i.get(u);
        if (c !== void 0) return c;
        if ((c = l.get(u)) !== void 0) return (s(u, c), c);
      },
      set(u, c) {
        i.has(u) ? i.set(u, c) : s(u, c);
      },
    };
  },
  tg = "!",
  c1 = (e) => {
    const { separator: r, experimentalParseClassName: i } = e,
      l = r.length === 1,
      s = r[0],
      u = r.length,
      c = (f) => {
        const m = [];
        let h = 0,
          g = 0,
          y;
        for (let b = 0; b < f.length; b++) {
          let N = f[b];
          if (h === 0) {
            if (N === s && (l || f.slice(b, b + u) === r)) {
              (m.push(f.slice(g, b)), (g = b + u));
              continue;
            }
            if (N === "/") {
              y = b;
              continue;
            }
          }
          N === "[" ? h++ : N === "]" && h--;
        }
        const x = m.length === 0 ? f : f.substring(g),
          v = x.startsWith(tg),
          R = v ? x.substring(1) : x,
          C = y && y > g ? y - g : void 0;
        return {
          modifiers: m,
          hasImportantModifier: v,
          baseClassName: R,
          maybePostfixModifierPosition: C,
        };
      };
    return i ? (f) => i({ className: f, parseClassName: c }) : c;
  },
  f1 = (e) => {
    if (e.length <= 1) return e;
    const r = [];
    let i = [];
    return (
      e.forEach((l) => {
        l[0] === "[" ? (r.push(...i.sort(), l), (i = [])) : i.push(l);
      }),
      r.push(...i.sort()),
      r
    );
  },
  d1 = (e) => ({ cache: u1(e.cacheSize), parseClassName: c1(e), ...i1(e) }),
  p1 = /\s+/,
  h1 = (e, r) => {
    const { parseClassName: i, getClassGroupId: l, getConflictingClassGroupIds: s } = r,
      u = [],
      c = e.trim().split(p1);
    let f = "";
    for (let m = c.length - 1; m >= 0; m -= 1) {
      const h = c[m],
        {
          modifiers: g,
          hasImportantModifier: y,
          baseClassName: x,
          maybePostfixModifierPosition: v,
        } = i(h);
      let R = !!v,
        C = l(R ? x.substring(0, v) : x);
      if (!C) {
        if (!R) {
          f = h + (f.length > 0 ? " " + f : f);
          continue;
        }
        if (((C = l(x)), !C)) {
          f = h + (f.length > 0 ? " " + f : f);
          continue;
        }
        R = !1;
      }
      const b = f1(g).join(":"),
        N = y ? b + tg : b,
        j = N + C;
      if (u.includes(j)) continue;
      u.push(j);
      const M = s(C, R);
      for (let F = 0; F < M.length; ++F) {
        const q = M[F];
        u.push(N + q);
      }
      f = h + (f.length > 0 ? " " + f : f);
    }
    return f;
  };
function m1() {
  let e = 0,
    r,
    i,
    l = "";
  for (; e < arguments.length; ) (r = arguments[e++]) && (i = ng(r)) && (l && (l += " "), (l += i));
  return l;
}
const ng = (e) => {
  if (typeof e == "string") return e;
  let r,
    i = "";
  for (let l = 0; l < e.length; l++) e[l] && (r = ng(e[l])) && (i && (i += " "), (i += r));
  return i;
};
function g1(e, ...r) {
  let i,
    l,
    s,
    u = c;
  function c(m) {
    const h = r.reduce((g, y) => y(g), e());
    return ((i = d1(h)), (l = i.cache.get), (s = i.cache.set), (u = f), f(m));
  }
  function f(m) {
    const h = l(m);
    if (h) return h;
    const g = h1(m, i);
    return (s(m, g), g);
  }
  return function () {
    return u(m1.apply(null, arguments));
  };
}
const Ve = (e) => {
    const r = (i) => i[e] || [];
    return ((r.isThemeGetter = !0), r);
  },
  rg = /^\[(?:([a-z-]+):)?(.+)\]$/i,
  y1 = /^\d+\/\d+$/,
  v1 = new Set(["px", "full", "screen"]),
  x1 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  w1 =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  S1 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  k1 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  C1 =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  Nn = (e) => si(e) || v1.has(e) || y1.test(e),
  er = (e) => pi(e, "length", L1),
  si = (e) => !!e && !Number.isNaN(Number(e)),
  cu = (e) => pi(e, "number", si),
  no = (e) => !!e && Number.isInteger(Number(e)),
  E1 = (e) => e.endsWith("%") && si(e.slice(0, -1)),
  be = (e) => rg.test(e),
  tr = (e) => x1.test(e),
  b1 = new Set(["length", "size", "percentage"]),
  P1 = (e) => pi(e, b1, ig),
  T1 = (e) => pi(e, "position", ig),
  R1 = new Set(["image", "url"]),
  N1 = (e) => pi(e, R1, O1),
  _1 = (e) => pi(e, "", A1),
  ro = () => !0,
  pi = (e, r, i) => {
    const l = rg.exec(e);
    return l ? (l[1] ? (typeof r == "string" ? l[1] === r : r.has(l[1])) : i(l[2])) : !1;
  },
  L1 = (e) => w1.test(e) && !S1.test(e),
  ig = () => !1,
  A1 = (e) => k1.test(e),
  O1 = (e) => C1.test(e),
  I1 = () => {
    const e = Ve("colors"),
      r = Ve("spacing"),
      i = Ve("blur"),
      l = Ve("brightness"),
      s = Ve("borderColor"),
      u = Ve("borderRadius"),
      c = Ve("borderSpacing"),
      f = Ve("borderWidth"),
      m = Ve("contrast"),
      h = Ve("grayscale"),
      g = Ve("hueRotate"),
      y = Ve("invert"),
      x = Ve("gap"),
      v = Ve("gradientColorStops"),
      R = Ve("gradientColorStopPositions"),
      C = Ve("inset"),
      b = Ve("margin"),
      N = Ve("opacity"),
      j = Ve("padding"),
      M = Ve("saturate"),
      F = Ve("scale"),
      q = Ve("sepia"),
      I = Ve("skew"),
      K = Ve("space"),
      le = Ve("translate"),
      ae = () => ["auto", "contain", "none"],
      ie = () => ["auto", "hidden", "clip", "visible", "scroll"],
      Y = () => ["auto", be, r],
      W = () => [be, r],
      se = () => ["", Nn, er],
      H = () => ["auto", si, be],
      Q = () => [
        "bottom",
        "center",
        "left",
        "left-bottom",
        "left-top",
        "right",
        "right-bottom",
        "right-top",
        "top",
      ],
      ne = () => ["solid", "dashed", "dotted", "double", "none"],
      oe = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      U = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
      J = () => ["", "0", be],
      k = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
      A = () => [si, be];
    return {
      cacheSize: 500,
      separator: ":",
      theme: {
        colors: [ro],
        spacing: [Nn, er],
        blur: ["none", "", tr, be],
        brightness: A(),
        borderColor: [e],
        borderRadius: ["none", "", "full", tr, be],
        borderSpacing: W(),
        borderWidth: se(),
        contrast: A(),
        grayscale: J(),
        hueRotate: A(),
        invert: J(),
        gap: W(),
        gradientColorStops: [e],
        gradientColorStopPositions: [E1, er],
        inset: Y(),
        margin: Y(),
        opacity: A(),
        padding: W(),
        saturate: A(),
        scale: A(),
        sepia: J(),
        skew: A(),
        space: W(),
        translate: W(),
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", "video", be] }],
        container: ["container"],
        columns: [{ columns: [tr] }],
        "break-after": [{ "break-after": k() }],
        "break-before": [{ "break-before": k() }],
        "break-inside": [{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] }],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [{ object: ["contain", "cover", "fill", "none", "scale-down"] }],
        "object-position": [{ object: [...Q(), be] }],
        overflow: [{ overflow: ie() }],
        "overflow-x": [{ "overflow-x": ie() }],
        "overflow-y": [{ "overflow-y": ie() }],
        overscroll: [{ overscroll: ae() }],
        "overscroll-x": [{ "overscroll-x": ae() }],
        "overscroll-y": [{ "overscroll-y": ae() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: [C] }],
        "inset-x": [{ "inset-x": [C] }],
        "inset-y": [{ "inset-y": [C] }],
        start: [{ start: [C] }],
        end: [{ end: [C] }],
        top: [{ top: [C] }],
        right: [{ right: [C] }],
        bottom: [{ bottom: [C] }],
        left: [{ left: [C] }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: ["auto", no, be] }],
        basis: [{ basis: Y() }],
        "flex-direction": [{ flex: ["row", "row-reverse", "col", "col-reverse"] }],
        "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }],
        flex: [{ flex: ["1", "auto", "initial", "none", be] }],
        grow: [{ grow: J() }],
        shrink: [{ shrink: J() }],
        order: [{ order: ["first", "last", "none", no, be] }],
        "grid-cols": [{ "grid-cols": [ro] }],
        "col-start-end": [{ col: ["auto", { span: ["full", no, be] }, be] }],
        "col-start": [{ "col-start": H() }],
        "col-end": [{ "col-end": H() }],
        "grid-rows": [{ "grid-rows": [ro] }],
        "row-start-end": [{ row: ["auto", { span: [no, be] }, be] }],
        "row-start": [{ "row-start": H() }],
        "row-end": [{ "row-end": H() }],
        "grid-flow": [{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] }],
        "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", be] }],
        "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", be] }],
        gap: [{ gap: [x] }],
        "gap-x": [{ "gap-x": [x] }],
        "gap-y": [{ "gap-y": [x] }],
        "justify-content": [{ justify: ["normal", ...U()] }],
        "justify-items": [{ "justify-items": ["start", "end", "center", "stretch"] }],
        "justify-self": [{ "justify-self": ["auto", "start", "end", "center", "stretch"] }],
        "align-content": [{ content: ["normal", ...U(), "baseline"] }],
        "align-items": [{ items: ["start", "end", "center", "baseline", "stretch"] }],
        "align-self": [{ self: ["auto", "start", "end", "center", "stretch", "baseline"] }],
        "place-content": [{ "place-content": [...U(), "baseline"] }],
        "place-items": [{ "place-items": ["start", "end", "center", "baseline", "stretch"] }],
        "place-self": [{ "place-self": ["auto", "start", "end", "center", "stretch"] }],
        p: [{ p: [j] }],
        px: [{ px: [j] }],
        py: [{ py: [j] }],
        ps: [{ ps: [j] }],
        pe: [{ pe: [j] }],
        pt: [{ pt: [j] }],
        pr: [{ pr: [j] }],
        pb: [{ pb: [j] }],
        pl: [{ pl: [j] }],
        m: [{ m: [b] }],
        mx: [{ mx: [b] }],
        my: [{ my: [b] }],
        ms: [{ ms: [b] }],
        me: [{ me: [b] }],
        mt: [{ mt: [b] }],
        mr: [{ mr: [b] }],
        mb: [{ mb: [b] }],
        ml: [{ ml: [b] }],
        "space-x": [{ "space-x": [K] }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": [K] }],
        "space-y-reverse": ["space-y-reverse"],
        w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", be, r] }],
        "min-w": [{ "min-w": [be, r, "min", "max", "fit"] }],
        "max-w": [
          { "max-w": [be, r, "none", "full", "min", "max", "fit", "prose", { screen: [tr] }, tr] },
        ],
        h: [{ h: [be, r, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }],
        "min-h": [{ "min-h": [be, r, "min", "max", "fit", "svh", "lvh", "dvh"] }],
        "max-h": [{ "max-h": [be, r, "min", "max", "fit", "svh", "lvh", "dvh"] }],
        size: [{ size: [be, r, "auto", "min", "max", "fit"] }],
        "font-size": [{ text: ["base", tr, er] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [
          {
            font: [
              "thin",
              "extralight",
              "light",
              "normal",
              "medium",
              "semibold",
              "bold",
              "extrabold",
              "black",
              cu,
            ],
          },
        ],
        "font-family": [{ font: [ro] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", be] }],
        "line-clamp": [{ "line-clamp": ["none", si, cu] }],
        leading: [{ leading: ["none", "tight", "snug", "normal", "relaxed", "loose", Nn, be] }],
        "list-image": [{ "list-image": ["none", be] }],
        "list-style-type": [{ list: ["none", "disc", "decimal", be] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "placeholder-color": [{ placeholder: [e] }],
        "placeholder-opacity": [{ "placeholder-opacity": [N] }],
        "text-alignment": [{ text: ["left", "center", "right", "justify", "start", "end"] }],
        "text-color": [{ text: [e] }],
        "text-opacity": [{ "text-opacity": [N] }],
        "text-decoration": ["underline", "overline", "line-through", "no-underline"],
        "text-decoration-style": [{ decoration: [...ne(), "wavy"] }],
        "text-decoration-thickness": [{ decoration: ["auto", "from-font", Nn, er] }],
        "underline-offset": [{ "underline-offset": ["auto", Nn, be] }],
        "text-decoration-color": [{ decoration: [e] }],
        "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: W() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              be,
            ],
          },
        ],
        whitespace: [
          { whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"] },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", be] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-opacity": [{ "bg-opacity": [N] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: [...Q(), T1] }],
        "bg-repeat": [{ bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] }],
        "bg-size": [{ bg: ["auto", "cover", "contain", P1] }],
        "bg-image": [
          { bg: ["none", { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }, N1] },
        ],
        "bg-color": [{ bg: [e] }],
        "gradient-from-pos": [{ from: [R] }],
        "gradient-via-pos": [{ via: [R] }],
        "gradient-to-pos": [{ to: [R] }],
        "gradient-from": [{ from: [v] }],
        "gradient-via": [{ via: [v] }],
        "gradient-to": [{ to: [v] }],
        rounded: [{ rounded: [u] }],
        "rounded-s": [{ "rounded-s": [u] }],
        "rounded-e": [{ "rounded-e": [u] }],
        "rounded-t": [{ "rounded-t": [u] }],
        "rounded-r": [{ "rounded-r": [u] }],
        "rounded-b": [{ "rounded-b": [u] }],
        "rounded-l": [{ "rounded-l": [u] }],
        "rounded-ss": [{ "rounded-ss": [u] }],
        "rounded-se": [{ "rounded-se": [u] }],
        "rounded-ee": [{ "rounded-ee": [u] }],
        "rounded-es": [{ "rounded-es": [u] }],
        "rounded-tl": [{ "rounded-tl": [u] }],
        "rounded-tr": [{ "rounded-tr": [u] }],
        "rounded-br": [{ "rounded-br": [u] }],
        "rounded-bl": [{ "rounded-bl": [u] }],
        "border-w": [{ border: [f] }],
        "border-w-x": [{ "border-x": [f] }],
        "border-w-y": [{ "border-y": [f] }],
        "border-w-s": [{ "border-s": [f] }],
        "border-w-e": [{ "border-e": [f] }],
        "border-w-t": [{ "border-t": [f] }],
        "border-w-r": [{ "border-r": [f] }],
        "border-w-b": [{ "border-b": [f] }],
        "border-w-l": [{ "border-l": [f] }],
        "border-opacity": [{ "border-opacity": [N] }],
        "border-style": [{ border: [...ne(), "hidden"] }],
        "divide-x": [{ "divide-x": [f] }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": [f] }],
        "divide-y-reverse": ["divide-y-reverse"],
        "divide-opacity": [{ "divide-opacity": [N] }],
        "divide-style": [{ divide: ne() }],
        "border-color": [{ border: [s] }],
        "border-color-x": [{ "border-x": [s] }],
        "border-color-y": [{ "border-y": [s] }],
        "border-color-s": [{ "border-s": [s] }],
        "border-color-e": [{ "border-e": [s] }],
        "border-color-t": [{ "border-t": [s] }],
        "border-color-r": [{ "border-r": [s] }],
        "border-color-b": [{ "border-b": [s] }],
        "border-color-l": [{ "border-l": [s] }],
        "divide-color": [{ divide: [s] }],
        "outline-style": [{ outline: ["", ...ne()] }],
        "outline-offset": [{ "outline-offset": [Nn, be] }],
        "outline-w": [{ outline: [Nn, er] }],
        "outline-color": [{ outline: [e] }],
        "ring-w": [{ ring: se() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: [e] }],
        "ring-opacity": [{ "ring-opacity": [N] }],
        "ring-offset-w": [{ "ring-offset": [Nn, er] }],
        "ring-offset-color": [{ "ring-offset": [e] }],
        shadow: [{ shadow: ["", "inner", "none", tr, _1] }],
        "shadow-color": [{ shadow: [ro] }],
        opacity: [{ opacity: [N] }],
        "mix-blend": [{ "mix-blend": [...oe(), "plus-lighter", "plus-darker"] }],
        "bg-blend": [{ "bg-blend": oe() }],
        filter: [{ filter: ["", "none"] }],
        blur: [{ blur: [i] }],
        brightness: [{ brightness: [l] }],
        contrast: [{ contrast: [m] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", tr, be] }],
        grayscale: [{ grayscale: [h] }],
        "hue-rotate": [{ "hue-rotate": [g] }],
        invert: [{ invert: [y] }],
        saturate: [{ saturate: [M] }],
        sepia: [{ sepia: [q] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none"] }],
        "backdrop-blur": [{ "backdrop-blur": [i] }],
        "backdrop-brightness": [{ "backdrop-brightness": [l] }],
        "backdrop-contrast": [{ "backdrop-contrast": [m] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [h] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [g] }],
        "backdrop-invert": [{ "backdrop-invert": [y] }],
        "backdrop-opacity": [{ "backdrop-opacity": [N] }],
        "backdrop-saturate": [{ "backdrop-saturate": [M] }],
        "backdrop-sepia": [{ "backdrop-sepia": [q] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": [c] }],
        "border-spacing-x": [{ "border-spacing-x": [c] }],
        "border-spacing-y": [{ "border-spacing-y": [c] }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          { transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", be] },
        ],
        duration: [{ duration: A() }],
        ease: [{ ease: ["linear", "in", "out", "in-out", be] }],
        delay: [{ delay: A() }],
        animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", be] }],
        transform: [{ transform: ["", "gpu", "none"] }],
        scale: [{ scale: [F] }],
        "scale-x": [{ "scale-x": [F] }],
        "scale-y": [{ "scale-y": [F] }],
        rotate: [{ rotate: [no, be] }],
        "translate-x": [{ "translate-x": [le] }],
        "translate-y": [{ "translate-y": [le] }],
        "skew-x": [{ "skew-x": [I] }],
        "skew-y": [{ "skew-y": [I] }],
        "transform-origin": [
          {
            origin: [
              "center",
              "top",
              "top-right",
              "right",
              "bottom-right",
              "bottom",
              "bottom-left",
              "left",
              "top-left",
              be,
            ],
          },
        ],
        accent: [{ accent: ["auto", e] }],
        appearance: [{ appearance: ["none", "auto"] }],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              be,
            ],
          },
        ],
        "caret-color": [{ caret: [e] }],
        "pointer-events": [{ "pointer-events": ["none", "auto"] }],
        resize: [{ resize: ["none", "y", "x", ""] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": W() }],
        "scroll-mx": [{ "scroll-mx": W() }],
        "scroll-my": [{ "scroll-my": W() }],
        "scroll-ms": [{ "scroll-ms": W() }],
        "scroll-me": [{ "scroll-me": W() }],
        "scroll-mt": [{ "scroll-mt": W() }],
        "scroll-mr": [{ "scroll-mr": W() }],
        "scroll-mb": [{ "scroll-mb": W() }],
        "scroll-ml": [{ "scroll-ml": W() }],
        "scroll-p": [{ "scroll-p": W() }],
        "scroll-px": [{ "scroll-px": W() }],
        "scroll-py": [{ "scroll-py": W() }],
        "scroll-ps": [{ "scroll-ps": W() }],
        "scroll-pe": [{ "scroll-pe": W() }],
        "scroll-pt": [{ "scroll-pt": W() }],
        "scroll-pr": [{ "scroll-pr": W() }],
        "scroll-pb": [{ "scroll-pb": W() }],
        "scroll-pl": [{ "scroll-pl": W() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [{ "will-change": ["auto", "scroll", "contents", "transform", be] }],
        fill: [{ fill: [e, "none"] }],
        "stroke-w": [{ stroke: [Nn, er, cu] }],
        stroke: [{ stroke: [e, "none"] }],
        sr: ["sr-only", "not-sr-only"],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
    };
  },
  M1 = g1(I1);
function wt(...e) {
  return M1(Gm(e));
}
const D1 = qw,
  og = S.forwardRef(({ className: e, ...r }, i) =>
    E.jsx(Hm, {
      ref: i,
      className: wt(
        "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
        e,
      ),
      ...r,
    }),
  );
og.displayName = Hm.displayName;
const j1 = Xm(
    "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
    {
      variants: {
        variant: {
          default: "border bg-background text-foreground",
          destructive:
            "destructive group border-destructive bg-destructive text-destructive-foreground",
        },
      },
      defaultVariants: { variant: "default" },
    },
  ),
  lg = S.forwardRef(({ className: e, variant: r, ...i }, l) =>
    E.jsx($m, { ref: l, className: wt(j1({ variant: r }), e), ...i }),
  );
lg.displayName = $m.displayName;
const z1 = S.forwardRef(({ className: e, ...r }, i) =>
  E.jsx(qm, {
    ref: i,
    className: wt(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      e,
    ),
    ...r,
  }),
);
z1.displayName = qm.displayName;
const sg = S.forwardRef(({ className: e, ...r }, i) =>
  E.jsx(Km, {
    ref: i,
    className: wt(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      e,
    ),
    "toast-close": "",
    ...r,
    children: E.jsx(Jm, { className: "h-4 w-4" }),
  }),
);
sg.displayName = Km.displayName;
const ag = S.forwardRef(({ className: e, ...r }, i) =>
  E.jsx(Wm, { ref: i, className: wt("text-sm font-semibold", e), ...r }),
);
ag.displayName = Wm.displayName;
const ug = S.forwardRef(({ className: e, ...r }, i) =>
  E.jsx(Qm, { ref: i, className: wt("text-sm opacity-90", e), ...r }),
);
ug.displayName = Qm.displayName;
function F1() {
  const { toasts: e } = km();
  return E.jsxs(D1, {
    children: [
      e.map(function ({ id: r, title: i, description: l, action: s, ...u }) {
        return E.jsxs(
          lg,
          {
            ...u,
            children: [
              E.jsxs("div", {
                className: "grid gap-1",
                children: [i && E.jsx(ag, { children: i }), l && E.jsx(ug, { children: l })],
              }),
              s,
              E.jsx(sg, {}),
            ],
          },
          r,
        );
      }),
      E.jsx(og, {}),
    ],
  });
}
const B1 = ["top", "right", "bottom", "left"],
  lr = Math.min,
  Ft = Math.max,
  Ql = Math.round,
  Ml = Math.floor,
  yn = (e) => ({ x: e, y: e }),
  U1 = { left: "right", right: "left", bottom: "top", top: "bottom" };
function Du(e, r, i) {
  return Ft(e, lr(r, i));
}
function _n(e, r) {
  return typeof e == "function" ? e(r) : e;
}
function Ln(e) {
  return e.split("-")[0];
}
function hi(e) {
  return e.split("-")[1];
}
function fc(e) {
  return e === "x" ? "y" : "x";
}
function dc(e) {
  return e === "y" ? "height" : "width";
}
function gn(e) {
  const r = e[0];
  return r === "t" || r === "b" ? "y" : "x";
}
function pc(e) {
  return fc(gn(e));
}
function V1(e, r, i) {
  i === void 0 && (i = !1);
  const l = hi(e),
    s = pc(e),
    u = dc(s);
  let c =
    s === "x" ? (l === (i ? "end" : "start") ? "right" : "left") : l === "start" ? "bottom" : "top";
  return (r.reference[u] > r.floating[u] && (c = ql(c)), [c, ql(c)]);
}
function H1(e) {
  const r = ql(e);
  return [ju(e), r, ju(r)];
}
function ju(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const oh = ["left", "right"],
  lh = ["right", "left"],
  $1 = ["top", "bottom"],
  W1 = ["bottom", "top"];
function Q1(e, r, i) {
  switch (e) {
    case "top":
    case "bottom":
      return i ? (r ? lh : oh) : r ? oh : lh;
    case "left":
    case "right":
      return r ? $1 : W1;
    default:
      return [];
  }
}
function q1(e, r, i, l) {
  const s = hi(e);
  let u = Q1(Ln(e), i === "start", l);
  return (s && ((u = u.map((c) => c + "-" + s)), r && (u = u.concat(u.map(ju)))), u);
}
function ql(e) {
  const r = Ln(e);
  return U1[r] + e.slice(r.length);
}
function K1(e) {
  return { top: 0, right: 0, bottom: 0, left: 0, ...e };
}
function cg(e) {
  return typeof e != "number" ? K1(e) : { top: e, right: e, bottom: e, left: e };
}
function Kl(e) {
  const { x: r, y: i, width: l, height: s } = e;
  return { width: l, height: s, top: i, left: r, right: r + l, bottom: i + s, x: r, y: i };
}
function sh(e, r, i) {
  let { reference: l, floating: s } = e;
  const u = gn(r),
    c = pc(r),
    f = dc(c),
    m = Ln(r),
    h = u === "y",
    g = l.x + l.width / 2 - s.width / 2,
    y = l.y + l.height / 2 - s.height / 2,
    x = l[f] / 2 - s[f] / 2;
  let v;
  switch (m) {
    case "top":
      v = { x: g, y: l.y - s.height };
      break;
    case "bottom":
      v = { x: g, y: l.y + l.height };
      break;
    case "right":
      v = { x: l.x + l.width, y };
      break;
    case "left":
      v = { x: l.x - s.width, y };
      break;
    default:
      v = { x: l.x, y: l.y };
  }
  switch (hi(r)) {
    case "start":
      v[c] -= x * (i && h ? -1 : 1);
      break;
    case "end":
      v[c] += x * (i && h ? -1 : 1);
      break;
  }
  return v;
}
async function Y1(e, r) {
  var i;
  r === void 0 && (r = {});
  const { x: l, y: s, platform: u, rects: c, elements: f, strategy: m } = e,
    {
      boundary: h = "clippingAncestors",
      rootBoundary: g = "viewport",
      elementContext: y = "floating",
      altBoundary: x = !1,
      padding: v = 0,
    } = _n(r, e),
    R = cg(v),
    b = f[x ? (y === "floating" ? "reference" : "floating") : y],
    N = Kl(
      await u.getClippingRect({
        element:
          (i = await (u.isElement == null ? void 0 : u.isElement(b))) == null || i
            ? b
            : b.contextElement ||
              (await (u.getDocumentElement == null ? void 0 : u.getDocumentElement(f.floating))),
        boundary: h,
        rootBoundary: g,
        strategy: m,
      }),
    ),
    j =
      y === "floating"
        ? { x: l, y: s, width: c.floating.width, height: c.floating.height }
        : c.reference,
    M = await (u.getOffsetParent == null ? void 0 : u.getOffsetParent(f.floating)),
    F = (await (u.isElement == null ? void 0 : u.isElement(M)))
      ? (await (u.getScale == null ? void 0 : u.getScale(M))) || { x: 1, y: 1 }
      : { x: 1, y: 1 },
    q = Kl(
      u.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await u.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: f,
            rect: j,
            offsetParent: M,
            strategy: m,
          })
        : j,
    );
  return {
    top: (N.top - q.top + R.top) / F.y,
    bottom: (q.bottom - N.bottom + R.bottom) / F.y,
    left: (N.left - q.left + R.left) / F.x,
    right: (q.right - N.right + R.right) / F.x,
  };
}
const G1 = 50,
  X1 = async (e, r, i) => {
    const {
        placement: l = "bottom",
        strategy: s = "absolute",
        middleware: u = [],
        platform: c,
      } = i,
      f = c.detectOverflow ? c : { ...c, detectOverflow: Y1 },
      m = await (c.isRTL == null ? void 0 : c.isRTL(r));
    let h = await c.getElementRects({ reference: e, floating: r, strategy: s }),
      { x: g, y } = sh(h, l, m),
      x = l,
      v = 0;
    const R = {};
    for (let C = 0; C < u.length; C++) {
      const b = u[C];
      if (!b) continue;
      const { name: N, fn: j } = b,
        {
          x: M,
          y: F,
          data: q,
          reset: I,
        } = await j({
          x: g,
          y,
          initialPlacement: l,
          placement: x,
          strategy: s,
          middlewareData: R,
          rects: h,
          platform: f,
          elements: { reference: e, floating: r },
        });
      ((g = M ?? g),
        (y = F ?? y),
        (R[N] = { ...R[N], ...q }),
        I &&
          v < G1 &&
          (v++,
          typeof I == "object" &&
            (I.placement && (x = I.placement),
            I.rects &&
              (h =
                I.rects === !0
                  ? await c.getElementRects({ reference: e, floating: r, strategy: s })
                  : I.rects),
            ({ x: g, y } = sh(h, x, m))),
          (C = -1)));
    }
    return { x: g, y, placement: x, strategy: s, middlewareData: R };
  },
  Z1 = (e) => ({
    name: "arrow",
    options: e,
    async fn(r) {
      const { x: i, y: l, placement: s, rects: u, platform: c, elements: f, middlewareData: m } = r,
        { element: h, padding: g = 0 } = _n(e, r) || {};
      if (h == null) return {};
      const y = cg(g),
        x = { x: i, y: l },
        v = pc(s),
        R = dc(v),
        C = await c.getDimensions(h),
        b = v === "y",
        N = b ? "top" : "left",
        j = b ? "bottom" : "right",
        M = b ? "clientHeight" : "clientWidth",
        F = u.reference[R] + u.reference[v] - x[v] - u.floating[R],
        q = x[v] - u.reference[v],
        I = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(h));
      let K = I ? I[M] : 0;
      (!K || !(await (c.isElement == null ? void 0 : c.isElement(I)))) &&
        (K = f.floating[M] || u.floating[R]);
      const le = F / 2 - q / 2,
        ae = K / 2 - C[R] / 2 - 1,
        ie = lr(y[N], ae),
        Y = lr(y[j], ae),
        W = ie,
        se = K - C[R] - Y,
        H = K / 2 - C[R] / 2 + le,
        Q = Du(W, H, se),
        ne =
          !m.arrow &&
          hi(s) != null &&
          H !== Q &&
          u.reference[R] / 2 - (H < W ? ie : Y) - C[R] / 2 < 0,
        oe = ne ? (H < W ? H - W : H - se) : 0;
      return {
        [v]: x[v] + oe,
        data: { [v]: Q, centerOffset: H - Q - oe, ...(ne && { alignmentOffset: oe }) },
        reset: ne,
      };
    },
  }),
  J1 = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "flip",
        options: e,
        async fn(r) {
          var i, l;
          const {
              placement: s,
              middlewareData: u,
              rects: c,
              initialPlacement: f,
              platform: m,
              elements: h,
            } = r,
            {
              mainAxis: g = !0,
              crossAxis: y = !0,
              fallbackPlacements: x,
              fallbackStrategy: v = "bestFit",
              fallbackAxisSideDirection: R = "none",
              flipAlignment: C = !0,
              ...b
            } = _n(e, r);
          if ((i = u.arrow) != null && i.alignmentOffset) return {};
          const N = Ln(s),
            j = gn(f),
            M = Ln(f) === f,
            F = await (m.isRTL == null ? void 0 : m.isRTL(h.floating)),
            q = x || (M || !C ? [ql(f)] : H1(f)),
            I = R !== "none";
          !x && I && q.push(...q1(f, C, R, F));
          const K = [f, ...q],
            le = await m.detectOverflow(r, b),
            ae = [];
          let ie = ((l = u.flip) == null ? void 0 : l.overflows) || [];
          if ((g && ae.push(le[N]), y)) {
            const H = V1(s, c, F);
            ae.push(le[H[0]], le[H[1]]);
          }
          if (((ie = [...ie, { placement: s, overflows: ae }]), !ae.every((H) => H <= 0))) {
            var Y, W;
            const H = (((Y = u.flip) == null ? void 0 : Y.index) || 0) + 1,
              Q = K[H];
            if (
              Q &&
              (!(y === "alignment" ? j !== gn(Q) : !1) ||
                ie.every((U) => (gn(U.placement) === j ? U.overflows[0] > 0 : !0)))
            )
              return { data: { index: H, overflows: ie }, reset: { placement: Q } };
            let ne =
              (W = ie
                .filter((oe) => oe.overflows[0] <= 0)
                .sort((oe, U) => oe.overflows[1] - U.overflows[1])[0]) == null
                ? void 0
                : W.placement;
            if (!ne)
              switch (v) {
                case "bestFit": {
                  var se;
                  const oe =
                    (se = ie
                      .filter((U) => {
                        if (I) {
                          const J = gn(U.placement);
                          return J === j || J === "y";
                        }
                        return !0;
                      })
                      .map((U) => [
                        U.placement,
                        U.overflows.filter((J) => J > 0).reduce((J, k) => J + k, 0),
                      ])
                      .sort((U, J) => U[1] - J[1])[0]) == null
                      ? void 0
                      : se[0];
                  oe && (ne = oe);
                  break;
                }
                case "initialPlacement":
                  ne = f;
                  break;
              }
            if (s !== ne) return { reset: { placement: ne } };
          }
          return {};
        },
      }
    );
  };
function ah(e, r) {
  return {
    top: e.top - r.height,
    right: e.right - r.width,
    bottom: e.bottom - r.height,
    left: e.left - r.width,
  };
}
function uh(e) {
  return B1.some((r) => e[r] >= 0);
}
const eS = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "hide",
        options: e,
        async fn(r) {
          const { rects: i, platform: l } = r,
            { strategy: s = "referenceHidden", ...u } = _n(e, r);
          switch (s) {
            case "referenceHidden": {
              const c = await l.detectOverflow(r, { ...u, elementContext: "reference" }),
                f = ah(c, i.reference);
              return { data: { referenceHiddenOffsets: f, referenceHidden: uh(f) } };
            }
            case "escaped": {
              const c = await l.detectOverflow(r, { ...u, altBoundary: !0 }),
                f = ah(c, i.floating);
              return { data: { escapedOffsets: f, escaped: uh(f) } };
            }
            default:
              return {};
          }
        },
      }
    );
  },
  fg = new Set(["left", "top"]);
async function tS(e, r) {
  const { placement: i, platform: l, elements: s } = e,
    u = await (l.isRTL == null ? void 0 : l.isRTL(s.floating)),
    c = Ln(i),
    f = hi(i),
    m = gn(i) === "y",
    h = fg.has(c) ? -1 : 1,
    g = u && m ? -1 : 1,
    y = _n(r, e);
  let {
    mainAxis: x,
    crossAxis: v,
    alignmentAxis: R,
  } = typeof y == "number"
    ? { mainAxis: y, crossAxis: 0, alignmentAxis: null }
    : { mainAxis: y.mainAxis || 0, crossAxis: y.crossAxis || 0, alignmentAxis: y.alignmentAxis };
  return (
    f && typeof R == "number" && (v = f === "end" ? R * -1 : R),
    m ? { x: v * g, y: x * h } : { x: x * h, y: v * g }
  );
}
const nS = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: "offset",
        options: e,
        async fn(r) {
          var i, l;
          const { x: s, y: u, placement: c, middlewareData: f } = r,
            m = await tS(r, e);
          return c === ((i = f.offset) == null ? void 0 : i.placement) &&
            (l = f.arrow) != null &&
            l.alignmentOffset
            ? {}
            : { x: s + m.x, y: u + m.y, data: { ...m, placement: c } };
        },
      }
    );
  },
  rS = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "shift",
        options: e,
        async fn(r) {
          const { x: i, y: l, placement: s, platform: u } = r,
            {
              mainAxis: c = !0,
              crossAxis: f = !1,
              limiter: m = {
                fn: (N) => {
                  let { x: j, y: M } = N;
                  return { x: j, y: M };
                },
              },
              ...h
            } = _n(e, r),
            g = { x: i, y: l },
            y = await u.detectOverflow(r, h),
            x = gn(Ln(s)),
            v = fc(x);
          let R = g[v],
            C = g[x];
          if (c) {
            const N = v === "y" ? "top" : "left",
              j = v === "y" ? "bottom" : "right",
              M = R + y[N],
              F = R - y[j];
            R = Du(M, R, F);
          }
          if (f) {
            const N = x === "y" ? "top" : "left",
              j = x === "y" ? "bottom" : "right",
              M = C + y[N],
              F = C - y[j];
            C = Du(M, C, F);
          }
          const b = m.fn({ ...r, [v]: R, [x]: C });
          return { ...b, data: { x: b.x - i, y: b.y - l, enabled: { [v]: c, [x]: f } } };
        },
      }
    );
  },
  iS = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        options: e,
        fn(r) {
          const { x: i, y: l, placement: s, rects: u, middlewareData: c } = r,
            { offset: f = 0, mainAxis: m = !0, crossAxis: h = !0 } = _n(e, r),
            g = { x: i, y: l },
            y = gn(s),
            x = fc(y);
          let v = g[x],
            R = g[y];
          const C = _n(f, r),
            b =
              typeof C == "number"
                ? { mainAxis: C, crossAxis: 0 }
                : { mainAxis: 0, crossAxis: 0, ...C };
          if (m) {
            const M = x === "y" ? "height" : "width",
              F = u.reference[x] - u.floating[M] + b.mainAxis,
              q = u.reference[x] + u.reference[M] - b.mainAxis;
            v < F ? (v = F) : v > q && (v = q);
          }
          if (h) {
            var N, j;
            const M = x === "y" ? "width" : "height",
              F = fg.has(Ln(s)),
              q =
                u.reference[y] -
                u.floating[M] +
                ((F && ((N = c.offset) == null ? void 0 : N[y])) || 0) +
                (F ? 0 : b.crossAxis),
              I =
                u.reference[y] +
                u.reference[M] +
                (F ? 0 : ((j = c.offset) == null ? void 0 : j[y]) || 0) -
                (F ? b.crossAxis : 0);
            R < q ? (R = q) : R > I && (R = I);
          }
          return { [x]: v, [y]: R };
        },
      }
    );
  },
  oS = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "size",
        options: e,
        async fn(r) {
          var i, l;
          const { placement: s, rects: u, platform: c, elements: f } = r,
            { apply: m = () => {}, ...h } = _n(e, r),
            g = await c.detectOverflow(r, h),
            y = Ln(s),
            x = hi(s),
            v = gn(s) === "y",
            { width: R, height: C } = u.floating;
          let b, N;
          y === "top" || y === "bottom"
            ? ((b = y),
              (N =
                x === ((await (c.isRTL == null ? void 0 : c.isRTL(f.floating))) ? "start" : "end")
                  ? "left"
                  : "right"))
            : ((N = y), (b = x === "end" ? "top" : "bottom"));
          const j = C - g.top - g.bottom,
            M = R - g.left - g.right,
            F = lr(C - g[b], j),
            q = lr(R - g[N], M),
            I = !r.middlewareData.shift;
          let K = F,
            le = q;
          if (
            ((i = r.middlewareData.shift) != null && i.enabled.x && (le = M),
            (l = r.middlewareData.shift) != null && l.enabled.y && (K = j),
            I && !x)
          ) {
            const ie = Ft(g.left, 0),
              Y = Ft(g.right, 0),
              W = Ft(g.top, 0),
              se = Ft(g.bottom, 0);
            v
              ? (le = R - 2 * (ie !== 0 || Y !== 0 ? ie + Y : Ft(g.left, g.right)))
              : (K = C - 2 * (W !== 0 || se !== 0 ? W + se : Ft(g.top, g.bottom)));
          }
          await m({ ...r, availableWidth: le, availableHeight: K });
          const ae = await c.getDimensions(f.floating);
          return R !== ae.width || C !== ae.height ? { reset: { rects: !0 } } : {};
        },
      }
    );
  };
function ss() {
  return typeof window < "u";
}
function mi(e) {
  return dg(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Ut(e) {
  var r;
  return (e == null || (r = e.ownerDocument) == null ? void 0 : r.defaultView) || window;
}
function xn(e) {
  var r;
  return (r = (dg(e) ? e.ownerDocument : e.document) || window.document) == null
    ? void 0
    : r.documentElement;
}
function dg(e) {
  return ss() ? e instanceof Node || e instanceof Ut(e).Node : !1;
}
function ln(e) {
  return ss() ? e instanceof Element || e instanceof Ut(e).Element : !1;
}
function An(e) {
  return ss() ? e instanceof HTMLElement || e instanceof Ut(e).HTMLElement : !1;
}
function ch(e) {
  return !ss() || typeof ShadowRoot > "u"
    ? !1
    : e instanceof ShadowRoot || e instanceof Ut(e).ShadowRoot;
}
function wo(e) {
  const { overflow: r, overflowX: i, overflowY: l, display: s } = sn(e);
  return /auto|scroll|overlay|hidden|clip/.test(r + l + i) && s !== "inline" && s !== "contents";
}
function lS(e) {
  return /^(table|td|th)$/.test(mi(e));
}
function as(e) {
  try {
    if (e.matches(":popover-open")) return !0;
  } catch {}
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const sS = /transform|translate|scale|rotate|perspective|filter/,
  aS = /paint|layout|strict|content/,
  Rr = (e) => !!e && e !== "none";
let fu;
function hc(e) {
  const r = ln(e) ? sn(e) : e;
  return (
    Rr(r.transform) ||
    Rr(r.translate) ||
    Rr(r.scale) ||
    Rr(r.rotate) ||
    Rr(r.perspective) ||
    (!mc() && (Rr(r.backdropFilter) || Rr(r.filter))) ||
    sS.test(r.willChange || "") ||
    aS.test(r.contain || "")
  );
}
function uS(e) {
  let r = sr(e);
  for (; An(r) && !fi(r); ) {
    if (hc(r)) return r;
    if (as(r)) return null;
    r = sr(r);
  }
  return null;
}
function mc() {
  return (
    fu == null &&
      (fu = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")),
    fu
  );
}
function fi(e) {
  return /^(html|body|#document)$/.test(mi(e));
}
function sn(e) {
  return Ut(e).getComputedStyle(e);
}
function us(e) {
  return ln(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function sr(e) {
  if (mi(e) === "html") return e;
  const r = e.assignedSlot || e.parentNode || (ch(e) && e.host) || xn(e);
  return ch(r) ? r.host : r;
}
function pg(e) {
  const r = sr(e);
  return fi(r) ? (e.ownerDocument ? e.ownerDocument.body : e.body) : An(r) && wo(r) ? r : pg(r);
}
function go(e, r, i) {
  var l;
  (r === void 0 && (r = []), i === void 0 && (i = !0));
  const s = pg(e),
    u = s === ((l = e.ownerDocument) == null ? void 0 : l.body),
    c = Ut(s);
  if (u) {
    const f = zu(c);
    return r.concat(c, c.visualViewport || [], wo(s) ? s : [], f && i ? go(f) : []);
  } else return r.concat(s, go(s, [], i));
}
function zu(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function hg(e) {
  const r = sn(e);
  let i = parseFloat(r.width) || 0,
    l = parseFloat(r.height) || 0;
  const s = An(e),
    u = s ? e.offsetWidth : i,
    c = s ? e.offsetHeight : l,
    f = Ql(i) !== u || Ql(l) !== c;
  return (f && ((i = u), (l = c)), { width: i, height: l, $: f });
}
function gc(e) {
  return ln(e) ? e : e.contextElement;
}
function ai(e) {
  const r = gc(e);
  if (!An(r)) return yn(1);
  const i = r.getBoundingClientRect(),
    { width: l, height: s, $: u } = hg(r);
  let c = (u ? Ql(i.width) : i.width) / l,
    f = (u ? Ql(i.height) : i.height) / s;
  return (
    (!c || !Number.isFinite(c)) && (c = 1),
    (!f || !Number.isFinite(f)) && (f = 1),
    { x: c, y: f }
  );
}
const cS = yn(0);
function mg(e) {
  const r = Ut(e);
  return !mc() || !r.visualViewport
    ? cS
    : { x: r.visualViewport.offsetLeft, y: r.visualViewport.offsetTop };
}
function fS(e, r, i) {
  return (r === void 0 && (r = !1), !i || (r && i !== Ut(e)) ? !1 : r);
}
function _r(e, r, i, l) {
  (r === void 0 && (r = !1), i === void 0 && (i = !1));
  const s = e.getBoundingClientRect(),
    u = gc(e);
  let c = yn(1);
  r && (l ? ln(l) && (c = ai(l)) : (c = ai(e)));
  const f = fS(u, i, l) ? mg(u) : yn(0);
  let m = (s.left + f.x) / c.x,
    h = (s.top + f.y) / c.y,
    g = s.width / c.x,
    y = s.height / c.y;
  if (u) {
    const x = Ut(u),
      v = l && ln(l) ? Ut(l) : l;
    let R = x,
      C = zu(R);
    for (; C && l && v !== R; ) {
      const b = ai(C),
        N = C.getBoundingClientRect(),
        j = sn(C),
        M = N.left + (C.clientLeft + parseFloat(j.paddingLeft)) * b.x,
        F = N.top + (C.clientTop + parseFloat(j.paddingTop)) * b.y;
      ((m *= b.x),
        (h *= b.y),
        (g *= b.x),
        (y *= b.y),
        (m += M),
        (h += F),
        (R = Ut(C)),
        (C = zu(R)));
    }
  }
  return Kl({ width: g, height: y, x: m, y: h });
}
function cs(e, r) {
  const i = us(e).scrollLeft;
  return r ? r.left + i : _r(xn(e)).left + i;
}
function gg(e, r) {
  const i = e.getBoundingClientRect(),
    l = i.left + r.scrollLeft - cs(e, i),
    s = i.top + r.scrollTop;
  return { x: l, y: s };
}
function dS(e) {
  let { elements: r, rect: i, offsetParent: l, strategy: s } = e;
  const u = s === "fixed",
    c = xn(l),
    f = r ? as(r.floating) : !1;
  if (l === c || (f && u)) return i;
  let m = { scrollLeft: 0, scrollTop: 0 },
    h = yn(1);
  const g = yn(0),
    y = An(l);
  if ((y || (!y && !u)) && ((mi(l) !== "body" || wo(c)) && (m = us(l)), y)) {
    const v = _r(l);
    ((h = ai(l)), (g.x = v.x + l.clientLeft), (g.y = v.y + l.clientTop));
  }
  const x = c && !y && !u ? gg(c, m) : yn(0);
  return {
    width: i.width * h.x,
    height: i.height * h.y,
    x: i.x * h.x - m.scrollLeft * h.x + g.x + x.x,
    y: i.y * h.y - m.scrollTop * h.y + g.y + x.y,
  };
}
function pS(e) {
  return Array.from(e.getClientRects());
}
function hS(e) {
  const r = xn(e),
    i = us(e),
    l = e.ownerDocument.body,
    s = Ft(r.scrollWidth, r.clientWidth, l.scrollWidth, l.clientWidth),
    u = Ft(r.scrollHeight, r.clientHeight, l.scrollHeight, l.clientHeight);
  let c = -i.scrollLeft + cs(e);
  const f = -i.scrollTop;
  return (
    sn(l).direction === "rtl" && (c += Ft(r.clientWidth, l.clientWidth) - s),
    { width: s, height: u, x: c, y: f }
  );
}
const fh = 25;
function mS(e, r) {
  const i = Ut(e),
    l = xn(e),
    s = i.visualViewport;
  let u = l.clientWidth,
    c = l.clientHeight,
    f = 0,
    m = 0;
  if (s) {
    ((u = s.width), (c = s.height));
    const g = mc();
    (!g || (g && r === "fixed")) && ((f = s.offsetLeft), (m = s.offsetTop));
  }
  const h = cs(l);
  if (h <= 0) {
    const g = l.ownerDocument,
      y = g.body,
      x = getComputedStyle(y),
      v =
        (g.compatMode === "CSS1Compat" && parseFloat(x.marginLeft) + parseFloat(x.marginRight)) ||
        0,
      R = Math.abs(l.clientWidth - y.clientWidth - v);
    R <= fh && (u -= R);
  } else h <= fh && (u += h);
  return { width: u, height: c, x: f, y: m };
}
function gS(e, r) {
  const i = _r(e, !0, r === "fixed"),
    l = i.top + e.clientTop,
    s = i.left + e.clientLeft,
    u = An(e) ? ai(e) : yn(1),
    c = e.clientWidth * u.x,
    f = e.clientHeight * u.y,
    m = s * u.x,
    h = l * u.y;
  return { width: c, height: f, x: m, y: h };
}
function dh(e, r, i) {
  let l;
  if (r === "viewport") l = mS(e, i);
  else if (r === "document") l = hS(xn(e));
  else if (ln(r)) l = gS(r, i);
  else {
    const s = mg(e);
    l = { x: r.x - s.x, y: r.y - s.y, width: r.width, height: r.height };
  }
  return Kl(l);
}
function yg(e, r) {
  const i = sr(e);
  return i === r || !ln(i) || fi(i) ? !1 : sn(i).position === "fixed" || yg(i, r);
}
function yS(e, r) {
  const i = r.get(e);
  if (i) return i;
  let l = go(e, [], !1).filter((f) => ln(f) && mi(f) !== "body"),
    s = null;
  const u = sn(e).position === "fixed";
  let c = u ? sr(e) : e;
  for (; ln(c) && !fi(c); ) {
    const f = sn(c),
      m = hc(c);
    (!m && f.position === "fixed" && (s = null),
      (
        u
          ? !m && !s
          : (!m &&
              f.position === "static" &&
              !!s &&
              (s.position === "absolute" || s.position === "fixed")) ||
            (wo(c) && !m && yg(e, c))
      )
        ? (l = l.filter((g) => g !== c))
        : (s = f),
      (c = sr(c)));
  }
  return (r.set(e, l), l);
}
function vS(e) {
  let { element: r, boundary: i, rootBoundary: l, strategy: s } = e;
  const c = [...(i === "clippingAncestors" ? (as(r) ? [] : yS(r, this._c)) : [].concat(i)), l],
    f = dh(r, c[0], s);
  let m = f.top,
    h = f.right,
    g = f.bottom,
    y = f.left;
  for (let x = 1; x < c.length; x++) {
    const v = dh(r, c[x], s);
    ((m = Ft(v.top, m)), (h = lr(v.right, h)), (g = lr(v.bottom, g)), (y = Ft(v.left, y)));
  }
  return { width: h - y, height: g - m, x: y, y: m };
}
function xS(e) {
  const { width: r, height: i } = hg(e);
  return { width: r, height: i };
}
function wS(e, r, i) {
  const l = An(r),
    s = xn(r),
    u = i === "fixed",
    c = _r(e, !0, u, r);
  let f = { scrollLeft: 0, scrollTop: 0 };
  const m = yn(0);
  function h() {
    m.x = cs(s);
  }
  if (l || (!l && !u))
    if (((mi(r) !== "body" || wo(s)) && (f = us(r)), l)) {
      const v = _r(r, !0, u, r);
      ((m.x = v.x + r.clientLeft), (m.y = v.y + r.clientTop));
    } else s && h();
  u && !l && s && h();
  const g = s && !l && !u ? gg(s, f) : yn(0),
    y = c.left + f.scrollLeft - m.x - g.x,
    x = c.top + f.scrollTop - m.y - g.y;
  return { x: y, y: x, width: c.width, height: c.height };
}
function du(e) {
  return sn(e).position === "static";
}
function ph(e, r) {
  if (!An(e) || sn(e).position === "fixed") return null;
  if (r) return r(e);
  let i = e.offsetParent;
  return (xn(e) === i && (i = i.ownerDocument.body), i);
}
function vg(e, r) {
  const i = Ut(e);
  if (as(e)) return i;
  if (!An(e)) {
    let s = sr(e);
    for (; s && !fi(s); ) {
      if (ln(s) && !du(s)) return s;
      s = sr(s);
    }
    return i;
  }
  let l = ph(e, r);
  for (; l && lS(l) && du(l); ) l = ph(l, r);
  return l && fi(l) && du(l) && !hc(l) ? i : l || uS(e) || i;
}
const SS = async function (e) {
  const r = this.getOffsetParent || vg,
    i = this.getDimensions,
    l = await i(e.floating);
  return {
    reference: wS(e.reference, await r(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: l.width, height: l.height },
  };
};
function kS(e) {
  return sn(e).direction === "rtl";
}
const CS = {
  convertOffsetParentRelativeRectToViewportRelativeRect: dS,
  getDocumentElement: xn,
  getClippingRect: vS,
  getOffsetParent: vg,
  getElementRects: SS,
  getClientRects: pS,
  getDimensions: xS,
  getScale: ai,
  isElement: ln,
  isRTL: kS,
};
function xg(e, r) {
  return e.x === r.x && e.y === r.y && e.width === r.width && e.height === r.height;
}
function ES(e, r) {
  let i = null,
    l;
  const s = xn(e);
  function u() {
    var f;
    (clearTimeout(l), (f = i) == null || f.disconnect(), (i = null));
  }
  function c(f, m) {
    (f === void 0 && (f = !1), m === void 0 && (m = 1), u());
    const h = e.getBoundingClientRect(),
      { left: g, top: y, width: x, height: v } = h;
    if ((f || r(), !x || !v)) return;
    const R = Ml(y),
      C = Ml(s.clientWidth - (g + x)),
      b = Ml(s.clientHeight - (y + v)),
      N = Ml(g),
      M = {
        rootMargin: -R + "px " + -C + "px " + -b + "px " + -N + "px",
        threshold: Ft(0, lr(1, m)) || 1,
      };
    let F = !0;
    function q(I) {
      const K = I[0].intersectionRatio;
      if (K !== m) {
        if (!F) return c();
        K
          ? c(!1, K)
          : (l = setTimeout(() => {
              c(!1, 1e-7);
            }, 1e3));
      }
      (K === 1 && !xg(h, e.getBoundingClientRect()) && c(), (F = !1));
    }
    try {
      i = new IntersectionObserver(q, { ...M, root: s.ownerDocument });
    } catch {
      i = new IntersectionObserver(q, M);
    }
    i.observe(e);
  }
  return (c(!0), u);
}
function bS(e, r, i, l) {
  l === void 0 && (l = {});
  const {
      ancestorScroll: s = !0,
      ancestorResize: u = !0,
      elementResize: c = typeof ResizeObserver == "function",
      layoutShift: f = typeof IntersectionObserver == "function",
      animationFrame: m = !1,
    } = l,
    h = gc(e),
    g = s || u ? [...(h ? go(h) : []), ...(r ? go(r) : [])] : [];
  g.forEach((N) => {
    (s && N.addEventListener("scroll", i, { passive: !0 }), u && N.addEventListener("resize", i));
  });
  const y = h && f ? ES(h, i) : null;
  let x = -1,
    v = null;
  c &&
    ((v = new ResizeObserver((N) => {
      let [j] = N;
      (j &&
        j.target === h &&
        v &&
        r &&
        (v.unobserve(r),
        cancelAnimationFrame(x),
        (x = requestAnimationFrame(() => {
          var M;
          (M = v) == null || M.observe(r);
        }))),
        i());
    })),
    h && !m && v.observe(h),
    r && v.observe(r));
  let R,
    C = m ? _r(e) : null;
  m && b();
  function b() {
    const N = _r(e);
    (C && !xg(C, N) && i(), (C = N), (R = requestAnimationFrame(b)));
  }
  return (
    i(),
    () => {
      var N;
      (g.forEach((j) => {
        (s && j.removeEventListener("scroll", i), u && j.removeEventListener("resize", i));
      }),
        y?.(),
        (N = v) == null || N.disconnect(),
        (v = null),
        m && cancelAnimationFrame(R));
    }
  );
}
const PS = nS,
  TS = rS,
  RS = J1,
  NS = oS,
  _S = eS,
  hh = Z1,
  LS = iS,
  AS = (e, r, i) => {
    const l = new Map(),
      s = { platform: CS, ...i },
      u = { ...s.platform, _c: l };
    return X1(e, r, { ...s, platform: u });
  };
var OS = typeof document < "u",
  IS = function () {},
  Vl = OS ? S.useLayoutEffect : IS;
function Yl(e, r) {
  if (e === r) return !0;
  if (typeof e != typeof r) return !1;
  if (typeof e == "function" && e.toString() === r.toString()) return !0;
  let i, l, s;
  if (e && r && typeof e == "object") {
    if (Array.isArray(e)) {
      if (((i = e.length), i !== r.length)) return !1;
      for (l = i; l-- !== 0; ) if (!Yl(e[l], r[l])) return !1;
      return !0;
    }
    if (((s = Object.keys(e)), (i = s.length), i !== Object.keys(r).length)) return !1;
    for (l = i; l-- !== 0; ) if (!{}.hasOwnProperty.call(r, s[l])) return !1;
    for (l = i; l-- !== 0; ) {
      const u = s[l];
      if (!(u === "_owner" && e.$$typeof) && !Yl(e[u], r[u])) return !1;
    }
    return !0;
  }
  return e !== e && r !== r;
}
function wg(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function mh(e, r) {
  const i = wg(e);
  return Math.round(r * i) / i;
}
function pu(e) {
  const r = S.useRef(e);
  return (
    Vl(() => {
      r.current = e;
    }),
    r
  );
}
function MS(e) {
  e === void 0 && (e = {});
  const {
      placement: r = "bottom",
      strategy: i = "absolute",
      middleware: l = [],
      platform: s,
      elements: { reference: u, floating: c } = {},
      transform: f = !0,
      whileElementsMounted: m,
      open: h,
    } = e,
    [g, y] = S.useState({
      x: 0,
      y: 0,
      strategy: i,
      placement: r,
      middlewareData: {},
      isPositioned: !1,
    }),
    [x, v] = S.useState(l);
  Yl(x, l) || v(l);
  const [R, C] = S.useState(null),
    [b, N] = S.useState(null),
    j = S.useCallback((U) => {
      U !== I.current && ((I.current = U), C(U));
    }, []),
    M = S.useCallback((U) => {
      U !== K.current && ((K.current = U), N(U));
    }, []),
    F = u || R,
    q = c || b,
    I = S.useRef(null),
    K = S.useRef(null),
    le = S.useRef(g),
    ae = m != null,
    ie = pu(m),
    Y = pu(s),
    W = pu(h),
    se = S.useCallback(() => {
      if (!I.current || !K.current) return;
      const U = { placement: r, strategy: i, middleware: x };
      (Y.current && (U.platform = Y.current),
        AS(I.current, K.current, U).then((J) => {
          const k = { ...J, isPositioned: W.current !== !1 };
          H.current &&
            !Yl(le.current, k) &&
            ((le.current = k),
            rs.flushSync(() => {
              y(k);
            }));
        }));
    }, [x, r, i, Y, W]);
  Vl(() => {
    h === !1 &&
      le.current.isPositioned &&
      ((le.current.isPositioned = !1), y((U) => ({ ...U, isPositioned: !1 })));
  }, [h]);
  const H = S.useRef(!1);
  (Vl(
    () => (
      (H.current = !0),
      () => {
        H.current = !1;
      }
    ),
    [],
  ),
    Vl(() => {
      if ((F && (I.current = F), q && (K.current = q), F && q)) {
        if (ie.current) return ie.current(F, q, se);
        se();
      }
    }, [F, q, se, ie, ae]));
  const Q = S.useMemo(
      () => ({ reference: I, floating: K, setReference: j, setFloating: M }),
      [j, M],
    ),
    ne = S.useMemo(() => ({ reference: F, floating: q }), [F, q]),
    oe = S.useMemo(() => {
      const U = { position: i, left: 0, top: 0 };
      if (!ne.floating) return U;
      const J = mh(ne.floating, g.x),
        k = mh(ne.floating, g.y);
      return f
        ? {
            ...U,
            transform: "translate(" + J + "px, " + k + "px)",
            ...(wg(ne.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: i, left: J, top: k };
    }, [i, f, ne.floating, g.x, g.y]);
  return S.useMemo(
    () => ({ ...g, update: se, refs: Q, elements: ne, floatingStyles: oe }),
    [g, se, Q, ne, oe],
  );
}
const DS = (e) => {
    function r(i) {
      return {}.hasOwnProperty.call(i, "current");
    }
    return {
      name: "arrow",
      options: e,
      fn(i) {
        const { element: l, padding: s } = typeof e == "function" ? e(i) : e;
        return l && r(l)
          ? l.current != null
            ? hh({ element: l.current, padding: s }).fn(i)
            : {}
          : l
            ? hh({ element: l, padding: s }).fn(i)
            : {};
      },
    };
  },
  jS = (e, r) => {
    const i = PS(e);
    return { name: i.name, fn: i.fn, options: [e, r] };
  },
  zS = (e, r) => {
    const i = TS(e);
    return { name: i.name, fn: i.fn, options: [e, r] };
  },
  FS = (e, r) => ({ fn: LS(e).fn, options: [e, r] }),
  BS = (e, r) => {
    const i = RS(e);
    return { name: i.name, fn: i.fn, options: [e, r] };
  },
  US = (e, r) => {
    const i = NS(e);
    return { name: i.name, fn: i.fn, options: [e, r] };
  },
  VS = (e, r) => {
    const i = _S(e);
    return { name: i.name, fn: i.fn, options: [e, r] };
  },
  HS = (e, r) => {
    const i = DS(e);
    return { name: i.name, fn: i.fn, options: [e, r] };
  };
var $S = "Arrow",
  Sg = S.forwardRef((e, r) => {
    const { children: i, width: l = 10, height: s = 5, ...u } = e;
    return E.jsx(nt.svg, {
      ...u,
      ref: r,
      width: l,
      height: s,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? i : E.jsx("polygon", { points: "0,0 30,0 15,10" }),
    });
  });
Sg.displayName = $S;
var WS = Sg;
function kg(e) {
  const [r, i] = S.useState(void 0);
  return (
    or(() => {
      if (e) {
        i({ width: e.offsetWidth, height: e.offsetHeight });
        const l = new ResizeObserver((s) => {
          if (!Array.isArray(s) || !s.length) return;
          const u = s[0];
          let c, f;
          if ("borderBoxSize" in u) {
            const m = u.borderBoxSize,
              h = Array.isArray(m) ? m[0] : m;
            ((c = h.inlineSize), (f = h.blockSize));
          } else ((c = e.offsetWidth), (f = e.offsetHeight));
          i({ width: c, height: f });
        });
        return (l.observe(e, { box: "border-box" }), () => l.unobserve(e));
      } else i(void 0);
    }, [e]),
    r
  );
}
var Cg = "Popper",
  [Eg, bg] = vo(Cg),
  [RP, Pg] = Eg(Cg),
  Tg = "PopperAnchor",
  Rg = S.forwardRef((e, r) => {
    const { __scopePopper: i, virtualRef: l, ...s } = e,
      u = Pg(Tg, i),
      c = S.useRef(null),
      f = ft(r, c),
      m = S.useRef(null);
    return (
      S.useEffect(() => {
        const h = m.current;
        ((m.current = l?.current || c.current), h !== m.current && u.onAnchorChange(m.current));
      }),
      l ? null : E.jsx(nt.div, { ...s, ref: f })
    );
  });
Rg.displayName = Tg;
var yc = "PopperContent",
  [QS, qS] = Eg(yc),
  Ng = S.forwardRef((e, r) => {
    const {
        __scopePopper: i,
        side: l = "bottom",
        sideOffset: s = 0,
        align: u = "center",
        alignOffset: c = 0,
        arrowPadding: f = 0,
        avoidCollisions: m = !0,
        collisionBoundary: h = [],
        collisionPadding: g = 0,
        sticky: y = "partial",
        hideWhenDetached: x = !1,
        updatePositionStrategy: v = "optimized",
        onPlaced: R,
        ...C
      } = e,
      b = Pg(yc, i),
      [N, j] = S.useState(null),
      M = ft(r, (Ee) => j(Ee)),
      [F, q] = S.useState(null),
      I = kg(F),
      K = I?.width ?? 0,
      le = I?.height ?? 0,
      ae = l + (u !== "center" ? "-" + u : ""),
      ie = typeof g == "number" ? g : { top: 0, right: 0, bottom: 0, left: 0, ...g },
      Y = Array.isArray(h) ? h : [h],
      W = Y.length > 0,
      se = { padding: ie, boundary: Y.filter(YS), altBoundary: W },
      {
        refs: H,
        floatingStyles: Q,
        placement: ne,
        isPositioned: oe,
        middlewareData: U,
      } = MS({
        strategy: "fixed",
        placement: ae,
        whileElementsMounted: (...Ee) => bS(...Ee, { animationFrame: v === "always" }),
        elements: { reference: b.anchor },
        middleware: [
          jS({ mainAxis: s + le, alignmentAxis: c }),
          m && zS({ mainAxis: !0, crossAxis: !1, limiter: y === "partial" ? FS() : void 0, ...se }),
          m && BS({ ...se }),
          US({
            ...se,
            apply: ({ elements: Ee, rects: Ce, availableWidth: Te, availableHeight: Le }) => {
              const { width: Lt, height: On } = Ce.reference,
                At = Ee.floating.style;
              (At.setProperty("--radix-popper-available-width", `${Te}px`),
                At.setProperty("--radix-popper-available-height", `${Le}px`),
                At.setProperty("--radix-popper-anchor-width", `${Lt}px`),
                At.setProperty("--radix-popper-anchor-height", `${On}px`));
            },
          }),
          F && HS({ element: F, padding: f }),
          GS({ arrowWidth: K, arrowHeight: le }),
          x && VS({ strategy: "referenceHidden", ...se }),
        ],
      }),
      [J, k] = Ag(ne),
      A = ir(R);
    or(() => {
      oe && A?.();
    }, [oe, A]);
    const $ = U.arrow?.x,
      P = U.arrow?.y,
      he = U.arrow?.centerOffset !== 0,
      [ke, ge] = S.useState();
    return (
      or(() => {
        N && ge(window.getComputedStyle(N).zIndex);
      }, [N]),
      E.jsx("div", {
        ref: H.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Q,
          transform: oe ? Q.transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: ke,
          "--radix-popper-transform-origin": [U.transformOrigin?.x, U.transformOrigin?.y].join(" "),
          ...(U.hide?.referenceHidden && { visibility: "hidden", pointerEvents: "none" }),
        },
        dir: e.dir,
        children: E.jsx(QS, {
          scope: i,
          placedSide: J,
          onArrowChange: q,
          arrowX: $,
          arrowY: P,
          shouldHideArrow: he,
          children: E.jsx(nt.div, {
            "data-side": J,
            "data-align": k,
            ...C,
            ref: M,
            style: { ...C.style, animation: oe ? void 0 : "none" },
          }),
        }),
      })
    );
  });
Ng.displayName = yc;
var _g = "PopperArrow",
  KS = { top: "bottom", right: "left", bottom: "top", left: "right" },
  Lg = S.forwardRef(function (r, i) {
    const { __scopePopper: l, ...s } = r,
      u = qS(_g, l),
      c = KS[u.placedSide];
    return E.jsx("span", {
      ref: u.onArrowChange,
      style: {
        position: "absolute",
        left: u.arrowX,
        top: u.arrowY,
        [c]: 0,
        transformOrigin: { top: "", right: "0 0", bottom: "center 0", left: "100% 0" }[
          u.placedSide
        ],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)",
        }[u.placedSide],
        visibility: u.shouldHideArrow ? "hidden" : void 0,
      },
      children: E.jsx(WS, { ...s, ref: i, style: { ...s.style, display: "block" } }),
    });
  });
Lg.displayName = _g;
function YS(e) {
  return e !== null;
}
var GS = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(r) {
    const { placement: i, rects: l, middlewareData: s } = r,
      c = s.arrow?.centerOffset !== 0,
      f = c ? 0 : e.arrowWidth,
      m = c ? 0 : e.arrowHeight,
      [h, g] = Ag(i),
      y = { start: "0%", center: "50%", end: "100%" }[g],
      x = (s.arrow?.x ?? 0) + f / 2,
      v = (s.arrow?.y ?? 0) + m / 2;
    let R = "",
      C = "";
    return (
      h === "bottom"
        ? ((R = c ? y : `${x}px`), (C = `${-m}px`))
        : h === "top"
          ? ((R = c ? y : `${x}px`), (C = `${l.floating.height + m}px`))
          : h === "right"
            ? ((R = `${-m}px`), (C = c ? y : `${v}px`))
            : h === "left" && ((R = `${l.floating.width + m}px`), (C = c ? y : `${v}px`)),
      { data: { x: R, y: C } }
    );
  },
});
function Ag(e) {
  const [r, i = "center"] = e.split("-");
  return [r, i];
}
var XS = Rg,
  ZS = Ng,
  JS = Lg,
  ek = Symbol("radix.slottable");
function tk(e) {
  const r = ({ children: i }) => E.jsx(E.Fragment, { children: i });
  return ((r.displayName = `${e}.Slottable`), (r.__radixId = ek), r);
}
var [fs] = vo("Tooltip", [bg]),
  vc = bg(),
  Og = "TooltipProvider",
  nk = 700,
  gh = "tooltip.open",
  [rk, Ig] = fs(Og),
  Mg = (e) => {
    const {
        __scopeTooltip: r,
        delayDuration: i = nk,
        skipDelayDuration: l = 300,
        disableHoverableContent: s = !1,
        children: u,
      } = e,
      c = S.useRef(!0),
      f = S.useRef(!1),
      m = S.useRef(0);
    return (
      S.useEffect(() => {
        const h = m.current;
        return () => window.clearTimeout(h);
      }, []),
      E.jsx(rk, {
        scope: r,
        isOpenDelayedRef: c,
        delayDuration: i,
        onOpen: S.useCallback(() => {
          (window.clearTimeout(m.current), (c.current = !1));
        }, []),
        onClose: S.useCallback(() => {
          (window.clearTimeout(m.current),
            (m.current = window.setTimeout(() => (c.current = !0), l)));
        }, [l]),
        isPointerInTransitRef: f,
        onPointerInTransitChange: S.useCallback((h) => {
          f.current = h;
        }, []),
        disableHoverableContent: s,
        children: u,
      })
    );
  };
Mg.displayName = Og;
var Dg = "Tooltip",
  [NP, ds] = fs(Dg),
  Fu = "TooltipTrigger",
  ik = S.forwardRef((e, r) => {
    const { __scopeTooltip: i, ...l } = e,
      s = ds(Fu, i),
      u = Ig(Fu, i),
      c = vc(i),
      f = S.useRef(null),
      m = ft(r, f, s.onTriggerChange),
      h = S.useRef(!1),
      g = S.useRef(!1),
      y = S.useCallback(() => (h.current = !1), []);
    return (
      S.useEffect(() => () => document.removeEventListener("pointerup", y), [y]),
      E.jsx(XS, {
        asChild: !0,
        ...c,
        children: E.jsx(nt.button, {
          "aria-describedby": s.open ? s.contentId : void 0,
          "data-state": s.stateAttribute,
          ...l,
          ref: m,
          onPointerMove: He(e.onPointerMove, (x) => {
            x.pointerType !== "touch" &&
              !g.current &&
              !u.isPointerInTransitRef.current &&
              (s.onTriggerEnter(), (g.current = !0));
          }),
          onPointerLeave: He(e.onPointerLeave, () => {
            (s.onTriggerLeave(), (g.current = !1));
          }),
          onPointerDown: He(e.onPointerDown, () => {
            (s.open && s.onClose(),
              (h.current = !0),
              document.addEventListener("pointerup", y, { once: !0 }));
          }),
          onFocus: He(e.onFocus, () => {
            h.current || s.onOpen();
          }),
          onBlur: He(e.onBlur, s.onClose),
          onClick: He(e.onClick, s.onClose),
        }),
      })
    );
  });
ik.displayName = Fu;
var ok = "TooltipPortal",
  [_P, lk] = fs(ok, { forceMount: void 0 }),
  di = "TooltipContent",
  jg = S.forwardRef((e, r) => {
    const i = lk(di, e.__scopeTooltip),
      { forceMount: l = i.forceMount, side: s = "top", ...u } = e,
      c = ds(di, e.__scopeTooltip);
    return E.jsx(lc, {
      present: l || c.open,
      children: c.disableHoverableContent
        ? E.jsx(zg, { side: s, ...u, ref: r })
        : E.jsx(sk, { side: s, ...u, ref: r }),
    });
  }),
  sk = S.forwardRef((e, r) => {
    const i = ds(di, e.__scopeTooltip),
      l = Ig(di, e.__scopeTooltip),
      s = S.useRef(null),
      u = ft(r, s),
      [c, f] = S.useState(null),
      { trigger: m, onClose: h } = i,
      g = s.current,
      { onPointerInTransitChange: y } = l,
      x = S.useCallback(() => {
        (f(null), y(!1));
      }, [y]),
      v = S.useCallback(
        (R, C) => {
          const b = R.currentTarget,
            N = { x: R.clientX, y: R.clientY },
            j = dk(N, b.getBoundingClientRect()),
            M = pk(N, j),
            F = hk(C.getBoundingClientRect()),
            q = gk([...M, ...F]);
          (f(q), y(!0));
        },
        [y],
      );
    return (
      S.useEffect(() => () => x(), [x]),
      S.useEffect(() => {
        if (m && g) {
          const R = (b) => v(b, g),
            C = (b) => v(b, m);
          return (
            m.addEventListener("pointerleave", R),
            g.addEventListener("pointerleave", C),
            () => {
              (m.removeEventListener("pointerleave", R), g.removeEventListener("pointerleave", C));
            }
          );
        }
      }, [m, g, v, x]),
      S.useEffect(() => {
        if (c) {
          const R = (C) => {
            const b = C.target,
              N = { x: C.clientX, y: C.clientY },
              j = m?.contains(b) || g?.contains(b),
              M = !mk(N, c);
            j ? x() : M && (x(), h());
          };
          return (
            document.addEventListener("pointermove", R),
            () => document.removeEventListener("pointermove", R)
          );
        }
      }, [m, g, c, h, x]),
      E.jsx(zg, { ...e, ref: u })
    );
  }),
  [ak, uk] = fs(Dg, { isInside: !1 }),
  ck = tk("TooltipContent"),
  zg = S.forwardRef((e, r) => {
    const {
        __scopeTooltip: i,
        children: l,
        "aria-label": s,
        onEscapeKeyDown: u,
        onPointerDownOutside: c,
        ...f
      } = e,
      m = ds(di, i),
      h = vc(i),
      { onClose: g } = m;
    return (
      S.useEffect(
        () => (document.addEventListener(gh, g), () => document.removeEventListener(gh, g)),
        [g],
      ),
      S.useEffect(() => {
        if (m.trigger) {
          const y = (x) => {
            x.target?.contains(m.trigger) && g();
          };
          return (
            window.addEventListener("scroll", y, { capture: !0 }),
            () => window.removeEventListener("scroll", y, { capture: !0 })
          );
        }
      }, [m.trigger, g]),
      E.jsx(oc, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: u,
        onPointerDownOutside: c,
        onFocusOutside: (y) => y.preventDefault(),
        onDismiss: g,
        children: E.jsxs(ZS, {
          "data-state": m.stateAttribute,
          ...h,
          ...f,
          ref: r,
          style: {
            ...f.style,
            "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
            "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
            "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)",
          },
          children: [
            E.jsx(ck, { children: l }),
            E.jsx(ak, {
              scope: i,
              isInside: !0,
              children: E.jsx(Nw, { id: m.contentId, role: "tooltip", children: s || l }),
            }),
          ],
        }),
      })
    );
  });
jg.displayName = di;
var Fg = "TooltipArrow",
  fk = S.forwardRef((e, r) => {
    const { __scopeTooltip: i, ...l } = e,
      s = vc(i);
    return uk(Fg, i).isInside ? null : E.jsx(JS, { ...s, ...l, ref: r });
  });
fk.displayName = Fg;
function dk(e, r) {
  const i = Math.abs(r.top - e.y),
    l = Math.abs(r.bottom - e.y),
    s = Math.abs(r.right - e.x),
    u = Math.abs(r.left - e.x);
  switch (Math.min(i, l, s, u)) {
    case u:
      return "left";
    case s:
      return "right";
    case i:
      return "top";
    case l:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function pk(e, r, i = 5) {
  const l = [];
  switch (r) {
    case "top":
      l.push({ x: e.x - i, y: e.y + i }, { x: e.x + i, y: e.y + i });
      break;
    case "bottom":
      l.push({ x: e.x - i, y: e.y - i }, { x: e.x + i, y: e.y - i });
      break;
    case "left":
      l.push({ x: e.x + i, y: e.y - i }, { x: e.x + i, y: e.y + i });
      break;
    case "right":
      l.push({ x: e.x - i, y: e.y - i }, { x: e.x - i, y: e.y + i });
      break;
  }
  return l;
}
function hk(e) {
  const { top: r, right: i, bottom: l, left: s } = e;
  return [
    { x: s, y: r },
    { x: i, y: r },
    { x: i, y: l },
    { x: s, y: l },
  ];
}
function mk(e, r) {
  const { x: i, y: l } = e;
  let s = !1;
  for (let u = 0, c = r.length - 1; u < r.length; c = u++) {
    const f = r[u],
      m = r[c],
      h = f.x,
      g = f.y,
      y = m.x,
      x = m.y;
    g > l != x > l && i < ((y - h) * (l - g)) / (x - g) + h && (s = !s);
  }
  return s;
}
function gk(e) {
  const r = e.slice();
  return (
    r.sort((i, l) => (i.x < l.x ? -1 : i.x > l.x ? 1 : i.y < l.y ? -1 : i.y > l.y ? 1 : 0)),
    yk(r)
  );
}
function yk(e) {
  if (e.length <= 1) return e.slice();
  const r = [];
  for (let l = 0; l < e.length; l++) {
    const s = e[l];
    for (; r.length >= 2; ) {
      const u = r[r.length - 1],
        c = r[r.length - 2];
      if ((u.x - c.x) * (s.y - c.y) >= (u.y - c.y) * (s.x - c.x)) r.pop();
      else break;
    }
    r.push(s);
  }
  r.pop();
  const i = [];
  for (let l = e.length - 1; l >= 0; l--) {
    const s = e[l];
    for (; i.length >= 2; ) {
      const u = i[i.length - 1],
        c = i[i.length - 2];
      if ((u.x - c.x) * (s.y - c.y) >= (u.y - c.y) * (s.x - c.x)) i.pop();
      else break;
    }
    i.push(s);
  }
  return (
    i.pop(),
    r.length === 1 && i.length === 1 && r[0].x === i[0].x && r[0].y === i[0].y ? r : r.concat(i)
  );
}
var vk = Mg,
  Bg = jg;
const xk = vk,
  wk = S.forwardRef(({ className: e, sideOffset: r = 4, ...i }, l) =>
    E.jsx(Bg, {
      ref: l,
      sideOffset: r,
      className: wt(
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-tooltip-content-transform-origin]",
        e,
      ),
      ...i,
    }),
  );
wk.displayName = Bg.displayName;
var Sk = Symbol.for("react.lazy"),
  Gl = Ju[" use ".trim().toString()];
function kk(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
function Ug(e) {
  return (
    e != null &&
    typeof e == "object" &&
    "$$typeof" in e &&
    e.$$typeof === Sk &&
    "_payload" in e &&
    kk(e._payload)
  );
}
function Ck(e) {
  const r = bk(e),
    i = S.forwardRef((l, s) => {
      let { children: u, ...c } = l;
      Ug(u) && typeof Gl == "function" && (u = Gl(u._payload));
      const f = S.Children.toArray(u),
        m = f.find(Tk);
      if (m) {
        const h = m.props.children,
          g = f.map((y) =>
            y === m
              ? S.Children.count(h) > 1
                ? S.Children.only(null)
                : S.isValidElement(h)
                  ? h.props.children
                  : null
              : y,
          );
        return E.jsx(r, {
          ...c,
          ref: s,
          children: S.isValidElement(h) ? S.cloneElement(h, void 0, g) : null,
        });
      }
      return E.jsx(r, { ...c, ref: s, children: u });
    });
  return ((i.displayName = `${e}.Slot`), i);
}
var Ek = Ck("Slot");
function bk(e) {
  const r = S.forwardRef((i, l) => {
    let { children: s, ...u } = i;
    if ((Ug(s) && typeof Gl == "function" && (s = Gl(s._payload)), S.isValidElement(s))) {
      const c = Nk(s),
        f = Rk(u, s.props);
      return (s.type !== S.Fragment && (f.ref = l ? is(l, c) : c), S.cloneElement(s, f));
    }
    return S.Children.count(s) > 1 ? S.Children.only(null) : null;
  });
  return ((r.displayName = `${e}.SlotClone`), r);
}
var Pk = Symbol("radix.slottable");
function Tk(e) {
  return (
    S.isValidElement(e) &&
    typeof e.type == "function" &&
    "__radixId" in e.type &&
    e.type.__radixId === Pk
  );
}
function Rk(e, r) {
  const i = { ...r };
  for (const l in r) {
    const s = e[l],
      u = r[l];
    /^on[A-Z]/.test(l)
      ? s && u
        ? (i[l] = (...f) => {
            const m = u(...f);
            return (s(...f), m);
          })
        : s && (i[l] = s)
      : l === "style"
        ? (i[l] = { ...s, ...u })
        : l === "className" && (i[l] = [s, u].filter(Boolean).join(" "));
  }
  return { ...e, ...i };
}
function Nk(e) {
  let r = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
    i = r && "isReactWarning" in r && r.isReactWarning;
  return i
    ? e.ref
    : ((r = Object.getOwnPropertyDescriptor(e, "ref")?.get),
      (i = r && "isReactWarning" in r && r.isReactWarning),
      i ? e.props.ref : e.props.ref || e.ref);
}
const _k = Xm(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover-elevate active-elevate-2",
    {
      variants: {
        variant: {
          default: "bg-primary text-primary-foreground border border-primary-border",
          destructive:
            "bg-destructive text-destructive-foreground border border-destructive-border",
          outline: " border [border-color:var(--button-outline)]  shadow-xs active:shadow-none ",
          secondary:
            "border bg-secondary text-secondary-foreground border border-secondary-border ",
          ghost: "border border-transparent",
        },
        size: {
          default: "min-h-9 px-4 py-2",
          sm: "min-h-8 rounded-md px-3 text-xs",
          lg: "min-h-10 rounded-md px-8",
          icon: "h-9 w-9",
        },
      },
      defaultVariants: { variant: "default", size: "default" },
    },
  ),
  Tt = S.forwardRef(({ className: e, variant: r, size: i, asChild: l = !1, ...s }, u) => {
    const c = l ? Ek : "button";
    return E.jsx(c, { className: wt(_k({ variant: r, size: i, className: e })), ref: u, ...s });
  });
Tt.displayName = "Button";
const Nr = S.forwardRef(({ className: e, ...r }, i) =>
  E.jsx("div", {
    ref: i,
    className: wt(
      "shadcn-card rounded-xl border bg-card border-card-border text-card-foreground shadow-sm",
      e,
    ),
    ...r,
  }),
);
Nr.displayName = "Card";
const Lk = S.forwardRef(({ className: e, ...r }, i) =>
  E.jsx("div", { ref: i, className: wt("flex flex-col space-y-1.5 p-6", e), ...r }),
);
Lk.displayName = "CardHeader";
const Ak = S.forwardRef(({ className: e, ...r }, i) =>
  E.jsx("div", {
    ref: i,
    className: wt("text-2xl font-semibold leading-none tracking-tight", e),
    ...r,
  }),
);
Ak.displayName = "CardTitle";
const Ok = S.forwardRef(({ className: e, ...r }, i) =>
  E.jsx("div", { ref: i, className: wt("text-sm text-muted-foreground", e), ...r }),
);
Ok.displayName = "CardDescription";
const Vg = S.forwardRef(({ className: e, ...r }, i) =>
  E.jsx("div", { ref: i, className: wt("p-6 pt-0", e), ...r }),
);
Vg.displayName = "CardContent";
const Ik = S.forwardRef(({ className: e, ...r }, i) =>
  E.jsx("div", { ref: i, className: wt("flex items-center p-6 pt-0", e), ...r }),
);
Ik.displayName = "CardFooter";
function Hg(e, [r, i]) {
  return Math.min(i, Math.max(r, e));
}
var Mk = S.createContext(void 0);
function Dk(e) {
  const r = S.useContext(Mk);
  return e || r || "ltr";
}
function jk(e) {
  const r = S.useRef({ value: e, previous: e });
  return S.useMemo(
    () => (
      r.current.value !== e && ((r.current.previous = r.current.value), (r.current.value = e)),
      r.current.previous
    ),
    [e],
  );
}
var $g = ["PageUp", "PageDown"],
  Wg = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
  Qg = {
    "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
    "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
    "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
    "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"],
  },
  gi = "Slider",
  [Bu, zk, Fk] = Cm(gi),
  [qg] = vo(gi, [Fk]),
  [Bk, ps] = qg(gi),
  Kg = S.forwardRef((e, r) => {
    const {
        name: i,
        min: l = 0,
        max: s = 100,
        step: u = 1,
        orientation: c = "horizontal",
        disabled: f = !1,
        minStepsBetweenThumbs: m = 0,
        defaultValue: h = [l],
        value: g,
        onValueChange: y = () => {},
        onValueCommit: x = () => {},
        inverted: v = !1,
        form: R,
        ...C
      } = e,
      b = S.useRef(new Set()),
      N = S.useRef(0),
      M = c === "horizontal" ? Uk : Vk,
      [F = [], q] = Nm({
        prop: g,
        defaultProp: h,
        onChange: (Y) => {
          ([...b.current][N.current]?.focus(), y(Y));
        },
      }),
      I = S.useRef(F);
    function K(Y) {
      const W = qk(F, Y);
      ie(Y, W);
    }
    function le(Y) {
      ie(Y, N.current);
    }
    function ae() {
      const Y = I.current[N.current];
      F[N.current] !== Y && x(F);
    }
    function ie(Y, W, { commit: se } = { commit: !1 }) {
      const H = Xk(u),
        Q = Zk(Math.round((Y - l) / u) * u + l, H),
        ne = Hg(Q, [l, s]);
      q((oe = []) => {
        const U = Wk(oe, ne, W);
        if (Gk(U, m * u)) {
          N.current = U.indexOf(ne);
          const J = String(U) !== String(oe);
          return (J && se && x(U), J ? U : oe);
        } else return oe;
      });
    }
    return E.jsx(Bk, {
      scope: e.__scopeSlider,
      name: i,
      disabled: f,
      min: l,
      max: s,
      valueIndexToChangeRef: N,
      thumbs: b.current,
      values: F,
      orientation: c,
      form: R,
      children: E.jsx(Bu.Provider, {
        scope: e.__scopeSlider,
        children: E.jsx(Bu.Slot, {
          scope: e.__scopeSlider,
          children: E.jsx(M, {
            "aria-disabled": f,
            "data-disabled": f ? "" : void 0,
            ...C,
            ref: r,
            onPointerDown: He(C.onPointerDown, () => {
              f || (I.current = F);
            }),
            min: l,
            max: s,
            inverted: v,
            onSlideStart: f ? void 0 : K,
            onSlideMove: f ? void 0 : le,
            onSlideEnd: f ? void 0 : ae,
            onHomeKeyDown: () => !f && ie(l, 0, { commit: !0 }),
            onEndKeyDown: () => !f && ie(s, F.length - 1, { commit: !0 }),
            onStepKeyDown: ({ event: Y, direction: W }) => {
              if (!f) {
                const Q = $g.includes(Y.key) || (Y.shiftKey && Wg.includes(Y.key)) ? 10 : 1,
                  ne = N.current,
                  oe = F[ne],
                  U = u * Q * W;
                ie(oe + U, ne, { commit: !0 });
              }
            },
          }),
        }),
      }),
    });
  });
Kg.displayName = gi;
var [Yg, Gg] = qg(gi, { startEdge: "left", endEdge: "right", size: "width", direction: 1 }),
  Uk = S.forwardRef((e, r) => {
    const {
        min: i,
        max: l,
        dir: s,
        inverted: u,
        onSlideStart: c,
        onSlideMove: f,
        onSlideEnd: m,
        onStepKeyDown: h,
        ...g
      } = e,
      [y, x] = S.useState(null),
      v = ft(r, (M) => x(M)),
      R = S.useRef(void 0),
      C = Dk(s),
      b = C === "ltr",
      N = (b && !u) || (!b && u);
    function j(M) {
      const F = R.current || y.getBoundingClientRect(),
        q = [0, F.width],
        K = xc(q, N ? [i, l] : [l, i]);
      return ((R.current = F), K(M - F.left));
    }
    return E.jsx(Yg, {
      scope: e.__scopeSlider,
      startEdge: N ? "left" : "right",
      endEdge: N ? "right" : "left",
      direction: N ? 1 : -1,
      size: "width",
      children: E.jsx(Xg, {
        dir: C,
        "data-orientation": "horizontal",
        ...g,
        ref: v,
        style: { ...g.style, "--radix-slider-thumb-transform": "translateX(-50%)" },
        onSlideStart: (M) => {
          const F = j(M.clientX);
          c?.(F);
        },
        onSlideMove: (M) => {
          const F = j(M.clientX);
          f?.(F);
        },
        onSlideEnd: () => {
          ((R.current = void 0), m?.());
        },
        onStepKeyDown: (M) => {
          const q = Qg[N ? "from-left" : "from-right"].includes(M.key);
          h?.({ event: M, direction: q ? -1 : 1 });
        },
      }),
    });
  }),
  Vk = S.forwardRef((e, r) => {
    const {
        min: i,
        max: l,
        inverted: s,
        onSlideStart: u,
        onSlideMove: c,
        onSlideEnd: f,
        onStepKeyDown: m,
        ...h
      } = e,
      g = S.useRef(null),
      y = ft(r, g),
      x = S.useRef(void 0),
      v = !s;
    function R(C) {
      const b = x.current || g.current.getBoundingClientRect(),
        N = [0, b.height],
        M = xc(N, v ? [l, i] : [i, l]);
      return ((x.current = b), M(C - b.top));
    }
    return E.jsx(Yg, {
      scope: e.__scopeSlider,
      startEdge: v ? "bottom" : "top",
      endEdge: v ? "top" : "bottom",
      size: "height",
      direction: v ? 1 : -1,
      children: E.jsx(Xg, {
        "data-orientation": "vertical",
        ...h,
        ref: y,
        style: { ...h.style, "--radix-slider-thumb-transform": "translateY(50%)" },
        onSlideStart: (C) => {
          const b = R(C.clientY);
          u?.(b);
        },
        onSlideMove: (C) => {
          const b = R(C.clientY);
          c?.(b);
        },
        onSlideEnd: () => {
          ((x.current = void 0), f?.());
        },
        onStepKeyDown: (C) => {
          const N = Qg[v ? "from-bottom" : "from-top"].includes(C.key);
          m?.({ event: C, direction: N ? -1 : 1 });
        },
      }),
    });
  }),
  Xg = S.forwardRef((e, r) => {
    const {
        __scopeSlider: i,
        onSlideStart: l,
        onSlideMove: s,
        onSlideEnd: u,
        onHomeKeyDown: c,
        onEndKeyDown: f,
        onStepKeyDown: m,
        ...h
      } = e,
      g = ps(gi, i);
    return E.jsx(nt.span, {
      ...h,
      ref: r,
      onKeyDown: He(e.onKeyDown, (y) => {
        y.key === "Home"
          ? (c(y), y.preventDefault())
          : y.key === "End"
            ? (f(y), y.preventDefault())
            : $g.concat(Wg).includes(y.key) && (m(y), y.preventDefault());
      }),
      onPointerDown: He(e.onPointerDown, (y) => {
        const x = y.target;
        (x.setPointerCapture(y.pointerId), y.preventDefault(), g.thumbs.has(x) ? x.focus() : l(y));
      }),
      onPointerMove: He(e.onPointerMove, (y) => {
        y.target.hasPointerCapture(y.pointerId) && s(y);
      }),
      onPointerUp: He(e.onPointerUp, (y) => {
        const x = y.target;
        x.hasPointerCapture(y.pointerId) && (x.releasePointerCapture(y.pointerId), u(y));
      }),
    });
  }),
  Zg = "SliderTrack",
  Jg = S.forwardRef((e, r) => {
    const { __scopeSlider: i, ...l } = e,
      s = ps(Zg, i);
    return E.jsx(nt.span, {
      "data-disabled": s.disabled ? "" : void 0,
      "data-orientation": s.orientation,
      ...l,
      ref: r,
    });
  });
Jg.displayName = Zg;
var Uu = "SliderRange",
  ey = S.forwardRef((e, r) => {
    const { __scopeSlider: i, ...l } = e,
      s = ps(Uu, i),
      u = Gg(Uu, i),
      c = S.useRef(null),
      f = ft(r, c),
      m = s.values.length,
      h = s.values.map((x) => ry(x, s.min, s.max)),
      g = m > 1 ? Math.min(...h) : 0,
      y = 100 - Math.max(...h);
    return E.jsx(nt.span, {
      "data-orientation": s.orientation,
      "data-disabled": s.disabled ? "" : void 0,
      ...l,
      ref: f,
      style: { ...e.style, [u.startEdge]: g + "%", [u.endEdge]: y + "%" },
    });
  });
ey.displayName = Uu;
var Vu = "SliderThumb",
  ty = S.forwardRef((e, r) => {
    const i = zk(e.__scopeSlider),
      [l, s] = S.useState(null),
      u = ft(r, (f) => s(f)),
      c = S.useMemo(() => (l ? i().findIndex((f) => f.ref.current === l) : -1), [i, l]);
    return E.jsx(Hk, { ...e, ref: u, index: c });
  }),
  Hk = S.forwardRef((e, r) => {
    const { __scopeSlider: i, index: l, name: s, ...u } = e,
      c = ps(Vu, i),
      f = Gg(Vu, i),
      [m, h] = S.useState(null),
      g = ft(r, (j) => h(j)),
      y = m ? c.form || !!m.closest("form") : !0,
      x = kg(m),
      v = c.values[l],
      R = v === void 0 ? 0 : ry(v, c.min, c.max),
      C = Qk(l, c.values.length),
      b = x?.[f.size],
      N = b ? Kk(b, R, f.direction) : 0;
    return (
      S.useEffect(() => {
        if (m)
          return (
            c.thumbs.add(m),
            () => {
              c.thumbs.delete(m);
            }
          );
      }, [m, c.thumbs]),
      E.jsxs("span", {
        style: {
          transform: "var(--radix-slider-thumb-transform)",
          position: "absolute",
          [f.startEdge]: `calc(${R}% + ${N}px)`,
        },
        children: [
          E.jsx(Bu.ItemSlot, {
            scope: e.__scopeSlider,
            children: E.jsx(nt.span, {
              role: "slider",
              "aria-label": e["aria-label"] || C,
              "aria-valuemin": c.min,
              "aria-valuenow": v,
              "aria-valuemax": c.max,
              "aria-orientation": c.orientation,
              "data-orientation": c.orientation,
              "data-disabled": c.disabled ? "" : void 0,
              tabIndex: c.disabled ? void 0 : 0,
              ...u,
              ref: g,
              style: v === void 0 ? { display: "none" } : e.style,
              onFocus: He(e.onFocus, () => {
                c.valueIndexToChangeRef.current = l;
              }),
            }),
          }),
          y &&
            E.jsx(
              ny,
              {
                name: s ?? (c.name ? c.name + (c.values.length > 1 ? "[]" : "") : void 0),
                form: c.form,
                value: v,
              },
              l,
            ),
        ],
      })
    );
  });
ty.displayName = Vu;
var $k = "RadioBubbleInput",
  ny = S.forwardRef(({ __scopeSlider: e, value: r, ...i }, l) => {
    const s = S.useRef(null),
      u = ft(s, l),
      c = jk(r);
    return (
      S.useEffect(() => {
        const f = s.current;
        if (!f) return;
        const m = window.HTMLInputElement.prototype,
          g = Object.getOwnPropertyDescriptor(m, "value").set;
        if (c !== r && g) {
          const y = new Event("input", { bubbles: !0 });
          (g.call(f, r), f.dispatchEvent(y));
        }
      }, [c, r]),
      E.jsx(nt.input, { style: { display: "none" }, ...i, ref: u, defaultValue: r })
    );
  });
ny.displayName = $k;
function Wk(e = [], r, i) {
  const l = [...e];
  return ((l[i] = r), l.sort((s, u) => s - u));
}
function ry(e, r, i) {
  const u = (100 / (i - r)) * (e - r);
  return Hg(u, [0, 100]);
}
function Qk(e, r) {
  return r > 2 ? `Value ${e + 1} of ${r}` : r === 2 ? ["Minimum", "Maximum"][e] : void 0;
}
function qk(e, r) {
  if (e.length === 1) return 0;
  const i = e.map((s) => Math.abs(s - r)),
    l = Math.min(...i);
  return i.indexOf(l);
}
function Kk(e, r, i) {
  const l = e / 2,
    u = xc([0, 50], [0, l]);
  return (l - u(r) * i) * i;
}
function Yk(e) {
  return e.slice(0, -1).map((r, i) => e[i + 1] - r);
}
function Gk(e, r) {
  if (r > 0) {
    const i = Yk(e);
    return Math.min(...i) >= r;
  }
  return !0;
}
function xc(e, r) {
  return (i) => {
    if (e[0] === e[1] || r[0] === r[1]) return r[0];
    const l = (r[1] - r[0]) / (e[1] - e[0]);
    return r[0] + l * (i - e[0]);
  };
}
function Xk(e) {
  return (String(e).split(".")[1] || "").length;
}
function Zk(e, r) {
  const i = Math.pow(10, r);
  return Math.round(e * i) / i;
}
var iy = Kg,
  Jk = Jg,
  eC = ey,
  tC = ty;
const Hl = S.forwardRef(({ className: e, ...r }, i) =>
  E.jsxs(iy, {
    ref: i,
    className: wt("relative flex w-full touch-none select-none items-center", e),
    ...r,
    children: [
      E.jsx(Jk, {
        className: "relative h-2 w-full grow overflow-hidden rounded-full bg-secondary",
        children: E.jsx(eC, { className: "absolute h-full bg-primary" }),
      }),
      E.jsx(tC, {
        className:
          "block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      }),
    ],
  }),
);
Hl.displayName = iy.displayName;
function nC(e, r) {
  const i = {};
  return (e[e.length - 1] === "" ? [...e, ""] : e)
    .join((i.padRight ? " " : "") + "," + (i.padLeft === !1 ? "" : " "))
    .trim();
}
const rC = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
  iC = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
  oC = {};
function yh(e, r) {
  return (oC.jsx ? iC : rC).test(e);
}
const lC = /[ \t\n\f\r]/g;
function sC(e) {
  return typeof e == "object" ? (e.type === "text" ? vh(e.value) : !1) : vh(e);
}
function vh(e) {
  return e.replace(lC, "") === "";
}
class So {
  constructor(r, i, l) {
    ((this.normal = i), (this.property = r), l && (this.space = l));
  }
}
So.prototype.normal = {};
So.prototype.property = {};
So.prototype.space = void 0;
function oy(e, r) {
  const i = {},
    l = {};
  for (const s of e) (Object.assign(i, s.property), Object.assign(l, s.normal));
  return new So(i, l, r);
}
function Hu(e) {
  return e.toLowerCase();
}
class _t {
  constructor(r, i) {
    ((this.attribute = i), (this.property = r));
  }
}
_t.prototype.attribute = "";
_t.prototype.booleanish = !1;
_t.prototype.boolean = !1;
_t.prototype.commaOrSpaceSeparated = !1;
_t.prototype.commaSeparated = !1;
_t.prototype.defined = !1;
_t.prototype.mustUseProperty = !1;
_t.prototype.number = !1;
_t.prototype.overloadedBoolean = !1;
_t.prototype.property = "";
_t.prototype.spaceSeparated = !1;
_t.prototype.space = void 0;
let aC = 0;
const Pe = Lr(),
  Je = Lr(),
  $u = Lr(),
  ee = Lr(),
  ze = Lr(),
  ui = Lr(),
  zt = Lr();
function Lr() {
  return 2 ** ++aC;
}
const Wu = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        boolean: Pe,
        booleanish: Je,
        commaOrSpaceSeparated: zt,
        commaSeparated: ui,
        number: ee,
        overloadedBoolean: $u,
        spaceSeparated: ze,
      },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  hu = Object.keys(Wu);
class wc extends _t {
  constructor(r, i, l, s) {
    let u = -1;
    if ((super(r, i), xh(this, "space", s), typeof l == "number"))
      for (; ++u < hu.length; ) {
        const c = hu[u];
        xh(this, hu[u], (l & Wu[c]) === Wu[c]);
      }
  }
}
wc.prototype.defined = !0;
function xh(e, r, i) {
  i && (e[r] = i);
}
function yi(e) {
  const r = {},
    i = {};
  for (const [l, s] of Object.entries(e.properties)) {
    const u = new wc(l, e.transform(e.attributes || {}, l), s, e.space);
    (e.mustUseProperty && e.mustUseProperty.includes(l) && (u.mustUseProperty = !0),
      (r[l] = u),
      (i[Hu(l)] = l),
      (i[Hu(u.attribute)] = l));
  }
  return new So(r, i, e.space);
}
const ly = yi({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: Je,
    ariaAutoComplete: null,
    ariaBusy: Je,
    ariaChecked: Je,
    ariaColCount: ee,
    ariaColIndex: ee,
    ariaColSpan: ee,
    ariaControls: ze,
    ariaCurrent: null,
    ariaDescribedBy: ze,
    ariaDetails: null,
    ariaDisabled: Je,
    ariaDropEffect: ze,
    ariaErrorMessage: null,
    ariaExpanded: Je,
    ariaFlowTo: ze,
    ariaGrabbed: Je,
    ariaHasPopup: null,
    ariaHidden: Je,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: ze,
    ariaLevel: ee,
    ariaLive: null,
    ariaModal: Je,
    ariaMultiLine: Je,
    ariaMultiSelectable: Je,
    ariaOrientation: null,
    ariaOwns: ze,
    ariaPlaceholder: null,
    ariaPosInSet: ee,
    ariaPressed: Je,
    ariaReadOnly: Je,
    ariaRelevant: null,
    ariaRequired: Je,
    ariaRoleDescription: ze,
    ariaRowCount: ee,
    ariaRowIndex: ee,
    ariaRowSpan: ee,
    ariaSelected: Je,
    ariaSetSize: ee,
    ariaSort: null,
    ariaValueMax: ee,
    ariaValueMin: ee,
    ariaValueNow: ee,
    ariaValueText: null,
    role: null,
  },
  transform(e, r) {
    return r === "role" ? r : "aria-" + r.slice(4).toLowerCase();
  },
});
function sy(e, r) {
  return r in e ? e[r] : r;
}
function ay(e, r) {
  return sy(e, r.toLowerCase());
}
const uC = yi({
    attributes: {
      acceptcharset: "accept-charset",
      classname: "class",
      htmlfor: "for",
      httpequiv: "http-equiv",
    },
    mustUseProperty: ["checked", "multiple", "muted", "selected"],
    properties: {
      abbr: null,
      accept: ui,
      acceptCharset: ze,
      accessKey: ze,
      action: null,
      allow: null,
      allowFullScreen: Pe,
      allowPaymentRequest: Pe,
      allowUserMedia: Pe,
      alt: null,
      as: null,
      async: Pe,
      autoCapitalize: null,
      autoComplete: ze,
      autoFocus: Pe,
      autoPlay: Pe,
      blocking: ze,
      capture: null,
      charSet: null,
      checked: Pe,
      cite: null,
      className: ze,
      cols: ee,
      colSpan: null,
      content: null,
      contentEditable: Je,
      controls: Pe,
      controlsList: ze,
      coords: ee | ui,
      crossOrigin: null,
      data: null,
      dateTime: null,
      decoding: null,
      default: Pe,
      defer: Pe,
      dir: null,
      dirName: null,
      disabled: Pe,
      download: $u,
      draggable: Je,
      encType: null,
      enterKeyHint: null,
      fetchPriority: null,
      form: null,
      formAction: null,
      formEncType: null,
      formMethod: null,
      formNoValidate: Pe,
      formTarget: null,
      headers: ze,
      height: ee,
      hidden: $u,
      high: ee,
      href: null,
      hrefLang: null,
      htmlFor: ze,
      httpEquiv: ze,
      id: null,
      imageSizes: null,
      imageSrcSet: null,
      inert: Pe,
      inputMode: null,
      integrity: null,
      is: null,
      isMap: Pe,
      itemId: null,
      itemProp: ze,
      itemRef: ze,
      itemScope: Pe,
      itemType: ze,
      kind: null,
      label: null,
      lang: null,
      language: null,
      list: null,
      loading: null,
      loop: Pe,
      low: ee,
      manifest: null,
      max: null,
      maxLength: ee,
      media: null,
      method: null,
      min: null,
      minLength: ee,
      multiple: Pe,
      muted: Pe,
      name: null,
      nonce: null,
      noModule: Pe,
      noValidate: Pe,
      onAbort: null,
      onAfterPrint: null,
      onAuxClick: null,
      onBeforeMatch: null,
      onBeforePrint: null,
      onBeforeToggle: null,
      onBeforeUnload: null,
      onBlur: null,
      onCancel: null,
      onCanPlay: null,
      onCanPlayThrough: null,
      onChange: null,
      onClick: null,
      onClose: null,
      onContextLost: null,
      onContextMenu: null,
      onContextRestored: null,
      onCopy: null,
      onCueChange: null,
      onCut: null,
      onDblClick: null,
      onDrag: null,
      onDragEnd: null,
      onDragEnter: null,
      onDragExit: null,
      onDragLeave: null,
      onDragOver: null,
      onDragStart: null,
      onDrop: null,
      onDurationChange: null,
      onEmptied: null,
      onEnded: null,
      onError: null,
      onFocus: null,
      onFormData: null,
      onHashChange: null,
      onInput: null,
      onInvalid: null,
      onKeyDown: null,
      onKeyPress: null,
      onKeyUp: null,
      onLanguageChange: null,
      onLoad: null,
      onLoadedData: null,
      onLoadedMetadata: null,
      onLoadEnd: null,
      onLoadStart: null,
      onMessage: null,
      onMessageError: null,
      onMouseDown: null,
      onMouseEnter: null,
      onMouseLeave: null,
      onMouseMove: null,
      onMouseOut: null,
      onMouseOver: null,
      onMouseUp: null,
      onOffline: null,
      onOnline: null,
      onPageHide: null,
      onPageShow: null,
      onPaste: null,
      onPause: null,
      onPlay: null,
      onPlaying: null,
      onPopState: null,
      onProgress: null,
      onRateChange: null,
      onRejectionHandled: null,
      onReset: null,
      onResize: null,
      onScroll: null,
      onScrollEnd: null,
      onSecurityPolicyViolation: null,
      onSeeked: null,
      onSeeking: null,
      onSelect: null,
      onSlotChange: null,
      onStalled: null,
      onStorage: null,
      onSubmit: null,
      onSuspend: null,
      onTimeUpdate: null,
      onToggle: null,
      onUnhandledRejection: null,
      onUnload: null,
      onVolumeChange: null,
      onWaiting: null,
      onWheel: null,
      open: Pe,
      optimum: ee,
      pattern: null,
      ping: ze,
      placeholder: null,
      playsInline: Pe,
      popover: null,
      popoverTarget: null,
      popoverTargetAction: null,
      poster: null,
      preload: null,
      readOnly: Pe,
      referrerPolicy: null,
      rel: ze,
      required: Pe,
      reversed: Pe,
      rows: ee,
      rowSpan: ee,
      sandbox: ze,
      scope: null,
      scoped: Pe,
      seamless: Pe,
      selected: Pe,
      shadowRootClonable: Pe,
      shadowRootDelegatesFocus: Pe,
      shadowRootMode: null,
      shape: null,
      size: ee,
      sizes: null,
      slot: null,
      span: ee,
      spellCheck: Je,
      src: null,
      srcDoc: null,
      srcLang: null,
      srcSet: null,
      start: ee,
      step: null,
      style: null,
      tabIndex: ee,
      target: null,
      title: null,
      translate: null,
      type: null,
      typeMustMatch: Pe,
      useMap: null,
      value: Je,
      width: ee,
      wrap: null,
      writingSuggestions: null,
      align: null,
      aLink: null,
      archive: ze,
      axis: null,
      background: null,
      bgColor: null,
      border: ee,
      borderColor: null,
      bottomMargin: ee,
      cellPadding: null,
      cellSpacing: null,
      char: null,
      charOff: null,
      classId: null,
      clear: null,
      code: null,
      codeBase: null,
      codeType: null,
      color: null,
      compact: Pe,
      declare: Pe,
      event: null,
      face: null,
      frame: null,
      frameBorder: null,
      hSpace: ee,
      leftMargin: ee,
      link: null,
      longDesc: null,
      lowSrc: null,
      marginHeight: ee,
      marginWidth: ee,
      noResize: Pe,
      noHref: Pe,
      noShade: Pe,
      noWrap: Pe,
      object: null,
      profile: null,
      prompt: null,
      rev: null,
      rightMargin: ee,
      rules: null,
      scheme: null,
      scrolling: Je,
      standby: null,
      summary: null,
      text: null,
      topMargin: ee,
      valueType: null,
      version: null,
      vAlign: null,
      vLink: null,
      vSpace: ee,
      allowTransparency: null,
      autoCorrect: null,
      autoSave: null,
      disablePictureInPicture: Pe,
      disableRemotePlayback: Pe,
      prefix: null,
      property: null,
      results: ee,
      security: null,
      unselectable: null,
    },
    space: "html",
    transform: ay,
  }),
  cC = yi({
    attributes: {
      accentHeight: "accent-height",
      alignmentBaseline: "alignment-baseline",
      arabicForm: "arabic-form",
      baselineShift: "baseline-shift",
      capHeight: "cap-height",
      className: "class",
      clipPath: "clip-path",
      clipRule: "clip-rule",
      colorInterpolation: "color-interpolation",
      colorInterpolationFilters: "color-interpolation-filters",
      colorProfile: "color-profile",
      colorRendering: "color-rendering",
      crossOrigin: "crossorigin",
      dataType: "datatype",
      dominantBaseline: "dominant-baseline",
      enableBackground: "enable-background",
      fillOpacity: "fill-opacity",
      fillRule: "fill-rule",
      floodColor: "flood-color",
      floodOpacity: "flood-opacity",
      fontFamily: "font-family",
      fontSize: "font-size",
      fontSizeAdjust: "font-size-adjust",
      fontStretch: "font-stretch",
      fontStyle: "font-style",
      fontVariant: "font-variant",
      fontWeight: "font-weight",
      glyphName: "glyph-name",
      glyphOrientationHorizontal: "glyph-orientation-horizontal",
      glyphOrientationVertical: "glyph-orientation-vertical",
      hrefLang: "hreflang",
      horizAdvX: "horiz-adv-x",
      horizOriginX: "horiz-origin-x",
      horizOriginY: "horiz-origin-y",
      imageRendering: "image-rendering",
      letterSpacing: "letter-spacing",
      lightingColor: "lighting-color",
      markerEnd: "marker-end",
      markerMid: "marker-mid",
      markerStart: "marker-start",
      navDown: "nav-down",
      navDownLeft: "nav-down-left",
      navDownRight: "nav-down-right",
      navLeft: "nav-left",
      navNext: "nav-next",
      navPrev: "nav-prev",
      navRight: "nav-right",
      navUp: "nav-up",
      navUpLeft: "nav-up-left",
      navUpRight: "nav-up-right",
      onAbort: "onabort",
      onActivate: "onactivate",
      onAfterPrint: "onafterprint",
      onBeforePrint: "onbeforeprint",
      onBegin: "onbegin",
      onCancel: "oncancel",
      onCanPlay: "oncanplay",
      onCanPlayThrough: "oncanplaythrough",
      onChange: "onchange",
      onClick: "onclick",
      onClose: "onclose",
      onCopy: "oncopy",
      onCueChange: "oncuechange",
      onCut: "oncut",
      onDblClick: "ondblclick",
      onDrag: "ondrag",
      onDragEnd: "ondragend",
      onDragEnter: "ondragenter",
      onDragExit: "ondragexit",
      onDragLeave: "ondragleave",
      onDragOver: "ondragover",
      onDragStart: "ondragstart",
      onDrop: "ondrop",
      onDurationChange: "ondurationchange",
      onEmptied: "onemptied",
      onEnd: "onend",
      onEnded: "onended",
      onError: "onerror",
      onFocus: "onfocus",
      onFocusIn: "onfocusin",
      onFocusOut: "onfocusout",
      onHashChange: "onhashchange",
      onInput: "oninput",
      onInvalid: "oninvalid",
      onKeyDown: "onkeydown",
      onKeyPress: "onkeypress",
      onKeyUp: "onkeyup",
      onLoad: "onload",
      onLoadedData: "onloadeddata",
      onLoadedMetadata: "onloadedmetadata",
      onLoadStart: "onloadstart",
      onMessage: "onmessage",
      onMouseDown: "onmousedown",
      onMouseEnter: "onmouseenter",
      onMouseLeave: "onmouseleave",
      onMouseMove: "onmousemove",
      onMouseOut: "onmouseout",
      onMouseOver: "onmouseover",
      onMouseUp: "onmouseup",
      onMouseWheel: "onmousewheel",
      onOffline: "onoffline",
      onOnline: "ononline",
      onPageHide: "onpagehide",
      onPageShow: "onpageshow",
      onPaste: "onpaste",
      onPause: "onpause",
      onPlay: "onplay",
      onPlaying: "onplaying",
      onPopState: "onpopstate",
      onProgress: "onprogress",
      onRateChange: "onratechange",
      onRepeat: "onrepeat",
      onReset: "onreset",
      onResize: "onresize",
      onScroll: "onscroll",
      onSeeked: "onseeked",
      onSeeking: "onseeking",
      onSelect: "onselect",
      onShow: "onshow",
      onStalled: "onstalled",
      onStorage: "onstorage",
      onSubmit: "onsubmit",
      onSuspend: "onsuspend",
      onTimeUpdate: "ontimeupdate",
      onToggle: "ontoggle",
      onUnload: "onunload",
      onVolumeChange: "onvolumechange",
      onWaiting: "onwaiting",
      onZoom: "onzoom",
      overlinePosition: "overline-position",
      overlineThickness: "overline-thickness",
      paintOrder: "paint-order",
      panose1: "panose-1",
      pointerEvents: "pointer-events",
      referrerPolicy: "referrerpolicy",
      renderingIntent: "rendering-intent",
      shapeRendering: "shape-rendering",
      stopColor: "stop-color",
      stopOpacity: "stop-opacity",
      strikethroughPosition: "strikethrough-position",
      strikethroughThickness: "strikethrough-thickness",
      strokeDashArray: "stroke-dasharray",
      strokeDashOffset: "stroke-dashoffset",
      strokeLineCap: "stroke-linecap",
      strokeLineJoin: "stroke-linejoin",
      strokeMiterLimit: "stroke-miterlimit",
      strokeOpacity: "stroke-opacity",
      strokeWidth: "stroke-width",
      tabIndex: "tabindex",
      textAnchor: "text-anchor",
      textDecoration: "text-decoration",
      textRendering: "text-rendering",
      transformOrigin: "transform-origin",
      typeOf: "typeof",
      underlinePosition: "underline-position",
      underlineThickness: "underline-thickness",
      unicodeBidi: "unicode-bidi",
      unicodeRange: "unicode-range",
      unitsPerEm: "units-per-em",
      vAlphabetic: "v-alphabetic",
      vHanging: "v-hanging",
      vIdeographic: "v-ideographic",
      vMathematical: "v-mathematical",
      vectorEffect: "vector-effect",
      vertAdvY: "vert-adv-y",
      vertOriginX: "vert-origin-x",
      vertOriginY: "vert-origin-y",
      wordSpacing: "word-spacing",
      writingMode: "writing-mode",
      xHeight: "x-height",
      playbackOrder: "playbackorder",
      timelineBegin: "timelinebegin",
    },
    properties: {
      about: zt,
      accentHeight: ee,
      accumulate: null,
      additive: null,
      alignmentBaseline: null,
      alphabetic: ee,
      amplitude: ee,
      arabicForm: null,
      ascent: ee,
      attributeName: null,
      attributeType: null,
      azimuth: ee,
      bandwidth: null,
      baselineShift: null,
      baseFrequency: null,
      baseProfile: null,
      bbox: null,
      begin: null,
      bias: ee,
      by: null,
      calcMode: null,
      capHeight: ee,
      className: ze,
      clip: null,
      clipPath: null,
      clipPathUnits: null,
      clipRule: null,
      color: null,
      colorInterpolation: null,
      colorInterpolationFilters: null,
      colorProfile: null,
      colorRendering: null,
      content: null,
      contentScriptType: null,
      contentStyleType: null,
      crossOrigin: null,
      cursor: null,
      cx: null,
      cy: null,
      d: null,
      dataType: null,
      defaultAction: null,
      descent: ee,
      diffuseConstant: ee,
      direction: null,
      display: null,
      dur: null,
      divisor: ee,
      dominantBaseline: null,
      download: Pe,
      dx: null,
      dy: null,
      edgeMode: null,
      editable: null,
      elevation: ee,
      enableBackground: null,
      end: null,
      event: null,
      exponent: ee,
      externalResourcesRequired: null,
      fill: null,
      fillOpacity: ee,
      fillRule: null,
      filter: null,
      filterRes: null,
      filterUnits: null,
      floodColor: null,
      floodOpacity: null,
      focusable: null,
      focusHighlight: null,
      fontFamily: null,
      fontSize: null,
      fontSizeAdjust: null,
      fontStretch: null,
      fontStyle: null,
      fontVariant: null,
      fontWeight: null,
      format: null,
      fr: null,
      from: null,
      fx: null,
      fy: null,
      g1: ui,
      g2: ui,
      glyphName: ui,
      glyphOrientationHorizontal: null,
      glyphOrientationVertical: null,
      glyphRef: null,
      gradientTransform: null,
      gradientUnits: null,
      handler: null,
      hanging: ee,
      hatchContentUnits: null,
      hatchUnits: null,
      height: null,
      href: null,
      hrefLang: null,
      horizAdvX: ee,
      horizOriginX: ee,
      horizOriginY: ee,
      id: null,
      ideographic: ee,
      imageRendering: null,
      initialVisibility: null,
      in: null,
      in2: null,
      intercept: ee,
      k: ee,
      k1: ee,
      k2: ee,
      k3: ee,
      k4: ee,
      kernelMatrix: zt,
      kernelUnitLength: null,
      keyPoints: null,
      keySplines: null,
      keyTimes: null,
      kerning: null,
      lang: null,
      lengthAdjust: null,
      letterSpacing: null,
      lightingColor: null,
      limitingConeAngle: ee,
      local: null,
      markerEnd: null,
      markerMid: null,
      markerStart: null,
      markerHeight: null,
      markerUnits: null,
      markerWidth: null,
      mask: null,
      maskContentUnits: null,
      maskUnits: null,
      mathematical: null,
      max: null,
      media: null,
      mediaCharacterEncoding: null,
      mediaContentEncodings: null,
      mediaSize: ee,
      mediaTime: null,
      method: null,
      min: null,
      mode: null,
      name: null,
      navDown: null,
      navDownLeft: null,
      navDownRight: null,
      navLeft: null,
      navNext: null,
      navPrev: null,
      navRight: null,
      navUp: null,
      navUpLeft: null,
      navUpRight: null,
      numOctaves: null,
      observer: null,
      offset: null,
      onAbort: null,
      onActivate: null,
      onAfterPrint: null,
      onBeforePrint: null,
      onBegin: null,
      onCancel: null,
      onCanPlay: null,
      onCanPlayThrough: null,
      onChange: null,
      onClick: null,
      onClose: null,
      onCopy: null,
      onCueChange: null,
      onCut: null,
      onDblClick: null,
      onDrag: null,
      onDragEnd: null,
      onDragEnter: null,
      onDragExit: null,
      onDragLeave: null,
      onDragOver: null,
      onDragStart: null,
      onDrop: null,
      onDurationChange: null,
      onEmptied: null,
      onEnd: null,
      onEnded: null,
      onError: null,
      onFocus: null,
      onFocusIn: null,
      onFocusOut: null,
      onHashChange: null,
      onInput: null,
      onInvalid: null,
      onKeyDown: null,
      onKeyPress: null,
      onKeyUp: null,
      onLoad: null,
      onLoadedData: null,
      onLoadedMetadata: null,
      onLoadStart: null,
      onMessage: null,
      onMouseDown: null,
      onMouseEnter: null,
      onMouseLeave: null,
      onMouseMove: null,
      onMouseOut: null,
      onMouseOver: null,
      onMouseUp: null,
      onMouseWheel: null,
      onOffline: null,
      onOnline: null,
      onPageHide: null,
      onPageShow: null,
      onPaste: null,
      onPause: null,
      onPlay: null,
      onPlaying: null,
      onPopState: null,
      onProgress: null,
      onRateChange: null,
      onRepeat: null,
      onReset: null,
      onResize: null,
      onScroll: null,
      onSeeked: null,
      onSeeking: null,
      onSelect: null,
      onShow: null,
      onStalled: null,
      onStorage: null,
      onSubmit: null,
      onSuspend: null,
      onTimeUpdate: null,
      onToggle: null,
      onUnload: null,
      onVolumeChange: null,
      onWaiting: null,
      onZoom: null,
      opacity: null,
      operator: null,
      order: null,
      orient: null,
      orientation: null,
      origin: null,
      overflow: null,
      overlay: null,
      overlinePosition: ee,
      overlineThickness: ee,
      paintOrder: null,
      panose1: null,
      path: null,
      pathLength: ee,
      patternContentUnits: null,
      patternTransform: null,
      patternUnits: null,
      phase: null,
      ping: ze,
      pitch: null,
      playbackOrder: null,
      pointerEvents: null,
      points: null,
      pointsAtX: ee,
      pointsAtY: ee,
      pointsAtZ: ee,
      preserveAlpha: null,
      preserveAspectRatio: null,
      primitiveUnits: null,
      propagate: null,
      property: zt,
      r: null,
      radius: null,
      referrerPolicy: null,
      refX: null,
      refY: null,
      rel: zt,
      rev: zt,
      renderingIntent: null,
      repeatCount: null,
      repeatDur: null,
      requiredExtensions: zt,
      requiredFeatures: zt,
      requiredFonts: zt,
      requiredFormats: zt,
      resource: null,
      restart: null,
      result: null,
      rotate: null,
      rx: null,
      ry: null,
      scale: null,
      seed: null,
      shapeRendering: null,
      side: null,
      slope: null,
      snapshotTime: null,
      specularConstant: ee,
      specularExponent: ee,
      spreadMethod: null,
      spacing: null,
      startOffset: null,
      stdDeviation: null,
      stemh: null,
      stemv: null,
      stitchTiles: null,
      stopColor: null,
      stopOpacity: null,
      strikethroughPosition: ee,
      strikethroughThickness: ee,
      string: null,
      stroke: null,
      strokeDashArray: zt,
      strokeDashOffset: null,
      strokeLineCap: null,
      strokeLineJoin: null,
      strokeMiterLimit: ee,
      strokeOpacity: ee,
      strokeWidth: null,
      style: null,
      surfaceScale: ee,
      syncBehavior: null,
      syncBehaviorDefault: null,
      syncMaster: null,
      syncTolerance: null,
      syncToleranceDefault: null,
      systemLanguage: zt,
      tabIndex: ee,
      tableValues: null,
      target: null,
      targetX: ee,
      targetY: ee,
      textAnchor: null,
      textDecoration: null,
      textRendering: null,
      textLength: null,
      timelineBegin: null,
      title: null,
      transformBehavior: null,
      type: null,
      typeOf: zt,
      to: null,
      transform: null,
      transformOrigin: null,
      u1: null,
      u2: null,
      underlinePosition: ee,
      underlineThickness: ee,
      unicode: null,
      unicodeBidi: null,
      unicodeRange: null,
      unitsPerEm: ee,
      values: null,
      vAlphabetic: ee,
      vMathematical: ee,
      vectorEffect: null,
      vHanging: ee,
      vIdeographic: ee,
      version: null,
      vertAdvY: ee,
      vertOriginX: ee,
      vertOriginY: ee,
      viewBox: null,
      viewTarget: null,
      visibility: null,
      width: null,
      widths: null,
      wordSpacing: null,
      writingMode: null,
      x: null,
      x1: null,
      x2: null,
      xChannelSelector: null,
      xHeight: ee,
      y: null,
      y1: null,
      y2: null,
      yChannelSelector: null,
      z: null,
      zoomAndPan: null,
    },
    space: "svg",
    transform: sy,
  }),
  uy = yi({
    properties: {
      xLinkActuate: null,
      xLinkArcRole: null,
      xLinkHref: null,
      xLinkRole: null,
      xLinkShow: null,
      xLinkTitle: null,
      xLinkType: null,
    },
    space: "xlink",
    transform(e, r) {
      return "xlink:" + r.slice(5).toLowerCase();
    },
  }),
  cy = yi({
    attributes: { xmlnsxlink: "xmlns:xlink" },
    properties: { xmlnsXLink: null, xmlns: null },
    space: "xmlns",
    transform: ay,
  }),
  fy = yi({
    properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
    space: "xml",
    transform(e, r) {
      return "xml:" + r.slice(3).toLowerCase();
    },
  }),
  fC = {
    classId: "classID",
    dataType: "datatype",
    itemId: "itemID",
    strokeDashArray: "strokeDasharray",
    strokeDashOffset: "strokeDashoffset",
    strokeLineCap: "strokeLinecap",
    strokeLineJoin: "strokeLinejoin",
    strokeMiterLimit: "strokeMiterlimit",
    typeOf: "typeof",
    xLinkActuate: "xlinkActuate",
    xLinkArcRole: "xlinkArcrole",
    xLinkHref: "xlinkHref",
    xLinkRole: "xlinkRole",
    xLinkShow: "xlinkShow",
    xLinkTitle: "xlinkTitle",
    xLinkType: "xlinkType",
    xmlnsXLink: "xmlnsXlink",
  },
  dC = /[A-Z]/g,
  wh = /-[a-z]/g,
  pC = /^data[-\w.:]+$/i;
function hC(e, r) {
  const i = Hu(r);
  let l = r,
    s = _t;
  if (i in e.normal) return e.property[e.normal[i]];
  if (i.length > 4 && i.slice(0, 4) === "data" && pC.test(r)) {
    if (r.charAt(4) === "-") {
      const u = r.slice(5).replace(wh, gC);
      l = "data" + u.charAt(0).toUpperCase() + u.slice(1);
    } else {
      const u = r.slice(4);
      if (!wh.test(u)) {
        let c = u.replace(dC, mC);
        (c.charAt(0) !== "-" && (c = "-" + c), (r = "data" + c));
      }
    }
    s = wc;
  }
  return new s(l, r);
}
function mC(e) {
  return "-" + e.toLowerCase();
}
function gC(e) {
  return e.charAt(1).toUpperCase();
}
const yC = oy([ly, uC, uy, cy, fy], "html"),
  Sc = oy([ly, cC, uy, cy, fy], "svg");
function vC(e) {
  return e.join(" ").trim();
}
var oi = {},
  mu,
  Sh;
function xC() {
  if (Sh) return mu;
  Sh = 1;
  var e = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
    r = /\n/g,
    i = /^\s*/,
    l = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
    s = /^:\s*/,
    u = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
    c = /^[;\s]*/,
    f = /^\s+|\s+$/g,
    m = `
`,
    h = "/",
    g = "*",
    y = "",
    x = "comment",
    v = "declaration";
  function R(b, N) {
    if (typeof b != "string") throw new TypeError("First argument must be a string");
    if (!b) return [];
    N = N || {};
    var j = 1,
      M = 1;
    function F(H) {
      var Q = H.match(r);
      Q && (j += Q.length);
      var ne = H.lastIndexOf(m);
      M = ~ne ? H.length - ne : M + H.length;
    }
    function q() {
      var H = { line: j, column: M };
      return function (Q) {
        return ((Q.position = new I(H)), ae(), Q);
      };
    }
    function I(H) {
      ((this.start = H), (this.end = { line: j, column: M }), (this.source = N.source));
    }
    I.prototype.content = b;
    function K(H) {
      var Q = new Error(N.source + ":" + j + ":" + M + ": " + H);
      if (
        ((Q.reason = H),
        (Q.filename = N.source),
        (Q.line = j),
        (Q.column = M),
        (Q.source = b),
        !N.silent)
      )
        throw Q;
    }
    function le(H) {
      var Q = H.exec(b);
      if (Q) {
        var ne = Q[0];
        return (F(ne), (b = b.slice(ne.length)), Q);
      }
    }
    function ae() {
      le(i);
    }
    function ie(H) {
      var Q;
      for (H = H || []; (Q = Y()); ) Q !== !1 && H.push(Q);
      return H;
    }
    function Y() {
      var H = q();
      if (!(h != b.charAt(0) || g != b.charAt(1))) {
        for (var Q = 2; y != b.charAt(Q) && (g != b.charAt(Q) || h != b.charAt(Q + 1)); ) ++Q;
        if (((Q += 2), y === b.charAt(Q - 1))) return K("End of comment missing");
        var ne = b.slice(2, Q - 2);
        return ((M += 2), F(ne), (b = b.slice(Q)), (M += 2), H({ type: x, comment: ne }));
      }
    }
    function W() {
      var H = q(),
        Q = le(l);
      if (Q) {
        if ((Y(), !le(s))) return K("property missing ':'");
        var ne = le(u),
          oe = H({
            type: v,
            property: C(Q[0].replace(e, y)),
            value: ne ? C(ne[0].replace(e, y)) : y,
          });
        return (le(c), oe);
      }
    }
    function se() {
      var H = [];
      ie(H);
      for (var Q; (Q = W()); ) Q !== !1 && (H.push(Q), ie(H));
      return H;
    }
    return (ae(), se());
  }
  function C(b) {
    return b ? b.replace(f, y) : y;
  }
  return ((mu = R), mu);
}
var kh;
function wC() {
  if (kh) return oi;
  kh = 1;
  var e =
    (oi && oi.__importDefault) ||
    function (l) {
      return l && l.__esModule ? l : { default: l };
    };
  (Object.defineProperty(oi, "__esModule", { value: !0 }), (oi.default = i));
  const r = e(xC());
  function i(l, s) {
    let u = null;
    if (!l || typeof l != "string") return u;
    const c = (0, r.default)(l),
      f = typeof s == "function";
    return (
      c.forEach((m) => {
        if (m.type !== "declaration") return;
        const { property: h, value: g } = m;
        f ? s(h, g, m) : g && ((u = u || {}), (u[h] = g));
      }),
      u
    );
  }
  return oi;
}
var io = {},
  Ch;
function SC() {
  if (Ch) return io;
  ((Ch = 1), Object.defineProperty(io, "__esModule", { value: !0 }), (io.camelCase = void 0));
  var e = /^--[a-zA-Z0-9_-]+$/,
    r = /-([a-z])/g,
    i = /^[^-]+$/,
    l = /^-(webkit|moz|ms|o|khtml)-/,
    s = /^-(ms)-/,
    u = function (h) {
      return !h || i.test(h) || e.test(h);
    },
    c = function (h, g) {
      return g.toUpperCase();
    },
    f = function (h, g) {
      return "".concat(g, "-");
    },
    m = function (h, g) {
      return (
        g === void 0 && (g = {}),
        u(h)
          ? h
          : ((h = h.toLowerCase()),
            g.reactCompat ? (h = h.replace(s, f)) : (h = h.replace(l, f)),
            h.replace(r, c))
      );
    };
  return ((io.camelCase = m), io);
}
var oo, Eh;
function kC() {
  if (Eh) return oo;
  Eh = 1;
  var e =
      (oo && oo.__importDefault) ||
      function (s) {
        return s && s.__esModule ? s : { default: s };
      },
    r = e(wC()),
    i = SC();
  function l(s, u) {
    var c = {};
    return (
      !s ||
        typeof s != "string" ||
        (0, r.default)(s, function (f, m) {
          f && m && (c[(0, i.camelCase)(f, u)] = m);
        }),
      c
    );
  }
  return ((l.default = l), (oo = l), oo);
}
var CC = kC();
const EC = Jl(CC),
  dy = py("end"),
  kc = py("start");
function py(e) {
  return r;
  function r(i) {
    const l = (i && i.position && i.position[e]) || {};
    if (typeof l.line == "number" && l.line > 0 && typeof l.column == "number" && l.column > 0)
      return {
        line: l.line,
        column: l.column,
        offset: typeof l.offset == "number" && l.offset > -1 ? l.offset : void 0,
      };
  }
}
function bC(e) {
  const r = kc(e),
    i = dy(e);
  if (r && i) return { start: r, end: i };
}
function co(e) {
  return !e || typeof e != "object"
    ? ""
    : "position" in e || "type" in e
      ? bh(e.position)
      : "start" in e || "end" in e
        ? bh(e)
        : "line" in e || "column" in e
          ? Qu(e)
          : "";
}
function Qu(e) {
  return Ph(e && e.line) + ":" + Ph(e && e.column);
}
function bh(e) {
  return Qu(e && e.start) + "-" + Qu(e && e.end);
}
function Ph(e) {
  return e && typeof e == "number" ? e : 1;
}
class gt extends Error {
  constructor(r, i, l) {
    (super(), typeof i == "string" && ((l = i), (i = void 0)));
    let s = "",
      u = {},
      c = !1;
    if (
      (i &&
        ("line" in i && "column" in i
          ? (u = { place: i })
          : "start" in i && "end" in i
            ? (u = { place: i })
            : "type" in i
              ? (u = { ancestors: [i], place: i.position })
              : (u = { ...i })),
      typeof r == "string" ? (s = r) : !u.cause && r && ((c = !0), (s = r.message), (u.cause = r)),
      !u.ruleId && !u.source && typeof l == "string")
    ) {
      const m = l.indexOf(":");
      m === -1 ? (u.ruleId = l) : ((u.source = l.slice(0, m)), (u.ruleId = l.slice(m + 1)));
    }
    if (!u.place && u.ancestors && u.ancestors) {
      const m = u.ancestors[u.ancestors.length - 1];
      m && (u.place = m.position);
    }
    const f = u.place && "start" in u.place ? u.place.start : u.place;
    ((this.ancestors = u.ancestors || void 0),
      (this.cause = u.cause || void 0),
      (this.column = f ? f.column : void 0),
      (this.fatal = void 0),
      (this.file = ""),
      (this.message = s),
      (this.line = f ? f.line : void 0),
      (this.name = co(u.place) || "1:1"),
      (this.place = u.place || void 0),
      (this.reason = this.message),
      (this.ruleId = u.ruleId || void 0),
      (this.source = u.source || void 0),
      (this.stack = c && u.cause && typeof u.cause.stack == "string" ? u.cause.stack : ""),
      (this.actual = void 0),
      (this.expected = void 0),
      (this.note = void 0),
      (this.url = void 0));
  }
}
gt.prototype.file = "";
gt.prototype.name = "";
gt.prototype.reason = "";
gt.prototype.message = "";
gt.prototype.stack = "";
gt.prototype.column = void 0;
gt.prototype.line = void 0;
gt.prototype.ancestors = void 0;
gt.prototype.cause = void 0;
gt.prototype.fatal = void 0;
gt.prototype.place = void 0;
gt.prototype.ruleId = void 0;
gt.prototype.source = void 0;
const Cc = {}.hasOwnProperty,
  PC = new Map(),
  TC = /[A-Z]/g,
  RC = new Set(["table", "tbody", "thead", "tfoot", "tr"]),
  NC = new Set(["td", "th"]),
  hy = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
function _C(e, r) {
  if (!r || r.Fragment === void 0) throw new TypeError("Expected `Fragment` in options");
  const i = r.filePath || void 0;
  let l;
  if (r.development) {
    if (typeof r.jsxDEV != "function")
      throw new TypeError("Expected `jsxDEV` in options when `development: true`");
    l = zC(i, r.jsxDEV);
  } else {
    if (typeof r.jsx != "function") throw new TypeError("Expected `jsx` in production options");
    if (typeof r.jsxs != "function") throw new TypeError("Expected `jsxs` in production options");
    l = jC(i, r.jsx, r.jsxs);
  }
  const s = {
      Fragment: r.Fragment,
      ancestors: [],
      components: r.components || {},
      create: l,
      elementAttributeNameCase: r.elementAttributeNameCase || "react",
      evaluater: r.createEvaluater ? r.createEvaluater() : void 0,
      filePath: i,
      ignoreInvalidStyle: r.ignoreInvalidStyle || !1,
      passKeys: r.passKeys !== !1,
      passNode: r.passNode || !1,
      schema: r.space === "svg" ? Sc : yC,
      stylePropertyNameCase: r.stylePropertyNameCase || "dom",
      tableCellAlignToStyle: r.tableCellAlignToStyle !== !1,
    },
    u = my(s, e, void 0);
  return u && typeof u != "string" ? u : s.create(e, s.Fragment, { children: u || void 0 }, void 0);
}
function my(e, r, i) {
  if (r.type === "element") return LC(e, r, i);
  if (r.type === "mdxFlowExpression" || r.type === "mdxTextExpression") return AC(e, r);
  if (r.type === "mdxJsxFlowElement" || r.type === "mdxJsxTextElement") return IC(e, r, i);
  if (r.type === "mdxjsEsm") return OC(e, r);
  if (r.type === "root") return MC(e, r, i);
  if (r.type === "text") return DC(e, r);
}
function LC(e, r, i) {
  const l = e.schema;
  let s = l;
  (r.tagName.toLowerCase() === "svg" && l.space === "html" && ((s = Sc), (e.schema = s)),
    e.ancestors.push(r));
  const u = yy(e, r.tagName, !1),
    c = FC(e, r);
  let f = bc(e, r);
  return (
    RC.has(r.tagName) &&
      (f = f.filter(function (m) {
        return typeof m == "string" ? !sC(m) : !0;
      })),
    gy(e, c, u, r),
    Ec(c, f),
    e.ancestors.pop(),
    (e.schema = l),
    e.create(r, u, c, i)
  );
}
function AC(e, r) {
  if (r.data && r.data.estree && e.evaluater) {
    const l = r.data.estree.body[0];
    return (l.type, e.evaluater.evaluateExpression(l.expression));
  }
  yo(e, r.position);
}
function OC(e, r) {
  if (r.data && r.data.estree && e.evaluater) return e.evaluater.evaluateProgram(r.data.estree);
  yo(e, r.position);
}
function IC(e, r, i) {
  const l = e.schema;
  let s = l;
  (r.name === "svg" && l.space === "html" && ((s = Sc), (e.schema = s)), e.ancestors.push(r));
  const u = r.name === null ? e.Fragment : yy(e, r.name, !0),
    c = BC(e, r),
    f = bc(e, r);
  return (gy(e, c, u, r), Ec(c, f), e.ancestors.pop(), (e.schema = l), e.create(r, u, c, i));
}
function MC(e, r, i) {
  const l = {};
  return (Ec(l, bc(e, r)), e.create(r, e.Fragment, l, i));
}
function DC(e, r) {
  return r.value;
}
function gy(e, r, i, l) {
  typeof i != "string" && i !== e.Fragment && e.passNode && (r.node = l);
}
function Ec(e, r) {
  if (r.length > 0) {
    const i = r.length > 1 ? r : r[0];
    i && (e.children = i);
  }
}
function jC(e, r, i) {
  return l;
  function l(s, u, c, f) {
    const h = Array.isArray(c.children) ? i : r;
    return f ? h(u, c, f) : h(u, c);
  }
}
function zC(e, r) {
  return i;
  function i(l, s, u, c) {
    const f = Array.isArray(u.children),
      m = kc(l);
    return r(
      s,
      u,
      c,
      f,
      { columnNumber: m ? m.column - 1 : void 0, fileName: e, lineNumber: m ? m.line : void 0 },
      void 0,
    );
  }
}
function FC(e, r) {
  const i = {};
  let l, s;
  for (s in r.properties)
    if (s !== "children" && Cc.call(r.properties, s)) {
      const u = UC(e, s, r.properties[s]);
      if (u) {
        const [c, f] = u;
        e.tableCellAlignToStyle && c === "align" && typeof f == "string" && NC.has(r.tagName)
          ? (l = f)
          : (i[c] = f);
      }
    }
  if (l) {
    const u = i.style || (i.style = {});
    u[e.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = l;
  }
  return i;
}
function BC(e, r) {
  const i = {};
  for (const l of r.attributes)
    if (l.type === "mdxJsxExpressionAttribute")
      if (l.data && l.data.estree && e.evaluater) {
        const u = l.data.estree.body[0];
        u.type;
        const c = u.expression;
        c.type;
        const f = c.properties[0];
        (f.type, Object.assign(i, e.evaluater.evaluateExpression(f.argument)));
      } else yo(e, r.position);
    else {
      const s = l.name;
      let u;
      if (l.value && typeof l.value == "object")
        if (l.value.data && l.value.data.estree && e.evaluater) {
          const f = l.value.data.estree.body[0];
          (f.type, (u = e.evaluater.evaluateExpression(f.expression)));
        } else yo(e, r.position);
      else u = l.value === null ? !0 : l.value;
      i[s] = u;
    }
  return i;
}
function bc(e, r) {
  const i = [];
  let l = -1;
  const s = e.passKeys ? new Map() : PC;
  for (; ++l < r.children.length; ) {
    const u = r.children[l];
    let c;
    if (e.passKeys) {
      const m =
        u.type === "element"
          ? u.tagName
          : u.type === "mdxJsxFlowElement" || u.type === "mdxJsxTextElement"
            ? u.name
            : void 0;
      if (m) {
        const h = s.get(m) || 0;
        ((c = m + "-" + h), s.set(m, h + 1));
      }
    }
    const f = my(e, u, c);
    f !== void 0 && i.push(f);
  }
  return i;
}
function UC(e, r, i) {
  const l = hC(e.schema, r);
  if (!(i == null || (typeof i == "number" && Number.isNaN(i)))) {
    if ((Array.isArray(i) && (i = l.commaSeparated ? nC(i) : vC(i)), l.property === "style")) {
      let s = typeof i == "object" ? i : VC(e, String(i));
      return (e.stylePropertyNameCase === "css" && (s = HC(s)), ["style", s]);
    }
    return [
      e.elementAttributeNameCase === "react" && l.space
        ? fC[l.property] || l.property
        : l.attribute,
      i,
    ];
  }
}
function VC(e, r) {
  try {
    return EC(r, { reactCompat: !0 });
  } catch (i) {
    if (e.ignoreInvalidStyle) return {};
    const l = i,
      s = new gt("Cannot parse `style` attribute", {
        ancestors: e.ancestors,
        cause: l,
        ruleId: "style",
        source: "hast-util-to-jsx-runtime",
      });
    throw ((s.file = e.filePath || void 0), (s.url = hy + "#cannot-parse-style-attribute"), s);
  }
}
function yy(e, r, i) {
  let l;
  if (!i) l = { type: "Literal", value: r };
  else if (r.includes(".")) {
    const s = r.split(".");
    let u = -1,
      c;
    for (; ++u < s.length; ) {
      const f = yh(s[u]) ? { type: "Identifier", name: s[u] } : { type: "Literal", value: s[u] };
      c = c
        ? {
            type: "MemberExpression",
            object: c,
            property: f,
            computed: !!(u && f.type === "Literal"),
            optional: !1,
          }
        : f;
    }
    l = c;
  } else
    l =
      yh(r) && !/^[a-z]/.test(r) ? { type: "Identifier", name: r } : { type: "Literal", value: r };
  if (l.type === "Literal") {
    const s = l.value;
    return Cc.call(e.components, s) ? e.components[s] : s;
  }
  if (e.evaluater) return e.evaluater.evaluateExpression(l);
  yo(e);
}
function yo(e, r) {
  const i = new gt("Cannot handle MDX estrees without `createEvaluater`", {
    ancestors: e.ancestors,
    place: r,
    ruleId: "mdx-estree",
    source: "hast-util-to-jsx-runtime",
  });
  throw (
    (i.file = e.filePath || void 0),
    (i.url = hy + "#cannot-handle-mdx-estrees-without-createevaluater"),
    i
  );
}
function HC(e) {
  const r = {};
  let i;
  for (i in e) Cc.call(e, i) && (r[$C(i)] = e[i]);
  return r;
}
function $C(e) {
  let r = e.replace(TC, WC);
  return (r.slice(0, 3) === "ms-" && (r = "-" + r), r);
}
function WC(e) {
  return "-" + e.toLowerCase();
}
const gu = {
    action: ["form"],
    cite: ["blockquote", "del", "ins", "q"],
    data: ["object"],
    formAction: ["button", "input"],
    href: ["a", "area", "base", "link"],
    icon: ["menuitem"],
    itemId: null,
    manifest: ["html"],
    ping: ["a", "area"],
    poster: ["video"],
    src: ["audio", "embed", "iframe", "img", "input", "script", "source", "track", "video"],
  },
  QC = {};
function qC(e, r) {
  const i = QC,
    l = typeof i.includeImageAlt == "boolean" ? i.includeImageAlt : !0,
    s = typeof i.includeHtml == "boolean" ? i.includeHtml : !0;
  return vy(e, l, s);
}
function vy(e, r, i) {
  if (KC(e)) {
    if ("value" in e) return e.type === "html" && !i ? "" : e.value;
    if (r && "alt" in e && e.alt) return e.alt;
    if ("children" in e) return Th(e.children, r, i);
  }
  return Array.isArray(e) ? Th(e, r, i) : "";
}
function Th(e, r, i) {
  const l = [];
  let s = -1;
  for (; ++s < e.length; ) l[s] = vy(e[s], r, i);
  return l.join("");
}
function KC(e) {
  return !!(e && typeof e == "object");
}
const Rh = document.createElement("i");
function Pc(e) {
  const r = "&" + e + ";";
  Rh.innerHTML = r;
  const i = Rh.textContent;
  return (i.charCodeAt(i.length - 1) === 59 && e !== "semi") || i === r ? !1 : i;
}
function vn(e, r, i, l) {
  const s = e.length;
  let u = 0,
    c;
  if ((r < 0 ? (r = -r > s ? 0 : s + r) : (r = r > s ? s : r), (i = i > 0 ? i : 0), l.length < 1e4))
    ((c = Array.from(l)), c.unshift(r, i), e.splice(...c));
  else
    for (i && e.splice(r, i); u < l.length; )
      ((c = l.slice(u, u + 1e4)), c.unshift(r, 0), e.splice(...c), (u += 1e4), (r += 1e4));
}
function Yt(e, r) {
  return e.length > 0 ? (vn(e, e.length, 0, r), e) : r;
}
const Nh = {}.hasOwnProperty;
function YC(e) {
  const r = {};
  let i = -1;
  for (; ++i < e.length; ) GC(r, e[i]);
  return r;
}
function GC(e, r) {
  let i;
  for (i in r) {
    const s = (Nh.call(e, i) ? e[i] : void 0) || (e[i] = {}),
      u = r[i];
    let c;
    if (u)
      for (c in u) {
        Nh.call(s, c) || (s[c] = []);
        const f = u[c];
        XC(s[c], Array.isArray(f) ? f : f ? [f] : []);
      }
  }
}
function XC(e, r) {
  let i = -1;
  const l = [];
  for (; ++i < r.length; ) (r[i].add === "after" ? e : l).push(r[i]);
  vn(e, 0, 0, l);
}
function xy(e, r) {
  const i = Number.parseInt(e, r);
  return i < 9 ||
    i === 11 ||
    (i > 13 && i < 32) ||
    (i > 126 && i < 160) ||
    (i > 55295 && i < 57344) ||
    (i > 64975 && i < 65008) ||
    (i & 65535) === 65535 ||
    (i & 65535) === 65534 ||
    i > 1114111
    ? "�"
    : String.fromCodePoint(i);
}
function ci(e) {
  return e
    .replace(/[\t\n\r ]+/g, " ")
    .replace(/^ | $/g, "")
    .toLowerCase()
    .toUpperCase();
}
const mn = ar(/[A-Za-z]/),
  Bt = ar(/[\dA-Za-z]/),
  ZC = ar(/[#-'*+\--9=?A-Z^-~]/);
function qu(e) {
  return e !== null && (e < 32 || e === 127);
}
const Ku = ar(/\d/),
  JC = ar(/[\dA-Fa-f]/),
  eE = ar(/[!-/:-@[-`{-~]/);
function Se(e) {
  return e !== null && e < -2;
}
function Nt(e) {
  return e !== null && (e < 0 || e === 32);
}
function Oe(e) {
  return e === -2 || e === -1 || e === 32;
}
const tE = ar(new RegExp("\\p{P}|\\p{S}", "u")),
  nE = ar(/\s/);
function ar(e) {
  return r;
  function r(i) {
    return i !== null && i > -1 && e.test(String.fromCharCode(i));
  }
}
function vi(e) {
  const r = [];
  let i = -1,
    l = 0,
    s = 0;
  for (; ++i < e.length; ) {
    const u = e.charCodeAt(i);
    let c = "";
    if (u === 37 && Bt(e.charCodeAt(i + 1)) && Bt(e.charCodeAt(i + 2))) s = 2;
    else if (u < 128)
      /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(u)) || (c = String.fromCharCode(u));
    else if (u > 55295 && u < 57344) {
      const f = e.charCodeAt(i + 1);
      u < 56320 && f > 56319 && f < 57344 ? ((c = String.fromCharCode(u, f)), (s = 1)) : (c = "�");
    } else c = String.fromCharCode(u);
    (c && (r.push(e.slice(l, i), encodeURIComponent(c)), (l = i + s + 1), (c = "")),
      s && ((i += s), (s = 0)));
  }
  return r.join("") + e.slice(l);
}
function Fe(e, r, i, l) {
  const s = l ? l - 1 : Number.POSITIVE_INFINITY;
  let u = 0;
  return c;
  function c(m) {
    return Oe(m) ? (e.enter(i), f(m)) : r(m);
  }
  function f(m) {
    return Oe(m) && u++ < s ? (e.consume(m), f) : (e.exit(i), r(m));
  }
}
const rE = { tokenize: iE };
function iE(e) {
  const r = e.attempt(this.parser.constructs.contentInitial, l, s);
  let i;
  return r;
  function l(f) {
    if (f === null) {
      e.consume(f);
      return;
    }
    return (e.enter("lineEnding"), e.consume(f), e.exit("lineEnding"), Fe(e, r, "linePrefix"));
  }
  function s(f) {
    return (e.enter("paragraph"), u(f));
  }
  function u(f) {
    const m = e.enter("chunkText", { contentType: "text", previous: i });
    return (i && (i.next = m), (i = m), c(f));
  }
  function c(f) {
    if (f === null) {
      (e.exit("chunkText"), e.exit("paragraph"), e.consume(f));
      return;
    }
    return Se(f) ? (e.consume(f), e.exit("chunkText"), u) : (e.consume(f), c);
  }
}
const oE = { tokenize: lE },
  _h = { tokenize: sE };
function lE(e) {
  const r = this,
    i = [];
  let l = 0,
    s,
    u,
    c;
  return f;
  function f(M) {
    if (l < i.length) {
      const F = i[l];
      return ((r.containerState = F[1]), e.attempt(F[0].continuation, m, h)(M));
    }
    return h(M);
  }
  function m(M) {
    if ((l++, r.containerState._closeFlow)) {
      ((r.containerState._closeFlow = void 0), s && j());
      const F = r.events.length;
      let q = F,
        I;
      for (; q--; )
        if (r.events[q][0] === "exit" && r.events[q][1].type === "chunkFlow") {
          I = r.events[q][1].end;
          break;
        }
      N(l);
      let K = F;
      for (; K < r.events.length; ) ((r.events[K][1].end = { ...I }), K++);
      return (vn(r.events, q + 1, 0, r.events.slice(F)), (r.events.length = K), h(M));
    }
    return f(M);
  }
  function h(M) {
    if (l === i.length) {
      if (!s) return x(M);
      if (s.currentConstruct && s.currentConstruct.concrete) return R(M);
      r.interrupt = !!(s.currentConstruct && !s._gfmTableDynamicInterruptHack);
    }
    return ((r.containerState = {}), e.check(_h, g, y)(M));
  }
  function g(M) {
    return (s && j(), N(l), x(M));
  }
  function y(M) {
    return ((r.parser.lazy[r.now().line] = l !== i.length), (c = r.now().offset), R(M));
  }
  function x(M) {
    return ((r.containerState = {}), e.attempt(_h, v, R)(M));
  }
  function v(M) {
    return (l++, i.push([r.currentConstruct, r.containerState]), x(M));
  }
  function R(M) {
    if (M === null) {
      (s && j(), N(0), e.consume(M));
      return;
    }
    return (
      (s = s || r.parser.flow(r.now())),
      e.enter("chunkFlow", { _tokenizer: s, contentType: "flow", previous: u }),
      C(M)
    );
  }
  function C(M) {
    if (M === null) {
      (b(e.exit("chunkFlow"), !0), N(0), e.consume(M));
      return;
    }
    return Se(M)
      ? (e.consume(M), b(e.exit("chunkFlow")), (l = 0), (r.interrupt = void 0), f)
      : (e.consume(M), C);
  }
  function b(M, F) {
    const q = r.sliceStream(M);
    if (
      (F && q.push(null),
      (M.previous = u),
      u && (u.next = M),
      (u = M),
      s.defineSkip(M.start),
      s.write(q),
      r.parser.lazy[M.start.line])
    ) {
      let I = s.events.length;
      for (; I--; )
        if (
          s.events[I][1].start.offset < c &&
          (!s.events[I][1].end || s.events[I][1].end.offset > c)
        )
          return;
      const K = r.events.length;
      let le = K,
        ae,
        ie;
      for (; le--; )
        if (r.events[le][0] === "exit" && r.events[le][1].type === "chunkFlow") {
          if (ae) {
            ie = r.events[le][1].end;
            break;
          }
          ae = !0;
        }
      for (N(l), I = K; I < r.events.length; ) ((r.events[I][1].end = { ...ie }), I++);
      (vn(r.events, le + 1, 0, r.events.slice(K)), (r.events.length = I));
    }
  }
  function N(M) {
    let F = i.length;
    for (; F-- > M; ) {
      const q = i[F];
      ((r.containerState = q[1]), q[0].exit.call(r, e));
    }
    i.length = M;
  }
  function j() {
    (s.write([null]), (u = void 0), (s = void 0), (r.containerState._closeFlow = void 0));
  }
}
function sE(e, r, i) {
  return Fe(
    e,
    e.attempt(this.parser.constructs.document, r, i),
    "linePrefix",
    this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
  );
}
function Lh(e) {
  if (e === null || Nt(e) || nE(e)) return 1;
  if (tE(e)) return 2;
}
function Tc(e, r, i) {
  const l = [];
  let s = -1;
  for (; ++s < e.length; ) {
    const u = e[s].resolveAll;
    u && !l.includes(u) && ((r = u(r, i)), l.push(u));
  }
  return r;
}
const Yu = { name: "attention", resolveAll: aE, tokenize: uE };
function aE(e, r) {
  let i = -1,
    l,
    s,
    u,
    c,
    f,
    m,
    h,
    g;
  for (; ++i < e.length; )
    if (e[i][0] === "enter" && e[i][1].type === "attentionSequence" && e[i][1]._close) {
      for (l = i; l--; )
        if (
          e[l][0] === "exit" &&
          e[l][1].type === "attentionSequence" &&
          e[l][1]._open &&
          r.sliceSerialize(e[l][1]).charCodeAt(0) === r.sliceSerialize(e[i][1]).charCodeAt(0)
        ) {
          if (
            (e[l][1]._close || e[i][1]._open) &&
            (e[i][1].end.offset - e[i][1].start.offset) % 3 &&
            !(
              (e[l][1].end.offset -
                e[l][1].start.offset +
                e[i][1].end.offset -
                e[i][1].start.offset) %
              3
            )
          )
            continue;
          m =
            e[l][1].end.offset - e[l][1].start.offset > 1 &&
            e[i][1].end.offset - e[i][1].start.offset > 1
              ? 2
              : 1;
          const y = { ...e[l][1].end },
            x = { ...e[i][1].start };
          (Ah(y, -m),
            Ah(x, m),
            (c = {
              type: m > 1 ? "strongSequence" : "emphasisSequence",
              start: y,
              end: { ...e[l][1].end },
            }),
            (f = {
              type: m > 1 ? "strongSequence" : "emphasisSequence",
              start: { ...e[i][1].start },
              end: x,
            }),
            (u = {
              type: m > 1 ? "strongText" : "emphasisText",
              start: { ...e[l][1].end },
              end: { ...e[i][1].start },
            }),
            (s = { type: m > 1 ? "strong" : "emphasis", start: { ...c.start }, end: { ...f.end } }),
            (e[l][1].end = { ...c.start }),
            (e[i][1].start = { ...f.end }),
            (h = []),
            e[l][1].end.offset - e[l][1].start.offset &&
              (h = Yt(h, [
                ["enter", e[l][1], r],
                ["exit", e[l][1], r],
              ])),
            (h = Yt(h, [
              ["enter", s, r],
              ["enter", c, r],
              ["exit", c, r],
              ["enter", u, r],
            ])),
            (h = Yt(h, Tc(r.parser.constructs.insideSpan.null, e.slice(l + 1, i), r))),
            (h = Yt(h, [
              ["exit", u, r],
              ["enter", f, r],
              ["exit", f, r],
              ["exit", s, r],
            ])),
            e[i][1].end.offset - e[i][1].start.offset
              ? ((g = 2),
                (h = Yt(h, [
                  ["enter", e[i][1], r],
                  ["exit", e[i][1], r],
                ])))
              : (g = 0),
            vn(e, l - 1, i - l + 3, h),
            (i = l + h.length - g - 2));
          break;
        }
    }
  for (i = -1; ++i < e.length; ) e[i][1].type === "attentionSequence" && (e[i][1].type = "data");
  return e;
}
function uE(e, r) {
  const i = this.parser.constructs.attentionMarkers.null,
    l = this.previous,
    s = Lh(l);
  let u;
  return c;
  function c(m) {
    return ((u = m), e.enter("attentionSequence"), f(m));
  }
  function f(m) {
    if (m === u) return (e.consume(m), f);
    const h = e.exit("attentionSequence"),
      g = Lh(m),
      y = !g || (g === 2 && s) || i.includes(m),
      x = !s || (s === 2 && g) || i.includes(l);
    return (
      (h._open = !!(u === 42 ? y : y && (s || !x))),
      (h._close = !!(u === 42 ? x : x && (g || !y))),
      r(m)
    );
  }
}
function Ah(e, r) {
  ((e.column += r), (e.offset += r), (e._bufferIndex += r));
}
const cE = { name: "autolink", tokenize: fE };
function fE(e, r, i) {
  let l = 0;
  return s;
  function s(v) {
    return (
      e.enter("autolink"),
      e.enter("autolinkMarker"),
      e.consume(v),
      e.exit("autolinkMarker"),
      e.enter("autolinkProtocol"),
      u
    );
  }
  function u(v) {
    return mn(v) ? (e.consume(v), c) : v === 64 ? i(v) : h(v);
  }
  function c(v) {
    return v === 43 || v === 45 || v === 46 || Bt(v) ? ((l = 1), f(v)) : h(v);
  }
  function f(v) {
    return v === 58
      ? (e.consume(v), (l = 0), m)
      : (v === 43 || v === 45 || v === 46 || Bt(v)) && l++ < 32
        ? (e.consume(v), f)
        : ((l = 0), h(v));
  }
  function m(v) {
    return v === 62
      ? (e.exit("autolinkProtocol"),
        e.enter("autolinkMarker"),
        e.consume(v),
        e.exit("autolinkMarker"),
        e.exit("autolink"),
        r)
      : v === null || v === 32 || v === 60 || qu(v)
        ? i(v)
        : (e.consume(v), m);
  }
  function h(v) {
    return v === 64 ? (e.consume(v), g) : ZC(v) ? (e.consume(v), h) : i(v);
  }
  function g(v) {
    return Bt(v) ? y(v) : i(v);
  }
  function y(v) {
    return v === 46
      ? (e.consume(v), (l = 0), g)
      : v === 62
        ? ((e.exit("autolinkProtocol").type = "autolinkEmail"),
          e.enter("autolinkMarker"),
          e.consume(v),
          e.exit("autolinkMarker"),
          e.exit("autolink"),
          r)
        : x(v);
  }
  function x(v) {
    if ((v === 45 || Bt(v)) && l++ < 63) {
      const R = v === 45 ? x : y;
      return (e.consume(v), R);
    }
    return i(v);
  }
}
const hs = { partial: !0, tokenize: dE };
function dE(e, r, i) {
  return l;
  function l(u) {
    return Oe(u) ? Fe(e, s, "linePrefix")(u) : s(u);
  }
  function s(u) {
    return u === null || Se(u) ? r(u) : i(u);
  }
}
const wy = { continuation: { tokenize: hE }, exit: mE, name: "blockQuote", tokenize: pE };
function pE(e, r, i) {
  const l = this;
  return s;
  function s(c) {
    if (c === 62) {
      const f = l.containerState;
      return (
        f.open || (e.enter("blockQuote", { _container: !0 }), (f.open = !0)),
        e.enter("blockQuotePrefix"),
        e.enter("blockQuoteMarker"),
        e.consume(c),
        e.exit("blockQuoteMarker"),
        u
      );
    }
    return i(c);
  }
  function u(c) {
    return Oe(c)
      ? (e.enter("blockQuotePrefixWhitespace"),
        e.consume(c),
        e.exit("blockQuotePrefixWhitespace"),
        e.exit("blockQuotePrefix"),
        r)
      : (e.exit("blockQuotePrefix"), r(c));
  }
}
function hE(e, r, i) {
  const l = this;
  return s;
  function s(c) {
    return Oe(c)
      ? Fe(
          e,
          u,
          "linePrefix",
          l.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
        )(c)
      : u(c);
  }
  function u(c) {
    return e.attempt(wy, r, i)(c);
  }
}
function mE(e) {
  e.exit("blockQuote");
}
const Sy = { name: "characterEscape", tokenize: gE };
function gE(e, r, i) {
  return l;
  function l(u) {
    return (
      e.enter("characterEscape"),
      e.enter("escapeMarker"),
      e.consume(u),
      e.exit("escapeMarker"),
      s
    );
  }
  function s(u) {
    return eE(u)
      ? (e.enter("characterEscapeValue"),
        e.consume(u),
        e.exit("characterEscapeValue"),
        e.exit("characterEscape"),
        r)
      : i(u);
  }
}
const ky = { name: "characterReference", tokenize: yE };
function yE(e, r, i) {
  const l = this;
  let s = 0,
    u,
    c;
  return f;
  function f(y) {
    return (
      e.enter("characterReference"),
      e.enter("characterReferenceMarker"),
      e.consume(y),
      e.exit("characterReferenceMarker"),
      m
    );
  }
  function m(y) {
    return y === 35
      ? (e.enter("characterReferenceMarkerNumeric"),
        e.consume(y),
        e.exit("characterReferenceMarkerNumeric"),
        h)
      : (e.enter("characterReferenceValue"), (u = 31), (c = Bt), g(y));
  }
  function h(y) {
    return y === 88 || y === 120
      ? (e.enter("characterReferenceMarkerHexadecimal"),
        e.consume(y),
        e.exit("characterReferenceMarkerHexadecimal"),
        e.enter("characterReferenceValue"),
        (u = 6),
        (c = JC),
        g)
      : (e.enter("characterReferenceValue"), (u = 7), (c = Ku), g(y));
  }
  function g(y) {
    if (y === 59 && s) {
      const x = e.exit("characterReferenceValue");
      return c === Bt && !Pc(l.sliceSerialize(x))
        ? i(y)
        : (e.enter("characterReferenceMarker"),
          e.consume(y),
          e.exit("characterReferenceMarker"),
          e.exit("characterReference"),
          r);
    }
    return c(y) && s++ < u ? (e.consume(y), g) : i(y);
  }
}
const Oh = { partial: !0, tokenize: xE },
  Ih = { concrete: !0, name: "codeFenced", tokenize: vE };
function vE(e, r, i) {
  const l = this,
    s = { partial: !0, tokenize: q };
  let u = 0,
    c = 0,
    f;
  return m;
  function m(I) {
    return h(I);
  }
  function h(I) {
    const K = l.events[l.events.length - 1];
    return (
      (u = K && K[1].type === "linePrefix" ? K[2].sliceSerialize(K[1], !0).length : 0),
      (f = I),
      e.enter("codeFenced"),
      e.enter("codeFencedFence"),
      e.enter("codeFencedFenceSequence"),
      g(I)
    );
  }
  function g(I) {
    return I === f
      ? (c++, e.consume(I), g)
      : c < 3
        ? i(I)
        : (e.exit("codeFencedFenceSequence"), Oe(I) ? Fe(e, y, "whitespace")(I) : y(I));
  }
  function y(I) {
    return I === null || Se(I)
      ? (e.exit("codeFencedFence"), l.interrupt ? r(I) : e.check(Oh, C, F)(I))
      : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", { contentType: "string" }), x(I));
  }
  function x(I) {
    return I === null || Se(I)
      ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), y(I))
      : Oe(I)
        ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), Fe(e, v, "whitespace")(I))
        : I === 96 && I === f
          ? i(I)
          : (e.consume(I), x);
  }
  function v(I) {
    return I === null || Se(I)
      ? y(I)
      : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", { contentType: "string" }), R(I));
  }
  function R(I) {
    return I === null || Se(I)
      ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), y(I))
      : I === 96 && I === f
        ? i(I)
        : (e.consume(I), R);
  }
  function C(I) {
    return e.attempt(s, F, b)(I);
  }
  function b(I) {
    return (e.enter("lineEnding"), e.consume(I), e.exit("lineEnding"), N);
  }
  function N(I) {
    return u > 0 && Oe(I) ? Fe(e, j, "linePrefix", u + 1)(I) : j(I);
  }
  function j(I) {
    return I === null || Se(I) ? e.check(Oh, C, F)(I) : (e.enter("codeFlowValue"), M(I));
  }
  function M(I) {
    return I === null || Se(I) ? (e.exit("codeFlowValue"), j(I)) : (e.consume(I), M);
  }
  function F(I) {
    return (e.exit("codeFenced"), r(I));
  }
  function q(I, K, le) {
    let ae = 0;
    return ie;
    function ie(Q) {
      return (I.enter("lineEnding"), I.consume(Q), I.exit("lineEnding"), Y);
    }
    function Y(Q) {
      return (
        I.enter("codeFencedFence"),
        Oe(Q)
          ? Fe(
              I,
              W,
              "linePrefix",
              l.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
            )(Q)
          : W(Q)
      );
    }
    function W(Q) {
      return Q === f ? (I.enter("codeFencedFenceSequence"), se(Q)) : le(Q);
    }
    function se(Q) {
      return Q === f
        ? (ae++, I.consume(Q), se)
        : ae >= c
          ? (I.exit("codeFencedFenceSequence"), Oe(Q) ? Fe(I, H, "whitespace")(Q) : H(Q))
          : le(Q);
    }
    function H(Q) {
      return Q === null || Se(Q) ? (I.exit("codeFencedFence"), K(Q)) : le(Q);
    }
  }
}
function xE(e, r, i) {
  const l = this;
  return s;
  function s(c) {
    return c === null ? i(c) : (e.enter("lineEnding"), e.consume(c), e.exit("lineEnding"), u);
  }
  function u(c) {
    return l.parser.lazy[l.now().line] ? i(c) : r(c);
  }
}
const yu = { name: "codeIndented", tokenize: SE },
  wE = { partial: !0, tokenize: kE };
function SE(e, r, i) {
  const l = this;
  return s;
  function s(h) {
    return (e.enter("codeIndented"), Fe(e, u, "linePrefix", 5)(h));
  }
  function u(h) {
    const g = l.events[l.events.length - 1];
    return g && g[1].type === "linePrefix" && g[2].sliceSerialize(g[1], !0).length >= 4
      ? c(h)
      : i(h);
  }
  function c(h) {
    return h === null ? m(h) : Se(h) ? e.attempt(wE, c, m)(h) : (e.enter("codeFlowValue"), f(h));
  }
  function f(h) {
    return h === null || Se(h) ? (e.exit("codeFlowValue"), c(h)) : (e.consume(h), f);
  }
  function m(h) {
    return (e.exit("codeIndented"), r(h));
  }
}
function kE(e, r, i) {
  const l = this;
  return s;
  function s(c) {
    return l.parser.lazy[l.now().line]
      ? i(c)
      : Se(c)
        ? (e.enter("lineEnding"), e.consume(c), e.exit("lineEnding"), s)
        : Fe(e, u, "linePrefix", 5)(c);
  }
  function u(c) {
    const f = l.events[l.events.length - 1];
    return f && f[1].type === "linePrefix" && f[2].sliceSerialize(f[1], !0).length >= 4
      ? r(c)
      : Se(c)
        ? s(c)
        : i(c);
  }
}
const CE = { name: "codeText", previous: bE, resolve: EE, tokenize: PE };
function EE(e) {
  let r = e.length - 4,
    i = 3,
    l,
    s;
  if (
    (e[i][1].type === "lineEnding" || e[i][1].type === "space") &&
    (e[r][1].type === "lineEnding" || e[r][1].type === "space")
  ) {
    for (l = i; ++l < r; )
      if (e[l][1].type === "codeTextData") {
        ((e[i][1].type = "codeTextPadding"),
          (e[r][1].type = "codeTextPadding"),
          (i += 2),
          (r -= 2));
        break;
      }
  }
  for (l = i - 1, r++; ++l <= r; )
    s === void 0
      ? l !== r && e[l][1].type !== "lineEnding" && (s = l)
      : (l === r || e[l][1].type === "lineEnding") &&
        ((e[s][1].type = "codeTextData"),
        l !== s + 2 &&
          ((e[s][1].end = e[l - 1][1].end),
          e.splice(s + 2, l - s - 2),
          (r -= l - s - 2),
          (l = s + 2)),
        (s = void 0));
  return e;
}
function bE(e) {
  return e !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function PE(e, r, i) {
  let l = 0,
    s,
    u;
  return c;
  function c(y) {
    return (e.enter("codeText"), e.enter("codeTextSequence"), f(y));
  }
  function f(y) {
    return y === 96 ? (e.consume(y), l++, f) : (e.exit("codeTextSequence"), m(y));
  }
  function m(y) {
    return y === null
      ? i(y)
      : y === 32
        ? (e.enter("space"), e.consume(y), e.exit("space"), m)
        : y === 96
          ? ((u = e.enter("codeTextSequence")), (s = 0), g(y))
          : Se(y)
            ? (e.enter("lineEnding"), e.consume(y), e.exit("lineEnding"), m)
            : (e.enter("codeTextData"), h(y));
  }
  function h(y) {
    return y === null || y === 32 || y === 96 || Se(y)
      ? (e.exit("codeTextData"), m(y))
      : (e.consume(y), h);
  }
  function g(y) {
    return y === 96
      ? (e.consume(y), s++, g)
      : s === l
        ? (e.exit("codeTextSequence"), e.exit("codeText"), r(y))
        : ((u.type = "codeTextData"), h(y));
  }
}
class TE {
  constructor(r) {
    ((this.left = r ? [...r] : []), (this.right = []));
  }
  get(r) {
    if (r < 0 || r >= this.left.length + this.right.length)
      throw new RangeError(
        "Cannot access index `" +
          r +
          "` in a splice buffer of size `" +
          (this.left.length + this.right.length) +
          "`",
      );
    return r < this.left.length
      ? this.left[r]
      : this.right[this.right.length - r + this.left.length - 1];
  }
  get length() {
    return this.left.length + this.right.length;
  }
  shift() {
    return (this.setCursor(0), this.right.pop());
  }
  slice(r, i) {
    const l = i ?? Number.POSITIVE_INFINITY;
    return l < this.left.length
      ? this.left.slice(r, l)
      : r > this.left.length
        ? this.right
            .slice(
              this.right.length - l + this.left.length,
              this.right.length - r + this.left.length,
            )
            .reverse()
        : this.left
            .slice(r)
            .concat(this.right.slice(this.right.length - l + this.left.length).reverse());
  }
  splice(r, i, l) {
    const s = i || 0;
    this.setCursor(Math.trunc(r));
    const u = this.right.splice(this.right.length - s, Number.POSITIVE_INFINITY);
    return (l && lo(this.left, l), u.reverse());
  }
  pop() {
    return (this.setCursor(Number.POSITIVE_INFINITY), this.left.pop());
  }
  push(r) {
    (this.setCursor(Number.POSITIVE_INFINITY), this.left.push(r));
  }
  pushMany(r) {
    (this.setCursor(Number.POSITIVE_INFINITY), lo(this.left, r));
  }
  unshift(r) {
    (this.setCursor(0), this.right.push(r));
  }
  unshiftMany(r) {
    (this.setCursor(0), lo(this.right, r.reverse()));
  }
  setCursor(r) {
    if (
      !(
        r === this.left.length ||
        (r > this.left.length && this.right.length === 0) ||
        (r < 0 && this.left.length === 0)
      )
    )
      if (r < this.left.length) {
        const i = this.left.splice(r, Number.POSITIVE_INFINITY);
        lo(this.right, i.reverse());
      } else {
        const i = this.right.splice(
          this.left.length + this.right.length - r,
          Number.POSITIVE_INFINITY,
        );
        lo(this.left, i.reverse());
      }
  }
}
function lo(e, r) {
  let i = 0;
  if (r.length < 1e4) e.push(...r);
  else for (; i < r.length; ) (e.push(...r.slice(i, i + 1e4)), (i += 1e4));
}
function Cy(e) {
  const r = {};
  let i = -1,
    l,
    s,
    u,
    c,
    f,
    m,
    h;
  const g = new TE(e);
  for (; ++i < g.length; ) {
    for (; i in r; ) i = r[i];
    if (
      ((l = g.get(i)),
      i &&
        l[1].type === "chunkFlow" &&
        g.get(i - 1)[1].type === "listItemPrefix" &&
        ((m = l[1]._tokenizer.events),
        (u = 0),
        u < m.length && m[u][1].type === "lineEndingBlank" && (u += 2),
        u < m.length && m[u][1].type === "content"))
    )
      for (; ++u < m.length && m[u][1].type !== "content"; )
        m[u][1].type === "chunkText" && ((m[u][1]._isInFirstContentOfListItem = !0), u++);
    if (l[0] === "enter") l[1].contentType && (Object.assign(r, RE(g, i)), (i = r[i]), (h = !0));
    else if (l[1]._container) {
      for (u = i, s = void 0; u--; )
        if (((c = g.get(u)), c[1].type === "lineEnding" || c[1].type === "lineEndingBlank"))
          c[0] === "enter" &&
            (s && (g.get(s)[1].type = "lineEndingBlank"), (c[1].type = "lineEnding"), (s = u));
        else if (!(c[1].type === "linePrefix" || c[1].type === "listItemIndent")) break;
      s &&
        ((l[1].end = { ...g.get(s)[1].start }),
        (f = g.slice(s, i)),
        f.unshift(l),
        g.splice(s, i - s + 1, f));
    }
  }
  return (vn(e, 0, Number.POSITIVE_INFINITY, g.slice(0)), !h);
}
function RE(e, r) {
  const i = e.get(r)[1],
    l = e.get(r)[2];
  let s = r - 1;
  const u = [];
  let c = i._tokenizer;
  c ||
    ((c = l.parser[i.contentType](i.start)),
    i._contentTypeTextTrailing && (c._contentTypeTextTrailing = !0));
  const f = c.events,
    m = [],
    h = {};
  let g,
    y,
    x = -1,
    v = i,
    R = 0,
    C = 0;
  const b = [C];
  for (; v; ) {
    for (; e.get(++s)[1] !== v; );
    (u.push(s),
      v._tokenizer ||
        ((g = l.sliceStream(v)),
        v.next || g.push(null),
        y && c.defineSkip(v.start),
        v._isInFirstContentOfListItem && (c._gfmTasklistFirstContentOfListItem = !0),
        c.write(g),
        v._isInFirstContentOfListItem && (c._gfmTasklistFirstContentOfListItem = void 0)),
      (y = v),
      (v = v.next));
  }
  for (v = i; ++x < f.length; )
    f[x][0] === "exit" &&
      f[x - 1][0] === "enter" &&
      f[x][1].type === f[x - 1][1].type &&
      f[x][1].start.line !== f[x][1].end.line &&
      ((C = x + 1), b.push(C), (v._tokenizer = void 0), (v.previous = void 0), (v = v.next));
  for (
    c.events = [], v ? ((v._tokenizer = void 0), (v.previous = void 0)) : b.pop(), x = b.length;
    x--;
  ) {
    const N = f.slice(b[x], b[x + 1]),
      j = u.pop();
    (m.push([j, j + N.length - 1]), e.splice(j, 2, N));
  }
  for (m.reverse(), x = -1; ++x < m.length; )
    ((h[R + m[x][0]] = R + m[x][1]), (R += m[x][1] - m[x][0] - 1));
  return h;
}
const NE = { resolve: LE, tokenize: AE },
  _E = { partial: !0, tokenize: OE };
function LE(e) {
  return (Cy(e), e);
}
function AE(e, r) {
  let i;
  return l;
  function l(f) {
    return (e.enter("content"), (i = e.enter("chunkContent", { contentType: "content" })), s(f));
  }
  function s(f) {
    return f === null ? u(f) : Se(f) ? e.check(_E, c, u)(f) : (e.consume(f), s);
  }
  function u(f) {
    return (e.exit("chunkContent"), e.exit("content"), r(f));
  }
  function c(f) {
    return (
      e.consume(f),
      e.exit("chunkContent"),
      (i.next = e.enter("chunkContent", { contentType: "content", previous: i })),
      (i = i.next),
      s
    );
  }
}
function OE(e, r, i) {
  const l = this;
  return s;
  function s(c) {
    return (
      e.exit("chunkContent"),
      e.enter("lineEnding"),
      e.consume(c),
      e.exit("lineEnding"),
      Fe(e, u, "linePrefix")
    );
  }
  function u(c) {
    if (c === null || Se(c)) return i(c);
    const f = l.events[l.events.length - 1];
    return !l.parser.constructs.disable.null.includes("codeIndented") &&
      f &&
      f[1].type === "linePrefix" &&
      f[2].sliceSerialize(f[1], !0).length >= 4
      ? r(c)
      : e.interrupt(l.parser.constructs.flow, i, r)(c);
  }
}
function Ey(e, r, i, l, s, u, c, f, m) {
  const h = m || Number.POSITIVE_INFINITY;
  let g = 0;
  return y;
  function y(N) {
    return N === 60
      ? (e.enter(l), e.enter(s), e.enter(u), e.consume(N), e.exit(u), x)
      : N === null || N === 32 || N === 41 || qu(N)
        ? i(N)
        : (e.enter(l),
          e.enter(c),
          e.enter(f),
          e.enter("chunkString", { contentType: "string" }),
          C(N));
  }
  function x(N) {
    return N === 62
      ? (e.enter(u), e.consume(N), e.exit(u), e.exit(s), e.exit(l), r)
      : (e.enter(f), e.enter("chunkString", { contentType: "string" }), v(N));
  }
  function v(N) {
    return N === 62
      ? (e.exit("chunkString"), e.exit(f), x(N))
      : N === null || N === 60 || Se(N)
        ? i(N)
        : (e.consume(N), N === 92 ? R : v);
  }
  function R(N) {
    return N === 60 || N === 62 || N === 92 ? (e.consume(N), v) : v(N);
  }
  function C(N) {
    return !g && (N === null || N === 41 || Nt(N))
      ? (e.exit("chunkString"), e.exit(f), e.exit(c), e.exit(l), r(N))
      : g < h && N === 40
        ? (e.consume(N), g++, C)
        : N === 41
          ? (e.consume(N), g--, C)
          : N === null || N === 32 || N === 40 || qu(N)
            ? i(N)
            : (e.consume(N), N === 92 ? b : C);
  }
  function b(N) {
    return N === 40 || N === 41 || N === 92 ? (e.consume(N), C) : C(N);
  }
}
function by(e, r, i, l, s, u) {
  const c = this;
  let f = 0,
    m;
  return h;
  function h(v) {
    return (e.enter(l), e.enter(s), e.consume(v), e.exit(s), e.enter(u), g);
  }
  function g(v) {
    return f > 999 ||
      v === null ||
      v === 91 ||
      (v === 93 && !m) ||
      (v === 94 && !f && "_hiddenFootnoteSupport" in c.parser.constructs)
      ? i(v)
      : v === 93
        ? (e.exit(u), e.enter(s), e.consume(v), e.exit(s), e.exit(l), r)
        : Se(v)
          ? (e.enter("lineEnding"), e.consume(v), e.exit("lineEnding"), g)
          : (e.enter("chunkString", { contentType: "string" }), y(v));
  }
  function y(v) {
    return v === null || v === 91 || v === 93 || Se(v) || f++ > 999
      ? (e.exit("chunkString"), g(v))
      : (e.consume(v), m || (m = !Oe(v)), v === 92 ? x : y);
  }
  function x(v) {
    return v === 91 || v === 92 || v === 93 ? (e.consume(v), f++, y) : y(v);
  }
}
function Py(e, r, i, l, s, u) {
  let c;
  return f;
  function f(x) {
    return x === 34 || x === 39 || x === 40
      ? (e.enter(l), e.enter(s), e.consume(x), e.exit(s), (c = x === 40 ? 41 : x), m)
      : i(x);
  }
  function m(x) {
    return x === c ? (e.enter(s), e.consume(x), e.exit(s), e.exit(l), r) : (e.enter(u), h(x));
  }
  function h(x) {
    return x === c
      ? (e.exit(u), m(c))
      : x === null
        ? i(x)
        : Se(x)
          ? (e.enter("lineEnding"), e.consume(x), e.exit("lineEnding"), Fe(e, h, "linePrefix"))
          : (e.enter("chunkString", { contentType: "string" }), g(x));
  }
  function g(x) {
    return x === c || x === null || Se(x)
      ? (e.exit("chunkString"), h(x))
      : (e.consume(x), x === 92 ? y : g);
  }
  function y(x) {
    return x === c || x === 92 ? (e.consume(x), g) : g(x);
  }
}
function fo(e, r) {
  let i;
  return l;
  function l(s) {
    return Se(s)
      ? (e.enter("lineEnding"), e.consume(s), e.exit("lineEnding"), (i = !0), l)
      : Oe(s)
        ? Fe(e, l, i ? "linePrefix" : "lineSuffix")(s)
        : r(s);
  }
}
const IE = { name: "definition", tokenize: DE },
  ME = { partial: !0, tokenize: jE };
function DE(e, r, i) {
  const l = this;
  let s;
  return u;
  function u(v) {
    return (e.enter("definition"), c(v));
  }
  function c(v) {
    return by.call(
      l,
      e,
      f,
      i,
      "definitionLabel",
      "definitionLabelMarker",
      "definitionLabelString",
    )(v);
  }
  function f(v) {
    return (
      (s = ci(l.sliceSerialize(l.events[l.events.length - 1][1]).slice(1, -1))),
      v === 58 ? (e.enter("definitionMarker"), e.consume(v), e.exit("definitionMarker"), m) : i(v)
    );
  }
  function m(v) {
    return Nt(v) ? fo(e, h)(v) : h(v);
  }
  function h(v) {
    return Ey(
      e,
      g,
      i,
      "definitionDestination",
      "definitionDestinationLiteral",
      "definitionDestinationLiteralMarker",
      "definitionDestinationRaw",
      "definitionDestinationString",
    )(v);
  }
  function g(v) {
    return e.attempt(ME, y, y)(v);
  }
  function y(v) {
    return Oe(v) ? Fe(e, x, "whitespace")(v) : x(v);
  }
  function x(v) {
    return v === null || Se(v) ? (e.exit("definition"), l.parser.defined.push(s), r(v)) : i(v);
  }
}
function jE(e, r, i) {
  return l;
  function l(f) {
    return Nt(f) ? fo(e, s)(f) : i(f);
  }
  function s(f) {
    return Py(e, u, i, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(f);
  }
  function u(f) {
    return Oe(f) ? Fe(e, c, "whitespace")(f) : c(f);
  }
  function c(f) {
    return f === null || Se(f) ? r(f) : i(f);
  }
}
const zE = { name: "hardBreakEscape", tokenize: FE };
function FE(e, r, i) {
  return l;
  function l(u) {
    return (e.enter("hardBreakEscape"), e.consume(u), s);
  }
  function s(u) {
    return Se(u) ? (e.exit("hardBreakEscape"), r(u)) : i(u);
  }
}
const BE = { name: "headingAtx", resolve: UE, tokenize: VE };
function UE(e, r) {
  let i = e.length - 2,
    l = 3,
    s,
    u;
  return (
    e[l][1].type === "whitespace" && (l += 2),
    i - 2 > l && e[i][1].type === "whitespace" && (i -= 2),
    e[i][1].type === "atxHeadingSequence" &&
      (l === i - 1 || (i - 4 > l && e[i - 2][1].type === "whitespace")) &&
      (i -= l + 1 === i ? 2 : 4),
    i > l &&
      ((s = { type: "atxHeadingText", start: e[l][1].start, end: e[i][1].end }),
      (u = { type: "chunkText", start: e[l][1].start, end: e[i][1].end, contentType: "text" }),
      vn(e, l, i - l + 1, [
        ["enter", s, r],
        ["enter", u, r],
        ["exit", u, r],
        ["exit", s, r],
      ])),
    e
  );
}
function VE(e, r, i) {
  let l = 0;
  return s;
  function s(g) {
    return (e.enter("atxHeading"), u(g));
  }
  function u(g) {
    return (e.enter("atxHeadingSequence"), c(g));
  }
  function c(g) {
    return g === 35 && l++ < 6
      ? (e.consume(g), c)
      : g === null || Nt(g)
        ? (e.exit("atxHeadingSequence"), f(g))
        : i(g);
  }
  function f(g) {
    return g === 35
      ? (e.enter("atxHeadingSequence"), m(g))
      : g === null || Se(g)
        ? (e.exit("atxHeading"), r(g))
        : Oe(g)
          ? Fe(e, f, "whitespace")(g)
          : (e.enter("atxHeadingText"), h(g));
  }
  function m(g) {
    return g === 35 ? (e.consume(g), m) : (e.exit("atxHeadingSequence"), f(g));
  }
  function h(g) {
    return g === null || g === 35 || Nt(g) ? (e.exit("atxHeadingText"), f(g)) : (e.consume(g), h);
  }
}
const HE = [
    "address",
    "article",
    "aside",
    "base",
    "basefont",
    "blockquote",
    "body",
    "caption",
    "center",
    "col",
    "colgroup",
    "dd",
    "details",
    "dialog",
    "dir",
    "div",
    "dl",
    "dt",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "frame",
    "frameset",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hr",
    "html",
    "iframe",
    "legend",
    "li",
    "link",
    "main",
    "menu",
    "menuitem",
    "nav",
    "noframes",
    "ol",
    "optgroup",
    "option",
    "p",
    "param",
    "search",
    "section",
    "summary",
    "table",
    "tbody",
    "td",
    "tfoot",
    "th",
    "thead",
    "title",
    "tr",
    "track",
    "ul",
  ],
  Mh = ["pre", "script", "style", "textarea"],
  $E = { concrete: !0, name: "htmlFlow", resolveTo: qE, tokenize: KE },
  WE = { partial: !0, tokenize: GE },
  QE = { partial: !0, tokenize: YE };
function qE(e) {
  let r = e.length;
  for (; r-- && !(e[r][0] === "enter" && e[r][1].type === "htmlFlow"); );
  return (
    r > 1 &&
      e[r - 2][1].type === "linePrefix" &&
      ((e[r][1].start = e[r - 2][1].start),
      (e[r + 1][1].start = e[r - 2][1].start),
      e.splice(r - 2, 2)),
    e
  );
}
function KE(e, r, i) {
  const l = this;
  let s, u, c, f, m;
  return h;
  function h(P) {
    return g(P);
  }
  function g(P) {
    return (e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(P), y);
  }
  function y(P) {
    return P === 33
      ? (e.consume(P), x)
      : P === 47
        ? (e.consume(P), (u = !0), C)
        : P === 63
          ? (e.consume(P), (s = 3), l.interrupt ? r : k)
          : mn(P)
            ? (e.consume(P), (c = String.fromCharCode(P)), b)
            : i(P);
  }
  function x(P) {
    return P === 45
      ? (e.consume(P), (s = 2), v)
      : P === 91
        ? (e.consume(P), (s = 5), (f = 0), R)
        : mn(P)
          ? (e.consume(P), (s = 4), l.interrupt ? r : k)
          : i(P);
  }
  function v(P) {
    return P === 45 ? (e.consume(P), l.interrupt ? r : k) : i(P);
  }
  function R(P) {
    const he = "CDATA[";
    return P === he.charCodeAt(f++)
      ? (e.consume(P), f === he.length ? (l.interrupt ? r : W) : R)
      : i(P);
  }
  function C(P) {
    return mn(P) ? (e.consume(P), (c = String.fromCharCode(P)), b) : i(P);
  }
  function b(P) {
    if (P === null || P === 47 || P === 62 || Nt(P)) {
      const he = P === 47,
        ke = c.toLowerCase();
      return !he && !u && Mh.includes(ke)
        ? ((s = 1), l.interrupt ? r(P) : W(P))
        : HE.includes(c.toLowerCase())
          ? ((s = 6), he ? (e.consume(P), N) : l.interrupt ? r(P) : W(P))
          : ((s = 7), l.interrupt && !l.parser.lazy[l.now().line] ? i(P) : u ? j(P) : M(P));
    }
    return P === 45 || Bt(P) ? (e.consume(P), (c += String.fromCharCode(P)), b) : i(P);
  }
  function N(P) {
    return P === 62 ? (e.consume(P), l.interrupt ? r : W) : i(P);
  }
  function j(P) {
    return Oe(P) ? (e.consume(P), j) : ie(P);
  }
  function M(P) {
    return P === 47
      ? (e.consume(P), ie)
      : P === 58 || P === 95 || mn(P)
        ? (e.consume(P), F)
        : Oe(P)
          ? (e.consume(P), M)
          : ie(P);
  }
  function F(P) {
    return P === 45 || P === 46 || P === 58 || P === 95 || Bt(P) ? (e.consume(P), F) : q(P);
  }
  function q(P) {
    return P === 61 ? (e.consume(P), I) : Oe(P) ? (e.consume(P), q) : M(P);
  }
  function I(P) {
    return P === null || P === 60 || P === 61 || P === 62 || P === 96
      ? i(P)
      : P === 34 || P === 39
        ? (e.consume(P), (m = P), K)
        : Oe(P)
          ? (e.consume(P), I)
          : le(P);
  }
  function K(P) {
    return P === m
      ? (e.consume(P), (m = null), ae)
      : P === null || Se(P)
        ? i(P)
        : (e.consume(P), K);
  }
  function le(P) {
    return P === null ||
      P === 34 ||
      P === 39 ||
      P === 47 ||
      P === 60 ||
      P === 61 ||
      P === 62 ||
      P === 96 ||
      Nt(P)
      ? q(P)
      : (e.consume(P), le);
  }
  function ae(P) {
    return P === 47 || P === 62 || Oe(P) ? M(P) : i(P);
  }
  function ie(P) {
    return P === 62 ? (e.consume(P), Y) : i(P);
  }
  function Y(P) {
    return P === null || Se(P) ? W(P) : Oe(P) ? (e.consume(P), Y) : i(P);
  }
  function W(P) {
    return P === 45 && s === 2
      ? (e.consume(P), ne)
      : P === 60 && s === 1
        ? (e.consume(P), oe)
        : P === 62 && s === 4
          ? (e.consume(P), A)
          : P === 63 && s === 3
            ? (e.consume(P), k)
            : P === 93 && s === 5
              ? (e.consume(P), J)
              : Se(P) && (s === 6 || s === 7)
                ? (e.exit("htmlFlowData"), e.check(WE, $, se)(P))
                : P === null || Se(P)
                  ? (e.exit("htmlFlowData"), se(P))
                  : (e.consume(P), W);
  }
  function se(P) {
    return e.check(QE, H, $)(P);
  }
  function H(P) {
    return (e.enter("lineEnding"), e.consume(P), e.exit("lineEnding"), Q);
  }
  function Q(P) {
    return P === null || Se(P) ? se(P) : (e.enter("htmlFlowData"), W(P));
  }
  function ne(P) {
    return P === 45 ? (e.consume(P), k) : W(P);
  }
  function oe(P) {
    return P === 47 ? (e.consume(P), (c = ""), U) : W(P);
  }
  function U(P) {
    if (P === 62) {
      const he = c.toLowerCase();
      return Mh.includes(he) ? (e.consume(P), A) : W(P);
    }
    return mn(P) && c.length < 8 ? (e.consume(P), (c += String.fromCharCode(P)), U) : W(P);
  }
  function J(P) {
    return P === 93 ? (e.consume(P), k) : W(P);
  }
  function k(P) {
    return P === 62 ? (e.consume(P), A) : P === 45 && s === 2 ? (e.consume(P), k) : W(P);
  }
  function A(P) {
    return P === null || Se(P) ? (e.exit("htmlFlowData"), $(P)) : (e.consume(P), A);
  }
  function $(P) {
    return (e.exit("htmlFlow"), r(P));
  }
}
function YE(e, r, i) {
  const l = this;
  return s;
  function s(c) {
    return Se(c) ? (e.enter("lineEnding"), e.consume(c), e.exit("lineEnding"), u) : i(c);
  }
  function u(c) {
    return l.parser.lazy[l.now().line] ? i(c) : r(c);
  }
}
function GE(e, r, i) {
  return l;
  function l(s) {
    return (e.enter("lineEnding"), e.consume(s), e.exit("lineEnding"), e.attempt(hs, r, i));
  }
}
const XE = { name: "htmlText", tokenize: ZE };
function ZE(e, r, i) {
  const l = this;
  let s, u, c;
  return f;
  function f(k) {
    return (e.enter("htmlText"), e.enter("htmlTextData"), e.consume(k), m);
  }
  function m(k) {
    return k === 33
      ? (e.consume(k), h)
      : k === 47
        ? (e.consume(k), q)
        : k === 63
          ? (e.consume(k), M)
          : mn(k)
            ? (e.consume(k), le)
            : i(k);
  }
  function h(k) {
    return k === 45
      ? (e.consume(k), g)
      : k === 91
        ? (e.consume(k), (u = 0), R)
        : mn(k)
          ? (e.consume(k), j)
          : i(k);
  }
  function g(k) {
    return k === 45 ? (e.consume(k), v) : i(k);
  }
  function y(k) {
    return k === null
      ? i(k)
      : k === 45
        ? (e.consume(k), x)
        : Se(k)
          ? ((c = y), oe(k))
          : (e.consume(k), y);
  }
  function x(k) {
    return k === 45 ? (e.consume(k), v) : y(k);
  }
  function v(k) {
    return k === 62 ? ne(k) : k === 45 ? x(k) : y(k);
  }
  function R(k) {
    const A = "CDATA[";
    return k === A.charCodeAt(u++) ? (e.consume(k), u === A.length ? C : R) : i(k);
  }
  function C(k) {
    return k === null
      ? i(k)
      : k === 93
        ? (e.consume(k), b)
        : Se(k)
          ? ((c = C), oe(k))
          : (e.consume(k), C);
  }
  function b(k) {
    return k === 93 ? (e.consume(k), N) : C(k);
  }
  function N(k) {
    return k === 62 ? ne(k) : k === 93 ? (e.consume(k), N) : C(k);
  }
  function j(k) {
    return k === null || k === 62 ? ne(k) : Se(k) ? ((c = j), oe(k)) : (e.consume(k), j);
  }
  function M(k) {
    return k === null
      ? i(k)
      : k === 63
        ? (e.consume(k), F)
        : Se(k)
          ? ((c = M), oe(k))
          : (e.consume(k), M);
  }
  function F(k) {
    return k === 62 ? ne(k) : M(k);
  }
  function q(k) {
    return mn(k) ? (e.consume(k), I) : i(k);
  }
  function I(k) {
    return k === 45 || Bt(k) ? (e.consume(k), I) : K(k);
  }
  function K(k) {
    return Se(k) ? ((c = K), oe(k)) : Oe(k) ? (e.consume(k), K) : ne(k);
  }
  function le(k) {
    return k === 45 || Bt(k) ? (e.consume(k), le) : k === 47 || k === 62 || Nt(k) ? ae(k) : i(k);
  }
  function ae(k) {
    return k === 47
      ? (e.consume(k), ne)
      : k === 58 || k === 95 || mn(k)
        ? (e.consume(k), ie)
        : Se(k)
          ? ((c = ae), oe(k))
          : Oe(k)
            ? (e.consume(k), ae)
            : ne(k);
  }
  function ie(k) {
    return k === 45 || k === 46 || k === 58 || k === 95 || Bt(k) ? (e.consume(k), ie) : Y(k);
  }
  function Y(k) {
    return k === 61
      ? (e.consume(k), W)
      : Se(k)
        ? ((c = Y), oe(k))
        : Oe(k)
          ? (e.consume(k), Y)
          : ae(k);
  }
  function W(k) {
    return k === null || k === 60 || k === 61 || k === 62 || k === 96
      ? i(k)
      : k === 34 || k === 39
        ? (e.consume(k), (s = k), se)
        : Se(k)
          ? ((c = W), oe(k))
          : Oe(k)
            ? (e.consume(k), W)
            : (e.consume(k), H);
  }
  function se(k) {
    return k === s
      ? (e.consume(k), (s = void 0), Q)
      : k === null
        ? i(k)
        : Se(k)
          ? ((c = se), oe(k))
          : (e.consume(k), se);
  }
  function H(k) {
    return k === null || k === 34 || k === 39 || k === 60 || k === 61 || k === 96
      ? i(k)
      : k === 47 || k === 62 || Nt(k)
        ? ae(k)
        : (e.consume(k), H);
  }
  function Q(k) {
    return k === 47 || k === 62 || Nt(k) ? ae(k) : i(k);
  }
  function ne(k) {
    return k === 62 ? (e.consume(k), e.exit("htmlTextData"), e.exit("htmlText"), r) : i(k);
  }
  function oe(k) {
    return (e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(k), e.exit("lineEnding"), U);
  }
  function U(k) {
    return Oe(k)
      ? Fe(
          e,
          J,
          "linePrefix",
          l.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
        )(k)
      : J(k);
  }
  function J(k) {
    return (e.enter("htmlTextData"), c(k));
  }
}
const Rc = { name: "labelEnd", resolveAll: nb, resolveTo: rb, tokenize: ib },
  JE = { tokenize: ob },
  eb = { tokenize: lb },
  tb = { tokenize: sb };
function nb(e) {
  let r = -1;
  const i = [];
  for (; ++r < e.length; ) {
    const l = e[r][1];
    if (
      (i.push(e[r]), l.type === "labelImage" || l.type === "labelLink" || l.type === "labelEnd")
    ) {
      const s = l.type === "labelImage" ? 4 : 2;
      ((l.type = "data"), (r += s));
    }
  }
  return (e.length !== i.length && vn(e, 0, e.length, i), e);
}
function rb(e, r) {
  let i = e.length,
    l = 0,
    s,
    u,
    c,
    f;
  for (; i--; )
    if (((s = e[i][1]), u)) {
      if (s.type === "link" || (s.type === "labelLink" && s._inactive)) break;
      e[i][0] === "enter" && s.type === "labelLink" && (s._inactive = !0);
    } else if (c) {
      if (
        e[i][0] === "enter" &&
        (s.type === "labelImage" || s.type === "labelLink") &&
        !s._balanced &&
        ((u = i), s.type !== "labelLink")
      ) {
        l = 2;
        break;
      }
    } else s.type === "labelEnd" && (c = i);
  const m = {
      type: e[u][1].type === "labelLink" ? "link" : "image",
      start: { ...e[u][1].start },
      end: { ...e[e.length - 1][1].end },
    },
    h = { type: "label", start: { ...e[u][1].start }, end: { ...e[c][1].end } },
    g = { type: "labelText", start: { ...e[u + l + 2][1].end }, end: { ...e[c - 2][1].start } };
  return (
    (f = [
      ["enter", m, r],
      ["enter", h, r],
    ]),
    (f = Yt(f, e.slice(u + 1, u + l + 3))),
    (f = Yt(f, [["enter", g, r]])),
    (f = Yt(f, Tc(r.parser.constructs.insideSpan.null, e.slice(u + l + 4, c - 3), r))),
    (f = Yt(f, [["exit", g, r], e[c - 2], e[c - 1], ["exit", h, r]])),
    (f = Yt(f, e.slice(c + 1))),
    (f = Yt(f, [["exit", m, r]])),
    vn(e, u, e.length, f),
    e
  );
}
function ib(e, r, i) {
  const l = this;
  let s = l.events.length,
    u,
    c;
  for (; s--; )
    if (
      (l.events[s][1].type === "labelImage" || l.events[s][1].type === "labelLink") &&
      !l.events[s][1]._balanced
    ) {
      u = l.events[s][1];
      break;
    }
  return f;
  function f(x) {
    return u
      ? u._inactive
        ? y(x)
        : ((c = l.parser.defined.includes(ci(l.sliceSerialize({ start: u.end, end: l.now() })))),
          e.enter("labelEnd"),
          e.enter("labelMarker"),
          e.consume(x),
          e.exit("labelMarker"),
          e.exit("labelEnd"),
          m)
      : i(x);
  }
  function m(x) {
    return x === 40
      ? e.attempt(JE, g, c ? g : y)(x)
      : x === 91
        ? e.attempt(eb, g, c ? h : y)(x)
        : c
          ? g(x)
          : y(x);
  }
  function h(x) {
    return e.attempt(tb, g, y)(x);
  }
  function g(x) {
    return r(x);
  }
  function y(x) {
    return ((u._balanced = !0), i(x));
  }
}
function ob(e, r, i) {
  return l;
  function l(y) {
    return (
      e.enter("resource"),
      e.enter("resourceMarker"),
      e.consume(y),
      e.exit("resourceMarker"),
      s
    );
  }
  function s(y) {
    return Nt(y) ? fo(e, u)(y) : u(y);
  }
  function u(y) {
    return y === 41
      ? g(y)
      : Ey(
          e,
          c,
          f,
          "resourceDestination",
          "resourceDestinationLiteral",
          "resourceDestinationLiteralMarker",
          "resourceDestinationRaw",
          "resourceDestinationString",
          32,
        )(y);
  }
  function c(y) {
    return Nt(y) ? fo(e, m)(y) : g(y);
  }
  function f(y) {
    return i(y);
  }
  function m(y) {
    return y === 34 || y === 39 || y === 40
      ? Py(e, h, i, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(y)
      : g(y);
  }
  function h(y) {
    return Nt(y) ? fo(e, g)(y) : g(y);
  }
  function g(y) {
    return y === 41
      ? (e.enter("resourceMarker"), e.consume(y), e.exit("resourceMarker"), e.exit("resource"), r)
      : i(y);
  }
}
function lb(e, r, i) {
  const l = this;
  return s;
  function s(f) {
    return by.call(l, e, u, c, "reference", "referenceMarker", "referenceString")(f);
  }
  function u(f) {
    return l.parser.defined.includes(
      ci(l.sliceSerialize(l.events[l.events.length - 1][1]).slice(1, -1)),
    )
      ? r(f)
      : i(f);
  }
  function c(f) {
    return i(f);
  }
}
function sb(e, r, i) {
  return l;
  function l(u) {
    return (
      e.enter("reference"),
      e.enter("referenceMarker"),
      e.consume(u),
      e.exit("referenceMarker"),
      s
    );
  }
  function s(u) {
    return u === 93
      ? (e.enter("referenceMarker"),
        e.consume(u),
        e.exit("referenceMarker"),
        e.exit("reference"),
        r)
      : i(u);
  }
}
const ab = { name: "labelStartImage", resolveAll: Rc.resolveAll, tokenize: ub };
function ub(e, r, i) {
  const l = this;
  return s;
  function s(f) {
    return (
      e.enter("labelImage"),
      e.enter("labelImageMarker"),
      e.consume(f),
      e.exit("labelImageMarker"),
      u
    );
  }
  function u(f) {
    return f === 91
      ? (e.enter("labelMarker"), e.consume(f), e.exit("labelMarker"), e.exit("labelImage"), c)
      : i(f);
  }
  function c(f) {
    return f === 94 && "_hiddenFootnoteSupport" in l.parser.constructs ? i(f) : r(f);
  }
}
const cb = { name: "labelStartLink", resolveAll: Rc.resolveAll, tokenize: fb };
function fb(e, r, i) {
  const l = this;
  return s;
  function s(c) {
    return (
      e.enter("labelLink"),
      e.enter("labelMarker"),
      e.consume(c),
      e.exit("labelMarker"),
      e.exit("labelLink"),
      u
    );
  }
  function u(c) {
    return c === 94 && "_hiddenFootnoteSupport" in l.parser.constructs ? i(c) : r(c);
  }
}
const vu = { name: "lineEnding", tokenize: db };
function db(e, r) {
  return i;
  function i(l) {
    return (e.enter("lineEnding"), e.consume(l), e.exit("lineEnding"), Fe(e, r, "linePrefix"));
  }
}
const $l = { name: "thematicBreak", tokenize: pb };
function pb(e, r, i) {
  let l = 0,
    s;
  return u;
  function u(h) {
    return (e.enter("thematicBreak"), c(h));
  }
  function c(h) {
    return ((s = h), f(h));
  }
  function f(h) {
    return h === s
      ? (e.enter("thematicBreakSequence"), m(h))
      : l >= 3 && (h === null || Se(h))
        ? (e.exit("thematicBreak"), r(h))
        : i(h);
  }
  function m(h) {
    return h === s
      ? (e.consume(h), l++, m)
      : (e.exit("thematicBreakSequence"), Oe(h) ? Fe(e, f, "whitespace")(h) : f(h));
  }
}
const Rt = { continuation: { tokenize: yb }, exit: xb, name: "list", tokenize: gb },
  hb = { partial: !0, tokenize: wb },
  mb = { partial: !0, tokenize: vb };
function gb(e, r, i) {
  const l = this,
    s = l.events[l.events.length - 1];
  let u = s && s[1].type === "linePrefix" ? s[2].sliceSerialize(s[1], !0).length : 0,
    c = 0;
  return f;
  function f(v) {
    const R =
      l.containerState.type || (v === 42 || v === 43 || v === 45 ? "listUnordered" : "listOrdered");
    if (R === "listUnordered" ? !l.containerState.marker || v === l.containerState.marker : Ku(v)) {
      if (
        (l.containerState.type || ((l.containerState.type = R), e.enter(R, { _container: !0 })),
        R === "listUnordered")
      )
        return (e.enter("listItemPrefix"), v === 42 || v === 45 ? e.check($l, i, h)(v) : h(v));
      if (!l.interrupt || v === 49)
        return (e.enter("listItemPrefix"), e.enter("listItemValue"), m(v));
    }
    return i(v);
  }
  function m(v) {
    return Ku(v) && ++c < 10
      ? (e.consume(v), m)
      : (!l.interrupt || c < 2) &&
          (l.containerState.marker ? v === l.containerState.marker : v === 41 || v === 46)
        ? (e.exit("listItemValue"), h(v))
        : i(v);
  }
  function h(v) {
    return (
      e.enter("listItemMarker"),
      e.consume(v),
      e.exit("listItemMarker"),
      (l.containerState.marker = l.containerState.marker || v),
      e.check(hs, l.interrupt ? i : g, e.attempt(hb, x, y))
    );
  }
  function g(v) {
    return ((l.containerState.initialBlankLine = !0), u++, x(v));
  }
  function y(v) {
    return Oe(v)
      ? (e.enter("listItemPrefixWhitespace"), e.consume(v), e.exit("listItemPrefixWhitespace"), x)
      : i(v);
  }
  function x(v) {
    return (
      (l.containerState.size = u + l.sliceSerialize(e.exit("listItemPrefix"), !0).length),
      r(v)
    );
  }
}
function yb(e, r, i) {
  const l = this;
  return ((l.containerState._closeFlow = void 0), e.check(hs, s, u));
  function s(f) {
    return (
      (l.containerState.furtherBlankLines =
        l.containerState.furtherBlankLines || l.containerState.initialBlankLine),
      Fe(e, r, "listItemIndent", l.containerState.size + 1)(f)
    );
  }
  function u(f) {
    return l.containerState.furtherBlankLines || !Oe(f)
      ? ((l.containerState.furtherBlankLines = void 0),
        (l.containerState.initialBlankLine = void 0),
        c(f))
      : ((l.containerState.furtherBlankLines = void 0),
        (l.containerState.initialBlankLine = void 0),
        e.attempt(mb, r, c)(f));
  }
  function c(f) {
    return (
      (l.containerState._closeFlow = !0),
      (l.interrupt = void 0),
      Fe(
        e,
        e.attempt(Rt, r, i),
        "linePrefix",
        l.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
      )(f)
    );
  }
}
function vb(e, r, i) {
  const l = this;
  return Fe(e, s, "listItemIndent", l.containerState.size + 1);
  function s(u) {
    const c = l.events[l.events.length - 1];
    return c &&
      c[1].type === "listItemIndent" &&
      c[2].sliceSerialize(c[1], !0).length === l.containerState.size
      ? r(u)
      : i(u);
  }
}
function xb(e) {
  e.exit(this.containerState.type);
}
function wb(e, r, i) {
  const l = this;
  return Fe(
    e,
    s,
    "listItemPrefixWhitespace",
    l.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5,
  );
  function s(u) {
    const c = l.events[l.events.length - 1];
    return !Oe(u) && c && c[1].type === "listItemPrefixWhitespace" ? r(u) : i(u);
  }
}
const Dh = { name: "setextUnderline", resolveTo: Sb, tokenize: kb };
function Sb(e, r) {
  let i = e.length,
    l,
    s,
    u;
  for (; i--; )
    if (e[i][0] === "enter") {
      if (e[i][1].type === "content") {
        l = i;
        break;
      }
      e[i][1].type === "paragraph" && (s = i);
    } else
      (e[i][1].type === "content" && e.splice(i, 1),
        !u && e[i][1].type === "definition" && (u = i));
  const c = {
    type: "setextHeading",
    start: { ...e[l][1].start },
    end: { ...e[e.length - 1][1].end },
  };
  return (
    (e[s][1].type = "setextHeadingText"),
    u
      ? (e.splice(s, 0, ["enter", c, r]),
        e.splice(u + 1, 0, ["exit", e[l][1], r]),
        (e[l][1].end = { ...e[u][1].end }))
      : (e[l][1] = c),
    e.push(["exit", c, r]),
    e
  );
}
function kb(e, r, i) {
  const l = this;
  let s;
  return u;
  function u(h) {
    let g = l.events.length,
      y;
    for (; g--; )
      if (
        l.events[g][1].type !== "lineEnding" &&
        l.events[g][1].type !== "linePrefix" &&
        l.events[g][1].type !== "content"
      ) {
        y = l.events[g][1].type === "paragraph";
        break;
      }
    return !l.parser.lazy[l.now().line] && (l.interrupt || y)
      ? (e.enter("setextHeadingLine"), (s = h), c(h))
      : i(h);
  }
  function c(h) {
    return (e.enter("setextHeadingLineSequence"), f(h));
  }
  function f(h) {
    return h === s
      ? (e.consume(h), f)
      : (e.exit("setextHeadingLineSequence"), Oe(h) ? Fe(e, m, "lineSuffix")(h) : m(h));
  }
  function m(h) {
    return h === null || Se(h) ? (e.exit("setextHeadingLine"), r(h)) : i(h);
  }
}
const Cb = { tokenize: Eb };
function Eb(e) {
  const r = this,
    i = e.attempt(
      hs,
      l,
      e.attempt(
        this.parser.constructs.flowInitial,
        s,
        Fe(e, e.attempt(this.parser.constructs.flow, s, e.attempt(NE, s)), "linePrefix"),
      ),
    );
  return i;
  function l(u) {
    if (u === null) {
      e.consume(u);
      return;
    }
    return (
      e.enter("lineEndingBlank"),
      e.consume(u),
      e.exit("lineEndingBlank"),
      (r.currentConstruct = void 0),
      i
    );
  }
  function s(u) {
    if (u === null) {
      e.consume(u);
      return;
    }
    return (
      e.enter("lineEnding"),
      e.consume(u),
      e.exit("lineEnding"),
      (r.currentConstruct = void 0),
      i
    );
  }
}
const bb = { resolveAll: Ry() },
  Pb = Ty("string"),
  Tb = Ty("text");
function Ty(e) {
  return { resolveAll: Ry(e === "text" ? Rb : void 0), tokenize: r };
  function r(i) {
    const l = this,
      s = this.parser.constructs[e],
      u = i.attempt(s, c, f);
    return c;
    function c(g) {
      return h(g) ? u(g) : f(g);
    }
    function f(g) {
      if (g === null) {
        i.consume(g);
        return;
      }
      return (i.enter("data"), i.consume(g), m);
    }
    function m(g) {
      return h(g) ? (i.exit("data"), u(g)) : (i.consume(g), m);
    }
    function h(g) {
      if (g === null) return !0;
      const y = s[g];
      let x = -1;
      if (y)
        for (; ++x < y.length; ) {
          const v = y[x];
          if (!v.previous || v.previous.call(l, l.previous)) return !0;
        }
      return !1;
    }
  }
}
function Ry(e) {
  return r;
  function r(i, l) {
    let s = -1,
      u;
    for (; ++s <= i.length; )
      u === void 0
        ? i[s] && i[s][1].type === "data" && ((u = s), s++)
        : (!i[s] || i[s][1].type !== "data") &&
          (s !== u + 2 &&
            ((i[u][1].end = i[s - 1][1].end), i.splice(u + 2, s - u - 2), (s = u + 2)),
          (u = void 0));
    return e ? e(i, l) : i;
  }
}
function Rb(e, r) {
  let i = 0;
  for (; ++i <= e.length; )
    if ((i === e.length || e[i][1].type === "lineEnding") && e[i - 1][1].type === "data") {
      const l = e[i - 1][1],
        s = r.sliceStream(l);
      let u = s.length,
        c = -1,
        f = 0,
        m;
      for (; u--; ) {
        const h = s[u];
        if (typeof h == "string") {
          for (c = h.length; h.charCodeAt(c - 1) === 32; ) (f++, c--);
          if (c) break;
          c = -1;
        } else if (h === -2) ((m = !0), f++);
        else if (h !== -1) {
          u++;
          break;
        }
      }
      if ((r._contentTypeTextTrailing && i === e.length && (f = 0), f)) {
        const h = {
          type: i === e.length || m || f < 2 ? "lineSuffix" : "hardBreakTrailing",
          start: {
            _bufferIndex: u ? c : l.start._bufferIndex + c,
            _index: l.start._index + u,
            line: l.end.line,
            column: l.end.column - f,
            offset: l.end.offset - f,
          },
          end: { ...l.end },
        };
        ((l.end = { ...h.start }),
          l.start.offset === l.end.offset
            ? Object.assign(l, h)
            : (e.splice(i, 0, ["enter", h, r], ["exit", h, r]), (i += 2)));
      }
      i++;
    }
  return e;
}
const Nb = {
    42: Rt,
    43: Rt,
    45: Rt,
    48: Rt,
    49: Rt,
    50: Rt,
    51: Rt,
    52: Rt,
    53: Rt,
    54: Rt,
    55: Rt,
    56: Rt,
    57: Rt,
    62: wy,
  },
  _b = { 91: IE },
  Lb = { [-2]: yu, [-1]: yu, 32: yu },
  Ab = { 35: BE, 42: $l, 45: [Dh, $l], 60: $E, 61: Dh, 95: $l, 96: Ih, 126: Ih },
  Ob = { 38: ky, 92: Sy },
  Ib = {
    [-5]: vu,
    [-4]: vu,
    [-3]: vu,
    33: ab,
    38: ky,
    42: Yu,
    60: [cE, XE],
    91: cb,
    92: [zE, Sy],
    93: Rc,
    95: Yu,
    96: CE,
  },
  Mb = { null: [Yu, bb] },
  Db = { null: [42, 95] },
  jb = { null: [] },
  zb = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        attentionMarkers: Db,
        contentInitial: _b,
        disable: jb,
        document: Nb,
        flow: Ab,
        flowInitial: Lb,
        insideSpan: Mb,
        string: Ob,
        text: Ib,
      },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  );
function Fb(e, r, i) {
  let l = {
    _bufferIndex: -1,
    _index: 0,
    line: (i && i.line) || 1,
    column: (i && i.column) || 1,
    offset: (i && i.offset) || 0,
  };
  const s = {},
    u = [];
  let c = [],
    f = [];
  const m = {
      attempt: K(q),
      check: K(I),
      consume: j,
      enter: M,
      exit: F,
      interrupt: K(I, { interrupt: !0 }),
    },
    h = {
      code: null,
      containerState: {},
      defineSkip: C,
      events: [],
      now: R,
      parser: e,
      previous: null,
      sliceSerialize: x,
      sliceStream: v,
      write: y,
    };
  let g = r.tokenize.call(h, m);
  return (r.resolveAll && u.push(r), h);
  function y(Y) {
    return (
      (c = Yt(c, Y)),
      b(),
      c[c.length - 1] !== null ? [] : (le(r, 0), (h.events = Tc(u, h.events, h)), h.events)
    );
  }
  function x(Y, W) {
    return Ub(v(Y), W);
  }
  function v(Y) {
    return Bb(c, Y);
  }
  function R() {
    const { _bufferIndex: Y, _index: W, line: se, column: H, offset: Q } = l;
    return { _bufferIndex: Y, _index: W, line: se, column: H, offset: Q };
  }
  function C(Y) {
    ((s[Y.line] = Y.column), ie());
  }
  function b() {
    let Y;
    for (; l._index < c.length; ) {
      const W = c[l._index];
      if (typeof W == "string")
        for (
          Y = l._index, l._bufferIndex < 0 && (l._bufferIndex = 0);
          l._index === Y && l._bufferIndex < W.length;
        )
          N(W.charCodeAt(l._bufferIndex));
      else N(W);
    }
  }
  function N(Y) {
    g = g(Y);
  }
  function j(Y) {
    (Se(Y)
      ? (l.line++, (l.column = 1), (l.offset += Y === -3 ? 2 : 1), ie())
      : Y !== -1 && (l.column++, l.offset++),
      l._bufferIndex < 0
        ? l._index++
        : (l._bufferIndex++,
          l._bufferIndex === c[l._index].length && ((l._bufferIndex = -1), l._index++)),
      (h.previous = Y));
  }
  function M(Y, W) {
    const se = W || {};
    return ((se.type = Y), (se.start = R()), h.events.push(["enter", se, h]), f.push(se), se);
  }
  function F(Y) {
    const W = f.pop();
    return ((W.end = R()), h.events.push(["exit", W, h]), W);
  }
  function q(Y, W) {
    le(Y, W.from);
  }
  function I(Y, W) {
    W.restore();
  }
  function K(Y, W) {
    return se;
    function se(H, Q, ne) {
      let oe, U, J, k;
      return Array.isArray(H) ? $(H) : "tokenize" in H ? $([H]) : A(H);
      function A(ge) {
        return Ee;
        function Ee(Ce) {
          const Te = Ce !== null && ge[Ce],
            Le = Ce !== null && ge.null,
            Lt = [
              ...(Array.isArray(Te) ? Te : Te ? [Te] : []),
              ...(Array.isArray(Le) ? Le : Le ? [Le] : []),
            ];
          return $(Lt)(Ce);
        }
      }
      function $(ge) {
        return ((oe = ge), (U = 0), ge.length === 0 ? ne : P(ge[U]));
      }
      function P(ge) {
        return Ee;
        function Ee(Ce) {
          return (
            (k = ae()),
            (J = ge),
            ge.partial || (h.currentConstruct = ge),
            ge.name && h.parser.constructs.disable.null.includes(ge.name)
              ? ke()
              : ge.tokenize.call(W ? Object.assign(Object.create(h), W) : h, m, he, ke)(Ce)
          );
        }
      }
      function he(ge) {
        return (Y(J, k), Q);
      }
      function ke(ge) {
        return (k.restore(), ++U < oe.length ? P(oe[U]) : ne);
      }
    }
  }
  function le(Y, W) {
    (Y.resolveAll && !u.includes(Y) && u.push(Y),
      Y.resolve && vn(h.events, W, h.events.length - W, Y.resolve(h.events.slice(W), h)),
      Y.resolveTo && (h.events = Y.resolveTo(h.events, h)));
  }
  function ae() {
    const Y = R(),
      W = h.previous,
      se = h.currentConstruct,
      H = h.events.length,
      Q = Array.from(f);
    return { from: H, restore: ne };
    function ne() {
      ((l = Y), (h.previous = W), (h.currentConstruct = se), (h.events.length = H), (f = Q), ie());
    }
  }
  function ie() {
    l.line in s && l.column < 2 && ((l.column = s[l.line]), (l.offset += s[l.line] - 1));
  }
}
function Bb(e, r) {
  const i = r.start._index,
    l = r.start._bufferIndex,
    s = r.end._index,
    u = r.end._bufferIndex;
  let c;
  if (i === s) c = [e[i].slice(l, u)];
  else {
    if (((c = e.slice(i, s)), l > -1)) {
      const f = c[0];
      typeof f == "string" ? (c[0] = f.slice(l)) : c.shift();
    }
    u > 0 && c.push(e[s].slice(0, u));
  }
  return c;
}
function Ub(e, r) {
  let i = -1;
  const l = [];
  let s;
  for (; ++i < e.length; ) {
    const u = e[i];
    let c;
    if (typeof u == "string") c = u;
    else
      switch (u) {
        case -5: {
          c = "\r";
          break;
        }
        case -4: {
          c = `
`;
          break;
        }
        case -3: {
          c = `\r
`;
          break;
        }
        case -2: {
          c = r ? " " : "	";
          break;
        }
        case -1: {
          if (!r && s) continue;
          c = " ";
          break;
        }
        default:
          c = String.fromCharCode(u);
      }
    ((s = u === -2), l.push(c));
  }
  return l.join("");
}
function Vb(e) {
  const l = {
    constructs: YC([zb, ...((e || {}).extensions || [])]),
    content: s(rE),
    defined: [],
    document: s(oE),
    flow: s(Cb),
    lazy: {},
    string: s(Pb),
    text: s(Tb),
  };
  return l;
  function s(u) {
    return c;
    function c(f) {
      return Fb(l, u, f);
    }
  }
}
function Hb(e) {
  for (; !Cy(e); );
  return e;
}
const jh = /[\0\t\n\r]/g;
function $b() {
  let e = 1,
    r = "",
    i = !0,
    l;
  return s;
  function s(u, c, f) {
    const m = [];
    let h, g, y, x, v;
    for (
      u = r + (typeof u == "string" ? u.toString() : new TextDecoder(c || void 0).decode(u)),
        y = 0,
        r = "",
        i && (u.charCodeAt(0) === 65279 && y++, (i = void 0));
      y < u.length;
    ) {
      if (
        ((jh.lastIndex = y),
        (h = jh.exec(u)),
        (x = h && h.index !== void 0 ? h.index : u.length),
        (v = u.charCodeAt(x)),
        !h)
      ) {
        r = u.slice(y);
        break;
      }
      if (v === 10 && y === x && l) (m.push(-3), (l = void 0));
      else
        switch (
          (l && (m.push(-5), (l = void 0)), y < x && (m.push(u.slice(y, x)), (e += x - y)), v)
        ) {
          case 0: {
            (m.push(65533), e++);
            break;
          }
          case 9: {
            for (g = Math.ceil(e / 4) * 4, m.push(-2); e++ < g; ) m.push(-1);
            break;
          }
          case 10: {
            (m.push(-4), (e = 1));
            break;
          }
          default:
            ((l = !0), (e = 1));
        }
      y = x + 1;
    }
    return (f && (l && m.push(-5), r && m.push(r), m.push(null)), m);
  }
}
const Wb = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function Qb(e) {
  return e.replace(Wb, qb);
}
function qb(e, r, i) {
  if (r) return r;
  if (i.charCodeAt(0) === 35) {
    const s = i.charCodeAt(1),
      u = s === 120 || s === 88;
    return xy(i.slice(u ? 2 : 1), u ? 16 : 10);
  }
  return Pc(i) || e;
}
const Ny = {}.hasOwnProperty;
function Kb(e, r, i) {
  return (
    r && typeof r == "object" && ((i = r), (r = void 0)),
    Yb(i)(
      Hb(
        Vb(i)
          .document()
          .write($b()(e, r, !0)),
      ),
    )
  );
}
function Yb(e) {
  const r = {
    transforms: [],
    canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
    enter: {
      autolink: u(wn),
      autolinkProtocol: ae,
      autolinkEmail: ae,
      atxHeading: u(cr),
      blockQuote: u(Le),
      characterEscape: ae,
      characterReference: ae,
      codeFenced: u(Lt),
      codeFencedFenceInfo: c,
      codeFencedFenceMeta: c,
      codeIndented: u(Lt, c),
      codeText: u(On, c),
      codeTextData: ae,
      data: ae,
      codeFlowValue: ae,
      definition: u(At),
      definitionDestinationString: c,
      definitionLabelString: c,
      definitionTitleString: c,
      emphasis: u(ur),
      hardBreakEscape: u(Gt),
      hardBreakTrailing: u(Gt),
      htmlFlow: u(In, c),
      htmlFlowData: ae,
      htmlText: u(In, c),
      htmlTextData: ae,
      image: u(fr),
      label: c,
      link: u(wn),
      listItem: u(an),
      listItemValue: x,
      listOrdered: u(Ot, y),
      listUnordered: u(Ot),
      paragraph: u(dr),
      reference: P,
      referenceString: c,
      resourceDestinationString: c,
      resourceTitleString: c,
      setextHeading: u(cr),
      strong: u(Ar),
      thematicBreak: u(Ir),
    },
    exit: {
      atxHeading: m(),
      atxHeadingSequence: q,
      autolink: m(),
      autolinkEmail: Te,
      autolinkProtocol: Ce,
      blockQuote: m(),
      characterEscapeValue: ie,
      characterReferenceMarkerHexadecimal: ke,
      characterReferenceMarkerNumeric: ke,
      characterReferenceValue: ge,
      characterReference: Ee,
      codeFenced: m(b),
      codeFencedFence: C,
      codeFencedFenceInfo: v,
      codeFencedFenceMeta: R,
      codeFlowValue: ie,
      codeIndented: m(N),
      codeText: m(Q),
      codeTextData: ie,
      data: ie,
      definition: m(),
      definitionDestinationString: F,
      definitionLabelString: j,
      definitionTitleString: M,
      emphasis: m(),
      hardBreakEscape: m(W),
      hardBreakTrailing: m(W),
      htmlFlow: m(se),
      htmlFlowData: ie,
      htmlText: m(H),
      htmlTextData: ie,
      image: m(oe),
      label: J,
      labelText: U,
      lineEnding: Y,
      link: m(ne),
      listItem: m(),
      listOrdered: m(),
      listUnordered: m(),
      paragraph: m(),
      referenceString: he,
      resourceDestinationString: k,
      resourceTitleString: A,
      resource: $,
      setextHeading: m(le),
      setextHeadingLineSequence: K,
      setextHeadingText: I,
      strong: m(),
      thematicBreak: m(),
    },
  };
  _y(r, (e || {}).mdastExtensions || []);
  const i = {};
  return l;
  function l(_) {
    let V = { type: "root", children: [] };
    const re = {
        stack: [V],
        tokenStack: [],
        config: r,
        enter: f,
        exit: h,
        buffer: c,
        resume: g,
        data: i,
      },
      me = [];
    let ye = -1;
    for (; ++ye < _.length; )
      if (_[ye][1].type === "listOrdered" || _[ye][1].type === "listUnordered")
        if (_[ye][0] === "enter") me.push(ye);
        else {
          const Ne = me.pop();
          ye = s(_, Ne, ye);
        }
    for (ye = -1; ++ye < _.length; ) {
      const Ne = r[_[ye][0]];
      Ny.call(Ne, _[ye][1].type) &&
        Ne[_[ye][1].type].call(
          Object.assign({ sliceSerialize: _[ye][2].sliceSerialize }, re),
          _[ye][1],
        );
    }
    if (re.tokenStack.length > 0) {
      const Ne = re.tokenStack[re.tokenStack.length - 1];
      (Ne[1] || zh).call(re, void 0, Ne[0]);
    }
    for (
      V.position = {
        start: nr(_.length > 0 ? _[0][1].start : { line: 1, column: 1, offset: 0 }),
        end: nr(_.length > 0 ? _[_.length - 2][1].end : { line: 1, column: 1, offset: 0 }),
      },
        ye = -1;
      ++ye < r.transforms.length;
    )
      V = r.transforms[ye](V) || V;
    return V;
  }
  function s(_, V, re) {
    let me = V - 1,
      ye = -1,
      Ne = !1,
      rt,
      Me,
      We,
      it;
    for (; ++me <= re; ) {
      const De = _[me];
      switch (De[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote": {
          (De[0] === "enter" ? ye++ : ye--, (it = void 0));
          break;
        }
        case "lineEndingBlank": {
          De[0] === "enter" && (rt && !it && !ye && !We && (We = me), (it = void 0));
          break;
        }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace":
          break;
        default:
          it = void 0;
      }
      if (
        (!ye && De[0] === "enter" && De[1].type === "listItemPrefix") ||
        (ye === -1 &&
          De[0] === "exit" &&
          (De[1].type === "listUnordered" || De[1].type === "listOrdered"))
      ) {
        if (rt) {
          let at = me;
          for (Me = void 0; at--; ) {
            const Xe = _[at];
            if (Xe[1].type === "lineEnding" || Xe[1].type === "lineEndingBlank") {
              if (Xe[0] === "exit") continue;
              (Me && ((_[Me][1].type = "lineEndingBlank"), (Ne = !0)),
                (Xe[1].type = "lineEnding"),
                (Me = at));
            } else if (
              !(
                Xe[1].type === "linePrefix" ||
                Xe[1].type === "blockQuotePrefix" ||
                Xe[1].type === "blockQuotePrefixWhitespace" ||
                Xe[1].type === "blockQuoteMarker" ||
                Xe[1].type === "listItemIndent"
              )
            )
              break;
          }
          (We && (!Me || We < Me) && (rt._spread = !0),
            (rt.end = Object.assign({}, Me ? _[Me][1].start : De[1].end)),
            _.splice(Me || me, 0, ["exit", rt, De[2]]),
            me++,
            re++);
        }
        if (De[1].type === "listItemPrefix") {
          const at = {
            type: "listItem",
            _spread: !1,
            start: Object.assign({}, De[1].start),
            end: void 0,
          };
          ((rt = at), _.splice(me, 0, ["enter", at, De[2]]), me++, re++, (We = void 0), (it = !0));
        }
      }
    }
    return ((_[V][1]._spread = Ne), re);
  }
  function u(_, V) {
    return re;
    function re(me) {
      (f.call(this, _(me), me), V && V.call(this, me));
    }
  }
  function c() {
    this.stack.push({ type: "fragment", children: [] });
  }
  function f(_, V, re) {
    (this.stack[this.stack.length - 1].children.push(_),
      this.stack.push(_),
      this.tokenStack.push([V, re || void 0]),
      (_.position = { start: nr(V.start), end: void 0 }));
  }
  function m(_) {
    return V;
    function V(re) {
      (_ && _.call(this, re), h.call(this, re));
    }
  }
  function h(_, V) {
    const re = this.stack.pop(),
      me = this.tokenStack.pop();
    if (me)
      me[0].type !== _.type && (V ? V.call(this, _, me[0]) : (me[1] || zh).call(this, _, me[0]));
    else
      throw new Error(
        "Cannot close `" + _.type + "` (" + co({ start: _.start, end: _.end }) + "): it’s not open",
      );
    re.position.end = nr(_.end);
  }
  function g() {
    return qC(this.stack.pop());
  }
  function y() {
    this.data.expectingFirstListItemValue = !0;
  }
  function x(_) {
    if (this.data.expectingFirstListItemValue) {
      const V = this.stack[this.stack.length - 2];
      ((V.start = Number.parseInt(this.sliceSerialize(_), 10)),
        (this.data.expectingFirstListItemValue = void 0));
    }
  }
  function v() {
    const _ = this.resume(),
      V = this.stack[this.stack.length - 1];
    V.lang = _;
  }
  function R() {
    const _ = this.resume(),
      V = this.stack[this.stack.length - 1];
    V.meta = _;
  }
  function C() {
    this.data.flowCodeInside || (this.buffer(), (this.data.flowCodeInside = !0));
  }
  function b() {
    const _ = this.resume(),
      V = this.stack[this.stack.length - 1];
    ((V.value = _.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, "")), (this.data.flowCodeInside = void 0));
  }
  function N() {
    const _ = this.resume(),
      V = this.stack[this.stack.length - 1];
    V.value = _.replace(/(\r?\n|\r)$/g, "");
  }
  function j(_) {
    const V = this.resume(),
      re = this.stack[this.stack.length - 1];
    ((re.label = V), (re.identifier = ci(this.sliceSerialize(_)).toLowerCase()));
  }
  function M() {
    const _ = this.resume(),
      V = this.stack[this.stack.length - 1];
    V.title = _;
  }
  function F() {
    const _ = this.resume(),
      V = this.stack[this.stack.length - 1];
    V.url = _;
  }
  function q(_) {
    const V = this.stack[this.stack.length - 1];
    if (!V.depth) {
      const re = this.sliceSerialize(_).length;
      V.depth = re;
    }
  }
  function I() {
    this.data.setextHeadingSlurpLineEnding = !0;
  }
  function K(_) {
    const V = this.stack[this.stack.length - 1];
    V.depth = this.sliceSerialize(_).codePointAt(0) === 61 ? 1 : 2;
  }
  function le() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function ae(_) {
    const re = this.stack[this.stack.length - 1].children;
    let me = re[re.length - 1];
    ((!me || me.type !== "text") &&
      ((me = Or()), (me.position = { start: nr(_.start), end: void 0 }), re.push(me)),
      this.stack.push(me));
  }
  function ie(_) {
    const V = this.stack.pop();
    ((V.value += this.sliceSerialize(_)), (V.position.end = nr(_.end)));
  }
  function Y(_) {
    const V = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const re = V.children[V.children.length - 1];
      ((re.position.end = nr(_.end)), (this.data.atHardBreak = void 0));
      return;
    }
    !this.data.setextHeadingSlurpLineEnding &&
      r.canContainEols.includes(V.type) &&
      (ae.call(this, _), ie.call(this, _));
  }
  function W() {
    this.data.atHardBreak = !0;
  }
  function se() {
    const _ = this.resume(),
      V = this.stack[this.stack.length - 1];
    V.value = _;
  }
  function H() {
    const _ = this.resume(),
      V = this.stack[this.stack.length - 1];
    V.value = _;
  }
  function Q() {
    const _ = this.resume(),
      V = this.stack[this.stack.length - 1];
    V.value = _;
  }
  function ne() {
    const _ = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const V = this.data.referenceType || "shortcut";
      ((_.type += "Reference"), (_.referenceType = V), delete _.url, delete _.title);
    } else (delete _.identifier, delete _.label);
    this.data.referenceType = void 0;
  }
  function oe() {
    const _ = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const V = this.data.referenceType || "shortcut";
      ((_.type += "Reference"), (_.referenceType = V), delete _.url, delete _.title);
    } else (delete _.identifier, delete _.label);
    this.data.referenceType = void 0;
  }
  function U(_) {
    const V = this.sliceSerialize(_),
      re = this.stack[this.stack.length - 2];
    ((re.label = Qb(V)), (re.identifier = ci(V).toLowerCase()));
  }
  function J() {
    const _ = this.stack[this.stack.length - 1],
      V = this.resume(),
      re = this.stack[this.stack.length - 1];
    if (((this.data.inReference = !0), re.type === "link")) {
      const me = _.children;
      re.children = me;
    } else re.alt = V;
  }
  function k() {
    const _ = this.resume(),
      V = this.stack[this.stack.length - 1];
    V.url = _;
  }
  function A() {
    const _ = this.resume(),
      V = this.stack[this.stack.length - 1];
    V.title = _;
  }
  function $() {
    this.data.inReference = void 0;
  }
  function P() {
    this.data.referenceType = "collapsed";
  }
  function he(_) {
    const V = this.resume(),
      re = this.stack[this.stack.length - 1];
    ((re.label = V),
      (re.identifier = ci(this.sliceSerialize(_)).toLowerCase()),
      (this.data.referenceType = "full"));
  }
  function ke(_) {
    this.data.characterReferenceType = _.type;
  }
  function ge(_) {
    const V = this.sliceSerialize(_),
      re = this.data.characterReferenceType;
    let me;
    re
      ? ((me = xy(V, re === "characterReferenceMarkerNumeric" ? 10 : 16)),
        (this.data.characterReferenceType = void 0))
      : (me = Pc(V));
    const ye = this.stack[this.stack.length - 1];
    ye.value += me;
  }
  function Ee(_) {
    const V = this.stack.pop();
    V.position.end = nr(_.end);
  }
  function Ce(_) {
    ie.call(this, _);
    const V = this.stack[this.stack.length - 1];
    V.url = this.sliceSerialize(_);
  }
  function Te(_) {
    ie.call(this, _);
    const V = this.stack[this.stack.length - 1];
    V.url = "mailto:" + this.sliceSerialize(_);
  }
  function Le() {
    return { type: "blockquote", children: [] };
  }
  function Lt() {
    return { type: "code", lang: null, meta: null, value: "" };
  }
  function On() {
    return { type: "inlineCode", value: "" };
  }
  function At() {
    return { type: "definition", identifier: "", label: null, title: null, url: "" };
  }
  function ur() {
    return { type: "emphasis", children: [] };
  }
  function cr() {
    return { type: "heading", depth: 0, children: [] };
  }
  function Gt() {
    return { type: "break" };
  }
  function In() {
    return { type: "html", value: "" };
  }
  function fr() {
    return { type: "image", title: null, url: "", alt: null };
  }
  function wn() {
    return { type: "link", title: null, url: "", children: [] };
  }
  function Ot(_) {
    return {
      type: "list",
      ordered: _.type === "listOrdered",
      start: null,
      spread: _._spread,
      children: [],
    };
  }
  function an(_) {
    return { type: "listItem", spread: _._spread, checked: null, children: [] };
  }
  function dr() {
    return { type: "paragraph", children: [] };
  }
  function Ar() {
    return { type: "strong", children: [] };
  }
  function Or() {
    return { type: "text", value: "" };
  }
  function Ir() {
    return { type: "thematicBreak" };
  }
}
function nr(e) {
  return { line: e.line, column: e.column, offset: e.offset };
}
function _y(e, r) {
  let i = -1;
  for (; ++i < r.length; ) {
    const l = r[i];
    Array.isArray(l) ? _y(e, l) : Gb(e, l);
  }
}
function Gb(e, r) {
  let i;
  for (i in r)
    if (Ny.call(r, i))
      switch (i) {
        case "canContainEols": {
          const l = r[i];
          l && e[i].push(...l);
          break;
        }
        case "transforms": {
          const l = r[i];
          l && e[i].push(...l);
          break;
        }
        case "enter":
        case "exit": {
          const l = r[i];
          l && Object.assign(e[i], l);
          break;
        }
      }
}
function zh(e, r) {
  throw e
    ? new Error(
        "Cannot close `" +
          e.type +
          "` (" +
          co({ start: e.start, end: e.end }) +
          "): a different token (`" +
          r.type +
          "`, " +
          co({ start: r.start, end: r.end }) +
          ") is open",
      )
    : new Error(
        "Cannot close document, a token (`" +
          r.type +
          "`, " +
          co({ start: r.start, end: r.end }) +
          ") is still open",
      );
}
function Xb(e) {
  const r = this;
  r.parser = i;
  function i(l) {
    return Kb(l, {
      ...r.data("settings"),
      ...e,
      extensions: r.data("micromarkExtensions") || [],
      mdastExtensions: r.data("fromMarkdownExtensions") || [],
    });
  }
}
function Zb(e, r) {
  const i = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: e.wrap(e.all(r), !0),
  };
  return (e.patch(r, i), e.applyData(r, i));
}
function Jb(e, r) {
  const i = { type: "element", tagName: "br", properties: {}, children: [] };
  return (
    e.patch(r, i),
    [
      e.applyData(r, i),
      {
        type: "text",
        value: `
`,
      },
    ]
  );
}
function e2(e, r) {
  const i = r.value
      ? r.value +
        `
`
      : "",
    l = {},
    s = r.lang ? r.lang.split(/\s+/) : [];
  s.length > 0 && (l.className = ["language-" + s[0]]);
  let u = {
    type: "element",
    tagName: "code",
    properties: l,
    children: [{ type: "text", value: i }],
  };
  return (
    r.meta && (u.data = { meta: r.meta }),
    e.patch(r, u),
    (u = e.applyData(r, u)),
    (u = { type: "element", tagName: "pre", properties: {}, children: [u] }),
    e.patch(r, u),
    u
  );
}
function t2(e, r) {
  const i = { type: "element", tagName: "del", properties: {}, children: e.all(r) };
  return (e.patch(r, i), e.applyData(r, i));
}
function n2(e, r) {
  const i = { type: "element", tagName: "em", properties: {}, children: e.all(r) };
  return (e.patch(r, i), e.applyData(r, i));
}
function r2(e, r) {
  const i = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-",
    l = String(r.identifier).toUpperCase(),
    s = vi(l.toLowerCase()),
    u = e.footnoteOrder.indexOf(l);
  let c,
    f = e.footnoteCounts.get(l);
  (f === void 0 ? ((f = 0), e.footnoteOrder.push(l), (c = e.footnoteOrder.length)) : (c = u + 1),
    (f += 1),
    e.footnoteCounts.set(l, f));
  const m = {
    type: "element",
    tagName: "a",
    properties: {
      href: "#" + i + "fn-" + s,
      id: i + "fnref-" + s + (f > 1 ? "-" + f : ""),
      dataFootnoteRef: !0,
      ariaDescribedBy: ["footnote-label"],
    },
    children: [{ type: "text", value: String(c) }],
  };
  e.patch(r, m);
  const h = { type: "element", tagName: "sup", properties: {}, children: [m] };
  return (e.patch(r, h), e.applyData(r, h));
}
function i2(e, r) {
  const i = { type: "element", tagName: "h" + r.depth, properties: {}, children: e.all(r) };
  return (e.patch(r, i), e.applyData(r, i));
}
function o2(e, r) {
  if (e.options.allowDangerousHtml) {
    const i = { type: "raw", value: r.value };
    return (e.patch(r, i), e.applyData(r, i));
  }
}
function Ly(e, r) {
  const i = r.referenceType;
  let l = "]";
  if (
    (i === "collapsed" ? (l += "[]") : i === "full" && (l += "[" + (r.label || r.identifier) + "]"),
    r.type === "imageReference")
  )
    return [{ type: "text", value: "![" + r.alt + l }];
  const s = e.all(r),
    u = s[0];
  u && u.type === "text" ? (u.value = "[" + u.value) : s.unshift({ type: "text", value: "[" });
  const c = s[s.length - 1];
  return (c && c.type === "text" ? (c.value += l) : s.push({ type: "text", value: l }), s);
}
function l2(e, r) {
  const i = String(r.identifier).toUpperCase(),
    l = e.definitionById.get(i);
  if (!l) return Ly(e, r);
  const s = { src: vi(l.url || ""), alt: r.alt };
  l.title !== null && l.title !== void 0 && (s.title = l.title);
  const u = { type: "element", tagName: "img", properties: s, children: [] };
  return (e.patch(r, u), e.applyData(r, u));
}
function s2(e, r) {
  const i = { src: vi(r.url) };
  (r.alt !== null && r.alt !== void 0 && (i.alt = r.alt),
    r.title !== null && r.title !== void 0 && (i.title = r.title));
  const l = { type: "element", tagName: "img", properties: i, children: [] };
  return (e.patch(r, l), e.applyData(r, l));
}
function a2(e, r) {
  const i = { type: "text", value: r.value.replace(/\r?\n|\r/g, " ") };
  e.patch(r, i);
  const l = { type: "element", tagName: "code", properties: {}, children: [i] };
  return (e.patch(r, l), e.applyData(r, l));
}
function u2(e, r) {
  const i = String(r.identifier).toUpperCase(),
    l = e.definitionById.get(i);
  if (!l) return Ly(e, r);
  const s = { href: vi(l.url || "") };
  l.title !== null && l.title !== void 0 && (s.title = l.title);
  const u = { type: "element", tagName: "a", properties: s, children: e.all(r) };
  return (e.patch(r, u), e.applyData(r, u));
}
function c2(e, r) {
  const i = { href: vi(r.url) };
  r.title !== null && r.title !== void 0 && (i.title = r.title);
  const l = { type: "element", tagName: "a", properties: i, children: e.all(r) };
  return (e.patch(r, l), e.applyData(r, l));
}
function f2(e, r, i) {
  const l = e.all(r),
    s = i ? d2(i) : Ay(r),
    u = {},
    c = [];
  if (typeof r.checked == "boolean") {
    const g = l[0];
    let y;
    (g && g.type === "element" && g.tagName === "p"
      ? (y = g)
      : ((y = { type: "element", tagName: "p", properties: {}, children: [] }), l.unshift(y)),
      y.children.length > 0 && y.children.unshift({ type: "text", value: " " }),
      y.children.unshift({
        type: "element",
        tagName: "input",
        properties: { type: "checkbox", checked: r.checked, disabled: !0 },
        children: [],
      }),
      (u.className = ["task-list-item"]));
  }
  let f = -1;
  for (; ++f < l.length; ) {
    const g = l[f];
    ((s || f !== 0 || g.type !== "element" || g.tagName !== "p") &&
      c.push({
        type: "text",
        value: `
`,
      }),
      g.type === "element" && g.tagName === "p" && !s ? c.push(...g.children) : c.push(g));
  }
  const m = l[l.length - 1];
  m &&
    (s || m.type !== "element" || m.tagName !== "p") &&
    c.push({
      type: "text",
      value: `
`,
    });
  const h = { type: "element", tagName: "li", properties: u, children: c };
  return (e.patch(r, h), e.applyData(r, h));
}
function d2(e) {
  let r = !1;
  if (e.type === "list") {
    r = e.spread || !1;
    const i = e.children;
    let l = -1;
    for (; !r && ++l < i.length; ) r = Ay(i[l]);
  }
  return r;
}
function Ay(e) {
  const r = e.spread;
  return r ?? e.children.length > 1;
}
function p2(e, r) {
  const i = {},
    l = e.all(r);
  let s = -1;
  for (typeof r.start == "number" && r.start !== 1 && (i.start = r.start); ++s < l.length; ) {
    const c = l[s];
    if (
      c.type === "element" &&
      c.tagName === "li" &&
      c.properties &&
      Array.isArray(c.properties.className) &&
      c.properties.className.includes("task-list-item")
    ) {
      i.className = ["contains-task-list"];
      break;
    }
  }
  const u = {
    type: "element",
    tagName: r.ordered ? "ol" : "ul",
    properties: i,
    children: e.wrap(l, !0),
  };
  return (e.patch(r, u), e.applyData(r, u));
}
function h2(e, r) {
  const i = { type: "element", tagName: "p", properties: {}, children: e.all(r) };
  return (e.patch(r, i), e.applyData(r, i));
}
function m2(e, r) {
  const i = { type: "root", children: e.wrap(e.all(r)) };
  return (e.patch(r, i), e.applyData(r, i));
}
function g2(e, r) {
  const i = { type: "element", tagName: "strong", properties: {}, children: e.all(r) };
  return (e.patch(r, i), e.applyData(r, i));
}
function y2(e, r) {
  const i = e.all(r),
    l = i.shift(),
    s = [];
  if (l) {
    const c = { type: "element", tagName: "thead", properties: {}, children: e.wrap([l], !0) };
    (e.patch(r.children[0], c), s.push(c));
  }
  if (i.length > 0) {
    const c = { type: "element", tagName: "tbody", properties: {}, children: e.wrap(i, !0) },
      f = kc(r.children[1]),
      m = dy(r.children[r.children.length - 1]);
    (f && m && (c.position = { start: f, end: m }), s.push(c));
  }
  const u = { type: "element", tagName: "table", properties: {}, children: e.wrap(s, !0) };
  return (e.patch(r, u), e.applyData(r, u));
}
function v2(e, r, i) {
  const l = i ? i.children : void 0,
    u = (l ? l.indexOf(r) : 1) === 0 ? "th" : "td",
    c = i && i.type === "table" ? i.align : void 0,
    f = c ? c.length : r.children.length;
  let m = -1;
  const h = [];
  for (; ++m < f; ) {
    const y = r.children[m],
      x = {},
      v = c ? c[m] : void 0;
    v && (x.align = v);
    let R = { type: "element", tagName: u, properties: x, children: [] };
    (y && ((R.children = e.all(y)), e.patch(y, R), (R = e.applyData(y, R))), h.push(R));
  }
  const g = { type: "element", tagName: "tr", properties: {}, children: e.wrap(h, !0) };
  return (e.patch(r, g), e.applyData(r, g));
}
function x2(e, r) {
  const i = { type: "element", tagName: "td", properties: {}, children: e.all(r) };
  return (e.patch(r, i), e.applyData(r, i));
}
const Fh = 9,
  Bh = 32;
function w2(e) {
  const r = String(e),
    i = /\r?\n|\r/g;
  let l = i.exec(r),
    s = 0;
  const u = [];
  for (; l; )
    (u.push(Uh(r.slice(s, l.index), s > 0, !0), l[0]),
      (s = l.index + l[0].length),
      (l = i.exec(r)));
  return (u.push(Uh(r.slice(s), s > 0, !1)), u.join(""));
}
function Uh(e, r, i) {
  let l = 0,
    s = e.length;
  if (r) {
    let u = e.codePointAt(l);
    for (; u === Fh || u === Bh; ) (l++, (u = e.codePointAt(l)));
  }
  if (i) {
    let u = e.codePointAt(s - 1);
    for (; u === Fh || u === Bh; ) (s--, (u = e.codePointAt(s - 1)));
  }
  return s > l ? e.slice(l, s) : "";
}
function S2(e, r) {
  const i = { type: "text", value: w2(String(r.value)) };
  return (e.patch(r, i), e.applyData(r, i));
}
function k2(e, r) {
  const i = { type: "element", tagName: "hr", properties: {}, children: [] };
  return (e.patch(r, i), e.applyData(r, i));
}
const C2 = {
  blockquote: Zb,
  break: Jb,
  code: e2,
  delete: t2,
  emphasis: n2,
  footnoteReference: r2,
  heading: i2,
  html: o2,
  imageReference: l2,
  image: s2,
  inlineCode: a2,
  linkReference: u2,
  link: c2,
  listItem: f2,
  list: p2,
  paragraph: h2,
  root: m2,
  strong: g2,
  table: y2,
  tableCell: x2,
  tableRow: v2,
  text: S2,
  thematicBreak: k2,
  toml: Dl,
  yaml: Dl,
  definition: Dl,
  footnoteDefinition: Dl,
};
function Dl() {}
const Oy = -1,
  ms = 0,
  po = 1,
  Xl = 2,
  Nc = 3,
  _c = 4,
  Lc = 5,
  Ac = 6,
  Iy = 7,
  My = 8,
  Vh = typeof self == "object" ? self : globalThis,
  E2 = (e, r) => {
    const i = (s, u) => (e.set(u, s), s),
      l = (s) => {
        if (e.has(s)) return e.get(s);
        const [u, c] = r[s];
        switch (u) {
          case ms:
          case Oy:
            return i(c, s);
          case po: {
            const f = i([], s);
            for (const m of c) f.push(l(m));
            return f;
          }
          case Xl: {
            const f = i({}, s);
            for (const [m, h] of c) f[l(m)] = l(h);
            return f;
          }
          case Nc:
            return i(new Date(c), s);
          case _c: {
            const { source: f, flags: m } = c;
            return i(new RegExp(f, m), s);
          }
          case Lc: {
            const f = i(new Map(), s);
            for (const [m, h] of c) f.set(l(m), l(h));
            return f;
          }
          case Ac: {
            const f = i(new Set(), s);
            for (const m of c) f.add(l(m));
            return f;
          }
          case Iy: {
            const { name: f, message: m } = c;
            return i(new Vh[f](m), s);
          }
          case My:
            return i(BigInt(c), s);
          case "BigInt":
            return i(Object(BigInt(c)), s);
          case "ArrayBuffer":
            return i(new Uint8Array(c).buffer, c);
          case "DataView": {
            const { buffer: f } = new Uint8Array(c);
            return i(new DataView(f), c);
          }
        }
        return i(new Vh[u](c), s);
      };
    return l;
  },
  Hh = (e) => E2(new Map(), e)(0),
  li = "",
  { toString: b2 } = {},
  { keys: P2 } = Object,
  so = (e) => {
    const r = typeof e;
    if (r !== "object" || !e) return [ms, r];
    const i = b2.call(e).slice(8, -1);
    switch (i) {
      case "Array":
        return [po, li];
      case "Object":
        return [Xl, li];
      case "Date":
        return [Nc, li];
      case "RegExp":
        return [_c, li];
      case "Map":
        return [Lc, li];
      case "Set":
        return [Ac, li];
      case "DataView":
        return [po, i];
    }
    return i.includes("Array") ? [po, i] : i.includes("Error") ? [Iy, i] : [Xl, i];
  },
  jl = ([e, r]) => e === ms && (r === "function" || r === "symbol"),
  T2 = (e, r, i, l) => {
    const s = (c, f) => {
        const m = l.push(c) - 1;
        return (i.set(f, m), m);
      },
      u = (c) => {
        if (i.has(c)) return i.get(c);
        let [f, m] = so(c);
        switch (f) {
          case ms: {
            let g = c;
            switch (m) {
              case "bigint":
                ((f = My), (g = c.toString()));
                break;
              case "function":
              case "symbol":
                if (e) throw new TypeError("unable to serialize " + m);
                g = null;
                break;
              case "undefined":
                return s([Oy], c);
            }
            return s([f, g], c);
          }
          case po: {
            if (m) {
              let x = c;
              return (
                m === "DataView"
                  ? (x = new Uint8Array(c.buffer))
                  : m === "ArrayBuffer" && (x = new Uint8Array(c)),
                s([m, [...x]], c)
              );
            }
            const g = [],
              y = s([f, g], c);
            for (const x of c) g.push(u(x));
            return y;
          }
          case Xl: {
            if (m)
              switch (m) {
                case "BigInt":
                  return s([m, c.toString()], c);
                case "Boolean":
                case "Number":
                case "String":
                  return s([m, c.valueOf()], c);
              }
            if (r && "toJSON" in c) return u(c.toJSON());
            const g = [],
              y = s([f, g], c);
            for (const x of P2(c)) (e || !jl(so(c[x]))) && g.push([u(x), u(c[x])]);
            return y;
          }
          case Nc:
            return s([f, c.toISOString()], c);
          case _c: {
            const { source: g, flags: y } = c;
            return s([f, { source: g, flags: y }], c);
          }
          case Lc: {
            const g = [],
              y = s([f, g], c);
            for (const [x, v] of c) (e || !(jl(so(x)) || jl(so(v)))) && g.push([u(x), u(v)]);
            return y;
          }
          case Ac: {
            const g = [],
              y = s([f, g], c);
            for (const x of c) (e || !jl(so(x))) && g.push(u(x));
            return y;
          }
        }
        const { message: h } = c;
        return s([f, { name: m, message: h }], c);
      };
    return u;
  },
  $h = (e, { json: r, lossy: i } = {}) => {
    const l = [];
    return (T2(!(r || i), !!r, new Map(), l)(e), l);
  },
  Zl =
    typeof structuredClone == "function"
      ? (e, r) => (r && ("json" in r || "lossy" in r) ? Hh($h(e, r)) : structuredClone(e))
      : (e, r) => Hh($h(e, r));
function R2(e, r) {
  const i = [{ type: "text", value: "↩" }];
  return (
    r > 1 &&
      i.push({
        type: "element",
        tagName: "sup",
        properties: {},
        children: [{ type: "text", value: String(r) }],
      }),
    i
  );
}
function N2(e, r) {
  return "Back to reference " + (e + 1) + (r > 1 ? "-" + r : "");
}
function _2(e) {
  const r = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-",
    i = e.options.footnoteBackContent || R2,
    l = e.options.footnoteBackLabel || N2,
    s = e.options.footnoteLabel || "Footnotes",
    u = e.options.footnoteLabelTagName || "h2",
    c = e.options.footnoteLabelProperties || { className: ["sr-only"] },
    f = [];
  let m = -1;
  for (; ++m < e.footnoteOrder.length; ) {
    const h = e.footnoteById.get(e.footnoteOrder[m]);
    if (!h) continue;
    const g = e.all(h),
      y = String(h.identifier).toUpperCase(),
      x = vi(y.toLowerCase());
    let v = 0;
    const R = [],
      C = e.footnoteCounts.get(y);
    for (; C !== void 0 && ++v <= C; ) {
      R.length > 0 && R.push({ type: "text", value: " " });
      let j = typeof i == "string" ? i : i(m, v);
      (typeof j == "string" && (j = { type: "text", value: j }),
        R.push({
          type: "element",
          tagName: "a",
          properties: {
            href: "#" + r + "fnref-" + x + (v > 1 ? "-" + v : ""),
            dataFootnoteBackref: "",
            ariaLabel: typeof l == "string" ? l : l(m, v),
            className: ["data-footnote-backref"],
          },
          children: Array.isArray(j) ? j : [j],
        }));
    }
    const b = g[g.length - 1];
    if (b && b.type === "element" && b.tagName === "p") {
      const j = b.children[b.children.length - 1];
      (j && j.type === "text" ? (j.value += " ") : b.children.push({ type: "text", value: " " }),
        b.children.push(...R));
    } else g.push(...R);
    const N = {
      type: "element",
      tagName: "li",
      properties: { id: r + "fn-" + x },
      children: e.wrap(g, !0),
    };
    (e.patch(h, N), f.push(N));
  }
  if (f.length !== 0)
    return {
      type: "element",
      tagName: "section",
      properties: { dataFootnotes: !0, className: ["footnotes"] },
      children: [
        {
          type: "element",
          tagName: u,
          properties: { ...Zl(c), id: "footnote-label" },
          children: [{ type: "text", value: s }],
        },
        {
          type: "text",
          value: `
`,
        },
        { type: "element", tagName: "ol", properties: {}, children: e.wrap(f, !0) },
        {
          type: "text",
          value: `
`,
        },
      ],
    };
}
const Dy = function (e) {
  if (e == null) return I2;
  if (typeof e == "function") return gs(e);
  if (typeof e == "object") return Array.isArray(e) ? L2(e) : A2(e);
  if (typeof e == "string") return O2(e);
  throw new Error("Expected function, string, or object as test");
};
function L2(e) {
  const r = [];
  let i = -1;
  for (; ++i < e.length; ) r[i] = Dy(e[i]);
  return gs(l);
  function l(...s) {
    let u = -1;
    for (; ++u < r.length; ) if (r[u].apply(this, s)) return !0;
    return !1;
  }
}
function A2(e) {
  const r = e;
  return gs(i);
  function i(l) {
    const s = l;
    let u;
    for (u in e) if (s[u] !== r[u]) return !1;
    return !0;
  }
}
function O2(e) {
  return gs(r);
  function r(i) {
    return i && i.type === e;
  }
}
function gs(e) {
  return r;
  function r(i, l, s) {
    return !!(M2(i) && e.call(this, i, typeof l == "number" ? l : void 0, s || void 0));
  }
}
function I2() {
  return !0;
}
function M2(e) {
  return e !== null && typeof e == "object" && "type" in e;
}
const jy = [],
  D2 = !0,
  Wh = !1,
  j2 = "skip";
function z2(e, r, i, l) {
  let s;
  typeof r == "function" && typeof i != "function" ? ((l = i), (i = r)) : (s = r);
  const u = Dy(s),
    c = l ? -1 : 1;
  f(e, void 0, [])();
  function f(m, h, g) {
    const y = m && typeof m == "object" ? m : {};
    if (typeof y.type == "string") {
      const v =
        typeof y.tagName == "string" ? y.tagName : typeof y.name == "string" ? y.name : void 0;
      Object.defineProperty(x, "name", {
        value: "node (" + (m.type + (v ? "<" + v + ">" : "")) + ")",
      });
    }
    return x;
    function x() {
      let v = jy,
        R,
        C,
        b;
      if ((!r || u(m, h, g[g.length - 1] || void 0)) && ((v = F2(i(m, g))), v[0] === Wh)) return v;
      if ("children" in m && m.children) {
        const N = m;
        if (N.children && v[0] !== j2)
          for (
            C = (l ? N.children.length : -1) + c, b = g.concat(N);
            C > -1 && C < N.children.length;
          ) {
            const j = N.children[C];
            if (((R = f(j, C, b)()), R[0] === Wh)) return R;
            C = typeof R[1] == "number" ? R[1] : C + c;
          }
      }
      return v;
    }
  }
}
function F2(e) {
  return Array.isArray(e) ? e : typeof e == "number" ? [D2, e] : e == null ? jy : [e];
}
function zy(e, r, i, l) {
  let s, u, c;
  (typeof r == "function" && typeof i != "function"
    ? ((u = void 0), (c = r), (s = i))
    : ((u = r), (c = i), (s = l)),
    z2(e, u, f, s));
  function f(m, h) {
    const g = h[h.length - 1],
      y = g ? g.children.indexOf(m) : void 0;
    return c(m, y, g);
  }
}
const Gu = {}.hasOwnProperty,
  B2 = {};
function U2(e, r) {
  const i = r || B2,
    l = new Map(),
    s = new Map(),
    u = new Map(),
    c = { ...C2, ...i.handlers },
    f = {
      all: h,
      applyData: H2,
      definitionById: l,
      footnoteById: s,
      footnoteCounts: u,
      footnoteOrder: [],
      handlers: c,
      one: m,
      options: i,
      patch: V2,
      wrap: W2,
    };
  return (
    zy(e, function (g) {
      if (g.type === "definition" || g.type === "footnoteDefinition") {
        const y = g.type === "definition" ? l : s,
          x = String(g.identifier).toUpperCase();
        y.has(x) || y.set(x, g);
      }
    }),
    f
  );
  function m(g, y) {
    const x = g.type,
      v = f.handlers[x];
    if (Gu.call(f.handlers, x) && v) return v(f, g, y);
    if (f.options.passThrough && f.options.passThrough.includes(x)) {
      if ("children" in g) {
        const { children: C, ...b } = g,
          N = Zl(b);
        return ((N.children = f.all(g)), N);
      }
      return Zl(g);
    }
    return (f.options.unknownHandler || $2)(f, g, y);
  }
  function h(g) {
    const y = [];
    if ("children" in g) {
      const x = g.children;
      let v = -1;
      for (; ++v < x.length; ) {
        const R = f.one(x[v], g);
        if (R) {
          if (
            v &&
            x[v - 1].type === "break" &&
            (!Array.isArray(R) && R.type === "text" && (R.value = Qh(R.value)),
            !Array.isArray(R) && R.type === "element")
          ) {
            const C = R.children[0];
            C && C.type === "text" && (C.value = Qh(C.value));
          }
          Array.isArray(R) ? y.push(...R) : y.push(R);
        }
      }
    }
    return y;
  }
}
function V2(e, r) {
  e.position && (r.position = bC(e));
}
function H2(e, r) {
  let i = r;
  if (e && e.data) {
    const l = e.data.hName,
      s = e.data.hChildren,
      u = e.data.hProperties;
    if (typeof l == "string")
      if (i.type === "element") i.tagName = l;
      else {
        const c = "children" in i ? i.children : [i];
        i = { type: "element", tagName: l, properties: {}, children: c };
      }
    (i.type === "element" && u && Object.assign(i.properties, Zl(u)),
      "children" in i && i.children && s !== null && s !== void 0 && (i.children = s));
  }
  return i;
}
function $2(e, r) {
  const i = r.data || {},
    l =
      "value" in r && !(Gu.call(i, "hProperties") || Gu.call(i, "hChildren"))
        ? { type: "text", value: r.value }
        : { type: "element", tagName: "div", properties: {}, children: e.all(r) };
  return (e.patch(r, l), e.applyData(r, l));
}
function W2(e, r) {
  const i = [];
  let l = -1;
  for (
    r &&
    i.push({
      type: "text",
      value: `
`,
    });
    ++l < e.length;
  )
    (l &&
      i.push({
        type: "text",
        value: `
`,
      }),
      i.push(e[l]));
  return (
    r &&
      e.length > 0 &&
      i.push({
        type: "text",
        value: `
`,
      }),
    i
  );
}
function Qh(e) {
  let r = 0,
    i = e.charCodeAt(r);
  for (; i === 9 || i === 32; ) (r++, (i = e.charCodeAt(r)));
  return e.slice(r);
}
function qh(e, r) {
  const i = U2(e, r),
    l = i.one(e, void 0),
    s = _2(i),
    u = Array.isArray(l) ? { type: "root", children: l } : l || { type: "root", children: [] };
  return (
    s &&
      u.children.push(
        {
          type: "text",
          value: `
`,
        },
        s,
      ),
    u
  );
}
function Q2(e, r) {
  return e && "run" in e
    ? async function (i, l) {
        const s = qh(i, { file: l, ...r });
        await e.run(s, l);
      }
    : function (i, l) {
        return qh(i, { file: l, ...(e || r) });
      };
}
function Kh(e) {
  if (e) throw e;
}
var xu, Yh;
function q2() {
  if (Yh) return xu;
  Yh = 1;
  var e = Object.prototype.hasOwnProperty,
    r = Object.prototype.toString,
    i = Object.defineProperty,
    l = Object.getOwnPropertyDescriptor,
    s = function (h) {
      return typeof Array.isArray == "function" ? Array.isArray(h) : r.call(h) === "[object Array]";
    },
    u = function (h) {
      if (!h || r.call(h) !== "[object Object]") return !1;
      var g = e.call(h, "constructor"),
        y =
          h.constructor &&
          h.constructor.prototype &&
          e.call(h.constructor.prototype, "isPrototypeOf");
      if (h.constructor && !g && !y) return !1;
      var x;
      for (x in h);
      return typeof x > "u" || e.call(h, x);
    },
    c = function (h, g) {
      i && g.name === "__proto__"
        ? i(h, g.name, { enumerable: !0, configurable: !0, value: g.newValue, writable: !0 })
        : (h[g.name] = g.newValue);
    },
    f = function (h, g) {
      if (g === "__proto__")
        if (e.call(h, g)) {
          if (l) return l(h, g).value;
        } else return;
      return h[g];
    };
  return (
    (xu = function m() {
      var h,
        g,
        y,
        x,
        v,
        R,
        C = arguments[0],
        b = 1,
        N = arguments.length,
        j = !1;
      for (
        typeof C == "boolean" && ((j = C), (C = arguments[1] || {}), (b = 2)),
          (C == null || (typeof C != "object" && typeof C != "function")) && (C = {});
        b < N;
        ++b
      )
        if (((h = arguments[b]), h != null))
          for (g in h)
            ((y = f(C, g)),
              (x = f(h, g)),
              C !== x &&
                (j && x && (u(x) || (v = s(x)))
                  ? (v ? ((v = !1), (R = y && s(y) ? y : [])) : (R = y && u(y) ? y : {}),
                    c(C, { name: g, newValue: m(j, R, x) }))
                  : typeof x < "u" && c(C, { name: g, newValue: x })));
      return C;
    }),
    xu
  );
}
var K2 = q2();
const wu = Jl(K2);
function Xu(e) {
  if (typeof e != "object" || e === null) return !1;
  const r = Object.getPrototypeOf(e);
  return (
    (r === null || r === Object.prototype || Object.getPrototypeOf(r) === null) &&
    !(Symbol.toStringTag in e) &&
    !(Symbol.iterator in e)
  );
}
function Y2() {
  const e = [],
    r = { run: i, use: l };
  return r;
  function i(...s) {
    let u = -1;
    const c = s.pop();
    if (typeof c != "function") throw new TypeError("Expected function as last argument, not " + c);
    f(null, ...s);
    function f(m, ...h) {
      const g = e[++u];
      let y = -1;
      if (m) {
        c(m);
        return;
      }
      for (; ++y < s.length; ) (h[y] === null || h[y] === void 0) && (h[y] = s[y]);
      ((s = h), g ? G2(g, f)(...h) : c(null, ...h));
    }
  }
  function l(s) {
    if (typeof s != "function")
      throw new TypeError("Expected `middelware` to be a function, not " + s);
    return (e.push(s), r);
  }
}
function G2(e, r) {
  let i;
  return l;
  function l(...c) {
    const f = e.length > c.length;
    let m;
    f && c.push(s);
    try {
      m = e.apply(this, c);
    } catch (h) {
      const g = h;
      if (f && i) throw g;
      return s(g);
    }
    f ||
      (m && m.then && typeof m.then == "function"
        ? m.then(u, s)
        : m instanceof Error
          ? s(m)
          : u(m));
  }
  function s(c, ...f) {
    i || ((i = !0), r(c, ...f));
  }
  function u(c) {
    s(null, c);
  }
}
const hn = { basename: X2, dirname: Z2, extname: J2, join: eP, sep: "/" };
function X2(e, r) {
  if (r !== void 0 && typeof r != "string") throw new TypeError('"ext" argument must be a string');
  ko(e);
  let i = 0,
    l = -1,
    s = e.length,
    u;
  if (r === void 0 || r.length === 0 || r.length > e.length) {
    for (; s--; )
      if (e.codePointAt(s) === 47) {
        if (u) {
          i = s + 1;
          break;
        }
      } else l < 0 && ((u = !0), (l = s + 1));
    return l < 0 ? "" : e.slice(i, l);
  }
  if (r === e) return "";
  let c = -1,
    f = r.length - 1;
  for (; s--; )
    if (e.codePointAt(s) === 47) {
      if (u) {
        i = s + 1;
        break;
      }
    } else
      (c < 0 && ((u = !0), (c = s + 1)),
        f > -1 &&
          (e.codePointAt(s) === r.codePointAt(f--) ? f < 0 && (l = s) : ((f = -1), (l = c))));
  return (i === l ? (l = c) : l < 0 && (l = e.length), e.slice(i, l));
}
function Z2(e) {
  if ((ko(e), e.length === 0)) return ".";
  let r = -1,
    i = e.length,
    l;
  for (; --i; )
    if (e.codePointAt(i) === 47) {
      if (l) {
        r = i;
        break;
      }
    } else l || (l = !0);
  return r < 0
    ? e.codePointAt(0) === 47
      ? "/"
      : "."
    : r === 1 && e.codePointAt(0) === 47
      ? "//"
      : e.slice(0, r);
}
function J2(e) {
  ko(e);
  let r = e.length,
    i = -1,
    l = 0,
    s = -1,
    u = 0,
    c;
  for (; r--; ) {
    const f = e.codePointAt(r);
    if (f === 47) {
      if (c) {
        l = r + 1;
        break;
      }
      continue;
    }
    (i < 0 && ((c = !0), (i = r + 1)),
      f === 46 ? (s < 0 ? (s = r) : u !== 1 && (u = 1)) : s > -1 && (u = -1));
  }
  return s < 0 || i < 0 || u === 0 || (u === 1 && s === i - 1 && s === l + 1) ? "" : e.slice(s, i);
}
function eP(...e) {
  let r = -1,
    i;
  for (; ++r < e.length; ) (ko(e[r]), e[r] && (i = i === void 0 ? e[r] : i + "/" + e[r]));
  return i === void 0 ? "." : tP(i);
}
function tP(e) {
  ko(e);
  const r = e.codePointAt(0) === 47;
  let i = nP(e, !r);
  return (
    i.length === 0 && !r && (i = "."),
    i.length > 0 && e.codePointAt(e.length - 1) === 47 && (i += "/"),
    r ? "/" + i : i
  );
}
function nP(e, r) {
  let i = "",
    l = 0,
    s = -1,
    u = 0,
    c = -1,
    f,
    m;
  for (; ++c <= e.length; ) {
    if (c < e.length) f = e.codePointAt(c);
    else {
      if (f === 47) break;
      f = 47;
    }
    if (f === 47) {
      if (!(s === c - 1 || u === 1))
        if (s !== c - 1 && u === 2) {
          if (
            i.length < 2 ||
            l !== 2 ||
            i.codePointAt(i.length - 1) !== 46 ||
            i.codePointAt(i.length - 2) !== 46
          ) {
            if (i.length > 2) {
              if (((m = i.lastIndexOf("/")), m !== i.length - 1)) {
                (m < 0
                  ? ((i = ""), (l = 0))
                  : ((i = i.slice(0, m)), (l = i.length - 1 - i.lastIndexOf("/"))),
                  (s = c),
                  (u = 0));
                continue;
              }
            } else if (i.length > 0) {
              ((i = ""), (l = 0), (s = c), (u = 0));
              continue;
            }
          }
          r && ((i = i.length > 0 ? i + "/.." : ".."), (l = 2));
        } else
          (i.length > 0 ? (i += "/" + e.slice(s + 1, c)) : (i = e.slice(s + 1, c)),
            (l = c - s - 1));
      ((s = c), (u = 0));
    } else f === 46 && u > -1 ? u++ : (u = -1);
  }
  return i;
}
function ko(e) {
  if (typeof e != "string")
    throw new TypeError("Path must be a string. Received " + JSON.stringify(e));
}
const rP = { cwd: iP };
function iP() {
  return "/";
}
function Zu(e) {
  return !!(
    e !== null &&
    typeof e == "object" &&
    "href" in e &&
    e.href &&
    "protocol" in e &&
    e.protocol &&
    e.auth === void 0
  );
}
function oP(e) {
  if (typeof e == "string") e = new URL(e);
  else if (!Zu(e)) {
    const r = new TypeError(
      'The "path" argument must be of type string or an instance of URL. Received `' + e + "`",
    );
    throw ((r.code = "ERR_INVALID_ARG_TYPE"), r);
  }
  if (e.protocol !== "file:") {
    const r = new TypeError("The URL must be of scheme file");
    throw ((r.code = "ERR_INVALID_URL_SCHEME"), r);
  }
  return lP(e);
}
function lP(e) {
  if (e.hostname !== "") {
    const l = new TypeError('File URL host must be "localhost" or empty on darwin');
    throw ((l.code = "ERR_INVALID_FILE_URL_HOST"), l);
  }
  const r = e.pathname;
  let i = -1;
  for (; ++i < r.length; )
    if (r.codePointAt(i) === 37 && r.codePointAt(i + 1) === 50) {
      const l = r.codePointAt(i + 2);
      if (l === 70 || l === 102) {
        const s = new TypeError("File URL path must not include encoded / characters");
        throw ((s.code = "ERR_INVALID_FILE_URL_PATH"), s);
      }
    }
  return decodeURIComponent(r);
}
const Su = ["history", "path", "basename", "stem", "extname", "dirname"];
class Fy {
  constructor(r) {
    let i;
    (r
      ? Zu(r)
        ? (i = { path: r })
        : typeof r == "string" || sP(r)
          ? (i = { value: r })
          : (i = r)
      : (i = {}),
      (this.cwd = "cwd" in i ? "" : rP.cwd()),
      (this.data = {}),
      (this.history = []),
      (this.messages = []),
      this.value,
      this.map,
      this.result,
      this.stored);
    let l = -1;
    for (; ++l < Su.length; ) {
      const u = Su[l];
      u in i && i[u] !== void 0 && i[u] !== null && (this[u] = u === "history" ? [...i[u]] : i[u]);
    }
    let s;
    for (s in i) Su.includes(s) || (this[s] = i[s]);
  }
  get basename() {
    return typeof this.path == "string" ? hn.basename(this.path) : void 0;
  }
  set basename(r) {
    (Cu(r, "basename"), ku(r, "basename"), (this.path = hn.join(this.dirname || "", r)));
  }
  get dirname() {
    return typeof this.path == "string" ? hn.dirname(this.path) : void 0;
  }
  set dirname(r) {
    (Gh(this.basename, "dirname"), (this.path = hn.join(r || "", this.basename)));
  }
  get extname() {
    return typeof this.path == "string" ? hn.extname(this.path) : void 0;
  }
  set extname(r) {
    if ((ku(r, "extname"), Gh(this.dirname, "extname"), r)) {
      if (r.codePointAt(0) !== 46) throw new Error("`extname` must start with `.`");
      if (r.includes(".", 1)) throw new Error("`extname` cannot contain multiple dots");
    }
    this.path = hn.join(this.dirname, this.stem + (r || ""));
  }
  get path() {
    return this.history[this.history.length - 1];
  }
  set path(r) {
    (Zu(r) && (r = oP(r)), Cu(r, "path"), this.path !== r && this.history.push(r));
  }
  get stem() {
    return typeof this.path == "string" ? hn.basename(this.path, this.extname) : void 0;
  }
  set stem(r) {
    (Cu(r, "stem"),
      ku(r, "stem"),
      (this.path = hn.join(this.dirname || "", r + (this.extname || ""))));
  }
  fail(r, i, l) {
    const s = this.message(r, i, l);
    throw ((s.fatal = !0), s);
  }
  info(r, i, l) {
    const s = this.message(r, i, l);
    return ((s.fatal = void 0), s);
  }
  message(r, i, l) {
    const s = new gt(r, i, l);
    return (
      this.path && ((s.name = this.path + ":" + s.name), (s.file = this.path)),
      (s.fatal = !1),
      this.messages.push(s),
      s
    );
  }
  toString(r) {
    return this.value === void 0
      ? ""
      : typeof this.value == "string"
        ? this.value
        : new TextDecoder(r || void 0).decode(this.value);
  }
}
function ku(e, r) {
  if (e && e.includes(hn.sep))
    throw new Error("`" + r + "` cannot be a path: did not expect `" + hn.sep + "`");
}
function Cu(e, r) {
  if (!e) throw new Error("`" + r + "` cannot be empty");
}
function Gh(e, r) {
  if (!e) throw new Error("Setting `" + r + "` requires `path` to be set too");
}
function sP(e) {
  return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
const aP = function (e) {
    const l = this.constructor.prototype,
      s = l[e],
      u = function () {
        return s.apply(u, arguments);
      };
    return (Object.setPrototypeOf(u, l), u);
  },
  uP = {}.hasOwnProperty;
class Oc extends aP {
  constructor() {
    (super("copy"),
      (this.Compiler = void 0),
      (this.Parser = void 0),
      (this.attachers = []),
      (this.compiler = void 0),
      (this.freezeIndex = -1),
      (this.frozen = void 0),
      (this.namespace = {}),
      (this.parser = void 0),
      (this.transformers = Y2()));
  }
  copy() {
    const r = new Oc();
    let i = -1;
    for (; ++i < this.attachers.length; ) {
      const l = this.attachers[i];
      r.use(...l);
    }
    return (r.data(wu(!0, {}, this.namespace)), r);
  }
  data(r, i) {
    return typeof r == "string"
      ? arguments.length === 2
        ? (Pu("data", this.frozen), (this.namespace[r] = i), this)
        : (uP.call(this.namespace, r) && this.namespace[r]) || void 0
      : r
        ? (Pu("data", this.frozen), (this.namespace = r), this)
        : this.namespace;
  }
  freeze() {
    if (this.frozen) return this;
    const r = this;
    for (; ++this.freezeIndex < this.attachers.length; ) {
      const [i, ...l] = this.attachers[this.freezeIndex];
      if (l[0] === !1) continue;
      l[0] === !0 && (l[0] = void 0);
      const s = i.call(r, ...l);
      typeof s == "function" && this.transformers.use(s);
    }
    return ((this.frozen = !0), (this.freezeIndex = Number.POSITIVE_INFINITY), this);
  }
  parse(r) {
    this.freeze();
    const i = zl(r),
      l = this.parser || this.Parser;
    return (Eu("parse", l), l(String(i), i));
  }
  process(r, i) {
    const l = this;
    return (
      this.freeze(),
      Eu("process", this.parser || this.Parser),
      bu("process", this.compiler || this.Compiler),
      i ? s(void 0, i) : new Promise(s)
    );
    function s(u, c) {
      const f = zl(r),
        m = l.parse(f);
      l.run(m, f, function (g, y, x) {
        if (g || !y || !x) return h(g);
        const v = y,
          R = l.stringify(v, x);
        (dP(R) ? (x.value = R) : (x.result = R), h(g, x));
      });
      function h(g, y) {
        g || !y ? c(g) : u ? u(y) : i(void 0, y);
      }
    }
  }
  processSync(r) {
    let i = !1,
      l;
    return (
      this.freeze(),
      Eu("processSync", this.parser || this.Parser),
      bu("processSync", this.compiler || this.Compiler),
      this.process(r, s),
      Zh("processSync", "process", i),
      l
    );
    function s(u, c) {
      ((i = !0), Kh(u), (l = c));
    }
  }
  run(r, i, l) {
    (Xh(r), this.freeze());
    const s = this.transformers;
    return (
      !l && typeof i == "function" && ((l = i), (i = void 0)),
      l ? u(void 0, l) : new Promise(u)
    );
    function u(c, f) {
      const m = zl(i);
      s.run(r, m, h);
      function h(g, y, x) {
        const v = y || r;
        g ? f(g) : c ? c(v) : l(void 0, v, x);
      }
    }
  }
  runSync(r, i) {
    let l = !1,
      s;
    return (this.run(r, i, u), Zh("runSync", "run", l), s);
    function u(c, f) {
      (Kh(c), (s = f), (l = !0));
    }
  }
  stringify(r, i) {
    this.freeze();
    const l = zl(i),
      s = this.compiler || this.Compiler;
    return (bu("stringify", s), Xh(r), s(r, l));
  }
  use(r, ...i) {
    const l = this.attachers,
      s = this.namespace;
    if ((Pu("use", this.frozen), r != null))
      if (typeof r == "function") m(r, i);
      else if (typeof r == "object") Array.isArray(r) ? f(r) : c(r);
      else throw new TypeError("Expected usable value, not `" + r + "`");
    return this;
    function u(h) {
      if (typeof h == "function") m(h, []);
      else if (typeof h == "object")
        if (Array.isArray(h)) {
          const [g, ...y] = h;
          m(g, y);
        } else c(h);
      else throw new TypeError("Expected usable value, not `" + h + "`");
    }
    function c(h) {
      if (!("plugins" in h) && !("settings" in h))
        throw new Error(
          "Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither",
        );
      (f(h.plugins), h.settings && (s.settings = wu(!0, s.settings, h.settings)));
    }
    function f(h) {
      let g = -1;
      if (h != null)
        if (Array.isArray(h))
          for (; ++g < h.length; ) {
            const y = h[g];
            u(y);
          }
        else throw new TypeError("Expected a list of plugins, not `" + h + "`");
    }
    function m(h, g) {
      let y = -1,
        x = -1;
      for (; ++y < l.length; )
        if (l[y][0] === h) {
          x = y;
          break;
        }
      if (x === -1) l.push([h, ...g]);
      else if (g.length > 0) {
        let [v, ...R] = g;
        const C = l[x][1];
        (Xu(C) && Xu(v) && (v = wu(!0, C, v)), (l[x] = [h, v, ...R]));
      }
    }
  }
}
const cP = new Oc().freeze();
function Eu(e, r) {
  if (typeof r != "function") throw new TypeError("Cannot `" + e + "` without `parser`");
}
function bu(e, r) {
  if (typeof r != "function") throw new TypeError("Cannot `" + e + "` without `compiler`");
}
function Pu(e, r) {
  if (r)
    throw new Error(
      "Cannot call `" +
        e +
        "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.",
    );
}
function Xh(e) {
  if (!Xu(e) || typeof e.type != "string") throw new TypeError("Expected node, got `" + e + "`");
}
function Zh(e, r, i) {
  if (!i) throw new Error("`" + e + "` finished async. Use `" + r + "` instead");
}
function zl(e) {
  return fP(e) ? e : new Fy(e);
}
function fP(e) {
  return !!(e && typeof e == "object" && "message" in e && "messages" in e);
}
function dP(e) {
  return typeof e == "string" || pP(e);
}
function pP(e) {
  return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
const hP = "https://github.com/remarkjs/react-markdown/blob/main/changelog.md",
  Jh = [],
  em = { allowDangerousHtml: !0 },
  mP = /^(https?|ircs?|mailto|xmpp)$/i,
  gP = [
    { from: "astPlugins", id: "remove-buggy-html-in-markdown-parser" },
    { from: "allowDangerousHtml", id: "remove-buggy-html-in-markdown-parser" },
    {
      from: "allowNode",
      id: "replace-allownode-allowedtypes-and-disallowedtypes",
      to: "allowElement",
    },
    {
      from: "allowedTypes",
      id: "replace-allownode-allowedtypes-and-disallowedtypes",
      to: "allowedElements",
    },
    { from: "className", id: "remove-classname" },
    {
      from: "disallowedTypes",
      id: "replace-allownode-allowedtypes-and-disallowedtypes",
      to: "disallowedElements",
    },
    { from: "escapeHtml", id: "remove-buggy-html-in-markdown-parser" },
    { from: "includeElementIndex", id: "#remove-includeelementindex" },
    { from: "includeNodeIndex", id: "change-includenodeindex-to-includeelementindex" },
    { from: "linkTarget", id: "remove-linktarget" },
    { from: "plugins", id: "change-plugins-to-remarkplugins", to: "remarkPlugins" },
    { from: "rawSourcePos", id: "#remove-rawsourcepos" },
    { from: "renderers", id: "change-renderers-to-components", to: "components" },
    { from: "source", id: "change-source-to-children", to: "children" },
    { from: "sourcePos", id: "#remove-sourcepos" },
    { from: "transformImageUri", id: "#add-urltransform", to: "urlTransform" },
    { from: "transformLinkUri", id: "#add-urltransform", to: "urlTransform" },
  ];
function tm(e) {
  const r = yP(e),
    i = vP(e);
  return xP(r.runSync(r.parse(i), i), e);
}
function yP(e) {
  const r = e.rehypePlugins || Jh,
    i = e.remarkPlugins || Jh,
    l = e.remarkRehypeOptions ? { ...e.remarkRehypeOptions, ...em } : em;
  return cP().use(Xb).use(i).use(Q2, l).use(r);
}
function vP(e) {
  const r = e.children || "",
    i = new Fy();
  return (typeof r == "string" && (i.value = r), i);
}
function xP(e, r) {
  const i = r.allowedElements,
    l = r.allowElement,
    s = r.components,
    u = r.disallowedElements,
    c = r.skipHtml,
    f = r.unwrapDisallowed,
    m = r.urlTransform || wP;
  for (const g of gP)
    Object.hasOwn(r, g.from) &&
      ("" + g.from + (g.to ? "use `" + g.to + "` instead" : "remove it") + hP + g.id, void 0);
  return (
    zy(e, h),
    _C(e, {
      Fragment: E.Fragment,
      components: s,
      ignoreInvalidStyle: !0,
      jsx: E.jsx,
      jsxs: E.jsxs,
      passKeys: !0,
      passNode: !0,
    })
  );
  function h(g, y, x) {
    if (g.type === "raw" && x && typeof y == "number")
      return (c ? x.children.splice(y, 1) : (x.children[y] = { type: "text", value: g.value }), y);
    if (g.type === "element") {
      let v;
      for (v in gu)
        if (Object.hasOwn(gu, v) && Object.hasOwn(g.properties, v)) {
          const R = g.properties[v],
            C = gu[v];
          (C === null || C.includes(g.tagName)) && (g.properties[v] = m(String(R || ""), v, g));
        }
    }
    if (g.type === "element") {
      let v = i ? !i.includes(g.tagName) : u ? u.includes(g.tagName) : !1;
      if ((!v && l && typeof y == "number" && (v = !l(g, y, x)), v && x && typeof y == "number"))
        return (
          f && g.children ? x.children.splice(y, 1, ...g.children) : x.children.splice(y, 1),
          y
        );
    }
  }
}
function wP(e) {
  const r = e.indexOf(":"),
    i = e.indexOf("?"),
    l = e.indexOf("#"),
    s = e.indexOf("/");
  return r === -1 ||
    (s !== -1 && r > s) ||
    (i !== -1 && r > i) ||
    (l !== -1 && r > l) ||
    mP.test(e.slice(0, r))
    ? e
    : "";
}
const SP = [
  {
    id: "standing",
    name: "站立",
    viewBox: "0 0 80 200",
    aspect: 0.4,
    d: "M40 8 C44 8 47 11 47 15 C47 19 44 22 40 22 C36 22 33 19 33 15 C33 11 36 8 40 8 Z M40 22 L40 50 M40 30 L22 55 M40 30 L58 55 M40 50 L40 80 M40 80 L28 120 L25 160 M40 80 L52 120 L55 160 M25 160 L20 170 M55 160 L60 170",
  },
  {
    id: "walking",
    name: "行走",
    viewBox: "0 0 100 200",
    aspect: 0.5,
    d: "M50 8 C54 8 57 11 57 15 C57 19 54 22 50 22 C46 22 43 19 43 15 C43 11 46 8 50 8 Z M50 22 L48 50 M48 30 L28 50 M48 30 L68 45 M48 50 L48 80 M48 80 L30 120 L22 160 M48 80 L65 120 L72 160 M22 160 L16 168 M72 160 L78 168",
  },
  {
    id: "sitting",
    name: "坐姿",
    viewBox: "0 0 100 180",
    aspect: 0.56,
    d: "M50 8 C54 8 57 11 57 15 C57 19 54 22 50 22 C46 22 43 19 43 15 C43 11 46 8 50 8 Z M50 22 L50 50 M50 30 L32 52 M50 30 L68 52 M50 50 L50 75 M50 75 L80 78 L82 110 M50 75 L20 78 L18 110 M82 110 L85 115 M18 110 L15 115",
  },
  {
    id: "jumping",
    name: "跳跃",
    viewBox: "0 0 120 200",
    aspect: 0.6,
    d: "M60 5 C64 5 67 8 67 12 C67 16 64 19 60 19 C56 19 53 16 53 12 C53 8 56 5 60 5 Z M60 19 L60 50 M60 28 L35 22 M60 28 L85 22 M60 50 L60 78 M60 78 L35 110 L25 150 M60 78 L85 110 L95 150 M25 150 L20 158 M95 150 L100 158",
  },
  {
    id: "leaning",
    name: "倚靠",
    viewBox: "0 0 100 200",
    aspect: 0.5,
    d: "M55 8 C59 8 62 11 62 15 C62 19 59 22 55 22 C51 22 48 19 48 15 C48 11 51 8 55 8 Z M55 22 L50 50 M52 30 L30 40 M52 30 L72 48 M50 50 L45 80 M45 80 L35 120 L32 160 M45 80 L55 120 L58 160 M32 160 L28 170 M58 160 L62 170",
  },
  {
    id: "couple",
    name: "双人",
    viewBox: "0 0 140 200",
    aspect: 0.7,
    d: "M45 8 C49 8 52 11 52 15 C52 19 49 22 45 22 C41 22 38 19 38 15 C38 11 41 8 45 8 Z M45 22 L45 50 M45 30 L28 50 M45 30 L62 45 M45 50 L45 80 M45 80 L35 120 L32 160 M45 80 L55 120 L58 160 M32 160 L28 168 M58 160 L62 168 M95 8 C99 8 102 11 102 15 C102 19 99 22 95 22 C91 22 88 19 88 15 C88 11 91 8 95 8 Z M95 22 L95 50 M95 30 L78 50 M95 30 L112 50 M95 50 L95 80 M95 80 L85 120 L82 160 M95 80 L105 120 L108 160 M82 160 L78 168 M108 160 L112 168",
  },
  {
    id: "arms-up",
    name: "举手",
    viewBox: "0 0 100 200",
    aspect: 0.5,
    d: "M50 12 C54 12 57 15 57 19 C57 23 54 26 50 26 C46 26 43 23 43 19 C43 15 46 12 50 12 Z M50 26 L50 58 M50 34 L30 10 M50 34 L70 10 M50 58 L50 85 M50 85 L38 125 L35 165 M50 85 L62 125 L65 165 M35 165 L30 175 M65 165 L70 175",
  },
  {
    id: "child",
    name: "小孩",
    viewBox: "0 0 60 130",
    aspect: 0.46,
    d: "M30 6 C33 6 35 8 35 11 C35 14 33 16 30 16 C27 16 25 14 25 11 C25 8 27 6 30 6 Z M30 16 L30 38 M30 22 L18 38 M30 22 L42 38 M30 38 L30 58 M30 58 L22 82 L20 105 M30 58 L38 82 L40 105 M20 105 L17 112 M40 105 L43 112",
  },
];
function Fl(e, r = "#1a1a1a", i = 3) {
  const l = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${e.viewBox}" fill="none" stroke="${r}" stroke-width="${i}" stroke-linecap="round" stroke-linejoin="round"><path d="${e.d.trim()}" /></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(l);
}
const kP = ["#1a1a1a", "#ffffff", "#ef4444", "#3b82f6", "#22c55e", "#eab308"],
  CP = (() => {
    if (typeof document !== "undefined") {
      const e = document.querySelector('meta[name="api-base"]'),
        r = e && e.getAttribute("content");
      if (r != null && String(r).trim() !== "") return String(r).trim().replace(/\/$/, "");
    }
    return typeof location !== "undefined" &&
      (location.hostname === "localhost" || location.hostname === "127.0.0.1") &&
      location.port === "5050"
      ? ""
      : "http://127.0.0.1:5050";
  })();
function EP() {
  const [e, r] = S.useState(1),
    [i, l] = S.useState(null),
    [s, u] = S.useState(!1),
    [c, f] = S.useState([]),
    [m, h] = S.useState(null),
    [g, y] = S.useState(1),
    [x, v] = S.useState("#1a1a1a"),
    [R, C] = S.useState(!1),
    [b, N] = S.useState(0.35),
    [j, M] = S.useState(null),
    [F, q] = S.useState(!1),
    [I, K] = S.useState(null),
    [le, ae] = S.useState(!1),
    [ie, Y] = S.useState(null),
    [W, se] = S.useState(null),
    [H, Q] = S.useState(!0),
    [ne, oe] = S.useState(!0),
    U = S.useRef(null),
    J = S.useRef(null),
    k = S.useRef(null),
    A = S.useRef(null),
    $ = S.useRef(null),
    P = S.useRef(null),
    { toast: he } = km(),
    [ke, ge] = S.useState(!1),
    Ee = S.useRef(null),
    Ce = c.find((_) => _.id === m) || null,
    Te = S.useCallback(
      async (_, V) => {
        try {
          if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
            return (
              he({
                title: "无法启动相机",
                description: "浏览器不允许访问摄像头（请使用 HTTPS 或 localhost 打开页面）。",
                variant: "destructive",
              }),
              !1
            );
          let re;
          const We = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
          if (We)
            try {
              re = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment", width: { ideal: 1920 }, height: { ideal: 2560 } },
                audio: !1,
              });
            } catch {
              try {
                re = await navigator.mediaDevices.getUserMedia({
                  video: { width: { ideal: 1920 }, height: { ideal: 1440 } },
                  audio: !1,
                });
              } catch {
                re = await navigator.mediaDevices.getUserMedia({ video: !0, audio: !1 });
              }
            }
          else
            try {
              re = await navigator.mediaDevices.getUserMedia({
                video: { width: { ideal: 1920 }, height: { ideal: 1080 } },
                audio: !1,
              });
            } catch {
              try {
                re = await navigator.mediaDevices.getUserMedia({
                  video: { width: { ideal: 1280 }, height: { ideal: 720 } },
                  audio: !1,
                });
              } catch {
                re = await navigator.mediaDevices.getUserMedia({ video: !0, audio: !1 });
              }
            }
          return ((V.current = re), (_.srcObject = re), await _.play(), !0);
        } catch (re) {
          return (
            he({ title: "无法启动相机", description: re.message, variant: "destructive" }),
            !1
          );
        }
      },
      [he],
    ),
    Le = S.useCallback((_) => {
      _.current && (_.current.getTracks().forEach((V) => V.stop()), (_.current = null));
    }, []),
    Lt = S.useCallback(async () => {
      if (!U.current) {
        he({
          title: "无法启动相机",
          description: "视频元素未就绪，请刷新页面重试。",
          variant: "destructive",
        });
        return;
      }
      (await Te(U.current, k)) && u(!0);
    }, [Te, he]),
    On = S.useCallback(() => {
      const _ = U.current;
      if (!_) return;
      const V = document.createElement("canvas"),
        re = _.videoWidth,
        me = _.videoHeight;
      if (!re || !me) return;
      const ye = re >= me,
        Ne = ye ? (re - me) / 2 : 0,
        rt = ye ? 0 : (me - re) / 2,
        mt = Math.min(re, me);
      ((V.width = mt),
        (V.height = mt),
        V.getContext("2d").drawImage(_, Ne, rt, mt, mt, 0, 0, mt, mt),
        l(V.toDataURL("image/jpeg", 0.92)),
        Le(k),
        u(!1));
    }, [Le]),
    At = S.useCallback(
      (_) => {
        const V = _.target.files?.[0];
        if (!V) return;
        const re = new FileReader();
        ((re.onload = (me) => {
          const ye = me.target?.result;
          if (!ye) return;
          const Ne = new Image();
          ((Ne.onload = () => {
            const rt = Ne.naturalWidth,
              mt = Ne.naturalHeight;
            if (!rt || !mt) return;
            const dt = rt >= mt,
              pt = dt ? (rt - mt) / 2 : 0,
              ht = dt ? 0 : (mt - rt) / 2,
              ft = Math.min(rt, mt),
              bt = document.createElement("canvas");
            ((bt.width = ft),
              (bt.height = ft),
              bt.getContext("2d").drawImage(Ne, pt, ht, ft, ft, 0, 0, ft, ft),
              l(bt.toDataURL("image/jpeg", 0.92)),
              Le(k),
              u(!1));
          }),
            (Ne.src = ye));
        }),
          re.readAsDataURL(V),
          (_.target.value = ""));
      },
      [Le],
    ),
    ur = S.useCallback(() => {
      (l(null), u(!1));
    }, []),
    cr = S.useCallback(
      (_) => {
        const V = { id: g, pose: _, x: 50, y: 50, scale: 1, rotation: 0, color: x };
        (f((re) => [...re, V]), h(g), y((re) => re + 1));
      },
      [g, x],
    ),
    Gt = S.useCallback((_, V) => {
      f((re) => re.map((me) => (me.id === _ ? { ...me, ...V } : me)));
    }, []),
    In = S.useCallback(() => {
      m !== null && (f((_) => _.filter((V) => V.id !== m)), h(null));
    }, [m]),
    fr = S.useCallback(
      (_, V, re) => {
        h(_);
        const me = c.find((ye) => ye.id === _);
        me && (ge(!0), (Ee.current = { figId: _, startX: V, startY: re, figX: me.x, figY: me.y }));
      },
      [c],
    );
  S.useEffect(() => {
    const _ = (Ne, rt) => {
        if (!ke || !Ee.current || !$.current) return;
        const Me = $.current.getBoundingClientRect(),
          { figId: We, startX: it, startY: De, figX: at, figY: Xe } = Ee.current,
          pr = ((Ne - it) / Me.width) * 100,
          hr = ((rt - De) / Me.height) * 100;
        Gt(We, { x: Math.max(0, Math.min(100, at + pr)), y: Math.max(0, Math.min(100, Xe + hr)) });
      },
      V = () => {
        (ge(!1), (Ee.current = null));
      },
      re = (Ne) => _(Ne.clientX, Ne.clientY),
      me = (Ne) => {
        (Ne.preventDefault(), _(Ne.touches[0].clientX, Ne.touches[0].clientY));
      },
      ye = () => V();
    return (
      ke &&
        (window.addEventListener("mousemove", re),
        window.addEventListener("mouseup", V),
        window.addEventListener("touchmove", me, { passive: !1 }),
        window.addEventListener("touchend", ye)),
      () => {
        (window.removeEventListener("mousemove", re),
          window.removeEventListener("mouseup", V),
          window.removeEventListener("touchmove", me),
          window.removeEventListener("touchend", ye));
      }
    );
  }, [ke, Gt]);
  const wn = S.useCallback(() => {
      if (!i) return;
      const _ = document.createElement("canvas"),
        V = new Image();
      ((V.onload = () => {
        ((_.width = V.naturalWidth), (_.height = V.naturalHeight));
        const re = _.getContext("2d");
        if ((re.drawImage(V, 0, 0), c.length === 0)) {
          M(_.toDataURL("image/png"));
          return;
        }
        let me = 0;
        const ye = $.current?.offsetWidth || 360;
        c.forEach((Ne) => {
          const rt = new Image();
          ((rt.onload = () => {
            const Me = _.width / ye,
              We = 60 * Ne.scale,
              it = We * Me,
              De = (We / Ne.pose.aspect) * Me,
              at = (Ne.x / 100) * _.width,
              Xe = (Ne.y / 100) * _.height;
            (re.save(),
              re.translate(at, Xe),
              re.rotate((Ne.rotation * Math.PI) / 180),
              re.drawImage(rt, -it / 2, -De / 2, it, De),
              re.restore(),
              me++,
              me === c.length && M(_.toDataURL("image/png")));
          }),
            (rt.src = Fl(Ne.pose, Ne.color, 3)));
        });
      }),
        (V.src = i));
    }, [i, c]),
    Ot = S.useCallback(
      (_) => {
        (_ === 3 && wn(), _ !== 3 && (Le(A), q(!1)), r(_));
      },
      [wn, Le],
    ),
    an = S.useCallback(async () => {
      if (!J.current) return;
      (await Te(J.current, A)) && q(!0);
    }, [Te]),
    dr = S.useCallback(() => {
      const _ = J.current;
      if (!_) return;
      const V = document.createElement("canvas"),
        re = _.videoWidth,
        me = _.videoHeight;
      if (!re || !me) return;
      const ye = re >= me,
        Ne = ye ? (re - me) / 2 : 0,
        rt = ye ? 0 : (me - re) / 2,
        mt = Math.min(re, me);
      ((V.width = mt),
        (V.height = mt),
        V.getContext("2d").drawImage(_, Ne, rt, mt, mt, 0, 0, mt, mt),
        K(V.toDataURL("image/jpeg", 0.95)));
    }, []),
    Ar = S.useCallback(() => {
      if (!I) return;
      const _ = document.createElement("a");
      ((_.download = `photo_${Date.now()}.jpg`), (_.href = I), _.click());
    }, [I]),
    Or = S.useCallback(() => {
      (Le(k),
        Le(A),
        u(!1),
        q(!1),
        l(null),
        f([]),
        h(null),
        M(null),
        K(null),
        Y(null),
        se(null),
        r(1));
    }, [Le]),
    Ir = S.useCallback(async () => {
      if (!i) return;
      (ae(!0), Y(null), se(null));
      const _ = document.createElement("canvas"),
        V = new Image();
      ((V.onload = async () => {
        ((_.width = V.naturalWidth), (_.height = V.naturalHeight));
        const re = _.getContext("2d");
        re.drawImage(V, 0, 0);
        const me = $.current?.offsetWidth || 360;
        let ye = 0;
        const Ne = c.length,
          rt = async () => {
            const Me = _.toDataURL("image/jpeg", 0.85);
            try {
              const We = await fetch(`${CP}/api/analyze`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ image: Me }),
              });
              const De = await We.text();
              let it;
              try {
                it = De ? JSON.parse(De) : {};
              } catch {
                throw new Error(
                  We.ok
                    ? "服务器返回了非 JSON（请确认分析接口已启动且地址正确）"
                    : `HTTP ${We.status}：响应不是 JSON。若接口在其它端口，请修改代码中的 API 地址。原文：${De.slice(0, 160)}`,
                );
              }
              if (!We.ok) throw new Error(it.error || it.message || `请求失败 (${We.status})`);
              (Y(it.photographer), se(it.subject));
            } catch (We) {
              he({ title: "AI 分析失败", description: We.message, variant: "destructive" });
            } finally {
              ae(!1);
            }
          };
        if (Ne === 0) {
          await rt();
          return;
        }
        c.forEach((Me) => {
          const We = new Image();
          ((We.onload = async () => {
            const it = _.width / me,
              De = 60 * Me.scale,
              at = De * it,
              Xe = (De / Me.pose.aspect) * it,
              pr = (Me.x / 100) * _.width,
              hr = (Me.y / 100) * _.height;
            (re.save(),
              re.translate(pr, hr),
              re.rotate((Me.rotation * Math.PI) / 180),
              re.drawImage(We, -at / 2, -Xe / 2, at, Xe),
              re.restore(),
              ye++,
              ye === Ne && (await rt()));
          }),
            (We.src = Fl(Me.pose, Me.color, 3)));
        });
      }),
        (V.src = i));
    }, [i, c, he]);
  return E.jsxs("div", {
    className: "min-h-screen bg-background flex flex-col",
    children: [
      E.jsx("header", {
        className: "sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-lg",
        "data-testid": "header",
        children: E.jsxs("div", {
          className: "max-w-lg mx-auto px-4 py-3 flex items-center justify-between",
          children: [
            E.jsxs("div", {
              className: "flex items-center gap-2",
              children: [
                E.jsxs("svg", {
                  width: "20",
                  height: "20",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  className: "text-primary",
                  children: [
                    E.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
                    E.jsx("circle", { cx: "12", cy: "10", r: "3" }),
                    E.jsx("path", { d: "M12 13L12 18" }),
                  ],
                }),
                E.jsx("span", { className: "font-semibold text-sm", children: "构图引导" }),
              ],
            }),
            E.jsx("div", {
              className: "flex items-center gap-0",
              "data-testid": "step-indicator",
              children: [1, 2, 3].map((_, V) =>
                E.jsxs(
                  "div",
                  {
                    className: "flex items-center",
                    children: [
                      V > 0 && E.jsx("div", { className: "w-5 h-px bg-border" }),
                      E.jsx("div", {
                        className: `w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${_ === e ? "bg-primary text-primary-foreground" : _ < e ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`,
                        children: _,
                      }),
                    ],
                  },
                  _,
                ),
              ),
            }),
          ],
        }),
      }),
      E.jsxs("main", {
        className: "flex-1 max-w-lg mx-auto w-full px-4 py-4 flex flex-col gap-3",
        children: [
          e === 1 &&
            E.jsxs("div", {
              className: "flex flex-col gap-3",
              "data-testid": "step1",
              children: [
                E.jsxs("div", {
                  children: [
                    E.jsx("h2", { className: "text-base font-bold", children: "拍摄场景" }),
                    E.jsx("p", {
                      className: "text-xs text-muted-foreground mt-0.5",
                      children: "先拍一张景物照片，作为构图的背景",
                    }),
                  ],
                }),
                E.jsx("div", {
                  className:
                    "relative w-full aspect-square rounded-lg overflow-hidden border border-border bg-card",
                  "data-testid": "camera1-area",
                  children: i
                    ? E.jsx("img", {
                        src: i,
                        alt: "Scene",
                        className: "w-full h-full object-cover",
                        "data-testid": "scene-preview",
                      })
                    : E.jsxs(E.Fragment, {
                        children: [
                          E.jsx("video", {
                            ref: U,
                            autoPlay: !0,
                            playsInline: !0,
                            muted: !0,
                            className:
                              "w-full h-full object-cover " +
                              (s ? "relative z-0" : "absolute inset-0 z-0 opacity-0 pointer-events-none"),
                            "data-testid": "camera1-video",
                          }),
                          !s &&
                            E.jsx("div", {
                              className:
                                "absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 text-muted-foreground bg-card",
                              children: [
                                E.jsx(Il, { className: "w-10 h-10 opacity-50" }),
                                E.jsx("span", {
                                  className: "text-sm",
                                  children: "点击下方按钮开启相机或上传",
                                }),
                              ],
                            }),
                          s &&
                            E.jsx("div", {
                              className:
                                "absolute bottom-0 left-0 right-0 z-20 flex justify-center pb-6",
                              children: E.jsx("button", {
                                onClick: On,
                                "data-testid": "btn-shutter",
                                className:
                                  "w-16 h-16 rounded-full border-4 border-white bg-white/20 backdrop-blur-sm flex items-center justify-center active:scale-95 transition-transform shadow-lg",
                                children: E.jsx("div", {
                                  className: "w-12 h-12 rounded-full bg-white",
                                }),
                              }),
                            }),
                        ],
                      }),
                }),
                i
                  ? E.jsxs("div", {
                      className: "flex gap-2 justify-center",
                      "data-testid": "step1-confirm",
                      children: [
                        E.jsxs(Tt, {
                          onClick: ur,
                          variant: "secondary",
                          className: "gap-1.5",
                          "data-testid": "btn-retake",
                          children: [E.jsx(t1, { className: "w-4 h-4" }), " 重拍"],
                        }),
                        E.jsxs(Tt, {
                          onClick: () => Ot(2),
                          className: "gap-1.5",
                          "data-testid": "btn-to-step2",
                          children: ["下一步 ", E.jsx(eh, { className: "w-4 h-4" })],
                        }),
                      ],
                    })
                  : E.jsxs("div", {
                      className: "flex gap-2 justify-center",
                      "data-testid": "step1-actions",
                      children: [
                        !s &&
                          E.jsxs(E.Fragment, {
                            children: [
                              E.jsxs(Tt, {
                                onClick: Lt,
                                "data-testid": "btn-open-camera1",
                                variant: "secondary",
                                className: "gap-1.5",
                                children: [E.jsx(Il, { className: "w-4 h-4" }), " 开启相机"],
                              }),
                              E.jsxs(Tt, {
                                onClick: () => P.current?.click(),
                                "data-testid": "btn-upload",
                                variant: "ghost",
                                className: "gap-1.5",
                                children: [E.jsx(r1, { className: "w-4 h-4" }), " 上传照片"],
                              }),
                            ],
                          }),
                        E.jsx("input", {
                          ref: P,
                          type: "file",
                          accept: "image/*",
                          onChange: At,
                          className: "hidden",
                          "data-testid": "file-input",
                        }),
                      ],
                    }),
              ],
            }),
          e === 2 &&
            E.jsxs("div", {
              className: "flex flex-col gap-3",
              "data-testid": "step2",
              children: [
                E.jsxs("div", {
                  children: [
                    E.jsx("h2", { className: "text-base font-bold", children: "预构图" }),
                    E.jsx("p", {
                      className: "text-xs text-muted-foreground mt-0.5",
                      children: "在照片上放置小人，规划构图",
                    }),
                  ],
                }),
                E.jsx("div", {
                  className: "flex gap-1.5 overflow-x-auto pb-1 no-scrollbar",
                  "data-testid": "figure-selector",
                  children: SP.map((_) =>
                    E.jsxs(
                      "button",
                      {
                        onClick: () => cr(_),
                        "data-testid": `btn-add-${_.id}`,
                        className:
                          "flex-shrink-0 w-12 h-12 rounded-md border border-border bg-card flex flex-col items-center justify-center gap-0.5 hover:border-primary/50 transition-colors",
                        children: [
                          E.jsx("img", {
                            src: Fl(_, "#888", 2.5),
                            alt: _.name,
                            className: "w-6 h-6 dark:invert",
                          }),
                          E.jsx("span", {
                            className: "text-[9px] text-muted-foreground leading-none",
                            children: _.name,
                          }),
                        ],
                      },
                      _.id,
                    ),
                  ),
                }),
                E.jsxs("div", {
                  ref: $,
                  className:
                    "relative w-full aspect-square rounded-lg overflow-hidden border border-border bg-card select-none",
                  style: { touchAction: "none" },
                  "data-testid": "compose-canvas",
                  onMouseDown: (_) => {
                    _.target.closest("[data-fig]") || h(null);
                  },
                  onTouchStart: (_) => {
                    _.target.closest("[data-fig]") || h(null);
                  },
                  children: [
                    i &&
                      E.jsx("img", {
                        src: i,
                        className: "w-full h-full object-cover",
                        alt: "Scene",
                      }),
                    R &&
                      E.jsxs("svg", {
                        className: "absolute inset-0 w-full h-full pointer-events-none z-[3]",
                        viewBox: "0 0 300 300",
                        preserveAspectRatio: "none",
                        children: [
                          E.jsx("line", {
                            x1: "100",
                            y1: "0",
                            x2: "100",
                            y2: "300",
                            stroke: "rgba(255,255,255,0.4)",
                            strokeWidth: "0.5",
                          }),
                          E.jsx("line", {
                            x1: "200",
                            y1: "0",
                            x2: "200",
                            y2: "300",
                            stroke: "rgba(255,255,255,0.4)",
                            strokeWidth: "0.5",
                          }),
                          E.jsx("line", {
                            x1: "0",
                            y1: "100",
                            x2: "300",
                            y2: "100",
                            stroke: "rgba(255,255,255,0.4)",
                            strokeWidth: "0.5",
                          }),
                          E.jsx("line", {
                            x1: "0",
                            y1: "200",
                            x2: "300",
                            y2: "200",
                            stroke: "rgba(255,255,255,0.4)",
                            strokeWidth: "0.5",
                          }),
                        ],
                      }),
                    c.map((_) => {
                      const V = 60 * _.scale,
                        re = V,
                        me = V / _.pose.aspect;
                      return E.jsxs(
                        "div",
                        {
                          "data-fig": _.id,
                          className: `absolute cursor-grab active:cursor-grabbing ${_.id === m ? "z-50" : "z-10"}`,
                          style: {
                            left: `${_.x}%`,
                            top: `${_.y}%`,
                            width: re,
                            height: me,
                            transform: `translate(-50%, -50%) rotate(${_.rotation}deg)`,
                          },
                          onMouseDown: (ye) => {
                            (ye.stopPropagation(), fr(_.id, ye.clientX, ye.clientY));
                          },
                          onTouchStart: (ye) => {
                            (ye.stopPropagation(),
                              ye.preventDefault(),
                              fr(_.id, ye.touches[0].clientX, ye.touches[0].clientY));
                          },
                          children: [
                            _.id === m &&
                              E.jsx("div", {
                                className:
                                  "absolute -inset-1 border-2 border-primary/60 rounded-sm pointer-events-none",
                              }),
                            E.jsx("img", {
                              src: Fl(_.pose, _.color, 3),
                              className: "w-full h-full pointer-events-none",
                              draggable: !1,
                              alt: "",
                            }),
                          ],
                        },
                        _.id,
                      );
                    }),
                  ],
                }),
                E.jsxs(Nr, {
                  className: "p-3 flex flex-col gap-2",
                  "data-testid": "compose-controls",
                  children: [
                    E.jsxs("div", {
                      className: "flex items-center gap-3",
                      children: [
                        E.jsx("span", {
                          className: "text-xs text-muted-foreground w-10 shrink-0",
                          children: "大小",
                        }),
                        E.jsx(Hl, {
                          min: 0.3,
                          max: 3,
                          step: 0.1,
                          value: [Ce?.scale ?? 1],
                          onValueChange: ([_]) => m !== null && Gt(m, { scale: _ }),
                          className: "flex-1",
                          "data-testid": "slider-scale",
                        }),
                      ],
                    }),
                    E.jsxs("div", {
                      className: "flex items-center gap-3",
                      children: [
                        E.jsx("span", {
                          className: "text-xs text-muted-foreground w-10 shrink-0",
                          children: "旋转",
                        }),
                        E.jsx(Hl, {
                          min: -180,
                          max: 180,
                          step: 1,
                          value: [Ce?.rotation ?? 0],
                          onValueChange: ([_]) => m !== null && Gt(m, { rotation: _ }),
                          className: "flex-1",
                          "data-testid": "slider-rotation",
                        }),
                      ],
                    }),
                    E.jsxs("div", {
                      className: "flex items-center gap-3",
                      children: [
                        E.jsx("span", {
                          className: "text-xs text-muted-foreground w-10 shrink-0",
                          children: "颜色",
                        }),
                        E.jsx("div", {
                          className: "flex gap-1.5",
                          children: kP.map((_) =>
                            E.jsx(
                              "button",
                              {
                                "data-testid": `color-${_}`,
                                className: `w-5 h-5 rounded-full transition-all ${_ === x ? "ring-2 ring-primary ring-offset-1 ring-offset-background" : ""} ${_ === "#ffffff" ? "border border-border" : ""}`,
                                style: { background: _ },
                                onClick: () => {
                                  (v(_), m !== null && Gt(m, { color: _ }));
                                },
                              },
                              _,
                            ),
                          ),
                        }),
                      ],
                    }),
                    E.jsxs("div", {
                      className: "flex gap-2 justify-end",
                      children: [
                        E.jsxs(Tt, {
                          size: "sm",
                          variant: "ghost",
                          onClick: () => C((_) => !_),
                          className: "gap-1 text-xs",
                          "data-testid": "btn-grid",
                          children: [
                            E.jsx(Jw, { className: "w-3.5 h-3.5" }),
                            " ",
                            R ? "隐藏" : "网格",
                          ],
                        }),
                        E.jsxs(Tt, {
                          size: "sm",
                          variant: "ghost",
                          onClick: In,
                          disabled: m === null,
                          className: "gap-1 text-xs",
                          "data-testid": "btn-delete",
                          children: [E.jsx(Jm, { className: "w-3.5 h-3.5" }), " 删除"],
                        }),
                      ],
                    }),
                  ],
                }),
                E.jsxs(Tt, {
                  onClick: Ir,
                  disabled: le,
                  variant: "secondary",
                  className: "gap-2 w-full",
                  "data-testid": "btn-ai-analyze",
                  children: [
                    le
                      ? E.jsx(e1, { className: "w-4 h-4 animate-spin" })
                      : E.jsx(n1, { className: "w-4 h-4" }),
                    le ? "AI 分析中…" : "AI 构图建议",
                  ],
                }),
                (ie || W) &&
                  E.jsxs("div", {
                    className: "flex flex-col gap-2",
                    "data-testid": "ai-results",
                    children: [
                      ie &&
                        E.jsxs(Nr, {
                          className: "overflow-hidden",
                          "data-testid": "advice-photographer",
                          children: [
                            E.jsxs("button", {
                              className:
                                "w-full flex items-center justify-between px-3 py-2 bg-primary/5 hover:bg-primary/10 transition-colors",
                              onClick: () => Q((_) => !_),
                              children: [
                                E.jsx("span", {
                                  className: "text-xs font-semibold flex items-center gap-1.5",
                                  children: "📷 拍摄者建议",
                                }),
                                H
                                  ? E.jsx(nh, { className: "w-3.5 h-3.5 text-muted-foreground" })
                                  : E.jsx(th, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                              ],
                            }),
                            H &&
                              E.jsx("div", {
                                className:
                                  "px-3 py-2 text-xs leading-relaxed prose prose-sm max-w-none dark:prose-invert prose-p:my-1 prose-li:my-0.5 prose-headings:my-1.5",
                                children: E.jsx(tm, { children: ie }),
                              }),
                          ],
                        }),
                      W &&
                        E.jsxs(Nr, {
                          className: "overflow-hidden",
                          "data-testid": "advice-subject",
                          children: [
                            E.jsxs("button", {
                              className:
                                "w-full flex items-center justify-between px-3 py-2 bg-primary/5 hover:bg-primary/10 transition-colors",
                              onClick: () => oe((_) => !_),
                              children: [
                                E.jsx("span", {
                                  className: "text-xs font-semibold flex items-center gap-1.5",
                                  children: "🧑 被拍摄者建议",
                                }),
                                ne
                                  ? E.jsx(nh, { className: "w-3.5 h-3.5 text-muted-foreground" })
                                  : E.jsx(th, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                              ],
                            }),
                            ne &&
                              E.jsx("div", {
                                className:
                                  "px-3 py-2 text-xs leading-relaxed prose prose-sm max-w-none dark:prose-invert prose-p:my-1 prose-li:my-0.5 prose-headings:my-1.5",
                                children: E.jsx(tm, { children: W }),
                              }),
                          ],
                        }),
                    ],
                  }),
                E.jsxs("div", {
                  className: "flex gap-2 justify-center",
                  children: [
                    E.jsxs(Tt, {
                      onClick: () => Ot(1),
                      variant: "secondary",
                      className: "gap-1.5",
                      "data-testid": "btn-back-1",
                      children: [E.jsx(Jp, { className: "w-4 h-4" }), " 重拍"],
                    }),
                    E.jsxs(Tt, {
                      onClick: () => Ot(3),
                      className: "gap-1.5",
                      "data-testid": "btn-to-step3",
                      children: ["蒙版引导 ", E.jsx(eh, { className: "w-4 h-4" })],
                    }),
                  ],
                }),
              ],
            }),
          e === 3 &&
            E.jsxs("div", {
              className: "flex flex-col gap-3",
              "data-testid": "step3",
              children: [
                E.jsxs("div", {
                  children: [
                    E.jsx("h2", { className: "text-base font-bold", children: "蒙版引导" }),
                    E.jsx("p", {
                      className: "text-xs text-muted-foreground mt-0.5",
                      children: "构图叠加在相机上，对照拍出理想照片",
                    }),
                  ],
                }),
                E.jsxs("div", {
                  className:
                    "relative w-full aspect-square rounded-lg overflow-hidden border border-border bg-card",
                  "data-testid": "guide-area",
                  children: [
                    E.jsx("video", {
                      ref: J,
                      autoPlay: !0,
                      playsInline: !0,
                      muted: !0,
                      className: "w-full h-full object-cover",
                      "data-testid": "camera2-video",
                    }),
                    j &&
                      E.jsx("img", {
                        src: j,
                        className:
                          "absolute inset-0 w-full h-full object-cover pointer-events-none",
                        style: { opacity: b, zIndex: 10 },
                        alt: "Overlay",
                        "data-testid": "overlay-img",
                      }),
                    !F &&
                      E.jsxs("div", {
                        className:
                          "absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground z-20 bg-card/80",
                        children: [
                          E.jsx(Il, { className: "w-10 h-10 opacity-50" }),
                          E.jsxs(Tt, {
                            onClick: an,
                            variant: "secondary",
                            className: "gap-1.5",
                            "data-testid": "btn-open-camera2",
                            children: [E.jsx(Il, { className: "w-4 h-4" }), " 开启相机"],
                          }),
                        ],
                      }),
                    F &&
                      !I &&
                      E.jsx("div", {
                        className: "absolute bottom-0 left-0 right-0 flex justify-center pb-6 z-20",
                        children: E.jsx("button", {
                          onClick: dr,
                          "data-testid": "btn-final-shutter",
                          className:
                            "w-16 h-16 rounded-full border-4 border-white bg-white/20 backdrop-blur-sm flex items-center justify-center active:scale-95 transition-transform shadow-lg",
                          children: E.jsx("div", { className: "w-12 h-12 rounded-full bg-white" }),
                        }),
                      }),
                  ],
                }),
                E.jsx(Nr, {
                  className: "p-3",
                  "data-testid": "overlay-controls",
                  children: E.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      E.jsx("span", {
                        className: "text-xs text-muted-foreground shrink-0",
                        children: "蒙版透明度",
                      }),
                      E.jsx(Hl, {
                        min: 0.05,
                        max: 0.8,
                        step: 0.05,
                        value: [b],
                        onValueChange: ([_]) => N(_),
                        className: "flex-1",
                        "data-testid": "slider-opacity",
                      }),
                      E.jsxs("span", {
                        className: "text-xs text-muted-foreground w-8 text-right",
                        children: [Math.round(b * 100), "%"],
                      }),
                    ],
                  }),
                }),
                E.jsx("div", {
                  className: "flex gap-2 justify-center",
                  children: E.jsxs(Tt, {
                    onClick: () => Ot(2),
                    variant: "secondary",
                    className: "gap-1.5",
                    "data-testid": "btn-back-2",
                    children: [E.jsx(Jp, { className: "w-4 h-4" }), " 调整构图"],
                  }),
                }),
                I &&
                  E.jsxs(Nr, {
                    className: "p-4 text-center",
                    "data-testid": "final-result",
                    children: [
                      E.jsx("h3", {
                        className: "text-sm font-semibold text-primary mb-3",
                        children: "拍摄完成",
                      }),
                      E.jsx("img", {
                        src: I,
                        className: "w-full rounded-md mb-3",
                        alt: "Final",
                        "data-testid": "final-photo",
                      }),
                      E.jsxs("div", {
                        className: "flex gap-2 justify-center",
                        children: [
                          E.jsxs(Tt, {
                            onClick: Ar,
                            className: "gap-1.5",
                            "data-testid": "btn-download",
                            children: [E.jsx(Zw, { className: "w-4 h-4" }), " 保存照片"],
                          }),
                          E.jsx(Tt, {
                            onClick: Or,
                            variant: "secondary",
                            "data-testid": "btn-restart",
                            children: "重新开始",
                          }),
                        ],
                      }),
                    ],
                  }),
              ],
            }),
        ],
      }),
    ],
  });
}
function bP() {
  return E.jsx("div", {
    className: "min-h-screen w-full flex items-center justify-center bg-gray-50",
    children: E.jsx(Nr, {
      className: "w-full max-w-md mx-4",
      children: E.jsxs(Vg, {
        className: "pt-6",
        children: [
          E.jsxs("div", {
            className: "flex mb-4 gap-2",
            children: [
              E.jsx(Xw, { className: "h-8 w-8 text-red-500" }),
              E.jsx("h1", {
                className: "text-2xl font-bold text-gray-900",
                children: "404 Page Not Found",
              }),
            ],
          }),
          E.jsx("p", {
            className: "mt-4 text-sm text-gray-600",
            children: "Did you forget to add the page to the router?",
          }),
        ],
      }),
    }),
  });
}
function PP() {
  return E.jsxs(a0, {
    children: [E.jsx(Mp, { path: "/", component: EP }), E.jsx(Mp, { component: bP })],
  });
}
function TP() {
  return E.jsx(U0, {
    client: W0,
    children: E.jsxs(xk, {
      children: [E.jsx(F1, {}), E.jsx(dm, { hook: hm, children: E.jsx(PP, {}) })],
    }),
  });
}
document.documentElement.classList.add("dark");
window.location.hash || (window.location.hash = "#/");
Vx.createRoot(document.getElementById("root")).render(E.jsx(TP, {}));
