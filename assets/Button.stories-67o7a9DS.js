import{j as e}from"./jsx-runtime-CFY_2KVU.js";import{r as Ue}from"./index-Dq4ZvVuH.js";import"./_commonjsHelpers-CqkleIqs.js";const a=Ue.forwardRef(function({variant:xe="primary",size:He="md",type:Pe="button",label:ke,icon:D,disabled:M=!1,selected:L,fullWidth:We=!1,loading:z=!1,tooltip:Ee,className:Ae,onClick:_,onKeyDown:T,...Ce},je){const Fe=["o9ds-btn",`o9ds-btn--${xe}`,`o9ds-btn--${He}`,We?"o9ds-btn--full-width":"",z?"loading":"",L===!0?"active":"",Ae??""].filter(Boolean).join(" "),R=M||z,Ve=n=>{if(R){n.preventDefault(),n.stopPropagation();return}_==null||_(n)},qe=n=>{if(R&&(n.key==="Enter"||n.key===" ")){n.preventDefault(),n.stopPropagation();return}T==null||T(n)},Ne=L!==void 0?{"aria-pressed":L}:{};return e.jsxs("button",{ref:je,type:Pe,className:Fe,disabled:M,"aria-busy":z?!0:void 0,title:Ee,onClick:Ve,onKeyDown:qe,...Ne,...Ce,children:[D&&e.jsx("span",{className:`o9ds-btn__ico o9con o9con-${D}`,"aria-hidden":"true"}),e.jsx("span",{className:"o9ds-btn__lbl",children:ke})]})});a.__docgenInfo={description:"",methods:[],displayName:"O9Button",props:{variant:{required:!1,tsType:{name:"union",raw:"'primary' | 'secondary' | 'tertiary' | 'outline' | 'danger'",elements:[{name:"literal",value:"'primary'"},{name:"literal",value:"'secondary'"},{name:"literal",value:"'tertiary'"},{name:"literal",value:"'outline'"},{name:"literal",value:"'danger'"}]},description:"",defaultValue:{value:"'primary'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},type:{required:!1,tsType:{name:"union",raw:"'button' | 'submit' | 'reset'",elements:[{name:"literal",value:"'button'"},{name:"literal",value:"'submit'"},{name:"literal",value:"'reset'"}]},description:"",defaultValue:{value:"'button'",computed:!1}},label:{required:!0,tsType:{name:"string"},description:""},icon:{required:!1,tsType:{name:"string"},description:""},selected:{required:!1,tsType:{name:"boolean"},description:""},fullWidth:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},tooltip:{required:!1,tsType:{name:"string"},description:""},disabled:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["Omit"]};const Qe={title:"Components/Actions/O9Button",component:a,tags:["autodocs"],argTypes:{variant:{control:{type:"select"},options:["primary","secondary","tertiary","outline","danger"],description:"Visual style variant",table:{defaultValue:{summary:"primary"}}},size:{control:{type:"select"},options:["sm","md","lg"],description:"Button size",table:{defaultValue:{summary:"md"}}},type:{control:{type:"select"},options:["button","submit","reset"],description:"Native HTML button type",table:{defaultValue:{summary:"button"}}},label:{control:{type:"text"},description:"Button text content"},icon:{control:{type:"text"},description:"Leading icon name (without o9con- prefix)"},disabled:{control:{type:"boolean"},description:"Prevent all interaction",table:{defaultValue:{summary:"false"}}},selected:{control:{type:"boolean"},description:"Persistent active/selected state for toggle buttons"},fullWidth:{control:{type:"boolean"},description:"Expand button to fill container width",table:{defaultValue:{summary:"false"}}},loading:{control:{type:"boolean"},description:"Show skeleton shimmer loading overlay",table:{defaultValue:{summary:"false"}}},tooltip:{control:{type:"text"},description:"Supplementary text shown on hover"},onClick:{action:"clicked",description:"`(event: MouseEvent)` -- Click handler callback. Suppressed when disabled or loading.",table:{category:"Events"}}},args:{label:"Button",variant:"primary",size:"md",type:"button",disabled:!1,fullWidth:!1,loading:!1}},s={args:{variant:"primary",label:"Primary"},parameters:{docs:{source:{code:`// React
<O9Button variant="primary" label="Primary" />

// JS
const btn = O9Button.initialize(el, { variant: 'primary', label: 'Primary' });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Primary</span>
</button>`}}}},o={args:{variant:"secondary",label:"Secondary"},parameters:{docs:{source:{code:`// React
<O9Button variant="secondary" label="Secondary" />

// JS
const btn = O9Button.initialize(el, { variant: 'secondary', label: 'Secondary' });

// HTML
<button class="o9ds-btn o9ds-btn--secondary o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Secondary</span>
</button>`}}}},r={args:{variant:"tertiary",label:"Tertiary"},parameters:{docs:{source:{code:`// React
<O9Button variant="tertiary" label="Tertiary" />

// JS
const btn = O9Button.initialize(el, { variant: 'tertiary', label: 'Tertiary' });

// HTML
<button class="o9ds-btn o9ds-btn--tertiary o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Tertiary</span>
</button>`}}}},l={args:{variant:"outline",label:"Outline"},parameters:{docs:{source:{code:`// React
<O9Button variant="outline" label="Outline" />

// JS
const btn = O9Button.initialize(el, { variant: 'outline', label: 'Outline' });

// HTML
<button class="o9ds-btn o9ds-btn--outline o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Outline</span>
</button>`}}}},i={args:{variant:"danger",label:"Danger"},parameters:{docs:{source:{code:`// React
<O9Button variant="danger" label="Danger" />

// JS
const btn = O9Button.initialize(el, { variant: 'danger', label: 'Danger' });

// HTML
<button class="o9ds-btn o9ds-btn--danger o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Danger</span>
</button>`}}}},d={args:{size:"sm",label:"Small"},parameters:{docs:{source:{code:`// React
<O9Button size="sm" label="Small" />

// JS
const btn = O9Button.initialize(el, { size: 'sm', label: 'Small' });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--sm" type="button">
  <span class="o9ds-btn__lbl">Small</span>
</button>`}}}},c={args:{size:"md",label:"Medium"},parameters:{docs:{source:{code:`// React
<O9Button size="md" label="Medium" />

// JS
const btn = O9Button.initialize(el, { size: 'md', label: 'Medium' });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Medium</span>
</button>`}}}},b={args:{size:"lg",label:"Large"},parameters:{docs:{source:{code:`// React
<O9Button size="lg" label="Large" />

// JS
const btn = O9Button.initialize(el, { size: 'lg', label: 'Large' });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--lg" type="button">
  <span class="o9ds-btn__lbl">Large</span>
</button>`}}}},u={args:{loading:!0,label:"Saving..."},parameters:{docs:{source:{code:`// React
<O9Button label="Saving..." loading />

// JS
btn.setLoading(true);

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md loading" type="button" aria-busy="true">
  <span class="o9ds-btn__lbl">Saving...</span>
</button>`}}}},p={args:{disabled:!0,label:"Disabled"},parameters:{docs:{source:{code:`// React
<O9Button label="Disabled" disabled />

// JS
btn.disable();

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md" type="button" disabled>
  <span class="o9ds-btn__lbl">Disabled</span>
</button>`}}}},m={args:{selected:!0,label:"Selected"},parameters:{docs:{source:{code:`// React
<O9Button label="Selected" selected />

// JS
btn.setSelected(true);

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md active" type="button" aria-pressed="true">
  <span class="o9ds-btn__lbl">Selected</span>
</button>`}}}},g={args:{icon:"add",label:"Add Item"},parameters:{docs:{source:{code:`// React
<O9Button icon="add" label="Add Item" />

// JS
const btn = O9Button.initialize(el, { icon: 'add', label: 'Add Item' });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md" type="button">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
  <span class="o9ds-btn__lbl">Add Item</span>
</button>`}}}},y={name:"With Icon (Secondary)",args:{variant:"secondary",icon:"download",label:"Download"},parameters:{docs:{source:{code:`// React
<O9Button variant="secondary" icon="download" label="Download" />

// JS
const btn = O9Button.initialize(el, { variant: 'secondary', icon: 'download', label: 'Download' });

// HTML
<button class="o9ds-btn o9ds-btn--secondary o9ds-btn--md" type="button">
  <span class="o9ds-btn__ico o9con o9con-download" aria-hidden="true"></span>
  <span class="o9ds-btn__lbl">Download</span>
</button>`}}}},v={name:"With Icon (Danger)",args:{variant:"danger",icon:"delete",label:"Delete"},parameters:{docs:{source:{code:`// React
<O9Button variant="danger" icon="delete" label="Delete" />

// JS
const btn = O9Button.initialize(el, { variant: 'danger', icon: 'delete', label: 'Delete' });

// HTML
<button class="o9ds-btn o9ds-btn--danger o9ds-btn--md" type="button">
  <span class="o9ds-btn__ico o9con o9con-delete" aria-hidden="true"></span>
  <span class="o9ds-btn__lbl">Delete</span>
</button>`}}}},S={args:{fullWidth:!0,label:"Full Width Button"},decorators:[t=>e.jsx("div",{style:{width:320},children:e.jsx(t,{})})],parameters:{docs:{source:{code:`// React
<O9Button label="Full Width Button" fullWidth />

// JS
const btn = O9Button.initialize(el, { label: 'Full Width Button', fullWidth: true });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md o9ds-btn--full-width" type="button">
  <span class="o9ds-btn__lbl">Full Width Button</span>
</button>`}}}},h={render:t=>e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[e.jsx(a,{...t,variant:"primary",label:"Primary"}),e.jsx(a,{...t,variant:"secondary",label:"Secondary"}),e.jsx(a,{...t,variant:"tertiary",label:"Tertiary"}),e.jsx(a,{...t,variant:"outline",label:"Outline"}),e.jsx(a,{...t,variant:"danger",label:"Danger"})]}),args:{size:"md"}},B={render:t=>e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[e.jsx(a,{...t,size:"sm",label:"Small"}),e.jsx(a,{...t,size:"md",label:"Medium"}),e.jsx(a,{...t,size:"lg",label:"Large"})]}),args:{variant:"secondary"}},O={name:"JS API",args:{variant:"secondary",size:"md",icon:"add",label:"JS Button"},parameters:{docs:{description:{story:"The preview is the React equivalent — visually identical to what `O9Button.initialize()` produces. Copy the snippet below to use the JS API."},source:{type:"code",language:"javascript",code:`import { O9Button } from '@o9ds/js/components/Button';

const el = document.querySelector('#my-btn');
const btn = O9Button.initialize(el, {
  variant: 'secondary',
  size: 'md',
  label: 'JS Button',
  icon: 'add',
  onClick: (event) => console.log('clicked', event),
});

// Update label / icon
btn.setLabel('Updated Label');
btn.setIcon('check');   // swap icon
btn.setIcon(null);      // remove icon

// Change variant or size at runtime
btn.setVariant('primary');
btn.setSize('lg');

// Loading state (also prevents double-click)
btn.setLoading(true);
btn.isLoading();        // => true
btn.setLoading(false);

// Disabled state
btn.disable();
btn.enable();
btn.isDisabled();       // => boolean

// Selected / toggle state
btn.setSelected(true);
btn.isSelected();       // => boolean

// Focus programmatically
btn.focus();

// Tear down
btn.destroy();

// Custom events
el.addEventListener('btn:loading', (e) => {
  console.log('loading:', e.detail.loading);
});
el.addEventListener('btn:disabled', (e) => {
  console.log('disabled:', e.detail.disabled);
});`}}}},f={name:"API Reference",render:()=>null,parameters:{docs:{description:{story:["## Shared API (React + JS)","","The following callbacks work in both frameworks. In React they are props;","in JS they are options passed to `initialize()`.","","| Callback | Signature | Description |","|----------|-----------|-------------|","| `onClick` | `(event: MouseEvent) => void` | Click handler. Suppressed when `disabled` or `loading`. |","","> **React only:** All standard `HTMLButtonElement` event callbacks (`onFocus`, `onBlur`,","> `onKeyDown`, etc.) are also available via the HTML element attribute spread.","","---","","## JS only","","### Methods","","> In React, use state instead of imperative methods — e.g., `loading={true}` replaces `setLoading(true)`.","","| Method | Parameters | Returns | Description |","|--------|------------|---------|-------------|","| `O9Button.initialize(element, options)` | `HTMLButtonElement`, `O9ButtonOptions` | `O9Button` | Factory -- initializes component on a DOM element |","| `setLabel(text)` | `string` | `void` | Update button label text |","| `setIcon(iconName)` | `string \\| null` | `void` | Set or remove the leading icon |","| `setVariant(variant)` | `string` | `void` | Change visual variant |","| `setSize(size)` | `string` | `void` | Change button size |","| `setLoading(loading)` | `boolean` | `void` | Toggle loading state |","| `isLoading()` | -- | `boolean` | Returns current loading state |","| `setSelected(selected)` | `boolean` | `void` | Toggle selected/active state |","| `isSelected()` | -- | `boolean` | Returns current selected state |","| `enable()` | -- | `void` | Enable the button |","| `disable()` | -- | `void` | Disable the button |","| `isDisabled()` | -- | `boolean` | Returns current disabled state |","| `focus()` | -- | `void` | Programmatically focus the button element |","| `destroy()` | -- | `void` | Remove event listeners, clean up DOM, restore original state |","","### Custom Events","","Dispatched on the DOM element. Listen with `el.addEventListener()`.","","| Event | Callback | Description |","|-------|----------|-------------|","| `btn:loading` | `(event: CustomEvent<{ loading: boolean }>) => void` | Fires when loading state changes |","| `btn:disabled` | `(event: CustomEvent<{ disabled: boolean }>) => void` | Fires when disabled state changes programmatically |"].join(`
`)},source:{code:null}},controls:{disable:!0}}};var w,J,I;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    label: 'Primary'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button variant="primary" label="Primary" />

// JS
const btn = O9Button.initialize(el, { variant: 'primary', label: 'Primary' });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Primary</span>
</button>\`
      }
    }
  }
}`,...(I=(J=s.parameters)==null?void 0:J.docs)==null?void 0:I.source}}};var x,H,P;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    label: 'Secondary'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button variant="secondary" label="Secondary" />

// JS
const btn = O9Button.initialize(el, { variant: 'secondary', label: 'Secondary' });

// HTML
<button class="o9ds-btn o9ds-btn--secondary o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Secondary</span>
</button>\`
      }
    }
  }
}`,...(P=(H=o.parameters)==null?void 0:H.docs)==null?void 0:P.source}}};var k,W,E;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    variant: 'tertiary',
    label: 'Tertiary'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button variant="tertiary" label="Tertiary" />

