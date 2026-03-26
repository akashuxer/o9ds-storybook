import{j as e}from"./jsx-runtime-CFY_2KVU.js";import{r as s}from"./index-Dq4ZvVuH.js";import{f as va}from"./index3-HSp4ZJrG.js";import{F as ha,g as ga}from"./FormLabel-BME92pVO.js";import"./_commonjsHelpers-CqkleIqs.js";const r=s.forwardRef(function({value:F,placeholder:Xe,disabled:i=!1,readonly:j=!1,label:W,required:M=!1,invalid:o=!1,size:Ye="md",rows:Ze=3,maxLength:k,showCounter:P=!1,autoResize:l=!1,resizable:ea="none",errorMsg:aa,inlineError:n=!1,loading:c=!1,fullWidth:ta=!1,onInput:C,onChange:q,onFocus:H,onBlur:I,className:ra,...sa},u){const D=s.useId(),N=`o9ds-textarea-${D}`,B=`o9ds-textarea-err-${D}`,$=`o9ds-textarea-counter-${D}`,K=s.useRef(null),G=s.useRef(null),V=s.useRef(""),J=F!==void 0,[oa,Q]=s.useState(""),d=J?F:oa,U=aa??ga(),X=o&&!n,la=["o9ds-textarea",`o9ds-textarea--${Ye}`,ta&&"o9ds-textarea--full-width",l&&"o9ds-textarea--auto-resize",c&&"loading",i&&"is-disabled",j&&"is-readonly",o&&"has-error",o&&n&&"error-inline",ra].filter(Boolean).join(" "),Y=s.useCallback(()=>{const a=K.current;!a||!l||(a.style.height="auto",a.style.height=`${a.scrollHeight}px`,a.style.overflow=a.scrollHeight>a.clientHeight?"auto":"hidden")},[l]);s.useEffect(()=>{V.current=d},[d]),s.useEffect(()=>{l&&Y()},[d,l,Y]);function ia(a){if(i||c){a.preventDefault();return}J||Q(a.currentTarget.value),C==null||C(a)}function da(a){var Z;if(i||c){a.preventDefault();return}const A=a.target.value,ma=V.current;V.current=A,J||Q(A),(Z=G.current)==null||Z.dispatchEvent(new CustomEvent("textarea:change",{bubbles:!0,cancelable:!0,detail:{value:A,previousValue:ma}})),q==null||q(a)}function na(a){H==null||H(a)}function ca(a){I==null||I(a)}const ua=l?"none":ea;function pa(a){G.current=a,typeof u=="function"?u(a):u&&(u.current=a)}const p=[];o&&p.push(B),P&&!X&&p.push($);const xa=p.length>0?p.join(" "):void 0;return e.jsxs("div",{ref:pa,className:la,role:"group","aria-busy":c||void 0,children:[W&&e.jsx(ha,{htmlFor:N,size:"sm",required:M,disabled:i,className:"o9ds-textarea__lbl",children:W}),e.jsxs("div",{className:"o9ds-textarea__field",children:[e.jsx("textarea",{ref:K,id:N,className:"o9ds-textarea__input",value:d,placeholder:Xe,disabled:i,readOnly:j,required:M,rows:Ze,maxLength:k,style:{resize:ua},"aria-invalid":o||void 0,"aria-required":M||void 0,"aria-describedby":xa,onInput:ia,onChange:da,onFocus:na,onBlur:ca,...sa}),n&&o&&e.jsx("span",{className:"o9ds-textarea__err-ico","aria-hidden":"true",title:U})]}),e.jsx("div",{className:"o9ds-textarea__border"}),P&&!X&&e.jsx("span",{id:$,className:"o9ds-textarea__counter",children:va(d.length,k??null)}),o&&!n&&e.jsxs("div",{className:"o9ds-inline-alert o9ds-inline-alert--error",id:B,role:"alert",children:[e.jsx("span",{className:"o9ds-inline-alert__ico","aria-hidden":"true"}),e.jsx("span",{className:"o9ds-inline-alert__msg",children:U})]})]})});r.__docgenInfo={description:"",methods:[],displayName:"O9Textarea",props:{value:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},readonly:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},rows:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"3",computed:!1}},maxLength:{required:!1,tsType:{name:"number"},description:""},showCounter:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},autoResize:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},resizable:{required:!1,tsType:{name:"union",raw:"'none' | 'vertical' | 'both'",elements:[{name:"literal",value:"'none'"},{name:"literal",value:"'vertical'"},{name:"literal",value:"'both'"}]},description:"",defaultValue:{value:"'none'",computed:!1}},errorMsg:{required:!1,tsType:{name:"string"},description:""},inlineError:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onInput:{required:!1,tsType:{name:"ReactFormEventHandler",raw:"React.FormEventHandler<HTMLTextAreaElement>",elements:[{name:"HTMLTextAreaElement"}]},description:""},onChange:{required:!1,tsType:{name:"ReactChangeEventHandler",raw:"React.ChangeEventHandler<HTMLTextAreaElement>",elements:[{name:"HTMLTextAreaElement"}]},description:""},onFocus:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLTextAreaElement>",elements:[{name:"HTMLTextAreaElement"}]},description:""},onBlur:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLTextAreaElement>",elements:[{name:"HTMLTextAreaElement"}]},description:""}},composes:["Omit"]};const wa={title:"Components/Inputs/Text Inputs/O9Textarea",component:r,tags:["autodocs"],argTypes:{value:{control:{type:"text"},description:"Current textarea value"},placeholder:{control:{type:"text"},description:"Placeholder hint text"},disabled:{control:{type:"boolean"},description:"Prevents all interaction",table:{defaultValue:{summary:"false"}}},readonly:{control:{type:"boolean"},description:"Value visible but not editable, dashed border",table:{defaultValue:{summary:"false"}}},label:{control:{type:"text"},description:"Label text rendered above the field"},required:{control:{type:"boolean"},description:"Field is required for form submission",table:{defaultValue:{summary:"false"}}},invalid:{control:{type:"boolean"},description:"Shows validation error state with red border",table:{defaultValue:{summary:"false"}}},size:{control:{type:"select"},options:["sm","md","lg"],description:"Textarea size",table:{defaultValue:{summary:"md"}}},rows:{control:{type:"number",min:1,max:10},description:"Initial visible rows",table:{defaultValue:{summary:"3"}}},maxLength:{control:{type:"number"},description:"Maximum characters allowed"},showCounter:{control:{type:"boolean"},description:"Shows a character counter below the textarea",table:{defaultValue:{summary:"false"}}},autoResize:{control:{type:"boolean"},description:"Textarea grows vertically to fit content",table:{defaultValue:{summary:"false"}}},resizable:{control:{type:"select"},options:["none","vertical","both"],description:"Controls the resize behavior of the textarea",table:{defaultValue:{summary:"none"}}},errorMsg:{control:{type:"text"},description:"Custom error message text"},inlineError:{control:{type:"boolean"},description:"Show error as inline icon with tooltip instead of alert below",table:{defaultValue:{summary:"false"}}},loading:{control:{type:"boolean"},description:"Shows skeleton loading overlay (Pattern A)",table:{defaultValue:{summary:"false"}}},fullWidth:{control:{type:"boolean"},description:"Expands to fill parent container width",table:{defaultValue:{summary:"false"}}},onInput:{action:"input",description:"`(event: FormEvent) => void` -- Input handler. Called on each keystroke.",table:{category:"Events"}},onChange:{action:"changed",description:"`(event: ChangeEvent) => void` -- Change handler. Called on blur after value changes.",table:{category:"Events"}},onFocus:{action:"focused",description:"`(event: FocusEvent) => void` -- Focus handler.",table:{category:"Events"}},onBlur:{action:"blurred",description:"`(event: FocusEvent) => void` -- Blur handler.",table:{category:"Events"}}},args:{placeholder:"Enter text...",size:"md",rows:3,disabled:!1,readonly:!1,required:!1,invalid:!1,showCounter:!1,autoResize:!1,resizable:"none",inlineError:!1,loading:!1,fullWidth:!1}},x={args:{size:"sm",placeholder:"Small textarea"},parameters:{docs:{source:{code:`// React
<O9Textarea size="sm" placeholder="Small textarea" />

// JS
const ta = O9Textarea.initialize(el, { size: 'sm', placeholder: 'Small textarea' });

// HTML
<div class="o9ds-textarea o9ds-textarea--sm" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" placeholder="Small textarea"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>`}}}},m={args:{size:"md",placeholder:"Medium textarea"},parameters:{docs:{source:{code:`// React
<O9Textarea size="md" placeholder="Medium textarea" />

// JS
const ta = O9Textarea.initialize(el, { size: 'md', placeholder: 'Medium textarea' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" placeholder="Medium textarea"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>`}}}},v={args:{size:"lg",placeholder:"Large textarea"},parameters:{docs:{source:{code:`// React
<O9Textarea size="lg" placeholder="Large textarea" />

// JS
const ta = O9Textarea.initialize(el, { size: 'lg', placeholder: 'Large textarea' });

// HTML
<div class="o9ds-textarea o9ds-textarea--lg" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" placeholder="Large textarea"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>`}}}},h={args:{label:"Description",placeholder:"Enter a description..."},parameters:{docs:{source:{code:`// React
<O9Textarea label="Description" placeholder="Enter a description..." />

// JS
const ta = O9Textarea.initialize(el, { label: 'Description', placeholder: 'Enter a description...' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md" role="group">
  <label class="o9ds-textarea__lbl" for="textarea-1">Description</label>
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" id="textarea-1" rows="3" placeholder="Enter a description..."></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>`}}}},g={name:"With Label (Required)",args:{label:"Comments",required:!0,placeholder:"Required field"},parameters:{docs:{source:{code:`// React
<O9Textarea label="Comments" required placeholder="Required field" />

// JS
const ta = O9Textarea.initialize(el, { label: 'Comments', required: true, placeholder: 'Required field' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md" role="group">
  <label class="o9ds-textarea__lbl" for="textarea-1">
    Comments
    <span class="o9ds-textarea__lbl__req" aria-hidden="true">*</span>
  </label>
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" id="textarea-1" rows="3" required aria-required="true"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>`}}}},f={name:"With Character Counter",args:{showCounter:!0,maxLength:200,placeholder:"Type something..."},parameters:{docs:{source:{code:`// React
<O9Textarea showCounter maxLength={200} placeholder="Type something..." />

// JS
const ta = O9Textarea.initialize(el, { showCounter: true, maxLength: 200, placeholder: 'Type something...' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" maxlength="200" placeholder="Type something..."></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
  <span class="o9ds-textarea__counter">000/200</span>
</div>`}}}},b={name:"Auto Resize",args:{autoResize:!0,placeholder:"This textarea grows with content..."},parameters:{docs:{source:{code:`// React
<O9Textarea autoResize placeholder="This textarea grows with content..." />

// JS
const ta = O9Textarea.initialize(el, { autoResize: true, placeholder: 'This textarea grows with content...' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md o9ds-textarea--auto-resize" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" placeholder="This textarea grows with content..."></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>`}}}},_={args:{loading:!0,placeholder:"Loading..."},parameters:{docs:{source:{code:`// React
<O9Textarea loading placeholder="Loading..." />

// JS
ta.setLoading(true);

// HTML
<div class="o9ds-textarea o9ds-textarea--md loading" role="group" aria-busy="true">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>`}}}},T={args:{disabled:!0,value:"Disabled content"},parameters:{docs:{source:{code:`// React
<O9Textarea disabled value="Disabled content" />

// JS
ta.disable();

// HTML
<div class="o9ds-textarea o9ds-textarea--md is-disabled" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" disabled>Disabled content</textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>`}}}},y={args:{readonly:!0,value:"Readonly content"},parameters:{docs:{source:{code:`// React
<O9Textarea readonly value="Readonly content" />

// JS
const ta = O9Textarea.initialize(el, { readonly: true, value: 'Readonly content' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md is-readonly" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" readonly>Readonly content</textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>`}}}},w={name:"Error (Inline Alert)",args:{invalid:!0,errorMsg:"This field is required",placeholder:"Error state"},parameters:{docs:{source:{code:`// React
<O9Textarea invalid errorMsg="This field is required" />

// JS
ta.setError('This field is required');

// HTML
<div class="o9ds-textarea o9ds-textarea--md has-error" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" aria-invalid="true" aria-describedby="textarea-err-1"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
  <div class="o9ds-inline-alert o9ds-inline-alert--error" id="textarea-err-1" role="alert">
    <span class="o9ds-inline-alert__ico" aria-hidden="true"></span>
    <span class="o9ds-inline-alert__msg">This field is required</span>
  </div>
</div>`}}}},R={name:"Error (Inline Icon)",args:{invalid:!0,inlineError:!0,errorMsg:"Invalid input",placeholder:"Inline error icon"},parameters:{docs:{source:{code:`// React
<O9Textarea invalid inlineError errorMsg="Invalid input" />

// JS
const ta = O9Textarea.initialize(el, { inlineError: true });
ta.setError('Invalid input');

// HTML
<div class="o9ds-textarea o9ds-textarea--md has-error error-inline" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" aria-invalid="true"></textarea>
    <span class="o9ds-textarea__err-ico" aria-hidden="true" title="Invalid input"></span>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>`}}}},L={args:{fullWidth:!0,placeholder:"Full width textarea"},decorators:[t=>e.jsx("div",{style:{width:400},children:e.jsx(t,{})})],parameters:{docs:{source:{code:`// React
<O9Textarea fullWidth placeholder="Full width textarea" />

// JS
const ta = O9Textarea.initialize(el, { fullWidth: true, placeholder: 'Full width textarea' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md o9ds-textarea--full-width" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" placeholder="Full width textarea"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>`}}}},S={render:t=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[e.jsx(r,{...t,size:"sm",placeholder:"Small"}),e.jsx(r,{...t,size:"md",placeholder:"Medium"}),e.jsx(r,{...t,size:"lg",placeholder:"Large"})]}),args:{rows:2}},E={render:t=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16,maxWidth:400},children:[e.jsx(r,{...t,label:"With Label",placeholder:"Standard"}),e.jsx(r,{...t,label:"Required",required:!0,placeholder:"Required field"}),e.jsx(r,{...t,showCounter:!0,maxLength:100,placeholder:"With counter"}),e.jsx(r,{...t,autoResize:!0,placeholder:"Auto resize"}),e.jsx(r,{...t,invalid:!0,errorMsg:"Validation error",placeholder:"Error state"}),e.jsx(r,{...t,disabled:!0,value:"Disabled"}),e.jsx(r,{...t,readonly:!0,value:"Readonly"}),e.jsx(r,{...t,loading:!0,placeholder:"Loading"})]}),args:{fullWidth:!0}},z={name:"JS API",args:{label:"Description",size:"md",placeholder:"JS Textarea",showCounter:!0,maxLength:200},parameters:{docs:{description:{story:"The preview is the React equivalent -- visually identical to what `O9Textarea.initialize()` produces. Copy the snippet below to use the JS API."},source:{type:"code",language:"javascript",code:`import { O9Textarea } from '@o9ds/js/components/Textarea';

const el = document.querySelector('#my-textarea');
const ta = O9Textarea.initialize(el, {
  label: 'Description',
  size: 'md',
  placeholder: 'JS Textarea',
  showCounter: true,
  maxLength: 200,
  rows: 3,
  onInput: (event) => console.log('input', event),
  onChange: (event) => console.log('change', event),
});

// Set value programmatically
ta.setValue('Hello world');
ta.getValue();             // => 'Hello world'

// Clear value
ta.clear();

// Validate
const result = ta.validate();
console.log(result);       // { valid: boolean, errors: string[] }

// Error state
ta.setError('This field is required');
ta.clearError();

// Loading state
ta.setLoading(true);
ta.setLoading(false);

// Disabled state
ta.disable();
ta.enable();
ta.isDisabled();           // => boolean

// Focus programmatically
ta.focus();

// Tear down
ta.destroy();

// Custom events
el.addEventListener('textarea:change', (e) => {
  console.log('value:', e.detail.value);
  console.log('previous:', e.detail.previousValue);
});`}}}},O={name:"API Reference",render:()=>null,parameters:{docs:{description:{story:["## Shared API (React + JS)","","The following callbacks work in both frameworks. In React they are props;","in JS they are options passed to `initialize()`.","","| Callback | Signature | Description |","|----------|-----------|-------------|","| `onInput` | `(event: Event) => void` | Input handler. Called on each keystroke as the user types. |","| `onChange` | `(event: Event) => void` | Change handler. Called on blur after the value has changed. |","| `onFocus` | `(event: Event) => void` | Focus handler. Called when the textarea receives focus. |","| `onBlur` | `(event: Event) => void` | Blur handler. Called when the textarea loses focus. |","","> **React only:** All standard `HTMLTextAreaElement` event callbacks","> (`onKeyDown`, `onPaste`, `onSelect`, etc.) are also available on the","> React component via the HTML element attribute spread.","","---","","## JS only","","### Methods","","> In React, use state instead of imperative methods -- e.g., `loading={true}` replaces `setLoading(true)`.","","| Method | Parameters | Returns | Description |","|--------|------------|---------|-------------|","| `O9Textarea.initialize(element, options)` | `HTMLDivElement`, `O9TextareaOptions` | `O9Textarea` | Factory -- initializes component on a DOM element |","| `setValue(value)` | `string` | `void` | Set textarea value programmatically, fires textarea:change |","| `getValue()` | -- | `string` | Returns current textarea value |","| `clear()` | -- | `void` | Clears the textarea value, resets auto-resize height |","| `validate()` | -- | `{ valid: boolean, errors: string[] }` | Run built-in validation (required, maxLength) |","| `setError(message)` | `string` | `void` | Set error state and message |","| `clearError()` | -- | `void` | Remove error state and restore counter visibility |","| `focus()` | -- | `void` | Programmatically focus the native textarea |","| `enable()` | -- | `void` | Remove disabled state |","| `disable()` | -- | `void` | Set disabled state |","| `isDisabled()` | -- | `boolean` | Returns current disabled state |","| `setLoading(loading)` | `boolean` | `void` | Toggle loading skeleton overlay |","| `destroy()` | -- | `void` | Remove event listeners, clean up DOM references |","","### Custom Events","","Dispatched on the DOM element. Listen with `el.addEventListener()`.","","| Event | Callback | Description |","|-------|----------|-------------|","| `textarea:change` | `(event: CustomEvent<{ value: string, previousValue: string }>) => void` | Fires when value changes via user input or `setValue()` |"].join(`
`)},source:{code:null}},controls:{disable:!0}}};var ee,ae,te;x.parameters={...x.parameters,docs:{...(ee=x.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    placeholder: 'Small textarea'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea size="sm" placeholder="Small textarea" />

// JS
const ta = O9Textarea.initialize(el, { size: 'sm', placeholder: 'Small textarea' });

// HTML
<div class="o9ds-textarea o9ds-textarea--sm" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" placeholder="Small textarea"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>\`
      }
    }
  }
}`,...(te=(ae=x.parameters)==null?void 0:ae.docs)==null?void 0:te.source}}};var re,se,oe;m.parameters={...m.parameters,docs:{...(re=m.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    size: 'md',
    placeholder: 'Medium textarea'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea size="md" placeholder="Medium textarea" />

// JS
const ta = O9Textarea.initialize(el, { size: 'md', placeholder: 'Medium textarea' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" placeholder="Medium textarea"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>\`
      }
    }
  }
}`,...(oe=(se=m.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var le,ie,de;v.parameters={...v.parameters,docs:{...(le=v.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    placeholder: 'Large textarea'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea size="lg" placeholder="Large textarea" />

// JS
const ta = O9Textarea.initialize(el, { size: 'lg', placeholder: 'Large textarea' });

// HTML
<div class="o9ds-textarea o9ds-textarea--lg" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" placeholder="Large textarea"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>\`
      }
    }
  }
}`,...(de=(ie=v.parameters)==null?void 0:ie.docs)==null?void 0:de.source}}};var ne,ce,ue;h.parameters={...h.parameters,docs:{...(ne=h.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  args: {
    label: 'Description',
    placeholder: 'Enter a description...'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea label="Description" placeholder="Enter a description..." />

// JS
const ta = O9Textarea.initialize(el, { label: 'Description', placeholder: 'Enter a description...' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md" role="group">
  <label class="o9ds-textarea__lbl" for="textarea-1">Description</label>
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" id="textarea-1" rows="3" placeholder="Enter a description..."></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>\`
      }
    }
  }
}`,...(ue=(ce=h.parameters)==null?void 0:ce.docs)==null?void 0:ue.source}}};var pe,xe,me;g.parameters={...g.parameters,docs:{...(pe=g.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  name: 'With Label (Required)',
  args: {
    label: 'Comments',
    required: true,
    placeholder: 'Required field'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea label="Comments" required placeholder="Required field" />

// JS
const ta = O9Textarea.initialize(el, { label: 'Comments', required: true, placeholder: 'Required field' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md" role="group">
  <label class="o9ds-textarea__lbl" for="textarea-1">
    Comments
    <span class="o9ds-textarea__lbl__req" aria-hidden="true">*</span>
  </label>
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" id="textarea-1" rows="3" required aria-required="true"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>\`
      }
    }
  }
}`,...(me=(xe=g.parameters)==null?void 0:xe.docs)==null?void 0:me.source}}};var ve,he,ge;f.parameters={...f.parameters,docs:{...(ve=f.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  name: 'With Character Counter',
  args: {
    showCounter: true,
    maxLength: 200,
    placeholder: 'Type something...'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea showCounter maxLength={200} placeholder="Type something..." />

// JS
const ta = O9Textarea.initialize(el, { showCounter: true, maxLength: 200, placeholder: 'Type something...' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" maxlength="200" placeholder="Type something..."></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
  <span class="o9ds-textarea__counter">000/200</span>
</div>\`
      }
    }
  }
}`,...(ge=(he=f.parameters)==null?void 0:he.docs)==null?void 0:ge.source}}};var fe,be,_e;b.parameters={...b.parameters,docs:{...(fe=b.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  name: 'Auto Resize',
  args: {
    autoResize: true,
    placeholder: 'This textarea grows with content...'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea autoResize placeholder="This textarea grows with content..." />

// JS
const ta = O9Textarea.initialize(el, { autoResize: true, placeholder: 'This textarea grows with content...' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md o9ds-textarea--auto-resize" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" placeholder="This textarea grows with content..."></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>\`
      }
    }
  }
}`,...(_e=(be=b.parameters)==null?void 0:be.docs)==null?void 0:_e.source}}};var Te,ye,we;_.parameters={..._.parameters,docs:{...(Te=_.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  args: {
    loading: true,
    placeholder: 'Loading...'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea loading placeholder="Loading..." />

// JS
ta.setLoading(true);

// HTML
<div class="o9ds-textarea o9ds-textarea--md loading" role="group" aria-busy="true">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>\`
      }
    }
  }
}`,...(we=(ye=_.parameters)==null?void 0:ye.docs)==null?void 0:we.source}}};var Re,Le,Se;T.parameters={...T.parameters,docs:{...(Re=T.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  args: {
    disabled: true,
    value: 'Disabled content'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea disabled value="Disabled content" />

// JS
ta.disable();

// HTML
<div class="o9ds-textarea o9ds-textarea--md is-disabled" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" disabled>Disabled content</textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>\`
      }
    }
  }
}`,...(Se=(Le=T.parameters)==null?void 0:Le.docs)==null?void 0:Se.source}}};var Ee,ze,Oe;y.parameters={...y.parameters,docs:{...(Ee=y.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  args: {
    readonly: true,
    value: 'Readonly content'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea readonly value="Readonly content" />

// JS
const ta = O9Textarea.initialize(el, { readonly: true, value: 'Readonly content' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md is-readonly" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" readonly>Readonly content</textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>\`
      }
    }
  }
}`,...(Oe=(ze=y.parameters)==null?void 0:ze.docs)==null?void 0:Oe.source}}};var Me,Ce,qe;w.parameters={...w.parameters,docs:{...(Me=w.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  name: 'Error (Inline Alert)',
  args: {
    invalid: true,
    errorMsg: 'This field is required',
    placeholder: 'Error state'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea invalid errorMsg="This field is required" />

// JS
ta.setError('This field is required');

// HTML
<div class="o9ds-textarea o9ds-textarea--md has-error" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" aria-invalid="true" aria-describedby="textarea-err-1"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
  <div class="o9ds-inline-alert o9ds-inline-alert--error" id="textarea-err-1" role="alert">
    <span class="o9ds-inline-alert__ico" aria-hidden="true"></span>
    <span class="o9ds-inline-alert__msg">This field is required</span>
  </div>
</div>\`
      }
    }
  }
}`,...(qe=(Ce=w.parameters)==null?void 0:Ce.docs)==null?void 0:qe.source}}};var He,Ie,De;R.parameters={...R.parameters,docs:{...(He=R.parameters)==null?void 0:He.docs,source:{originalSource:`{
  name: 'Error (Inline Icon)',
  args: {
    invalid: true,
    inlineError: true,
    errorMsg: 'Invalid input',
    placeholder: 'Inline error icon'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea invalid inlineError errorMsg="Invalid input" />

// JS
const ta = O9Textarea.initialize(el, { inlineError: true });
ta.setError('Invalid input');

// HTML
<div class="o9ds-textarea o9ds-textarea--md has-error error-inline" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" aria-invalid="true"></textarea>
    <span class="o9ds-textarea__err-ico" aria-hidden="true" title="Invalid input"></span>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>\`
      }
    }
  }
}`,...(De=(Ie=R.parameters)==null?void 0:Ie.docs)==null?void 0:De.source}}};var Ve,Je,Ae;L.parameters={...L.parameters,docs:{...(Ve=L.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  args: {
    fullWidth: true,
    placeholder: 'Full width textarea'
  },
  decorators: [Story => <div style={{
    width: 400
  }}>\r
        <Story />\r
      </div>],
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textarea fullWidth placeholder="Full width textarea" />

// JS
const ta = O9Textarea.initialize(el, { fullWidth: true, placeholder: 'Full width textarea' });

// HTML
<div class="o9ds-textarea o9ds-textarea--md o9ds-textarea--full-width" role="group">
  <div class="o9ds-textarea__field">
    <textarea class="o9ds-textarea__input" rows="3" placeholder="Full width textarea"></textarea>
  </div>
  <div class="o9ds-textarea__border"></div>
</div>\`
      }
    }
  }
}`,...(Ae=(Je=L.parameters)==null?void 0:Je.docs)==null?void 0:Ae.source}}};var Fe,je,We;S.parameters={...S.parameters,docs:{...(Fe=S.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  }}>\r
      <O9Textarea {...args} size="sm" placeholder="Small" />\r
      <O9Textarea {...args} size="md" placeholder="Medium" />\r
      <O9Textarea {...args} size="lg" placeholder="Large" />\r
    </div>,
  args: {
    rows: 2
  }
}`,...(We=(je=S.parameters)==null?void 0:je.docs)==null?void 0:We.source}}};var ke,Pe,Ne;E.parameters={...E.parameters,docs:{...(ke=E.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    maxWidth: 400
  }}>\r
      <O9Textarea {...args} label="With Label" placeholder="Standard" />\r
      <O9Textarea {...args} label="Required" required placeholder="Required field" />\r
      <O9Textarea {...args} showCounter maxLength={100} placeholder="With counter" />\r
      <O9Textarea {...args} autoResize placeholder="Auto resize" />\r
      <O9Textarea {...args} invalid errorMsg="Validation error" placeholder="Error state" />\r
      <O9Textarea {...args} disabled value="Disabled" />\r
      <O9Textarea {...args} readonly value="Readonly" />\r
      <O9Textarea {...args} loading placeholder="Loading" />\r
    </div>,
  args: {
    fullWidth: true
  }
}`,...(Ne=(Pe=E.parameters)==null?void 0:Pe.docs)==null?void 0:Ne.source}}};var Be,$e,Ke;z.parameters={...z.parameters,docs:{...(Be=z.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  name: 'JS API',
  args: {
    label: 'Description',
    size: 'md',
    placeholder: 'JS Textarea',
    showCounter: true,
    maxLength: 200
  },
  parameters: {
    docs: {
      description: {
        story: 'The preview is the React equivalent -- visually identical to what \`O9Textarea.initialize()\` produces. Copy the snippet below to use the JS API.'
      },
      source: {
        type: 'code',
        language: 'javascript',
        code: \`import { O9Textarea } from '@o9ds/js/components/Textarea';

const el = document.querySelector('#my-textarea');
const ta = O9Textarea.initialize(el, {
  label: 'Description',
  size: 'md',
  placeholder: 'JS Textarea',
  showCounter: true,
  maxLength: 200,
  rows: 3,
  onInput: (event) => console.log('input', event),
  onChange: (event) => console.log('change', event),
});

// Set value programmatically
ta.setValue('Hello world');
ta.getValue();             // => 'Hello world'

// Clear value
ta.clear();

// Validate
const result = ta.validate();
console.log(result);       // { valid: boolean, errors: string[] }

// Error state
ta.setError('This field is required');
ta.clearError();

// Loading state
ta.setLoading(true);
ta.setLoading(false);

// Disabled state
ta.disable();
ta.enable();
ta.isDisabled();           // => boolean

// Focus programmatically
ta.focus();

// Tear down
ta.destroy();

// Custom events
el.addEventListener('textarea:change', (e) => {
  console.log('value:', e.detail.value);
  console.log('previous:', e.detail.previousValue);
});\`
      }
    }
  }
}`,...(Ke=($e=z.parameters)==null?void 0:$e.docs)==null?void 0:Ke.source}}};var Ge,Qe,Ue;O.parameters={...O.parameters,docs:{...(Ge=O.parameters)==null?void 0:Ge.docs,source:{originalSource:"{\n  name: 'API Reference',\n  render: () => null as unknown as React.ReactElement,\n  parameters: {\n    docs: {\n      description: {\n        story: ['## Shared API (React + JS)', '', 'The following callbacks work in both frameworks. In React they are props;', 'in JS they are options passed to `initialize()`.', '', '| Callback | Signature | Description |', '|----------|-----------|-------------|', '| `onInput` | `(event: Event) => void` | Input handler. Called on each keystroke as the user types. |', '| `onChange` | `(event: Event) => void` | Change handler. Called on blur after the value has changed. |', '| `onFocus` | `(event: Event) => void` | Focus handler. Called when the textarea receives focus. |', '| `onBlur` | `(event: Event) => void` | Blur handler. Called when the textarea loses focus. |', '', '> **React only:** All standard `HTMLTextAreaElement` event callbacks', '> (`onKeyDown`, `onPaste`, `onSelect`, etc.) are also available on the', '> React component via the HTML element attribute spread.', '', '---', '', '## JS only', '', '### Methods', '', '> In React, use state instead of imperative methods -- e.g., `loading={true}` replaces `setLoading(true)`.', '', '| Method | Parameters | Returns | Description |', '|--------|------------|---------|-------------|', '| `O9Textarea.initialize(element, options)` | `HTMLDivElement`, `O9TextareaOptions` | `O9Textarea` | Factory -- initializes component on a DOM element |', '| `setValue(value)` | `string` | `void` | Set textarea value programmatically, fires textarea:change |', '| `getValue()` | -- | `string` | Returns current textarea value |', '| `clear()` | -- | `void` | Clears the textarea value, resets auto-resize height |', '| `validate()` | -- | `{ valid: boolean, errors: string[] }` | Run built-in validation (required, maxLength) |', '| `setError(message)` | `string` | `void` | Set error state and message |', '| `clearError()` | -- | `void` | Remove error state and restore counter visibility |', '| `focus()` | -- | `void` | Programmatically focus the native textarea |', '| `enable()` | -- | `void` | Remove disabled state |', '| `disable()` | -- | `void` | Set disabled state |', '| `isDisabled()` | -- | `boolean` | Returns current disabled state |', '| `setLoading(loading)` | `boolean` | `void` | Toggle loading skeleton overlay |', '| `destroy()` | -- | `void` | Remove event listeners, clean up DOM references |', '', '### Custom Events', '', 'Dispatched on the DOM element. Listen with `el.addEventListener()`.', '', '| Event | Callback | Description |', '|-------|----------|-------------|', '| `textarea:change` | `(event: CustomEvent<{ value: string, previousValue: string }>) => void` | Fires when value changes via user input or `setValue()` |'].join('\\n')\n      },\n      source: {\n        code: null\n      }\n    },\n    controls: {\n      disable: true\n    }\n  }\n}",...(Ue=(Qe=O.parameters)==null?void 0:Qe.docs)==null?void 0:Ue.source}}};const Ra=["Small","Medium","Large","WithLabel","WithLabelRequired","WithCounter","AutoResize","Loading","Disabled","Readonly","ErrorInlineAlert","ErrorInlineIcon","FullWidth","AllSizes","AllFeatures","JSAPI","APIReference"];export{O as APIReference,E as AllFeatures,S as AllSizes,b as AutoResize,T as Disabled,w as ErrorInlineAlert,R as ErrorInlineIcon,L as FullWidth,z as JSAPI,v as Large,_ as Loading,m as Medium,y as Readonly,x as Small,f as WithCounter,h as WithLabel,g as WithLabelRequired,Ra as __namedExportsOrder,wa as default};
