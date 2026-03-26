import{j as e}from"./jsx-runtime-CFY_2KVU.js";import{r as S,R as ge}from"./index-Dq4ZvVuH.js";import"./_commonjsHelpers-CqkleIqs.js";const s=S.forwardRef(function({value:r,name:o,label:l,checked:R=!1,disabled:_=!1,required:C=!1,readonly:k=!1,invalid:O=!1,loading:y=!1,onChange:f,onFocus:te,onBlur:ce,className:pe,...ue},me){const L=`o9ds-radio-${S.useId()}`,be=["o9ds-radio",y&&"loading",_&&"is-disabled",k&&"is-readonly",O&&"has-error",pe].filter(Boolean).join(" ");function he(){_||y||k||f==null||f({value:r,name:o})}return e.jsxs("label",{ref:me,className:be,htmlFor:L,"aria-checked":R?"true":"false","aria-busy":y||void 0,...ue,children:[e.jsx("input",{id:L,className:"o9ds-radio__input",type:"radio",name:o,value:r,checked:R,disabled:_,readOnly:k,required:C,"aria-invalid":O||void 0,"aria-required":C||void 0,tabIndex:0,onChange:he,onFocus:te,onBlur:ce}),e.jsx("span",{className:"o9ds-radio__circle",children:e.jsx("span",{className:"o9ds-radio__dot"})}),e.jsx("span",{className:"o9ds-radio__lbl",children:l})]})});s.__docgenInfo={description:"",methods:[],displayName:"O9Radio",props:{value:{required:!0,tsType:{name:"string"},description:""},name:{required:!0,tsType:{name:"string"},description:""},label:{required:!0,tsType:{name:"string"},description:""},checked:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},readonly:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(detail: { value: string; name: string }) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ value: string; name: string }",signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}}]}},name:"detail"}],return:{name:"void"}}},description:""},onFocus:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:""},onBlur:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:""}},composes:["Omit"]};const fe={title:"Components/Inputs/Selection Controls/O9Radio",component:s,tags:["autodocs"],argTypes:{value:{control:{type:"text"},description:"Form value submitted when this radio is selected"},name:{control:{type:"text"},description:"Group identifier -- all radios with the same name form a mutual-exclusion group"},label:{control:{type:"text"},description:"Visible label text beside the radio"},checked:{control:{type:"boolean"},description:"Whether this radio is the selected option in its group",table:{defaultValue:{summary:"false"}}},disabled:{control:{type:"boolean"},description:"Prevents interaction",table:{defaultValue:{summary:"false"}}},required:{control:{type:"boolean"},description:"A selection is required for form submission",table:{defaultValue:{summary:"false"}}},readonly:{control:{type:"boolean"},description:"Value visible but not editable, dashed border",table:{defaultValue:{summary:"false"}}},invalid:{control:{type:"boolean"},description:"Shows validation error state",table:{defaultValue:{summary:"false"}}},loading:{control:{type:"boolean"},description:"Shows skeleton loading state",table:{defaultValue:{summary:"false"}}},onChange:{action:"changed",description:"`({ value: string, name: string }) => void` -- Called when the radio becomes selected",table:{category:"Events"}},onFocus:{action:"focused",description:"`(event: FocusEvent) => void` -- Focus handler",table:{category:"Events"}},onBlur:{action:"blurred",description:"`(event: FocusEvent) => void` -- Blur handler",table:{category:"Events"}}},args:{value:"option-a",name:"demo-group",label:"Option A",checked:!1,disabled:!1,required:!1,readonly:!1,invalid:!1,loading:!1}},n={args:{label:"Unchecked",checked:!1},parameters:{docs:{source:{code:`// React
<O9Radio value="opt-a" name="group1" label="Unchecked" />

// JS
const radio = O9Radio.initialize(el, { value: 'opt-a', name: 'group1', label: 'Unchecked' });

