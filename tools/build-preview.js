'use strict';
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),names=['scene','theme','recording','state','screen'];
let bundle='(function(){const modules={},cache={};function req(n){n=n.replace(/^\\.\\//,"");if(cache[n])return cache[n].exports;if(!modules[n])throw Error(n);const m=cache[n]={exports:{}};modules[n](req,m,m.exports);return m.exports;}\n';
for(const n of names)bundle+='modules['+JSON.stringify(n)+']=function(require,module,exports){\n'+fs.readFileSync(path.join(root,'apps/m_vision',n+'.js'),'utf8')+'\n};\n';
bundle+=fs.readFileSync(path.join(root,'preview/browser.js'),'utf8')+'\n})();';
const html=fs.readFileSync(path.join(root,'preview/index.html'),'utf8').replace('<!--BUNDLE-->',()=>'<script>'+bundle.replace(/<\/script/gi,'<\\/script')+'</script>');
fs.mkdirSync(path.join(root,'dist'),{recursive:true});fs.writeFileSync(path.join(root,'dist','M_Vision_Startup.html'),html);console.log('Open dist/M_Vision_Startup.html locally');
