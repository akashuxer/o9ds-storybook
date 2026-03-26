import{j as e}from"./jsx-runtime-CFY_2KVU.js";import{r as l}from"./index-Dq4ZvVuH.js";import"./_commonjsHelpers-CqkleIqs.js";const a=l.forwardRef(function({label:oe,checked:m=!1,indeterminate:o=!1,disabled:g=!1,required:C=!1,invalid:y=!1,value:_="",name:le,loading:v=!1,onChange:s,onFocus:ne,onBlur:te,className:re,...de},ie){const R=`o9ds-checkbox-${l.useId()}`,f=l.useRef(null);l.useEffect(()=>{f.current&&(f.current.indeterminate=o)},[o]);const be=["o9ds-checkbox",v&&"loading",g&&"is-disabled",o&&"indeterminate",y&&"has-error",re].filter(Boolean).join(" "),he=o?"mixed":m?"true":"false";function ke(){g||v||(o?s==null||s({checked:!0,value:_}):s==null||s({checked:!m,value:_}))}return e.jsxs("label",{ref:ie,className:be,htmlFor:R,"aria-checked":he,"aria-busy":v||void 0,...de,children:[e.jsx("input",{ref:f,id:R,className:"o9ds-checkbox__input",type:"checkbox",name:le,value:_,checked:m,disabled:g,required:C,"aria-invalid":y||void 0,"aria-required":C||void 0,onChange:ke,onFocus:ne,onBlur:te}),e.jsx("span",{className:"o9ds-checkbox__box",children:e.jsx("span",{className:"o9ds-checkbox__checkmark"})}),e.jsx("span",{className:"o9ds-checkbox__lbl",children:oe})]})});a.__docgenInfo={description:"",methods:[],displayName:"O9Checkbox",props:{label:{required:!0,tsType:{name:"string"},description:""},checked:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},indeterminate:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},value:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}},name:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(detail: { checked: boolean; value: string }) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ checked: boolean; value: string }",signature:{properties:[{key:"checked",value:{name:"boolean",required:!0}},{key:"value",value:{name:"string",required:!0}}]}},name:"detail"}],return:{name:"void"}}},description:""},onFocus:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:""},onBlur:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:""}},composes:["Omit"]};const ge={title:"Components/Inputs/Selection Controls/O9Checkbox",component:a,tags:["autodocs"],argTypes:{label:{control:{type:"text"},description:"Visible label text beside the checkbox"},checked:{control:{type:"boolean"},description:"Whether the checkbox is checked",table:{defaultValue:{summary:"false"}}},indeterminate:{control:{type:"boolean"},description:"Partially checked state for parent checkboxes",table:{defaultValue:{summary:"false"}}},disabled:{control:{type:"boolean"},description:"Prevents interaction",table:{defaultValue:{summary:"false"}}},required:{control:{type:"boolean"},description:"Field is required for form submission",table:{defaultValue:{summary:"false"}}},invalid:{control:{type:"boolean"},description:"Shows validation error state",table:{defaultValue:{summary:"false"}}},value:{control:{type:"text"},description:"Form value submitted when checked",table:{defaultValue:{summary:'""'}}},name:{control:{type:"text"},description:"Form field name for grouping"},loading:{control:{type:"boolean"},description:"Shows skeleton loading state",table:{defaultValue:{summary:"false"}}},onChange:{action:"changed",description:"`(detail: { checked: boolean; value: string }) => void` -- Change handler",table:{category:"Events"}},onFocus:{action:"focused",description:"Focus handler",table:{category:"Events"}},onBlur:{action:"blurred",description:"Blur handler",table:{category:"Events"}}},args:{label:"Checkbox label",checked:!1,indeterminate:!1,disabled:!1,required:!1,invalid:!1,value:"",loading:!1}},n={args:{label:"Default checkbox"},parameters:{docs:{source:{code:`// React
<O9Checkbox label="Default checkbox" />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Default checkbox' });

// HTML
<label class="o9ds-checkbox" aria-checked="false">
  <input class="o9ds-checkbox__input" type="checkbox" value="" />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Default checkbox</span>
</label>`}}}},t={args:{label:"Checked checkbox",checked:!0},parameters:{docs:{source:{code:`// React
<O9Checkbox label="Checked checkbox" checked />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Checked checkbox', checked: true });

