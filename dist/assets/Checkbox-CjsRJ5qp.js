import{j as t,I as d}from"./index-S-7OnbGn.js";import{r as n}from"./vendor-router-BK6c9CWP.js";import{m as b}from"./vendor-icons-D2LJpLRx.js";const m={brand:"bg-brand-slate/20 text-brand-slate",success:"bg-status-success/10 text-status-success",warning:"bg-status-warning/10 text-status-warning",danger:"bg-status-danger/10 text-status-danger",info:"bg-brand-sky/30 text-brand-dark"},y=n.memo(function({children:e,className:a="",icon:s,iconColor:o="brand"}){return t.jsx("div",{className:`
        bg-brand-white rounded-xl p-5
        shadow-sm shadow-brand-dark/10
        border border-brand-slate/50
        ${a}
      `,children:s?t.jsxs("div",{className:"flex items-start justify-between",children:[t.jsx("div",{className:"flex-1",children:e}),t.jsx("div",{className:`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${m[o]}`,children:t.jsx(d,{icon:s,size:"md"})})]}):e})}),x={default:"bg-brand-sky/30 text-text-muted border-brand-slate/50",success:"bg-status-success/10 text-status-success border-status-success/30",warning:"bg-status-warning/10 text-status-warning border-status-warning/30",danger:"bg-status-danger/10 text-status-danger border-status-danger/30",info:"bg-brand-slate/20 text-brand-steel border-brand-slate/50",outline:"bg-transparent text-text-muted border-brand-slate"},g={sm:"px-2 py-0.5 text-xs",md:"px-2.5 py-1 text-sm"},$=n.memo(function({children:e,variant:a="default",size:s="sm",className:o=""}){return t.jsx("span",{className:`
        inline-flex items-center
        rounded-full font-medium
        border
        ${x[a]}
        ${g[s]}
        ${o}
      `,children:e})}),f={default:"text-text-muted hover:text-text-primary hover:bg-brand-slate/20",primary:"text-brand-slate hover:text-brand-steel hover:bg-brand-slate/20",danger:"text-status-danger hover:text-status-danger hover:bg-status-danger/10",ghost:"text-text-muted hover:text-text-primary hover:bg-brand-slate/20"},p={sm:"p-1",md:"p-1.5"},C=n.memo(function({icon:e,variant:a="default",size:s="md",className:o="",title:u,...i}){return t.jsx("button",{type:"button",title:u,className:`
        rounded-lg
        transition-all duration-150
        focus:outline-none focus:ring-2 focus:ring-brand-slate/30
        disabled:opacity-50 disabled:cursor-not-allowed
        ${f[a]}
        ${p[s]}
        ${o}
      `,...i,children:t.jsx(d,{icon:e,size:"sm"})})}),c=n.forwardRef(({icon:r,hasError:e,className:a="",...s},o)=>t.jsxs("div",{className:"relative w-full",children:[r&&t.jsx("div",{className:"absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none",children:t.jsx(d,{icon:r,size:"sm",className:"text-text-muted"})}),t.jsx("input",{ref:o,className:`
            w-full h-10
            ${r?"pl-10":"pl-4"} pr-4
            bg-white
            border rounded-lg
            text-sm text-text-primary placeholder:text-text-muted
            focus:outline-none focus:ring-2 focus:ring-brand-slate/30
            disabled:bg-brand-sky/30 disabled:text-text-muted disabled:cursor-not-allowed
            transition-all duration-150
            ${e?"border-status-danger focus:ring-status-danger/20":"border-brand-slate"}
            ${a}
          `,...s})]}));c.displayName="Input";const h=n.memo(c),N=n.memo(function({placeholder:e="Buscar...",className:a="",...s}){return t.jsx(h,{icon:b,placeholder:e,className:`w-full sm:w-96 ${a}`,...s})}),l=n.forwardRef(({className:r="",indeterminate:e,...a},s)=>t.jsx("input",{ref:s,type:"checkbox","data-indeterminate":e,className:`
          w-4 h-4
          rounded
          border-structure-border
          bg-white
          text-accent-cobalt
          focus:ring-2 focus:ring-accent-cobaltGlow focus:ring-offset-0
          focus:outline-none
          checked:bg-accent-cobalt checked:border-accent-cobalt
          indeterminate:bg-accent-cobalt indeterminate:border-accent-cobalt
          disabled:opacity-50 disabled:cursor-not-allowed
          cursor-pointer
          transition-all duration-150
          ${r}
        `,...a}));l.displayName="Checkbox";const k=n.memo(l);export{$ as B,k as C,C as I,N as S,y as a,h as b};
