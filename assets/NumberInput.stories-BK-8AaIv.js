import{j as r}from"./jsx-runtime-CFY_2KVU.js";import{r as b}from"./index-Dq4ZvVuH.js";import{F as Fn,g as zn}from"./FormLabel-BME92pVO.js";import"./_commonjsHelpers-CqkleIqs.js";function Vn(o){const u=String(o),a=u.indexOf(".");return a===-1?0:u.length-a-1}function E(o,u,a,i){u!==void 0&&o<u&&(o=u),a!==void 0&&o>a&&(o=a);const l=i!==void 0?Vn(i):0;return l>0?parseFloat(o.toFixed(l)):o}const Pn=400,Jn=200,An=50,kn=10,vn=b.forwardRef(function({value:u,min:a,max:i,step:l=1,placeholder:_n,disabled:d=!1,readonly:_=!1,label:Y,required:k=!1,invalid:m=!1,size:hn="lg",errorMsg:gn,inlineError:W=!1,loading:c=!1,fullWidth:yn=!1,onInput:j,onChange:g,onFocus:Q,onBlur:B,className:fn,...In},p){const X=b.useId(),Z=`o9ds-num-${X}`,ee=`o9ds-num-err-${X}`,y=b.useRef(null),ne=b.useRef(null),G=u!==void 0,[En,te]=b.useState(null),t=G?u:En,ae=gn??zn(),re=a!==void 0&&t!==null&&t!==void 0&&t<=a,ie=i!==void 0&&t!==null&&t!==void 0&&t>=i,xn=["o9ds-number-input",`o9ds-number-input--${hn}`,yn&&"o9ds-number-input--full-width",c&&"loading",d&&"is-disabled",_&&"is-readonly",m&&"has-error",m&&W&&"error-inline",re&&"at-min",ie&&"at-max",fn].filter(Boolean).join(" "),se=b.useCallback((e,n)=>{const s=(p==null?void 0:p.current)??ne.current;s&&s.dispatchEvent(new CustomEvent("number-input:change",{bubbles:!0,detail:{value:e,previousValue:n}}))},[p]);function v(e){var h;const n=t??null;G||te(e),se(e,n);const s=y.current;if(s&&g){const $=(h=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,"value"))==null?void 0:h.set,qn=e===null?"":String(e);$==null||$.call(s,qn),s.dispatchEvent(new Event("change",{bubbles:!0}))}}function K(e=1){const n=l*e;t==null?v(E(a??0,a,i,l)):v(E(t+n,a,i,l))}function U(e=1){const n=l*e;t==null?v(E(i??0,a,i,l)):v(E(t-n,a,i,l))}const oe=b.useRef({timeout:null,interval:null,repeatCount:0});function f(){const e=oe.current;e.timeout&&clearTimeout(e.timeout),e.interval&&clearInterval(e.interval),e.timeout=null,e.interval=null,e.repeatCount=0}function I(e){if(d||c||_)return;e();const n=oe.current;n.timeout=setTimeout(()=>{n.interval=setInterval(()=>{n.repeatCount++,e(),n.repeatCount>=kn&&n.interval&&(clearInterval(n.interval),n.interval=setInterval(e,An))},Jn)},Pn)}b.useEffect(()=>()=>f(),[]);function Ln(e){e.button===0&&I(()=>K())}function Sn(e){e.button===0&&I(()=>U())}function le(){var e;f(),(e=y.current)==null||e.focus()}function ue(){f()}function wn(e){e.preventDefault(),I(()=>K())}function Mn(e){e.preventDefault(),I(()=>U())}function de(){var e;f(),(e=y.current)==null||e.focus()}function Rn(e){if(d||c){e.preventDefault();return}j==null||j(e)}function Tn(e){if(d||c){e.preventDefault();return}const n=e.target.value,s=n===""?null:parseFloat(n),h=s===null||isNaN(s)?null:s;G||te(h),se(h,t??null),g==null||g(e)}function Nn(e){Q==null||Q(e)}function On(e){B==null||B(e)}function Cn(e){if(d||c||_){e.preventDefault(),e.stopPropagation();return}const n=e.shiftKey;switch(e.key){case"ArrowUp":e.preventDefault(),K(n?10:1);break;case"ArrowDown":e.preventDefault(),U(n?10:1);break;case"Home":a!==void 0&&(e.preventDefault(),v(a));break;case"End":i!==void 0&&(e.preventDefault(),v(i));break}}const Dn=t==null?"":String(t),Hn=t??void 0;return r.jsxs("div",{ref:e=>{ne.current=e,typeof p=="function"?p(e):p&&(p.current=e)},className:xn,role:"group","aria-busy":c||void 0,children:[Y&&r.jsx(Fn,{htmlFor:Z,size:"sm",required:k,disabled:d,className:"o9ds-number-input__lbl",children:Y}),r.jsxs("div",{className:"o9ds-number-input__field",children:[r.jsx("input",{ref:y,id:Z,type:"number",className:"o9ds-number-input__input",role:"spinbutton",value:Dn,placeholder:_n,disabled:d,readOnly:_,required:k,min:a,max:i,step:l,"aria-valuenow":Hn,"aria-valuemin":a,"aria-valuemax":i,"aria-invalid":m||void 0,"aria-required":k||void 0,"aria-describedby":m?ee:void 0,onInput:Rn,onChange:Tn,onFocus:Nn,onBlur:On,onKeyDown:Cn,...In}),!_&&r.jsxs("div",{className:"o9ds-number-input__steppers",children:[r.jsx("button",{className:"o9ds-number-input__increment-btn",type:"button",tabIndex:-1,"aria-label":"Increment","aria-disabled":ie||void 0,disabled:d||c,onMouseDown:Ln,onMouseUp:le,onMouseLeave:ue,onTouchStart:wn,onTouchEnd:de,children:r.jsx("i",{className:"o9con o9con-chevron-up","aria-hidden":"true"})}),r.jsx("button",{className:"o9ds-number-input__decrement-btn",type:"button",tabIndex:-1,"aria-label":"Decrement","aria-disabled":re||void 0,disabled:d||c,onMouseDown:Sn,onMouseUp:le,onMouseLeave:ue,onTouchStart:Mn,onTouchEnd:de,children:r.jsx("i",{className:"o9con o9con-chevron-down","aria-hidden":"true"})})]}),W&&m&&r.jsx("span",{className:"o9ds-number-input__err-ico","aria-hidden":"true",title:ae})]}),r.jsx("div",{className:"o9ds-number-input__border"}),m&&!W&&r.jsxs("div",{className:"o9ds-inline-alert o9ds-inline-alert--error",id:ee,role:"alert",children:[r.jsx("span",{className:"o9ds-inline-alert__ico","aria-hidden":"true"}),r.jsx("span",{className:"o9ds-inline-alert__msg",children:ae})]})]})});vn.__docgenInfo={description:"",methods:[],displayName:"O9NumberInput",props:{value:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:""},min:{required:!1,tsType:{name:"number"},description:""},max:{required:!1,tsType:{name:"number"},description:""},step:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"1",computed:!1}},placeholder:{required:!1,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},readonly:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'lg'",computed:!1}},errorMsg:{required:!1,tsType:{name:"string"},description:""},inlineError:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onInput:{required:!1,tsType:{name:"signature",type:"function",raw:"(event: React.FormEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ReactFormEvent",raw:"React.FormEvent<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},name:"event"}],return:{name:"void"}}},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(event: React.ChangeEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ReactChangeEvent",raw:"React.ChangeEvent<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},name:"event"}],return:{name:"void"}}},description:""},onFocus:{required:!1,tsType:{name:"signature",type:"function",raw:"(event: React.FocusEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ReactFocusEvent",raw:"React.FocusEvent<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},name:"event"}],return:{name:"void"}}},description:""},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"(event: React.FocusEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ReactFocusEvent",raw:"React.FocusEvent<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},name:"event"}],return:{name:"void"}}},description:""}},composes:["Omit"]};const Gn={title:"Components/Inputs/Text Inputs/O9NumberInput",component:vn,tags:["autodocs"],argTypes:{value:{control:{type:"number"},description:"Current numeric value (controlled)"},min:{control:{type:"number"},description:"Minimum allowed value"},max:{control:{type:"number"},description:"Maximum allowed value"},step:{control:{type:"number"},description:"Increment/decrement step amount",table:{defaultValue:{summary:"1"}}},placeholder:{control:{type:"text"},description:"Placeholder hint text"},disabled:{control:{type:"boolean"},description:"Prevents all interaction",table:{defaultValue:{summary:"false"}}},readonly:{control:{type:"boolean"},description:"Value visible but not editable, stepper buttons hidden",table:{defaultValue:{summary:"false"}}},label:{control:{type:"text"},description:"Label text rendered above the field. When null, no label element is rendered."},required:{control:{type:"boolean"},description:"Field is required for form submission. Shows required indicator on label.",table:{defaultValue:{summary:"false"}}},invalid:{control:{type:"boolean"},description:"Shows validation error state with red border.",table:{defaultValue:{summary:"false"}}},size:{control:{type:"radio"},options:["sm","lg"],description:"Input height variant",table:{defaultValue:{summary:"lg"}}},errorMsg:{control:{type:"text"},description:"Custom error message text. When null and error state is active, defaults to 'Form field value is invalid'."},inlineError:{control:{type:"boolean"},description:"When true, error state shows a block icon inline inside the field with the error message as a tooltip instead of displaying the inline alert below the field.",table:{defaultValue:{summary:"false"}}},loading:{control:{type:"boolean"},description:"Shows skeleton loading overlay (Pattern A)",table:{defaultValue:{summary:"false"}}},fullWidth:{control:{type:"boolean"},description:"Expands to fill parent container width",table:{defaultValue:{summary:"false"}}},onInput:{action:"input",description:"`(event: React.FormEvent<HTMLInputElement>) => void` -- Input handler. Called on each value change as the user types.",table:{category:"Events"}},onChange:{action:"changed",description:"`(event: React.ChangeEvent<HTMLInputElement>) => void` -- Change handler. Called on blur after the value has changed, or after stepper/keyboard changes.",table:{category:"Events"}},onFocus:{action:"focused",description:"`(event: React.FocusEvent<HTMLInputElement>) => void` -- Focus handler. Called when the input receives focus.",table:{category:"Events"}},onBlur:{action:"blurred",description:"`(event: React.FocusEvent<HTMLInputElement>) => void` -- Blur handler. Called when the input loses focus.",table:{category:"Events"}}},args:{step:1,size:"lg",disabled:!1,readonly:!1,required:!1,invalid:!1,inlineError:!1,loading:!1,fullWidth:!1}},x={args:{placeholder:"Enter a number..."},parameters:{docs:{source:{code:`// React
<O9NumberInput placeholder="Enter a number..." />

// JS
const num = O9NumberInput.initialize(el, { placeholder: 'Enter a number...' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Enter a number..." step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},L={args:{label:"Quantity",placeholder:"Enter quantity"},parameters:{docs:{source:{code:`// React
<O9NumberInput label="Quantity" placeholder="Enter quantity" />

// JS
const num = O9NumberInput.initialize(el, { label: 'Quantity', placeholder: 'Enter quantity' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <label class="o9ds-number-input__lbl">Quantity</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Enter quantity" step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},S={name:"With Label (Required)",args:{label:"Quantity",placeholder:"Enter quantity",required:!0},parameters:{docs:{source:{code:`// React
<O9NumberInput label="Quantity" placeholder="Enter quantity" required />

// JS
const num = O9NumberInput.initialize(el, { label: 'Quantity', placeholder: 'Enter quantity', required: true });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <label class="o9ds-number-input__lbl form-label--required">Quantity</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Enter quantity" step="1" required aria-required="true" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},w={name:"With Min / Max",args:{label:"Percentage",min:0,max:100,step:1,placeholder:"0 – 100"},parameters:{docs:{source:{code:`// React
<O9NumberInput label="Percentage" min={0} max={100} step={1} placeholder="0 – 100" />

// JS
const num = O9NumberInput.initialize(el, { label: 'Percentage', min: 0, max: 100, step: 1, placeholder: '0 – 100' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <label class="o9ds-number-input__lbl">Percentage</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" min="0" max="100" step="1" placeholder="0 – 100" aria-valuemin="0" aria-valuemax="100" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},M={name:"With Decimal Step",args:{label:"Opacity",min:0,max:1,step:.1,placeholder:"0.0 – 1.0"},parameters:{docs:{source:{code:`// React
<O9NumberInput label="Opacity" min={0} max={1} step={0.1} placeholder="0.0 – 1.0" />

// JS
const num = O9NumberInput.initialize(el, { label: 'Opacity', min: 0, max: 1, step: 0.1, placeholder: '0.0 – 1.0' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <label class="o9ds-number-input__lbl">Opacity</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" min="0" max="1" step="0.1" placeholder="0.0 – 1.0" aria-valuemin="0" aria-valuemax="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},R={name:"Small",args:{size:"sm",label:"Count",placeholder:"Small"},parameters:{docs:{source:{code:`// React
<O9NumberInput size="sm" label="Count" placeholder="Small" />

// JS
const num = O9NumberInput.initialize(el, { size: 'sm', label: 'Count', placeholder: 'Small' });

// HTML
<div class="o9ds-number-input o9ds-number-input--sm" role="group">
  <label class="o9ds-number-input__lbl">Count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Small" step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},T={name:"Large (Default)",args:{size:"lg",label:"Count",placeholder:"Large"},parameters:{docs:{source:{code:`// React
<O9NumberInput size="lg" label="Count" placeholder="Large" />

// JS
const num = O9NumberInput.initialize(el, { size: 'lg', label: 'Count', placeholder: 'Large' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <label class="o9ds-number-input__lbl">Count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Large" step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},N={args:{disabled:!0,value:42,label:"Locked count"},parameters:{docs:{source:{code:`// React
<O9NumberInput disabled value={42} label="Locked count" />

// JS
num.disable();

// HTML
<div class="o9ds-number-input o9ds-number-input--lg is-disabled" role="group">
  <label class="o9ds-number-input__lbl">Locked count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="42" disabled />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment" disabled>
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement" disabled>
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},O={args:{readonly:!0,value:25,label:"Reference value"},parameters:{docs:{source:{code:`// React
<O9NumberInput readonly value={25} label="Reference value" />

// JS
const num = O9NumberInput.initialize(el, { readonly: true, value: 25, label: 'Reference value' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg is-readonly" role="group">
  <label class="o9ds-number-input__lbl">Reference value</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="25" readonly />
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},C={args:{loading:!0,label:"Loading field",placeholder:"Loading..."},parameters:{docs:{source:{code:`// React
<O9NumberInput loading label="Loading field" placeholder="Loading..." />

// JS
num.setLoading(true);

// HTML
<div class="o9ds-number-input o9ds-number-input--lg loading" role="group" aria-busy="true">
  <label class="o9ds-number-input__lbl">Loading field</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Loading..." step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment" disabled>
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement" disabled>
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},D={name:"At Minimum",args:{label:"Count",min:0,max:10,value:0},parameters:{docs:{source:{code:`// React
<O9NumberInput label="Count" min={0} max={10} value={0} />

// JS
const num = O9NumberInput.initialize(el, { label: 'Count', min: 0, max: 10, value: 0 });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg at-min" role="group">
  <label class="o9ds-number-input__lbl">Count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="0" min="0" max="10" step="1" aria-valuenow="0" aria-valuemin="0" aria-valuemax="10" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement" aria-disabled="true">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},H={name:"At Maximum",args:{label:"Count",min:0,max:10,value:10},parameters:{docs:{source:{code:`// React
<O9NumberInput label="Count" min={0} max={10} value={10} />

// JS
const num = O9NumberInput.initialize(el, { label: 'Count', min: 0, max: 10, value: 10 });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg at-max" role="group">
  <label class="o9ds-number-input__lbl">Count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="10" min="0" max="10" step="1" aria-valuenow="10" aria-valuemin="0" aria-valuemax="10" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment" aria-disabled="true">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},q={name:"Error (Default)",args:{invalid:!0,label:"Quantity",value:-5,min:0},parameters:{docs:{source:{code:`// React
<O9NumberInput invalid label="Quantity" value={-5} min={0} />

// JS
num.setError();

// HTML
<div class="o9ds-number-input o9ds-number-input--lg has-error" role="group">
  <label class="o9ds-number-input__lbl">Quantity</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="-5" min="0" step="1" aria-invalid="true" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
  <div class="o9ds-inline-alert o9ds-inline-alert--error" role="alert">
    <span class="o9ds-inline-alert__ico" aria-hidden="true"></span>
    <span class="o9ds-inline-alert__msg">Form field value is invalid</span>
  </div>
</div>`}}}},F={name:"Error (Custom Message)",args:{invalid:!0,errorMsg:"Value must be between 0 and 100",label:"Percentage",value:150,min:0,max:100},parameters:{docs:{source:{code:`// React
<O9NumberInput invalid errorMsg="Value must be between 0 and 100" label="Percentage" value={150} min={0} max={100} />

// JS
num.setError('Value must be between 0 and 100');

// HTML
<div class="o9ds-number-input o9ds-number-input--lg has-error" role="group">
  <label class="o9ds-number-input__lbl">Percentage</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="150" min="0" max="100" step="1" aria-invalid="true" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
  <div class="o9ds-inline-alert o9ds-inline-alert--error" role="alert">
    <span class="o9ds-inline-alert__ico" aria-hidden="true"></span>
    <span class="o9ds-inline-alert__msg">Value must be between 0 and 100</span>
  </div>
</div>`}}}},z={name:"Error (Inline)",args:{invalid:!0,inlineError:!0,errorMsg:"Invalid value",label:"Count",value:-1},parameters:{docs:{source:{code:`// React
<O9NumberInput invalid inlineError errorMsg="Invalid value" label="Count" value={-1} />

// JS
const num = O9NumberInput.initialize(el, { inlineError: true });
num.setError('Invalid value');

// HTML
<div class="o9ds-number-input o9ds-number-input--lg has-error error-inline" role="group">
  <label class="o9ds-number-input__lbl">Count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="-1" step="1" aria-invalid="true" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
    <span class="o9ds-number-input__err-ico" aria-hidden="true" title="Invalid value"></span>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},V={args:{fullWidth:!0,label:"Full width field",placeholder:"Fills the container"},decorators:[o=>r.jsx("div",{style:{width:480},children:r.jsx(o,{})})],parameters:{docs:{source:{code:`// React
<O9NumberInput fullWidth label="Full width field" placeholder="Fills the container" />

// JS
const num = O9NumberInput.initialize(el, { fullWidth: true, label: 'Full width field', placeholder: 'Fills the container' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg o9ds-number-input--full-width" role="group">
  <label class="o9ds-number-input__lbl">Full width field</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Fills the container" step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>`}}}},P={args:{label:"Number input",placeholder:"Enter a number...",min:0,max:100,step:1}},J={name:"JS API",args:{label:"Quantity",min:0,max:100,step:1,placeholder:"Enter quantity..."},parameters:{docs:{description:{story:"The preview is the React equivalent -- visually identical to what `O9NumberInput.initialize()` produces. Copy the snippet below to use the JS API."},source:{type:"code",language:"javascript",code:`import { O9NumberInput } from '@o9ds/js/components/NumberInput';

const el = document.querySelector('#my-number-input');
const num = O9NumberInput.initialize(el, {
  label: 'Quantity',
  placeholder: 'Enter quantity...',
  min: 0,
  max: 100,
  step: 1,
  onInput: (event) => console.log('input:', event.target.value),
  onChange: (event) => console.log('changed:', event.target.value),
  onFocus: (event) => console.log('focused'),
  onBlur: (event) => console.log('blurred'),
});

// Get / set value
num.getValue();              // => number | null
num.setValue(42);            // clamped to min/max, fires number-input:change

// Clear
num.clear();                 // sets value to empty

// Validation
const result = num.validate();
// => { valid: boolean, errors: string[] }

// Error state
num.setError('Value must be between 0 and 100');
num.clearError();

// Loading state
num.setLoading(true);
num.setLoading(false);

// Disabled state
num.disable();
num.enable();
num.isDisabled();            // => boolean

// Focus
num.focus();

// Tear down
num.destroy();

// Custom events
el.addEventListener('number-input:change', (e) => {
  console.log('value changed:', e.detail.value, 'from:', e.detail.previousValue);
});`}}}},A={name:"API Reference",render:()=>null,parameters:{docs:{description:{story:["## Shared API (React + JS)","","The following callbacks work in both frameworks. In React they are props;","in JS they are options passed to `initialize()`.","","| Callback | Signature | Description |","|----------|-----------|-------------|","| `onInput` | `(event: React.FormEvent<HTMLInputElement>) => void` | Called on each value change as the user types. |","| `onChange` | `(event: React.ChangeEvent<HTMLInputElement>) => void` | Called on blur after the value has changed, or after stepper/keyboard changes. |","| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` | Called when the input receives focus. |","| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` | Called when the input loses focus. |","","> **React only:** All standard `HTMLInputElement` event callbacks (`onMouseEnter`,","> `onMouseLeave`, `onPaste`, `onKeyDown`, etc.) are also available on the","> React component via the HTML element attribute spread.","","---","","## JS only","","### Methods","","> In React, use state instead of imperative methods -- e.g., `loading={true}` replaces `setLoading(true)`.","","| Method | Parameters | Returns | Description |","|--------|------------|---------|-------------|","| `O9NumberInput.initialize(element, options)` | `HTMLElement`, `O9NumberInputOptions` | `O9NumberInput` | Factory -- initializes component on a DOM element |","| `getValue()` | -- | `number \\| null` | Returns current numeric value or null if empty |","| `setValue(value)` | `number` | `void` | Set value programmatically, clamped to min/max, fires `number-input:change` |","| `clear()` | -- | `void` | Clears the input value (sets to empty) |","| `validate()` | -- | `{ valid: boolean, errors: string[] }` | Run validation (required, min, max, step alignment, numeric type) |","| `setError(message)` | `string` | `void` | Set error state and message, adds `.has-error` |","| `clearError()` | -- | `void` | Remove error state and message |","| `setLoading(loading)` | `boolean` | `void` | Toggle loading skeleton overlay |","| `enable()` | -- | `void` | Remove disabled state |","| `disable()` | -- | `void` | Set disabled state |","| `isDisabled()` | -- | `boolean` | Returns current disabled state |","| `focus()` | -- | `void` | Programmatically focus the native input |","| `destroy()` | -- | `void` | Remove all event listeners, clean up references |","","### Custom Events","","Dispatched on the DOM element. Listen with `el.addEventListener()`.","","| Event | Callback | Description |","|-------|----------|-------------|","| `number-input:change` | `(event: CustomEvent<{ value: number; previousValue: number }>) => void` | Fires when value changes via typing or stepper buttons; includes old and new value |"].join(`
`)},source:{code:null}},controls:{disable:!0}}};var ce,pe,be;x.parameters={...x.parameters,docs:{...(ce=x.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  args: {
    placeholder: 'Enter a number...'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput placeholder="Enter a number..." />

// JS
const num = O9NumberInput.initialize(el, { placeholder: 'Enter a number...' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Enter a number..." step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(be=(pe=x.parameters)==null?void 0:pe.docs)==null?void 0:be.source}}};var me,ve,_e;L.parameters={...L.parameters,docs:{...(me=L.parameters)==null?void 0:me.docs,source:{originalSource:`{
  args: {
    label: 'Quantity',
    placeholder: 'Enter quantity'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput label="Quantity" placeholder="Enter quantity" />

// JS
const num = O9NumberInput.initialize(el, { label: 'Quantity', placeholder: 'Enter quantity' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <label class="o9ds-number-input__lbl">Quantity</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Enter quantity" step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(_e=(ve=L.parameters)==null?void 0:ve.docs)==null?void 0:_e.source}}};var he,ge,ye;S.parameters={...S.parameters,docs:{...(he=S.parameters)==null?void 0:he.docs,source:{originalSource:`{
  name: 'With Label (Required)',
  args: {
    label: 'Quantity',
    placeholder: 'Enter quantity',
    required: true
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput label="Quantity" placeholder="Enter quantity" required />

// JS
const num = O9NumberInput.initialize(el, { label: 'Quantity', placeholder: 'Enter quantity', required: true });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <label class="o9ds-number-input__lbl form-label--required">Quantity</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Enter quantity" step="1" required aria-required="true" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(ye=(ge=S.parameters)==null?void 0:ge.docs)==null?void 0:ye.source}}};var fe,Ie,Ee;w.parameters={...w.parameters,docs:{...(fe=w.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  name: 'With Min / Max',
  args: {
    label: 'Percentage',
    min: 0,
    max: 100,
    step: 1,
    placeholder: '0 – 100'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput label="Percentage" min={0} max={100} step={1} placeholder="0 – 100" />

// JS
const num = O9NumberInput.initialize(el, { label: 'Percentage', min: 0, max: 100, step: 1, placeholder: '0 – 100' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <label class="o9ds-number-input__lbl">Percentage</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" min="0" max="100" step="1" placeholder="0 – 100" aria-valuemin="0" aria-valuemax="100" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(Ee=(Ie=w.parameters)==null?void 0:Ie.docs)==null?void 0:Ee.source}}};var xe,Le,Se;M.parameters={...M.parameters,docs:{...(xe=M.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  name: 'With Decimal Step',
  args: {
    label: 'Opacity',
    min: 0,
    max: 1,
    step: 0.1,
    placeholder: '0.0 – 1.0'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput label="Opacity" min={0} max={1} step={0.1} placeholder="0.0 – 1.0" />

// JS
const num = O9NumberInput.initialize(el, { label: 'Opacity', min: 0, max: 1, step: 0.1, placeholder: '0.0 – 1.0' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <label class="o9ds-number-input__lbl">Opacity</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" min="0" max="1" step="0.1" placeholder="0.0 – 1.0" aria-valuemin="0" aria-valuemax="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(Se=(Le=M.parameters)==null?void 0:Le.docs)==null?void 0:Se.source}}};var we,Me,Re;R.parameters={...R.parameters,docs:{...(we=R.parameters)==null?void 0:we.docs,source:{originalSource:`{
  name: 'Small',
  args: {
    size: 'sm',
    label: 'Count',
    placeholder: 'Small'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput size="sm" label="Count" placeholder="Small" />

// JS
const num = O9NumberInput.initialize(el, { size: 'sm', label: 'Count', placeholder: 'Small' });

// HTML
<div class="o9ds-number-input o9ds-number-input--sm" role="group">
  <label class="o9ds-number-input__lbl">Count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Small" step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(Re=(Me=R.parameters)==null?void 0:Me.docs)==null?void 0:Re.source}}};var Te,Ne,Oe;T.parameters={...T.parameters,docs:{...(Te=T.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  name: 'Large (Default)',
  args: {
    size: 'lg',
    label: 'Count',
    placeholder: 'Large'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput size="lg" label="Count" placeholder="Large" />

// JS
const num = O9NumberInput.initialize(el, { size: 'lg', label: 'Count', placeholder: 'Large' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg" role="group">
  <label class="o9ds-number-input__lbl">Count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Large" step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(Oe=(Ne=T.parameters)==null?void 0:Ne.docs)==null?void 0:Oe.source}}};var Ce,De,He;N.parameters={...N.parameters,docs:{...(Ce=N.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  args: {
    disabled: true,
    value: 42,
    label: 'Locked count'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput disabled value={42} label="Locked count" />

// JS
num.disable();

// HTML
<div class="o9ds-number-input o9ds-number-input--lg is-disabled" role="group">
  <label class="o9ds-number-input__lbl">Locked count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="42" disabled />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment" disabled>
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement" disabled>
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(He=(De=N.parameters)==null?void 0:De.docs)==null?void 0:He.source}}};var qe,Fe,ze;O.parameters={...O.parameters,docs:{...(qe=O.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  args: {
    readonly: true,
    value: 25,
    label: 'Reference value'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput readonly value={25} label="Reference value" />

// JS
const num = O9NumberInput.initialize(el, { readonly: true, value: 25, label: 'Reference value' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg is-readonly" role="group">
  <label class="o9ds-number-input__lbl">Reference value</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="25" readonly />
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(ze=(Fe=O.parameters)==null?void 0:Fe.docs)==null?void 0:ze.source}}};var Ve,Pe,Je;C.parameters={...C.parameters,docs:{...(Ve=C.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  args: {
    loading: true,
    label: 'Loading field',
    placeholder: 'Loading...'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput loading label="Loading field" placeholder="Loading..." />

// JS
num.setLoading(true);

// HTML
<div class="o9ds-number-input o9ds-number-input--lg loading" role="group" aria-busy="true">
  <label class="o9ds-number-input__lbl">Loading field</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Loading..." step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment" disabled>
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement" disabled>
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(Je=(Pe=C.parameters)==null?void 0:Pe.docs)==null?void 0:Je.source}}};var Ae,ke,We;D.parameters={...D.parameters,docs:{...(Ae=D.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  name: 'At Minimum',
  args: {
    label: 'Count',
    min: 0,
    max: 10,
    value: 0
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput label="Count" min={0} max={10} value={0} />

// JS
const num = O9NumberInput.initialize(el, { label: 'Count', min: 0, max: 10, value: 0 });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg at-min" role="group">
  <label class="o9ds-number-input__lbl">Count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="0" min="0" max="10" step="1" aria-valuenow="0" aria-valuemin="0" aria-valuemax="10" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement" aria-disabled="true">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(We=(ke=D.parameters)==null?void 0:ke.docs)==null?void 0:We.source}}};var je,Qe,Be;H.parameters={...H.parameters,docs:{...(je=H.parameters)==null?void 0:je.docs,source:{originalSource:`{
  name: 'At Maximum',
  args: {
    label: 'Count',
    min: 0,
    max: 10,
    value: 10
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput label="Count" min={0} max={10} value={10} />

// JS
const num = O9NumberInput.initialize(el, { label: 'Count', min: 0, max: 10, value: 10 });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg at-max" role="group">
  <label class="o9ds-number-input__lbl">Count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="10" min="0" max="10" step="1" aria-valuenow="10" aria-valuemin="0" aria-valuemax="10" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment" aria-disabled="true">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(Be=(Qe=H.parameters)==null?void 0:Qe.docs)==null?void 0:Be.source}}};var Ge,Ke,Ue;q.parameters={...q.parameters,docs:{...(Ge=q.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
  name: 'Error (Default)',
  args: {
    invalid: true,
    label: 'Quantity',
    value: -5,
    min: 0
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput invalid label="Quantity" value={-5} min={0} />

// JS
num.setError();

// HTML
<div class="o9ds-number-input o9ds-number-input--lg has-error" role="group">
  <label class="o9ds-number-input__lbl">Quantity</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="-5" min="0" step="1" aria-invalid="true" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
  <div class="o9ds-inline-alert o9ds-inline-alert--error" role="alert">
    <span class="o9ds-inline-alert__ico" aria-hidden="true"></span>
    <span class="o9ds-inline-alert__msg">Form field value is invalid</span>
  </div>
</div>\`
      }
    }
  }
}`,...(Ue=(Ke=q.parameters)==null?void 0:Ke.docs)==null?void 0:Ue.source}}};var $e,Ye,Xe;F.parameters={...F.parameters,docs:{...($e=F.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  name: 'Error (Custom Message)',
  args: {
    invalid: true,
    errorMsg: 'Value must be between 0 and 100',
    label: 'Percentage',
    value: 150,
    min: 0,
    max: 100
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput invalid errorMsg="Value must be between 0 and 100" label="Percentage" value={150} min={0} max={100} />

// JS
num.setError('Value must be between 0 and 100');

// HTML
<div class="o9ds-number-input o9ds-number-input--lg has-error" role="group">
  <label class="o9ds-number-input__lbl">Percentage</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="150" min="0" max="100" step="1" aria-invalid="true" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
  <div class="o9ds-inline-alert o9ds-inline-alert--error" role="alert">
    <span class="o9ds-inline-alert__ico" aria-hidden="true"></span>
    <span class="o9ds-inline-alert__msg">Value must be between 0 and 100</span>
  </div>
</div>\`
      }
    }
  }
}`,...(Xe=(Ye=F.parameters)==null?void 0:Ye.docs)==null?void 0:Xe.source}}};var Ze,en,nn;z.parameters={...z.parameters,docs:{...(Ze=z.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  name: 'Error (Inline)',
  args: {
    invalid: true,
    inlineError: true,
    errorMsg: 'Invalid value',
    label: 'Count',
    value: -1
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9NumberInput invalid inlineError errorMsg="Invalid value" label="Count" value={-1} />

// JS
const num = O9NumberInput.initialize(el, { inlineError: true });
num.setError('Invalid value');

// HTML
<div class="o9ds-number-input o9ds-number-input--lg has-error error-inline" role="group">
  <label class="o9ds-number-input__lbl">Count</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" value="-1" step="1" aria-invalid="true" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
    <span class="o9ds-number-input__err-ico" aria-hidden="true" title="Invalid value"></span>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(nn=(en=z.parameters)==null?void 0:en.docs)==null?void 0:nn.source}}};var tn,an,rn;V.parameters={...V.parameters,docs:{...(tn=V.parameters)==null?void 0:tn.docs,source:{originalSource:`{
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
<O9NumberInput fullWidth label="Full width field" placeholder="Fills the container" />

// JS
const num = O9NumberInput.initialize(el, { fullWidth: true, label: 'Full width field', placeholder: 'Fills the container' });

// HTML
<div class="o9ds-number-input o9ds-number-input--lg o9ds-number-input--full-width" role="group">
  <label class="o9ds-number-input__lbl">Full width field</label>
  <div class="o9ds-number-input__field">
    <input class="o9ds-number-input__input" type="number" role="spinbutton" placeholder="Fills the container" step="1" />
    <div class="o9ds-number-input__steppers">
      <button class="o9ds-number-input__increment-btn" type="button" tabindex="-1" aria-label="Increment">
        <i class="o9con o9con-chevron-up" aria-hidden="true"></i>
      </button>
      <button class="o9ds-number-input__decrement-btn" type="button" tabindex="-1" aria-label="Decrement">
        <i class="o9con o9con-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="o9ds-number-input__border"></div>
</div>\`
      }
    }
  }
}`,...(rn=(an=V.parameters)==null?void 0:an.docs)==null?void 0:rn.source}}};var sn,on,ln;P.parameters={...P.parameters,docs:{...(sn=P.parameters)==null?void 0:sn.docs,source:{originalSource:`{
  args: {
    label: 'Number input',
    placeholder: 'Enter a number...',
    min: 0,
    max: 100,
    step: 1
  }
}`,...(ln=(on=P.parameters)==null?void 0:on.docs)==null?void 0:ln.source}}};var un,dn,cn;J.parameters={...J.parameters,docs:{...(un=J.parameters)==null?void 0:un.docs,source:{originalSource:`{
  name: 'JS API',
  args: {
    label: 'Quantity',
    min: 0,
    max: 100,
    step: 1,
    placeholder: 'Enter quantity...'
  },
  parameters: {
    docs: {
      description: {
        story: 'The preview is the React equivalent -- visually identical to what \`O9NumberInput.initialize()\` produces. Copy the snippet below to use the JS API.'
      },
      source: {
        type: 'code',
        language: 'javascript',
        code: \`import { O9NumberInput } from '@o9ds/js/components/NumberInput';

const el = document.querySelector('#my-number-input');
const num = O9NumberInput.initialize(el, {
  label: 'Quantity',
  placeholder: 'Enter quantity...',
  min: 0,
  max: 100,
  step: 1,
  onInput: (event) => console.log('input:', event.target.value),
  onChange: (event) => console.log('changed:', event.target.value),
  onFocus: (event) => console.log('focused'),
  onBlur: (event) => console.log('blurred'),
});

// Get / set value
num.getValue();              // => number | null
num.setValue(42);            // clamped to min/max, fires number-input:change

// Clear
num.clear();                 // sets value to empty

// Validation
const result = num.validate();
// => { valid: boolean, errors: string[] }

// Error state
num.setError('Value must be between 0 and 100');
num.clearError();

// Loading state
num.setLoading(true);
num.setLoading(false);

// Disabled state
num.disable();
num.enable();
num.isDisabled();            // => boolean

// Focus
num.focus();

// Tear down
num.destroy();

// Custom events
el.addEventListener('number-input:change', (e) => {
  console.log('value changed:', e.detail.value, 'from:', e.detail.previousValue);
});\`
      }
    }
  }
}`,...(cn=(dn=J.parameters)==null?void 0:dn.docs)==null?void 0:cn.source}}};var pn,bn,mn;A.parameters={...A.parameters,docs:{...(pn=A.parameters)==null?void 0:pn.docs,source:{originalSource:"{\n  name: 'API Reference',\n  render: () => null as unknown as React.ReactElement,\n  parameters: {\n    docs: {\n      description: {\n        story: ['## Shared API (React + JS)', '', 'The following callbacks work in both frameworks. In React they are props;', 'in JS they are options passed to `initialize()`.', '', '| Callback | Signature | Description |', '|----------|-----------|-------------|', '| `onInput` | `(event: React.FormEvent<HTMLInputElement>) => void` | Called on each value change as the user types. |', '| `onChange` | `(event: React.ChangeEvent<HTMLInputElement>) => void` | Called on blur after the value has changed, or after stepper/keyboard changes. |', '| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` | Called when the input receives focus. |', '| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` | Called when the input loses focus. |', '', '> **React only:** All standard `HTMLInputElement` event callbacks (`onMouseEnter`,', '> `onMouseLeave`, `onPaste`, `onKeyDown`, etc.) are also available on the', '> React component via the HTML element attribute spread.', '', '---', '', '## JS only', '', '### Methods', '', '> In React, use state instead of imperative methods -- e.g., `loading={true}` replaces `setLoading(true)`.', '', '| Method | Parameters | Returns | Description |', '|--------|------------|---------|-------------|', '| `O9NumberInput.initialize(element, options)` | `HTMLElement`, `O9NumberInputOptions` | `O9NumberInput` | Factory -- initializes component on a DOM element |', '| `getValue()` | -- | `number \\\\| null` | Returns current numeric value or null if empty |', '| `setValue(value)` | `number` | `void` | Set value programmatically, clamped to min/max, fires `number-input:change` |', '| `clear()` | -- | `void` | Clears the input value (sets to empty) |', '| `validate()` | -- | `{ valid: boolean, errors: string[] }` | Run validation (required, min, max, step alignment, numeric type) |', '| `setError(message)` | `string` | `void` | Set error state and message, adds `.has-error` |', '| `clearError()` | -- | `void` | Remove error state and message |', '| `setLoading(loading)` | `boolean` | `void` | Toggle loading skeleton overlay |', '| `enable()` | -- | `void` | Remove disabled state |', '| `disable()` | -- | `void` | Set disabled state |', '| `isDisabled()` | -- | `boolean` | Returns current disabled state |', '| `focus()` | -- | `void` | Programmatically focus the native input |', '| `destroy()` | -- | `void` | Remove all event listeners, clean up references |', '', '### Custom Events', '', 'Dispatched on the DOM element. Listen with `el.addEventListener()`.', '', '| Event | Callback | Description |', '|-------|----------|-------------|', '| `number-input:change` | `(event: CustomEvent<{ value: number; previousValue: number }>) => void` | Fires when value changes via typing or stepper buttons; includes old and new value |'].join('\\n')\n      },\n      source: {\n        code: null\n      }\n    },\n    controls: {\n      disable: true\n    }\n  }\n}",...(mn=(bn=A.parameters)==null?void 0:bn.docs)==null?void 0:mn.source}}};const Kn=["Default","WithLabel","WithLabelAndRequired","WithMinMax","WithDecimalStep","SmallSize","LargeSize","Disabled","Readonly","Loading","AtMin","AtMax","Error","ErrorCustomMessage","ErrorInline","FullWidth","Playground","JSAPI","APIReference"];export{A as APIReference,H as AtMax,D as AtMin,x as Default,N as Disabled,q as Error,F as ErrorCustomMessage,z as ErrorInline,V as FullWidth,J as JSAPI,T as LargeSize,C as Loading,P as Playground,O as Readonly,R as SmallSize,M as WithDecimalStep,L as WithLabel,S as WithLabelAndRequired,w as WithMinMax,Kn as __namedExportsOrder,Gn as default};
