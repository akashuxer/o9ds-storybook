import{j as t}from"./jsx-runtime-CFY_2KVU.js";import{r as Et}from"./index-Dq4ZvVuH.js";import"./_commonjsHelpers-CqkleIqs.js";const o=Et.forwardRef(function({variant:zt="primary",size:Ot="md",type:ft="button",icon:Bt,tooltip:B,disabled:A=!1,selected:I,loading:z=!1,className:At,onClick:O,onKeyDown:f,...Lt},Mt){const Tt=["o9ds-icon-btn",`o9ds-btn--${zt}`,`o9ds-btn--${Ot}`,z?"loading":"",I===!0?"active":"",At??""].filter(Boolean).join(" "),L=A||z,xt=n=>{if(L){n.preventDefault(),n.stopPropagation();return}O==null||O(n)},Rt=n=>{if(L&&(n.key==="Enter"||n.key===" ")){n.preventDefault(),n.stopPropagation();return}f==null||f(n)},_t=I!==void 0?{"aria-pressed":I}:{};return t.jsx("button",{ref:Mt,type:ft,disabled:A,...Lt,className:Tt,"aria-label":B,"aria-busy":z?!0:void 0,title:B,onClick:xt,onKeyDown:Rt,..._t,children:t.jsx("span",{className:`o9ds-btn__ico o9con o9con-${Bt}`,"aria-hidden":"true"})})});o.__docgenInfo={description:"",methods:[],displayName:"O9IconButton",props:{variant:{required:!1,tsType:{name:"union",raw:"'primary' | 'secondary' | 'tertiary' | 'outline' | 'danger'",elements:[{name:"literal",value:"'primary'"},{name:"literal",value:"'secondary'"},{name:"literal",value:"'tertiary'"},{name:"literal",value:"'outline'"},{name:"literal",value:"'danger'"}]},description:"",defaultValue:{value:"'primary'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},type:{required:!1,tsType:{name:"union",raw:"'button' | 'submit' | 'reset'",elements:[{name:"literal",value:"'button'"},{name:"literal",value:"'submit'"},{name:"literal",value:"'reset'"}]},description:"",defaultValue:{value:"'button'",computed:!1}},icon:{required:!0,tsType:{name:"string"},description:""},tooltip:{required:!0,tsType:{name:"string"},description:""},selected:{required:!1,tsType:{name:"boolean"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},disabled:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["Omit"]};const kt={title:"Components/Actions/O9IconButton",component:o,tags:["autodocs"],argTypes:{variant:{control:{type:"select"},options:["primary","secondary","tertiary","outline","danger"],description:"Visual style variant",table:{defaultValue:{summary:"primary"}}},size:{control:{type:"select"},options:["xs","sm","md","lg"],description:"Button size. xs (16px) is exclusive to IconButton.",table:{defaultValue:{summary:"md"}}},type:{control:{type:"select"},options:["button","submit","reset"],description:"Native HTML button type",table:{defaultValue:{summary:"button"}}},icon:{control:{type:"text"},description:"Icon name without o9con- prefix. Required."},tooltip:{control:{type:"text"},description:"Accessible label and native tooltip. Maps to both aria-label and title. Required."},disabled:{control:{type:"boolean"},description:"Prevent all interaction",table:{defaultValue:{summary:"false"}}},selected:{control:{type:"boolean"},description:"Toggle/active state. Sets aria-pressed and .active class."},loading:{control:{type:"boolean"},description:"Show skeleton shimmer loading overlay",table:{defaultValue:{summary:"false"}}},onClick:{action:"clicked",description:"`(event: MouseEvent) => void` -- Click handler callback. Suppressed when disabled or loading.",table:{category:"Events"}},onFocus:{action:"focused",description:"`(event: FocusEvent) => void` -- Focus handler callback.",table:{category:"Events"}},onBlur:{action:"blurred",description:"`(event: FocusEvent) => void` -- Blur handler callback.",table:{category:"Events"}},onKeyDown:{action:"keydown",description:"`(event: KeyboardEvent) => void` -- Keydown handler callback. Suppressed on Enter/Space when disabled or loading.",table:{category:"Events"}}},args:{icon:"plus",tooltip:"Add",variant:"primary",size:"md",type:"button",disabled:!1,loading:!1}},a={args:{variant:"primary",icon:"plus",tooltip:"Add"},parameters:{docs:{source:{code:`// React
<O9IconButton variant="primary" icon="plus" tooltip="Add" />

// JS
const btn = O9IconButton.initialize(el, { variant: 'primary', icon: 'plus', tooltip: 'Add' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--md" type="button" aria-label="Add" title="Add">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>`}}}},s={args:{variant:"secondary",icon:"edit",tooltip:"Edit"},parameters:{docs:{source:{code:`// React
<O9IconButton variant="secondary" icon="edit" tooltip="Edit" />

// JS
const btn = O9IconButton.initialize(el, { variant: 'secondary', icon: 'edit', tooltip: 'Edit' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--secondary o9ds-btn--md" type="button" aria-label="Edit" title="Edit">
  <span class="o9ds-btn__ico o9con o9con-edit" aria-hidden="true"></span>
</button>`}}}},i={args:{variant:"tertiary",icon:"more-vertical",tooltip:"More options"},parameters:{docs:{source:{code:`// React
<O9IconButton variant="tertiary" icon="ellipsis-v" tooltip="More options" />

// JS
const btn = O9IconButton.initialize(el, { variant: 'tertiary', icon: 'more-vertical', tooltip: 'More options' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--tertiary o9ds-btn--md" type="button" aria-label="More options" title="More options">
  <span class="o9ds-btn__ico o9con o9con-ellipsis-v" aria-hidden="true"></span>
</button>`}}}},r={args:{variant:"outline",icon:"filter",tooltip:"Filter"},parameters:{docs:{source:{code:`// React
<O9IconButton variant="outline" icon="filter" tooltip="Filter" />

// JS
const btn = O9IconButton.initialize(el, { variant: 'outline', icon: 'filter', tooltip: 'Filter' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--outline o9ds-btn--md" type="button" aria-label="Filter" title="Filter">
  <span class="o9ds-btn__ico o9con o9con-filter" aria-hidden="true"></span>
</button>`}}}},l={args:{variant:"danger",icon:"delete",tooltip:"Delete"},parameters:{docs:{source:{code:`// React
<O9IconButton variant="danger" icon="delete" tooltip="Delete" />

// JS
const btn = O9IconButton.initialize(el, { variant: 'danger', icon: 'delete', tooltip: 'Delete' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--danger o9ds-btn--md" type="button" aria-label="Delete" title="Delete">
  <span class="o9ds-btn__ico o9con o9con-delete" aria-hidden="true"></span>
</button>`}}}},c={name:"Extra Small (xs)",args:{size:"xs",icon:"close",tooltip:"Close"},parameters:{docs:{source:{code:`// React
<O9IconButton size="xs" icon="close" tooltip="Close" />

// JS
const btn = O9IconButton.initialize(el, { size: 'xs', icon: 'close', tooltip: 'Close' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--xs" type="button" aria-label="Close" title="Close">
  <span class="o9ds-btn__ico o9con o9con-close" aria-hidden="true"></span>
</button>`}}}},d={args:{size:"sm",icon:"plus",tooltip:"Add"},parameters:{docs:{source:{code:`// React
<O9IconButton size="sm" icon="plus" tooltip="Add" />

// JS
const btn = O9IconButton.initialize(el, { size: 'sm', icon: 'plus', tooltip: 'Add' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--sm" type="button" aria-label="Add" title="Add">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>`}}}},u={args:{size:"md",icon:"plus",tooltip:"Add"},parameters:{docs:{source:{code:`// React
<O9IconButton size="md" icon="plus" tooltip="Add" />

// JS
const btn = O9IconButton.initialize(el, { size: 'md', icon: 'plus', tooltip: 'Add' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--md" type="button" aria-label="Add" title="Add">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>`}}}},p={args:{size:"lg",icon:"plus",tooltip:"Add"},parameters:{docs:{source:{code:`// React
<O9IconButton size="lg" icon="plus" tooltip="Add" />

// JS
const btn = O9IconButton.initialize(el, { size: 'lg', icon: 'plus', tooltip: 'Add' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--lg" type="button" aria-label="Add" title="Add">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>`}}}},b={args:{loading:!0,icon:"plus",tooltip:"Loading"},parameters:{docs:{source:{code:`// React
<O9IconButton icon="plus" tooltip="Loading" loading />

// JS
btn.setLoading(true);

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--md loading" type="button" aria-label="Loading" aria-busy="true" title="Loading">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>`}}}},m={args:{disabled:!0,icon:"plus",tooltip:"Add"},parameters:{docs:{source:{code:`// React
<O9IconButton icon="plus" tooltip="Add" disabled />

// JS
btn.disable();

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--md" type="button" aria-label="Add" title="Add" disabled>
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>`}}}},g={args:{selected:!0,variant:"secondary",icon:"star",tooltip:"Favorite"},parameters:{docs:{source:{code:`// React
<O9IconButton variant="secondary" icon="star" tooltip="Favorite" selected />

// JS
btn.setSelected(true);

// HTML
<button class="o9ds-icon-btn o9ds-btn--secondary o9ds-btn--md active" type="button" aria-label="Favorite" aria-pressed="true" title="Favorite">
  <span class="o9ds-btn__ico o9con o9con-star" aria-hidden="true"></span>
</button>`}}}},v={render:e=>t.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[t.jsx(o,{...e,variant:"primary",icon:"plus",tooltip:"Primary"}),t.jsx(o,{...e,variant:"secondary",icon:"edit",tooltip:"Secondary"}),t.jsx(o,{...e,variant:"tertiary",icon:"ellipsis-v",tooltip:"Tertiary"}),t.jsx(o,{...e,variant:"outline",icon:"filter",tooltip:"Outline"}),t.jsx(o,{...e,variant:"danger",icon:"delete",tooltip:"Danger"})]}),args:{size:"md"}},y={render:e=>t.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[t.jsx(o,{...e,size:"xs",icon:"close",tooltip:"Extra Small"}),t.jsx(o,{...e,size:"sm",icon:"plus",tooltip:"Small"}),t.jsx(o,{...e,size:"md",icon:"plus",tooltip:"Medium"}),t.jsx(o,{...e,size:"lg",icon:"plus",tooltip:"Large"})]}),args:{variant:"secondary"}},S={name:"JS API",args:{variant:"secondary",size:"md",icon:"plus",tooltip:"Add item"},parameters:{docs:{description:{story:"The preview is the React equivalent -- visually identical to what `O9IconButton.initialize()` produces. Copy the snippet below to use the JS API."},source:{type:"code",language:"javascript",code:`import { O9IconButton } from '@o9ds/js';

const el = document.querySelector('#my-icon-btn');
const btn = O9IconButton.initialize(el, {
  variant: 'secondary',
  size: 'md',
  icon: 'plus',
  tooltip: 'Add item',
  onClick: (event) => console.log('clicked', event),
});

// Swap icon at runtime
btn.setIcon('check');

// Update tooltip (also updates aria-label and title)
btn.setTooltip('Done');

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
});`}}}},h={name:"API Reference",render:()=>null,parameters:{docs:{description:{story:["## Shared API (React + JS)","","The following callbacks work in both frameworks. In React they are props;","in JS they are options passed to `initialize()`.","","| Callback | Signature | Description |","|----------|-----------|-------------|","| `onClick` | `(event: MouseEvent) => void` | Click handler. Suppressed when `disabled` or `loading`. |","| `onKeyDown` | `(event: KeyboardEvent) => void` | Keydown handler. Suppressed on Enter/Space when `disabled` or `loading`. |","","> **React only:** All standard `HTMLButtonElement` event callbacks (`onFocus`, `onBlur`,","> etc.) are also available via the HTML element attribute spread.","","---","","## JS only","","### Methods","","> In React, use state instead of imperative methods -- e.g., `loading={true}` replaces `setLoading(true)`.","","| Method | Parameters | Returns | Description |","|--------|------------|---------|-------------|","| `O9IconButton.initialize(element, options)` | `HTMLButtonElement`, `O9IconButtonOptions` | `O9IconButton` | Factory -- initializes component on a DOM element |","| `setIcon(iconName)` | `string` | `void` | Swap the displayed icon |","| `setTooltip(text)` | `string` | `void` | Update tooltip text, aria-label, and title attribute |","| `setVariant(variant)` | `string` | `void` | Change visual variant |","| `setSize(size)` | `string` | `void` | Change button size |","| `setLoading(loading)` | `boolean` | `void` | Toggle loading state |","| `isLoading()` | -- | `boolean` | Returns current loading state |","| `setSelected(selected)` | `boolean` | `void` | Toggle selected/active state |","| `isSelected()` | -- | `boolean` | Returns current selected state |","| `enable()` | -- | `void` | Enable the button |","| `disable()` | -- | `void` | Disable the button |","| `isDisabled()` | -- | `boolean` | Returns current disabled state |","| `focus()` | -- | `void` | Programmatically focus the button element |","| `destroy()` | -- | `void` | Remove event listeners, clean up DOM, restore original state |","","### Custom Events","","Dispatched on the DOM element. Listen with `el.addEventListener()`.","","| Event | Callback | Description |","|-------|----------|-------------|","| `btn:loading` | `(event: CustomEvent<{ loading: boolean }>) => void` | Fires when loading state changes |"].join(`
`)},source:{code:null}},controls:{disable:!0}}};var M,T,x;a.parameters={...a.parameters,docs:{...(M=a.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    icon: 'plus',
    tooltip: 'Add'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton variant="primary" icon="plus" tooltip="Add" />

// JS
const btn = O9IconButton.initialize(el, { variant: 'primary', icon: 'plus', tooltip: 'Add' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--md" type="button" aria-label="Add" title="Add">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...(x=(T=a.parameters)==null?void 0:T.docs)==null?void 0:x.source}}};var R,_,E;s.parameters={...s.parameters,docs:{...(R=s.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    icon: 'edit',
    tooltip: 'Edit'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton variant="secondary" icon="edit" tooltip="Edit" />

// JS
const btn = O9IconButton.initialize(el, { variant: 'secondary', icon: 'edit', tooltip: 'Edit' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--secondary o9ds-btn--md" type="button" aria-label="Edit" title="Edit">
  <span class="o9ds-btn__ico o9con o9con-edit" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...(E=(_=s.parameters)==null?void 0:_.docs)==null?void 0:E.source}}};var D,w,J;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    variant: 'tertiary',
    icon: 'more-vertical',
    tooltip: 'More options'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton variant="tertiary" icon="ellipsis-v" tooltip="More options" />

// JS
const btn = O9IconButton.initialize(el, { variant: 'tertiary', icon: 'more-vertical', tooltip: 'More options' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--tertiary o9ds-btn--md" type="button" aria-label="More options" title="More options">
  <span class="o9ds-btn__ico o9con o9con-ellipsis-v" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...(J=(w=i.parameters)==null?void 0:w.docs)==null?void 0:J.source}}};var k,C,H;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    icon: 'filter',
    tooltip: 'Filter'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton variant="outline" icon="filter" tooltip="Filter" />

// JS
const btn = O9IconButton.initialize(el, { variant: 'outline', icon: 'filter', tooltip: 'Filter' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--outline o9ds-btn--md" type="button" aria-label="Filter" title="Filter">
  <span class="o9ds-btn__ico o9con o9con-filter" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...(H=(C=r.parameters)==null?void 0:C.docs)==null?void 0:H.source}}};var F,P,j;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    variant: 'danger',
    icon: 'delete',
    tooltip: 'Delete'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton variant="danger" icon="delete" tooltip="Delete" />

// JS
const btn = O9IconButton.initialize(el, { variant: 'danger', icon: 'delete', tooltip: 'Delete' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--danger o9ds-btn--md" type="button" aria-label="Delete" title="Delete">
  <span class="o9ds-btn__ico o9con o9con-delete" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...(j=(P=l.parameters)==null?void 0:P.docs)==null?void 0:j.source}}};var V,q,K;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Extra Small (xs)',
  args: {
    size: 'xs',
    icon: 'close',
    tooltip: 'Close'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton size="xs" icon="close" tooltip="Close" />

// JS
const btn = O9IconButton.initialize(el, { size: 'xs', icon: 'close', tooltip: 'Close' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--xs" type="button" aria-label="Close" title="Close">
  <span class="o9ds-btn__ico o9con o9con-close" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...(K=(q=c.parameters)==null?void 0:q.docs)==null?void 0:K.source}}};var N,U,$;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    icon: 'plus',
    tooltip: 'Add'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton size="sm" icon="plus" tooltip="Add" />

// JS
const btn = O9IconButton.initialize(el, { size: 'sm', icon: 'plus', tooltip: 'Add' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--sm" type="button" aria-label="Add" title="Add">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...($=(U=d.parameters)==null?void 0:U.docs)==null?void 0:$.source}}};var W,G,Q;u.parameters={...u.parameters,docs:{...(W=u.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    size: 'md',
    icon: 'plus',
    tooltip: 'Add'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton size="md" icon="plus" tooltip="Add" />

// JS
const btn = O9IconButton.initialize(el, { size: 'md', icon: 'plus', tooltip: 'Add' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--md" type="button" aria-label="Add" title="Add">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...(Q=(G=u.parameters)==null?void 0:G.docs)==null?void 0:Q.source}}};var X,Y,Z;p.parameters={...p.parameters,docs:{...(X=p.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    icon: 'plus',
    tooltip: 'Add'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton size="lg" icon="plus" tooltip="Add" />

// JS
const btn = O9IconButton.initialize(el, { size: 'lg', icon: 'plus', tooltip: 'Add' });

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--lg" type="button" aria-label="Add" title="Add">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...(Z=(Y=p.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var tt,et,ot;b.parameters={...b.parameters,docs:{...(tt=b.parameters)==null?void 0:tt.docs,source:{originalSource:`{
  args: {
    loading: true,
    icon: 'plus',
    tooltip: 'Loading'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton icon="plus" tooltip="Loading" loading />

// JS
btn.setLoading(true);

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--md loading" type="button" aria-label="Loading" aria-busy="true" title="Loading">
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...(ot=(et=b.parameters)==null?void 0:et.docs)==null?void 0:ot.source}}};var nt,at,st;m.parameters={...m.parameters,docs:{...(nt=m.parameters)==null?void 0:nt.docs,source:{originalSource:`{
  args: {
    disabled: true,
    icon: 'plus',
    tooltip: 'Add'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton icon="plus" tooltip="Add" disabled />

// JS
btn.disable();

// HTML
<button class="o9ds-icon-btn o9ds-btn--primary o9ds-btn--md" type="button" aria-label="Add" title="Add" disabled>
  <span class="o9ds-btn__ico o9con o9con-plus" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...(st=(at=m.parameters)==null?void 0:at.docs)==null?void 0:st.source}}};var it,rt,lt;g.parameters={...g.parameters,docs:{...(it=g.parameters)==null?void 0:it.docs,source:{originalSource:`{
  args: {
    selected: true,
    variant: 'secondary',
    icon: 'star',
    tooltip: 'Favorite'
  },
  parameters: {
    docs: {
      source: {
        code: \`// React
<O9IconButton variant="secondary" icon="star" tooltip="Favorite" selected />

// JS
btn.setSelected(true);

// HTML
<button class="o9ds-icon-btn o9ds-btn--secondary o9ds-btn--md active" type="button" aria-label="Favorite" aria-pressed="true" title="Favorite">
  <span class="o9ds-btn__ico o9con o9con-star" aria-hidden="true"></span>
</button>\`
      }
    }
  }
}`,...(lt=(rt=g.parameters)==null?void 0:rt.docs)==null?void 0:lt.source}}};var ct,dt,ut;v.parameters={...v.parameters,docs:{...(ct=v.parameters)==null?void 0:ct.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center'
  }}>\r
      <O9IconButton {...args} variant="primary" icon="plus" tooltip="Primary" />\r
      <O9IconButton {...args} variant="secondary" icon="edit" tooltip="Secondary" />\r
      <O9IconButton {...args} variant="tertiary" icon="ellipsis-v" tooltip="Tertiary" />\r
      <O9IconButton {...args} variant="outline" icon="filter" tooltip="Outline" />\r
      <O9IconButton {...args} variant="danger" icon="delete" tooltip="Danger" />\r
    </div>,
  args: {
    size: 'md'
  }
}`,...(ut=(dt=v.parameters)==null?void 0:dt.docs)==null?void 0:ut.source}}};var pt,bt,mt;y.parameters={...y.parameters,docs:{...(pt=y.parameters)==null?void 0:pt.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    gap: 8,
    alignItems: 'center'
  }}>\r
      <O9IconButton {...args} size="xs" icon="close" tooltip="Extra Small" />\r
      <O9IconButton {...args} size="sm" icon="plus" tooltip="Small" />\r
      <O9IconButton {...args} size="md" icon="plus" tooltip="Medium" />\r
      <O9IconButton {...args} size="lg" icon="plus" tooltip="Large" />\r
    </div>,
  args: {
    variant: 'secondary'
  }
}`,...(mt=(bt=y.parameters)==null?void 0:bt.docs)==null?void 0:mt.source}}};var gt,vt,yt;S.parameters={...S.parameters,docs:{...(gt=S.parameters)==null?void 0:gt.docs,source:{originalSource:`{
  name: 'JS API',
  args: {
    variant: 'secondary',
    size: 'md',
    icon: 'plus',
    tooltip: 'Add item'
  },
  parameters: {
    docs: {
      description: {
        story: 'The preview is the React equivalent -- visually identical to what \`O9IconButton.initialize()\` produces. Copy the snippet below to use the JS API.'
      },
      source: {
        type: 'code',
        language: 'javascript',
        code: \`import { O9IconButton } from '@o9ds/js';

const el = document.querySelector('#my-icon-btn');
const btn = O9IconButton.initialize(el, {
  variant: 'secondary',
  size: 'md',
  icon: 'plus',
  tooltip: 'Add item',
  onClick: (event) => console.log('clicked', event),
});

// Swap icon at runtime
btn.setIcon('check');

// Update tooltip (also updates aria-label and title)
btn.setTooltip('Done');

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
});\`
      }
    }
  }
}`,...(yt=(vt=S.parameters)==null?void 0:vt.docs)==null?void 0:yt.source}}};var St,ht,It;h.parameters={...h.parameters,docs:{...(St=h.parameters)==null?void 0:St.docs,source:{originalSource:"{\n  name: 'API Reference',\n  render: () => null as unknown as React.ReactElement,\n  parameters: {\n    docs: {\n      description: {\n        story: ['## Shared API (React + JS)', '', 'The following callbacks work in both frameworks. In React they are props;', 'in JS they are options passed to `initialize()`.', '', '| Callback | Signature | Description |', '|----------|-----------|-------------|', '| `onClick` | `(event: MouseEvent) => void` | Click handler. Suppressed when `disabled` or `loading`. |', '| `onKeyDown` | `(event: KeyboardEvent) => void` | Keydown handler. Suppressed on Enter/Space when `disabled` or `loading`. |', '', '> **React only:** All standard `HTMLButtonElement` event callbacks (`onFocus`, `onBlur`,', '> etc.) are also available via the HTML element attribute spread.', '', '---', '', '## JS only', '', '### Methods', '', '> In React, use state instead of imperative methods -- e.g., `loading={true}` replaces `setLoading(true)`.', '', '| Method | Parameters | Returns | Description |', '|--------|------------|---------|-------------|', '| `O9IconButton.initialize(element, options)` | `HTMLButtonElement`, `O9IconButtonOptions` | `O9IconButton` | Factory -- initializes component on a DOM element |', '| `setIcon(iconName)` | `string` | `void` | Swap the displayed icon |', '| `setTooltip(text)` | `string` | `void` | Update tooltip text, aria-label, and title attribute |', '| `setVariant(variant)` | `string` | `void` | Change visual variant |', '| `setSize(size)` | `string` | `void` | Change button size |', '| `setLoading(loading)` | `boolean` | `void` | Toggle loading state |', '| `isLoading()` | -- | `boolean` | Returns current loading state |', '| `setSelected(selected)` | `boolean` | `void` | Toggle selected/active state |', '| `isSelected()` | -- | `boolean` | Returns current selected state |', '| `enable()` | -- | `void` | Enable the button |', '| `disable()` | -- | `void` | Disable the button |', '| `isDisabled()` | -- | `boolean` | Returns current disabled state |', '| `focus()` | -- | `void` | Programmatically focus the button element |', '| `destroy()` | -- | `void` | Remove event listeners, clean up DOM, restore original state |', '', '### Custom Events', '', 'Dispatched on the DOM element. Listen with `el.addEventListener()`.', '', '| Event | Callback | Description |', '|-------|----------|-------------|', '| `btn:loading` | `(event: CustomEvent<{ loading: boolean }>) => void` | Fires when loading state changes |'].join('\\n')\n      },\n      source: {\n        code: null\n      }\n    },\n    controls: {\n      disable: true\n    }\n  }\n}",...(It=(ht=h.parameters)==null?void 0:ht.docs)==null?void 0:It.source}}};const Ct=["Primary","Secondary","Tertiary","Outline","Danger","ExtraSmall","Small","Medium","Large","Loading","Disabled","Selected","AllVariants","AllSizes","JSAPI","APIReference"];export{h as APIReference,y as AllSizes,v as AllVariants,l as Danger,m as Disabled,c as ExtraSmall,S as JSAPI,p as Large,b as Loading,u as Medium,r as Outline,a as Primary,s as Secondary,g as Selected,d as Small,i as Tertiary,Ct as __namedExportsOrder,kt as default};