// HTML
<label class="o9ds-checkbox" aria-checked="true">
  <input class="o9ds-checkbox__input" type="checkbox" checked />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Checked checkbox</span>
</label>`}}}},r={args:{label:"Indeterminate checkbox",indeterminate:!0},parameters:{docs:{source:{code:`// React
<O9Checkbox label="Indeterminate checkbox" indeterminate />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Indeterminate checkbox', indeterminate: true });

// HTML
<label class="o9ds-checkbox indeterminate" aria-checked="mixed">
  <input class="o9ds-checkbox__input" type="checkbox" />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Indeterminate checkbox</span>
</label>`}}}},d={args:{label:"Disabled checkbox",disabled:!0},parameters:{docs:{source:{code:`// React
<O9Checkbox label="Disabled checkbox" disabled />

// JS
cb.disable();

// HTML
<label class="o9ds-checkbox is-disabled" aria-checked="false">
  <input class="o9ds-checkbox__input" type="checkbox" disabled />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Disabled checkbox</span>
</label>`}}}},i={name:"Disabled Checked",args:{label:"Disabled checked checkbox",disabled:!0,checked:!0},parameters:{docs:{source:{code:`// React
<O9Checkbox label="Disabled checked checkbox" disabled checked />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Disabled checked checkbox', disabled: true, checked: true });

// HTML
<label class="o9ds-checkbox is-disabled" aria-checked="true">
  <input class="o9ds-checkbox__input" type="checkbox" checked disabled />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Disabled checked checkbox</span>
</label>`}}}},b={args:{label:"Invalid checkbox",invalid:!0},parameters:{docs:{source:{code:`// React
<O9Checkbox label="Invalid checkbox" invalid />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Invalid checkbox', invalid: true });

// HTML
<label class="o9ds-checkbox has-error" aria-checked="false">
  <input class="o9ds-checkbox__input" type="checkbox" aria-invalid="true" />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Invalid checkbox</span>
</label>`}}}},h={args:{label:"Required checkbox",required:!0},parameters:{docs:{source:{code:`// React
<O9Checkbox label="Required checkbox" required />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Required checkbox', required: true });

// HTML
<label class="o9ds-checkbox" aria-checked="false">
  <input class="o9ds-checkbox__input" type="checkbox" required aria-required="true" />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Required checkbox</span>
</label>`}}}},k={args:{label:"Loading checkbox",loading:!0},parameters:{docs:{source:{code:`// React
<O9Checkbox label="Loading checkbox" loading />

// JS
cb.setLoading(true);

// HTML
<label class="o9ds-checkbox loading" aria-checked="false" aria-busy="true">
  <input class="o9ds-checkbox__input" type="checkbox" />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Loading checkbox</span>
</label>`}}}},u={render:c=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx(a,{...c,label:"Default",checked:!1}),e.jsx(a,{...c,label:"Checked",checked:!0}),e.jsx(a,{...c,label:"Indeterminate",indeterminate:!0}),e.jsx(a,{...c,label:"Disabled",disabled:!0}),e.jsx(a,{...c,label:"Disabled Checked",disabled:!0,checked:!0}),e.jsx(a,{...c,label:"Error",invalid:!0}),e.jsx(a,{...c,label:"Required",required:!0}),e.jsx(a,{...c,label:"Loading",loading:!0})]}),args:{value:""}},p={name:"JS API",args:{label:"JS Checkbox",value:"option1",name:"preferences"},parameters:{docs:{description:{story:"The preview is the React equivalent -- visually identical to what `O9Checkbox.initialize()` produces. Copy the snippet below to use the JS API."},source:{type:"code",language:"javascript",code:`import { O9Checkbox } from '@o9ds/js';

const el = document.querySelector('#my-checkbox');
const cb = O9Checkbox.initialize(el, {
  label: 'JS Checkbox',
  value: 'option1',
  name: 'preferences',
  checked: false,
  onChange: ({ checked, value }) => console.log('changed', checked, value),
});

// Check / uncheck / toggle
cb.check();
cb.uncheck();
cb.toggle();
cb.isChecked();        // => boolean

// Indeterminate state
cb.setIndeterminate(true);
cb.setIndeterminate(false);

