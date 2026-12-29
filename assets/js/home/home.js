// Runs in <head>. .play = the game may show, .fly = the pinned flight may show. Without them the page is plain text.
(()=>{const h=document.documentElement,$=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)');
h.classList.add('play');if(!RM.matches)h.classList.add('fly');RM.addEventListener('change',()=>{if(RM.matches)h.classList.remove('fly')});
// a script that never arrived, or broke while starting, must not leave a dead game or an empty flight
document.addEventListener('DOMContentLoaded',()=>{if(!window.GAME)h.classList.remove('play');if(!window.RIDE)h.classList.remove('fly')});
// phones get the scene in the page flow; wider screens get it behind the headline
window.place=mob=>{const o=document.querySelector('.open'),g=o.querySelector('.stage'),kids=[$('play'),$('asc'),$('you'),$('tag'),$('hold')],tap=mob||matchMedia('(hover:none)').matches;let b=$('scene');
 if(mob){if(!b){b=document.createElement('div');b.id='scene';g.append(b)}b.append(...kids)}else{o.prepend(...kids);if(b)b.remove()}
 $('hint').textContent=tap?'Tap the floor':'Move your mouse';$('how').textContent=tap?"Tap the floor to walk, then hide. The camera can't see into the shadows.":"Hide behind a block. White is what the camera sees. It can't see into the shadows."};
window.RET=(r,px)=>{const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:'#cfae0d',toneMapped:false,transparent:true}),k=new THREE.MeshBasicMaterial({color:'#151510',toneMapped:false,transparent:true}),a=(q,x=0,y=0,z=m)=>{const o=new THREE.Mesh(q,z);o.position.set(x,y,0);g.add(o)};a(new THREE.RingGeometry(r-px/2,r+px/2,200));for(let i=0;i<120;i++)if(i<12||i>48)a(new THREE.RingGeometry(r*1.07-px/2,r*1.07+px/2,3,1,i/120*Math.PI*2,.03));a(new THREE.PlaneGeometry(r*2.54,px));for(const s of[-1,1])a(new THREE.PlaneGeometry(px*1.2,px*11),s*r*1.27,0,k);g.userData.m=[m,k];return g};
})();
