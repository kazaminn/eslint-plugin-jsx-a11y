"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = getImplicitRoleForSelect;
var _jsxAstUtils = require("jsx-ast-utils");
/**
 * Returns the implicit role for a select tag depending on attributes.
 *
 * @see https://www.w3.org/TR/html-aria/#el-select
 */
function getImplicitRoleForSelect(attributes) {
  var multiple = (0, _jsxAstUtils.getProp)(attributes, 'multiple');
  if (multiple && (0, _jsxAstUtils.getLiteralPropValue)(multiple)) {
    return 'listbox';
  }
  var size = (0, _jsxAstUtils.getProp)(attributes, 'size');
  var sizeValue = size && (0, _jsxAstUtils.getLiteralPropValue)(size);
  return sizeValue > 1 ? 'listbox' : 'combobox';
}
module.exports = exports.default;