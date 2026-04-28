import{j as e,I as x}from"./index-S-7OnbGn.js";import{r as l}from"./vendor-router-BK6c9CWP.js";import{b as m,g as b}from"./vendor-icons-D2LJpLRx.js";function y({title:r,subtitle:t,icon:a,actions:s}){return e.jsx("div",{className:"bg-gradient-to-r from-brand-dark to-brand-slate rounded-2xl p-6 mb-6 shadow-lg shadow-brand-dark/20",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[a&&e.jsx("div",{className:"w-12 h-12 rounded-xl bg-brand-white/10 flex items-center justify-center",children:e.jsx(x,{icon:a,size:"lg",className:"text-brand-white"})}),e.jsxs("div",{children:[e.jsx("h1",{className:"font-display text-2xl font-semibold text-brand-white",children:r}),t&&e.jsx("p",{className:"text-brand-white/70 mt-1",children:t})]})]}),s&&e.jsx("div",{className:"flex items-center gap-3",children:s})]})})}const N=l.memo(function({children:t,htmlFor:a,className:s="",required:n}){return e.jsxs("label",{htmlFor:a,className:`block text-xs font-semibold text-text-muted mb-1.5 tracking-wide uppercase ${s}`,children:[t,n&&e.jsx("span",{className:"text-status-danger ml-1",children:"*"})]})}),u=l.forwardRef(({hasError:r,className:t="",...a},s)=>e.jsx("input",{ref:s,className:`
          w-full h-11 px-3.5
          bg-white
          border rounded-lg
          text-sm text-text-primary placeholder:text-text-muted
          focus:outline-none focus:ring-2 focus:ring-brand-slate/30
          disabled:bg-brand-sky/30 disabled:text-text-muted disabled:cursor-not-allowed
          transition-all duration-150
          ${r?"border-status-danger focus:ring-status-danger/20":"border-brand-slate"}
          ${t}
        `,...a}));u.displayName="InputBase";const k=l.memo(u),p=l.forwardRef(({options:r,placeholder:t,hasError:a,className:s="",...n},o)=>e.jsxs("div",{className:"relative w-full",children:[e.jsxs("select",{ref:o,className:`
            w-full h-11 pl-3.5 pr-10 appearance-none
            bg-white
            border rounded-lg
            text-sm text-text-primary
            focus:outline-none focus:ring-2 focus:ring-brand-slate/30
            cursor-pointer
            transition-all duration-150
            ${a?"border-status-danger focus:ring-status-danger/20":"border-brand-slate"}
            ${s}
          `,...n,children:[t&&e.jsx("option",{value:"",disabled:!0,children:t}),r.map(d=>e.jsx("option",{value:d.value,children:d.label},d.value))]}),e.jsx("div",{className:"absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none",children:e.jsx(m,{className:"w-4 h-4 text-text-muted"})})]}));p.displayName="SelectBase";const f=l.forwardRef(({options:r,className:t="",value:a,onChange:s,name:n,...o},d)=>e.jsx("div",{className:`flex items-center gap-4 h-11 ${t}`,children:r.map(i=>{const c=a===i.value;return e.jsxs("label",{className:`
                flex items-center gap-2.5 cursor-pointer group
                px-3 py-2 rounded-lg
                transition-all duration-150
                ${c?"bg-accent-cobaltSubtle":"hover:bg-surface-sunken"}
              `,children:[e.jsx("input",{ref:c?d:null,type:"radio",name:n,value:i.value,checked:c,onChange:s,className:`
                  w-4 h-4
                  text-accent-cobalt
                  border-structure-border
                  focus:ring-accent-cobalt focus:ring-2
                  cursor-pointer
                `,...o}),e.jsx("span",{className:`
                text-sm font-medium
                transition-colors duration-150
                ${c?"text-accent-cobalt":"text-ink group-hover:text-ink"}
              `,children:i.label})]},i.value)})}));f.displayName="RadioGroupBase";const h=l.forwardRef(({className:r="",value:t,...a},s)=>e.jsxs("div",{className:`relative ${r}`,children:[e.jsx("input",{ref:s,readOnly:!0,value:t,className:`
            w-full h-11 px-3.5 pr-10
            bg-surface-sunken
            border border-structure-border rounded-lg
            text-sm text-ink-muted font-mono
            outline-none cursor-not-allowed
          `,...a}),e.jsx(b,{className:"absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-subtle"})]}));h.displayName="ReadOnlyBase";const $=l.memo(function({variant:t="primary",size:a="md",children:s,className:n="",...o}){const d=`
    inline-flex items-center justify-center
    font-sans font-semibold
    rounded-lg
    transition-all duration-200 ease-out-expo
    focus:outline-none focus:ring-2 focus:ring-accent-cobaltGlow
    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none
    btn-press
  `,i={sm:"px-3 py-1.5 text-sm gap-1.5",md:"px-4 py-2.5 text-sm gap-2",lg:"px-5 py-3 text-base gap-2.5"},c={primary:`
      bg-brand-dark text-brand-white
      shadow-elevation-2 hover:shadow-elevation-3
      hover:bg-brand-darker
    `,secondary:`
      bg-brand-white text-text-primary
      border border-brand-slate
      shadow-elevation-1 hover:shadow-elevation-2
      hover:bg-brand-sky/30
    `,ghost:`
      bg-transparent text-text-muted
      hover:bg-brand-slate/20 hover:text-text-primary
    `};return e.jsx("button",{className:`${d} ${i[a]} ${c[t]} ${n}`,...o,children:s})}),g=l.forwardRef(({label:r,description:t,className:a="",checked:s,...n},o)=>e.jsxs("div",{className:`flex items-center justify-between py-2 ${a}`,children:[e.jsxs("div",{className:"flex flex-col gap-0.5",children:[r&&e.jsx("span",{className:"text-sm font-medium text-text-primary",children:r}),t&&e.jsx("span",{className:"text-xs text-text-muted",children:t})]}),e.jsxs("label",{className:"relative inline-flex items-center cursor-pointer",children:[e.jsx("input",{ref:o,type:"checkbox",checked:s,className:"sr-only peer",...n}),e.jsx("div",{className:`
              w-11 h-6 bg-brand-sky/50 rounded-full
              border border-brand-slate
              peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-slate/30
              transition-all duration-200 ease-out-expo
              after:content-[''] after:absolute after:top-[3px] after:left-[3px]
              after:bg-white after:rounded-full after:h-[18px] after:w-[18px]
              after:shadow-sm
              after:transition-all after:duration-200 after:ease-out-expo
              peer-checked:after:translate-x-5
              peer-checked:bg-brand-slate peer-checked:border-brand-slate
            `})]})]}));g.displayName="Toggle";export{$ as B,k as I,N as L,y as P,f as R,p as S,g as T,h as a};