// HTML
<label class="o9ds-radio" aria-checked="false">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Unchecked</span>
</label>`}}}},d={args:{label:"Checked",checked:!0,required:!0,readonly:!0,invalid:!1},parameters:{docs:{source:{code:`// React
<O9Radio value="opt-a" name="group1" label="Checked" checked />

// JS
const radio = O9Radio.initialize(el, { value: 'opt-a', name: 'group1', label: 'Checked', checked: true });

// HTML
<label class="o9ds-radio" aria-checked="true">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" checked />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Checked</span>
</label>`}}}},i={args:{label:"Disabled",disabled:!0},parameters:{docs:{source:{code:`// React
<O9Radio value="opt-a" name="group1" label="Disabled" disabled />

// JS
radio.disable();

// HTML
<label class="o9ds-radio is-disabled" aria-checked="false">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" disabled />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Disabled</span>
</label>`}}}},t={name:"Disabled + Checked",args:{label:"Disabled Checked",disabled:!0,checked:!0},parameters:{docs:{source:{code:`// React
<O9Radio value="opt-a" name="group1" label="Disabled Checked" disabled checked />

// HTML
<label class="o9ds-radio is-disabled" aria-checked="true">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" disabled checked />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Disabled Checked</span>
</label>`}}}},c={args:{label:"Error",invalid:!0},parameters:{docs:{source:{code:`// React
<O9Radio value="opt-a" name="group1" label="Error" invalid />

// HTML
<label class="o9ds-radio has-error" aria-checked="false">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" aria-invalid="true" />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Error</span>
</label>`}}}},p={args:{label:"Readonly",readonly:!0,checked:!0},parameters:{docs:{source:{code:`// React
<O9Radio value="opt-a" name="group1" label="Readonly" readonly checked />

// HTML
<label class="o9ds-radio is-readonly" aria-checked="true">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" readonly checked />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Readonly</span>
</label>`}}}},u={args:{label:"Required",required:!0},parameters:{docs:{source:{code:`// React
<O9Radio value="opt-a" name="group1" label="Required" required />

// HTML
<label class="o9ds-radio" aria-checked="false">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" required aria-required="true" />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Required</span>
</label>`}}}},m={args:{label:"Loading",loading:!0},parameters:{docs:{source:{code:`// React
<O9Radio value="opt-a" name="group1" label="Loading" loading />

// JS
radio.setLoading(true);

// HTML
<label class="o9ds-radio loading" aria-checked="false" aria-busy="true">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Loading</span>
</label>`}}}},b={render:a=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx(s,{...a,value:"default",name:"all-states",label:"Default"}),e.jsx(s,{...a,value:"checked",name:"all-states-checked",label:"Checked",checked:!0}),e.jsx(s,{...a,value:"disabled",name:"all-states-disabled",label:"Disabled",disabled:!0}),e.jsx(s,{...a,value:"disabled-checked",name:"all-states-dc",label:"Disabled + Checked",disabled:!0,checked:!0}),e.jsx(s,{...a,value:"error",name:"all-states-error",label:"Error",invalid:!0}),e.jsx(s,{...a,value:"readonly",name:"all-states-ro",label:"Readonly",readonly:!0,checked:!0}),e.jsx(s,{...a,value:"loading",name:"all-states-loading",label:"Loading",loading:!0})]})},h={name:"Radio Group Example",render:()=>{const[a,r]=ge.useState("option-b");return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:["option-a","option-b","option-c"].map(o=>e.jsx(s,{value:o,name:"example-group",label:o.replace("-"," ").replace(/\b\w/g,l=>l.toUpperCase()),checked:a===o,onChange:({value:l})=>r(l)},o))})}},g={name:"JS API",args:{value:"opt-a",name:"js-group",label:"JS Radio",checked:!0},parameters:{docs:{description:{story:"The preview is the React equivalent -- visually identical to what `O9Radio.initialize()` produces. Copy the snippet below to use the JS API."},source:{type:"code",language:"javascript",code:`import { O9Radio } from '@o9ds/js';

