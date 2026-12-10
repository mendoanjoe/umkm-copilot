(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,797301,((__turbopack_context__) => {


__turbopack_context__.S([
    930380,
    "default,f"
]);
}),930380,((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/rehype-katex/lib/index.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/hast-util-from-html-isomorphic/lib/browser.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/hast-util-from-dom/lib/index.js [app-client] (ecmascript)
;
/**
 * @import {
 *   Comment as HastComment,
 *   Doctype as HastDoctype,
 *   Element as HastElement,
 *   Nodes as HastNodes,
 *   RootContent as HastRootContent,
 *   Root as HastRoot,
 *   Text as HastText,
 * } from 'hast'
 */ /**
 * @callback AfterTransform
 *   Callback called when each node is transformed.
 * @param {Node} domNode
 *   DOM node that was handled.
 * @param {HastNodes} hastNode
 *   Corresponding hast node.
 * @returns {undefined | void}
 *   Nothing.
 *
 *   Note: `void` included until TS infers `undefined` nicely.
 *
 * @typedef Options
 *   Configuration.
 * @property {AfterTransform | null | undefined} [afterTransform]
 *   Callback called when each node is transformed (optional).
 */ var __TURBOPACK__imported__module__346367__ = __turbopack_context__.i(346367);
// MERGED MODULE: [project]/node_modules/web-namespaces/index.js [app-client] (ecmascript)
;
const webNamespaces = {
    html: 'http://www.w3.org/1999/xhtml',
    mathml: 'http://www.w3.org/1998/Math/MathML',
    svg: 'http://www.w3.org/2000/svg',
    xlink: 'http://www.w3.org/1999/xlink',
    xml: 'http://www.w3.org/XML/1998/namespace',
    xmlns: 'http://www.w3.org/2000/xmlns/'
};
;
;
function fromDom(tree, options) {
    return transform(tree, options || {}) || {
        type: 'root',
        children: []
    };
}
/**
 * @param {Node} node
 *   DOM node to transform.
 * @param {Options} options
 *   Configuration.
 * @returns {HastNodes | undefined}
 *   Equivalent hast node.
 *
 *   Note that certain legacy DOM nodes (i.e., Attr nodes (2),  CDATA, processing instructions)
 */ function transform(node, options) {
    const transformed = one(node, options);
    if (transformed && options.afterTransform) options.afterTransform(node, transformed);
    return transformed;
}
/**
 * @param {Node} node
 *   DOM node to transform.
 * @param {Options} options
 *   Configuration.
 * @returns {HastNodes | undefined}
 *   Equivalent hast node.
 */ function one(node, options) {
    switch(node.nodeType){
        case 1 /* Element */ :
            {
                const domNode = node;
                return element(domNode, options);
            }
        // Ignore: Attr (2).
        case 3 /* Text */ :
            {
                const domNode = node;
                return text(domNode);
            }
        // Ignore: CDATA (4).
        // Removed: Entity reference (5)
        // Removed: Entity (6)
        // Ignore: Processing instruction (7).
        case 8 /* Comment */ :
            {
                const domNode = node;
                return comment(domNode);
            }
        case 9 /* Document */ :
            {
                const domNode = node;
                return root(domNode, options);
            }
        case 10 /* Document type */ :
            {
                return doctype();
            }
        case 11 /* Document fragment */ :
            {
                const domNode = node;
                return root(domNode, options);
            }
        default:
            {
                return undefined;
            }
    }
}
/**
 * Transform a document.
 *
 * @param {Document | DocumentFragment} node
 *   DOM node to transform.
 * @param {Options} options
 *   Configuration.
 * @returns {HastRoot}
 *   Equivalent hast node.
 */ function root(node, options) {
    return {
        type: 'root',
        children: all(node, options)
    };
}
/**
 * Transform a doctype.
 *
 * @returns {HastDoctype}
 *   Equivalent hast node.
 */ function doctype() {
    return {
        type: 'doctype'
    };
}
/**
 * Transform a text.
 *
 * @param {Text} node
 *   DOM node to transform.
 * @returns {HastText}
 *   Equivalent hast node.
 */ function text(node) {
    return {
        type: 'text',
        value: node.nodeValue || ''
    };
}
/**
 * Transform a comment.
 *
 * @param {Comment} node
 *   DOM node to transform.
 * @returns {HastComment}
 *   Equivalent hast node.
 */ function comment(node) {
    return {
        type: 'comment',
        value: node.nodeValue || ''
    };
}
/**
 * Transform an element.
 *
 * @param {Element} node
 *   DOM node to transform.
 * @param {Options} options
 *   Configuration.
 * @returns {HastElement}
 *   Equivalent hast node.
 */ function element(node, options) {
    const space = node.namespaceURI;
    const x = space === webNamespaces.svg ? __TURBOPACK__imported__module__346367__["s"] : __TURBOPACK__imported__module__346367__["h"];
    const tagName = space === webNamespaces.html ? node.tagName.toLowerCase() : node.tagName;
    /** @type {DocumentFragment | Element} */ const content = // @ts-expect-error: DOM types are wrong, content can exist.
    space === webNamespaces.html && tagName === 'template' ? node.content : node;
    const attributes = node.getAttributeNames();
    /** @type {Record<string, string>} */ const properties = {};
    let index = -1;
    while(++index < attributes.length){
        properties[attributes[index]] = node.getAttribute(attributes[index]) || '';
    }
    return x(tagName, properties, all(content, options));
}
/**
 * Transform child nodes in a parent.
 *
 * @param {Document | DocumentFragment | Element} node
 *   DOM node to transform.
 * @param {Options} options
 *   Configuration.
 * @returns {Array<HastRootContent>}
 *   Equivalent hast nodes.
 */ function all(node, options) {
    const nodes = node.childNodes;
    /** @type {Array<HastRootContent>} */ const children = [];
    let index = -1;
    while(++index < nodes.length){
        const child = transform(nodes[index], options);
        if (child !== undefined) {
            // @ts-expect-error Assume no document inside document.
            children.push(child);
        }
    }
    return children;
}
;
const parser = new DOMParser();
function fromHtmlIsomorphic(value, options) {
    const node = options?.fragment ? parseFragment(value) : parser.parseFromString(value, 'text/html');
    return fromDom(node);
}
/**
 * Parse as a fragment.
 *
 * @param {string} value
 * @returns {DocumentFragment}
 */ function parseFragment(value) {
    const template = document.createElement('template');
    template.innerHTML = value;
    return template.content;
}
// MERGED MODULE: [project]/node_modules/hast-util-to-text/lib/index.js [app-client] (ecmascript)
;
/**
 * @import {Comment, Element, Nodes, Parents, Text} from 'hast'
 */ /**
 * @typedef BreakForce
 *   Forced break.
 * @property {'\t' | '\n'} value
 *   Value.
 */ /**
 * @typedef {0 | 1 | 2} BreakNumber
 *   Specific break:
 *
 *   *   `0` — collapsible space
 *   *   `1` — line ending
 *   *   `2` — blank line
 */ /**
 * @typedef CollectionInfo
 *   Info on current collection.
 * @property {boolean | undefined} [rowAfter]
 *   Whether a row comes later in the nearest table, after the current node or
 *   after the row group it is in.
 * @property {Whitespace} whitespace
 *   Current whitespace setting.
 */ /**
 * @typedef {BreakForce | BreakNumber | string} Item
 *   Item in a collection.
 */ /**
 * @typedef Options
 *   Configuration.
 * @property {Whitespace | null | undefined} [whitespace='normal']
 *   Initial CSS whitespace setting to use (default: `'normal'`).
 */ /**
 * @typedef {'normal' | 'nowrap' | 'pre' | 'pre-wrap'} Whitespace
 *   Valid and useful whitespace values (from CSS).
 */ /** @type {BreakForce} */ const forcedLineFeed = {
    value: '\n'
};
/** @type {BreakForce} */ const forcedTab = {
    value: '\t'
};
const searchLineFeeds = /\n/g;
const searchTabOrSpaces = /[\t ]+/g;
const startsWithTabOrSpace = /^[\t ]/;
const endsWithTabOrSpace = /[\t ]$/;
const trimTabOrSpaces = /^[\t ]+|[\t ]+$/g;
const whitespaceOnly = /^[\t\n\f\r ]+$/;
const tablePartNames = new Set([
    'caption',
    'col',
    'colgroup',
    'tbody',
    'td',
    'tfoot',
    'th',
    'thead',
    'tr'
]);
// Note that we don’t need to include void elements here as they don’t have text.
// See: <https://github.com/wooorm/html-void-elements>
const notRenderedNames = new Set([
    // List from: <https://html.spec.whatwg.org/multipage/rendering.html#hidden-elements>
    'datalist',
    'head',
    'noembed',
    'noframes',
    'noscript',
    'rp',
    'script',
    'style',
    'template',
    'title'
]);
// See: <https://html.spec.whatwg.org/multipage/rendering.html#the-css-user-agent-style-sheet-and-presentational-hints>
const blockOrCaptionNames = new Set([
    'address',
    'article',
    'aside',
    'blockquote',
    'body',
    'caption',
    'center',
    'dd',
    'dialog',
    'dir',
    'dl',
    'dt',
    'div',
    'figure',
    'figcaption',
    'footer',
    'form',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'header',
    'hgroup',
    'hr',
    'html',
    'legend',
    'li',
    'listing',
    'main',
    'menu',
    'nav',
    'ol',
    'p',
    'plaintext',
    'pre',
    'section',
    'ul',
    'xmp' // Flow content (legacy)
]);
function toText(tree, options) {
    const options_ = options || {};
    const children = 'children' in tree ? tree.children : [];
    // The edges of inline elements are not block boundaries.
    const inline = tree.type === 'element' && tree.tagName !== 'p' && tree.tagName !== 'table' && !blockOrCaptionNames.has(tree.tagName) && !tablePartNames.has(tree.tagName);
    let inTable = false;
    if (tree.type === 'element') {
        inTable = tree.tagName === 'table' || rowGroup(tree);
    }
    const whitespace = inferWhitespace(tree, {
        whitespace: options_.whitespace || 'normal'
    });
    /** @type {Array<Item>} */ const results = [];
    // Treat `text` and `comment` as having normal white-space.
    // This deviates from the spec as in the DOM the node’s `.data` has to be
    // returned.
    // If you want that behavior use `hast-util-to-string`.
    // All other nodes are later handled as if they are `element`s (so the
    // algorithm also works on a `root`).
    // Nodes without children are treated as a void element, so `doctype` is thus
    // ignored.
    if (tree.type === 'text' || tree.type === 'comment') {
        append(results, collectText(tree));
    }
    // 1.  If this element is not being rendered, or if the user agent is a
    //     non-CSS user agent, then return the same value as the textContent IDL
    //     attribute on this element.
    //
    //     Note: we’re not supporting stylesheets so we’re acting as if the node
    //     is rendered.
    //
    //     If you want that behavior use `hast-util-to-string`.
    //     Important: we’ll have to account for this later though.
    // 2.  Let results be a new empty list.
    let index = -1;
    // 3.  For each child node node of this element:
    while(++index < children.length){
        // 3.1. Let current be the list resulting in running the inner text
        //      collection steps with node.
        //      Each item in results will either be a JavaScript string or a
        //      positive integer (a required line break count).
        // 3.2. For each item item in current, append item to results.
        append(results, renderedTextCollection(children[index], index, tree, {
            rowAfter: inTable ? inferRowAfter(tree, index, undefined) : undefined,
            whitespace
        }));
    }
    // 4.  Remove any items from results that are the empty string.
    // 5.  Remove any runs of consecutive required line break count items at the
    //     start or end of results.
    // 6.  Replace each remaining run of consecutive required line break count
    //     items with a string consisting of as many U+000A LINE FEED (LF)
    //     characters as the maximum of the values in the required line break
    //     count items.
    //     Note: a run of only `0`s (collapsible spaces) is a space, unless it is
    //     next to a forced break, or at the edge of a block.
    let force = false;
    /** @type {Array<string>} */ const result = [];
    /** @type {number | undefined} */ let count = inline ? -1 : undefined;
    index = -1;
    while(++index < results.length){
        const value = results[index];
        if (typeof value === 'number') {
            if (count !== undefined && value > count) count = value;
        } else if (value) {
            const forceBefore = force;
            force = typeof value === 'object';
            if (count !== undefined && count > (force || forceBefore ? 0 : -1) && (result.length > 0 || count === 0)) {
                result.push('\n'.repeat(count) || ' ');
            }
            count = -1;
            result.push(typeof value === 'object' ? value.value : value);
        }
    }
    if (inline && count === 0 && !force) {
        result.push(' ');
    }
    // 7.  Return the concatenation of the string items in results.
    return result.join('');
}
/**
 * <https://html.spec.whatwg.org/multipage/dom.html#rendered-text-collection-steps>
 *
 * @param {Nodes} node
 *   Node.
 * @param {number} index
 *   Index of `node` in `parent`.
 * @param {Parents} parent
 *   Parent of `node`.
 * @param {CollectionInfo} info
 *   Info on current collection.
 * @returns {Array<Item>}
 *   Items.
 */ function renderedTextCollection(node, index, parent, info) {
    if (node.type === 'element') {
        return collectElement(node, index, parent, info);
    }
    if (node.type === 'text') {
        // White space in a table, row group, or row, between table parts, is not
        // rendered.
        //
        // See: <https://drafts.csswg.org/css-tables-3/#fixup-algorithm>
        if (whitespaceOnly.test(node.value) && parent.type === 'element' && (parent.tagName === 'table' || parent.tagName === 'tr' || rowGroup(parent))) {
            const before = parent.children[index - 1];
            const after = parent.children[index + 1];
            if ((!before || before.type === 'element' && tablePartNames.has(before.tagName)) && (!after || after.type === 'element' && tablePartNames.has(after.tagName))) {
                return [];
            }
        }
        return info.whitespace === 'normal' ? collectText(node) : collectPreText(node);
    }
    return [];
}
/**
 * Collect an element.
 *
 * @param {Element} node
 *   Element node.
 * @param {number} position
 *   Index of `node` in `parent`.
 * @param {Parents} parent
 *   Parent of `node`.
 * @param {CollectionInfo} info
 *   Info on current collection.
 * @returns {Array<Item>}
 *   Items.
 */ function collectElement(node, position, parent, info) {
    // First we infer the `white-space` property.
    const whitespace = inferWhitespace(node, info);
    const children = node.children || [];
    const inTable = node.tagName === 'table' || rowGroup(node);
    let index = -1;
    /** @type {Array<Item>} */ const items = [];
    // We’re ignoring point 3, and exiting without any content here, because we
    // deviated from the spec in `toText` at step 3.
    if (notRenderedNames.has(node.tagName) || // Hidden attribute.
    node.properties?.hidden || node.tagName === 'dialog' && !node.properties?.open) {
        return items;
    }
    /** @type {BreakNumber | undefined} */ let prefix;
    /** @type {BreakForce | BreakNumber | undefined} */ let suffix;
    // 2.  If node’s computed value of `visibility` is not `visible`, then return
    //     items.
    //
    //     Note: Ignored, as everything is visible by default user agent styles.
    // 3.  If node is not being rendered, then return items. [...]
    //
    //     Note: We already did this above.
    // See `collectText` for step 4.
    // 5.  If node is a `<br>` element, then append a string containing a single
    //     U+000A LINE FEED (LF) character to items.
    if (node.tagName === 'br') {
        suffix = forcedLineFeed;
    } else if (row(node) && (info.rowAfter || after(parent, position, row))) {
        suffix = forcedLineFeed;
    } else if (node.tagName === 'p') {
        prefix = 2;
        suffix = 2;
    } else if (blockOrCaptionNames.has(node.tagName)) {
        prefix = 1;
        suffix = 1;
    }
    // 1.  Let items be the result of running the inner text collection steps with
    //     each child node of node in tree order, and then concatenating the
    //     results to a single list.
    while(++index < children.length){
        append(items, renderedTextCollection(children[index], index, node, {
            rowAfter: inTable ? inferRowAfter(node, index, info.rowAfter) : undefined,
            whitespace
        }));
    }
    // 6.  If node’s computed value of `display` is `table-cell`, and node’s CSS
    //     box is not the last `table-cell` box of its enclosing `table-row` box,
    //     then append a string containing a single U+0009 CHARACTER TABULATION
    //     (tab) character to items.
    //
    //     See: <https://html.spec.whatwg.org/multipage/rendering.html#tables-2>
    if (cell(node) && after(parent, position, cell)) {
        items.push(forcedTab);
    }
    // Add the pre- and suffix.
    if (prefix) items.unshift(prefix);
    if (suffix) items.push(suffix);
    return items;
}
/**
 * 4.  If node is a Text node, then for each CSS text box produced by node,
 *     in content order, compute the text of the box after application of the
 *     CSS `white-space` processing rules and `text-transform` rules, set
 *     items to the list of the resulting strings, and return items.
 *     The CSS `white-space` processing rules are slightly modified:
 *     collapsible spaces at the end of lines are always collapsed, but they
 *     are only removed if the line is the last line of the block, or it ends
 *     with a br element.
 *     Soft hyphens should be preserved.
 *
 *     Note: See `collectText` and `collectPreText`.
 *     Note: we don’t deal with `text-transform`, no element has that by
 *     default.
 *
 * See: <https://drafts.csswg.org/css-text/#white-space-phase-1>
 *
 * @param {Comment | Text} node
 *   Text node.
 * @returns {Array<Item>}
 *   Result.
 */ function collectText(node) {
    // […] ignoring bidi formatting characters (characters with the
    // Bidi_Control property [UAX9]: ALM, LTR, RTL, LRE-RLO, LRI-PDI) as if
    // they were not there.
    const value = String(node.value).replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, '');
    /** @type {Array<string>} */ const lines = [];
    /** @type {Array<Item>} */ const result = [];
    let start = 0;
    // Collapsible spaces at the start or end of the node collapse with spaces
    // around it, or are removed at the start or end of a line, so they are
    // added as `0`.
    if (startsWithTabOrSpace.test(value)) result.push(0);
    while(start <= value.length){
        searchLineFeeds.lastIndex = start;
        const match = searchLineFeeds.exec(value);
        const end = match && 'index' in match ? match.index : value.length;
        lines.push(trimAndCollapseSpacesAndTabs(value.slice(start, end)));
        start = end + 1;
    }
    // Collapsible segment breaks are transformed for rendering according to the
    // segment break transformation rules.
    // So here we jump to 4.1.2 of [CSSTEXT]:
    // Any collapsible segment break immediately following another collapsible
    // segment break is removed
    let index = -1;
    /** @type {BreakNumber | undefined} */ let join;
    while(++index < lines.length){
        // *   If the character immediately before or immediately after the segment
        //     break is the zero-width space character (U+200B), then the break is
        //     removed, leaving behind the zero-width space.
        if (lines[index].charCodeAt(lines[index].length - 1) === 0x20_0b /* ZWSP */  || index < lines.length - 1 && lines[index + 1].charCodeAt(0) === 0x20_0b) {
            result.push(lines[index]);
            join = undefined;
        } else if (lines[index]) {
            if (typeof join === 'number') result.push(join);
            result.push(lines[index]);
            join = 0;
        } else if (index === 0 || index === lines.length - 1) {
            // If this line is empty, and it’s the first or last, add a space.
            // Note that this function is only called in normal whitespace, so we
            // don’t worry about `pre`.
            result.push(0);
        }
    }
    if (endsWithTabOrSpace.test(value)) result.push(0);
    return result;
}
/**
 * Collect a text node as “pre” whitespace.
 *
 * @param {Text} node
 *   Text node.
 * @returns {Array<Item>}
 *   Result.
 */ function collectPreText(node) {
    return [
        String(node.value)
    ];
}
/**
 * 3.  Every collapsible tab is converted to a collapsible space (U+0020).
 * 4.  Any collapsible space immediately following another collapsible
 *     space—even one outside the boundary of the inline containing that
 *     space, provided both spaces are within the same inline formatting
 *     context—is collapsed to have zero advance width. (It is invisible,
 *     but retains its soft wrap opportunity, if any.)
 *
 * Note: spaces at the start and end of the node are handled in
 * `collectText`.
 *
 * @param {string} value
 *   Value to collapse.
 * @returns {string}
 *   Result.
 */ function trimAndCollapseSpacesAndTabs(value) {
    return value.replace(trimTabOrSpaces, '').replace(searchTabOrSpaces, ' ');
}
/**
 * Figure out the whitespace of a node.
 *
 * We don’t support void elements here (so `nobr wbr` -> `normal` is ignored).
 *
 * @param {Nodes} node
 *   Node (typically `Element`).
 * @param {CollectionInfo} info
 *   Info on current collection.
 * @returns {Whitespace}
 *   Applied whitespace.
 */ function inferWhitespace(node, info) {
    if (node.type === 'element') {
        switch(node.tagName){
            case 'listing':
            case 'plaintext':
            case 'xmp':
                {
                    return 'pre';
                }
            case 'nobr':
                {
                    return 'nowrap';
                }
            case 'pre':
                {
                    return node.properties?.wrap ? 'pre-wrap' : 'pre';
                }
            case 'td':
            case 'th':
                {
                    return node.properties?.noWrap ? 'nowrap' : info.whitespace;
                }
            case 'textarea':
                {
                    return 'pre-wrap';
                }
            default:
        }
    }
    return info.whitespace;
}
/**
 * Check if a row comes later in a table.
 *
 * @param {Nodes} parent
 *   Table or row group.
 * @param {number} index
 *   Index of child in `parent`.
 * @param {boolean | undefined} rowAfter
 *   Whether a row comes after `parent`, if it is a row group.
 * @returns {boolean | undefined}
 *   Whether a row comes after the child in the nearest table.
 */ function inferRowAfter(parent, index, rowAfter) {
    return parent.type === 'element' && parent.tagName === 'table' ? after(parent, index, rowOrRowGroupWithRow) : rowAfter;
}
/**
 * Check if an element after `index` in `parent` passes `test`.
 *
 * @param {Parents} parent
 *   Parent.
 * @param {number} index
 *   Index of a child in `parent`; elements after it are checked.
 * @param {(node: Element) => boolean} test
 *   Check.
 * @returns {boolean}
 *   Whether an element after `index` passes `test`.
 */ function after(parent, index, test) {
    while(++index < parent.children.length){
        const child = parent.children[index];
        if (child.type === 'element' && test(child)) return true;
    }
    return false;
}
/**
 * Append items to a list; without `...spread` which overflows.
 *
 * @template Kind
 *   Item.
 * @param {Array<Kind>} list
 *   List to append to.
 * @param {Array<Kind>} items
 *   Items to append.
 * @returns {undefined}
 *   Nothing.
 */ function append(list, items) {
    let index = -1;
    while(++index < items.length){
        list.push(items[index]);
    }
}
/**
 * Check if an element is a cell.
 *
 * @param {Element} node
 *   Element.
 * @returns {boolean}
 *   Whether `node` is a cell.
 */ function cell(node) {
    return node.tagName === 'td' || node.tagName === 'th';
}
/**
 * Check if an element is a row group; hot path so a basic regular function.
 *
 * @param {Element} node
 *   Element.
 * @returns {boolean}
 *   Whether `node` is a row group.
 */ function rowGroup(node) {
    return node.tagName === 'tbody' || node.tagName === 'tfoot' || node.tagName === 'thead';
}
/**
 * Check if an element is a row, or a row group with a row.
 *
 * @param {Element} node
 *   Element.
 * @returns {boolean}
 *   Whether `node` is a row or a row group with a row.
 */ function rowOrRowGroupWithRow(node) {
    if (row(node)) return true;
    if (rowGroup(node)) {
        let index = -1;
        while(++index < node.children.length){
            const child = node.children[index];
            if (child.type === 'element' && row(child)) return true;
        }
    }
    return false;
}
/**
 * Check if an element is a row.
 *
 * @param {Element} node
 *   Element.
 * @returns {boolean}
 *   Whether `node` is a row.
 */ function row(node) {
    return node.tagName === 'tr';
}
var __TURBOPACK__imported__module__716400__ = __turbopack_context__.i(716400);
var __TURBOPACK__imported__module__733644__ = __turbopack_context__.i(733644);
;
;
;
;
/** @type {Readonly<Options>} */ const emptyOptions = {};
/** @type {ReadonlyArray<unknown>} */ const emptyClasses = [];
function rehypeKatex(options) {
    const settings = options || emptyOptions;
    /**
   * Transform.
   *
   * @param {Root} tree
   *   Tree.
   * @param {VFile} file
   *   File.
   * @returns {undefined}
   *   Nothing.
   */ return function(tree, file) {
        (0, __TURBOPACK__imported__module__733644__["j"])(tree, 'element', function(element, parents) {
            const classes = Array.isArray(element.properties.className) ? element.properties.className : emptyClasses;
            // This class can be generated from markdown with ` ```math `.
            const languageMath = classes.includes('language-math');
            // This class is used by `remark-math` for flow math (block, `$$\nmath\n$$`).
            const mathDisplay = classes.includes('math-display');
            // This class is used by `remark-math` for text math (inline, `$math$`).
            const mathInline = classes.includes('math-inline');
            let displayMode = mathDisplay;
            // Any class is fine.
            if (!languageMath && !mathDisplay && !mathInline) {
                return;
            }
            let parent = parents[parents.length - 1];
            let scope = element;
            // If this was generated with ` ```math `, replace the `<pre>` and use
            // display.
            if (element.tagName === 'code' && languageMath && parent && parent.type === 'element' && parent.tagName === 'pre') {
                scope = parent;
                parent = parents[parents.length - 2];
                displayMode = true;
            }
            /* c8 ignore next -- verbose to test. */ if (!parent) return;
            const value = toText(scope, {
                whitespace: 'pre'
            });
            /** @type {Array<ElementContent> | string | undefined} */ let result;
            try {
                result = __TURBOPACK__imported__module__716400__["f"].renderToString(value, {
                    ...settings,
                    displayMode,
                    throwOnError: true
                });
            } catch (error) {
                const cause = error;
                const ruleId = cause.name.toLowerCase();
                file.message('Could not render math with KaTeX', {
                    ancestors: [
                        ...parents,
                        element
                    ],
                    cause,
                    place: element.position,
                    ruleId,
                    source: 'rehype-katex'
                });
                // KaTeX *should* handle `ParseError` itself, but not others.
                // it doesn’t always:
                // <https://github.com/remarkjs/react-markdown/issues/853>
                try {
                    result = __TURBOPACK__imported__module__716400__["f"].renderToString(value, {
                        ...settings,
                        displayMode,
                        strict: 'ignore',
                        throwOnError: false
                    });
                } catch  {
                    // Generate similar markup if this is an other error.
                    // See: <https://github.com/KaTeX/KaTeX/blob/5dc7af0/docs/error.md>.
                    result = [
                        {
                            type: 'element',
                            tagName: 'span',
                            properties: {
                                className: [
                                    'katex-error'
                                ],
                                style: 'color:' + (settings.errorColor || '#cc0000'),
                                title: String(error)
                            },
                            children: [
                                {
                                    type: 'text',
                                    value
                                }
                            ]
                        }
                    ];
                }
            }
            if (typeof result === 'string') {
                const root = fromHtmlIsomorphic(result, {
                    fragment: true
                });
                // Cast as we don’t expect `doctypes` in KaTeX result.
                result = root.children;
            }
            const index = parent.children.indexOf(scope);
            parent.children.splice(index, 1, ...result);
            return __TURBOPACK__imported__module__733644__["q"];
        });
    };
}
__turbopack_context__.s([
    "f",
    0,
    rehypeKatex
], 930380);
})]);})()