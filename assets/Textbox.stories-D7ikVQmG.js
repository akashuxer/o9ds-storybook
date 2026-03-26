import{j as t}from"./jsx-runtime-CFY_2KVU.js";import{r as i}from"./index-Dq4ZvVuH.js";import{f as Lt}from"./index3-HSp4ZJrG.js";import{F as St,g as wt}from"./FormLabel-BME92pVO.js";import"./_commonjsHelpers-CqkleIqs.js";const st=i.forwardRef(function({value:P,placeholder:rt,disabled:a=!1,readonly:M=!1,label:W,required:I=!1,invalid:l=!1,size:nt="lg",type:dt="text",maxLength:j,showCounter:it=!1,errorMsg:ct,inlineError:r=!1,clearable:A=!1,loading:o=!1,fullWidth:xt=!1,leadingIcon:N,onInput:q,onChange:n,onFocus:H,onBlur:F,onKeyDown:z,className:ut,...pt},bt){const K=i.useId(),U=`o9ds-textbox-${K}`,B=`o9ds-textbox-err-${K}`,d=i.useRef(null),J=P!==void 0,[mt,$]=i.useState(""),s=J?P:mt,G=ct??wt(),vt=l&&!r,ht=["o9ds-textbox",`o9ds-textbox--${nt}`,xt&&"o9ds-textbox--full-width",o&&"loading",a&&"is-disabled",M&&"is-readonly",l&&"has-error",l&&r&&"error-inline",s.length>0&&"has-value",ut].filter(Boolean).join(" ");function gt(e){if(a||o){e.preventDefault();return}q==null||q(e)}function _t(e){if(a||o){e.preventDefault();return}J||$(e.target.value),n==null||n(e)}function ft(e){H==null||H(e)}function yt(e){F==null||F(e)}function Tt(e){if(a||o){e.preventDefault(),e.stopPropagation();return}if(e.key==="Escape"&&A&&s.length>0){Q();return}z==null||z(e)}function Q(){var e,Y;if(J||$(""),(e=d.current)==null||e.focus(),n){const k=d.current;if(k){const V=(Y=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,"value"))==null?void 0:Y.set;V==null||V.call(k,""),k.dispatchEvent(new Event("change",{bubbles:!0}))}}}function X(){Q()}function Et(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),X())}return t.jsxs("div",{ref:bt,className:ht,role:"group","aria-busy":o||void 0,children:[W&&t.jsx(St,{htmlFor:U,size:"sm",required:I,disabled:a,className:"o9ds-textbox__lbl",children:W}),t.jsxs("div",{className:"o9ds-textbox__field",children:[N&&t.jsx("i",{className:`o9ds-textbox__leading-icon o9con o9con-${N}`,"aria-hidden":"true",onClick:()=>{var e;return(e=d.current)==null?void 0:e.focus()}}),t.jsx("input",{ref:d,id:U,type:dt,className:"o9ds-textbox__input",value:s,placeholder:rt,disabled:a,readOnly:M,required:I,maxLength:j,"aria-invalid":l||void 0,"aria-required":I||void 0,"aria-describedby":l?B:void 0,onInput:gt,onChange:_t,onFocus:ft,onBlur:yt,onKeyDown:Tt,...pt}),A&&s.length>0&&!a&&!M&&!o&&t.jsx("i",{className:"o9ds-textbox__clear o9con o9con-close",role:"button",tabIndex:0,"aria-label":"Clear",onClick:X,onKeyDown:Et}),r&&l&&t.jsx("span",{className:"o9ds-textbox__err-ico","aria-hidden":"true",title:G}),t.jsx("div",{className:"o9ds-textbox__border"})]}),it&&!vt&&t.jsx("span",{className:"o9ds-textbox__counter",children:Lt(s.length,j??null)}),l&&!r&&t.jsxs("div",{className:"o9ds-inline-alert o9ds-inline-alert--error",id:B,role:"alert",children:[t.jsx("span",{className:"o9ds-inline-alert__ico","aria-hidden":"true"}),t.jsx("span",{className:"o9ds-inline-alert__msg",children:G})]})]})});st.__docgenInfo={description:"",methods:[],displayName:"O9Textbox",props:{value:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},readonly:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'lg'",computed:!1}},type:{required:!1,tsType:{name:"union",raw:"'text' | 'email' | 'tel' | 'url'",elements:[{name:"literal",value:"'text'"},{name:"literal",value:"'email'"},{name:"literal",value:"'tel'"},{name:"literal",value:"'url'"}]},description:"",defaultValue:{value:"'text'",computed:!1}},maxLength:{required:!1,tsType:{name:"number"},description:""},showCounter:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},errorMsg:{required:!1,tsType:{name:"string"},description:""},inlineError:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},clearable:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},leadingIcon:{required:!1,tsType:{name:"string"},description:""},onInput:{required:!1,tsType:{name:"ReactFormEventHandler",raw:"React.FormEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:""},onChange:{required:!1,tsType:{name:"ReactChangeEventHandler",raw:"React.ChangeEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:""},onFocus:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:""},onBlur:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:""},onKeyDown:{required:!1,tsType:{name:"ReactKeyboardEventHandler",raw:"React.KeyboardEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:""}},composes:["Omit"]};const qt={title:"Components/Inputs/Text Inputs/O9Textbox",component:st,tags:["autodocs"],argTypes:{value:{control:{type:"text"},description:"Current input value"},placeholder:{control:{type:"text"},description:"Placeholder hint text"},label:{control:{type:"text"},description:"Label text rendered above the field. When null, no label element is rendered."},size:{control:{type:"select"},options:["sm","lg"],description:"Input height variant",table:{defaultValue:{summary:"lg"}}},type:{control:{type:"select"},options:["text","email","tel","url"],description:"HTML input type",table:{defaultValue:{summary:"text"}}},maxLength:{control:{type:"number"},description:"Maximum number of characters allowed. When showCounter is true, determines the right side of the counter display."},errorMsg:{control:{type:"text"},description:"Custom error message text. When null and error state is active, defaults to 'Form field value is invalid'."},leadingIcon:{control:{type:"text"},description:"Icon name (without o9con- prefix) for leading position"},disabled:{control:{type:"boolean"},description:"Prevents all interaction",table:{defaultValue:{summary:"false"}}},readonly:{control:{type:"boolean"},description:"Value visible but not editable, dashed border",table:{defaultValue:{summary:"false"}}},required:{control:{type:"boolean"},description:"Field is required for form submission. Shows required indicator on label.",table:{defaultValue:{summary:"false"}}},invalid:{control:{type:"boolean"},description:"Shows validation error state with red border.",table:{defaultValue:{summary:"false"}}},showCounter:{control:{type:"boolean"},description:"Shows a character counter below the input.",table:{defaultValue:{summary:"false"}}},inlineError:{control:{type:"boolean"},description:"When true, error state shows a block icon inline inside the field with the error message as a tooltip instead of displaying the inline alert below the field.",table:{defaultValue:{summary:"false"}}},clearable:{control:{type:"boolean"},description:"Shows a clear button when input has a value",table:{defaultValue:{summary:"false"}}},loading:{control:{type:"boolean"},description:"Shows skeleton loading overlay (Pattern A)",table:{defaultValue:{summary:"false"}}},fullWidth:{control:{type:"boolean"},description:"Expands to fill parent container width",table:{defaultValue:{summary:"false"}}},onInput:{action:"input",description:"`(event: Event) => void` -- Input handler. Called on each keystroke as the user types.",table:{category:"Events"}},onChange:{action:"changed",description:"`(event: Event) => void` -- Change handler. Called on blur after the value has changed.",table:{category:"Events"}},onFocus:{action:"focused",description:"`(event: FocusEvent) => void` -- Focus handler. Called when the input receives focus.",table:{category:"Events"}},onBlur:{action:"blurred",description:"`(event: FocusEvent) => void` -- Blur handler. Called when the input loses focus.",table:{category:"Events"}},onKeyDown:{action:"keydown",description:"`(event: KeyboardEvent) => void` -- Keydown handler. Called on keydown while the input is focused.",table:{category:"Events"}}},args:{placeholder:"Enter text...",size:"lg",type:"text",disabled:!1,readonly:!1,required:!1,invalid:!1,showCounter:!1,inlineError:!1,clearable:!1,loading:!1,fullWidth:!1}},c={args:{placeholder:"Enter text..."},parameters:{docs:{source:{code:`// React
<O9Textbox placeholder="Enter text..." />

// JS
const txt = O9Textbox.initialize(el, { placeholder: 'Enter text...' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Enter text..." />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},x={args:{label:"Email address",placeholder:"Enter your email"},parameters:{docs:{source:{code:`// React
<O9Textbox label="Email address" placeholder="Enter your email" />

// JS
const txt = O9Textbox.initialize(el, { label: 'Email address', placeholder: 'Enter your email' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <label class="o9ds-textbox__lbl">Email address</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Enter your email" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},u={name:"With Label (Required)",args:{label:"Full name",placeholder:"Enter your full name",required:!0},parameters:{docs:{source:{code:`// React
<O9Textbox label="Full name" placeholder="Enter your full name" required />

// JS
const txt = O9Textbox.initialize(el, { label: 'Full name', placeholder: 'Enter your full name', required: true });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <label class="o9ds-textbox__lbl form-label--required">Full name</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Enter your full name" required aria-required="true" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},p={args:{size:"sm",placeholder:"Small textbox"},parameters:{docs:{source:{code:`// React
<O9Textbox size="sm" placeholder="Small textbox" />

// JS
const txt = O9Textbox.initialize(el, { size: 'sm', placeholder: 'Small textbox' });

// HTML
<div class="o9ds-textbox o9ds-textbox--sm">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Small textbox" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},b={args:{size:"lg",placeholder:"Large textbox"},parameters:{docs:{source:{code:`// React
<O9Textbox size="lg" placeholder="Large textbox" />

// JS
const txt = O9Textbox.initialize(el, { size: 'lg', placeholder: 'Large textbox' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Large textbox" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},m={name:"With Leading Icon",args:{leadingIcon:"search",placeholder:"Search..."},parameters:{docs:{source:{code:`// React
<O9Textbox leadingIcon="search" placeholder="Search..." />

// JS
const txt = O9Textbox.initialize(el, { leadingIcon: 'search', placeholder: 'Search...' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <span class="o9ds-textbox__leading-icon o9con o9con-search" aria-hidden="true"></span>
    <input class="o9ds-textbox__input" type="text" placeholder="Search..." />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},v={args:{clearable:!0,value:"Clear me"},parameters:{docs:{source:{code:`// React
<O9Textbox clearable value="Clear me" />

// JS
const txt = O9Textbox.initialize(el, { clearable: true, value: 'Clear me' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="Clear me" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},h={name:"With Counter",args:{showCounter:!0,maxLength:100,placeholder:"Type up to 100 characters"},parameters:{docs:{source:{code:`// React
<O9Textbox showCounter maxLength={100} placeholder="Type up to 100 characters" />

// JS
const txt = O9Textbox.initialize(el, { showCounter: true, maxLength: 100, placeholder: 'Type up to 100 characters' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" maxlength="100" placeholder="Type up to 100 characters" />
    <span class="o9ds-textbox__border"></span>
  </div>
  <span class="o9ds-textbox__counter">00/100</span>
</div>`}}}},g={name:"With Counter (No Max)",args:{showCounter:!0,placeholder:"Type anything"},parameters:{docs:{source:{code:`// React
<O9Textbox showCounter placeholder="Type anything" />

// JS
const txt = O9Textbox.initialize(el, { showCounter: true, placeholder: 'Type anything' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Type anything" />
    <span class="o9ds-textbox__border"></span>
  </div>
  <span class="o9ds-textbox__counter">0</span>
</div>`}}}},_={name:"Error (Default)",args:{invalid:!0,label:"Email",placeholder:"Enter email",value:"bad-email"},parameters:{docs:{source:{code:`// React
<O9Textbox invalid label="Email" placeholder="Enter email" value="bad-email" />

// JS
txt.setError();

// HTML
<div class="o9ds-textbox o9ds-textbox--lg has-error">
  <label class="o9ds-textbox__lbl">Email</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="bad-email" aria-invalid="true" />
    <span class="o9ds-textbox__border"></span>
  </div>
  <div class="o9ds-textbox__err-msg o9ds-inline-alert o9ds-inline-alert--error">
    Form field value is invalid
  </div>
</div>`}}}},f={name:"Error (Custom Message)",args:{invalid:!0,errorMsg:"Please enter a valid email address",label:"Email",value:"bad-email"},parameters:{docs:{source:{code:`// React
<O9Textbox invalid errorMsg="Please enter a valid email address" label="Email" value="bad-email" />

// JS
txt.setError('Please enter a valid email address');

// HTML
<div class="o9ds-textbox o9ds-textbox--lg has-error">
  <label class="o9ds-textbox__lbl">Email</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="bad-email" aria-invalid="true" />
    <span class="o9ds-textbox__border"></span>
  </div>
  <div class="o9ds-textbox__err-msg o9ds-inline-alert o9ds-inline-alert--error">
    Please enter a valid email address
  </div>
</div>`}}}},y={name:"Error (Inline)",args:{invalid:!0,inlineError:!0,errorMsg:"Invalid value",label:"Username",value:"bad!"},parameters:{docs:{source:{code:`// React
<O9Textbox invalid inlineError errorMsg="Invalid value" label="Username" value="bad!" />

// JS
const txt = O9Textbox.initialize(el, { inlineError: true });
txt.setError('Invalid value');

// HTML
<div class="o9ds-textbox o9ds-textbox--lg has-error error-inline">
  <label class="o9ds-textbox__lbl">Username</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="bad!" aria-invalid="true" />
    <span class="o9ds-textbox__err-ico o9con o9con-block" aria-hidden="true"></span>
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},T={args:{disabled:!0,value:"Cannot edit",label:"Locked field"},parameters:{docs:{source:{code:`// React
<O9Textbox disabled value="Cannot edit" label="Locked field" />

// JS
txt.disable();

// HTML
<div class="o9ds-textbox o9ds-textbox--lg is-disabled">
  <label class="o9ds-textbox__lbl">Locked field</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="Cannot edit" disabled />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},E={args:{readonly:!0,value:"Read only value",label:"Reference field"},parameters:{docs:{source:{code:`// React
<O9Textbox readonly value="Read only value" label="Reference field" />

// JS
const txt = O9Textbox.initialize(el, { readonly: true, value: 'Read only value', label: 'Reference field' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg is-readonly">
  <label class="o9ds-textbox__lbl">Reference field</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="Read only value" readonly />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},L={args:{loading:!0,label:"Loading field",placeholder:"Loading..."},parameters:{docs:{source:{code:`// React
<O9Textbox loading label="Loading field" placeholder="Loading..." />

// JS
txt.setLoading(true);

// HTML
<div class="o9ds-textbox o9ds-textbox--lg loading" aria-busy="true">
  <label class="o9ds-textbox__lbl">Loading field</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Loading..." />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},S={args:{fullWidth:!0,label:"Full width field",placeholder:"Fills the container"},decorators:[D=>t.jsx("div",{style:{width:480},children:t.jsx(D,{})})],parameters:{docs:{source:{code:`// React
<O9Textbox fullWidth label="Full width field" placeholder="Fills the container" />

// JS
const txt = O9Textbox.initialize(el, { fullWidth: true, label: 'Full width field', placeholder: 'Fills the container' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg o9ds-textbox--full-width">
  <label class="o9ds-textbox__lbl">Full width field</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Fills the container" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},w={name:"Email Type",args:{type:"email",label:"Email address",placeholder:"user@example.com"},parameters:{docs:{source:{code:`// React
<O9Textbox type="email" label="Email address" placeholder="user@example.com" />

// JS
const txt = O9Textbox.initialize(el, { type: 'email', label: 'Email address', placeholder: 'user@example.com' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <label class="o9ds-textbox__lbl">Email address</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="email" placeholder="user@example.com" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>`}}}},R={name:"All Features",args:{label:"Search",required:!0,leadingIcon:"search",clearable:!0,showCounter:!0,maxLength:80,placeholder:"Search with all features...",value:"example query"},parameters:{docs:{source:{code:`// React
<O9Textbox
  label="Search"
  required
  leadingIcon="search"
  clearable
  showCounter
  maxLength={80}
  placeholder="Search with all features..."
  value="example query"
/>

// JS
const txt = O9Textbox.initialize(el, {
  label: 'Search',
  required: true,
  leadingIcon: 'search',
  clearable: true,
  showCounter: true,
  maxLength: 80,
  placeholder: 'Search with all features...',
  value: 'example query',
});

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <label class="o9ds-textbox__lbl form-label--required">Search</label>
  <div class="o9ds-textbox__field">
    <span class="o9ds-textbox__leading-icon o9con o9con-search" aria-hidden="true"></span>
    <input class="o9ds-textbox__input" type="text" maxlength="80" placeholder="Search with all features..." value="example query" required aria-required="true" />
    <span class="o9ds-textbox__border"></span>
  </div>
  <span class="o9ds-textbox__counter">13/80</span>
</div>`}}}},C={name:"JS API",args:{label:"Search",leadingIcon:"search",clearable:!0,placeholder:"Search..."},parameters:{docs:{description:{story:"The preview is the React equivalent -- visually identical to what `O9Textbox.initialize()` produces. Copy the snippet below to use the JS API."},source:{type:"code",language:"javascript",code:`import { O9Textbox } from '@o9ds/js/components/Textbox';

const el = document.querySelector('#my-textbox');
const txt = O9Textbox.initialize(el, {
  label: 'Search',
  placeholder: 'Search...',
  leadingIcon: 'search',
  clearable: true,
  showCounter: true,
  maxLength: 100,
  onInput: (event) => console.log('input:', event.target.value),
  onChange: (event) => console.log('changed:', event.target.value),
});

// Get / set value
txt.getValue();              // => string
txt.setValue('new value');   // fires textbox:change

// Clear
txt.clear();                 // fires textbox:clear

// Validation
const result = txt.validate();
// => { valid: boolean, errors: string[] }

// Error state
txt.setError('Please enter a valid value');
txt.clearError();

// Loading state
txt.setLoading(true);
txt.setLoading(false);

// Disabled state
txt.disable();
txt.enable();
txt.isDisabled();            // => boolean

// Focus
txt.focus();

// Tear down
txt.destroy();

// Custom events
el.addEventListener('textbox:change', (e) => {
  console.log('value changed:', e.detail.value, 'from:', e.detail.previousValue);
});
el.addEventListener('textbox:clear', () => {
  console.log('cleared');
});`}}}},O={name:"API Reference",render:()=>null,parameters:{docs:{description:{story:["## Shared API (React + JS)","","The following callbacks work in both frameworks. In React they are props;","in JS they are options passed to `initialize()`.","","| Callback | Signature | Description |","|----------|-----------|-------------|","| `onInput` | `(event: Event) => void` | Called on each keystroke as the user types. |","| `onChange` | `(event: Event) => void` | Called on blur after the value has changed. |","| `onFocus` | `(event: FocusEvent) => void` | Called when the input receives focus. |","| `onBlur` | `(event: FocusEvent) => void` | Called when the input loses focus. |","| `onKeyDown` | `(event: KeyboardEvent) => void` | Called on keydown while the input is focused. |","","> **React only:** All standard `HTMLInputElement` event callbacks (`onMouseEnter`,","> `onMouseLeave`, `onPaste`, etc.) are also available on the React component via","> the HTML element attribute spread.","","---","","## JS only","","### Methods","","> In React, use state instead of imperative methods -- e.g., `loading={true}` replaces `setLoading(true)`.","","| Method | Parameters | Returns | Description |","|--------|------------|---------|-------------|","| `O9Textbox.initialize(element, options)` | `HTMLElement`, `O9TextboxOptions` | `O9Textbox` | Factory -- initializes component on a DOM element |","| `getValue()` | -- | `string` | Returns current input value |","| `setValue(value)` | `string` | `void` | Set input value programmatically, fires `textbox:change` |","| `clear()` | -- | `void` | Clears the input value, fires `textbox:clear` |","| `validate()` | -- | `{ valid: boolean, errors: string[] }` | Run built-in validation (required, maxLength, type pattern) |","| `setError(message)` | `string` | `void` | Set error state and message, adds `.has-error` |","| `clearError()` | -- | `void` | Remove error state and message, removes `.has-error` |","| `setLoading(loading)` | `boolean` | `void` | Toggle loading skeleton overlay |","| `enable()` | -- | `void` | Remove disabled state |","| `disable()` | -- | `void` | Set disabled state |","| `isDisabled()` | -- | `boolean` | Returns current disabled state |","| `focus()` | -- | `void` | Programmatically focus the native input |","| `destroy()` | -- | `void` | Remove all event listeners, clean up references |","","### Custom Events","","Dispatched on the DOM element. Listen with `el.addEventListener()`.","","| Event | Callback | Description |","|-------|----------|-------------|","| `textbox:change` | `(event: CustomEvent<{ value: string; previousValue: string }>) => void` | Fires when value changes; includes old and new value |","| `textbox:clear` | `(event: CustomEvent<{}>) => void` | Fires when clear button is clicked or `clear()` is called |"].join(`
`)},source:{code:null}},controls:{disable:!0}}};var Z,ee,te;c.parameters={...c.parameters,docs:{...(Z=c.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    placeholder: 'Enter text...'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox placeholder="Enter text..." />

// JS
const txt = O9Textbox.initialize(el, { placeholder: 'Enter text...' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Enter text..." />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(te=(ee=c.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ae,le,oe;x.parameters={...x.parameters,docs:{...(ae=x.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    label: 'Email address',
    placeholder: 'Enter your email'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox label="Email address" placeholder="Enter your email" />

// JS
const txt = O9Textbox.initialize(el, { label: 'Email address', placeholder: 'Enter your email' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <label class="o9ds-textbox__lbl">Email address</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Enter your email" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(oe=(le=x.parameters)==null?void 0:le.docs)==null?void 0:oe.source}}};var se,re,ne;u.parameters={...u.parameters,docs:{...(se=u.parameters)==null?void 0:se.docs,source:{originalSource:`{
  name: 'With Label (Required)',
  args: {
    label: 'Full name',
    placeholder: 'Enter your full name',
    required: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox label="Full name" placeholder="Enter your full name" required />

// JS
const txt = O9Textbox.initialize(el, { label: 'Full name', placeholder: 'Enter your full name', required: true });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <label class="o9ds-textbox__lbl form-label--required">Full name</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Enter your full name" required aria-required="true" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(ne=(re=u.parameters)==null?void 0:re.docs)==null?void 0:ne.source}}};var de,ie,ce;p.parameters={...p.parameters,docs:{...(de=p.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    placeholder: 'Small textbox'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox size="sm" placeholder="Small textbox" />

// JS
const txt = O9Textbox.initialize(el, { size: 'sm', placeholder: 'Small textbox' });

// HTML
<div class="o9ds-textbox o9ds-textbox--sm">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Small textbox" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(ce=(ie=p.parameters)==null?void 0:ie.docs)==null?void 0:ce.source}}};var xe,ue,pe;b.parameters={...b.parameters,docs:{...(xe=b.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    placeholder: 'Large textbox'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox size="lg" placeholder="Large textbox" />

// JS
const txt = O9Textbox.initialize(el, { size: 'lg', placeholder: 'Large textbox' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Large textbox" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(pe=(ue=b.parameters)==null?void 0:ue.docs)==null?void 0:pe.source}}};var be,me,ve;m.parameters={...m.parameters,docs:{...(be=m.parameters)==null?void 0:be.docs,source:{originalSource:`{
  name: 'With Leading Icon',
  args: {
    leadingIcon: 'search',
    placeholder: 'Search...'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox leadingIcon="search" placeholder="Search..." />

// JS
const txt = O9Textbox.initialize(el, { leadingIcon: 'search', placeholder: 'Search...' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <span class="o9ds-textbox__leading-icon o9con o9con-search" aria-hidden="true"></span>
    <input class="o9ds-textbox__input" type="text" placeholder="Search..." />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(ve=(me=m.parameters)==null?void 0:me.docs)==null?void 0:ve.source}}};var he,ge,_e;v.parameters={...v.parameters,docs:{...(he=v.parameters)==null?void 0:he.docs,source:{originalSource:`{
  args: {
    clearable: true,
    value: 'Clear me'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox clearable value="Clear me" />

// JS
const txt = O9Textbox.initialize(el, { clearable: true, value: 'Clear me' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="Clear me" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(_e=(ge=v.parameters)==null?void 0:ge.docs)==null?void 0:_e.source}}};var fe,ye,Te;h.parameters={...h.parameters,docs:{...(fe=h.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  name: 'With Counter',
  args: {
    showCounter: true,
    maxLength: 100,
    placeholder: 'Type up to 100 characters'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox showCounter maxLength={100} placeholder="Type up to 100 characters" />

// JS
const txt = O9Textbox.initialize(el, { showCounter: true, maxLength: 100, placeholder: 'Type up to 100 characters' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" maxlength="100" placeholder="Type up to 100 characters" />
    <span class="o9ds-textbox__border"></span>
  </div>
  <span class="o9ds-textbox__counter">00/100</span>
</div>\`
      }
    }
  }
}`,...(Te=(ye=h.parameters)==null?void 0:ye.docs)==null?void 0:Te.source}}};var Ee,Le,Se;g.parameters={...g.parameters,docs:{...(Ee=g.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  name: 'With Counter (No Max)',
  args: {
    showCounter: true,
    placeholder: 'Type anything'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox showCounter placeholder="Type anything" />

// JS
const txt = O9Textbox.initialize(el, { showCounter: true, placeholder: 'Type anything' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Type anything" />
    <span class="o9ds-textbox__border"></span>
  </div>
  <span class="o9ds-textbox__counter">0</span>
</div>\`
      }
    }
  }
}`,...(Se=(Le=g.parameters)==null?void 0:Le.docs)==null?void 0:Se.source}}};var we,Re,Ce;_.parameters={..._.parameters,docs:{...(we=_.parameters)==null?void 0:we.docs,source:{originalSource:`{
  name: 'Error (Default)',
  args: {
    invalid: true,
    label: 'Email',
    placeholder: 'Enter email',
    value: 'bad-email'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox invalid label="Email" placeholder="Enter email" value="bad-email" />

// JS
txt.setError();

// HTML
<div class="o9ds-textbox o9ds-textbox--lg has-error">
  <label class="o9ds-textbox__lbl">Email</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="bad-email" aria-invalid="true" />
    <span class="o9ds-textbox__border"></span>
  </div>
  <div class="o9ds-textbox__err-msg o9ds-inline-alert o9ds-inline-alert--error">
    Form field value is invalid
  </div>
</div>\`
      }
    }
  }
}`,...(Ce=(Re=_.parameters)==null?void 0:Re.docs)==null?void 0:Ce.source}}};var Oe,Me,Ie;f.parameters={...f.parameters,docs:{...(Oe=f.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  name: 'Error (Custom Message)',
  args: {
    invalid: true,
    errorMsg: 'Please enter a valid email address',
    label: 'Email',
    value: 'bad-email'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox invalid errorMsg="Please enter a valid email address" label="Email" value="bad-email" />

// JS
txt.setError('Please enter a valid email address');

// HTML
<div class="o9ds-textbox o9ds-textbox--lg has-error">
  <label class="o9ds-textbox__lbl">Email</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="bad-email" aria-invalid="true" />
    <span class="o9ds-textbox__border"></span>
  </div>
  <div class="o9ds-textbox__err-msg o9ds-inline-alert o9ds-inline-alert--error">
    Please enter a valid email address
  </div>
</div>\`
      }
    }
  }
}`,...(Ie=(Me=f.parameters)==null?void 0:Me.docs)==null?void 0:Ie.source}}};var qe,He,Fe;y.parameters={...y.parameters,docs:{...(qe=y.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  name: 'Error (Inline)',
  args: {
    invalid: true,
    inlineError: true,
    errorMsg: 'Invalid value',
    label: 'Username',
    value: 'bad!'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox invalid inlineError errorMsg="Invalid value" label="Username" value="bad!" />

// JS
const txt = O9Textbox.initialize(el, { inlineError: true });
txt.setError('Invalid value');

// HTML
<div class="o9ds-textbox o9ds-textbox--lg has-error error-inline">
  <label class="o9ds-textbox__lbl">Username</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="bad!" aria-invalid="true" />
    <span class="o9ds-textbox__err-ico o9con o9con-block" aria-hidden="true"></span>
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(Fe=(He=y.parameters)==null?void 0:He.docs)==null?void 0:Fe.source}}};var ze,Je,ke;T.parameters={...T.parameters,docs:{...(ze=T.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  args: {
    disabled: true,
    value: 'Cannot edit',
    label: 'Locked field'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox disabled value="Cannot edit" label="Locked field" />

// JS
txt.disable();

// HTML
<div class="o9ds-textbox o9ds-textbox--lg is-disabled">
  <label class="o9ds-textbox__lbl">Locked field</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="Cannot edit" disabled />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(ke=(Je=T.parameters)==null?void 0:Je.docs)==null?void 0:ke.source}}};var Ve,De,Pe;E.parameters={...E.parameters,docs:{...(Ve=E.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  args: {
    readonly: true,
    value: 'Read only value',
    label: 'Reference field'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox readonly value="Read only value" label="Reference field" />

// JS
const txt = O9Textbox.initialize(el, { readonly: true, value: 'Read only value', label: 'Reference field' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg is-readonly">
  <label class="o9ds-textbox__lbl">Reference field</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" value="Read only value" readonly />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(Pe=(De=E.parameters)==null?void 0:De.docs)==null?void 0:Pe.source}}};var We,je,Ae;L.parameters={...L.parameters,docs:{...(We=L.parameters)==null?void 0:We.docs,source:{originalSource:`{
  args: {
    loading: true,
    label: 'Loading field',
    placeholder: 'Loading...'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox loading label="Loading field" placeholder="Loading..." />

// JS
txt.setLoading(true);

// HTML
<div class="o9ds-textbox o9ds-textbox--lg loading" aria-busy="true">
  <label class="o9ds-textbox__lbl">Loading field</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Loading..." />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(Ae=(je=L.parameters)==null?void 0:je.docs)==null?void 0:Ae.source}}};var Ne,Ke,Ue;S.parameters={...S.parameters,docs:{...(Ne=S.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  args: {
    fullWidth: true,
    label: 'Full width field',
    placeholder: 'Fills the container'
  },
  decorators: [Story => <div style={{
    width: 480
  }}>\r
        <Story />\r
      </div>],
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox fullWidth label="Full width field" placeholder="Fills the container" />

// JS
const txt = O9Textbox.initialize(el, { fullWidth: true, label: 'Full width field', placeholder: 'Fills the container' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg o9ds-textbox--full-width">
  <label class="o9ds-textbox__lbl">Full width field</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="text" placeholder="Fills the container" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(Ue=(Ke=S.parameters)==null?void 0:Ke.docs)==null?void 0:Ue.source}}};var Be,$e,Ge;w.parameters={...w.parameters,docs:{...(Be=w.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  name: 'Email Type',
  args: {
    type: 'email',
    label: 'Email address',
    placeholder: 'user@example.com'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox type="email" label="Email address" placeholder="user@example.com" />

// JS
const txt = O9Textbox.initialize(el, { type: 'email', label: 'Email address', placeholder: 'user@example.com' });

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <label class="o9ds-textbox__lbl">Email address</label>
  <div class="o9ds-textbox__field">
    <input class="o9ds-textbox__input" type="email" placeholder="user@example.com" />
    <span class="o9ds-textbox__border"></span>
  </div>
</div>\`
      }
    }
  }
}`,...(Ge=($e=w.parameters)==null?void 0:$e.docs)==null?void 0:Ge.source}}};var Qe,Xe,Ye;R.parameters={...R.parameters,docs:{...(Qe=R.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  name: 'All Features',
  args: {
    label: 'Search',
    required: true,
    leadingIcon: 'search',
    clearable: true,
    showCounter: true,
    maxLength: 80,
    placeholder: 'Search with all features...',
    value: 'example query'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Textbox
  label="Search"
  required
  leadingIcon="search"
  clearable
  showCounter
  maxLength={80}
  placeholder="Search with all features..."
  value="example query"
/>

// JS
const txt = O9Textbox.initialize(el, {
  label: 'Search',
  required: true,
  leadingIcon: 'search',
  clearable: true,
  showCounter: true,
  maxLength: 80,
  placeholder: 'Search with all features...',
  value: 'example query',
});

// HTML
<div class="o9ds-textbox o9ds-textbox--lg">
  <label class="o9ds-textbox__lbl form-label--required">Search</label>
  <div class="o9ds-textbox__field">
    <span class="o9ds-textbox__leading-icon o9con o9con-search" aria-hidden="true"></span>
    <input class="o9ds-textbox__input" type="text" maxlength="80" placeholder="Search with all features..." value="example query" required aria-required="true" />
    <span class="o9ds-textbox__border"></span>
  </div>
  <span class="o9ds-textbox__counter">13/80</span>
</div>\`
      }
    }
  }
}`,...(Ye=(Xe=R.parameters)==null?void 0:Xe.docs)==null?void 0:Ye.source}}};var Ze,et,tt;C.parameters={...C.parameters,docs:{...(Ze=C.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  name: 'JS API',
  args: {
    label: 'Search',
    leadingIcon: 'search',
    clearable: true,
    placeholder: 'Search...'
  },
  parameters: {
    docs: {
      description: {
        story: 'The preview is the React equivalent -- visually identical to what \`O9Textbox.initialize()\` produces. Copy the snippet below to use the JS API.'
      },
      source: {
        type: 'code',
        language: 'javascript',
        code: \`import { O9Textbox } from '@o9ds/js/components/Textbox';

const el = document.querySelector('#my-textbox');
const txt = O9Textbox.initialize(el, {
  label: 'Search',
  placeholder: 'Search...',
  leadingIcon: 'search',
  clearable: true,
  showCounter: true,
  maxLength: 100,
  onInput: (event) => console.log('input:', event.target.value),
  onChange: (event) => console.log('changed:', event.target.value),
});

// Get / set value
txt.getValue();              // => string
txt.setValue('new value');   // fires textbox:change

// Clear
txt.clear();                 // fires textbox:clear

// Validation
const result = txt.validate();
// => { valid: boolean, errors: string[] }

// Error state
txt.setError('Please enter a valid value');
txt.clearError();

// Loading state
txt.setLoading(true);
txt.setLoading(false);

// Disabled state
txt.disable();
txt.enable();
txt.isDisabled();            // => boolean

// Focus
txt.focus();

// Tear down
txt.destroy();

// Custom events
el.addEventListener('textbox:change', (e) => {
  console.log('value changed:', e.detail.value, 'from:', e.detail.previousValue);
});
el.addEventListener('textbox:clear', () => {
  console.log('cleared');
});\`
      }
    }
  }
}`,...(tt=(et=C.parameters)==null?void 0:et.docs)==null?void 0:tt.source}}};var at,lt,ot;O.parameters={...O.parameters,docs:{...(at=O.parameters)==null?void 0:at.docs,source:{originalSource:"{\n  name: 'API Reference',\n  render: () => null as unknown as React.ReactElement,\n  parameters: {\n    docs: {\n      description: {\n        story: ['## Shared API (React + JS)', '', 'The following callbacks work in both frameworks. In React they are props;', 'in JS they are options passed to `initialize()`.', '', '| Callback | Signature | Description |', '|----------|-----------|-------------|', '| `onInput` | `(event: Event) => void` | Called on each keystroke as the user types. |', '| `onChange` | `(event: Event) => void` | Called on blur after the value has changed. |', '| `onFocus` | `(event: FocusEvent) => void` | Called when the input receives focus. |', '| `onBlur` | `(event: FocusEvent) => void` | Called when the input loses focus. |', '| `onKeyDown` | `(event: KeyboardEvent) => void` | Called on keydown while the input is focused. |', '', '> **React only:** All standard `HTMLInputElement` event callbacks (`onMouseEnter`,', '> `onMouseLeave`, `onPaste`, etc.) are also available on the React component via', '> the HTML element attribute spread.', '', '---', '', '## JS only', '', '### Methods', '', '> In React, use state instead of imperative methods -- e.g., `loading={true}` replaces `setLoading(true)`.', '', '| Method | Parameters | Returns | Description |', '|--------|------------|---------|-------------|', '| `O9Textbox.initialize(element, options)` | `HTMLElement`, `O9TextboxOptions` | `O9Textbox` | Factory -- initializes component on a DOM element |', '| `getValue()` | -- | `string` | Returns current input value |', '| `setValue(value)` | `string` | `void` | Set input value programmatically, fires `textbox:change` |', '| `clear()` | -- | `void` | Clears the input value, fires `textbox:clear` |', '| `validate()` | -- | `{ valid: boolean, errors: string[] }` | Run built-in validation (required, maxLength, type pattern) |', '| `setError(message)` | `string` | `void` | Set error state and message, adds `.has-error` |', '| `clearError()` | -- | `void` | Remove error state and message, removes `.has-error` |', '| `setLoading(loading)` | `boolean` | `void` | Toggle loading skeleton overlay |', '| `enable()` | -- | `void` | Remove disabled state |', '| `disable()` | -- | `void` | Set disabled state |', '| `isDisabled()` | -- | `boolean` | Returns current disabled state |', '| `focus()` | -- | `void` | Programmatically focus the native input |', '| `destroy()` | -- | `void` | Remove all event listeners, clean up references |', '', '### Custom Events', '', 'Dispatched on the DOM element. Listen with `el.addEventListener()`.', '', '| Event | Callback | Description |', '|-------|----------|-------------|', '| `textbox:change` | `(event: CustomEvent<{ value: string; previousValue: string }>) => void` | Fires when value changes; includes old and new value |', '| `textbox:clear` | `(event: CustomEvent<{}>) => void` | Fires when clear button is clicked or `clear()` is called |'].join('\\n')\n      },\n      source: {\n        code: null\n      }\n    },\n    controls: {\n      disable: true\n    }\n  }\n}",...(ot=(lt=O.parameters)==null?void 0:lt.docs)==null?void 0:ot.source}}};const Ht=["Default","WithLabel","WithLabelRequired","Small","Large","WithLeadingIcon","Clearable","WithCounter","WithCounterNoMax","ErrorDefault","ErrorCustomMessage","ErrorInline","Disabled","Readonly","Loading","FullWidth","EmailType","AllFeatures","JSAPI","APIReference"];export{O as APIReference,R as AllFeatures,v as Clearable,c as Default,T as Disabled,w as EmailType,f as ErrorCustomMessage,_ as ErrorDefault,y as ErrorInline,S as FullWidth,C as JSAPI,b as Large,L as Loading,E as Readonly,p as Small,h as WithCounter,g as WithCounterNoMax,x as WithLabel,u as WithLabelRequired,m as WithLeadingIcon,Ht as __namedExportsOrder,qt as default};