// JS
const btn = O9Button.initialize(el, { variant: 'tertiary', label: 'Tertiary' });

// HTML
<button class="o9ds-btn o9ds-btn--tertiary o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Tertiary</span>
</button>\`
      }
    }
  }
}`,...(E=(W=r.parameters)==null?void 0:W.docs)==null?void 0:E.source}}};var A,C,j;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    label: 'Outline'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button variant="outline" label="Outline" />

// JS
const btn = O9Button.initialize(el, { variant: 'outline', label: 'Outline' });

// HTML
<button class="o9ds-btn o9ds-btn--outline o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Outline</span>
</button>\`
      }
    }
  }
}`,...(j=(C=l.parameters)==null?void 0:C.docs)==null?void 0:j.source}}};var F,V,q;i.parameters={...i.parameters,docs:{...(F=i.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    variant: 'danger',
    label: 'Danger'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button variant="danger" label="Danger" />

// JS
const btn = O9Button.initialize(el, { variant: 'danger', label: 'Danger' });

// HTML
<button class="o9ds-btn o9ds-btn--danger o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Danger</span>
</button>\`
      }
    }
  }
}`,...(q=(V=i.parameters)==null?void 0:V.docs)==null?void 0:q.source}}};var N,U,$;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    label: 'Small'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button size="sm" label="Small" />