// Loading state
cb.setLoading(true);
cb.setLoading(false);

// Disabled state
cb.disable();
cb.enable();
cb.isDisabled();       // => boolean

// Tear down
cb.destroy();

// Custom events
el.addEventListener('checkbox:change', (e) => {
  console.log('checked:', e.detail.checked, 'value:', e.detail.value);
});`}}}},x={name:"API Reference",render:()=>null,parameters:{docs:{description:{story:["## Shared API (React + JS)","","The following callbacks work in both frameworks. In React they are props;","in JS they are options passed to `initialize()`.","","| Callback | Signature | Description |","|----------|-----------|-------------|","| `onChange` | `(detail: { checked: boolean; value: string }) => void` | Called when checked state changes. Suppressed when `disabled` or `loading`. |","| `onFocus` | `React.FocusEventHandler<HTMLInputElement>` | Focus handler on the internal `<input>` element |","| `onBlur` | `React.FocusEventHandler<HTMLInputElement>` | Blur handler on the internal `<input>` element |","","> **React only:** All standard `HTMLLabelElement` event callbacks (`onClick`, `onKeyDown`, etc.) are also","> available on the React component via the HTML element attribute spread.","","---","","## JS only","","### Methods","","> In React, use state instead of imperative methods -- e.g., `checked={true}` replaces `check()`, `loading={true}` replaces `setLoading(true)`.","","| Method | Parameters | Returns | Description |","|--------|------------|---------|-------------|","| `O9Checkbox.initialize(element, options)` | `HTMLLabelElement`, `O9CheckboxOptions` | `O9Checkbox` | Factory -- initializes component on a DOM element |","| `check()` | -- | `void` | Programmatically check the checkbox |","| `uncheck()` | -- | `void` | Programmatically uncheck the checkbox |","| `toggle()` | -- | `void` | Toggle the checked state |","| `isChecked()` | -- | `boolean` | Returns current checked state |","| `setIndeterminate(indeterminate)` | `boolean` | `void` | Set or clear the indeterminate state |","| `setLoading(loading)` | `boolean` | `void` | Toggle loading skeleton overlay |","| `enable()` | -- | `void` | Remove disabled state |","| `disable()` | -- | `void` | Set disabled state |","| `isDisabled()` | -- | `boolean` | Returns current disabled state |","| `destroy()` | -- | `void` | Remove event listeners, clean up DOM, restore original state |","","### Custom Events","","Dispatched on the DOM element. Listen with `el.addEventListener()`.","","| Event | Callback | Description |","|-------|----------|-------------|","| `checkbox:change` | `(event: CustomEvent<{ checked: boolean; value: string }>) => void` | Fires when checked state changes |"].join(`
`)},source:{code:null}},controls:{disable:!0}}};var L,O,D;n.parameters={...n.parameters,docs:{...(L=n.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    label: 'Default checkbox'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Checkbox label="Default checkbox" />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Default checkbox' });

// HTML
<label class="o9ds-checkbox" aria-checked="false">
  <input class="o9ds-checkbox__input" type="checkbox" value="" />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Default checkbox</span>
</label>\`
      }
    }
  }
}`,...(D=(O=n.parameters)==null?void 0:O.docs)==null?void 0:D.source}}};var S,I,T;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    label: 'Checked checkbox',
    checked: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Checkbox label="Checked checkbox" checked />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Checked checkbox', checked: true });

// HTML
<label class="o9ds-checkbox" aria-checked="true">
  <input class="o9ds-checkbox__input" type="checkbox" checked />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Checked checkbox</span>
