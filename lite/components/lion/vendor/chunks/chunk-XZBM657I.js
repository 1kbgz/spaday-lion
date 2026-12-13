import{a as w,b as l,c as g}from"./chunk-5G3K6R3U.js";import{a as p,d as v}from"./chunk-MUI3SEJC.js";import{g as C}from"./chunk-D2G323VL.js";var a=(s,t)=>{let e=s._$AN;if(e===void 0)return!1;for(let i of e)i._$AO?.(t,!1),a(i,t);return!0},_=s=>{let t,e;do{if((t=s._$AM)===void 0)break;e=t._$AN,e.delete(s),s=t}while(e?.size===0)},y=s=>{for(let t;t=s._$AM;s=t){let e=t._$AN;if(e===void 0)t._$AN=e=new Set;else if(e.has(s))break;e.add(s),k(t)}};function b(s){this._$AN!==void 0?(_(this),this._$AM=s,y(this)):this._$AM=s}function D(s,t=!1,e=0){let i=this._$AH,n=this._$AN;if(n!==void 0&&n.size!==0)if(t)if(Array.isArray(i))for(let r=e;r<i.length;r++)a(i[r],!1),_(i[r]);else i!=null&&(a(i,!1),_(i));else a(this,s)}var k=s=>{s.type==w.CHILD&&(s._$AP??=D,s._$AQ??=b)},$=class extends g{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),y(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(a(this,t),_(this))}setValue(t){if(v(this._$Ct))this._$Ct._$AI(t,this);else{let e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}};var d=class{constructor(t){this.G=t}disconnect(){this.G=void 0}reconnect(t){this.G=t}deref(){return this.G}},f=class{constructor(){this.Y=void 0,this.Z=void 0}get(){return this.Y}pause(){this.Y??=new Promise(t=>this.Z=t)}resume(){this.Z?.(),this.Y=this.Z=void 0}};var P=s=>!p(s)&&typeof s.then=="function",x=1073741823,A=class extends ${constructor(){super(...arguments),this._$Cwt=x,this._$Cbt=[],this._$CK=new d(this),this._$CX=new f}render(...t){return t.find(e=>!P(e))??C}update(t,e){let i=this._$Cbt,n=i.length;this._$Cbt=e;let r=this._$CK,m=this._$CX;this.isConnected||this.disconnected();for(let o=0;o<e.length&&!(o>this._$Cwt);o++){let c=e[o];if(!P(c))return this._$Cwt=o,c;o<n&&c===i[o]||(this._$Cwt=x,n=0,Promise.resolve(c).then(async N=>{for(;m.get();)await m.get();let h=r.deref();if(h!==void 0){let u=h._$Cbt.indexOf(c);u>-1&&u<h._$Cwt&&(h._$Cwt=u,h.setValue(N))}}))}return C}disconnected(){this._$CK.disconnect(),this._$CX.pause()}reconnected(){this._$CK.reconnect(this),this._$CX.resume()}},z=l(A);export{$ as a,z as b};
/*! Bundled license information:

lit-html/async-directive.js:
lit-html/directives/until.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/private-async-helpers.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
