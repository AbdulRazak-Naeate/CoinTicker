#!/usr/bin/env ts-node
/* eslint-disable @typescript-eslint/no-require-imports */
/* import fs from 'fs';
import path from 'path';
import * as babelParser from '@babel/parser';
import traverse from '@babel/traverse';
import generate from '@babel/generator';
import * as t from '@babel/types'; */
const fs = require('fs');
const path = require('path');
const babelParser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');
// CLI args and defaults
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run') || args.includes('-d');
const apply = args.includes('--apply');
const dirIndex = args.findIndex(arg => arg === '--dir' || arg === '-D');
const targetDir = dirIndex >= 0 && args[dirIndex + 1] ? args[dirIndex + 1] : 'src';

// Helper: convert numeric or 'px' value to Tailwind spacing class
function getSpacingClass(prefix: string, raw: string | number): string {
  const num = typeof raw === 'number' ? raw : parseFloat(raw);
  if (!isNaN(num)) {
    const factor = num / 4;
    if (Number.isFinite(factor) && Math.round(factor * 4) === factor * 4) {
      const fixed = Math.round(factor * 2) / 2;
      const cls = fixed.toString().replace(/\.0$/, '');
      return `${prefix}-${cls}`;
    }
    return `${prefix}-[${num}px]`;
  }
  return '';
}

// Map a style property and value to Tailwind classes
function convertProp(key: string, val: t.Expression): string[] {
  const value = t.isNumericLiteral(val) || t.isStringLiteral(val) ? val.value.toString() : null;
  if (!value) return [];
  const classes: string[] = [];
  switch (key) {
    case 'margin': classes.push(getSpacingClass('m', value)); break;
    case 'marginTop': classes.push(getSpacingClass('mt', value)); break;
    case 'marginBottom': classes.push(getSpacingClass('mb', value)); break;
    case 'marginLeft': classes.push(getSpacingClass('ml', value)); break;
    case 'marginRight': classes.push(getSpacingClass('mr', value)); break;
    case 'padding': classes.push(getSpacingClass('p', value)); break;
    case 'paddingTop': classes.push(getSpacingClass('pt', value)); break;
    case 'paddingBottom': classes.push(getSpacingClass('pb', value)); break;
    case 'paddingLeft': classes.push(getSpacingClass('pl', value)); break;
    case 'paddingRight': classes.push(getSpacingClass('pr', value)); break;
    case 'display':
      if (value === 'none') classes.push('hidden');
      else if (value === 'flex') classes.push('flex');
      else if (value === 'block') classes.push('block');
      else if (value === 'inline') classes.push('inline');
      else if (value === 'inlineBlock') classes.push('inline-block');
      break;
    case 'textAlign':
      if (value === 'left') classes.push('text-left');
      else if (value === 'center') classes.push('text-center');
      else if (value === 'right') classes.push('text-right');
      else if (value === 'justify') classes.push('text-justify');
      break;
    case 'justifyContent':
      if (value === 'flex-start') classes.push('justify-start');
      else if (value === 'flex-end') classes.push('justify-end');
      else if (value === 'center') classes.push('justify-center');
      else if (value === 'space-between') classes.push('justify-between');
      else if (value === 'space-around') classes.push('justify-around');
      else if (value === 'space-evenly') classes.push('justify-evenly');
      break;
    case 'alignItems':
      if (value === 'flex-start') classes.push('items-start');
      else if (value === 'flex-end') classes.push('items-end');
      else if (value === 'center') classes.push('items-center');
      else if (value === 'stretch') classes.push('items-stretch');
      break;
    case 'flexDirection':
      if (value === 'row') classes.push('flex-row');
      else if (value === 'column') classes.push('flex-col');
      break;
    case 'flexWrap':
      if (value === 'wrap') classes.push('flex-wrap');
      else if (value === 'nowrap') classes.push('flex-nowrap');
      break;
    case 'position':
      if (value === 'absolute') classes.push('absolute');
      else if (value === 'relative') classes.push('relative');
      else if (value === 'fixed') classes.push('fixed');
      else if (value === 'sticky') classes.push('sticky');
      break;
    case 'fontWeight':
      const num = parseInt(value);
      if (!isNaN(num)) {
        if (num >= 700) classes.push('font-bold');
        else if (num >= 500) classes.push('font-medium');
        else classes.push('font-normal');
      } else if (value === 'bold') {
        classes.push('font-bold');
      }
      break;
    // Add more property cases as needed
  }
  return classes.filter(Boolean);
}

