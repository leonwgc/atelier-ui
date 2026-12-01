import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import ts from 'typescript';
import type { Plugin } from 'vite';

// Each exported FooExample is a live demo for the prop "foo". Include only
// its imports and local fixtures when presenting the standalone source.
function references(node: ts.Node) {
  const names = new Set<string>();
  function visit(child: ts.Node) {
    if (ts.isIdentifier(child)) {
      const parent = child.parent;
      if ((ts.isJsxAttribute(parent) || ts.isPropertyAssignment(parent) || ts.isPropertyAccessExpression(parent)) && parent.name === child) return;
      names.add(child.text);
    }
    ts.forEachChild(child, visit);
  }
  visit(node);
  return names;
}

function bindingNames(name: ts.BindingName): string[] {
  if (ts.isIdentifier(name)) return [name.text];
  return name.elements.flatMap(element => ts.isBindingElement(element) ? bindingNames(element.name) : []);
}

export function propExampleSource(): Plugin {
  return {
    name: 'atelier-prop-examples',
    enforce: 'pre',
    load(id) {
      if (!id.endsWith('.tsx?prop-examples')) return;
      const file = id.slice(0, id.indexOf('?'));
      this.addWatchFile(file);
      const ast = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      const imports = ast.statements.filter(ts.isImportDeclaration);
      const declarations = new Map<string, ts.Statement>();
      const entries: string[] = [];
      for (const statement of ast.statements) {
        if (ts.isVariableStatement(statement)) {
          for (const decl of statement.declarationList.declarations) {
            for (const name of bindingNames(decl.name)) declarations.set(name, statement);
          }
        }
        if (!ts.isFunctionDeclaration(statement) || !statement.name) continue;
        const name = statement.name.text;
        if (!statement.modifiers?.some(mod => mod.kind === ts.SyntaxKind.ExportKeyword)) {
          declarations.set(name, statement);
          continue;
        }
        const prop = name.charAt(0).toLowerCase() + name.slice(1, -'Example'.length);
        const used = references(statement);
        const fixtures = new Set<ts.Statement>();
        for (const identifier of used) {
          const fixture = declarations.get(identifier);
          if (!fixture || fixtures.has(fixture)) continue;
          fixtures.add(fixture);
          for (const dependency of references(fixture)) used.add(dependency);
        }
        const lines: string[] = [];
        for (const decl of imports) {
          const bindings = decl.importClause?.namedBindings;
          if (!bindings || !ts.isNamedImports(bindings)) continue;
          const names = bindings.elements.filter(binding => used.has(binding.name.text));
          if (!names.length) continue;
          const path = decl.moduleSpecifier.getText(ast).replace('../../src/entries/', 'atelier-ui/');
          lines.push(`import { ${names.map(binding => binding.getText(ast)).join(', ')} } from ${path};`);
        }
        const code = [lines.join('\n'), ...ast.statements.filter(item => fixtures.has(item)).map(item => item.getText(ast)),
          statement.getText(ast).replace('export function ', 'export default function ')].join('\n\n');
        entries.push(`{ prop: ${JSON.stringify(prop)}, Demo: examples.${name}, code: ${JSON.stringify(code)} }`);
      }
      return `import * as examples from ${JSON.stringify('./' + basename(file))};\nexport default [${entries.join(',\n')}];`;
    },
  };
}