// JS
const btn = O9Button.initialize(el, { size: 'sm', label: 'Small' });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--sm" type="button">
  <span class="o9ds-btn__lbl">Small</span>
</button>\`
      }
    }
  }
}`,...($=(U=d.parameters)==null?void 0:U.docs)==null?void 0:$.source}}};var G,K,Q;c.parameters={...c.parameters,docs:{...(G=c.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    size: 'md',
    label: 'Medium'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button size="md" label="Medium" />

// JS
const btn = O9Button.initialize(el, { size: 'md', label: 'Medium' });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md" type="button">
  <span class="o9ds-btn__lbl">Medium</span>
</button>\`
      }
    }
  }
}`,...(Q=(K=c.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};var X,Y,Z;b.parameters={...b.parameters,docs:{...(X=b.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    label: 'Large'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button size="lg" label="Large" />

// JS
const btn = O9Button.initialize(el, { size: 'lg', label: 'Large' });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--lg" type="button">
  <span class="o9ds-btn__lbl">Large</span>
</button>\`
      }
    }
  }
}`,...(Z=(Y=b.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,te,ae;u.parameters={...u.parameters,docs:{...(ee=u.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    loading: true,
    label: 'Saving...'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button label="Saving..." loading />

// JS
btn.setLoading(true);

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md loading" type="button" aria-busy="true">
  <span class="o9ds-btn__lbl">Saving...</span>
</button>\`
      }
    }
  }
}`,...(ae=(te=u.parameters)==null?void 0:te.docs)==null?void 0:ae.source}}};var ne,se,oe;p.parameters={...p.parameters,docs:{...(ne=p.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  args: {
    disabled: true,
    label: 'Disabled'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button label="Disabled" disabled />

// JS
btn.disable();

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md" type="button" disabled>
  <span class="o9ds-btn__lbl">Disabled</span>
</button>\`
      }
    }
  }
}`,...(oe=(se=p.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var re,le,ie;m.parameters={...m.parameters,docs:{...(re=m.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    selected: true,
    label: 'Selected'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button label="Selected" selected />

// JS
btn.setSelected(true);

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md active" type="button" aria-pressed="true">
  <span class="o9ds-btn__lbl">Selected</span>
</button>\`
      }
    }
  }
}`,...(ie=(le=m.parameters)==null?void 0:le.docs)==null?void 0:ie.source}}};var de,ce,be;g.parameters={...g.parameters,docs:{...(de=g.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    icon: 'add',
    label: 'Add Item'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button icon="add" label="Add Item" />

// JS
const btn = O9Button.initialize(el, { icon: 'add', label: 'Add Item' });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md" type="button">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
  <span class="o9ds-btn__lbl">Add Item</span>
</button>\`
      }
    }
  }
}`,...(be=(ce=g.parameters)==null?void 0:ce.docs)==null?void 0:be.source}}};var ue,pe,me;y.parameters={...y.parameters,docs:{...(ue=y.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  name: 'With Icon (Secondary)',
  args: {
    variant: 'secondary',
    icon: 'download',
    label: 'Download'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button variant="secondary" icon="download" label="Download" />

// JS
const btn = O9Button.initialize(el, { variant: 'secondary', icon: 'download', label: 'Download' });

// HTML
<button class="o9ds-btn o9ds-btn--secondary o9ds-btn--md" type="button">
  <span class="o9ds-btn__ico o9con o9con-download" aria-hidden="true"></span>
  <span class="o9ds-btn__lbl">Download</span>
</button>\`
      }
    }
  }
}`,...(me=(pe=y.parameters)==null?void 0:pe.docs)==null?void 0:me.source}}};var ge,ye,ve;v.parameters={...v.parameters,docs:{...(ge=v.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  name: 'With Icon (Danger)',
  args: {
    variant: 'danger',
    icon: 'delete',
    label: 'Delete'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button variant="danger" icon="delete" label="Delete" />

// JS
const btn = O9Button.initialize(el, { variant: 'danger', icon: 'delete', label: 'Delete' });

// HTML
<button class="o9ds-btn o9ds-btn--danger o9ds-btn--md" type="button">
  <span class="o9ds-btn__ico o9con o9con-delete" aria-hidden="true"></span>
  <span class="o9ds-btn__lbl">Delete</span>
</button>\`
      }
    }
  }
}`,...(ve=(ye=v.parameters)==null?void 0:ye.docs)==null?void 0:ve.source}}};var Se,he,Be;S.parameters={...S.parameters,docs:{...(Se=S.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    fullWidth: true,
    label: 'Full Width Button'
  },
  decorators: [Story => <div style={{
    width: 320
  }}>\r
        <Story />\r
      </div>],
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9Button label="Full Width Button" fullWidth />

// JS
const btn = O9Button.initialize(el, { label: 'Full Width Button', fullWidth: true });

// HTML
<button class="o9ds-btn o9ds-btn--primary o9ds-btn--md o9ds-btn--full-width" type="button">
  <span class="o9ds-btn__lbl">Full Width Button</span>
</button>\`
      }
    }
  }
}`,...(Be=(he=S.parameters)==null?void 0:he.docs)==null?void 0:Be.source}}};var Oe,fe,Le;h.parameters={...h.parameters,docs:{...(Oe=h.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center'
  }}>\r
      <O9Button {...args} variant="primary" label="Primary" />\r
      <O9Button {...args} variant="secondary" label="Secondary" />\r
      <O9Button {...args} variant="tertiary" label="Tertiary" />\r
      <O9Button {...args} variant="outline" label="Outline" />\r
      <O9Button {...args} variant="danger" label="Danger" />\r
    </div>,
  args: {
    size: 'md'
  }
}`,...(Le=(fe=h.parameters)==null?void 0:fe.docs)==null?void 0:Le.source}}};var ze,_e,Te;B.parameters={...B.parameters,docs:{...(ze=B.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    gap: 8,
    alignItems: 'center'
  }}>\r
      <O9Button {...args} size="sm" label="Small" />\r
      <O9Button {...args} size="md" label="Medium" />\r
      <O9Button {...args} size="lg" label="Large" />\r
    </div>,
  args: {
    variant: 'secondary'
  }
}`,...(Te=(_e=B.parameters)==null?void 0:_e.docs)==null?void 0:Te.source}}};var De,Me,Re;O.parameters={...O.parameters,docs:{...(De=O.parameters)==null?void 0:De.docs,source:{originalSource:`{
  name: 'JS API',
  args: {
    variant: 'secondary',
    size: 'md',
    icon: 'add',
    label: 'JS Button'
  },
  parameters: {
    docs: {
      description: {
        story: 'The preview is the React equivalent — visually identical to what \`O9Button.initialize()\` produces. Copy the snippet below to use the JS API.'
      },
      source: {
        type: 'code',
        language: 'javascript',
        code: \`import { O9Button } from '@o9ds/js/components/Button';

const el = document.querySelector('#my-btn');
const btn = O9Button.initialize(el, {
  variant: 'secondary',
  size: 'md',
  label: 'JS Button',
  icon: 'add',
  onClick: (event) => console.log('clicked', event),
});

// Update label / icon
btn.setLabel('Updated Label');
btn.setIcon('check');   // swap icon
btn.setIcon(null);      // remove icon

// Change variant or size at runtime
btn.setVariant('primary');
btn.setSize('lg');

// Loading state (also prevents double-click)
btn.setLoading(true);
btn.isLoading();        // => true
btn.setLoading(false);

// Disabled state
btn.disable();
btn.enable();
btn.isDisabled();       // => boolean

// Selected / toggle state
btn.setSelected(true);
btn.isSelected();       // => boolean

// Focus programmatically
btn.focus();

// Tear down
btn.destroy();

// Custom events
el.addEventListener('btn:loading', (e) => {
  console.log('loading:', e.detail.loading);
});
el.addEventListener('btn:disabled', (e) => {
  console.log('disabled:', e.detail.disabled);
});\`
      }
    }
  }
}`,...(Re=(Me=O.parameters)==null?void 0:Me.docs)==null?void 0:Re.source}}};var we,Je,Ie;f.parameters={...f.parameters,docs:{...(we=f.parameters)==null?void 0:we.docs,source:{originalSource:"{\n  name: 'API Reference',\n  render: () => null as unknown as React.ReactElement,\n  parameters: {\n    docs: {\n      description: {\n        story: ['## Shared API (React + JS)', '', 'The following callbacks work in both frameworks. In React they are props;', 'in JS they are options passed to `initialize()`.', '', '| Callback | Signature | Description |', '|----------|-----------|-------------|', '| `onClick` | `(event: MouseEvent) => void` | Click handler. Suppressed when `disabled` or `loading`. |', '', '> **React only:** All standard `HTMLButtonElement` event callbacks (`onFocus`, `onBlur`,', '> `onKeyDown`, etc.) are also available via the HTML element attribute spread.', '', '---', '', '## JS only', '', '### Methods', '', '> In React, use state instead of imperative methods — e.g., `loading={true}` replaces `setLoading(true)`.', '', '| Method | Parameters | Returns | Description |', '|--------|------------|---------|-------------|', '| `O9Button.initialize(element, options)` | `HTMLButtonElement`, `O9ButtonOptions` | `O9Button` | Factory -- initializes component on a DOM element |', '| `setLabel(text)` | `string` | `void` | Update button label text |', '| `setIcon(iconName)` | `string \\\\| null` | `void` | Set or remove the leading icon |', '| `setVariant(variant)` | `string` | `void` | Change visual variant |', '| `setSize(size)` | `string` | `void` | Change button size |', '| `setLoading(loading)` | `boolean` | `void` | Toggle loading state |', '| `isLoading()` | -- | `boolean` | Returns current loading state |', '| `setSelected(selected)` | `boolean` | `void` | Toggle selected/active state |', '| `isSelected()` | -- | `boolean` | Returns current selected state |', '| `enable()` | -- | `void` | Enable the button |', '| `disable()` | -- | `void` | Disable the button |', '| `isDisabled()` | -- | `boolean` | Returns current disabled state |', '| `focus()` | -- | `void` | Programmatically focus the button element |', '| `destroy()` | -- | `void` | Remove event listeners, clean up DOM, restore original state |', '', '### Custom Events', '', 'Dispatched on the DOM element. Listen with `el.addEventListener()`.', '', '| Event | Callback | Description |', '|-------|----------|-------------|', '| `btn:loading` | `(event: CustomEvent<{ loading: boolean }>) => void` | Fires when loading state changes |', '| `btn:disabled` | `(event: CustomEvent<{ disabled: boolean }>) => void` | Fires when disabled state changes programmatically |'].join('\\n')\n      },\n      source: {\n        code: null\n      }\n    },\n    controls: {\n      disable: true\n    }\n  }\n}",...(Ie=(Je=f.parameters)==null?void 0:Je.docs)==null?void 0:Ie.source}}};const Xe=["Primary","Secondary","Tertiary","Outline","Danger","Small","Medium","Large","Loading","Disabled","Selected","WithIcon","WithIconSecondary","WithIconDanger","FullWidth","AllVariants","AllSizes","JSAPI","APIReference"];export{f as APIReference,B as AllSizes,h as AllVariants,i as Danger,p as Disabled,S as FullWidth,O as JSAPI,b as Large,u as Loading,c as Medium,l as Outline,s as Primary,o as Secondary,m as Selected,d as Small,r as Tertiary,g as WithIcon,v as WithIconDanger,y as WithIconSecondary,Xe as __namedExportsOrder,Qe as default};
