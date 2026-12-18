import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../', import.meta.url));
const require = createRequire(path.join(root, 'package.json'));
const ts = require('typescript');
export const React = require('react');
const navigationEnvironment = { path: '/', state: {}, calls: [] };
export function setNavigationEnvironment(path, state = {}, globalRouterUnavailable = false) {
  navigationEnvironment.path = path;
  navigationEnvironment.state = state;
  navigationEnvironment.globalRouterUnavailable = globalRouterUnavailable;
  navigationEnvironment.calls = [];
  return navigationEnvironment;
}
const { renderToStaticMarkup } = require('react-dom/server');
const loaded = new Map();
let records = [];
const flatten = (style) =>
  Array.isArray(style) ? Object.assign({}, ...style.filter(Boolean).map(flatten)) : style || {};
function host(name, tag = 'div') {
  return function Host(props) {
    const style = flatten(
      typeof props.style === 'function' ? props.style({ pressed: false }) : props.style,
    );
    records.push({ host: name, ...props, style });
    // Host adapter for Node component-contract tests, NOT a React Native renderer.
    return React.createElement(
      tag,
      { 'data-host': name, style: { ...style, flexDirection: style.flexDirection || 'column' } },
      ['input', 'img'].includes(tag) ? undefined : props.children,
    );
  };
}
const native = Object.fromEntries(
  [
    'View',
    'Text',
    'Pressable',
    'TextInput',
    'Image',
    'ActivityIndicator',
    'ScrollView',
    'KeyboardAvoidingView',
  ].map((n) => [
    n,
    host(n, n === 'Text' ? 'span' : n === 'TextInput' ? 'input' : n === 'Image' ? 'img' : 'div'),
  ]),
);
class AnimatedValue {
  constructor(value) {
    this.value = value;
  }
  interpolate({ outputRange }) {
    return outputRange[0];
  }
  setValue(value) {
    this.value = value;
  }
  stopAnimation() {}
}
native.Animated = {
  Value: AnimatedValue,
  View: native.View,
  timing: (value, config) => ({
    start: (callback) => {
      value.setValue(config.toValue);
      callback?.({ finished: true });
    },
    stop: () => {},
  }),
};
native.Easing = { cubic: (value) => value, out: (easing) => easing };
native.AccessibilityInfo = {
  addEventListener: () => ({ remove: () => {} }),
  isReduceMotionEnabled: () => Promise.resolve(false),
};
native.Platform = { OS: 'web' };
let keyboardEnvironment={visible:false,top:undefined,bounds:{},measured:[]};
native.Keyboard={isVisible:()=>keyboardEnvironment.visible,metrics:()=>keyboardEnvironment.top===undefined?undefined:{screenY:keyboardEnvironment.top},addListener:()=>({remove(){}})};
native.TextInput.State={currentlyFocusedInput:()=>null};
native.UIManager={measureInWindow:(target,callback)=>{keyboardEnvironment.measured.push(target);const b=keyboardEnvironment.bounds[target];if(b)callback(...b);}};
export function setKeyboardEnvironment(options={}) {
  const previous=keyboardEnvironment;const previousPlatform=native.Platform.OS;
  keyboardEnvironment={visible:true,top:500,bounds:{},measured:[],...options};native.Platform.OS='android';
  return {...keyboardEnvironment,restore(){keyboardEnvironment=previous;native.Platform.OS=previousPlatform;}};
}
let fontScale=1;
export function setFontScale(value) {fontScale=value;}
native.useWindowDimensions=()=>({width:390,height:844,scale:1,fontScale});
native.StyleSheet = { create: (x) => x };
export function loadComponent(relative) {
  const filename = path.resolve(root, relative);
  if (loaded.has(filename)) return loaded.get(filename).exports;
  const module = { exports: {} };
  loaded.set(filename, module);
  const source = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: filename,
  }).outputText;
  function localRequire(name) {
    if (name === 'react-native') return native;
    if (name === 'react-native-safe-area-context') return { SafeAreaView: native.View };
    if (name === 'expo-router')
      return {
        usePathname: () => navigationEnvironment.path,
          useLocalSearchParams: () => ({}),
        useRouter: () => ({ replace: (r) => navigationEnvironment.calls.push(r) }),
        router: { replace: (r) => {if(navigationEnvironment.globalRouterUnavailable)throw Error('Imperative router unavailable');navigationEnvironment.calls.push(r);} },
      };
    if (name.endsWith('/PrototypeProvider'))
      return { usePrototype: () => navigationEnvironment.state };
    if (name.endsWith('.json')) return JSON.parse(fs.readFileSync(path.resolve(path.dirname(filename),name),'utf8'));
    if (/\.(png|webp|jpg)$/.test(name)) return path.resolve(path.dirname(filename), name);
    if (!name.startsWith('.')) return require(name);
    const base = path.resolve(path.dirname(filename), name);
    const resolved = [base, `${base}.tsx`, `${base}.ts`, path.join(base, 'index.ts')].find(
      (p) => fs.existsSync(p) && fs.statSync(p).isFile(),
    );
    if (!resolved) throw new Error(`Cannot resolve ${name} from ${filename}`);
    return loadComponent(resolved);
  }
  new Function('require', 'module', 'exports', source)(localRequire, module, module.exports);
  return module.exports;
}
export function renderComponent(Component, props = {}, wrap = (children) => children) {
  records = [];
  const html = renderToStaticMarkup(wrap(React.createElement(Component, props)));
  return { html, records: [...records] };
}
