import{r as i,L as ee,R as te,d as re,u as ie}from"./router-C5yZ64Ty.js";import{a as ne}from"./api-hGx6pRI9.js";import{j as e}from"./index-C3oe5ZEk.js";import{A as G}from"./index-BUwRICta.js";import{m as _}from"./proxy-DwbE30uk.js";import"./react-BtP0CW_r.js";const se=({languages:t,activeLanguage:n,onLanguageChange:s})=>e.jsx("div",{className:"flex flex-col items-center mb-4",children:e.jsx("div",{className:"inline-flex justify-center space-x-1 bg-gray-800/80 backdrop-blur-sm p-1.5 rounded-lg shadow-lg border border-gray-700/50",children:t.map(m=>e.jsx("button",{onClick:()=>s(m),className:`px-5 py-2 rounded-md text-sm font-medium transition-all duration-200 ${n===m?"bg-indigo-500/20 text-indigo-400 shadow-sm border border-indigo-500/20":"text-gray-400 hover:text-gray-200 hover:bg-gray-700/50 border border-transparent"}`,children:m==="c"?"C":m==="cpp"?"C++":m==="python"?"Python":m==="java"?"Java":m},m))})}),ae=({code:t})=>{const[n,s]=i.useState(!1),m=async()=>{try{await navigator.clipboard.writeText(t),s(!0),setTimeout(()=>s(!1),2e3)}catch(d){console.error("Failed to copy:",d)}};return e.jsxs("div",{className:"relative group",children:[e.jsx("div",{className:"absolute top-0 right-0 m-4 z-10",children:e.jsx(_.button,{onClick:m,className:"bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 px-3 py-1.5 rounded-md text-sm font-medium  flex items-center space-x-2 backdrop-blur-sm border border-gray-600/30 shadow-lg",whileHover:{scale:1.05},whileTap:{scale:.95},children:n?e.jsxs(e.Fragment,{children:[e.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4 text-green-400",viewBox:"0 0 20 20",fill:"currentColor",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})}),e.jsx("span",{className:"text-green-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4",viewBox:"0 0 20 20",fill:"currentColor",children:[e.jsx("path",{d:"M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z"}),e.jsx("path",{d:"M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h8a2 2 0 00-2-2H5z"})]}),e.jsx("span",{children:"Copy"})]})})}),e.jsxs("pre",{className:"bg-gray-900/95 backdrop-blur-sm text-gray-100 p-6 rounded-lg shadow-xl border border-gray-700/50 font-mono text-sm leading-relaxed overflow-x-auto relative group scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900",children:[e.jsx("div",{className:"absolute top-0 left-0 w-full h-8 bg-gray-800/50 border-b border-gray-700/30"}),e.jsx("code",{className:"block pt-8",children:t})]})]})},oe=({implementations:t})=>{const[n,s]=i.useState(Object.keys(t)[0]),m=Object.keys(t);return e.jsxs("div",{className:"w-full",children:[e.jsx(se,{languages:m,activeLanguage:n,onLanguageChange:s}),e.jsx(G,{mode:"wait",children:e.jsx(_.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},exit:{opacity:0,y:-20},transition:{duration:.3,type:"spring",stiffness:300,damping:30},className:"relative",children:e.jsx(ae,{code:t[n]})},n)})]})},le=({title:t,description:n})=>e.jsxs(_.div,{whileHover:{scale:1.02},className:"bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-700",children:[e.jsx("h3",{className:"text-md font-semibold mb-2 text-gray-200",children:t}),e.jsx("p",{className:"text-sm text-gray-400",children:n})]}),ce=({useCases:t})=>e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mt-4",children:t.map((n,s)=>e.jsx(le,{title:n.title,description:n.description},s))}),de=({id:t,platform:n,title:s,difficulty:m,url:d})=>{const p={Easy:"bg-green-900 text-green-200",Medium:"bg-yellow-900 text-yellow-200",Hard:"bg-red-900 text-red-200","Very Hard":"bg-purple-900 text-purple-200"}[m]||"bg-gray-700 text-gray-300";return e.jsxs(_.a,{href:d,target:"_blank",rel:"noopener noreferrer",whileHover:{scale:1.02},className:"flex items-center justify-between bg-gray-800 p-3 rounded-lg shadow-sm border border-gray-700",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:`w-8 h-8 flex items-center justify-center rounded-full ${n==="leetcode"?"bg-yellow-900 text-yellow-200":"bg-blue-900 text-blue-200"} mr-3 font-mono text-xs`,children:t}),e.jsxs("div",{children:[e.jsx("span",{className:"font-medium text-gray-200",children:s}),e.jsxs("div",{className:"flex items-center mt-1",children:[e.jsx("span",{className:"text-xs text-gray-400 mr-2",children:n==="leetcode"?"LeetCode":"Codeforces"}),e.jsx("span",{className:`text-xs px-2 py-1 rounded-full ${p}`,children:m})]})]})]}),e.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5 text-gray-500",viewBox:"0 0 20 20",fill:"currentColor",children:e.jsx("path",{fillRule:"evenodd",d:"M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z",clipRule:"evenodd"})})]})},ue=({problems:t})=>e.jsx("div",{className:"flex flex-col space-y-3 mt-4",children:t.map((n,s)=>e.jsx(de,{id:n.id,platform:n.platform,title:n.title,difficulty:n.difficulty,url:n.url},s))}),me=({value:t,height:n,isPivot:s,isComparing:m,isSorted:d})=>e.jsx(_.div,{layout:!0,initial:{opacity:0,height:0},animate:{opacity:1,height:n,backgroundColor:s?"#6366F1":m?"#F59E0B":d?"#10B981":"#4B5563"},transition:{type:"spring",stiffness:300,damping:25},className:"w-8 rounded-t-md mx-1 flex items-end justify-center",children:e.jsx("span",{className:"text-white text-xs mb-1",children:t})}),he=({onReset:t,onPlay:n,onPause:s,onStop:m,isPlaying:d,disabled:h,speed:p,onSpeedChange:l})=>e.jsxs("div",{className:"flex flex-col items-center space-y-4 mt-4",children:[e.jsxs("div",{className:"flex justify-center space-x-4",children:[e.jsx("button",{onClick:t,disabled:d,className:`px-4 py-2 bg-gray-700 text-white rounded transition-colors ${d?"opacity-50 cursor-not-allowed":"hover:bg-gray-600"}`,children:"Reset"}),e.jsx("button",{onClick:d?s:n,disabled:h,className:`px-4 py-2 bg-indigo-600 text-white rounded transition-colors ${h?"opacity-50 cursor-not-allowed":"hover:bg-indigo-500"}`,children:d?"Pause":"Play"}),e.jsx("button",{onClick:m,disabled:!d,className:`px-4 py-2 bg-red-600 text-white rounded transition-colors ${d?"hover:bg-red-500":"opacity-50 cursor-not-allowed"}`,children:"Stop"})]}),e.jsxs("div",{className:"flex items-center space-x-4 w-full max-w-md px-4",children:[e.jsx("span",{className:"text-gray-400 text-sm whitespace-nowrap",children:"Very Slow"}),e.jsx("input",{type:"range",min:"0.25",max:"2",step:"0.25",value:p,onChange:S=>l(Number(S.target.value)),className:"w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer",style:{background:`linear-gradient(to right, #6366F1 0%, #6366F1 ${(p-.25)/1.75*100}%, #374151 ${(p-.25)/1.75*100}%, #374151 100%)`}}),e.jsx("span",{className:"text-gray-400 text-sm whitespace-nowrap",children:"Normal"})]})]}),pe=()=>{const[t,n]=i.useState([]),[s,m]=i.useState(-1),[d,h]=i.useState([]),[p,l]=i.useState([]),[S,I]=i.useState(!1),[C,j]=i.useState(!1),[B,$]=i.useState(1),z=i.useRef({current:!0}),T=i.useRef(null),V=i.useCallback(()=>{const a=Array.from({length:10},()=>Math.floor(Math.random()*50)+1);return n(a),m(-1),h([]),l([]),j(!1),a},[]),F=a=>({partition:1e3,comparison:800,swap:600})[a]/B,K=a=>new Promise(w=>setTimeout(w,F(a))),D=async(a,w,N)=>{if(!z.current.current)return{arr:a,pivotIndex:-1};const o=a[N];m(N),await K("partition");let r=w-1;for(let f=w;f<N;f++){if(!z.current.current)return{arr:a,pivotIndex:-1};h([f,N]),await K("comparison"),a[f]<o&&(r++,[a[r],a[f]]=[a[f],a[r]],n([...a]),await K("swap"))}return[a[r+1],a[N]]=[a[N],a[r+1]],n([...a]),await K("swap"),{arr:a,pivotIndex:r+1}},q=async(a,w,N)=>{if(!z.current.current||w>=N){w===N&&l(r=>[...r,w]);return}const{pivotIndex:o}=await D(a,w,N);o===-1||!z.current.current||(l(r=>[...r,o]),await K("partition"),await Promise.all([q(a,w,o-1),q(a,o+1,N)]))},E=async()=>{if(T.current)return;z.current.current=!0,I(!0),j(!1);const a=[...t];T.current=q(a,0,a.length-1).then(()=>{z.current.current&&(j(!0),I(!1)),T.current=null})},c=()=>{z.current.current=!1,I(!1),T.current=null},y=()=>{S||(z.current.current=!1,T.current=null,I(!1),j(!1),V())};i.useEffect(()=>(V(),()=>{z.current.current=!1}),[V]);const R=Math.max(...t);return e.jsxs("div",{className:"w-full max-w-2xl mx-auto",children:[e.jsx("div",{className:"h-64 flex items-end justify-center bg-gray-900 rounded-lg p-4",children:e.jsx(G,{mode:"wait",children:t.map((a,w)=>e.jsx(me,{value:a,height:a/R*200,isPivot:w===s,isComparing:d.includes(w),isSorted:p.includes(w)},`${w}-${a}`))})}),e.jsx(he,{onReset:y,onPlay:E,onPause:()=>{z.current.current=!1,I(!1)},onStop:c,isPlaying:S,disabled:!1,speed:B,onSpeedChange:a=>{const w=Math.max(.25,Math.min(2,a));$(w)}}),e.jsxs("div",{className:"mt-4 text-center text-sm text-gray-400",children:[e.jsxs("div",{className:"flex justify-center flex-wrap gap-4 text-sm",children:[e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-indigo-600 rounded-full mr-2"}),"Pivot element"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-amber-500 rounded-full mr-2"}),"Traversing at"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-emerald-400 rounded-full mr-2"}),"Sorted"]})]}),C&&e.jsx(_.p,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},className:"text-emerald-500 font-semibold mt-2",children:"Sorting complete! Click Reset to try again."})]})]})},fe=({value:t,height:n,isTarget:s,isMid:m,isInRange:d,isFound:h})=>e.jsx(_.div,{layout:!0,initial:{opacity:0,height:0},animate:{opacity:1,height:n,backgroundColor:h?"#10B981":s?"#F59E0B":m?"#6366F1":d?"#4B5563":"#1F2937"},transition:{type:"spring",stiffness:300,damping:25},className:"w-8 rounded-t-md mx-1 flex items-end justify-center",children:e.jsx("span",{className:"text-white text-xs mb-1",children:t})}),ge=({onReset:t,onPlay:n,onPause:s,onStop:m,isPlaying:d,disabled:h,speed:p,onSpeedChange:l,onTargetChange:S,targetValue:I,maxTarget:C})=>e.jsxs("div",{className:"flex flex-col items-center space-y-4 mt-4",children:[e.jsxs("div",{className:"flex justify-center space-x-4",children:[e.jsx("button",{onClick:t,disabled:d,className:`px-4 py-2 bg-gray-700 text-white rounded transition-colors ${d?"opacity-50 cursor-not-allowed":"hover:bg-gray-600"}`,children:"Reset"}),e.jsx("button",{onClick:d?s:n,disabled:h,className:`px-4 py-2 bg-indigo-600 text-white rounded transition-colors ${h?"opacity-50 cursor-not-allowed":"hover:bg-indigo-500"}`,children:d?"Pause":"Play"}),e.jsx("button",{onClick:m,disabled:!d,className:`px-4 py-2 bg-red-600 text-white rounded transition-colors ${d?"hover:bg-red-500":"opacity-50 cursor-not-allowed"}`,children:"Stop"})]}),e.jsxs("div",{className:"flex items-center space-x-4 w-full max-w-md px-4",children:[e.jsx("span",{className:"text-gray-400 text-sm whitespace-nowrap",children:"Very Slow"}),e.jsx("input",{type:"range",min:"0.25",max:"2",step:"0.25",value:p,onChange:j=>l(Number(j.target.value)),className:"w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer",style:{background:`linear-gradient(to right, #6366F1 0%, #6366F1 ${(p-.25)/1.75*100}%, #374151 ${(p-.25)/1.75*100}%, #374151 100%)`}}),e.jsx("span",{className:"text-gray-400 text-sm whitespace-nowrap",children:"Normal"})]}),e.jsxs("div",{className:"flex items-center space-x-4 w-full max-w-md px-4",children:[e.jsx("span",{className:"text-gray-400 text-sm whitespace-nowrap",children:"Target:"}),e.jsx("input",{type:"range",min:"1",max:C,value:I,onChange:j=>S(Number(j.target.value)),disabled:d,className:"w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer",style:{background:`linear-gradient(to right, #F59E0B 0%, #F59E0B ${I/C*100}%, #374151 ${I/C*100}%, #374151 100%)`}}),e.jsx("span",{className:"text-amber-400 text-sm font-medium",children:I})]})]}),X=()=>{const[t,n]=i.useState([]),[s,m]=i.useState(25),[d,h]=i.useState(0),[p,l]=i.useState(0),[S,I]=i.useState(-1),[C,j]=i.useState(!1),[B,$]=i.useState(!1),[z,T]=i.useState(!1),[V,F]=i.useState(1),K=i.useRef({current:!0}),D=i.useRef(null),q=i.useCallback(()=>{const r=Array.from({length:15},(f,x)=>(x+1)*3);return n(r),h(0),l(r.length-1),I(-1),j(!1),T(!1),r},[]),E=o=>({comparison:1e3,update:800})[o]/V,c=o=>new Promise(r=>setTimeout(r,E(o))),y=async()=>{let o=0,r=t.length-1;for(;o<=r;){if(!K.current.current)return;const f=Math.floor((o+r)/2);if(h(o),l(r),I(f),await c("comparison"),t[f]===s)return j(!0),f;await c("update"),t[f]<s?o=f+1:r=f-1}return-1},R=async()=>{D.current||(K.current.current=!0,$(!0),T(!1),D.current=y().then(()=>{K.current.current&&(T(!0),$(!1)),D.current=null}))},a=()=>{K.current.current=!1,$(!1),D.current=null},w=()=>{B||(K.current.current=!1,D.current=null,$(!1),T(!1),q())};i.useEffect(()=>(q(),()=>{K.current.current=!1}),[q]);const N=Math.max(...t);return e.jsxs("div",{className:"w-full max-w-2xl mx-auto",children:[e.jsx("div",{className:"h-64 flex items-end justify-center bg-gray-900 rounded-lg p-4",children:e.jsx(G,{mode:"wait",children:t.map((o,r)=>e.jsx(fe,{value:o,height:o/N*200,isTarget:o===s,isMid:r===S,isInRange:r>=d&&r<=p,isFound:C&&r===S},`${r}-${o}`))})}),e.jsx(ge,{onReset:w,onPlay:R,onPause:()=>{K.current.current=!1,$(!1)},onStop:a,isPlaying:B,disabled:!1,speed:V,onSpeedChange:o=>{const r=Math.max(.25,Math.min(2,o));F(r)},onTargetChange:m,targetValue:s,maxTarget:N}),e.jsxs("div",{className:"mt-4 text-center text-sm text-gray-400",children:[e.jsxs("div",{className:"flex justify-center flex-wrap gap-4 text-sm",children:[e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-indigo-600 rounded-full mr-2"}),"Mid value"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-amber-500 rounded-full mr-2"}),"Target"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-gray-700 rounded-full mr-2"}),"Visited"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-gray-400 rounded-full mr-2"}),"Not Visited"]})]}),z&&e.jsx(_.p,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},className:`font-semibold mt-2 ${C?"text-emerald-500":"text-red-500"}`,children:C?"Target found! Click Reset to try another search.":"Target not found in array. Click Reset to try again."})]})]})},xe=({id:t,x:n,y:s,isStart:m,isVisited:d,isCurrentlyVisiting:h,isInQueue:p,onClick:l,disabled:S})=>e.jsx(_.circle,{cx:n,cy:s,r:20,fill:m?"#6366F1":h?"#F59E0B":p?"#8B5CF6":d?"#10B981":"#4B5563",stroke:"#E5E7EB",strokeWidth:2,className:`cursor-pointer transition-all duration-300 ${S?"cursor-not-allowed opacity-50":"hover:stroke-indigo-400"}`,onClick:()=>!S&&l(t),initial:{scale:0},animate:{scale:1},whileHover:S?{}:{scale:1.1},whileTap:S?{}:{scale:.95}}),ye=({x1:t,y1:n,x2:s,y2:m,isActive:d})=>e.jsx(_.line,{x1:t,y1:n,x2:s,y2:m,stroke:d?"#6366F1":"#374151",strokeWidth:d?3:2,initial:{pathLength:0},animate:{pathLength:1},transition:{duration:.5}}),be=({onReset:t,onPlay:n,onPause:s,onStop:m,isPlaying:d,disabled:h,speed:p,onSpeedChange:l})=>e.jsxs("div",{className:"flex flex-col items-center space-y-4 mt-4",children:[e.jsxs("div",{className:"flex justify-center space-x-4",children:[e.jsx("button",{onClick:t,disabled:d,className:`px-4 py-2 bg-gray-700 text-white rounded transition-colors ${d?"opacity-50 cursor-not-allowed":"hover:bg-gray-600"}`,children:"Reset"}),e.jsx("button",{onClick:d?s:n,disabled:h,className:`px-4 py-2 bg-indigo-600 text-white rounded transition-colors ${h?"opacity-50 cursor-not-allowed":"hover:bg-indigo-500"}`,children:d?"Pause":"Play"}),e.jsx("button",{onClick:m,disabled:!d,className:`px-4 py-2 bg-red-600 text-white rounded transition-colors ${d?"hover:bg-red-500":"opacity-50 cursor-not-allowed"}`,children:"Stop"})]}),e.jsxs("div",{className:"flex items-center space-x-4 w-full max-w-md px-4",children:[e.jsx("span",{className:"text-gray-400 text-sm whitespace-nowrap",children:"Very Slow"}),e.jsx("input",{type:"range",min:"0.25",max:"2",step:"0.25",value:p,onChange:S=>l(Number(S.target.value)),className:"w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer",style:{background:`linear-gradient(to right, #6366F1 0%, #6366F1 ${(p-.25)/1.75*100}%, #374151 ${(p-.25)/1.75*100}%, #374151 100%)`}}),e.jsx("span",{className:"text-gray-400 text-sm whitespace-nowrap",children:"Fast"})]})]}),ve=()=>{const[t]=i.useState([{id:0,x:250,y:80,neighbors:[1,2]},{id:1,x:150,y:180,neighbors:[0,3,4]},{id:2,x:350,y:180,neighbors:[0,5]},{id:3,x:80,y:280,neighbors:[1,6]},{id:4,x:220,y:280,neighbors:[1,5,7]},{id:5,x:420,y:280,neighbors:[2,4,8]},{id:6,x:120,y:380,neighbors:[3,7]},{id:7,x:250,y:380,neighbors:[4,6,8]},{id:8,x:380,y:380,neighbors:[5,7]}]),[n]=i.useState(()=>{const r=new Set,f=[];return t.forEach(x=>{x.neighbors.forEach(g=>{const v=[x.id,g].sort().join("-");r.has(v)||(r.add(v),f.push({from:x.id,to:g}))})}),f}),[s,m]=i.useState(0),[d,h]=i.useState(new Set),[p,l]=i.useState(-1),[S,I]=i.useState([]),[C,j]=i.useState(new Set),[B,$]=i.useState(!1),[z,T]=i.useState(!1),[V,F]=i.useState(1),[K,D]=i.useState([]),q=i.useRef({current:!0}),E=i.useRef(null),c=()=>1e3/V,y=()=>new Promise(r=>setTimeout(r,c())),R=r=>{B||(m(r),a())},a=()=>{B||(q.current.current=!1,E.current=null,$(!1),T(!1),h(new Set),l(-1),I([]),j(new Set),D([]))},w=async()=>{if(E.current)return;q.current.current=!0,$(!0),T(!1);const r=new Set,f=[s],x=[];I([s]),E.current=(async()=>{for(;f.length>0&&q.current.current;){const g=f.shift();if(r.has(g))continue;if(l(g),I([...f]),await y(),!q.current.current)return;r.add(g),x.push(g),h(new Set(r)),D([...x]),l(-1);const v=t.find(u=>u.id===g);if(v){const u=v.neighbors.filter(P=>!r.has(P)&&!f.includes(P)),b=new Set;u.forEach(P=>{const k=[g,P].sort().join("-");b.add(k)}),j(b),f.push(...u),I([...f]),u.length>0&&await y()}if(j(new Set),!q.current.current)return}q.current.current&&(T(!0),$(!1),I([]))})(),E.current.then(()=>{E.current=null})},N=()=>{q.current.current=!1,$(!1),E.current=null},o=()=>{q.current.current=!1,$(!1)};return i.useEffect(()=>()=>{q.current.current=!1},[]),e.jsxs("div",{className:"w-full max-w-5xl mx-auto p-4",children:[e.jsx("div",{className:"bg-gray-900 rounded-lg p-6 mb-6",children:e.jsxs("svg",{width:"500",height:"500",className:"mx-auto block",children:[n.map((r,f)=>{const x=t.find(u=>u.id===r.from),g=t.find(u=>u.id===r.to);if(!x||!g)return null;const v=[r.from,r.to].sort().join("-");return e.jsx(ye,{x1:x.x,y1:x.y,x2:g.x,y2:g.y,isActive:C.has(v)},f)}),t.map(r=>e.jsx(xe,{id:r.id,x:r.x,y:r.y,isStart:r.id===s,isVisited:d.has(r.id),isCurrentlyVisiting:r.id===p,isInQueue:S.includes(r.id),onClick:R,disabled:B},r.id)),t.map(r=>e.jsx("text",{x:r.x,y:r.y+5,textAnchor:"middle",className:"fill-white text-sm font-semibold pointer-events-none",children:r.id},`label-${r.id}`))]})}),e.jsx(be,{onReset:a,onPlay:w,onPause:o,onStop:N,isPlaying:B,disabled:!1,speed:V,onSpeedChange:r=>{const f=Math.max(.25,Math.min(2,r));F(f)}}),e.jsxs("div",{className:"mt-6 text-center text-sm text-gray-400 space-y-3",children:[e.jsx("p",{className:"text-base",children:"Click any node to set it as the starting point for BFS"}),e.jsxs("div",{className:"flex justify-center flex-wrap gap-4 text-sm",children:[e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-indigo-600 rounded-full mr-2"}),"Start Node"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-amber-500 rounded-full mr-2"}),"Currently Visiting"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-purple-500 rounded-full mr-2"}),"In Queue"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-emerald-500 rounded-full mr-2"}),"Visited"]})]}),S.length>0&&e.jsxs(_.p,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},className:"text-purple-400",children:["Queue: [",S.join(", "),"]"]}),K.length>0&&e.jsxs(_.p,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},className:"text-emerald-400",children:["Traversal Order: ",K.join(" → ")]}),z&&e.jsx(_.p,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},className:"text-emerald-500 font-semibold",children:"BFS traversal complete! Click any node to start from a different position."})]})]})},we=({id:t,x:n,y:s,isStart:m,isVisited:d,isCurrentlyVisiting:h,isInStack:p,onClick:l,disabled:S})=>e.jsx(_.circle,{cx:n,cy:s,r:20,fill:m?"#6366F1":h?"#F59E0B":p?"#8B5CF6":d?"#10B981":"#4B5563",stroke:"#E5E7EB",strokeWidth:2,className:`cursor-pointer transition-all duration-300 ${S?"cursor-not-allowed opacity-50":"hover:stroke-indigo-400"}`,onClick:()=>!S&&l(t),initial:{scale:0},animate:{scale:1},whileHover:S?{}:{scale:1.1},whileTap:S?{}:{scale:.95}}),je=({x1:t,y1:n,x2:s,y2:m,isActive:d})=>e.jsx(_.line,{x1:t,y1:n,x2:s,y2:m,stroke:d?"#6366F1":"#374151",strokeWidth:d?3:2,initial:{pathLength:0},animate:{pathLength:1},transition:{duration:.5}}),Ne=({onReset:t,onPlay:n,onPause:s,onStop:m,isPlaying:d,disabled:h,speed:p,onSpeedChange:l})=>e.jsxs("div",{className:"flex flex-col items-center space-y-4 mt-4",children:[e.jsxs("div",{className:"flex justify-center space-x-4",children:[e.jsx("button",{onClick:t,disabled:d,className:`px-4 py-2 bg-gray-700 text-white rounded transition-colors ${d?"opacity-50 cursor-not-allowed":"hover:bg-gray-600"}`,children:"Reset"}),e.jsx("button",{onClick:d?s:n,disabled:h,className:`px-4 py-2 bg-indigo-600 text-white rounded transition-colors ${h?"opacity-50 cursor-not-allowed":"hover:bg-indigo-500"}`,children:d?"Pause":"Play"}),e.jsx("button",{onClick:m,disabled:!d,className:`px-4 py-2 bg-red-600 text-white rounded transition-colors ${d?"hover:bg-red-500":"opacity-50 cursor-not-allowed"}`,children:"Stop"})]}),e.jsxs("div",{className:"flex items-center space-x-4 w-full max-w-md px-4",children:[e.jsx("span",{className:"text-gray-400 text-sm whitespace-nowrap",children:"Very Slow"}),e.jsx("input",{type:"range",min:"0.25",max:"2",step:"0.25",value:p,onChange:S=>l(Number(S.target.value)),className:"w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer",style:{background:`linear-gradient(to right, #6366F1 0%, #6366F1 ${(p-.25)/1.75*100}%, #374151 ${(p-.25)/1.75*100}%, #374151 100%)`}}),e.jsx("span",{className:"text-gray-400 text-sm whitespace-nowrap",children:"Fast"})]})]}),Y=()=>{const[t]=i.useState([{id:0,x:250,y:80,neighbors:[1,2]},{id:1,x:150,y:180,neighbors:[0,3,4]},{id:2,x:350,y:180,neighbors:[0,5]},{id:3,x:80,y:280,neighbors:[1,6]},{id:4,x:220,y:280,neighbors:[1,5,7]},{id:5,x:420,y:280,neighbors:[2,4,8]},{id:6,x:120,y:380,neighbors:[3,7]},{id:7,x:250,y:380,neighbors:[4,6,8]},{id:8,x:380,y:380,neighbors:[5,7]}]),[n]=i.useState(()=>{const r=new Set,f=[];return t.forEach(x=>{x.neighbors.forEach(g=>{const v=[x.id,g].sort().join("-");r.has(v)||(r.add(v),f.push({from:x.id,to:g}))})}),f}),[s,m]=i.useState(0),[d,h]=i.useState(new Set),[p,l]=i.useState(-1),[S,I]=i.useState([]),[C,j]=i.useState(new Set),[B,$]=i.useState(!1),[z,T]=i.useState(!1),[V,F]=i.useState(1),[K,D]=i.useState([]),q=i.useRef({current:!0}),E=i.useRef(null),c=()=>1e3/V,y=()=>new Promise(r=>setTimeout(r,c())),R=r=>{B||(m(r),a())},a=()=>{B||(q.current.current=!1,E.current=null,$(!1),T(!1),h(new Set),l(-1),I([]),j(new Set),D([]))},w=async()=>{if(E.current)return;q.current.current=!0,$(!0),T(!1);const r=new Set,f=[s],x=[];I([s]),E.current=(async()=>{for(;f.length>0&&q.current.current;){const g=f.pop();if(r.has(g))continue;if(l(g),I([...f]),await y(),!q.current.current)return;r.add(g),x.push(g),h(new Set(r)),D([...x]),l(-1);const v=t.find(u=>u.id===g);if(v){const u=v.neighbors.filter(P=>!r.has(P)).reverse(),b=new Set;u.forEach(P=>{const k=[g,P].sort().join("-");b.add(k)}),j(b),f.push(...u),I([...f]),u.length>0&&await y()}if(j(new Set),!q.current.current)return}q.current.current&&(T(!0),$(!1),I([]))})(),E.current.then(()=>{E.current=null})},N=()=>{q.current.current=!1,$(!1),E.current=null},o=()=>{q.current.current=!1,$(!1)};return i.useEffect(()=>()=>{q.current.current=!1},[]),e.jsxs("div",{className:"w-full max-w-5xl mx-auto p-4",children:[e.jsx("div",{className:"bg-gray-900 rounded-lg p-6 mb-6",children:e.jsxs("svg",{width:"500",height:"500",className:"mx-auto block",children:[n.map((r,f)=>{const x=t.find(u=>u.id===r.from),g=t.find(u=>u.id===r.to);if(!x||!g)return null;const v=[r.from,r.to].sort().join("-");return e.jsx(je,{x1:x.x,y1:x.y,x2:g.x,y2:g.y,isActive:C.has(v)},f)}),t.map(r=>e.jsx(we,{id:r.id,x:r.x,y:r.y,isStart:r.id===s,isVisited:d.has(r.id),isCurrentlyVisiting:r.id===p,isInStack:S.includes(r.id),onClick:R,disabled:B},r.id)),t.map(r=>e.jsx("text",{x:r.x,y:r.y+5,textAnchor:"middle",className:"fill-white text-sm font-semibold pointer-events-none",children:r.id},`label-${r.id}`))]})}),e.jsx(Ne,{onReset:a,onPlay:w,onPause:o,onStop:N,isPlaying:B,disabled:!1,speed:V,onSpeedChange:r=>{const f=Math.max(.25,Math.min(2,r));F(f)}}),e.jsxs("div",{className:"mt-6 text-center text-sm text-gray-400 space-y-3",children:[e.jsx("p",{className:"text-base",children:"Click any node to set it as the starting point for DFS"}),e.jsxs("div",{className:"flex justify-center flex-wrap gap-4 text-sm",children:[e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-indigo-600 rounded-full mr-2"}),"Start Node"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-amber-500 rounded-full mr-2"}),"Currently Visiting"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-purple-500 rounded-full mr-2"}),"In Stack"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-emerald-500 rounded-full mr-2"}),"Visited"]})]}),S.length>0&&e.jsxs(_.p,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},className:"text-purple-400",children:["Stack: [",S.join(", "),"]"]}),K.length>0&&e.jsxs(_.p,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},className:"text-emerald-400",children:["Traversal Order: ",K.join(" → ")]}),z&&e.jsx(_.p,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},className:"text-emerald-500 font-semibold",children:"DFS traversal complete! Click any node to start from a different position."})]})]})},Se=({node:t,position:n,isActive:s,isHighlighted:m,isSelected:d,onClick:h})=>e.jsxs(_.g,{onClick:h,initial:{opacity:0,scale:0},animate:{opacity:1,scale:1},exit:{opacity:0,scale:0},whileHover:{scale:1.05},className:`cursor-pointer ${h?"hover:opacity-80":""}`,transition:{type:"spring",stiffness:300,damping:25},children:[e.jsx(_.rect,{x:n.x,y:n.y,width:70,height:60,rx:5,fill:d?"#10B981":s?"#F59E0B":m?"#8B5CF6":"#6366F1",stroke:d?"#34D399":s||m?"#ffffff":"#E5E7EB",strokeWidth:d?3:2}),e.jsx(_.rect,{x:n.x,y:n.y,width:35,height:60,rx:5,fill:s?"#F59E0B":m?"#8B5CF6":"#6366F1",stroke:s||m?"#ffffff":"#E5E7EB",strokeWidth:2}),e.jsx("text",{x:n.x+17.5,y:n.y+35,textAnchor:"middle",dominantBaseline:"middle",className:"fill-white text-base font-semibold",children:t.value}),e.jsx("line",{x1:n.x+35,y1:n.y,x2:n.x+35,y2:n.y+60,stroke:s||m?"#ffffff":"#E5E7EB",strokeWidth:2}),t.next!==null&&e.jsx("text",{x:n.x+52.5,y:n.y+32,textAnchor:"middle",dominantBaseline:"middle",className:"fill-white text-xl",children:"→"}),t.next===null&&e.jsx("text",{x:n.x+52.5,y:n.y+32,textAnchor:"middle",dominantBaseline:"middle",className:"fill-white text-sm font-mono",children:"NULL"})]}),ke=({startX:t,startY:n,endX:s,endY:m,isActive:d})=>e.jsx(_.path,{d:`M${t},${n} C${t+40},${n} ${s-40},${m} ${s},${m}`,stroke:d?"#F59E0B":"#4B5563",strokeWidth:d?3:2,fill:"none",markerEnd:d?"url(#activearrowhead)":"url(#arrowhead)",initial:{pathLength:0,opacity:0},animate:{pathLength:1,opacity:1},exit:{pathLength:0,opacity:0},transition:{duration:.4}}),Ce=({onReset:t,onInsert:n,onDelete:s,onTraverse:m,onValueChange:d,inputValue:h,isPlaying:p,disabled:l,speed:S,onSpeedChange:I})=>e.jsxs("div",{className:"flex flex-col items-center space-y-4 mt-4",children:[e.jsxs("div",{className:"flex items-center space-x-4 mb-2",children:[e.jsx("input",{type:"number",min:"1",max:"99",value:h,onChange:C=>d(Math.min(99,Math.max(1,parseInt(C.target.value)||1))),disabled:p,className:"w-16 px-3 py-2 bg-gray-800 text-white border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"}),e.jsx("button",{onClick:n,disabled:l||p,className:`px-4 py-2 bg-green-600 text-white rounded transition-colors ${l||p?"opacity-50 cursor-not-allowed":"hover:bg-green-500"}`,children:"Insert"}),"      ",e.jsx("button",{onClick:s,disabled:l||p,className:`px-4 py-2 bg-red-600 text-white rounded transition-colors ${l||p?"opacity-50 cursor-not-allowed":"hover:bg-red-500"}`,children:"Delete"}),e.jsx("button",{onClick:m,disabled:l||p,className:`px-4 py-2 bg-indigo-600 text-white rounded transition-colors ${l||p?"opacity-50 cursor-not-allowed":"hover:bg-indigo-500"}`,children:"Traverse"})]}),e.jsx("div",{className:"flex space-x-4",children:e.jsx("button",{onClick:t,disabled:p,className:`px-4 py-2 bg-gray-700 text-white rounded transition-colors ${p?"opacity-50 cursor-not-allowed":"hover:bg-gray-600"}`,children:"Reset"})}),e.jsxs("div",{className:"flex items-center space-x-4 w-full max-w-md px-4",children:[e.jsx("span",{className:"text-gray-400 text-sm whitespace-nowrap",children:"Very Slow"}),e.jsx("input",{type:"range",min:"0.25",max:"2",step:"0.25",value:S,onChange:C=>I(Number(C.target.value)),className:"w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer",style:{background:`linear-gradient(to right, #6366F1 0%, #6366F1 ${(S-.25)/1.75*100}%, #374151 ${(S-.25)/1.75*100}%, #374151 100%)`}}),e.jsx("span",{className:"text-gray-400 text-sm whitespace-nowrap",children:"Fast"})]})]}),Le=({text:t,type:n})=>{const s=n==="success"?"bg-green-500/20 border-green-500/30":n==="error"?"bg-red-500/20 border-red-500/30":"bg-blue-500/20 border-blue-500/30",m=n==="success"?"text-green-400":n==="error"?"text-red-400":"text-blue-400";return e.jsx(_.div,{className:`${s} ${m} py-2 px-4 rounded-md border text-center`,initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},children:t})},Z=()=>{const[t,n]=i.useState([{id:1,value:10,next:2},{id:2,value:20,next:3},{id:3,value:30,next:4},{id:4,value:40,next:null}]),[s,m]=i.useState(1),[d,h]=i.useState(50),[p,l]=i.useState(null),[S,I]=i.useState(null),[C,j]=i.useState(new Set),[B,$]=i.useState(null),[z,T]=i.useState(!1),[V,F]=i.useState(null),[K,D]=i.useState(1),[q,E]=i.useState(5),c=i.useRef(!0),y=i.useRef(null),R=u=>({x:150+u*120,y:140}),a=u=>t.find(b=>b.id===u),w=u=>t.findIndex(b=>b.id===u),N=()=>1e3/K,o=()=>new Promise(u=>setTimeout(u,N())),r=()=>{z||(c.current=!1,y.current=null,n([{id:1,value:10,next:2},{id:2,value:20,next:3},{id:3,value:30,next:4},{id:4,value:40,next:null}]),m(1),l(null),I(null),j(new Set),$(null),F(null),E(5),h(50))},f=async()=>{if(y.current||t.length>=8)return;if(t.length>=8){F({text:"Linked list is at maximum capacity (8 nodes)",type:"error"});return}c.current=!0,T(!0),F({text:"Inserting a new node...",type:"info"});const u=q;E(b=>b+1),y.current=(async()=>{if(l(s),await o(),!c.current)return;let b=s,P=a(b);for(;P&&P.next!==null&&c.current;){const L=P.next;if($([b,L]),await o(),!c.current||(l(L),$(null),await o(),!c.current))return;b=L,P=a(b)}if(!c.current)return;const k={id:u,value:d,next:null};j(new Set([b])),await o(),c.current&&(n(L=>{const A=[...L],H=A.findIndex(M=>M.id===b);return H!==-1&&(A[H]={...A[H],next:u}),[...A,k]}),$([b,u]),await o(),c.current&&(j(new Set([u])),l(u),$(null),await o(),c.current&&(l(null),j(new Set),F({text:`Node with value ${d} inserted successfully!`,type:"success"}),h(L=>(L+10)%100||10),T(!1))))})(),y.current.then(()=>{y.current=null})},x=async()=>{if(y.current||t.length<=1)return;if(!S){F({text:"Please select a node to delete by clicking on it",type:"info"});return}c.current=!0,T(!0),F({text:"Deleting the selected node...",type:"info"});const u=S,b=a(u);if(!b){T(!1),F({text:"Error: Could not find selected node",type:"error"});return}const P=b.value;y.current=(async()=>{var k,L,A,H;if(l(u),await o(),!!c.current){if(t.length===1){if(j(new Set([u])),await o(),!c.current)return;n([]),m(-1),F({text:"Linked list is now empty",type:"info"}),l(null),j(new Set),I(null),T(!1);return}if(u===s){if(j(new Set([s])),await o(),!c.current)return;const M=(k=a(s))==null?void 0:k.next;if(M!=null){if($([s,M]),await o(),!c.current)return;m(M),l(M),n(W=>W.filter(U=>U.id!==u)),j(new Set),$(null),await o()}}else{const M=(L=t.find(W=>W.next===u))==null?void 0:L.id;if(M){if(l(s),await o(),!c.current)return;let W=s;for(;W!==M&&((A=a(W))!=null&&A.next);){const O=(H=a(W))==null?void 0:H.next;if(O){if($([W,O]),await o(),!c.current||(l(O),$(null),await o(),!c.current))return;W=O}else break}if(j(new Set([M])),await o(),!c.current||($([M,u]),await o(),!c.current))return;const U=b.next;if(n(O=>O.map(Q=>Q.id===M?{...Q,next:U}:Q)),U!==null&&($([M,U]),await o(),!c.current))return;n(O=>O.filter(Q=>Q.id!==u)),$(null),await o()}}c.current&&(l(null),j(new Set),I(null),F({text:`Node with value ${P} deleted successfully!`,type:"success"}),T(!1))}})(),y.current.then(()=>{y.current=null})},g=async()=>{y.current||t.length===0||(c.current=!0,T(!0),F({text:"Traversing the linked list...",type:"info"}),y.current=(async()=>{var k,L;l(s);const u=[((k=a(s))==null?void 0:k.value)||0];if(await o(),!c.current)return;let b=s,P=a(b);for(;P&&P.next!==null&&c.current;){const A=P.next;if($([b,A]),await o(),!c.current||(l(A),$(null),u.push(((L=a(A))==null?void 0:L.value)||0),await o(),!c.current))return;b=A,P=a(b)}l(null),F({text:`Traversal complete: ${u.join(" → ")}`,type:"success"}),T(!1)})(),y.current.then(()=>{y.current=null}))};i.useEffect(()=>()=>{c.current=!1},[]);const v=Math.max(800,t.length*120+240);return e.jsxs("div",{className:"w-full max-w-5xl mx-auto p-4",children:[e.jsx("div",{className:"bg-gradient-to-b from-gray-900 to-gray-800 rounded-xl p-6 mb-6 min-h-[500px] border border-gray-700/50 shadow-xl",children:e.jsxs("svg",{width:"100%",height:"300",viewBox:`0 0 ${v} 300`,className:"mx-auto block",preserveAspectRatio:"xMidYMid meet",children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"arrowhead",markerWidth:"12",markerHeight:"9",refX:"10",refY:"4.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 12 4.5, 0 9",fill:"#4B5563",stroke:"#4B5563",strokeWidth:"1"})}),e.jsx("marker",{id:"activearrowhead",markerWidth:"14",markerHeight:"10",refX:"12",refY:"5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 14 5, 0 10",fill:"#F59E0B",stroke:"#FFFFFF",strokeWidth:"1"})}),e.jsx("marker",{id:"headarrowhead",markerWidth:"14",markerHeight:"10",refX:"12",refY:"5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 14 5, 0 10",fill:"#818CF8",stroke:"#FFFFFF",strokeWidth:"1"})}),e.jsxs("linearGradient",{id:"headArrowGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#6366F1"}),e.jsx("stop",{offset:"100%",stopColor:"#818CF8"})]}),e.jsxs("filter",{id:"arrowGlow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[e.jsx("feGaussianBlur",{stdDeviation:"1.5",result:"blur"}),e.jsx("feColorMatrix",{in:"blur",type:"matrix",values:"0 0 0 0 1 0 0 0 0 0.6 0 0 0 0 0 0 0 0 0.7 0",result:"glow"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"glow"}),e.jsx("feMergeNode",{in:"SourceGraphic"})]})]}),e.jsxs("radialGradient",{id:"ambientLight",cx:"50%",cy:"50%",r:"75%",children:[e.jsx("stop",{offset:"0%",stopColor:"rgba(255,255,255,0.1)"}),e.jsx("stop",{offset:"100%",stopColor:"rgba(255,255,255,0)"})]})]}),e.jsx("circle",{cx:v/2,cy:"150",r:"200",fill:"url(#ambientLight)",opacity:"0.7"}),e.jsxs(_.g,{initial:{opacity:0,x:-10},animate:{opacity:1,x:0},transition:{delay:.2,duration:.5},children:["            ",e.jsx("rect",{x:"15",y:"120",width:"75",height:"40",rx:"6",fill:"rgba(99, 102, 241, 0.3)",stroke:"rgba(129, 140, 248, 0.8)",strokeWidth:"2",filter:"drop-shadow(0px 2px 4px rgba(0,0,0,0.3))"}),e.jsx("text",{x:"52.5",y:"140",textAnchor:"middle",dominantBaseline:"middle",className:"fill-white text-base font-bold",filter:"drop-shadow(0px 1px 2px rgba(0,0,0,0.5))",children:"HEAD"}),e.jsx(_.path,{d:`M90,140 C${(R(0).x-90)*.3+90},140 ${(R(0).x-90)*.7+90},140 ${R(0).x-15},140`,stroke:"url(#headArrowGradient)",strokeWidth:3,fill:"none",strokeLinecap:"round",markerEnd:"url(#headarrowhead)",initial:{pathLength:0,opacity:0},animate:{pathLength:1,opacity:1},transition:{duration:.6,delay:.3}}),e.jsxs("circle",{cx:"52.5",cy:"140",r:"35",stroke:"#6366F1",strokeWidth:"2",fill:"none",opacity:"0.5",children:[e.jsx("animate",{attributeName:"r",values:"35;40;35",dur:"2.5s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"opacity",values:"0.5;0.2;0.5",dur:"2.5s",repeatCount:"indefinite"})]})]}),e.jsx(G,{children:t.map((u,b)=>{if(u.next!==null){const P=a(u.next);if(P){const k=w(P.id),L=B&&B[0]===u.id&&B[1]===P.id;return e.jsx(ke,{startX:R(b).x+70,startY:R(b).y+30,endX:R(k).x,endY:R(k).y+30,isActive:!!L},`arrow-${u.id}-${P.id}`)}}return null})}),e.jsx(G,{children:t.map((u,b)=>e.jsx(Se,{node:u,position:R(b),isActive:p===u.id,isHighlighted:C.has(u.id),isSelected:S===u.id,onClick:()=>!z&&I(u.id)},`node-${u.id}`))})]})}),e.jsx(Ce,{onReset:r,onInsert:f,onDelete:x,onTraverse:g,onValueChange:h,inputValue:d,isPlaying:z,disabled:t.length===0,speed:K,onSpeedChange:u=>{const b=Math.max(.25,Math.min(2,u));D(b)}}),!z&&!S&&t.length>0&&e.jsx("div",{className:"mt-4 text-center",children:e.jsxs("p",{className:"text-sm text-blue-400",children:[e.jsx("span",{className:"inline-block animate-pulse mr-1",children:"💡"}),"Click on a node to select it for deletion"]})}),e.jsxs("div",{className:"mt-6 text-center text-sm text-gray-400 space-y-3",children:[e.jsxs("div",{className:"flex justify-center flex-wrap gap-4 text-sm",children:[e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-indigo-600 rounded-full mr-2"}),"Normal Node"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-amber-500 rounded-full mr-2"}),"Active Node"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-emerald-500 rounded-full mr-2"}),"Selected Node (For Deletion)"]})]}),e.jsx(G,{mode:"wait",children:V&&e.jsx(_.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0},transition:{duration:.3},children:e.jsx(Le,{text:V.text,type:V.type})},V.text)})]})]})},Ae=({value:t,height:n,isComparing:s,isSorted:m,isMerging:d})=>e.jsxs(_.div,{layout:!0,initial:{opacity:0,height:0},animate:{opacity:1,height:n,backgroundColor:d?"#8B5CF6":s?"#F59E0B":m?"#10B981":"#4B5563"},transition:{type:"spring",stiffness:300,damping:25},className:"w-5 rounded-t-md mx-0.5 flex items-end justify-center relative group",children:[e.jsx("span",{className:"text-white text-[9px] mb-1 opacity-0 group-hover:opacity-100 absolute -top-6 bg-gray-800 px-1 py-0.5 rounded",children:t}),e.jsx("span",{className:"text-white text-[8px] mb-1",children:t})]}),Ie=({onReset:t,onPlay:n,onPause:s,onStop:m,isPlaying:d,disabled:h,speed:p,onSpeedChange:l})=>e.jsxs("div",{className:"flex flex-col items-center space-y-4",children:[e.jsxs("div",{className:"flex space-x-4",children:[e.jsx("button",{onClick:t,disabled:h,className:`px-4 py-2 bg-gray-700 text-white rounded ${h?"opacity-50 cursor-not-allowed":"hover:bg-gray-600"}`,children:"Reset"}),d?e.jsx("button",{onClick:s,disabled:h,className:`px-4 py-2 bg-amber-600 text-white rounded ${h?"opacity-50 cursor-not-allowed":"hover:bg-amber-500"}`,children:"Pause"}):e.jsx("button",{onClick:n,disabled:h,className:`px-4 py-2 bg-green-600 text-white rounded ${h?"opacity-50 cursor-not-allowed":"hover:bg-green-500"}`,children:"Play"}),e.jsx("button",{onClick:m,disabled:h,className:`px-4 py-2 bg-red-600 text-white rounded ${h?"opacity-50 cursor-not-allowed":"hover:bg-red-500"}`,children:"Stop"})]}),e.jsxs("div",{className:"flex items-center space-x-4 w-full max-w-md px-4",children:[e.jsx("span",{className:"text-gray-400 text-sm",children:"Slow"}),e.jsx("input",{type:"range",min:"0.25",max:"2",step:"0.25",value:p,onChange:S=>l(Number(S.target.value)),className:"w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer",style:{background:`linear-gradient(to right, #6366F1 0%, #6366F1 ${(p-.25)/1.75*100}%, #374151 ${(p-.25)/1.75*100}%, #374151 100%)`}}),e.jsx("span",{className:"text-gray-400 text-sm",children:"Fast"})]})]}),Me=()=>{const[t,n]=i.useState([]),[s,m]=i.useState([]),[d,h]=i.useState(-1),[p,l]=i.useState(!1),[S,I]=i.useState(!1),[C,j]=i.useState([]),[B,$]=i.useState([]),[z,T]=i.useState(new Set),[V,F]=i.useState(1),K=i.useRef(!0),D=i.useRef(null),q=100,E=16,c=i.useCallback(()=>{const x=Array.from({length:E},(g,v)=>{const u=Math.floor(v/E*(q*.8)),b=Math.floor(Math.random()*(q/4));return Math.max(10,Math.min(q*.8,u+b))});for(let g=x.length-1;g>0;g--){const v=Math.floor(Math.random()*(g+1));[x[g],x[v]]=[x[v],x[g]]}return n(x),x},[E]),y=()=>{clearInterval(D.current),D.current=null,l(!1),I(!1),h(-1),j([]),$([]),T(new Set),c(),m([]),K.current=!0},R=x=>{const g=[],v=x.slice();return a(x,0,x.length-1,v,g),g},a=(x,g,v,u,b)=>{if(g===v)return;const P=Math.floor((g+v)/2);a(u,g,P,x,b),a(u,P+1,v,x,b),w(x,g,P,v,u,b)},w=(x,g,v,u,b,P)=>{let k=g,L=g,A=v+1;for(P.push({type:"merge-range",range:[g,u]});L<=v&&A<=u;)P.push({type:"compare",indices:[L,A]}),b[L]<=b[A]?(P.push({type:"overwrite",index:k,value:b[L],sorted:k===u&&L===v&&A===u}),x[k++]=b[L++]):(P.push({type:"overwrite",index:k,value:b[A],sorted:k===u&&L===v&&A===u}),x[k++]=b[A++]);for(;L<=v;)P.push({type:"compare",indices:[L,L]}),P.push({type:"overwrite",index:k,value:b[L],sorted:k===u}),x[k++]=b[L++];for(;A<=u;)P.push({type:"compare",indices:[A,A]}),P.push({type:"overwrite",index:k,value:b[A],sorted:k===u}),x[k++]=b[A++];g===0&&u===x.length-1&&P.push({type:"mark-sorted",range:[g,u]}),P.push({type:"end-merge"})},N=i.useCallback(()=>{if(!s.length||d>=s.length){y();const x=c(),g=R(x.slice());m(g);return}l(!0),I(!0),D.current=setInterval(()=>{if(!K.current){clearInterval(D.current),D.current=null,l(!1);return}h(x=>{const g=x+1;if(g>=s.length)return clearInterval(D.current),D.current=null,l(!1),I(!1),T(new Set(Array.from({length:t.length},(u,b)=>b))),x;const v=s[g];switch(v.type){case"compare":j(v.indices);break;case"overwrite":n(u=>{const b=[...u];return b[v.index]=v.value,b}),v.sorted&&T(u=>{const b=new Set(u);return b.add(v.index),b});break;case"merge-range":$(Array.from({length:v.range[1]-v.range[0]+1},(u,b)=>b+v.range[0]));break;case"end-merge":$([]);break;case"mark-sorted":T(new Set(Array.from({length:v.range[1]-v.range[0]+1},(u,b)=>b+v.range[0])));break}return g})},800/(V*3))},[s,d,t.length,c,V]),o=()=>{l(!1),clearInterval(D.current),D.current=null},r=()=>{clearInterval(D.current),D.current=null,l(!1),I(!1),h(-1),j([]),$([]),T(new Set)};i.useEffect(()=>(y(),()=>{clearInterval(D.current),K.current=!1}),[]);const f=x=>`${x/q*200}px`;return e.jsxs("div",{className:"w-full max-w-5xl mx-auto p-4",children:[e.jsxs("div",{className:"bg-gradient-to-b from-gray-900 to-gray-800 rounded-xl p-6 mb-6 min-h-[400px] border border-gray-700/50 shadow-xl",children:[e.jsx("div",{className:"flex justify-center items-end h-64 mb-8 overflow-x-auto py-2",children:e.jsx("div",{className:"flex justify-center items-end min-w-full",children:e.jsx(G,{children:t.map((x,g)=>e.jsx(Ae,{value:x,height:f(x),isComparing:C.includes(g),isSorted:z.has(g),isMerging:B.includes(g)},`${g}-${x}`))})})}),e.jsx("div",{className:"mt-10",children:e.jsx(Ie,{onReset:y,onPlay:N,onPause:o,onStop:r,isPlaying:p,disabled:S&&!p,speed:V,onSpeedChange:x=>{const g=Math.max(.25,Math.min(2,x));F(g),p&&(o(),setTimeout(()=>N(),0))}})})]}),e.jsxs("div",{className:"flex justify-center flex-wrap gap-4 text-sm text-gray-400",children:[e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-gray-600 rounded-full mr-2"}),"Unsorted"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-amber-500 rounded-full mr-2"}),"Comparing"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-purple-500 rounded-full mr-2"}),"Merging"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-emerald-500 rounded-full mr-2"}),"Sorted"]})]})]})},$e=()=>{const[t]=i.useState(7),[n,s]=i.useState(Array(t).fill(null).map(()=>({key:"",value:"",collisions:[]}))),[m,d]=i.useState(""),[h,p]=i.useState(""),[l,S]=i.useState(""),[I,C]=i.useState(null),[j,B]=i.useState(null),[$,z]=i.useState(""),[T,V]=i.useState("info"),F=i.useCallback(c=>{let y=0;for(let R=0;R<c.length;R++)y=(y+c.charCodeAt(R))%t;return y},[t]),K=()=>{if(!m||!h){E("Please enter both key and value","error");return}const c=F(m);B(c);const y=[...n];if(!y[c].key)y[c]={key:m,value:h,collisions:[]},s(y),E(`Inserted "${m}: ${h}" at index ${c}`,"success");else if(y[c].key===m)y[c].value=h,s(y),E(`Updated "${m}" with value "${h}" at index ${c}`,"success");else{const R=y[c].collisions.findIndex(a=>a.key===m);R>=0?(y[c].collisions[R].value=h,E(`Updated "${m}" with value "${h}" in collision chain at index ${c}`,"success")):(y[c].collisions.push({key:m,value:h}),E(`Added "${m}: ${h}" to collision chain at index ${c}`,"success")),s(y)}d(""),p(""),setTimeout(()=>B(null),1500)},D=()=>{if(!l){E("Please enter a key to search","error");return}const c=F(l);if(B(c),!n[c].key)C(null),E(`Key "${l}" not found`,"error");else if(n[c].key===l)C(n[c].value),E(`Found "${l}" with value "${n[c].value}" at index ${c}`,"success");else{const y=n[c].collisions.find(R=>R.key===l);y?(C(y.value),E(`Found "${l}" with value "${y.value}" in collision chain at index ${c}`,"success")):(C(null),E(`Key "${l}" not found`,"error"))}setTimeout(()=>B(null),1500)},q=()=>{if(!l){E("Please enter a key to delete","error");return}const c=F(l);B(c);const y=[...n];if(!y[c].key)E(`Key "${l}" not found`,"error");else if(y[c].key===l){if(y[c].collisions.length>0){const R=y[c].collisions.shift();y[c]={key:R.key,value:R.value,collisions:y[c].collisions}}else y[c]={key:"",value:"",collisions:[]};s(y),E(`Deleted key "${l}" from index ${c}`,"success")}else{const R=y[c].collisions.findIndex(a=>a.key===l);R>=0?(y[c].collisions.splice(R,1),s(y),E(`Deleted key "${l}" from collision chain at index ${c}`,"success")):E(`Key "${l}" not found`,"error")}S(""),C(null),setTimeout(()=>B(null),1500)},E=(c,y)=>{z(c),V(y),setTimeout(()=>z(""),3e3)};return e.jsxs("div",{className:"w-full max-w-5xl mx-auto p-4",children:[e.jsxs("div",{className:"bg-gradient-to-b from-gray-900 to-gray-800 rounded-xl p-6 mb-6 border border-gray-700/50 shadow-xl",children:[e.jsxs("div",{className:"mb-6",children:[e.jsx("h3",{className:"text-lg font-medium text-white mb-4",children:"Hash Table Operations"}),e.jsxs("div",{className:"mb-6 bg-gray-800/50 p-4 rounded-md",children:[e.jsx("h4",{className:"text-md font-medium text-gray-300 mb-3",children:"Insert / Update"}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("input",{type:"text",value:m,onChange:c=>d(c.target.value),placeholder:"Key",className:"bg-gray-700 text-white px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"}),e.jsx("input",{type:"text",value:h,onChange:c=>p(c.target.value),placeholder:"Value",className:"bg-gray-700 text-white px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"}),e.jsx("button",{onClick:K,className:"bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-md transition-colors",children:"Insert"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 p-4 rounded-md",children:[e.jsx("h4",{className:"text-md font-medium text-gray-300 mb-3",children:"Lookup / Delete"}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("input",{type:"text",value:l,onChange:c=>S(c.target.value),placeholder:"Key",className:"bg-gray-700 text-white px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"}),e.jsx("button",{onClick:D,className:"bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-md transition-colors",children:"Lookup"}),e.jsx("button",{onClick:q,className:"bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-md transition-colors",children:"Delete"})]}),I!==null&&e.jsxs("div",{className:"mt-3 bg-gray-700/50 p-3 rounded-md text-emerald-300",children:["Found value: ",e.jsx("span",{className:"font-mono",children:I})]})]}),e.jsx(G,{children:$&&e.jsx(_.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0},className:`mt-4 p-3 rounded-md text-sm ${T==="success"?"bg-green-900/30 text-green-300 border border-green-700/30":T==="error"?"bg-red-900/30 text-red-300 border border-red-700/30":"bg-blue-900/30 text-blue-300 border border-blue-700/30"}`,children:$})})]}),e.jsxs("div",{className:"mt-8",children:[e.jsx("h3",{className:"text-lg font-medium text-white mb-4",children:"Hash Table Visualization"}),e.jsx("div",{className:"grid gap-3",children:n.map((c,y)=>e.jsxs(_.div,{className:`p-4 rounded-md ${j===y?"bg-indigo-900/70 border-2 border-indigo-500":"bg-gray-800/70 border border-gray-700/50"}`,animate:j===y?{scale:[1,1.03,1],transition:{duration:.5}}:{},children:[e.jsxs("div",{className:"flex justify-between items-start",children:[e.jsxs("span",{className:"text-gray-400 font-mono text-sm",children:["Index ",y]}),e.jsxs("span",{className:"text-gray-500 text-xs",children:["hash = ",y]})]}),e.jsx("div",{className:`mt-2 p-3 rounded ${c.key?"bg-gray-700/60":"bg-gray-700/20 border border-dashed border-gray-700/50"}`,children:c.key?e.jsxs("div",{className:"flex justify-between",children:[e.jsxs("span",{className:"text-indigo-400 font-medium",children:[c.key,":"]}),e.jsx("span",{className:"text-white font-mono",children:c.value})]}):e.jsx("span",{className:"text-gray-500 text-sm",children:"Empty Slot"})}),c.collisions.length>0&&e.jsxs("div",{className:"mt-2 ml-4 border-l-2 border-indigo-500/30 pl-3",children:[e.jsx("div",{className:"text-xs text-indigo-400 mb-1",children:"Collision chain:"}),c.collisions.map((R,a)=>e.jsx("div",{className:"mt-1 p-2 bg-indigo-900/30 rounded border border-indigo-700/30",children:e.jsxs("div",{className:"flex justify-between",children:[e.jsxs("span",{className:"text-indigo-300 font-medium",children:[R.key,":"]}),e.jsx("span",{className:"text-gray-300 font-mono",children:R.value})]})},a))]})]},y))})]})]}),e.jsxs("div",{className:"flex justify-center flex-wrap gap-4 text-sm text-gray-400",children:[e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-gray-700/20 rounded-md border border-dashed border-gray-700/50 mr-2"}),"Empty Slot"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-gray-700/60 rounded-md mr-2"}),"Occupied Slot"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-indigo-900/30 rounded-md border border-indigo-700/30 mr-2"}),"Collision Entry"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-indigo-900/70 rounded-md border-2 border-indigo-500 mr-2"}),"Active Operation"]})]})]})},Fe=({value:t,height:n,isComparing:s,isSorted:m,isHeapified:d,isRoot:h,isSwapping:p})=>e.jsxs(_.div,{layout:!0,initial:{opacity:0,height:0},animate:{opacity:1,height:n,backgroundColor:p?"#EC4899":h?"#F97316":s?"#F59E0B":m?"#10B981":d?"#8B5CF6":"#4B5563"},transition:{type:"spring",stiffness:300,damping:25},className:"w-9 rounded-t-md mx-0.5 flex items-end justify-center relative group",children:[e.jsx("span",{className:"text-white text-[9px] mb-1 opacity-0 group-hover:opacity-100 absolute -top-6 bg-gray-800 px-1 py-0.5 rounded",children:t}),e.jsx("span",{className:"text-white text-xs mb-1",children:t})]}),Pe=({onReset:t,onPlay:n,onPause:s,onStep:m,isPlaying:d,disabled:h,speed:p,onSpeedChange:l})=>e.jsxs("div",{className:"flex flex-col items-center space-y-4",children:[e.jsxs("div",{className:"flex space-x-4",children:[e.jsx("button",{onClick:t,disabled:h,className:`px-4 py-2 bg-gray-700 text-white rounded ${h?"opacity-50 cursor-not-allowed":"hover:bg-gray-600"}`,children:"Reset"}),d?e.jsx("button",{onClick:s,disabled:h,className:`px-4 py-2 bg-amber-600 text-white rounded ${h?"opacity-50 cursor-not-allowed":"hover:bg-amber-500"}`,children:"Pause"}):e.jsx("button",{onClick:n,disabled:h,className:`px-4 py-2 bg-green-600 text-white rounded ${h?"opacity-50 cursor-not-allowed":"hover:bg-green-500"}`,children:"Play"}),e.jsx("button",{onClick:m,disabled:h||d,className:`px-4 py-2 bg-blue-600 text-white rounded ${h||d?"opacity-50 cursor-not-allowed":"hover:bg-blue-500"}`,children:"Step"})]}),e.jsxs("div",{className:"flex items-center space-x-4 w-full max-w-md px-4",children:[e.jsx("span",{className:"text-gray-400 text-sm",children:"Slow"}),e.jsx("input",{type:"range",min:"0.25",max:"2",step:"0.25",value:p,onChange:S=>l(Number(S.target.value)),className:"w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer",style:{background:`linear-gradient(to right, #6366F1 0%, #6366F1 ${(p-.25)/1.75*100}%, #374151 ${(p-.25)/1.75*100}%, #374151 100%)`}}),e.jsx("span",{className:"text-gray-400 text-sm",children:"Fast"})]})]}),Ee=()=>{const[t,n]=i.useState([]),[s,m]=i.useState([]),[d,h]=i.useState(-1),[p,l]=i.useState(!1),[S,I]=i.useState(!1),[C,j]=i.useState([]),[B,$]=i.useState(new Set),[z,T]=i.useState(new Set),[V,F]=i.useState(null),[K,D]=i.useState([]),[q,E]=i.useState(1),[c,y]=i.useState(""),R=i.useRef(!0),a=i.useRef(null),w=100,N=12,o=i.useCallback(()=>{const k=Array.from({length:N},()=>Math.floor(Math.random()*(w-10))+10);return n(k),k},[]),r=()=>{clearInterval(a.current),a.current=null,l(!1),I(!1),h(-1),j([]),$(new Set),T(new Set),F(null),D([]),o(),m([]),y("Click Play to start heap sort animation"),R.current=!0},f=k=>{const L=[],A=k.length,H=[...k];for(let M=Math.floor(A/2)-1;M>=0;M--)x(H,A,M,L);for(let M=A-1;M>0;M--)L.push({type:"swap",indices:[0,M]}),[H[0],H[M]]=[H[M],H[0]],L.push({type:"mark-sorted",indices:[M]}),x(H,M,0,L);return L.push({type:"mark-sorted",indices:[0]}),L},x=(k,L,A,H)=>{H.push({type:"set-root",indices:[A]});let M=A;const W=2*A+1,U=2*A+2;W<L&&(H.push({type:"compare",indices:[M,W]}),k[W]>k[M]&&(M=W)),U<L&&(H.push({type:"compare",indices:[M,U]}),k[U]>k[M]&&(M=U)),M!==A&&(H.push({type:"swap",indices:[A,M]}),[k[A],k[M]]=[k[M],k[A]],x(k,L,M,H)),H.push({type:"heapify",indices:[A]})},g=i.useCallback(()=>{if(!s.length||d>=s.length-1){r();const k=o(),L=f([...k]);m(L),y("Building max heap: heapify each subtree starting from the bottom");return}l(!0),I(!0),a.current=setInterval(()=>{if(!R.current){clearInterval(a.current),a.current=null,l(!1);return}v()},1e3/(q*2))},[s,d,o,q]),v=i.useCallback(()=>{h(k=>{const L=k+1;if(L>=s.length)return clearInterval(a.current),a.current=null,l(!1),I(!1),y("Sort complete! All elements are in ascending order."),k;const A=s[L];switch(j([]),D([]),F(null),A.type){case"compare":j(A.indices),y(`Comparing elements at indices ${A.indices[0]} and ${A.indices[1]}`);break;case"swap":D(A.indices),n(H=>{const M=[...H],[W,U]=A.indices;return[M[W],M[U]]=[M[U],M[W]],M}),y(`Swapping elements at indices ${A.indices[0]} and ${A.indices[1]}`);break;case"heapify":$(H=>{const M=new Set(H);return A.indices.forEach(W=>M.add(W)),M}),y(`Subtree rooted at index ${A.indices[0]} is now heapified`);break;case"mark-sorted":T(H=>{const M=new Set(H);return A.indices.forEach(W=>M.add(W)),M}),y(`Element at index ${A.indices[0]} is now in its final sorted position`);break;case"set-root":F(A.indices[0]),y(`Setting index ${A.indices[0]} as the current root node to heapify`);break;case"extract":y("Extracting the root of the heap (largest element) and placing it at the end");break}return L})},[s]),u=()=>{d<s.length-1&&v()},b=()=>{l(!1),clearInterval(a.current),a.current=null};i.useEffect(()=>(r(),()=>{clearInterval(a.current),R.current=!1}),[]);const P=k=>`${k/w*200}px`;return e.jsxs("div",{className:"w-full max-w-5xl mx-auto p-4",children:[e.jsxs("div",{className:"bg-gradient-to-b from-gray-900 to-gray-800 rounded-xl p-6 mb-6 min-h-[500px] border border-gray-700/50 shadow-xl",children:[e.jsx("div",{className:"mb-6 text-center",children:e.jsx("p",{className:"text-gray-300",children:c})}),e.jsx("div",{className:"flex justify-center items-end h-64 mb-8 overflow-x-auto py-2",children:e.jsx("div",{className:"flex justify-center items-end min-w-full",children:e.jsx(G,{children:t.map((k,L)=>e.jsx(Fe,{value:k,height:P(k),isComparing:C.includes(L),isSorted:z.has(L),isHeapified:B.has(L),isRoot:L===V,isSwapping:K.includes(L)},`${L}-${k}`))})})}),e.jsx("div",{className:"mt-10",children:e.jsx(Pe,{onReset:r,onPlay:g,onPause:b,onStep:u,isPlaying:p,disabled:S&&!p,speed:q,onSpeedChange:k=>{const L=Math.max(.25,Math.min(2,k));E(L),p&&(b(),setTimeout(()=>g(),0))}})})]}),e.jsxs("div",{className:"flex justify-center flex-wrap gap-4 text-sm text-gray-400",children:[e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-gray-600 rounded-full mr-2"}),"Unsorted"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-amber-500 rounded-full mr-2"}),"Comparing"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-purple-500 rounded-full mr-2"}),"Heapified"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-orange-500 rounded-full mr-2"}),"Current Root"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-pink-500 rounded-full mr-2"}),"Swapping"]}),e.jsxs("span",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 bg-emerald-500 rounded-full mr-2"}),"Sorted"]})]}),e.jsxs("div",{className:"mt-8 bg-gray-800/70 rounded-lg p-5 text-sm text-gray-300",children:[e.jsx("h3",{className:"text-lg font-medium text-white mb-3",children:"How Heap Sort Works"}),e.jsxs("ol",{className:"list-decimal pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-indigo-400",children:"Build Max-Heap:"})," Rearrange the array to form a max-heap where the largest element is at the root."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-indigo-400",children:"Extract Elements:"})," Repeatedly extract the maximum element (root) and place it at the end of the array."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-indigo-400",children:"Heapify:"})," After each extraction, heapify the remaining heap to maintain the max-heap property."]})]}),e.jsx("p",{className:"mt-3",children:"Time Complexity: O(n log n) for all cases (best, average, worst)"})]})]})},Te=()=>{const[t,n]=i.useState("ABABDABACDABABCABAB"),[s,m]=i.useState("ABABCABAB"),[d,h]=i.useState(1e3),[p,l]=i.useState(!1),[S,I]=i.useState(!1),[C,j]=i.useState([]),[B,$]=i.useState(-1),[z,T]=i.useState(!1),[V,F]=i.useState({text:t,pattern:s,patternIndex:0,textIndex:0,lpsArray:[],matchFound:!1,comparisons:0,matchPositions:[],currentStep:-1,message:"Enter a text and pattern to begin.",isComputing:!1}),K=i.useRef(null),D=()=>{l(!1),$(-1),j([]),F({...V,patternIndex:0,textIndex:0,lpsArray:[],matchFound:!1,comparisons:0,matchPositions:[],currentStep:-1,message:"Ready to start matching.",isComputing:!1})};i.useEffect(()=>{D()},[t,s]);const q=a=>{const w=[],N=new Array(a.length).fill(0);w.push({action:()=>{F(f=>({...f,lpsArray:[...N],message:"Starting LPS array computation. LPS[0] is always 0.",isComputing:!0}))},message:"Starting LPS array computation. LPS[0] is always 0."});let o=0,r=1;for(;r<a.length;){const f=r,x=o;if(a[r]===a[o]){o++;const g=[...N];g[r]=o,w.push({action:()=>{F(v=>({...v,lpsArray:[...g],message:`Characters match at positions ${f} and ${x}. Setting LPS[${f}] = ${o}.`}))},message:`Characters match at positions ${f} and ${x}. Setting LPS[${f}] = ${o}.`}),r++}else if(o!==0)o=N[o-1],w.push({action:()=>{F(g=>({...g,message:`Characters don't match. Looking at previous LPS value. Setting length = LPS[${o-1}] = ${N[o-1]}.`}))},message:`Characters don't match. Looking at previous LPS value. Setting length = LPS[${o-1}] = ${N[o-1]}.`});else{const g=[...N];g[r]=0,w.push({action:()=>{F(v=>({...v,lpsArray:[...g],message:`Length is 0 and characters don't match. Setting LPS[${f}] = 0 and moving forward.`}))},message:`Length is 0 and characters don't match. Setting LPS[${f}] = 0 and moving forward.`}),r++}}return w.push({action:()=>{F(f=>({...f,message:`LPS array computation complete: [${N.join(", ")}]`,isComputing:!1}))},message:`LPS array computation complete: [${N.join(", ")}]`}),w},E=(a,w,N)=>{const o=[];o.push({action:()=>{F(v=>({...v,textIndex:0,patternIndex:0,matchPositions:[],comparisons:0,message:"Starting KMP search.",isComputing:!1}))},message:"Starting KMP search."});let r=0,f=0,x=0;const g=[];for(;r<a.length;){const v=r,u=f;if(x++,w[f]===a[r]?(o.push({action:()=>{F(b=>({...b,textIndex:v,patternIndex:u,comparisons:x,message:`Characters match: ${w[u]} = ${a[v]} (at positions pattern[${u}] and text[${v}]). Moving both indices forward.`}))},message:`Characters match: ${w[u]} = ${a[v]} (at positions pattern[${u}] and text[${v}]). Moving both indices forward.`}),r++,f++):f!==0?(o.push({action:()=>{F(b=>({...b,textIndex:v,patternIndex:N[f-1],comparisons:x,message:`Mismatch: ${w[u]} ≠ ${a[v]}. Using LPS array, setting j = LPS[${f-1}] = ${N[f-1]}.`}))},message:`Mismatch: ${w[u]} ≠ ${a[v]}. Using LPS array, setting j = LPS[${f-1}] = ${N[f-1]}.`}),f=N[f-1]):(o.push({action:()=>{F(b=>({...b,textIndex:v+1,patternIndex:0,comparisons:x,message:`Mismatch and j = 0: ${w[u]} ≠ ${a[v]}. Moving text index forward.`}))},message:`Mismatch and j = 0: ${w[u]} ≠ ${a[v]}. Moving text index forward.`}),r++),f===w.length){const b=r-f;g.push(b),o.push({action:()=>{F(P=>({...P,matchPositions:[...P.matchPositions,b],matchFound:!0,message:`Pattern found at index ${b}!`}))},message:`Pattern found at index ${b}!`}),f=N[f-1],o.push({action:()=>{F(P=>({...P,patternIndex:f,message:`Continuing search. Using LPS array, setting j = LPS[${w.length-1}] = ${N[f-1]}.`}))},message:`Continuing search. Using LPS array, setting j = LPS[${w.length-1}] = ${N[f-1]}.`})}}return g.length===0?o.push({action:()=>{F(v=>({...v,matchFound:!1,message:`Pattern not found in the text after ${x} comparisons.`}))},message:`Pattern not found in the text after ${x} comparisons.`}):o.push({action:()=>{F(v=>({...v,message:`Search complete. Found ${g.length} occurrence(s) at indices: ${g.join(", ")}. Made ${x} comparisons.`}))},message:`Search complete. Found ${g.length} occurrence(s) at indices: ${g.join(", ")}. Made ${x} comparisons.`}),o},c=a=>{if(a.preventDefault(),p)return;if(!s||!t){F(N=>({...N,message:"Please enter both text and pattern."}));return}if(s.length>t.length){F(N=>({...N,message:"Pattern cannot be longer than the text."}));return}D();const w=q(s);if(S){T(!0),j(w);const N=new Array(s.length).fill(0);let o=0,r=1;for(;r<s.length;)s[r]===s[o]?(o++,N[r]=o,r++):o!==0?o=N[o-1]:(N[r]=0,r++);const f={action:()=>{F(g=>({...g,lpsArray:N,message:"LPS computation finished. Starting KMP search..."})),T(!1)},message:"LPS computation finished. Starting KMP search..."},x=E(t,s,N);j([...w,f,...x])}else{const N=new Array(s.length).fill(0);let o=0,r=1;for(;r<s.length;)s[r]===s[o]?(o++,N[r]=o,r++):o!==0?o=N[o-1]:(N[r]=0,r++);F(f=>({...f,lpsArray:N,message:"LPS computation done. Starting KMP search..."})),j(E(t,s,N))}$(0),l(!0)};i.useEffect(()=>{if(!p||B<0||B>=C.length)return;C[B].action();const w=setTimeout(()=>{B<C.length-1?$(N=>N+1):l(!1)},d);return()=>clearTimeout(w)},[p,B,C,d]);const y=(a,w,N,o,r)=>{let f="bg-gray-700",x="text-white";return o?(f="bg-amber-500",x="text-white"):r&&(f="bg-green-500",x="text-white"),e.jsxs(_.div,{initial:{opacity:0,scale:.5},animate:{opacity:1,scale:1},className:`${f} ${x} w-8 h-8 flex items-center justify-center text-lg font-bold rounded-md shadow-md relative`,children:[a,e.jsx("div",{className:"absolute -bottom-6 text-xs text-gray-400 whitespace-nowrap",children:w})]},`${N?"p":"t"}-${w}`)},R=()=>!V.lpsArray||V.lpsArray.length===0?null:e.jsxs("div",{className:"mt-8",children:[e.jsx("h3",{className:"text-lg font-medium text-gray-200 mb-2",children:"LPS Array"}),e.jsx("div",{className:"flex flex-wrap justify-center gap-1",children:V.pattern.split("").map((a,w)=>e.jsxs("div",{className:"flex flex-col items-center",children:[e.jsx("div",{className:"bg-gray-700 text-white w-8 h-8 flex items-center justify-center rounded-md mb-1",children:a}),e.jsx("div",{className:"text-xs text-gray-400 mb-1",children:w}),e.jsx("div",{className:`bg-indigo-600 text-white w-8 h-8 flex items-center justify-center rounded-md ${z&&w===V.patternIndex?"ring-2 ring-yellow-400":""}`,children:V.lpsArray[w]})]},`lps-container-${w}`))})]});return e.jsxs("div",{className:"w-full p-4",children:[e.jsxs("div",{className:"mb-6 text-center",children:[e.jsx("h2",{className:"text-xl font-semibold text-gray-200 mb-2",children:"KMP Pattern Matching Visualization"}),e.jsx("p",{className:"text-gray-300",children:"The Knuth-Morris-Pratt algorithm efficiently finds occurrences of a pattern in a text by using a pre-computed LPS array to avoid redundant comparisons."})]}),e.jsx("div",{className:"bg-gray-800 rounded-lg p-4 mb-6",children:e.jsxs("form",{onSubmit:c,className:"flex flex-col gap-4",children:[e.jsxs("div",{className:"flex flex-col md:flex-row gap-4",children:[e.jsxs("div",{className:"flex-1",children:[e.jsx("label",{className:"block text-sm font-medium text-gray-300 mb-1",children:"Text"}),e.jsx("input",{type:"text",value:t,onChange:a=>n(a.target.value),placeholder:"Enter text...",className:"w-full px-4 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500",disabled:p})]}),e.jsxs("div",{className:"flex-1",children:[e.jsx("label",{className:"block text-sm font-medium text-gray-300 mb-1",children:"Pattern"}),e.jsx("input",{type:"text",value:s,onChange:a=>m(a.target.value),placeholder:"Enter pattern...",className:"w-full px-4 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500",disabled:p})]})]}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between gap-4 items-center",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("input",{type:"checkbox",id:"show-lps",checked:S,onChange:a=>I(a.target.checked),className:"mr-2 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500",disabled:p}),e.jsx("label",{htmlFor:"show-lps",className:"text-gray-300",children:"Show LPS array computation"})]}),e.jsxs("div",{className:"flex gap-4",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("span",{className:"text-gray-300 mr-2",children:"Speed:"}),e.jsx("input",{type:"range",min:"200",max:"2000",step:"100",value:d,onChange:a=>h(parseInt(a.target.value)),className:"w-32",disabled:p}),e.jsxs("span",{className:"text-gray-300 ml-2",children:[d,"ms"]})]}),e.jsx("button",{type:"submit",disabled:p,className:"px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-medium disabled:opacity-50",children:p?"Animating...":"Start"}),e.jsx("button",{type:"button",onClick:D,className:"px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white font-medium",children:"Reset"})]})]})]})}),e.jsx("div",{className:"bg-gray-800 rounded-lg p-4 mb-6 min-h-[3rem]",children:e.jsx("div",{className:"text-center text-white",children:V.message})}),e.jsx("div",{className:"bg-gray-800 rounded-lg p-4 mb-6 overflow-x-auto",ref:K,children:e.jsxs("div",{className:"flex flex-col items-center min-w-full",children:["          ",e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-lg font-medium text-gray-200 mb-4",children:"Text"}),e.jsx("div",{className:"flex flex-wrap justify-center max-w-full gap-1",children:V.text.split("").map((a,w)=>{const N=w===V.textIndex&&!z,o=V.matchPositions.some(r=>w>=r&&w<r+s.length);return y(a,w,!1,N,o)})})]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-lg font-medium text-gray-200 mb-4",children:"Pattern"}),e.jsx("div",{className:"flex flex-wrap justify-center max-w-full gap-1",children:V.pattern.split("").map((a,w)=>{const N=w===V.patternIndex&&!z;return y(a,w,!0,N,!1)})})]}),R()]})}),e.jsxs("div",{className:"bg-gray-800 rounded-lg p-4 mt-6",children:[e.jsx("h3",{className:"text-lg font-semibold text-white mb-2",children:"Legend"}),e.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 rounded-md bg-gray-700 mr-2"}),e.jsx("span",{className:"text-gray-300",children:"Regular Character"})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 rounded-md bg-amber-500 mr-2"}),e.jsx("span",{className:"text-gray-300",children:"Current Position"})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 rounded-md bg-green-500 mr-2"}),e.jsx("span",{className:"text-gray-300",children:"Matched Character"})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-4 h-4 rounded-md bg-indigo-600 mr-2"}),e.jsx("span",{className:"text-gray-300",children:"LPS Value"})]})]})]}),e.jsxs("div",{className:"bg-gray-800 rounded-lg p-4 mt-6",children:[e.jsx("h3",{className:"text-lg font-semibold text-white mb-2",children:"How KMP Works"}),e.jsxs("div",{className:"text-gray-300 space-y-2",children:[e.jsx("p",{children:"The Knuth-Morris-Pratt (KMP) algorithm uses a preprocessed array called the LPS (Longest Prefix which is also Suffix) to efficiently find patterns in text."}),e.jsxs("p",{children:["1. ",e.jsx("strong",{children:"LPS Array Computation:"})," For each position in the pattern, calculate the length of the longest proper prefix that is also a suffix ending at that position."]}),e.jsxs("p",{children:["2. ",e.jsx("strong",{children:"Pattern Matching:"})," Use the LPS array to skip unnecessary comparisons when a mismatch occurs, allowing the algorithm to achieve O(n+m) time complexity."]}),e.jsxs("p",{children:["3. ",e.jsx("strong",{children:"Efficiency:"})," Unlike naive pattern matching (O(n*m)), KMP avoids backtracking in the text, making it significantly more efficient for repeated patterns."]})]})]})]})},qe={c:`
int binarySearch(int arr[], int left, int right, int target) {
  while (left <= right) {
    int mid = left + (right - left) / 2;
    
    // Check if target is present at mid
    if (arr[mid] == target)
      return mid;
    
    // If target greater, ignore left half
    if (arr[mid] < target)
      left = mid + 1;
    
    // If target is smaller, ignore right half
    else
      right = mid - 1;
  }
  
  // Element not present
  return -1;
}
`,cpp:`
int binarySearch(vector<int>& nums, int target) {
  int left = 0;
  int right = nums.size() - 1;
  
  while (left <= right) {
    int mid = left + (right - left) / 2;
    
    if (nums[mid] == target)
      return mid;
    
    if (nums[mid] < target)
      left = mid + 1;
    else
      right = mid - 1;
  }
  
  return -1;
}
`,python:`
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        # Check if target is present at mid
        if arr[mid] == target:
            return mid
        
        # If target is greater, ignore left half
        elif arr[mid] < target:
            left = mid + 1
        
        # If target is smaller, ignore right half
        else:
            right = mid - 1
    
    # Element is not present
    return -1
`,java:`
public static int binarySearch(int[] arr, int target) {
    int left = 0;
    int right = arr.length - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        // Check if target is present at mid
        if (arr[mid] == target)
            return mid;
        
        // If target greater, ignore left half
        if (arr[mid] < target)
            left = mid + 1;
        
        // If target is smaller, ignore right half
        else
            right = mid - 1;
    }
    
    // Element is not found
    return -1;
}
`},Re=[{id:"704",platform:"leetcode",title:"Binary Search",difficulty:"Easy",url:"https://leetcode.com/problems/binary-search/"},{id:"35",platform:"leetcode",title:"Search Insert Position",difficulty:"Easy",url:"https://leetcode.com/problems/search-insert-position/"},{id:"74",platform:"leetcode",title:"Search a 2D Matrix",difficulty:"Medium",url:"https://leetcode.com/problems/search-a-2d-matrix/"},{id:"4B",platform:"codeforces",title:"Binary Search",difficulty:"Medium",url:"https://codeforces.com/edu/course/2/lesson/6/1/practice/contest/283911/problem/B"}],_e=[{title:"Database Indexing",description:"Binary search is extensively used in database systems to efficiently locate records in sorted indices, dramatically improving query performance."},{title:"Dictionary Lookup",description:"When searching for words in a dictionary or any sorted list, binary search allows for quick lookups by repeatedly dividing the search space."},{title:"Debugging & Log Analysis",description:"When pinpointing bugs in large codebases or analyzing large log files, binary search can help identify exactly when a problem was introduced."},{title:"Machine Learning",description:"In decision trees and other algorithms, binary search principles help efficiently partition data and locate optimal splitting points."}],Be={c:`
void swap(int* a, int* b) {
  int t = *a;
  *a = *b;
  *b = t;
}

int partition(int arr[], int low, int high) {
  int pivot = arr[high];
  int i = (low - 1);
  
  for (int j = low; j <= high - 1; j++) {
    if (arr[j] < pivot) {
      i++;
      swap(&arr[i], &arr[j]);
    }
  }
  swap(&arr[i + 1], &arr[high]);
  return (i + 1);
}

void quickSort(int arr[], int low, int high) {
  if (low < high) {
    int pi = partition(arr, low, high);
    
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}
`,cpp:`
void quickSort(vector<int>& arr, int low, int high) {
  if (low < high) {
    // Choose pivot, here we use the last element
    int pivot = arr[high];
    
    // Index of smaller element
    int i = low - 1;
    
    for (int j = low; j < high; j++) {
      // If current element is smaller than the pivot
      if (arr[j] < pivot) {
        i++;
        swap(arr[i], arr[j]);
      }
    }
    
    // Place pivot in its correct position
    swap(arr[i + 1], arr[high]);
    int pi = i + 1;
    
    // Recursively sort elements
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}
`,python:`
def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    
    return quick_sort(left) + middle + quick_sort(right)

# Alternative implementation with in-place sorting
def quick_sort_inplace(arr, low, high):
    if low < high:
        # Find pivot element
        pivot_index = partition(arr, low, high)
        
        # Recursively sort elements before and after partition
        quick_sort_inplace(arr, low, pivot_index - 1)
        quick_sort_inplace(arr, pivot_index + 1, high)
    
    return arr

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1
`,java:`
public static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        // Find pivot element
        int pivotIndex = partition(arr, low, high);
        
        // Recursively sort elements before and after pivot
        quickSort(arr, low, pivotIndex - 1);
        quickSort(arr, pivotIndex + 1, high);
    }
}

private static int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1; // Index of smaller element
    
    for (int j = low; j < high; j++) {
        // If current element is smaller than pivot
        if (arr[j] < pivot) {
            i++;
            // Swap arr[i] and arr[j]
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    
    // Swap arr[i+1] and arr[high] (pivot)
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    
    return i + 1;
}
`},Ve=[{id:"912",platform:"leetcode",title:"Sort an Array",difficulty:"Medium",url:"https://leetcode.com/problems/sort-an-array/"},{id:"215",platform:"leetcode",title:"Kth Largest Element in an Array",difficulty:"Medium",url:"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{id:"75",platform:"leetcode",title:"Sort Colors",difficulty:"Medium",url:"https://leetcode.com/problems/sort-colors/"},{id:"148C",platform:"codeforces",title:"Sort an Array",difficulty:"Medium",url:"https://codeforces.com/contest/1480/problem/C"}],De=[{title:"In-place Sorting of Large Datasets",description:"QuickSort is particularly efficient for large datasets that need to be sorted in-place, saving memory resources."},{title:"System Sorting Libraries",description:"Many programming language standard libraries implement QuickSort (or variants) as their default sorting algorithm due to its average-case efficiency."},{title:"Data Analytics & Processing",description:"When analyzing large datasets, QuickSort provides efficient sorting capabilities for preparing data for further analysis or visualization."},{title:"Real-time Applications",description:"In scenarios where sorting speed is critical (like real-time applications), QuickSort's average O(n log n) performance makes it a preferred choice."}],ze={c:`
void heapify(int arr[], int n, int i) {
  int largest = i;   // Initialize largest as root
  int left = 2 * i + 1; 
  int right = 2 * i + 2;
  
  // If left child is larger than root
  if (left < n && arr[left] > arr[largest])
    largest = left;
  
  // If right child is larger than largest so far
  if (right < n && arr[right] > arr[largest])
    largest = right;
  
  // If largest is not root
  if (largest != i) {
    // Swap i and largest
    int temp = arr[i];
    arr[i] = arr[largest];
    arr[largest] = temp;
    
    // Recursively heapify the affected sub-tree
    heapify(arr, n, largest);
  }
}

// Main function to do heap sort
void heapSort(int arr[], int n) {
  // Build heap (rearrange array)
  for (int i = n / 2 - 1; i >= 0; i--)
    heapify(arr, n, i);
  
  // Extract elements from heap one by one
  for (int i = n - 1; i > 0; i--) {
    // Move current root to end
    int temp = arr[0];
    arr[0] = arr[i];
    arr[i] = temp;
    
    // Call max heapify on the reduced heap
    heapify(arr, i, 0);
  }
}
`,cpp:`
void heapify(vector<int>& arr, int n, int i) {
  int largest = i;       // Initialize largest as root
  int left = 2 * i + 1;  // left child
  int right = 2 * i + 2; // right child
  
  // If left child is larger than root
  if (left < n && arr[left] > arr[largest])
    largest = left;
  
  // If right child is larger than largest so far
  if (right < n && arr[right] > arr[largest])
    largest = right;
  
  // If largest is not root
  if (largest != i) {
    swap(arr[i], arr[largest]);
    
    // Recursively heapify the affected sub-tree
    heapify(arr, n, largest);
  }
}

// Main function to do heap sort
void heapSort(vector<int>& arr) {
  int n = arr.size();
  
  // Build heap (rearrange array)
  for (int i = n / 2 - 1; i >= 0; i--)
    heapify(arr, n, i);
  
  // One by one extract an element from heap
  for (int i = n - 1; i > 0; i--) {
    // Move current root to end
    swap(arr[0], arr[i]);
    
    // Call max heapify on the reduced heap
    heapify(arr, i, 0);
  }
}
`,python:`
def heapify(arr, n, i):
    # Initialize largest as root
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2
    
    # See if left child of root exists and is greater than root
    if left < n and arr[left] > arr[largest]:
        largest = left
    
    # See if right child of root exists and is greater than root
    if right < n and arr[right] > arr[largest]:
        largest = right
    
    # Change root if needed
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]  # swap
        
        # Heapify the root
        heapify(arr, n, largest)

def heap_sort(arr):
    n = len(arr)
    
    # Build a maxheap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    
    # One by one extract elements
    for i in range(n - 1, 0, -1):
        arr[i], arr[0] = arr[0], arr[i]  # swap
        heapify(arr, i, 0)
    
    return arr
`,java:`
public static void heapSort(int[] arr) {
    int n = arr.length;
    
    // Build heap (rearrange array)
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);
    
    // One by one extract an element from heap
    for (int i = n - 1; i > 0; i--) {
        // Move current root to end
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        
        // Call max heapify on the reduced heap
        heapify(arr, i, 0);
    }
}

// To heapify a subtree rooted with node i which is an index in arr[]
private static void heapify(int[] arr, int n, int i) {
    int largest = i;  // Initialize largest as root
    int left = 2 * i + 1;
    int right = 2 * i + 2;
    
    // If left child is larger than root
    if (left < n && arr[left] > arr[largest])
        largest = left;
    
    // If right child is larger than largest so far
    if (right < n && arr[right] > arr[largest])
        largest = right;
    
    // If largest is not root
    if (largest != i) {
        int swap = arr[i];
        arr[i] = arr[largest];
        arr[largest] = swap;
        
        // Recursively heapify the affected sub-tree
        heapify(arr, n, largest);
    }
}
`},Ke=[{id:"215",platform:"leetcode",title:"Kth Largest Element in an Array",difficulty:"Medium",url:"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{id:"347",platform:"leetcode",title:"Top K Frequent Elements",difficulty:"Medium",url:"https://leetcode.com/problems/top-k-frequent-elements/"},{id:"703",platform:"leetcode",title:"Kth Largest Element in a Stream",difficulty:"Easy",url:"https://leetcode.com/problems/kth-largest-element-in-a-stream/"},{id:"295",platform:"leetcode",title:"Find Median from Data Stream",difficulty:"Hard",url:"https://leetcode.com/problems/find-median-from-data-stream/"}],He=[{title:"Priority Queues",description:"Heap Sort is the underlying mechanism for priority queue implementation, essential for operating systems, job scheduling, and network routing."},{title:"External Sorting",description:"When dealing with large datasets that don't fit into memory, heapsort is used as a component in efficient external sorting algorithms."},{title:"K-way Merging",description:"Heap sort is used to efficiently merge k sorted arrays by using a min-heap to track the smallest element across arrays."},{title:"Graph Algorithms",description:"In Dijkstra's and Prim's algorithms, heaps are used to efficiently select the next vertex with minimum distance or weight."}],We={c:`
// Merge two subarrays of arr[].
// First subarray is arr[l..m]
// Second subarray is arr[m+1..r]
void merge(int arr[], int l, int m, int r) {
  int i, j, k;
  int n1 = m - l + 1;
  int n2 = r - m;
  
  // Create temp arrays
  int L[n1], R[n2];
  
  // Copy data to temp arrays L[] and R[]
  for (i = 0; i < n1; i++)
    L[i] = arr[l + i];
  for (j = 0; j < n2; j++)
    R[j] = arr[m + 1 + j];
    
  // Merge the temp arrays back into arr[l..r]
  i = 0; // Initial index of first subarray
  j = 0; // Initial index of second subarray
  k = l; // Initial index of merged subarray
  
  while (i < n1 && j < n2) {
    if (L[i] <= R[j]) {
      arr[k] = L[i];
      i++;
    } else {
      arr[k] = R[j];
      j++;
    }
    k++;
  }
  
  // Copy the remaining elements of L[], if there are any
  while (i < n1) {
    arr[k] = L[i];
    i++;
    k++;
  }
  
  // Copy the remaining elements of R[], if there are any
  while (j < n2) {
    arr[k] = R[j];
    j++;
    k++;
  }
}

// Main function that sorts arr[l..r] using merge()
void mergeSort(int arr[], int l, int r) {
  if (l < r) {
    // Same as (l+r)/2, but avoids overflow for large l and r
    int m = l + (r - l) / 2;
    
    // Sort first and second halves
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    
    merge(arr, l, m, r);
  }
}
`,cpp:`
void merge(vector<int>& arr, int left, int mid, int right) {
  int n1 = mid - left + 1;
  int n2 = right - mid;
  
  // Create temp arrays
  vector<int> L(n1), R(n2);
  
  // Copy data to temp arrays L[] and R[]
  for (int i = 0; i < n1; i++)
    L[i] = arr[left + i];
  for (int j = 0; j < n2; j++)
    R[j] = arr[mid + 1 + j];
    
  // Merge the temp arrays back into arr[left..right]
  int i = 0; // Initial index of first subarray
  int j = 0; // Initial index of second subarray
  int k = left; // Initial index of merged subarray
  
  while (i < n1 && j < n2) {
    if (L[i] <= R[j]) {
      arr[k] = L[i];
      i++;
    } else {
      arr[k] = R[j];
      j++;
    }
    k++;
  }
  
  // Copy the remaining elements of L[], if there are any
  while (i < n1) {
    arr[k] = L[i];
    i++;
    k++;
  }
  
  // Copy the remaining elements of R[], if there are any
  while (j < n2) {
    arr[k] = R[j];
    j++;
    k++;
  }
}

// Main function that sorts arr[l..r] using merge()
void mergeSort(vector<int>& arr, int left, int right) {
  if (left < right) {
    // Same as (l+r)/2, but avoids overflow for large l and r
    int mid = left + (right - left) / 2;
    
    // Sort first and second halves
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    
    merge(arr, left, mid, right);
  }
}
`,python:`
def merge_sort(arr):
    if len(arr) > 1:
        mid = len(arr) // 2  # Finding the mid of the array
        L = arr[:mid]  # Dividing the array elements into 2 halves
        R = arr[mid:]
        
        merge_sort(L)  # Sorting the first half
        merge_sort(R)  # Sorting the second half
        
        i = j = k = 0
        
        # Copy data to temp arrays L[] and R[]
        while i < len(L) and j < len(R):
            if L[i] < R[j]:
                arr[k] = L[i]
                i += 1
            else:
                arr[k] = R[j]
                j += 1
            k += 1
        
        # Checking if any element was left
        while i < len(L):
            arr[k] = L[i]
            i += 1
            k += 1
        
        while j < len(R):
            arr[k] = R[j]
            j += 1
            k += 1
    
    return arr
`,java:`
public static void mergeSort(int[] arr, int l, int r) {
    if (l < r) {
        // Find the middle point
        int m = l + (r - l) / 2;
        
        // Sort first and second halves
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        
        // Merge the sorted halves
        merge(arr, l, m, r);
    }
}

// Merges two subarrays of arr[]
private static void merge(int[] arr, int l, int m, int r) {
    // Find sizes of two subarrays to be merged
    int n1 = m - l + 1;
    int n2 = r - m;
    
    // Create temp arrays
    int[] L = new int[n1];
    int[] R = new int[n2];
    
    // Copy data to temp arrays
    for (int i = 0; i < n1; ++i)
        L[i] = arr[l + i];
    for (int j = 0; j < n2; ++j)
        R[j] = arr[m + 1 + j];
    
    // Merge the temp arrays
    int i = 0, j = 0;
    int k = l;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k] = L[i];
            i++;
        } else {
            arr[k] = R[j];
            j++;
        }
        k++;
    }
    
    // Copy remaining elements of L[] if any
    while (i < n1) {
        arr[k] = L[i];
        i++;
        k++;
    }
    
    // Copy remaining elements of R[] if any
    while (j < n2) {
        arr[k] = R[j];
        j++;
        k++;
    }
}
`},Ue=[{id:"912",platform:"leetcode",title:"Sort an Array",difficulty:"Medium",url:"https://leetcode.com/problems/sort-an-array/"},{id:"148",platform:"leetcode",title:"Sort List",difficulty:"Medium",url:"https://leetcode.com/problems/sort-list/"},{id:"315",platform:"leetcode",title:"Count of Smaller Numbers After Self",difficulty:"Hard",url:"https://leetcode.com/problems/count-of-smaller-numbers-after-self/"},{id:"493",platform:"leetcode",title:"Reverse Pairs",difficulty:"Hard",url:"https://leetcode.com/problems/reverse-pairs/"}],Ge=[{title:"External Sorting",description:"When dealing with large datasets that don't fit into memory, merge sort is preferred because of its stable and predictable O(n log n) performance."},{title:"Inversion Count Problems",description:"Merge sort is used to efficiently count inversions in an array, which are pairs of elements where a larger value precedes a smaller one."},{title:"Linked List Sorting",description:"Merge sort is particularly effective for sorting linked lists, as it doesn't require random access to elements like other sorting algorithms."},{title:"Stable Sorting Applications",description:"In applications where the original order of equal elements needs to be preserved (like sorting custom objects), merge sort's stability makes it ideal."}],Oe={c:`
// A BFS implementation using adjacency list
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

// A structure to represent a queue
struct Queue {
    int front, rear, size;
    unsigned capacity;
    int* array;
};

// A utility function to create a new Queue
struct Queue* createQueue(unsigned capacity) {
    struct Queue* queue = (struct Queue*)malloc(sizeof(struct Queue));
    queue->capacity = capacity;
    queue->front = queue->size = 0;
    queue->rear = capacity - 1;
    queue->array = (int*)malloc(queue->capacity * sizeof(int));
    return queue;
}

// Queue is full when size becomes equal to the capacity
int isFull(struct Queue* queue) {
    return (queue->size == queue->capacity);
}

// Queue is empty when size is 0
int isEmpty(struct Queue* queue) {
    return (queue->size == 0);
}

// Function to add an item to the queue
void enqueue(struct Queue* queue, int item) {
    if (isFull(queue))
        return;
    queue->rear = (queue->rear + 1) % queue->capacity;
    queue->array[queue->rear] = item;
    queue->size = queue->size + 1;
}

// Function to remove an item from queue
int dequeue(struct Queue* queue) {
    if (isEmpty(queue))
        return -1;
    int item = queue->array[queue->front];
    queue->front = (queue->front + 1) % queue->capacity;
    queue->size = queue->size - 1;
    return item;
}

// This struct represents a directed graph using adjacency list representation
struct Graph {
    int V;    // No. of vertices
    struct AdjList* array;
};

// A structure to represent an adjacency list node
struct AdjListNode {
    int dest;
    struct AdjListNode* next;
};

// A structure to represent an adjacency list
struct AdjList {
    struct AdjListNode* head;  // pointer to head node of list
};

// A utility function to create a new adjacency list node
struct AdjListNode* newAdjListNode(int dest) {
    struct AdjListNode* newNode = (struct AdjListNode*)malloc(sizeof(struct AdjListNode));
    newNode->dest = dest;
    newNode->next = NULL;
    return newNode;
}

// A utility function that creates a graph of V vertices
struct Graph* createGraph(int V) {
    struct Graph* graph = (struct Graph*)malloc(sizeof(struct Graph));
    graph->V = V;
    graph->array = (struct AdjList*)malloc(V * sizeof(struct AdjList));
    
    // Initialize each adjacency list as empty
    for (int i = 0; i < V; ++i)
        graph->array[i].head = NULL;
    
    return graph;
}

// Adds an edge to an undirected graph
void addEdge(struct Graph* graph, int src, int dest) {
    // Add an edge from src to dest
    struct AdjListNode* newNode = newAdjListNode(dest);
    newNode->next = graph->array[src].head;
    graph->array[src].head = newNode;
    
    // Since graph is undirected, add an edge from dest to src also
    newNode = newAdjListNode(src);
    newNode->next = graph->array[dest].head;
    graph->array[dest].head = newNode;
}

// Prints BFS traversal from a given source s
void BFS(struct Graph* graph, int s) {
    // Mark all the vertices as not visited
    bool* visited = (bool*)malloc(graph->V * sizeof(bool));
    for (int i = 0; i < graph->V; i++)
        visited[i] = false;
    
    // Create a queue for BFS
    struct Queue* queue = createQueue(graph->V);
    
    // Mark the current node as visited and enqueue it
    visited[s] = true;
    enqueue(queue, s);
    
    // 'i' will be used to get all adjacent vertices of a vertex
    struct AdjListNode* i;
    
    while (!isEmpty(queue)) {
        // Dequeue a vertex from queue and print it
        s = dequeue(queue);
        printf("%d ", s);
        
        // Get all adjacent vertices of the dequeued vertex s
        // If an adjacent has not been visited, then mark it visited and enqueue it
        for (i = graph->array[s].head; i; i = i->next) {
            if (!visited[i->dest]) {
                visited[i->dest] = true;
                enqueue(queue, i->dest);
            }
        }
    }
    
    free(visited);
    free(queue->array);
    free(queue);
}
`,cpp:`
#include <iostream>
#include <list>
#include <queue>
#include <vector>
using namespace std;

class Graph {
    int V;              // Number of vertices
    list<int> *adj;     // Adjacency list

public:
    // Constructor
    Graph(int V) {
        this->V = V;
        adj = new list<int>[V];
    }

    // Destructor
    ~Graph() {
        delete[] adj;
    }

    // Function to add an edge to graph
    void addEdge(int v, int w) {
        adj[v].push_back(w);  // Add w to v's list
    }

    // BFS traversal from a given source s
    void BFS(int s) {
        // Mark all vertices as not visited
        vector<bool> visited(V, false);

        // Create a queue for BFS
        queue<int> q;

        // Mark the current node as visited and enqueue it
        visited[s] = true;
        q.push(s);

        while (!q.empty()) {
            // Dequeue a vertex from queue and print it
            s = q.front();
            cout << s << " ";
            q.pop();

            // Get all adjacent vertices of the dequeued vertex s
            // If an adjacent has not been visited, then mark it visited and enqueue it
            for (auto i = adj[s].begin(); i != adj[s].end(); ++i) {
                if (!visited[*i]) {
                    visited[*i] = true;
                    q.push(*i);
                }
            }
        }
    }
};
`,python:`
from collections import defaultdict, deque

class Graph:
    def __init__(self):
        # Default dictionary to store graph
        self.graph = defaultdict(list)
    
    # Function to add an edge to graph
    def add_edge(self, u, v):
        self.graph[u].append(v)
    
    # Function to print BFS traversal from a given source
    def bfs(self, start):
        # Mark all the vertices as not visited
        visited = set()
        
        # Create a queue for BFS
        queue = deque()
        
        # Mark the start node as visited and enqueue it
        visited.add(start)
        queue.append(start)
        
        while queue:
            # Dequeue a vertex from queue and print it
            vertex = queue.popleft()
            print(vertex, end=" ")
            
            # Get all adjacent vertices of the dequeued vertex
            # If an adjacent has not been visited, mark it visited and enqueue it
            for neighbor in self.graph[vertex]:
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append(neighbor)

# Example usage
# g = Graph()
# g.add_edge(0, 1)
# g.add_edge(0, 2)
# g.add_edge(1, 2)
# g.add_edge(2, 0)
# g.add_edge(2, 3)
# g.add_edge(3, 3)
# 
# print("BFS traversal starting from vertex 2:")
# g.bfs(2)
`,java:`
import java.util.*;

class Graph {
    private int V;                  // Number of vertices
    private LinkedList<Integer>[] adj;  // Adjacency list
    
    // Constructor
    @SuppressWarnings("unchecked")
    Graph(int v) {
        V = v;
        adj = new LinkedList[v];
        for (int i = 0; i < v; ++i)
            adj[i] = new LinkedList<>();
    }
    
    // Function to add an edge to graph
    void addEdge(int v, int w) {
        adj[v].add(w);
    }
    
    // BFS traversal from a given source s
    void BFS(int s) {
        // Mark all the vertices as not visited (false)
        boolean[] visited = new boolean[V];
        
        // Create a queue for BFS
        LinkedList<Integer> queue = new LinkedList<>();
        
        // Mark the current node as visited and enqueue it
        visited[s] = true;
        queue.add(s);
        
        while (!queue.isEmpty()) {
            // Dequeue a vertex from queue and print it
            s = queue.poll();
            System.out.print(s + " ");
            
            // Get all adjacent vertices of the dequeued vertex s
            // If an adjacent has not been visited, mark it visited and enqueue it
            for (int n : adj[s]) {
                if (!visited[n]) {
                    visited[n] = true;
                    queue.add(n);
                }
            }
        }
    }
}
`},Qe=[{id:"200",platform:"leetcode",title:"Number of Islands",difficulty:"Medium",url:"https://leetcode.com/problems/number-of-islands/"},{id:"102",platform:"leetcode",title:"Binary Tree Level Order Traversal",difficulty:"Medium",url:"https://leetcode.com/problems/binary-tree-level-order-traversal/"},{id:"994",platform:"leetcode",title:"Rotting Oranges",difficulty:"Medium",url:"https://leetcode.com/problems/rotting-oranges/"},{id:"117D",platform:"codeforces",title:"Breadth-First Search",difficulty:"Medium",url:"https://codeforces.com/problemset/problem/1345/D"}],Xe=[{title:"Shortest Path in Unweighted Graphs",description:"BFS is used to find the shortest path in unweighted graphs, such as finding the minimum number of moves in a puzzle or game."},{title:"Web Crawlers",description:"Web crawlers use BFS to explore web pages by following links from a starting page, discovering and indexing content systematically."},{title:"Social Network Analysis",description:"BFS helps analyze social networks to find connections, mutual friends, or determine the degrees of separation between users."},{title:"Garbage Collection",description:"In programming languages, BFS is used in garbage collection algorithms to identify and collect unreachable objects in memory."}],Ye={c:`
struct Node {
    int data;
    struct Node* next;
};

// Function to create a new node
struct Node* createNode(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->next = NULL;
    return newNode;
}

// Function to insert at beginning
struct Node* insertAtBeginning(struct Node* head, int data) {
    struct Node* newNode = createNode(data);
    newNode->next = head;
    return newNode;
}

// Function to print the linked list
void printList(struct Node* head) {
    struct Node* current = head;
    while (current != NULL) {
        printf("%d -> ", current->data);
        current = current->next;
    }
    printf("NULL\\n");
}`,cpp:`
template <typename T>
class Node {
public:
    T data;
    Node* next;
    
    Node(T value) : data(value), next(nullptr) {}
};

template <typename T>
class LinkedList {
private:
    Node<T>* head;
    
public:
    LinkedList() : head(nullptr) {}
    
    // Insert at beginning
    void insertFront(T value) {
        Node<T>* newNode = new Node<T>(value);
        newNode->next = head;
        head = newNode;
    }
    
    // Print the list
    void print() {
        Node<T>* current = head;
        while (current != nullptr) {
            cout << current->data << " -> ";
            current = current->next;
        }
        cout << "nullptr" << endl;
    }
    
    // Destructor to free memory
    ~LinkedList() {
        Node<T>* current = head;
        while (current != nullptr) {
            Node<T>* next = current->next;
            delete current;
            current = next;
        }
    }
};`,python:`
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None
    
    def insert_front(self, data):
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node
    
    def print_list(self):
        current = self.head
        while current:
            print(f"{current.data} -> ", end="")
            current = current.next
        print("None")
    
    def search(self, key):
        current = self.head
        while current:
            if current.data == key:
                return True
            current = current.next
        return False`,java:`
class Node<T> {
    T data;
    Node<T> next;
    
    Node(T data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList<T> {
    private Node<T> head;
    
    // Insert at beginning
    public void insertFront(T data) {
        Node<T> newNode = new Node<>(data);
        newNode.next = head;
        head = newNode;
    }
    
    // Print the list
    public void printList() {
        Node<T> current = head;
        while (current != null) {
            System.out.print(current.data + " -> ");
            current = current.next;
        }
        System.out.println("null");
    }
    
    // Search for an element
    public boolean search(T key) {
        Node<T> current = head;
        while (current != null) {
            if (current.data.equals(key)) {
                return true;
            }
            current = current.next;
        }
        return false;
    }
}`},Ze=[{title:"Dynamic Memory Management",description:"Linked lists allow for efficient memory allocation and deallocation, making them ideal for systems with dynamic memory requirements."},{title:"Undo/Redo Operations",description:"Applications can use linked lists to implement undo/redo functionality by maintaining a history of operations."},{title:"Music Playlist",description:"Music players often use linked lists to manage playlists, allowing for easy insertion and removal of songs."},{title:"Task Scheduling",description:"Operating systems use linked lists for task scheduling and managing process queues."}],Je=[{id:"lc-206",title:"Reverse Linked List",platform:"leetcode",difficulty:"Easy",url:"https://leetcode.com/problems/reverse-linked-list/"},{id:"lc-21",title:"Merge Two Sorted Lists",platform:"leetcode",difficulty:"Easy",url:"https://leetcode.com/problems/merge-two-sorted-lists/"},{id:"lc-141",title:"Linked List Cycle",platform:"leetcode",difficulty:"Easy",url:"https://leetcode.com/problems/linked-list-cycle/"},{id:"lc-19",title:"Remove Nth Node From End of List",platform:"leetcode",difficulty:"Medium",url:"https://leetcode.com/problems/remove-nth-node-from-end-of-list/"},{id:"lc-23",title:"Merge k Sorted Lists",platform:"leetcode",difficulty:"Hard",url:"https://leetcode.com/problems/merge-k-sorted-lists/"}],et={c:`
#define MAX_VERTICES 100

// Graph representation using adjacency list
struct Graph {
    int vertices;
    int* visited;
    int** adj;
};

void DFS(struct Graph* graph, int vertex) {
    graph->visited[vertex] = 1;
    printf("%d ", vertex);
    
    for (int i = 0; i < graph->vertices; i++) {
        if (graph->adj[vertex][i] && !graph->visited[i]) {
            DFS(graph, i);
        }
    }
}`,cpp:`
class Graph {
private:
    int V; // number of vertices
    vector<vector<int>> adj;
    vector<bool> visited;
    
public:
    Graph(int vertices) : V(vertices) {
        adj.resize(V);
        visited.resize(V, false);
    }
    
    void addEdge(int v, int w) {
        adj[v].push_back(w);
    }
    
    void DFS(int v) {
        visited[v] = true;
        cout << v << " ";
        
        for (int adjacent : adj[v]) {
            if (!visited[adjacent]) {
                DFS(adjacent);
            }
        }
    }
    
    // DFS traversal starting from vertex v
    void DFSTraversal(int v) {
        fill(visited.begin(), visited.end(), false);
        DFS(v);
    }
};`,python:`
class Graph:
    def __init__(self):
        self.graph = {}
    
    def add_edge(self, u, v):
        if u not in self.graph:
            self.graph[u] = []
        self.graph[u].append(v)
    
    def dfs_util(self, vertex, visited):
        # Mark current vertex as visited
        visited.add(vertex)
        print(vertex, end=' ')
        
        # Recur for all adjacent vertices
        for neighbor in self.graph.get(vertex, []):
            if neighbor not in visited:
                self.dfs_util(neighbor, visited)
    
    def dfs(self, start_vertex):
        visited = set()
        self.dfs_util(start_vertex, visited)`,java:`
class Graph {
    private int V; // number of vertices
    private List<List<Integer>> adj;
    
    Graph(int vertices) {
        V = vertices;
        adj = new ArrayList<>();
        for (int i = 0; i < V; i++) {
            adj.add(new ArrayList<>());
        }
    }
    
    void addEdge(int v, int w) {
        adj.get(v).add(w);
    }
    
    void DFSUtil(int v, boolean[] visited) {
        visited[v] = true;
        System.out.print(v + " ");
        
        for (int neighbor : adj.get(v)) {
            if (!visited[neighbor]) {
                DFSUtil(neighbor, visited);
            }
        }
    }
    
    void DFS(int v) {
        boolean[] visited = new boolean[V];
        DFSUtil(v, visited);
    }
}`},tt=[{title:"Maze Solving",description:"DFS can find a path through a maze by exploring as far as possible along each branch before backtracking."},{title:"Topological Sorting",description:"Used in scheduling dependent tasks and build systems to determine the order of compilation tasks."},{title:"Connected Components",description:"Finding connected components in social networks or analyzing network connectivity."},{title:"Web Crawling",description:"Web crawlers use DFS to explore web pages by following links in a depth-first manner."}],rt=[{id:"lc-200",title:"Number of Islands",platform:"leetcode",difficulty:"Medium",url:"https://leetcode.com/problems/number-of-islands/"},{id:"lc-733",title:"Flood Fill",platform:"leetcode",difficulty:"Easy",url:"https://leetcode.com/problems/flood-fill/"},{id:"lc-207",title:"Course Schedule",platform:"leetcode",difficulty:"Medium",url:"https://leetcode.com/problems/course-schedule/"},{id:"cf-510C",title:"Fox And Names",platform:"codeforces",difficulty:"Medium",url:"https://codeforces.com/problemset/problem/510/C"},{id:"lc-417",title:"Pacific Atlantic Water Flow",platform:"leetcode",difficulty:"Medium",url:"https://leetcode.com/problems/pacific-atlantic-water-flow/"}],it={c:`
#define TABLE_SIZE 10

struct Node {
    int key;
    int value;
    struct Node* next;
};

struct HashTable {
    struct Node* table[TABLE_SIZE];
};

int hash(int key) {
    return key % TABLE_SIZE;
}

void insert(struct HashTable* ht, int key, int value) {
    int index = hash(key);
    
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->key = key;
    newNode->value = value;
    newNode->next = NULL;
    
    if (ht->table[index] == NULL) {
        ht->table[index] = newNode;
    } else {
        newNode->next = ht->table[index];
        ht->table[index] = newNode;
    }
}

int search(struct HashTable* ht, int key) {
    int index = hash(key);
    struct Node* current = ht->table[index];
    
    while (current != NULL) {
        if (current->key == key) {
            return current->value;
        }
        current = current->next;
    }
    
    return -1; // Not found
}`,cpp:`
template <typename K, typename V>
class HashTable {
private:
    static const int TABLE_SIZE = 10;
    
    struct Node {
        K key;
        V value;
        Node* next;
        Node(K k, V v) : key(k), value(v), next(nullptr) {}
    };
    
    Node* table[TABLE_SIZE];
    
    int hash(K key) {
        return std::hash<K>{}(key) % TABLE_SIZE;
    }
    
public:
    HashTable() {
        for (int i = 0; i < TABLE_SIZE; i++) {
            table[i] = nullptr;
        }
    }
    
    void insert(K key, V value) {
        int index = hash(key);
        Node* newNode = new Node(key, value);
        
        if (table[index] == nullptr) {
            table[index] = newNode;
        } else {
            newNode->next = table[index];
            table[index] = newNode;
        }
    }
    
    bool get(K key, V& value) {
        int index = hash(key);
        Node* current = table[index];
        
        while (current != nullptr) {
            if (current->key == key) {
                value = current->value;
                return true;
            }
            current = current->next;
        }
        
        return false;
    }
    
    bool remove(K key) {
        int index = hash(key);
        Node* current = table[index];
        Node* prev = nullptr;
        
        while (current != nullptr) {
            if (current->key == key) {
                if (prev == nullptr) {
                    table[index] = current->next;
                } else {
                    prev->next = current->next;
                }
                delete current;
                return true;
            }
            prev = current;
            current = current->next;
        }
        
        return false;
    }
};`,python:`
class HashTable:
    def __init__(self, size=10):
        self.size = size
        self.table = [[] for _ in range(self.size)]
    
    def _hash(self, key):
        return hash(key) % self.size
    
    def insert(self, key, value):
        index = self._hash(key)
        
        # Check if key exists and update
        for item in self.table[index]:
            if item[0] == key:
                item[1] = value
                return
        
        # If key doesn't exist, append new key-value pair
        self.table[index].append([key, value])
    
    def get(self, key):
        index = self._hash(key)
        
        for item in self.table[index]:
            if item[0] == key:
                return item[1]
        
        raise KeyError(f"Key '{key}' not found")
    
    def remove(self, key):
        index = self._hash(key)
        
        for i, item in enumerate(self.table[index]):
            if item[0] == key:
                self.table[index].pop(i)
                return
        
        raise KeyError(f"Key '{key}' not found")`,java:`
class HashTable<K, V> {
    private static final int TABLE_SIZE = 10;
    private Node<K, V>[] table;
    
    private static class Node<K, V> {
        K key;
        V value;
        Node<K, V> next;
        
        Node(K key, V value) {
            this.key = key;
            this.value = value;
        }
    }
    
    @SuppressWarnings("unchecked")
    public HashTable() {
        table = new Node[TABLE_SIZE];
    }
    
    private int hash(K key) {
        return Math.abs(key.hashCode() % TABLE_SIZE);
    }
    
    public void put(K key, V value) {
        int index = hash(key);
        Node<K, V> newNode = new Node<>(key, value);
        
        if (table[index] == null) {
            table[index] = newNode;
        } else {
            Node<K, V> current = table[index];
            
            // Update value if key exists
            while (current != null) {
                if (current.key.equals(key)) {
                    current.value = value;
                    return;
                }
                if (current.next == null) break;
                current = current.next;
            }
            
            // Add new node at the end of chain
            current.next = newNode;
        }
    }
    
    public V get(K key) {
        int index = hash(key);
        Node<K, V> current = table[index];
        
        while (current != null) {
            if (current.key.equals(key)) {
                return current.value;
            }
            current = current.next;
        }
        
        return null;
    }
}`},nt=[{title:"Symbol Tables and Caching",description:"Hash tables are used in compiler implementations to store variables, functions, and their attributes. They also serve as a foundation for caching systems to store frequently accessed data."},{title:"Database Indexing",description:"Hash-based indices in databases allow for O(1) lookup times for exact-match queries on indexed columns."},{title:"De-duplication",description:"Hash tables efficiently track unique elements in a dataset, commonly used in removing duplicates from arrays or streams of data."},{title:"Frequency Counting",description:"Count occurrences of elements in an array or stream, useful for analytics and data processing tasks."}],st=[{id:"lc-1",title:"Two Sum",platform:"leetcode",difficulty:"Easy",url:"https://leetcode.com/problems/two-sum/"},{id:"lc-217",title:"Contains Duplicate",platform:"leetcode",difficulty:"Easy",url:"https://leetcode.com/problems/contains-duplicate/"},{id:"lc-1512",title:"Number of Good Pairs",platform:"leetcode",difficulty:"Easy",url:"https://leetcode.com/problems/number-of-good-pairs/"},{id:"cf-4A",title:"Watermelon",platform:"codeforces",difficulty:"Easy",url:"https://codeforces.com/problemset/problem/4/A"},{id:"lc-49",title:"Group Anagrams",platform:"leetcode",difficulty:"Medium",url:"https://leetcode.com/problems/group-anagrams/"}],at={c:`
void computeLPS(char* pattern, int M, int* lps) {
    int len = 0;
    lps[0] = 0;  // lps[0] is always 0
 
    int i = 1;
    while (i < M) {
        if (pattern[i] == pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len != 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
}

void KMPSearch(char* pattern, char* text) {
    int M = strlen(pattern);
    int N = strlen(text);
 
    int lps[M];
    computeLPS(pattern, M, lps);
 
    int i = 0;  // index for text[]
    int j = 0;  // index for pattern[]
    while (i < N) {
        if (pattern[j] == text[i]) {
            j++;
            i++;
        }
 
        if (j == M) {
            printf("Found pattern at index %d\\n", i - j);
            j = lps[j - 1];
        } else if (i < N && pattern[j] != text[i]) {
            if (j != 0)
                j = lps[j - 1];
            else
                i = i + 1;
        }
    }
}
`,cpp:`
void computeLPS(string pattern, vector<int>& lps) {
    int m = pattern.length();
    int len = 0;
    
    lps[0] = 0;  // lps[0] is always 0
    
    int i = 1;
    while (i < m) {
        if (pattern[i] == pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len != 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
}

vector<int> kmpSearch(string text, string pattern) {
    vector<int> result;
    int n = text.length();
    int m = pattern.length();
    
    if (m == 0) return result;
    
    // Preprocess the pattern
    vector<int> lps(m, 0);
    computeLPS(pattern, lps);
    
    int i = 0;  // index for text[]
    int j = 0;  // index for pattern[]
    
    while (i < n) {
        if (pattern[j] == text[i]) {
            i++;
            j++;
        }
        
        if (j == m) {
            // Found pattern at index i-j
            result.push_back(i - j);
            j = lps[j - 1];
        } else if (i < n && pattern[j] != text[i]) {
            // Mismatch after j matches
            if (j != 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
    }
    
    return result;
}
`,python:`
def compute_lps(pattern):
    m = len(pattern)
    lps = [0] * m
    
    length = 0
    i = 1
    
    while i < m:
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        else:
            if length != 0:
                length = lps[length - 1]
            else:
                lps[i] = 0
                i += 1
    
    return lps

def kmp_search(text, pattern):
    if not pattern:
        return []
        
    n, m = len(text), len(pattern)
    result = []
    
    # Compute LPS array
    lps = compute_lps(pattern)
    
    i = 0  # index for text
    j = 0  # index for pattern
    
    while i < n:
        if pattern[j] == text[i]:
            i += 1
            j += 1
        
        if j == m:
            # Found a match
            result.append(i - j)
            j = lps[j - 1]
        elif i < n and pattern[j] != text[i]:
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1
    
    return result
`,java:`
void computeLPS(String pattern, int[] lps) {
    int m = pattern.length();
    int len = 0;
    
    lps[0] = 0; // lps[0] is always 0
    
    int i = 1;
    while (i < m) {
        if (pattern.charAt(i) == pattern.charAt(len)) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len != 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
}

List<Integer> kmpSearch(String text, String pattern) {
    List<Integer> result = new ArrayList<>();
    int n = text.length();
    int m = pattern.length();
    
    if (m == 0) return result;
    
    // Preprocess the pattern
    int[] lps = new int[m];
    computeLPS(pattern, lps);
    
    int i = 0; // index for text
    int j = 0; // index for pattern
    
    while (i < n) {
        if (pattern.charAt(j) == text.charAt(i)) {
            j++;
            i++;
        }
        
        if (j == m) {
            // Found pattern at index i-j
            result.add(i - j);
            j = lps[j - 1];
        } else if (i < n && pattern.charAt(j) != text.charAt(i)) {
            // Mismatch after j matches
            if (j != 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
    }
    
    return result;
}
`},ot=[{id:"28",platform:"leetcode",title:"Find the Index of the First Occurrence in a String",difficulty:"Easy",url:"https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/"},{id:"459",platform:"leetcode",title:"Repeated Substring Pattern",difficulty:"Easy",url:"https://leetcode.com/problems/repeated-substring-pattern/"},{id:"214",platform:"leetcode",title:"Shortest Palindrome",difficulty:"Hard",url:"https://leetcode.com/problems/shortest-palindrome/"},{id:"1392",platform:"leetcode",title:"Longest Happy Prefix",difficulty:"Hard",url:"https://leetcode.com/problems/longest-happy-prefix/"}],lt=[{title:"String Matching",description:"KMP is used for efficient pattern matching in text documents, compilers, IDEs, and other applications where finding substrings is important."},{title:"DNA Sequence Analysis",description:"In bioinformatics, KMP is used to find specific gene sequences within larger DNA sequences, enabling faster genomic analysis."},{title:"Plagiarism Detection",description:"KMP can be used to detect potential instances of copied text by efficiently finding matching patterns across multiple documents."},{title:"Network Intrusion Detection",description:"In cybersecurity, KMP can be used to scan network packets for specific byte patterns that might indicate malicious activity."},{title:"Data Compression",description:"Some data compression algorithms use KMP-like pattern matching to identify repeated sequences that can be efficiently encoded."}],ct={"binary-search":{component:X,title:"Binary Search Visualization",description:"Watch how binary search efficiently finds a target value by repeatedly dividing the search range in half. The amber bar shows the target value, the indigo bar shows the current middle element being compared, and the gray bars show the active search range."},"quick-sort":{component:pe,title:"Quick Sort Visualization",description:"See how Quick Sort partitions the array around a pivot element (shown in indigo). Elements being compared are highlighted in amber, and sorted elements turn green."},"breadth-first-search":{component:ve,title:"Breadth-First Search Visualization",description:"Observe how BFS explores a graph by visiting all neighbors of a node before moving to the next level. The blue node is currently being explored, orange nodes are in the queue waiting to be visited, and green nodes have been fully explored."},"depth-first-search":{component:Y,title:"Depth-First Search Visualization",description:"Watch how DFS explores a graph by following a path as far as possible before backtracking. The amber node is currently being explored, purple nodes are in the stack waiting to be visited, and green nodes have been fully explored."},"linked-list":{component:Z,title:"Linked List Operations Visualization",description:"Explore how linked list operations work through this interactive visualization. Insert new nodes at the end of the list, delete nodes from the beginning, and traverse the entire list to see how pointers connect each node to the next one."},"merge-sort":{component:Me,title:"Merge Sort Visualization",description:"Visualize how Merge Sort divides the array into halves, sorts each half recursively, and then merges the sorted halves to produce a fully sorted array. See the divide-and-conquer approach in action with stable sorting capabilities."},"heap-sort":{component:Ee,title:"Heap Sort Visualization",description:"Watch how Heap Sort builds a max-heap data structure and repeatedly extracts the maximum element to create a sorted array in ascending order."},"hash-table":{component:$e,title:"Hash Table Visualization",description:"Explore how hash tables work with collision resolution using chaining. See how items are inserted, looked up, and deleted based on their hash values."},"dynamic-programming":{component:X,title:"Dynamic Programming Visualization",description:"Visualize how dynamic programming breaks down complex problems into simpler subproblems and builds up solutions by storing intermediate results."},trie:{component:Y,title:"Trie Data Structure Visualization",description:"Explore how a trie efficiently stores and retrieves strings, enabling fast prefix matching, autocomplete, and dictionary operations."},"union-find":{component:Z,title:"Union-Find (Disjoint Set) Visualization",description:"See how the Union-Find data structure efficiently keeps track of elements partitioned into disjoint sets, with path compression and union by rank optimizations."},"kmp-algorithm":{component:Te,title:"KMP Pattern Matching Visualization",description:"Visualize how the Knuth-Morris-Pratt algorithm efficiently finds occurrences of a pattern in a string by using a preprocessed pattern table to avoid redundant comparisons."}},dt=t=>ct[t]||null,J={"binary-search":{implementations:qe,relatedProblems:Re.map(t=>({title:t.title,link:t.url,difficulty:t.difficulty})),useCases:_e.map(t=>t.description)},"quick-sort":{implementations:Be,relatedProblems:Ve.map(t=>({title:t.title,link:t.url,difficulty:t.difficulty})),useCases:De.map(t=>t.description)},"heap-sort":{implementations:ze,relatedProblems:Ke.map(t=>({title:t.title,link:t.url,difficulty:t.difficulty})),useCases:He.map(t=>t.description)},"merge-sort":{implementations:We,relatedProblems:Ue.map(t=>({title:t.title,link:t.url,difficulty:t.difficulty})),useCases:Ge.map(t=>t.description)},"breadth-first-search":{implementations:Oe,relatedProblems:Qe.map(t=>({title:t.title,link:t.url,difficulty:t.difficulty})),useCases:Xe.map(t=>t.description)},"linked-list":{implementations:Ye,relatedProblems:Je.map(t=>({title:t.title,link:t.url,difficulty:t.difficulty})),useCases:Ze.map(t=>t.description)},"depth-first-search":{implementations:et,relatedProblems:rt.map(t=>({title:t.title,link:t.url,difficulty:t.difficulty})),useCases:tt.map(t=>t.description)},"hash-table":{implementations:it,relatedProblems:st.map(t=>({title:t.title,link:t.url,difficulty:t.difficulty})),useCases:nt.map(t=>t.description)},"dynamic-programming":{implementations:{javascript:`function fibonacci(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibonacci(n-1, memo) + fibonacci(n-2, memo);
  return memo[n];
}`,python:`def fibonacci(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fibonacci(n-1, memo) + fibonacci(n-2, memo)
    return memo[n]`,java:`public class Fibonacci {
    private Map<Integer, Integer> memo = new HashMap<>();
    
    public int fibonacci(int n) {
        if (memo.containsKey(n)) return memo.get(n);
        if (n <= 1) return n;
        
        int result = fibonacci(n-1) + fibonacci(n-2);
        memo.put(n, result);
        return result;
    }
}`},relatedProblems:[{title:"Longest Common Subsequence",link:"https://leetcode.com/problems/longest-common-subsequence/",difficulty:"Medium"},{title:"Coin Change",link:"https://leetcode.com/problems/coin-change/",difficulty:"Medium"},{title:"Climbing Stairs",link:"https://leetcode.com/problems/climbing-stairs/",difficulty:"Easy"},{title:"Knapsack Problem",link:"https://leetcode.com/problems/ones-and-zeroes/",difficulty:"Medium"},{title:"Maximum Subarray",link:"https://leetcode.com/problems/maximum-subarray/",difficulty:"Easy"}],useCases:["Optimization problems requiring best decisions","Resource allocation and planning","Sequence alignment in computational biology","Shortest path algorithms in networks","Financial modeling and investment planning"]},trie:{implementations:{javascript:`class TrieNode {
  constructor() {
    this.children = {};
    this.isEndOfWord = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }
  
  insert(word) {
    let node = this.root;
    for (let char of word) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }
      node = node.children[char];
    }
    node.isEndOfWord = true;
  }
  
  search(word) {
    let node = this.root;
    for (let char of word) {
      if (!node.children[char]) return false;
      node = node.children[char];
    }
    return node.isEndOfWord;
  }
  
  startsWith(prefix) {
    let node = this.root;
    for (let char of prefix) {
      if (!node.children[char]) return false;
      node = node.children[char];
    }
    return true;
  }
}`,python:`class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end_of_word = False

class Trie:
    def __init__(self):
        self.root = TrieNode()
    
    def insert(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end_of_word = True
    
    def search(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.is_end_of_word
    
    def starts_with(self, prefix):
        node = self.root
        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]
        return True`,java:`class TrieNode {
    Map<Character, TrieNode> children = new HashMap<>();
    boolean isEndOfWord;
}

class Trie {
    private TrieNode root;
    
    public Trie() {
        root = new TrieNode();
    }
    
    public void insert(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            if (!node.children.containsKey(c)) {
                node.children.put(c, new TrieNode());
            }
            node = node.children.get(c);
        }
        node.isEndOfWord = true;
    }
    
    public boolean search(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            if (!node.children.containsKey(c)) return false;
            node = node.children.get(c);
        }
        return node.isEndOfWord;
    }
    
    public boolean startsWith(String prefix) {
        TrieNode node = root;
        for (char c : prefix.toCharArray()) {
            if (!node.children.containsKey(c)) return false;
            node = node.children.get(c);
        }
        return true;
    }
}`},relatedProblems:[{title:"Implement Trie (Prefix Tree)",link:"https://leetcode.com/problems/implement-trie-prefix-tree/",difficulty:"Medium"},{title:"Word Search II",link:"https://leetcode.com/problems/word-search-ii/",difficulty:"Hard"},{title:"Design Add and Search Words Data Structure",link:"https://leetcode.com/problems/design-add-and-search-words-data-structure/",difficulty:"Medium"},{title:"Replace Words",link:"https://leetcode.com/problems/replace-words/",difficulty:"Medium"},{title:"Maximum XOR of Two Numbers in an Array",link:"https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",difficulty:"Medium"}],useCases:["Autocomplete and predictive text","Spell checkers","IP routing in network routers","Word games and board games","Dictionary implementations"]},"union-find":{implementations:{javascript:`class UnionFind {
  constructor(n) {
    this.parent = Array(n).fill().map((_, i) => i);
    this.rank = Array(n).fill(0);
  }
  
  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]); // Path compression
    }
    return this.parent[x];
  }
  
  union(x, y) {
    const rootX = this.find(x);
    const rootY = this.find(y);
    
    if (rootX === rootY) return false;
    
    // Union by rank
    if (this.rank[rootX] < this.rank[rootY]) {
      this.parent[rootX] = rootY;
    } else if (this.rank[rootX] > this.rank[rootY]) {
      this.parent[rootY] = rootX;
    } else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
    }
    
    return true;
  }
  
  connected(x, y) {
    return this.find(x) === this.find(y);
  }
}`,python:`class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
    
    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # Path compression
        return self.parent[x]
    
    def union(self, x, y):
        root_x = self.find(x)
        root_y = self.find(y)
        
        if root_x == root_y:
            return False
        
        # Union by rank
        if self.rank[root_x] < self.rank[root_y]:
            self.parent[root_x] = root_y
        elif self.rank[root_x] > self.rank[root_y]:
            self.parent[root_y] = root_x
        else:
            self.parent[root_y] = root_x
            self.rank[root_x] += 1
        
        return True
    
    def connected(self, x, y):
        return self.find(x) == self.find(y)`,java:`class UnionFind {
    private int[] parent;
    private int[] rank;
    
    public UnionFind(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }
    }
    
    public int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);  // Path compression
        }
        return parent[x];
    }
    
    public boolean union(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);
        
        if (rootX == rootY) return false;
        
        // Union by rank
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
        
        return true;
    }
    
    public boolean connected(int x, int y) {
        return find(x) == find(y);
    }
}`},relatedProblems:[{title:"Number of Provinces",link:"https://leetcode.com/problems/number-of-provinces/",difficulty:"Medium"},{title:"Redundant Connection",link:"https://leetcode.com/problems/redundant-connection/",difficulty:"Medium"},{title:"Accounts Merge",link:"https://leetcode.com/problems/accounts-merge/",difficulty:"Medium"},{title:"Graph Valid Tree",link:"https://leetcode.com/problems/graph-valid-tree/",difficulty:"Medium"},{title:"Satisfiability of Equality Equations",link:"https://leetcode.com/problems/satisfiability-of-equality-equations/",difficulty:"Medium"}],useCases:["Network connectivity problems","Image processing for connected components","Social network friend clusters","Detecting cycles in undirected graphs","Kruskal's minimum spanning tree algorithm"]},"kmp-algorithm":{implementations:at,relatedProblems:ot.map(t=>({title:t.title,link:t.url,difficulty:t.difficulty})),useCases:lt.map(t=>t.description)}},ut=({variants:t,children:n})=>e.jsx(_.div,{initial:"hidden",animate:"visible",exit:"hidden",variants:t,className:"w-full",children:n}),mt=({algorithm:t})=>{var C;const[n,s]=i.useState("description"),[m,d]=i.useState(!1),h=String(t.id),p=h&&J[h]?J[h]:null,l=h?dt(h):null,S={hidden:{opacity:0,y:20,scale:.95},visible:{opacity:1,y:0,scale:1,transition:{type:"spring",stiffness:300,damping:30}}},I={inactive:{opacity:.65,scale:.95,transition:{duration:.2}},active:{opacity:1,scale:1,transition:{duration:.2}}};return i.useEffect(()=>{const j=setTimeout(()=>d(!0),100);return()=>clearTimeout(j)},[]),e.jsx("div",{className:"min-h-screen bg-gray-900",children:e.jsxs("div",{className:"container mx-auto px-4 py-12 max-w-4xl",children:[e.jsxs(ee,{to:"/algorithms",className:"inline-flex items-center text-indigo-400 font-medium mb-8 hover:text-indigo-300 transition-colors group",children:[e.jsx(_.svg,{className:"w-5 h-5 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",initial:{x:0},whileHover:{x:-4},transition:{type:"spring",stiffness:400,damping:20},children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M15 19l-7-7 7-7"})}),e.jsxs("span",{className:"relative",children:["Back to Algorithms",e.jsx(_.span,{className:"absolute bottom-0 left-0 w-full h-0.5 bg-indigo-400 origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform",initial:{scaleX:0},whileHover:{scaleX:1},transition:{duration:.2}})]})]}),e.jsxs(_.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.5},className:"space-y-8",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("h1",{className:"text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500",children:t.name}),e.jsxs("div",{className:"flex flex-wrap justify-center gap-4",children:[e.jsx(_.span,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{duration:.3},className:"px-4 py-2 bg-gray-800/50 text-gray-200 text-sm rounded-full border border-gray-700/30 backdrop-blur-sm shadow-lg",children:t.category}),e.jsxs(_.span,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{duration:.3,delay:.1},className:"px-4 py-2 bg-green-900/30 text-green-200 text-sm rounded-full border border-green-700/30 backdrop-blur-sm shadow-lg",children:["Time: ",t.timeComplexity]}),e.jsxs(_.span,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{duration:.3,delay:.2},className:"px-4 py-2 bg-blue-900/30 text-blue-200 text-sm rounded-full border border-blue-700/30 backdrop-blur-sm shadow-lg",children:["Space: ",t.spaceComplexity]})]})]}),e.jsx("nav",{className:"border-b border-gray-700/50",children:e.jsx("div",{className:"flex flex-wrap justify-center gap-x-8 gap-y-2 px-2",children:["description","implementation","use-cases","related-problems"].map(j=>e.jsx(_.button,{variants:I,animate:n===j?"active":"inactive",whileHover:{scale:1.05},className:`pb-2 px-4 capitalize transition-colors ${n===j?"border-b-2 border-indigo-400 text-indigo-400 font-medium":"text-gray-400 hover:text-gray-300"}`,onClick:()=>s(j),children:j.replace("-"," ")},j))})}),e.jsx(G,{mode:"wait",children:e.jsxs(ut,{variants:S,children:[n==="description"&&e.jsxs("div",{className:"prose prose-invert max-w-none",children:[e.jsx("h2",{className:"text-xl font-semibold mb-4 text-white",children:"Description"}),e.jsx("p",{className:"text-gray-300",children:t.description}),"                ",m&&l&&e.jsxs("div",{className:`p-8 rounded-xl border border-gray-700/50 backdrop-blur-sm transform hover:scale-[1.02] transition-transform
    ${h==="breadth-first-search"||h==="depth-first-search"||h==="linked-list"?"mt-8 bg-grey-800/40 min-h-[700px]":"mt-8 bg-gray-800/50"}`,children:[e.jsx(_.h3,{initial:{opacity:0,y:-10},animate:{opacity:1,y:0},className:"text-xl font-medium mb-6 text-gray-200 text-center",children:l.title}),e.jsxs("div",{className:"relative h-800 bg-gray-900/80 shadow-xl rounded-xl overflow-hidden",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-b from-gray-900/10 to-gray-900/40"}),"                      ",e.jsx("div",{className:"relative z-10 w-full h-full",children:l.component&&te.createElement(l.component)})]}),e.jsx(_.p,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.3},className:"text-sm text-gray-300 mt-6 text-center max-w-2xl mx-auto",children:l.description})]})]}),n==="implementation"&&e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-semibold mb-4 text-white",children:"Implementation"}),"                  ",p!=null&&p.implementations?e.jsx(oe,{implementations:p.implementations}):t.implementation?e.jsx("pre",{className:"bg-gray-800 p-4 rounded-lg overflow-x-auto text-gray-300",children:e.jsx("code",{children:t.implementation})}):e.jsx("div",{className:"bg-gray-800 border border-gray-700 rounded-lg p-4 text-center text-gray-400",children:e.jsx("p",{children:"No implementation available for this algorithm."})})]}),n==="use-cases"&&e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-semibold mb-4 text-white",children:"Use Cases"}),"                  ",p!=null&&p.useCases?e.jsx(ce,{useCases:Array.isArray(p.useCases)&&typeof p.useCases[0]=="string"?p.useCases.map(j=>({title:"Use Case",description:j})):p.useCases}):e.jsx("ul",{className:"list-disc pl-6 text-gray-300",children:(C=t.useCases)==null?void 0:C.map((j,B)=>e.jsx("li",{className:"mb-2",children:j},B))})]}),n==="related-problems"&&e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-semibold mb-4 text-white",children:"Related Problems"}),"                  ",p!=null&&p.relatedProblems?e.jsx(ue,{problems:p.relatedProblems.map(j=>"link"in j&&!("url"in j)?{id:j.id||"N/A",platform:j.platform||"other",title:j.title,difficulty:j.difficulty,url:j.link}:j)}):e.jsx("div",{className:"bg-gray-800 border border-gray-700 rounded-lg p-4 text-center text-gray-300",children:e.jsx("p",{children:"No related problems available for this algorithm."})})]})]})})]})]})})};class ht extends i.Component{constructor(n){super(n),this.state={hasError:!1}}static getDerivedStateFromError(n){return{hasError:!0}}componentDidCatch(n,s){console.error("Algorithm Detail Error:",n,s)}render(){return this.state.hasError?e.jsxs("div",{className:"text-center p-8 min-h-screen bg-gray-900 flex flex-col items-center justify-center",children:[e.jsxs("div",{className:"text-red-400 mb-6 bg-red-900/20 p-6 rounded-lg border border-red-700/30 max-w-lg",children:[e.jsx("h2",{className:"text-xl font-semibold mb-2",children:"Oops! Something went wrong"}),e.jsx("p",{children:"We're having trouble displaying this algorithm."})]}),e.jsx("button",{className:"mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-colors",onClick:()=>window.location.href="/algoverse/algorithms",children:"Return to Algorithms"})]}):this.props.children}}const vt=()=>{const{id:t}=re(),n=ie(),[s,m]=i.useState(null),[d,h]=i.useState(!0),[p,l]=i.useState(null);return i.useEffect(()=>{(async()=>{var I;if(!t){l("No algorithm ID provided"),h(!1);return}try{h(!0);const C=await ne.getAlgorithmById(t);if(!C){l("Algorithm not found");return}if(!C.name){l("Invalid algorithm data: missing name");return}m({...C,id:String(C.id),name:String(C.name),category:String(C.category),timeComplexity:String(C.timeComplexity),spaceComplexity:String(C.spaceComplexity),description:String(C.description),implementation:String(C.implementation),useCases:((I=C.useCases)==null?void 0:I.map(String))||[],examples:C.examples||[]})}catch(C){console.error("Error fetching algorithm:",C),l(C instanceof Error?C.message:"Failed to load algorithm")}finally{h(!1)}})()},[t,n]),d?e.jsx("div",{className:"flex justify-center items-center min-h-screen bg-gray-900",children:e.jsxs("div",{className:"flex flex-col items-center",children:[e.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500 mb-4"}),e.jsx("p",{className:"text-gray-400",children:"Loading algorithm details..."})]})}):p||!s?e.jsxs("div",{className:"text-center p-8 min-h-screen bg-gray-900 flex flex-col items-center justify-center",children:[e.jsxs("div",{className:"text-amber-400 mb-6 bg-amber-900/20 p-6 rounded-lg border border-amber-700/30 max-w-lg",children:[e.jsx("h2",{className:"text-xl font-semibold mb-2",children:p?"Error":"Not Found"}),e.jsx("p",{children:p||"The algorithm you're looking for could not be found."})]}),e.jsx("button",{className:"mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-colors",onClick:()=>n("/algorithms"),children:"Return to Algorithms"})]}):e.jsx(ht,{children:e.jsx(mt,{algorithm:s})})};export{vt as default};
//# sourceMappingURL=AlgorithmDetailPage-rR0HaOli.js.map