function collectFiles(dir: string): string[] {
  let results: string[] = [];
  for (const entry of fs.readdirSync(dir)) {
    const fullPath = path.join(dir, entry);
    if (fs.statSync(fullPath).isDirectory()) {
      results = results.concat(collectFiles(fullPath));
    } else if (/\.(jsx?|tsx?)$/.test(fullPath)) {
      results.push(fullPath);
    }
  }
  return results;
}

const files = collectFiles(targetDir);
let countReplaced = 0, countPartial = 0, countUnhandled = 0;

for (const file of files) {
  const code = fs.readFileSync(file, 'utf-8');
  const ast = babelParser.parse(code, { sourceType: 'module', plugins: ['jsx', 'typescript'] });
  let fileChanged = false, fullReplaced = false, partial = false, unhandled = false;

  traverse(ast, {
    JSXElement(path) {
      const opening = path.node.openingElement;
      const styleIndex = opening.attributes.findIndex(
        a => t.isJSXAttribute(a) && t.isJSXIdentifier(a.name, { name: 'style' })
      );
      if (styleIndex < 0) return;

      const styleAttr = opening.attributes[styleIndex] as t.JSXAttribute;
      if (!styleAttr.value || !t.isJSXExpressionContainer(styleAttr.value)) return;
      const expr = styleAttr.value.expression;
      if (!t.isObjectExpression(expr)) return;

      const props = expr.properties.filter(p =>
        t.isObjectProperty(p) && (t.isIdentifier(p.key) || t.isStringLiteral(p.key))
      ) as t.ObjectProperty[];

      const tailwindClasses: string[] = [];
      const remainingProps: t.ObjectProperty[] = [];

      for (const prop of props) {
        const key = t.isIdentifier(prop.key) ? prop.key.name : (prop.key as t.StringLiteral).value;
        if (t.isStringLiteral(prop.value) || t.isNumericLiteral(prop.value)) {
          const classes = convertProp(key, prop.value);
          if (classes.length) {
            tailwindClasses.push(...classes);
            continue;
          }
        }
        remainingProps.push(prop);
      }

      if (tailwindClasses.length) {
        const classIdx = opening.attributes.findIndex(a =>
          t.isJSXAttribute(a) && t.isJSXIdentifier(a.name, { name: 'className' })
        );
        if (classIdx < 0) {
          opening.attributes.push(
            t.jsxAttribute(t.jsxIdentifier('className'), t.stringLiteral(tailwindClasses.join(' ')))
          );
        } else {
          const classAttr = opening.attributes[classIdx] as t.JSXAttribute;
          if (classAttr.value && t.isStringLiteral(classAttr.value)) {
            classAttr.value.value = (classAttr.value.value + ' ' + tailwindClasses.join(' ')).trim();
          } else {
            remainingProps.push(...props.filter(p => !remainingProps.includes(p)));
          }
        }
      }

      if (remainingProps.length === 0) {
        opening.attributes.splice(styleIndex, 1);
        fileChanged = true; fullReplaced = true;
      } else if (remainingProps.length < props.length) {
        styleAttr.value = t.jsxExpressionContainer(t.objectExpression(remainingProps));
        fileChanged = true; partial = true;
      } else {
        unhandled = true;
      }
    }
  });

  if (fileChanged) {
    const output = generate(ast, {}, code).code;
    if (apply) {
      fs.writeFileSync(file, output, 'utf-8');
    }
  }
  if (fullReplaced) countReplaced++;
  if (partial) countPartial++;
  if (unhandled) countUnhandled++;
}

console.log(`
Tailwind Conversion Summary:
 - Fully replaced: ${countReplaced}
 - Partially converted: ${countPartial}
 - Unhandled: ${countUnhandled}
${dryRun ? '(Dry-run mode: no files were modified.)' : ''}`);