</label>\`
      }
    }
  }
}`,...(T=(I=t.parameters)==null?void 0:I.docs)==null?void 0:T.source}}};var q,E,M;r.parameters={...r.parameters,docs:{...(q=r.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    label: 'Indeterminate checkbox',
    indeterminate: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Checkbox label="Indeterminate checkbox" indeterminate />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Indeterminate checkbox', indeterminate: true });

// HTML
<label class="o9ds-checkbox indeterminate" aria-checked="mixed">
  <input class="o9ds-checkbox__input" type="checkbox" />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Indeterminate checkbox</span>
</label>\`
      }
    }
  }
}`,...(M=(E=r.parameters)==null?void 0:E.docs)==null?void 0:M.source}}};var H,w,J;d.parameters={...d.parameters,docs:{...(H=d.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    label: 'Disabled checkbox',
    disabled: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Checkbox label="Disabled checkbox" disabled />

// JS
cb.disable();

// HTML
<label class="o9ds-checkbox is-disabled" aria-checked="false">
  <input class="o9ds-checkbox__input" type="checkbox" disabled />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Disabled checkbox</span>
</label>\`
      }
    }
  }
}`,...(J=(w=d.parameters)==null?void 0:w.docs)==null?void 0:J.source}}};var j,F,z;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Disabled Checked',
  args: {
    label: 'Disabled checked checkbox',
    disabled: true,
    checked: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Checkbox label="Disabled checked checkbox" disabled checked />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Disabled checked checkbox', disabled: true, checked: true });

// HTML
<label class="o9ds-checkbox is-disabled" aria-checked="true">
  <input class="o9ds-checkbox__input" type="checkbox" checked disabled />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Disabled checked checkbox</span>
</label>\`
      }
    }
  }
}`,...(z=(F=i.parameters)==null?void 0:F.docs)==null?void 0:z.source}}};var P,A,V;b.parameters={...b.parameters,docs:{...(P=b.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    label: 'Invalid checkbox',
    invalid: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Checkbox label="Invalid checkbox" invalid />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Invalid checkbox', invalid: true });

// HTML
<label class="o9ds-checkbox has-error" aria-checked="false">
  <input class="o9ds-checkbox__input" type="checkbox" aria-invalid="true" />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Invalid checkbox</span>
</label>\`
      }
    }
  }
}`,...(V=(A=b.parameters)==null?void 0:A.docs)==null?void 0:V.source}}};var B,N,K;h.parameters={...h.parameters,docs:{...(B=h.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    label: 'Required checkbox',
    required: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Checkbox label="Required checkbox" required />

// JS
const cb = O9Checkbox.initialize(el, { label: 'Required checkbox', required: true });

// HTML
<label class="o9ds-checkbox" aria-checked="false">
  <input class="o9ds-checkbox__input" type="checkbox" required aria-required="true" />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Required checkbox</span>
</label>\`
      }
    }
  }
}`,...(K=(N=h.parameters)==null?void 0:N.docs)==null?void 0:K.source}}};var W,$,G;k.parameters={...k.parameters,docs:{...(W=k.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    label: 'Loading checkbox',
    loading: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Checkbox label="Loading checkbox" loading />

// JS
cb.setLoading(true);

// HTML
<label class="o9ds-checkbox loading" aria-checked="false" aria-busy="true">
  <input class="o9ds-checkbox__input" type="checkbox" />
  <span class="o9ds-checkbox__box">
    <span class="o9ds-checkbox__checkmark"></span>
  </span>
  <span class="o9ds-checkbox__lbl">Loading checkbox</span>
</label>\`
      }
    }
  }
}`,...(G=($=k.parameters)==null?void 0:$.docs)==null?void 0:G.source}}};var Q,U,X;u.parameters={...u.parameters,docs:{...(Q=u.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  }}>\r
      <O9Checkbox {...args} label="Default" checked={false} />\r
      <O9Checkbox {...args} label="Checked" checked />\r
      <O9Checkbox {...args} label="Indeterminate" indeterminate />\r
      <O9Checkbox {...args} label="Disabled" disabled />\r
      <O9Checkbox {...args} label="Disabled Checked" disabled checked />\r
      <O9Checkbox {...args} label="Error" invalid />\r
      <O9Checkbox {...args} label="Required" required />\r
      <O9Checkbox {...args} label="Loading" loading />\r
    </div>,
  args: {
    value: ''
  }
}`,...(X=(U=u.parameters)==null?void 0:U.docs)==null?void 0:X.source}}};var Y,Z,ee;p.parameters={...p.parameters,docs:{...(Y=p.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'JS API',
  args: {
    label: 'JS Checkbox',
    value: 'option1',
    name: 'preferences'
  },
  parameters: {
    docs: {
      description: {
        story: 'The preview is the React equivalent -- visually identical to what \`O9Checkbox.initialize()\` produces. Copy the snippet below to use the JS API.'
      },
      source: {
        type: 'code',
        language: 'javascript',
        code: \`import { O9Checkbox } from '@o9ds/js';

const el = document.querySelector('#my-checkbox');
const cb = O9Checkbox.initialize(el, {
  label: 'JS Checkbox',
  value: 'option1',
  name: 'preferences',
  checked: false,
  onChange: ({ checked, value }) => console.log('changed', checked, value),
});

// Check / uncheck / toggle
cb.check();
cb.uncheck();
cb.toggle();
cb.isChecked();        // => boolean

// Indeterminate state
cb.setIndeterminate(true);
cb.setIndeterminate(false);

// Loading state
cb.setLoading(true);
cb.setLoading(false);

// Disabled state
cb.disable();
cb.enable();
cb.isDisabled();       // => boolean

// Tear down
cb.destroy();

// Custom events
el.addEventListener('checkbox:change', (e) => {
  console.log('checked:', e.detail.checked, 'value:', e.detail.value);
});\`
      }
    }
  }
}`,...(ee=(Z=p.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,ce,se;x.parameters={...x.parameters,docs:{...(ae=x.parameters)==null?void 0:ae.docs,source:{originalSource:"{\n  name: 'API Reference',\n  render: () => null as unknown as React.ReactElement,\n  parameters: {\n    docs: {\n      description: {\n        story: ['## Shared API (React + JS)', '', 'The following callbacks work in both frameworks. In React they are props;', 'in JS they are options passed to `initialize()`.', '', '| Callback | Signature | Description |', '|----------|-----------|-------------|', '| `onChange` | `(detail: { checked: boolean; value: string }) => void` | Called when checked state changes. Suppressed when `disabled` or `loading`. |', '| `onFocus` | `React.FocusEventHandler<HTMLInputElement>` | Focus handler on the internal `<input>` element |', '| `onBlur` | `React.FocusEventHandler<HTMLInputElement>` | Blur handler on the internal `<input>` element |', '', '> **React only:** All standard `HTMLLabelElement` event callbacks (`onClick`, `onKeyDown`, etc.) are also', '> available on the React component via the HTML element attribute spread.', '', '---', '', '## JS only', '', '### Methods', '', '> In React, use state instead of imperative methods -- e.g., `checked={true}` replaces `check()`, `loading={true}` replaces `setLoading(true)`.', '', '| Method | Parameters | Returns | Description |', '|--------|------------|---------|-------------|', '| `O9Checkbox.initialize(element, options)` | `HTMLLabelElement`, `O9CheckboxOptions` | `O9Checkbox` | Factory -- initializes component on a DOM element |', '| `check()` | -- | `void` | Programmatically check the checkbox |', '| `uncheck()` | -- | `void` | Programmatically uncheck the checkbox |', '| `toggle()` | -- | `void` | Toggle the checked state |', '| `isChecked()` | -- | `boolean` | Returns current checked state |', '| `setIndeterminate(indeterminate)` | `boolean` | `void` | Set or clear the indeterminate state |', '| `setLoading(loading)` | `boolean` | `void` | Toggle loading skeleton overlay |', '| `enable()` | -- | `void` | Remove disabled state |', '| `disable()` | -- | `void` | Set disabled state |', '| `isDisabled()` | -- | `boolean` | Returns current disabled state |', '| `destroy()` | -- | `void` | Remove event listeners, clean up DOM, restore original state |', '', '### Custom Events', '', 'Dispatched on the DOM element. Listen with `el.addEventListener()`.', '', '| Event | Callback | Description |', '|-------|----------|-------------|', '| `checkbox:change` | `(event: CustomEvent<{ checked: boolean; value: string }>) => void` | Fires when checked state changes |'].join('\\n')\n      },\n      source: {\n        code: null\n      }\n    },\n    controls: {\n      disable: true\n    }\n  }\n}",...(se=(ce=x.parameters)==null?void 0:ce.docs)==null?void 0:se.source}}};const _e=["Default","Checked","Indeterminate","Disabled","DisabledChecked","Error","Required","Loading","AllStates","JSAPI","APIReference"];export{x as APIReference,u as AllStates,t as Checked,n as Default,d as Disabled,i as DisabledChecked,b as Error,r as Indeterminate,p as JSAPI,k as Loading,h as Required,_e as __namedExportsOrder,ge as default};
