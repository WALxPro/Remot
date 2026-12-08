import sanitizeHtml from "sanitize-html";

const ALLOWED_STYLES = {
  "*": {
    "font-size": [
      /^(?:\d{1,3}(?:\.\d+)?)(?:px|pt|em|rem|%)$/,
    ],

    "font-family": [
      /^[a-zA-Z0-9\s,'"-]{1,200}$/,
    ],

    "font-weight": [
      /^(normal|bold|bolder|lighter|[1-9]00)$/,
    ],

    "font-style": [
      /^(normal|italic|oblique)$/,
    ],

    color: [
      /^#[a-fA-F0-9]{3,8}$/,
      /^rgba?\([\d\s.,%]+\)$/,
      /^[a-zA-Z]{1,24}$/,
    ],

    "background-color": [
      /^#[a-fA-F0-9]{3,8}$/,
      /^rgba?\([\d\s.,%]+\)$/,
      /^[a-zA-Z]{1,24}$/,
    ],

    "text-align": [
      /^(left|right|center|justify|start|end)$/,
    ],

    "text-decoration": [
      /^(none|underline|line-through|overline)$/,
    ],

    "line-height": [
      /^(normal|\d+(?:\.\d+)?(?:px|pt|em|rem|%)?)$/,
    ],

    "margin-top": [
      /^\d{1,3}(?:\.\d+)?(?:px|pt|em|rem|%)$/,
    ],

    "margin-bottom": [
      /^\d{1,3}(?:\.\d+)?(?:px|pt|em|rem|%)$/,
    ],

    "padding-top": [
      /^\d{1,3}(?:\.\d+)?(?:px|pt|em|rem|%)$/,
    ],

    "padding-right": [
      /^\d{1,3}(?:\.\d+)?(?:px|pt|em|rem|%)$/,
    ],

    "padding-bottom": [
      /^\d{1,3}(?:\.\d+)?(?:px|pt|em|rem|%)$/,
    ],

    "padding-left": [
      /^\d{1,3}(?:\.\d+)?(?:px|pt|em|rem|%)$/,
    ],

    padding: [
      /^\d{1,3}(?:\.\d+)?(?:px|pt|em|rem|%)(?:\s+\d{1,3}(?:\.\d+)?(?:px|pt|em|rem|%)){0,3}$/,
    ],

    "text-indent": [
      /^\d{1,3}(?:\.\d+)?(?:px|pt|em|rem|%)$/,
    ],

    "vertical-align": [
      /^(top|middle|bottom|baseline)$/,
    ],

    width: [
      /^\d{1,3}(?:\.\d+)?(?:px|%)$/,
    ],

    height: [
      /^\d{1,3}(?:\.\d+)?(?:px|%)$/,
    ],

    border: [
      /^(?:none|\d{1,3}px\s+(?:solid|dashed|dotted|double)\s+(?:#[a-fA-F0-9]{3,8}|rgba?\([\d\s.,%]+\)|[a-zA-Z]{1,24}))$/,
    ],

    "border-color": [
      /^#[a-fA-F0-9]{3,8}$|^rgba?\([\d\s.,%]+\)$|^[a-zA-Z]{1,24}$/,
    ],

    "border-width": [
      /^\d{1,3}px$/,
    ],

    "border-style": [
      /^(none|solid|dashed|dotted|double)$/,
    ],

    "list-style-type": [
      /^(disc|circle|square|decimal|lower-alpha|upper-alpha|lower-roman|upper-roman|none)$/,
    ],
  },
};

const SANITIZER_CONFIG = {
  allowedTags: [
    ...new Set([
      ...sanitizeHtml.defaults.allowedTags,
      "img",
      "span",
      "u",
      "s",
      "strike",
      "figure",
      "figcaption",
      "sub",
      "sup",
      "colgroup",
      "col",
    ]),
  ],

  allowedAttributes: {
    "*": ["style"],

    a: ["href", "target", "rel"],

    img: ["src", "alt", "width", "height", "title"],

    table: ["border", "cellpadding", "cellspacing", "width", "height"],

    td: ["colspan", "rowspan", "width", "height"],

    th: ["colspan", "rowspan", "scope", "width", "height"],

    ol: ["start", "reversed"],

    li: ["value"],

    col: ["span", "width"],
  },

  allowedStyles: ALLOWED_STYLES,

  allowedSchemes: ["http", "https", "mailto"],

  allowedSchemesByTag: {
    img: ["http", "https"],
  },

  allowProtocolRelative: false,
};

export function sanitizeBlogContent(content) {
  return sanitizeHtml(content, SANITIZER_CONFIG);
}