const el = document.querySelector('#my-radio');
const radio = O9Radio.initialize(el, {
  value: 'option-a',
  name: 'my-group',
  label: 'Option A',
  onChange: ({ value, name }) => console.log('selected:', value, name),
});

// Programmatic selection
radio.check();
radio.isChecked();    // => true

// Loading state
radio.setLoading(true);
radio.setLoading(false);

// Disabled state
radio.disable();
radio.enable();
radio.isDisabled();   // => boolean

// Tear down
radio.destroy();

// Custom events
el.addEventListener('radio:change', (e) => {
  console.log('selected:', e.detail.value, e.detail.name);
});`}}}},v={name:"API Reference",render:()=>null,parameters:{docs:{description:{story:["## Shared API (React + JS)","","The following callbacks work in both frameworks. In React they are props;","in JS they are options passed to `initialize()`.","","| Callback | Signature | Description |","|----------|-----------|-------------|","| `onChange` | `(detail: { value: string, name: string }) => void` | Called when the radio becomes selected |","| `onFocus` | `(event: FocusEvent) => void` | Called when the radio receives focus |","| `onBlur` | `(event: FocusEvent) => void` | Called when the radio loses focus |","","> **React only:** All standard `HTMLLabelElement` event callbacks","> are also available via the HTML element attribute spread.","","---","","## JS only","","### Methods","","> In React, use state instead of imperative methods -- e.g., `checked={true}` replaces `check()`.","","| Method | Parameters | Returns | Description |","|--------|------------|---------|-------------|","| `O9Radio.initialize(element, options)` | `HTMLLabelElement`, `O9RadioOptions` | `O9Radio` | Factory -- initializes component on a DOM element |","| `check()` | -- | `void` | Select this radio (deselects siblings in group) |","| `isChecked()` | -- | `boolean` | Get current checked state |","| `enable()` | -- | `void` | Enable the radio |","| `disable()` | -- | `void` | Disable the radio |","| `isDisabled()` | -- | `boolean` | Check disabled state |","| `setLoading(loading)` | `boolean` | `void` | Toggle loading state |","| `destroy()` | -- | `void` | Cleanup event listeners and DOM references |","","### Custom Events","","Dispatched on the DOM element. Listen with `el.addEventListener()`.","","| Event | Callback | Description |","|-------|----------|-------------|","| `radio:change` | `(event: CustomEvent<{ value: string, name: string }>) => void` | Fires when this radio becomes selected |"].join(`
`)},source:{code:null}},controls:{disable:!0}}};var D,E,T;n.parameters={...n.parameters,docs:{...(D=n.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    label: 'Unchecked',
    checked: false
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Radio value="opt-a" name="group1" label="Unchecked" />

// JS
const radio = O9Radio.initialize(el, { value: 'opt-a', name: 'group1', label: 'Unchecked' });

// HTML
<label class="o9ds-radio" aria-checked="false">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Unchecked</span>
</label>\`
      }
    }
  }
}`,...(T=(E=n.parameters)==null?void 0:E.docs)==null?void 0:T.source}}};var q,x,w;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    label: 'Checked',
    checked: true,
    required: true,
    readonly: true,
    invalid: false
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Radio value="opt-a" name="group1" label="Checked" checked />

// JS
const radio = O9Radio.initialize(el, { value: 'opt-a', name: 'group1', label: 'Checked', checked: true });

// HTML
<label class="o9ds-radio" aria-checked="true">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" checked />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Checked</span>
</label>\`
      }
    }
  }
}`,...(w=(x=d.parameters)==null?void 0:x.docs)==null?void 0:w.source}}};var M,H,j;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    label: 'Disabled',
    disabled: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Radio value="opt-a" name="group1" label="Disabled" disabled />

// JS
radio.disable();

