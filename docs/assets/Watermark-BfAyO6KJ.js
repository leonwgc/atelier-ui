import{t as e}from"./jsx-runtime-CYGnTMa3.js";import{k as t}from"./index-DklxuPHj.js";var n=e(),r=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%22120%22%20height%3D%2280%22%20fill%3D%22%23685cf6%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2240%22%20r%3D%2224%22%20fill%3D%22%23f0efff%22%2F%3E%3C%2Fsvg%3E`;function i(){return(0,n.jsx)(t,{content:[`Aurora`,`Internal`],children:(0,n.jsx)(`div`,{style:{minHeight:160},children:`Aurora Studio`})})}function a(){return(0,n.jsx)(t,{content:`Studio`,image:r,children:(0,n.jsx)(`div`,{style:{minHeight:160},children:`Aurora Studio`})})}function o(){return(0,n.jsx)(t,{content:`Studio`,width:90,children:(0,n.jsx)(`div`,{style:{minHeight:160},children:`Aurora Studio`})})}function s(){return(0,n.jsx)(t,{content:`Studio`,height:48,children:(0,n.jsx)(`div`,{style:{minHeight:160},children:`Aurora Studio`})})}function c(){return(0,n.jsx)(t,{content:`Studio`,rotate:-45,children:(0,n.jsx)(`div`,{style:{minHeight:160},children:`Aurora Studio`})})}function l(){return(0,n.jsx)(t,{content:`Studio`,zIndex:1400,children:(0,n.jsx)(`div`,{style:{minHeight:160},children:`Aurora Studio`})})}function u(){return(0,n.jsx)(t,{content:`Studio`,gap:[24,24],children:(0,n.jsx)(`div`,{style:{minHeight:160},children:`Aurora Studio`})})}function d(){return(0,n.jsx)(t,{content:`Studio`,offset:[8,16],children:(0,n.jsx)(`div`,{style:{minHeight:160},children:`Aurora Studio`})})}function f(){return(0,n.jsx)(t,{content:`Studio`,font:{color:`rgba(104, 92, 246, .4)`,fontSize:18},children:(0,n.jsx)(`div`,{style:{minHeight:160},children:`Aurora Studio`})})}function p(){return(0,n.jsx)(t,{content:`Studio`,fullscreen:!0,children:(0,n.jsx)(`div`,{style:{minHeight:160},children:`Aurora Studio`})})}function m(){return(0,n.jsx)(t,{content:`Studio`,children:(0,n.jsx)(`strong`,{children:`Aurora Studio`})})}var h=[{prop:`content`,Demo:i,code:`import { Watermark } from 'atelier-ui/watermark';

export default function ContentExample() {
  return (
    <Watermark content={['Aurora', 'Internal']}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}`},{prop:`image`,Demo:a,code:`import { Watermark } from 'atelier-ui/watermark';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function ImageExample() {
  return (
    <Watermark content="Studio" image={swatch}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}`},{prop:`width`,Demo:o,code:`import { Watermark } from 'atelier-ui/watermark';

export default function WidthExample() {
  return (
    <Watermark content="Studio" width={90}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}`},{prop:`height`,Demo:s,code:`import { Watermark } from 'atelier-ui/watermark';

export default function HeightExample() {
  return (
    <Watermark content="Studio" height={48}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}`},{prop:`rotate`,Demo:c,code:`import { Watermark } from 'atelier-ui/watermark';

export default function RotateExample() {
  return (
    <Watermark content="Studio" rotate={-45}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}`},{prop:`zIndex`,Demo:l,code:`import { Watermark } from 'atelier-ui/watermark';

export default function ZIndexExample() {
  return (
    <Watermark content="Studio" zIndex={1400}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}`},{prop:`gap`,Demo:u,code:`import { Watermark } from 'atelier-ui/watermark';

export default function GapExample() {
  return (
    <Watermark content="Studio" gap={[24, 24]}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}`},{prop:`offset`,Demo:d,code:`import { Watermark } from 'atelier-ui/watermark';

export default function OffsetExample() {
  return (
    <Watermark content="Studio" offset={[8, 16]}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}`},{prop:`font`,Demo:f,code:`import { Watermark } from 'atelier-ui/watermark';

export default function FontExample() {
  return (
    <Watermark content="Studio" font={{ color: 'rgba(104, 92, 246, .4)', fontSize: 18 }}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}`},{prop:`fullscreen`,Demo:p,code:`import { Watermark } from 'atelier-ui/watermark';

export default function FullscreenExample() {
  return (
    <Watermark content="Studio" fullscreen>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}`},{prop:`children`,Demo:m,code:`import { Watermark } from 'atelier-ui/watermark';

export default function ChildrenExample() {
  return (
    <Watermark content="Studio">
      <strong>Aurora Studio</strong>
    </Watermark>
  );
}`}];export{h as default};