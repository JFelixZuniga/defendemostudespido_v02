/* @ds-bundle: {"format":4,"namespace":"MongoDBDesignSystem_3d2db9","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"Card","sourcePath":"components/cards/Card.jsx"},{"name":"CourseCard","sourcePath":"components/cards/CourseCard.jsx"},{"name":"PricingCard","sourcePath":"components/cards/PricingCard.jsx"},{"name":"CodeBlock","sourcePath":"components/code/CodeBlock.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"TextInput","sourcePath":"components/forms/TextInput.jsx"},{"name":"PromoBanner","sourcePath":"components/navigation/PromoBanner.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"60911c333ada","components/cards/Card.jsx":"c424ec14bae8","components/cards/CourseCard.jsx":"6fc9f18b411f","components/cards/PricingCard.jsx":"bd7ddb4896ae","components/code/CodeBlock.jsx":"ec9f1219d72d","components/feedback/Badge.jsx":"ee6b8642a8ec","components/forms/TextInput.jsx":"d460a77fbf6a","components/navigation/PromoBanner.jsx":"3eeee90b99c6","components/navigation/Tabs.jsx":"e04ec26fff01","ui_kits/marketing/Homepage.jsx":"ae154a91dd9e","ui_kits/pricing/PricingPage.jsx":"c77544be1731","ui_kits/university/CatalogPage.jsx":"2d92b9071202"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MongoDBDesignSystem_3d2db9 = window.MongoDBDesignSystem_3d2db9 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const base = {
  fontFamily: 'var(--font-sans)',
  fontSize: 'var(--type-button-md-size)',
  lineHeight: 'var(--type-button-md-lh)',
  fontWeight: 'var(--type-button-md-weight)',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  border: '1px solid transparent',
  cursor: 'pointer',
  textDecoration: 'none',
  transition: 'background 150ms ease, color 150ms ease, border-color 150ms ease, transform 100ms ease',
  whiteSpace: 'nowrap'
};
const pill = {
  padding: '10px 22px',
  borderRadius: 'var(--radius-full)'
};
const variants = {
  primary: {
    ...pill,
    background: 'var(--color-brand-green)',
    color: 'var(--color-on-primary)'
  },
  secondary: {
    ...pill,
    background: 'transparent',
    color: 'var(--color-ink)',
    borderColor: 'var(--color-hairline-strong)'
  },
  'on-dark': {
    ...pill,
    background: 'var(--color-brand-green)',
    color: 'var(--color-on-primary)'
  },
  'secondary-on-dark': {
    ...pill,
    background: 'transparent',
    color: 'var(--color-on-dark)',
    borderColor: 'var(--color-hairline-dark)'
  },
  ghost: {
    padding: '8px 12px',
    borderRadius: 'var(--radius-md)',
    background: 'transparent',
    color: 'var(--color-ink)'
  },
  link: {
    padding: 0,
    background: 'transparent',
    color: 'var(--color-brand-green-dark)',
    fontWeight: 'var(--type-body-sm-medium-weight)',
    fontSize: 'var(--type-body-sm-size)'
  }
};

/**
 * MongoDB pill button. The bright-green `primary` / `on-dark` variants are the
 * signature CTA — pill-shaped everywhere, never squared off.
 */