// HTML
<label class="o9ds-radio is-disabled" aria-checked="false">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" disabled />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Disabled</span>
</label>\`
      }
    }
  }
}`,...(j=(H=i.parameters)==null?void 0:H.docs)==null?void 0:j.source}}};var I,J,F;t.parameters={...t.parameters,docs:{...(I=t.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Disabled + Checked',
  args: {
    label: 'Disabled Checked',
    disabled: true,
    checked: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Radio value="opt-a" name="group1" label="Disabled Checked" disabled checked />

// HTML
<label class="o9ds-radio is-disabled" aria-checked="true">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" disabled checked />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Disabled Checked</span>
</label>\`
      }
    }
  }
}`,...(F=(J=t.parameters)==null?void 0:J.docs)==null?void 0:F.source}}};var A,P,z;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    label: 'Error',
    invalid: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Radio value="opt-a" name="group1" label="Error" invalid />

// HTML
<label class="o9ds-radio has-error" aria-checked="false">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" aria-invalid="true" />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Error</span>
</label>\`
      }
    }
  }
}`,...(z=(P=c.parameters)==null?void 0:P.docs)==null?void 0:z.source}}};var V,U,G;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    label: 'Readonly',
    readonly: true,
    checked: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Radio value="opt-a" name="group1" label="Readonly" readonly checked />

