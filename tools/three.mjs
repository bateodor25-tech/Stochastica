/* Makes assets/vendor/three.min.js: Three.js with only the parts that assets/js/stage.js uses, as a classic script that sets window.THREE3.
   Every material of the stage has its own shader, so the shader texts that come with Three.js are left out.
   In an empty folder outside the repository: npm i three esbuild, then node <repository>/tools/three.mjs */
import fs from'node:fs';import path from'node:path';import{createRequire}from'node:module';import{fileURLToPath}from'node:url';
const here=process.cwd(),{build}=createRequire(path.join(here,'x.js'))('esbuild'),out=path.join(path.dirname(fileURLToPath(import.meta.url)),'../assets/vendor/three.min.js');
const names='WebGLRenderer,Scene,PerspectiveCamera,Mesh,Points,BufferGeometry,BufferAttribute,InstancedBufferGeometry,InstancedBufferAttribute,ShaderMaterial,DoubleSide,DynamicDrawUsage,Color,Vector2,Vector3,Vector4,GreaterDepth,LessEqualDepth,REVISION',version=JSON.parse(fs.readFileSync(path.join(here,'node_modules/three/package.json'),'utf8')).version;
const keep=/(colorspace_pars_fragment|tonemapping_pars_fragment|default_vertex|default_fragment)/;
await build({stdin:{contents:`import{${names}}from'three/src/Three.js';window.THREE3={${names}};`,resolveDir:here},bundle:true,minify:true,format:'iife',target:'es2020',legalComments:'none',outfile:out,
 banner:{js:`/*! Three.js ${version}, the parts used by stage.js. Copyright 2010-2026 Three.js Authors. SPDX-License-Identifier: MIT, https://github.com/mrdoob/three.js/blob/dev/LICENSE */`},
 plugins:[{name:'slim',setup(b){b.onLoad({filter:/shaders[\\/](ShaderChunk|ShaderLib)[\\/].*\.glsl\.js$/},a=>keep.test(a.path)?null:{contents:/ShaderLib[\\/]/.test(a.path)?'export const vertex="",fragment="";':'export default "";',loader:'js'});}}]});
console.log('three.min.js',fs.statSync(out).size,'bytes');