function Button({
  variant = 'primary',
  disabled = false,
  as = 'button',
  href,
  children,
  style,
  ...rest
}) {
  const v = variants[variant] || variants.primary;
  const disabledStyle = disabled ? {
    background: 'var(--color-hairline)',
    color: 'var(--color-muted)',
    borderColor: 'transparent',
    cursor: 'not-allowed',
    pointerEvents: 'none'
  } : null;
  const composed = {
    ...base,
    ...v,
    ...disabledStyle,
    ...style
  };
  const Tag = href ? 'a' : as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: `mdb-btn mdb-btn--${variant}`,
    style: composed,
    href: href,
    disabled: href ? undefined : disabled
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/cards/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const radius = 'var(--radius-lg)';
const variants = {
  base: {
    background: 'var(--color-canvas)',
    padding: 'var(--space-xl)',
    border: '1px solid var(--color-hairline)',
    color: 'var(--color-ink)'
  },
  feature: {
    background: 'var(--color-canvas)',
    padding: 'var(--space-xxl)',
    border: '1px solid var(--color-hairline)',
    color: 'var(--color-ink)'
  },
  product: {
    background: 'var(--color-canvas)',
    padding: 'var(--space-xxl)',
    border: '1px solid var(--color-hairline)',
    color: 'var(--color-ink)'
  },
  dark: {
    background: 'var(--color-brand-teal-deep)',
    padding: 'var(--space-xxl)',
    color: 'var(--color-on-dark)'
  },
  soft: {
    background: 'var(--color-surface)',
    padding: 'var(--space-xl)',
    color: 'var(--color-ink)'
  }
};
const elevations = {
  0: 'none',
  1: 'var(--elevation-1)',
  2: 'var(--elevation-2)',
  3: 'var(--elevation-3)',
  4: 'var(--elevation-4)'
};

/**
 * Standard content container. Flat by default (hairline border, no shadow);
 * reserve elevation for mockups/modals. `dark` renders the teal hero-band card.
 */
function Card({
  variant = 'base',
  elevation = 0,
  radius: r = 'lg',
  children,
  style,
  ...rest
}) {
  const v = variants[variant] || variants.base;
  const radiusMap = {
    md: 'var(--radius-md)',
    lg: 'var(--radius-lg)',
    xl: 'var(--radius-xl)',
    xxl: 'var(--radius-xxl)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `mdb-card mdb-card--${variant}`,
    style: {
      borderRadius: radiusMap[r] || radius,
      boxShadow: elevations[elevation] || 'none',
      ...v,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/Card.jsx", error: String((e && e.message) || e) }); }

// components/code/CodeBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Terminal-aesthetic code container on the dark canvas. `mockup` adds the
 * traffic-light dots header and larger 12px rounding for hero-band showcases.
 */
function CodeBlock({
  children,
  mockup = false,
  filename,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `mdb-code${mockup ? ' mdb-code--mockup' : ''}`,
    style: {
      background: 'var(--color-canvas-dark)',
      color: 'var(--color-on-dark)',
      borderRadius: mockup ? 'var(--radius-lg)' : 'var(--radius-md)',
      overflow: 'hidden',
      boxShadow: mockup ? 'var(--elevation-3)' : 'none',
      fontFamily: 'var(--font-code)',
      ...style
    }
  }, rest), mockup && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '12px var(--space-lg)',
      borderBottom: '1px solid rgba(255,255,255,0.08)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: 11,
      height: 11,
      borderRadius: '50%',
      background: '#FF5F57'
    }
  }), /*#__PURE__*/React.createElement("i", {
    style: {
      width: 11,
      height: 11,
      borderRadius: '50%',
      background: '#FEBC2E'
    }
  }), /*#__PURE__*/React.createElement("i", {
    style: {
      width: 11,
      height: 11,
      borderRadius: '50%',
      background: '#28C840'
    }
  })), filename && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: '8px',
      fontSize: '12px',
      color: 'var(--color-on-dark-muted)',
      fontFamily: 'var(--font-sans)'
    }
  }, filename)), /*#__PURE__*/React.createElement("pre", {
    style: {
      margin: 0,
      padding: mockup ? 'var(--space-lg)' : 'var(--space-md)',
      fontSize: 'var(--type-code-md-size)',
      lineHeight: 'var(--type-code-md-lh)',
      overflowX: 'auto',
      whiteSpace: 'pre'
    }
  }, /*#__PURE__*/React.createElement("code", null, children)));
}
Object.assign(__ds_scope, { CodeBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/code/CodeBlock.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const base = {
  fontFamily: 'var(--font-sans)',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  fontWeight: 'var(--type-caption-bold-weight)',
  fontSize: 'var(--type-caption-bold-size)',
  lineHeight: 'var(--type-caption-bold-lh)',
  whiteSpace: 'nowrap'
};
const variants = {
  green: {
    background: 'var(--color-brand-green)',
    color: 'var(--color-on-primary)',
    borderRadius: 'var(--radius-sm)',
    padding: '2px 8px'
  },
  'green-soft': {
    background: 'var(--color-brand-green-soft)',
    color: 'var(--color-brand-green-dark)',
    borderRadius: 'var(--radius-full)',
    padding: '4px 10px'
  },
  purple: {
    background: 'var(--color-accent-purple)',
    color: 'var(--color-on-dark)',
    borderRadius: 'var(--radius-sm)',
    padding: '2px 8px'
  },
  orange: {
    background: 'var(--color-accent-orange)',
    color: 'var(--color-on-dark)',
    borderRadius: 'var(--radius-sm)',
    padding: '2px 8px'
  },
  pink: {
    background: 'var(--color-accent-pink)',
    color: 'var(--color-on-dark)',
    borderRadius: 'var(--radius-sm)',
    padding: '2px 8px'
  },
  blue: {
    background: 'var(--color-accent-blue)',
    color: 'var(--color-on-dark)',
    borderRadius: 'var(--radius-sm)',
    padding: '2px 8px'
  },
  popular: {
    background: 'var(--color-brand-teal-deep)',
    color: 'var(--color-brand-green)',
    borderRadius: 'var(--radius-full)',
    padding: '4px 10px'
  }
};

/**
 * Status / category badge. Green + green-soft for product & success signals;
 * purple/orange/pink/blue are the course-category tags (use ONLY there).
 */
function Badge({
  variant = 'green',
  children,
  style,
  ...rest
}) {
  const v = variants[variant] || variants.green;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `mdb-badge mdb-badge--${variant}`,
    style: {
      ...base,
      ...v,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/cards/CourseCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * MongoDB University course tile: colored category tag, title, description and
 * a "Get Started →" link. Flat card, 12px corners.
 */
function CourseCard({
  category = 'Database & Security',
  categoryColor = 'purple',
  title,
  description,
  action = 'Get Started',
  href = '#',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: "mdb-course-card",
    style: {
      background: 'var(--color-canvas)',
      border: '1px solid var(--color-hairline)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-xl)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: categoryColor,
    style: {
      textTransform: 'uppercase',
      letterSpacing: 'var(--type-micro-uppercase-ls)',
      fontSize: 'var(--type-micro-uppercase-size)'
    }
  }, category)), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: '4px 0 0',
      fontSize: 'var(--type-heading-5-size)',
      lineHeight: 'var(--type-heading-5-lh)',
      fontWeight: 'var(--type-heading-5-weight)',
      color: 'var(--color-ink)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--type-body-sm-size)',
      lineHeight: 'var(--type-body-sm-lh)',
      color: 'var(--color-slate)',
      flex: 1
    }
  }, description), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "link",
    href: href,
    style: {
      marginTop: '4px'
    }
  }, action, " \u2192"));
}
Object.assign(__ds_scope, { CourseCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/CourseCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/PricingCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Pricing tier card. `featured` renders the mint-background + green-border
 * highlight tier (e.g. Flex) with a "Most Popular" badge.
 */
function PricingCard({
  name,
  price,
  unit = '',
  description,
  features = [],
  cta = 'Start Free',
  ctaVariant,
  featured = false,
  badge = 'Most Popular',
  style,
  ...rest
}) {
  const resolvedCta = ctaVariant || (featured ? 'primary' : 'secondary');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `mdb-pricing-card${featured ? ' mdb-pricing-card--featured' : ''}`,
    style: {
      position: 'relative',
      background: featured ? 'var(--color-surface-feature)' : 'var(--color-canvas)',
      border: featured ? '2px solid var(--color-brand-green)' : '1px solid var(--color-hairline)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-xxl)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-md)',
      fontFamily: 'var(--font-sans)',
      color: 'var(--color-ink)',
      ...style
    }
  }, rest), featured && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '-13px',
      left: 'var(--space-xxl)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "popular"
  }, badge)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--type-heading-4-size)',
      fontWeight: 'var(--type-heading-4-weight)',
      lineHeight: 'var(--type-heading-4-lh)'
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--type-heading-1-size)',
      fontWeight: 500,
      letterSpacing: 'var(--type-heading-1-ls)',
      lineHeight: 1
    }
  }, price), unit && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--type-body-sm-size)',
      color: 'var(--color-steel)'
    }
  }, unit)), description && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--type-body-sm-size)',
      lineHeight: 'var(--type-body-sm-lh)',
      color: 'var(--color-slate)'
    }
  }, description), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: resolvedCta,
    style: {
      width: '100%'
    }
  }, cta), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: '4px 0 0',
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)'
    }
  }, features.map((f, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: 'flex',
      gap: '10px',
      alignItems: 'flex-start',
      fontSize: 'var(--type-body-sm-size)',
      lineHeight: 'var(--type-body-sm-lh)',
      color: 'var(--color-slate)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-green-dark)',
      flexShrink: 0,
      fontWeight: 700
    }
  }, "\u2713"), /*#__PURE__*/React.createElement("span", null, f)))));
}
Object.assign(__ds_scope, { PricingCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/PricingCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextInput.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Standard text field. 44px tall, hairline-strong border → 2px green-dark on
 * focus. Pass `size="lg"` for the 56px catalog search field.
 */
function TextInput({
  size = 'md',
  style,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const height = size === 'lg' ? '56px' : '44px';
  return /*#__PURE__*/React.createElement("input", _extends({
    className: "mdb-text-input",
    onFocus: e => {
      setFocused(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocused(false);
      rest.onBlur && rest.onBlur(e);
    },
    style: {
      height,
      width: '100%',
      boxSizing: 'border-box',
      background: 'var(--color-canvas)',
      color: 'var(--color-ink)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--type-body-md-size)',
      borderRadius: 'var(--radius-md)',
      padding: '0 var(--space-md)',
      border: focused ? '2px solid var(--color-brand-green-dark)' : '1px solid var(--color-hairline-strong)',
      outline: 'none',
      transition: 'border-color 150ms ease',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { TextInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextInput.jsx", error: String((e && e.message) || e) }); }

// components/navigation/PromoBanner.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Dark-teal sticky promo strip that sits ABOVE the top nav. Centered message
 * with an optional inline green link.
 */
function PromoBanner({
  children,
  linkText,
  href = '#',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: "mdb-promo-banner",
    style: {
      background: 'var(--color-brand-teal-deep)',
      color: 'var(--color-on-dark)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--type-body-sm-size)',
      fontWeight: 'var(--type-body-sm-medium-weight)',
      padding: 'var(--space-sm) var(--space-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      textAlign: 'center',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", null, children), linkText && /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      color: 'var(--color-brand-green)',
      fontWeight: 600,
      textDecoration: 'none',
      whiteSpace: 'nowrap'
    }
  }, linkText, " \u2192"));
}
Object.assign(__ds_scope, { PromoBanner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/PromoBanner.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tab navigation. `variant="pill"` = rounded pill tabs (active = ink bg, white
 * text); `variant="segmented"` = underline tabs (active = green text + 2px
 * green underline).
 */
function Tabs({
  items = [],
  value,
  onChange,
  variant = 'pill',
  style,
  ...rest
}) {
  const active = value ?? items[0]?.value ?? items[0];
  const isPill = variant === 'pill';
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `mdb-tabs mdb-tabs--${variant}`,
    style: {
      display: 'flex',
      gap: isPill ? 'var(--space-xs)' : 'var(--space-lg)',
      fontFamily: 'var(--font-sans)',
      borderBottom: isPill ? 'none' : '1px solid var(--color-hairline)',
      ...style
    }
  }, rest), items.map(it => {
    const val = it.value ?? it;
    const label = it.label ?? it;
    const on = val === active;
    const shared = {
      fontSize: 'var(--type-body-sm-size)',
      fontWeight: 'var(--type-body-sm-medium-weight)',
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'transparent',
      transition: 'all 150ms ease'
    };
    const pillStyle = {
      ...shared,
      padding: '6px 16px',
      borderRadius: 'var(--radius-full)',
      border: on ? '1px solid var(--color-ink)' : '1px solid var(--color-hairline)',
      background: on ? 'var(--color-ink)' : 'transparent',
      color: on ? 'var(--color-on-dark)' : 'var(--color-steel)'
    };
    const segStyle = {
      ...shared,
      padding: '10px 2px',
      border: 'none',
      borderBottom: on ? '2px solid var(--color-brand-green-dark)' : '2px solid transparent',
      color: on ? 'var(--color-brand-green-dark)' : 'var(--color-steel)',
      marginBottom: '-1px',
      borderRadius: 0
    };
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      type: "button",
      onClick: () => onChange && onChange(val),
      style: isPill ? pillStyle : segStyle
    }, label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Homepage.jsx
try { (() => {
// MongoDB Marketing — Homepage recreation. Composes DS primitives.
const {
  Button,
  Badge,
  CodeBlock,
  Card,
  PromoBanner
} = window.MongoDBDesignSystem_3d2db9;
function Nav() {
  const links = ['Products', 'Solutions', 'Resources', 'Company', 'Pricing'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      background: 'var(--color-canvas)',
      borderBottom: '1px solid var(--color-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      height: 64,
      padding: '0 32px',
      display: 'flex',
      alignItems: 'center',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: '-0.5px',
      color: 'var(--color-brand-green-dark)'
    }
  }, "MongoDB"), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 24,
      flex: 1
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--color-slate)',
      textDecoration: 'none'
    }
  }, l))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--color-ink)',
      textDecoration: 'none'
    }
  }, "Sign In"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Try Free")));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-brand-teal-deep)',
      color: 'var(--color-on-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '96px 32px',
      display: 'grid',
      gridTemplateColumns: '1.05fr 0.95fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Badge, {
    variant: "green-soft",
    style: {
      marginBottom: 20
    }
  }, "New \xB7 Atlas Vector Search"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 64,
      lineHeight: 1.1,
      letterSpacing: '-1.5px',
      fontWeight: 500,
      margin: '0 0 20px'
    }
  }, "One data platform. Unlimited AI potential."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.5,
      color: 'var(--color-on-dark-muted)',
      margin: '0 0 28px',
      maxWidth: 520
    }
  }, "Build modern, AI-powered applications on the developer data platform trusted by millions."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "on-dark"
  }, "Start Free"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary-on-dark"
  }, "Contact Sales"))), /*#__PURE__*/React.createElement(CodeBlock, {
    mockup: true,
    filename: "app.js"
  }, `import { MongoClient } from "mongodb";

const client = new MongoClient(uri);
await client.connect();

await db.collection("movies").insertOne({
  title: "Inception",
  year: 2010,
  genres: ["Action", "Sci-Fi"]
});`)));
}
function LogoWall() {
  const logos = ['Toyota', 'Adobe', 'Verizon', 'eBay', 'Novo Nordisk', 'Cisco'];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-canvas)',
      borderBottom: '1px solid var(--color-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '32px',
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      color: 'var(--color-stone)'
    }
  }, "Trusted by"), logos.map(l => /*#__PURE__*/React.createElement("span", {
    key: l,
    style: {
      fontSize: 20,
      fontWeight: 600,
      color: 'var(--color-steel)'
    }
  }, l))));
}
function Features() {
  const feats = [{
    t: 'Document model',
    d: 'Store data in flexible, JSON-like documents that map to how developers think and code.'
  }, {
    t: 'Multi-cloud',
    d: 'Deploy across AWS, Azure, and Google Cloud — with automated failover and global clusters.'
  }, {
    t: 'Built-in AI',
    d: 'Vector search and semantic retrieval built into the same database, no extra services.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-surface)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '96px 32px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 36,
      lineHeight: 1.25,
      letterSpacing: '-0.5px',
      fontWeight: 500,
      color: 'var(--color-ink)',
      margin: '0 0 8px',
      maxWidth: 640
    }
  }, "Everything you need to build, scale, and secure modern apps"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: 'var(--color-slate)',
      margin: '0 0 40px'
    }
  }, "One unified platform \u2014 from prototype to planet-scale."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 24
    }
  }, feats.map(f => /*#__PURE__*/React.createElement(Card, {
    key: f.t,
    variant: "feature"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 8,
      background: 'var(--color-brand-green-soft)',
      marginBottom: 16
    }
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 22,
      fontWeight: 500,
      color: 'var(--color-ink)',
      margin: '0 0 8px'
    }
  }, f.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.55,
      color: 'var(--color-slate)',
      margin: 0
    }
  }, f.d))))));
}
function CtaBanner() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-canvas)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '64px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-brand-teal-deep)',
      color: 'var(--color-on-dark)',
      borderRadius: 12,
      padding: 64,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 40,
      lineHeight: 1.2,
      letterSpacing: '-0.5px',
      fontWeight: 500,
      margin: '0 0 16px'
    }
  }, "Start building today"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: 'var(--color-on-dark-muted)',
      margin: '0 0 28px'
    }
  }, "Free forever. No credit card required."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "on-dark"
  }, "Try Free"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary-on-dark"
  }, "Talk to Sales")))));
}
function Footer() {
  const cols = {
    Product: ['Atlas', 'Enterprise Advanced', 'Community Edition', 'Compass'],
    Solutions: ['AI', 'Search', 'Time Series', 'Mobile'],
    Resources: ['Docs', 'University', 'Blog', 'Community'],
    Company: ['About', 'Careers', 'Leadership', 'Newsroom']
  };
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--color-brand-teal-deep)',
      color: 'var(--color-on-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '64px 48px',
      display: 'grid',
      gridTemplateColumns: '1.4fr repeat(4, 1fr)',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      color: 'var(--color-brand-green)'
    }
  }, "MongoDB")), Object.entries(cols).map(([h, items]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      marginBottom: 14
    }
  }, h), items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    style: {
      display: 'block',
      fontSize: 14,
      color: 'var(--color-on-dark-muted)',
      textDecoration: 'none',
      padding: '4px 0'
    }
  }, i))))));
}
function Homepage() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      background: 'var(--color-canvas)'
    }
  }, /*#__PURE__*/React.createElement(PromoBanner, {
    linkText: "Register now"
  }, "Join us at MongoDB.local \u2014 sessions on building AI-powered apps."), /*#__PURE__*/React.createElement(Nav, null), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(LogoWall, null), /*#__PURE__*/React.createElement(Features, null), /*#__PURE__*/React.createElement(CtaBanner, null), /*#__PURE__*/React.createElement(Footer, null));
}
window.Homepage = Homepage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Homepage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pricing/PricingPage.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// MongoDB Pricing — 3-tier comparison recreation.
const {
  Button,
  Badge,
  PricingCard,
  Tabs,
  PromoBanner
} = window.MongoDBDesignSystem_3d2db9;
function Nav() {
  const links = ['Products', 'Solutions', 'Resources', 'Company', 'Pricing'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      background: 'var(--color-canvas)',
      borderBottom: '1px solid var(--color-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      height: 64,
      padding: '0 32px',
      display: 'flex',
      alignItems: 'center',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: '-0.5px',
      color: 'var(--color-brand-green-dark)'
    }
  }, "MongoDB"), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 24,
      flex: 1
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: l === 'Pricing' ? 'var(--color-ink)' : 'var(--color-slate)',
      textDecoration: 'none'
    }
  }, l))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--color-ink)',
      textDecoration: 'none'
    }
  }, "Sign In"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Try Free")));
}
const TIERS = [{
  name: 'Free',
  price: '$0',
  unit: 'forever',
  description: 'For learning and prototyping.',
  cta: 'Start Free',
  features: ['512 MB to 5 GB storage', 'Shared RAM', 'Community support', 'End-to-end encryption']
}, {
  name: 'Flex',
  price: '$0.10',
  unit: '/ hour',
  featured: true,
  description: 'For flexible workloads that scale.',
  cta: 'Start Free',
  features: ['Auto-scaling to demand', 'Up to 500 ops/sec', 'Daily backups', 'Standard support', 'Metrics & alerting']
}, {
  name: 'Dedicated',
  price: '$57',
  unit: '/ month',
  description: 'For production apps at scale.',
  cta: 'Contact Sales',
  features: ['Dedicated clusters', 'Advanced security', 'Multi-region & sharding', '24/7 premium support', '99.995% uptime SLA']
}];
const COMPARE = [['Storage', '512 MB – 5 GB', 'Up to 100 GB', 'Unlimited'], ['Backups', '—', 'Daily', 'Continuous, point-in-time'], ['Vector Search', 'Included', 'Included', 'Included'], ['Support', 'Community', 'Standard', '24/7 Premium'], ['Uptime SLA', '—', '99.95%', '99.995%']];
function ComparisonTable() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--color-hairline)',
      borderRadius: 8,
      overflow: 'hidden',
      background: 'var(--color-canvas)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
      background: 'var(--color-surface)',
      borderBottom: '1px solid var(--color-hairline)'
    }
  }, ['Feature', 'Free', 'Flex', 'Dedicated'].map((h, i) => /*#__PURE__*/React.createElement("div", {
    key: h,
    style: {
      padding: '16px 24px',
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--color-ink)',
      textAlign: i === 0 ? 'left' : 'center'
    }
  }, h))), COMPARE.map((row, r) => /*#__PURE__*/React.createElement("div", {
    key: r,
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
      borderBottom: r < COMPARE.length - 1 ? '1px solid var(--color-hairline-soft)' : 'none'
    }
  }, row.map((cell, c) => /*#__PURE__*/React.createElement("div", {
    key: c,
    style: {
      padding: '16px 24px',
      fontSize: 14,
      lineHeight: 1.5,
      color: c === 0 ? 'var(--color-ink)' : 'var(--color-slate)',
      fontWeight: c === 0 ? 500 : 400,
      textAlign: c === 0 ? 'left' : 'center'
    }
  }, cell)))));
}
function PricingPage() {
  const [tab, setTab] = React.useState('atlas');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      background: 'var(--color-canvas)'
    }
  }, /*#__PURE__*/React.createElement(PromoBanner, {
    linkText: "See what's new"
  }, "MongoDB 8.0 is here \u2014 up to 36% faster reads."), /*#__PURE__*/React.createElement(Nav, null), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '64px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 48,
      lineHeight: 1.2,
      letterSpacing: '-0.5px',
      fontWeight: 500,
      color: 'var(--color-ink)',
      margin: '0 0 12px'
    }
  }, "Pricing that scales with you"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: 'var(--color-slate)',
      margin: '0 0 24px'
    }
  }, "Start free. Pay only for what you use."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    variant: "pill",
    value: tab,
    onChange: setTab,
    items: [{
      value: 'atlas',
      label: 'MongoDB Atlas'
    }, {
      value: 'ea',
      label: 'Enterprise Advanced'
    }]
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 24,
      alignItems: 'start',
      marginBottom: 64
    }
  }, TIERS.map(t => /*#__PURE__*/React.createElement(PricingCard, _extends({
    key: t.name
  }, t)))), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 28,
      fontWeight: 500,
      color: 'var(--color-ink)',
      margin: '0 0 24px'
    }
  }, "Compare all features"), /*#__PURE__*/React.createElement(ComparisonTable, null)));
}
window.PricingPage = PricingPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pricing/PricingPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/university/CatalogPage.jsx
try { (() => {
// MongoDB University — course catalog recreation.
const {
  Button,
  Badge,
  CourseCard,
  TextInput,
  Tabs,
  PromoBanner
} = window.MongoDBDesignSystem_3d2db9;
function Nav() {
  const links = ['Learn', 'Catalog', 'Certifications', 'For Business'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      background: 'var(--color-canvas)',
      borderBottom: '1px solid var(--color-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      height: 64,
      padding: '0 32px',
      display: 'flex',
      alignItems: 'center',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 20,
      fontWeight: 600,
      letterSpacing: '-0.5px',
      color: 'var(--color-brand-green-dark)'
    }
  }, "MongoDB ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-steel)',
      fontWeight: 500
    }
  }, "University")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 24,
      flex: 1
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--color-slate)',
      textDecoration: 'none'
    }
  }, l))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--color-ink)',
      textDecoration: 'none'
    }
  }, "Sign In"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Register")));
}
const COURSES = [{
  c: 'Database & Security',
  cc: 'purple',
  t: 'MongoDB Fundamentals',
  d: 'Master documents, collections, and CRUD operations from the ground up.'
}, {
  c: 'Search',
  cc: 'orange',
  t: 'Atlas Search Fundamentals',
  d: 'Add fast, relevant full-text search to any application.'
}, {
  c: 'Atlas & Cloud',
  cc: 'blue',
  t: 'Deploy on Atlas',
  d: 'Provision, secure, and scale clusters across cloud providers.'
}, {
  c: 'AI',
  cc: 'pink',
  t: 'Building AI Apps',
  d: 'Use vector search and embeddings to power semantic retrieval.'
}, {
  c: 'Database & Security',
  cc: 'purple',
  t: 'Data Modeling',
  d: 'Design schemas that scale with your access patterns.'
}, {
  c: 'Search',
  cc: 'orange',
  t: 'Aggregation Pipelines',
  d: 'Transform and analyze data with the aggregation framework.'
}];
function CatalogPage() {
  const [tab, setTab] = React.useState('All');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      background: 'var(--color-canvas)'
    }
  }, /*#__PURE__*/React.createElement(PromoBanner, {
    linkText: "Get certified"
  }, "Earn a MongoDB certification \u2014 free through the end of the year."), /*#__PURE__*/React.createElement(Nav, null), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-brand-teal-deep)',
      color: 'var(--color-on-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '64px 32px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 48,
      lineHeight: 1.2,
      letterSpacing: '-0.5px',
      fontWeight: 500,
      margin: '0 0 12px'
    }
  }, "Learn MongoDB, for free"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: 'var(--color-on-dark-muted)',
      margin: '0 0 28px'
    }
  }, "100+ self-paced courses, hands-on labs, and certifications."), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 560,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(TextInput, {
    size: "lg",
    placeholder: "Search 100+ free courses\u2026"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '48px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    variant: "segmented",
    value: tab,
    onChange: setTab,
    items: ['All', 'Database & Security', 'Search', 'Atlas & Cloud', 'AI']
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 24
    }
  }, COURSES.map((c, i) => /*#__PURE__*/React.createElement(CourseCard, {
    key: i,
    category: c.c,
    categoryColor: c.cc,
    title: c.t,
    description: c.d
  })))));
}
window.CatalogPage = CatalogPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/university/CatalogPage.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.CourseCard = __ds_scope.CourseCard;

__ds_ns.PricingCard = __ds_scope.PricingCard;

__ds_ns.CodeBlock = __ds_scope.CodeBlock;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.TextInput = __ds_scope.TextInput;

__ds_ns.PromoBanner = __ds_scope.PromoBanner;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