// HTML
<label class="o9ds-radio is-readonly" aria-checked="true">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" readonly checked />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Readonly</span>
</label>\`
      }
    }
  }
}`,...(G=(U=p.parameters)==null?void 0:U.docs)==null?void 0:G.source}}};var B,N,W;u.parameters={...u.parameters,docs:{...(B=u.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    label: 'Required',
    required: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Radio value="opt-a" name="group1" label="Required" required />

// HTML
<label class="o9ds-radio" aria-checked="false">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" required aria-required="true" />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Required</span>
</label>\`
      }
    }
  }
}`,...(W=(N=u.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};var $,K,Q;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    label: 'Loading',
    loading: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Radio value="opt-a" name="group1" label="Loading" loading />

// JS
radio.setLoading(true);

// HTML
<label class="o9ds-radio loading" aria-checked="false" aria-busy="true">
  <input type="radio" class="o9ds-radio__input" value="opt-a" name="group1" />
  <span class="o9ds-radio__circle"><span class="o9ds-radio__dot"></span></span>
  <span class="o9ds-radio__lbl">Loading</span>
</label>\`
      }
    }
  }
}`,...(Q=(K=m.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};var X,Y,Z;b.parameters={...b.parameters,docs:{...(X=b.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  }}>\r
      <O9Radio {...args} value="default" name="all-states" label="Default" />\r
      <O9Radio {...args} value="checked" name="all-states-checked" label="Checked" checked />\r
      <O9Radio {...args} value="disabled" name="all-states-disabled" label="Disabled" disabled />\r
      <O9Radio {...args} value="disabled-checked" name="all-states-dc" label="Disabled + Checked" disabled checked />\r
      <O9Radio {...args} value="error" name="all-states-error" label="Error" invalid />\r
      <O9Radio {...args} value="readonly" name="all-states-ro" label="Readonly" readonly checked />\r
      <O9Radio {...args} value="loading" name="all-states-loading" label="Loading" loading />\r
    </div>
}`,...(Z=(Y=b.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,ae,se;h.parameters={...h.parameters,docs:{...(ee=h.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'Radio Group Example',
  render: () => {
    const [selected, setSelected] = React.useState('option-b');
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }}>\r
        {['option-a', 'option-b', 'option-c'].map(val => <O9Radio key={val} value={val} name="example-group" label={val.replace('-', ' ').replace(/\\b\\w/g, c => c.toUpperCase())} checked={selected === val} onChange={({
        value
      }) => setSelected(value)} />)}\r
      </div>;
  }
}`,...(se=(ae=h.parameters)==null?void 0:ae.docs)==null?void 0:se.source}}};var oe,le,re;g.parameters={...g.parameters,docs:{...(oe=g.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  name: 'JS API',
  args: {
    value: 'opt-a',
    name: 'js-group',
    label: 'JS Radio',
    checked: true
  },
  parameters: {
    docs: {
      description: {
        story: 'The preview is the React equivalent -- visually identical to what \`O9Radio.initialize()\` produces. Copy the snippet below to use the JS API.'
      },
      source: {
        type: 'code',
        language: 'javascript',
        code: \`import { O9Radio } from '@o9ds/js';

const el = document.querySelector('#my-radio');
const radio = O9Radio.initialize(el, {
  value: 'option-a',
  name: 'my-group',
  label: 'Option A',
  onChange: ({ value, name }) => console.log('selected:', value, name),
});

// Programmatic selection
radio.check();
radio.isChecked();    // => true

// Loading state
radio.setLoading(true);
radio.setLoading(false);

// Disabled state
radio.disable();
radio.enable();
radio.isDisabled();   // => boolean

// Tear down
radio.destroy();

// Custom events
el.addEventListener('radio:change', (e) => {
  console.log('selected:', e.detail.value, e.detail.name);
});\`
      }
    }
  }
}`,...(re=(le=g.parameters)==null?void 0:le.docs)==null?void 0:re.source}}};var ne,de,ie;v.parameters={...v.parameters,docs:{...(ne=v.parameters)==null?void 0:ne.docs,source:{originalSource:"{\n  name: 'API Reference',\n  render: () => null as unknown as React.ReactElement,\n  parameters: {\n    docs: {\n      description: {\n        story: ['## Shared API (React + JS)', '', 'The following callbacks work in both frameworks. In React they are props;', 'in JS they are options passed to `initialize()`.', '', '| Callback | Signature | Description |', '|----------|-----------|-------------|', '| `onChange` | `(detail: { value: string, name: string }) => void` | Called when the radio becomes selected |', '| `onFocus` | `(event: FocusEvent) => void` | Called when the radio receives focus |', '| `onBlur` | `(event: FocusEvent) => void` | Called when the radio loses focus |', '', '> **React only:** All standard `HTMLLabelElement` event callbacks', '> are also available via the HTML element attribute spread.', '', '---', '', '## JS only', '', '### Methods', '', '> In React, use state instead of imperative methods -- e.g., `checked={true}` replaces `check()`.', '', '| Method | Parameters | Returns | Description |', '|--------|------------|---------|-------------|', '| `O9Radio.initialize(element, options)` | `HTMLLabelElement`, `O9RadioOptions` | `O9Radio` | Factory -- initializes component on a DOM element |', '| `check()` | -- | `void` | Select this radio (deselects siblings in group) |', '| `isChecked()` | -- | `boolean` | Get current checked state |', '| `enable()` | -- | `void` | Enable the radio |', '| `disable()` | -- | `void` | Disable the radio |', '| `isDisabled()` | -- | `boolean` | Check disabled state |', '| `setLoading(loading)` | `boolean` | `void` | Toggle loading state |', '| `destroy()` | -- | `void` | Cleanup event listeners and DOM references |', '', '### Custom Events', '', 'Dispatched on the DOM element. Listen with `el.addEventListener()`.', '', '| Event | Callback | Description |', '|-------|----------|-------------|', '| `radio:change` | `(event: CustomEvent<{ value: string, name: string }>) => void` | Fires when this radio becomes selected |'].join('\\n')\n      },\n      source: {\n        code: null\n      }\n    },\n    controls: {\n      disable: true\n    }\n  }\n}",...(ie=(de=v.parameters)==null?void 0:de.docs)==null?void 0:ie.source}}};const Re=["Unchecked","Checked","Disabled","DisabledChecked","Error","Readonly","Required","Loading","AllStates","RadioGroup","JSAPI","APIReference"];export{v as APIReference,b as AllStates,d as Checked,i as Disabled,t as DisabledChecked,c as Error,g as JSAPI,m as Loading,h as RadioGroup,p as Readonly,u as Required,n as Unchecked,Re as __namedExportsOrder,fe as default};
