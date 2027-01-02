const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./bundler-BlI0jpU4.js","./rolldown-runtime-BLXQ4ufn.js","./map-3iJH3pP2.js","./map-CHb-Y7d5.js"])))=>i.map(i=>d[i]);
import{t as mt}from"./preload-helper-D4qXyG4U.js";import{$ as gt,$a as gn,$i as r1,$r as i,A as a,Ao as o,Ar as s,Bi as c,Dr as l,Dt as u,En as d,Eo as f,Fi as p,G as m,Gn as h,Ha as g,Hn as _,Ht as v,Ja as y,Jr as b,Ki as x,Lt as S,Mo as C,Mt as w,Ni as T,No as E,Nt as ee,O as D,Oo as O,Pi as te,Qa as ne,Qi as re,Rn as k,Rt as A,So as j,St as ie,U as M,Un as ae,Ut as N,V as oe,Va as P,Wi as se,Wn as F,Xa as ce,Yt as le,_r as ue,an as de,ar as fe,b as pe,bo as me,br as he,bt as ge,cr as _e,d as et,do as tt,dt as nt,ea as rt,ei as it,eo as at,et as ot,fa as st,ft as ct,gr as lt,in as ut,io as dt,ir as ft,j as pt,ja as e,jr as ht,ko as t,kr as _t,mr as en,mt as tn,no as nn,on as rn,or as an,pn as on,po as sn,qa as cn,qt as ln,ro,rr as dn,sr as fn,ta as I,to,tt as mn,uo,ut as n,vo as _n,vt as er,wo as L,xo as tr,xr as nr,yo as rr,yt as R,zi as ir}from"./three.core-BRPD6t4a.js";import{A as ar,C as or,D as sr,E as cr,F as lr,M as z,N as ur,O as dr,P as fr,S as pr,T as mr,_ as B,a as hr,b as gr,c as _r,d as ei,f as ti,g as ni,h as ri,i as ii,j as ai,k as oi,l as si,m as ci,n as li,o as ui,p as di,r as fi,s as V,t as pi,u as mi,v as hi,w as gi,x as _i,y as ea}from"./map-CHb-Y7d5.js";function ta(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function na(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var H={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ra=class extends tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new mn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new D(5,5,5),i=new I({name:`CubemapFromEquirect`,uniforms:_n(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new fe(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=k),new gt(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ia=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gt(1,10,null),this._boxMesh=new fe(new D(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ca(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sa(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ca(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sa(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function aa(e,t,n){return new ra(e,{minFilter:_,generateMipmaps:t,type:le,colorSpace:F,depthBuffer:n})}function oa(e,t,n){return new I({name:e,uniforms:t,vertexShader:H.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function sa(e){return oa(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ca(e){return oa(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var la=256,ua=256,da=512,fa=class{constructor(e){this._cubeMapGenerator=new ia(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(j(6/i),16),la),o=Math.min(2*a,ua),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=aa(a,!1,!1),n.texture.minFilter=k);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=oa(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(j(n),ua),da);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=aa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},U={common:{diffuse:{value:new M(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new dn},alphaMap:{value:null},alphaMapTransform:{value:new dn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dn}},envmap:{envMap:{value:null},envMapRotation:{value:new dn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dn},normalScale:{value:new nn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new M(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new M(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dn},alphaTest:{value:0},uvTransform:{value:new dn}},sprite:{diffuse:{value:new M(0xffffff)},opacity:{value:1},center:{value:new nn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dn},alphaMap:{value:null},alphaMapTransform:{value:new dn},alphaTest:{value:0}}},pa={basic:{uniforms:t([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:H.meshbasic_vert,fragmentShader:H.meshbasic_frag},lambert:{uniforms:t([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new M(0)},envMapIntensity:{value:1}}]),vertexShader:H.meshlambert_vert,fragmentShader:H.meshlambert_frag},phong:{uniforms:t([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new M(0)},specular:{value:new M(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:H.meshphong_vert,fragmentShader:H.meshphong_frag},standard:{uniforms:t([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new M(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag},toon:{uniforms:t([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new M(0)}}]),vertexShader:H.meshtoon_vert,fragmentShader:H.meshtoon_frag},matcap:{uniforms:t([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:H.meshmatcap_vert,fragmentShader:H.meshmatcap_frag},points:{uniforms:t([U.points,U.fog]),vertexShader:H.points_vert,fragmentShader:H.points_frag},dashed:{uniforms:t([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H.linedashed_vert,fragmentShader:H.linedashed_frag},depth:{uniforms:t([U.common,U.displacementmap]),vertexShader:H.depth_vert,fragmentShader:H.depth_frag},normal:{uniforms:t([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:H.meshnormal_vert,fragmentShader:H.meshnormal_frag},sprite:{uniforms:t([U.sprite,U.fog]),vertexShader:H.sprite_vert,fragmentShader:H.sprite_frag},background:{uniforms:{uvTransform:{value:new dn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H.background_vert,fragmentShader:H.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dn}},vertexShader:H.backgroundCube_vert,fragmentShader:H.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H.cube_vert,fragmentShader:H.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H.equirect_vert,fragmentShader:H.equirect_frag},distance:{uniforms:t([U.common,U.displacementmap,{referencePosition:{value:new ro},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:H.distance_vert,fragmentShader:H.distance_frag},shadow:{uniforms:t([U.lights,U.fog,{color:{value:new M(0)},opacity:{value:1}}]),vertexShader:H.shadow_vert,fragmentShader:H.shadow_frag}};pa.physical={uniforms:t([pa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dn},clearcoatNormalScale:{value:new nn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dn},sheen:{value:0},sheenColor:{value:new M(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dn},transmissionSamplerSize:{value:new nn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dn},attenuationDistance:{value:0},attenuationColor:{value:new M(0)},specularColor:{value:new M(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dn},anisotropyVector:{value:new nn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dn}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag};var ma={r:0,b:0,g:0},ha=new ft,ga=new dn;ga.set(-1,0,0,0,1,0,0,0,1);function _a(e,t,n,r,i,a){let o=new M(0),s=i===!0?0:1,c,l,u=null,d=0,p=null,h=new WeakMap,g=null;function _(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=h.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},h.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;g===null&&(g=new fa(e)),r.renderTarget=g.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function v(t,r){t.getRGB(ma,f(e)),n.buffers.color.setClear(ma.r,ma.g,ma.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,v(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,v(o,s)},render:function(t){let r=!1,i=_(t);i===null?v(o,s):i&&i.isColor&&(v(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=_(n);i&&i.isCubeTexture?(l===void 0&&(l=new fe(new D(1,1,1),new I({name:`BackgroundCubeMaterial`,uniforms:_n(pa.backgroundCube.uniforms),vertexShader:pa.backgroundCube.vertexShader,fragmentShader:pa.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ha.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ga),l.material.toneMapped=m.getTransfer(i.colorSpace)!==r1,(u!==i||d!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new fe(new ht(2,2),new I({name:`BackgroundMaterial`,uniforms:_n(pa.background.uniforms),vertexShader:pa.background.vertexShader,fragmentShader:pa.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=m.getTransfer(i.colorSpace)!==r1,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}}}function eo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function pn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function no(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(C(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&C(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&C(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function un(e){let t=this,n=null,r=0,i=!1,a=!1,o=new s,c=new dn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(o,s,c){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?u(null):(l.value!==n&&(l.value=n,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;l.value=i,i=u(d,s,t,c);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(e,n,r,i){let a=e===null?0:e.length,s=null;if(a!==0){if(s=l.value,i!==!0||s===null){let t=r+a*4,i=n.matrixWorldInverse;c.getNormalMatrix(i),(s===null||s.length<t)&&(s=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,c),o.normal.toArray(s,n),s[n+3]=o.constant}l.value=s,l.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,s}}var io=256,ao=3,oo=20,so=256,co=16,lo=3,hn=new ro,fo=new M,po=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ia(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fo));let h=new gt(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(io,j(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?io:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=aa(e,!1,!1),n=Math.log2(e)-ao;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=aa(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=oa(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${so}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=oa(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:co}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/co);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-lo)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(so*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oa(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oo}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function mo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new po(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new po(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ra(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ho(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&E(`WebGLRenderer: `+e+` extension not supported.`),t}}}function go(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?g:P)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _o(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function es(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:tr(`WebGLInfo: Unknown draw mode:`,r)}}}}function ts(e,t,n){let r=new WeakMap,i=new dt;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new nt(h,p,m,u);g.type=A,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new nn(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ns(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function is(e,t,n,r,i,a){let o=new tt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,u=null,d=new pt;d.setAttribute(`position`,new S([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new S([0,2,0,0,2,0],2));let f=new p({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new fe(d,f),g=new l(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,C=[],w=!1,T=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=o.width,n=o.height;C.length>0&&s===null&&(s=new tt(t,n,{type:le,depthBuffer:!1,stencilBuffer:!1}),c=new tt(t,n,{type:le,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new ge(t,n),a===!0&&(u.format=R,u.type=ce)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(y||e.toneMapping===0&&C.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-T)/1e3;T=t;let r=o,i=s;for(let t=0;t<C.length;t++){let a=C[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,f.defines={},m.getTransfer(_)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=rs[v];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(h,g),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var as=new e,os=new ge(1,1),ss=new ot(1),cs=new nt,ls=new n,us=new mn,ds=[],fs=[],ps=new Float32Array(16),ms=new Float32Array(9),hs=new Float32Array(4);function gs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ds[i];if(a===void 0&&(a=new Float32Array(i),ds[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _s(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ec(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tc(e,t){let n=fs[t];n===void 0&&(n=new Int32Array(t),fs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_s(n,t))return;e.uniform2fv(this.addr,t),ec(n,t)}}function ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_s(n,t))return;e.uniform3fv(this.addr,t),ec(n,t)}}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_s(n,t))return;e.uniform4fv(this.addr,t),ec(n,t)}}function oc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_s(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ec(n,t)}else{if(_s(n,r))return;hs.set(r),e.uniformMatrix2fv(this.addr,!1,hs),ec(n,r)}}function sc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_s(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ec(n,t)}else{if(_s(n,r))return;ms.set(r),e.uniformMatrix3fv(this.addr,!1,ms),ec(n,r)}}function cc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_s(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ec(n,t)}else{if(_s(n,r))return;ps.set(r),e.uniformMatrix4fv(this.addr,!1,ps),ec(n,r)}}function lc(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_s(n,t))return;e.uniform2iv(this.addr,t),ec(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_s(n,t))return;e.uniform3iv(this.addr,t),ec(n,t)}}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_s(n,t))return;e.uniform4iv(this.addr,t),ec(n,t)}}function pc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_s(n,t))return;e.uniform2uiv(this.addr,t),ec(n,t)}}function hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_s(n,t))return;e.uniform3uiv(this.addr,t),ec(n,t)}}function gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_s(n,t))return;e.uniform4uiv(this.addr,t),ec(n,t)}}function _c(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function el(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_c(os):as,n.setTexture2D(t||a,i)}function tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ls,i)}function nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_c(ss):us,n.setTextureCube(t||a,i)}function rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cs,i)}function il(e,t){e.uniform1fv(this.addr,t)}function al(e,t){let n=gs(t,this.size,2);e.uniform2fv(this.addr,n)}function ol(e,t){let n=gs(t,this.size,3);e.uniform3fv(this.addr,n)}function sl(e,t){let n=gs(t,this.size,4);e.uniform4fv(this.addr,n)}function cl(e,t){let n=gs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ll(e,t){let n=gs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ul(e,t){let n=gs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function dl(e,t){e.uniform1iv(this.addr,t)}function fl(e,t){e.uniform2iv(this.addr,t)}function pl(e,t){e.uniform3iv(this.addr,t)}function ml(e,t){e.uniform4iv(this.addr,t)}function hl(e,t){e.uniform1uiv(this.addr,t)}function gl(e,t){e.uniform2uiv(this.addr,t)}function _l(e,t){e.uniform3uiv(this.addr,t)}function eu(e,t){e.uniform4uiv(this.addr,t)}function tu(e,t,n){let r=this.cache,i=t.length,a=tc(n,i),o;_s(r,a)||(e.uniform1iv(this.addr,a),ec(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_c(os):as;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function nu(e,t,n){let r=this.cache,i=t.length,a=tc(n,i);_s(r,a)||(e.uniform1iv(this.addr,a),ec(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ls,a[e])}function ru(e,t,n){let r=this.cache,i=t.length,a=tc(n,i),o;_s(r,a)||(e.uniform1iv(this.addr,a),ec(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_c(ss):us;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function iu(e,t,n){let r=this.cache,i=t.length,a=tc(n,i);_s(r,a)||(e.uniform1iv(this.addr,a),ec(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cs,a[e])}var au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return nc;case 35664:return rc;case 35665:return ic;case 35666:return ac;case 35674:return oc;case 35675:return sc;case 35676:return cc;case 5124:case 35670:return lc;case 35667:case 35671:return uc;case 35668:case 35672:return dc;case 35669:case 35673:return fc;case 5125:return pc;case 36294:return mc;case 36295:return hc;case 36296:return gc;case 35678:case 36198:case 36298:case 36306:case 35682:return el;case 35679:case 36299:case 36307:return tl;case 35680:case 36300:case 36308:case 36293:return nl;case 36289:case 36303:case 36311:case 36292:return rl}}(t.type)}},ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return il;case 35664:return al;case 35665:return ol;case 35666:return sl;case 35674:return cl;case 35675:return ll;case 35676:return ul;case 5124:case 35670:return dl;case 35667:case 35671:return fl;case 35668:case 35672:return pl;case 35669:case 35673:return ml;case 5125:return hl;case 36294:return gl;case 36295:return _l;case 36296:return eu;case 35678:case 36198:case 36298:case 36306:case 35682:return tu;case 35679:case 36299:case 36307:return nu;case 35680:case 36300:case 36308:case 36293:return ru;case 36289:case 36303:case 36311:case 36292:return iu}}(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function lu(e,t){e.seq.push(t),e.map[t.id]=t}function uu(e,t,n){let r=e.name,i=r.length;for(cu.lastIndex=0;;){let a=cu.exec(r),o=cu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lu(n,l===void 0?new au(s,e,t):new ou(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new su(s),lu(n,e)),n=e}}}var du=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);uu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pu=37297,mu=0,hu=new dn;function gu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var _u={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ed=new ro;function td(e){return e!==``}function nd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var id=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(e){return e.replace(id,od)}function od(e,t){let n=H[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ad(n)}var sd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(e){return e.replace(sd,ld)}function ld(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ud(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var dd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},fd={302:`ENVMAP_MODE_REFRACTION`},pd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function md(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return dd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:fd[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:pd[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(td).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(td).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(td).join(`
`)).length>0&&(v+=`
`)):(_=[ud(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(td).join(`
`),v=[ud(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:H.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_u[t];return n===void 0?(C(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,H.colorspace_pars_fragment,function(e,t){let n=function(e){m._getMatrix(hu,m.workingColorSpace,e);let t=`mat3( ${hu.elements.map(e=>e.toFixed(4))} )`;switch(m.getTransfer(e)){case h:return[t,`LinearTransferOETF`];case r1:return[t,`sRGBTransferOETF`];default:return C(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(m.getLuminanceCoefficients(ed),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ed.x.toFixed(4)}, ${ed.y.toFixed(4)}, ${ed.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(td).join(`
`)),o=ad(o),o=nd(o,n),o=rd(o,n),s=ad(s),s=nd(s,n),s=rd(s,n),o=cd(o),s=cd(s),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+s,S=fu(i,i.VERTEX_SHADER,b),w=fu(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,w),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function T(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(w)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,w);else{let e=gu(i,S,`vertex`),n=gu(i,w,`fragment`);tr(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):C(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}i.deleteShader(S),i.deleteShader(w),E=new du(i,g),ee=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,g)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let ee;this.getAttributes=function(){return ee===void 0&&T(this),ee};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,pu)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mu++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}var hd=0,gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _d(e),t.set(e,n)),n}},_d=class{constructor(e){this.id=hd++,this.code=e,this.usedTimes=0}};function ef(e,t,n,r,i,a){let o=new d,s=new gd,c=new Set,l=[],u=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,d,g){var _;let v=u.fog,y=d.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),w=p[i.type],T=r.precision;i.precision!==null&&(T=r.getMaxPrecision(i.precision))!==i.precision&&C(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,T,`instead.`);let E=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,ee=E===void 0?0:E.length,D=0,O,te,ne,re;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=pa[w];O=e.vertexShader,te=e.fragmentShader}else{O=i.vertexShader,te=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ne=e.id,re=t.id}let k=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=d.isInstancedMesh===!0,ie=d.isBatchedMesh===!0,M=!!i.map,ae=!!i.matcap,N=!!S,oe=N&&S.isPMREMTexture===!0,P=!!i.aoMap,se=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,et=i.iridescence>0,tt=i.sheen>0,nt=i.transmission>0,rt=pe&&!!i.anisotropyMap,it=me&&!!i.clearcoatMap,at=me&&!!i.clearcoatNormalMap,ot=me&&!!i.clearcoatRoughnessMap,st=he&&!!i.diffuseRoughnessMap,ct=et&&!!i.iridescenceMap,lt=et&&!!i.iridescenceThicknessMap,ut=tt&&!!i.sheenColorMap,dt=tt&&!!i.sheenRoughnessMap,ft=!!i.specularMap,pt=!!i.specularColorMap,mt=!!i.specularIntensityMap,ht=nt&&!!i.transmissionMap,gt=nt&&!!i.thicknessMap,_t=!!i.gradientMap,en=!!i.alphaMap,tn=i.alphaTest>0,nn=!!i.alphaHash,rn=!!i.extensions,an=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(an=e.toneMapping);let on=oe?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,sn={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:te,defines:i.defines,customVertexShaderID:ne,customFragmentShaderID:re,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:T,batching:ie,batchingColor:ie&&d._colorsTexture!==null,instancing:j,instancingColor:j&&d.instanceColor!==null,instancingMorph:j&&d.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:m.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ae,envMap:N,envMapMode:N&&S.mapping,envMapPMREM:oe,envMapMaxLod:oe?on.length-1:null,envMapSize:oe?on[0].width:null,aoMap:P,lightMap:se,bumpMap:F,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:rt,clearcoat:me,clearcoatMap:it,clearcoatNormalMap:at,clearcoatRoughnessMap:ot,diffuseRoughness:he,diffuseRoughnessMap:st,dispersion:ge,retroreflection:_e,iridescence:et,iridescenceMap:ct,iridescenceThicknessMap:lt,sheen:tt,sheenColorMap:ut,sheenRoughnessMap:dt,specularMap:ft,specularColorMap:pt,specularIntensityMap:mt,transmission:nt,transmissionMap:ht,thicknessMap:gt,gradientMap:_t,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:en,alphaTest:tn,alphaHash:nn,combine:i.combine,mapUv:M&&h(i.map.channel),aoMapUv:P&&h(i.aoMap.channel),lightMapUv:se&&h(i.lightMap.channel),bumpMapUv:F&&h(i.bumpMap.channel),normalMapUv:ce&&h(i.normalMap.channel),displacementMapUv:le&&h(i.displacementMap.channel),emissiveMapUv:ue&&h(i.emissiveMap.channel),metalnessMapUv:de&&h(i.metalnessMap.channel),roughnessMapUv:fe&&h(i.roughnessMap.channel),anisotropyMapUv:rt&&h(i.anisotropyMap.channel),clearcoatMapUv:it&&h(i.clearcoatMap.channel),clearcoatNormalMapUv:at&&h(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&h(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&h(i.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&h(i.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&h(i.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&h(i.sheenColorMap.channel),sheenRoughnessMapUv:dt&&h(i.sheenRoughnessMap.channel),specularMapUv:ft&&h(i.specularMap.channel),specularColorMapUv:pt&&h(i.specularColorMap.channel),specularIntensityMapUv:mt&&h(i.specularIntensityMap.channel),transmissionMapUv:ht&&h(i.transmissionMap.channel),thicknessMapUv:gt&&h(i.thicknessMap.channel),alphaMapUv:en&&h(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ce||pe),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!y.attributes.uv&&(M||en),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:A,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:an,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&m.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&m.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rn&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rn&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return sn.vertexUv1s=c.has(1),sn.vertexUv2s=c.has(2),sn.vertexUv3s=c.has(3),c.clear(),sn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=pa[t];n=cn.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new md(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function tf(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function nf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function af(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||nf),r.length>1&&r.sort(t||rf),i.length>1&&i.sort(t||rf)}}}function of(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new af,e.set(t,[i])):n>=r.length?(i=new af,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function sf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new ro,color:new M};break;case`SpotLight`:n={position:new ro,direction:new ro,color:new M,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new ro,color:new M,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new ro,skyColor:new M,groundColor:new M};break;case`RectAreaLight`:n={color:new M,position:new ro,halfWidth:new ro,halfHeight:new ro}}return e[t.id]=n,n}}}var cf=0;function lf(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function uf(e){let t=new sf,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new ro,a=new ft,o=new ft;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(lf);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=cf++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function df(e){let t=new uf(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ff(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new df(e),t.set(n,[a])):r>=i.length?(a=new df(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var pf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hf=[new ro(1,0,0),new ro(-1,0,0),new ro(0,1,0),new ro(0,-1,0),new ro(0,0,1),new ro(0,0,-1)],gf=[new ro(0,-1,0),new ro(0,-1,0),new ro(0,0,1),new ro(0,0,-1),new ro(0,-1,0),new ro(0,-1,0)],_f=new ft,ep=new ro,tp=new ro;function np(e,t,n){let r=new v,i=new nn,o=new nn,s=new dt,c=new fn,l=new _e,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new I({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nn},radius:{value:4}},vertexShader:pf,fragmentShader:mf}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new pt;h.setAttribute(`position`,new a(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new fe(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,a){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(C(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){C(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let m=u.getFrameExtents();i.multiply(m),o.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(o.x=Math.floor(d/m.x),i.x=o.x*m.x,u.mapSize.x=o.x),i.y>d&&(o.y=Math.floor(d/m.y),i.y=o.y*m.y,u.mapSize.y=o.y));let h=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=h,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){C(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new tt(i.x,i.y,{format:T,type:le,minFilter:k,magFilter:k,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new ge(i.x,i.y,A),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=er,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=ue,u.map.depthTexture.magFilter=ue}else l.isPointLight?(u.map=new ra(i.x),u.map.depthTexture=new ot(i.x,ne)):(u.map=new tt(i.x,i.y),u.map.depthTexture=new ge(i.x,i.y,ne)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=er,this.type===1?(u.map.depthTexture.compareFunction=h?518:515,u.map.depthTexture.minFilter=k,u.map.depthTexture.magFilter=k):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=ue,u.map.depthTexture.magFilter=ue);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let g=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,a);let _=u.camera.layers.mask&0xfffffffe?u.camera.layers:a.layers;for(let t=0;t<g;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ep.setFromMatrixPosition(l.matrixWorld),e.position.copy(ep),tp.copy(e.position),tp.add(hf[t]),e.up.copy(gf[t]),e.lookAt(tp),e.updateMatrixWorld(),n.makeTranslation(-ep.x,-ep.y,-ep.z),_f.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(_f,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),f.viewport(s)}r=u.getFrustum(t),S(n,a,i,l,_,this.type)}u.isPointLightShadow!==!0&&this.type===3&&b(u,a),u.needsUpdate=!1}y=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,u)};function b(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new tt(i.x,i.y,{format:T,type:le}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function rp(e,t){let n=new function(){let t=!1,n=new dt,r=null,i=new dt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=x[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,S=new M(0,0,0),C=0,w=!1,T=null,E=null,ee=null,D=null,O=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,re=0,k=e.getParameter(e.VERSION);k.indexOf(`WebGL`)===-1?k.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),ne=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(k)[1]),ne=re>=1);let A=null,j={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),N=new dt().fromArray(ie),oe=new dt().fromArray(ae);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),F(e.CULL_FACE),de(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==w){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:tr(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:tr(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:tr(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:tr(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,S.set(0,0,0),C=0,m=t,w=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),m=t,w=!1}function fe(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function pe(t){t===0?ce(e.CULL_FACE):(F(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function me(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==ee&&(ne&&e.lineWidth(t),ee=t)},setPolygonOffset:me,setScissorTest:function(t){t?F(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+te-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+te-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){tr(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){tr(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){tr(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){tr(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){tr(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){tr(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){tr(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){tr(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){tr(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){tr(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,S=new M(0,0,0),C=0,w=!1,T=null,E=null,ee=null,D=null,O=null,N.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ip(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nn,u=new WeakMap,d=new Set,f,p=new WeakMap,g=new Set,v=new FinalizationRegistry(e=>g.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):me(`canvas`)}function x(e,t,n){let r=1,i=ct(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=b(n,a));let o=t?b(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),C(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&C(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];C(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||C(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?h:m.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,C(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),v.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),v.unregister(t))}function re(e){j(e.target)}function A(e){ie(e.target)}function j(e){e.removeEventListener(`dispose`,re),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ie(t){t.removeEventListener(`dispose`,A),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&j(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let N=0;function P(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)C(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)C(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function F(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=m.getPrimaries(m.workingColorSpace),r=o.colorSpace===``?null:m.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!f&&!p?h[e]=x(o.image[e],!0,i.maxCubemapSize):h[e]=p?o.image[e].image:o.image[e],h[e]=st(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=ee(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,te=O(o,g),ne;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=D(o.format===R,o.type),T){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(f){b&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,te,y,g.width,g.height);for(let t=0;t<6;t++){ne=h[t].mipmaps;for(let r=0;r<ne.length;r++){let i=ne[r];o.format===1023?b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(ne=o.mipmaps,b&&T){ne.length>0&&te++;let t=ct(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,te,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<ne.length;r++){let i=ne[r].image[t].image;b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<ne.length;r++){let i=ne[r];b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}S(o)&&o.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ce={[se]:e.REPEAT,[oe]:e.CLAMP_TO_EDGE,[lt]:e.MIRRORED_REPEAT},le={[ue]:e.NEAREST,[nr]:e.NEAREST_MIPMAP_NEAREST,[he]:e.NEAREST_MIPMAP_LINEAR,[k]:e.LINEAR,[ae]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&E(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ue,s=s!==1003&&s!==1006&&a.mipmaps.length>0?nr:ue),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=m.getPrimaries(m.workingColorSpace),r=o.colorSpace===``?null:m.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=x(o.image,!1,i.maxTextureSize);r=st(o,r);let p=a.convert(o.format,o.colorSpace),h=a.convert(o.type),g=ee(o.internalFormat,p,h,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let _,v=o.mipmaps,y=o.isVideoTexture!==!0,b=f.__version===void 0||l===!0,T=u.dataReady,E=O(o,r);if(o.isDepthTexture)g=D(o.format===R,o.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,p,h,null));else if(o.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,E,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,h,_.data);o.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,E,g,r.width,r.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,h)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,p,h,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,g,v[0].width,v[0].height,r.depth);for(let t=0,i=v.length;t<i;t++)if(_=v[t],o.format!==1023){if(p!==null){if(y){if(T){if(o.layerUpdates.size>0){let r=L(_.width,_.height,o.format,o.type);for(let i of o.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,p,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,p,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,p,h,_.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,E,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],o.format===1023?y?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,h,_.data):p===null?C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(o.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,g,r.width,r.height,r.depth),T){if(o.layerUpdates.size>0){let t=L(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,h,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,h,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,p,h,r.data)}else if(o.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,E,g,r.width,r.height,r.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,h,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,p,h,r.data);else if(o.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,E,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<E;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,p,h,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=ct(v[0]);n.texStorage2D(e.TEXTURE_2D,E,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,h,_):n.texImage2D(e.TEXTURE_2D,t,g,p,h,_);o.generateMipmaps=!1}else if(y){if(b){let t=ct(r);n.texStorage2D(e.TEXTURE_2D,E,g,t.width,t.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,h,r)}else n.texImage2D(e.TEXTURE_2D,0,g,p,h,r);S(o)&&o.mipmapsAutoUpdate===!0&&w(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function et(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=ee(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ot(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,at(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function tt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ot(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,at(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,at(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=ee(o.internalFormat,c,l,o.normalized,o.colorSpace);ot(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,at(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,at(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function nt(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?F(i.depthTexture,0):P(i.depthTexture,0);let u=c.__webglTexture,d=at(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ot(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ot(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function rt(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)nt(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?nt(i.__webglFramebuffer[0],t,0):nt(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),tt(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),tt(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let it=[];function at(e){return Math.min(i.maxSamples,e.samples)}function ot(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function st(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(m.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&C(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):tr(`WebGLTextures: Unsupported texture color space:`,n)),t}function ct(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&C(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=P,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=F,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&et(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&rt(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,A),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ot(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=ee(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=at(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),tt(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)et(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else et(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),et(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),S(a)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)et(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else et(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&rt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ot(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(it.length=0,it.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&it.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,it))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ot,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):j(t))}g.clear(),d.clear()}}function ap(e,t){return{convert:function(n,r=``){let i,a=m.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var op=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ee(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new I({vertexShader:op,fragmentShader:sp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lp=class extends w{constructor(e,t){super();let n=this,r=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new cp,_={},v=t.getContextAttributes(),x=null,S=null,w=[],T=[],E=new nn,D=null,O=null,te=new _t;te.viewport=new dt;let re=new _t;re.viewport=new dt;let k=[te,re],A=new et,j=null,ie=null;function M(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}j=null,ie=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new sn,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new sn,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new sn,w[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&C(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&C(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,N),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,o=null,s=null;v.depth&&(s=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?R:er,o=v.stencil?ce:ne);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(c),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tt(f.textureWidth,f.textureHeight,{format:i,type:y,depthTexture:new ge(f.textureWidth,f.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tt(p.framebufferWidth,p.framebufferHeight,{format:i,type:y,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(s),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=re.near=te.near=t,A.far=re.far=te.far=n,(j!==A.near||ie!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,ie=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,re.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;oe(A,i);for(let e=0;e<a.length;e++)oe(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=b*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let P=null,se=new ta;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(l||o),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=k[n];o===void 0&&(o=new _t,o.layers.enable(n),o.viewport=new dt,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new ee,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,l||o)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},up=new ft,dp=new dn;dp.set(-1,0,0,0,1,0,0,0,1);function fp(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(up.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(dp),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,f(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function pp(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?C(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):C(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var mp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hp=null,gp=class{constructor(e={}){let{canvas:t=rr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=y}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let b=h,x=new Set([it,te,c]),S=new Set([y,ne,to,ce,gn,at]),w=new Uint32Array(4),E=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,A=null,j=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,se=!1,F=null,ue=null,de=null,fe=null;this._outputColorSpace=re;let pe=0,me=0,he=null,ge=-1,_e=null,et=new dt,nt=new dt,rt=null,ot=new M(0),st=0,lt=t.width,ut=t.height,pt=1,mt=null,ht=null,gt=new dt(0,0,lt,ut),_t=new dt(0,0,lt,ut),en=!1,tn=new v,nn=new N,rn=!1,an=!1,on=new ft,sn=new ro,cn=new dt,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dn=!1;function fn(){return he===null?pt:1}let I=n;function mn(e,n){return t.getContext(e,n)}let _n,er,L,nr,R,ir,ar,or,sr,cr,lr,z,ur,dr,fr,pr,mr,B,hr,gr,_r,ei,ti;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ii,!1),t.addEventListener(`webglcontextrestored`,ai,!1),t.addEventListener(`webglcontextcreationerror`,oi,!1),I===null){let t=`webgl2`;if((I=mn(t,e))===null)throw mn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ni()}catch(e){throw t.removeEventListener(`webglcontextlost`,ii,!1),t.removeEventListener(`webglcontextrestored`,ai,!1),t.removeEventListener(`webglcontextcreationerror`,oi,!1),tr(`WebGLRenderer: `+e.message),e}function ni(){_n=new ho(I),_n.init(),_r=new ap(I,_n),er=new no(I,_n,e,_r),L=new rp(I,_n),er.reversedDepthBuffer&&p&&L.buffers.depth.setReversed(!0),ue=I.createFramebuffer(),de=I.createFramebuffer(),fe=I.createFramebuffer(),nr=new es(I),R=new tf,ir=new ip(I,_n,L,R,er,_r,nr),ar=new mo(P),or=new na(I),ei=new eo(I,or),sr=new go(I,or,nr,ei),cr=new ns(I,sr,or,ei,nr),B=new ts(I,er,ir),fr=new un(R),lr=new ef(P,ar,_n,er,ei,fr),z=new fp(P,R),ur=new of,dr=new ff(_n),mr=new _a(P,ar,L,cr,g,l),pr=new np(P,cr,er),ti=new pp(I,nr,er,L),hr=new pn(I,_n,nr),gr=new _o(I,_n,nr),nr.programs=lr.programs,P.capabilities=er,P.extensions=_n,P.properties=R,P.renderLists=ur,P.shadowMap=pr,P.state=L,P.info=nr}b!==1009&&(ae=new is(b,t.width,t.height,s,r,i));let ri=new lp(P,I);function ii(e){e.preventDefault(),O(`WebGLRenderer: Context Lost.`),se=!0}function ai(){O(`WebGLRenderer: Context Restored.`),se=!1;let e=nr.autoReset,t=pr.enabled,n=pr.autoUpdate,r=pr.needsUpdate,i=pr.type;ni(),nr.autoReset=e,pr.enabled=t,pr.autoUpdate=n,pr.needsUpdate=r,pr.type=i}function oi(e){tr(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function si(e){let t=e.target;t.removeEventListener(`dispose`,si),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){lr.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&lr.releaseShaderCache(e)})(e),R.remove(e)}(t)}function ci(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),rn===!0&&fr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ea(e,t,r),e.side=0,e.needsUpdate=!0,ea(e,t,r),e.side=2):ea(e,t,r)}this.xr=ri,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=_n.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_n.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(e){e!==void 0&&e!==pt&&(pt=e,this.setSize(lt,ut,!1))},this.getSize=function(e){return e.set(lt,ut)},this.setSize=function(e,n,r=!0){ri.isPresenting?C(`WebGLRenderer: Can't change size while VR device is presenting.`):(lt=e,ut=n,t.width=Math.floor(e*pt),t.height=Math.floor(n*pt),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(lt*pt,ut*pt).floor()},this.setDrawingBufferSize=function(e,n,r){lt=e,ut=n,pt=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(b===1009)tr(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){C(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(et)},this.getViewport=function(e){return e.copy(gt)},this.setViewport=function(e,t,n,r){e.isVector4?gt.set(e.x,e.y,e.z,e.w):gt.set(e,t,n,r),L.viewport(et.copy(gt).multiplyScalar(fn()).round())},this.getScissor=function(e){return e.copy(_t)},this.setScissor=function(e,t,n,r){e.isVector4?_t.set(e.x,e.y,e.z,e.w):_t.set(e,t,n,r),L.scissor(nt.copy(_t).multiplyScalar(fn()).round())},this.getScissorTest=function(){return en},this.setScissorTest=function(e){L.setScissorTest(en=e)},this.setOpaqueSort=function(e){mt=e},this.setTransparentSort=function(e){ht=e},this.getClearColor=function(e){return e.copy(mr.getClearColor())},this.setClearColor=function(){mr.setClearColor(...arguments)},this.getClearAlpha=function(){return mr.getClearAlpha()},this.setClearAlpha=function(){mr.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(he!==null){let t=he.texture.format;e=x.has(t)}if(e){let e=he.texture.type,t=S.has(e),n=mr.getClearColor(),r=mr.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(w[0]=i,w[1]=a,w[2]=o,w[3]=r,I.clearBufferuiv(I.COLOR,0,w)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ii,!1),t.removeEventListener(`webglcontextrestored`,ai,!1),t.removeEventListener(`webglcontextcreationerror`,oi,!1),ae!==null&&ae.dispose(),mr.dispose(),ur.dispose(),dr.dispose(),ir.dispose(),R.dispose(),ar.dispose(),cr.dispose(),sr.dispose(),ei.dispose(),ti.dispose(),lr.dispose(),ri.dispose(),ri.removeEventListener(`sessionstart`,ui),ri.removeEventListener(`sessionend`,di),fi.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ln);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ln),ir.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=he===null?P.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:m.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ar.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(g=P.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=R.get(r),b=A.state.lights;if(rn===!0&&(an===!0||e!==_e)){let t=e===_e&&r.id===ge;fr.setState(r,e,t)}let x=!1,S=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?x=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==fr.numPlanes||y.numIntersection!==fr.numIntersection)?x=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===h&&y.morphTargetsCount===v&&y.numLightProbeGrids===_i(A.state.lightProbeGridArray)?(y.outputColorSpace!==s||y.toneMapping!==g)&&(S=!0):x=!0:x=!0:(x=!0,y.__version=r.version);let C=y.currentProgram;(x===!0||S===!0)&&(C=S===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ea(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):ea(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,C,y));let w=!1,E=!1,D=!1,O=C.getUniforms(),te=y.uniforms;if(L.useProgram(C.program)&&(D=E=w=!0),r.id!==ge&&(ge=r.id,E=!0),w||_e!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,sn.setFromMatrixPosition(e.matrixWorld)),er.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),_e!==e&&(_e=e,D=E=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,b.state.sunShadowMap,ir),b.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,ir),b.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,b.state.spotShadowMap,ir),b.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,b.state.pointShadowMap,ir)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,ir))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,ir),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,ir),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,ir));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&B.update(i,n,C),(E||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(te.envMapIntensity.value=t.environmentIntensity),te.dfgLUT!==void 0&&(te.dfgLUT.value=(hp===null&&(hp=new ct(mp,16,16,T,le),hp.name=`DFG_LUT`,hp.minFilter=k,hp.magFilter=k,hp.wrapS=oe,hp.wrapT=oe,hp.generateMipmaps=!1,hp.needsUpdate=!0),hp)),E){if(O.setValue(I,`toneMappingExposure`,P.toneMappingExposure),y.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(te,D),a&&r.fog===!0&&z.refreshFogUniforms(te,a),z.refreshMaterialUniforms(te,r,pt,ut,A.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=ee,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;te.probesSH.value=e.textures,te.probesMin.value=e.min,te.probesMax.value=e.max,te.probesResolution.value=e.resolution,te.probesIntensity.value=e.intensity}du.upload(I,H(y),te,ir)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(du.upload(I,H(y),te,ir),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ti.update(n,C),ti.bind(n,C)}}return C}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=sr.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let h=p-f;if(h<0||h===1/0)return;ei.setup(i,r,s,n,c);let g,_=hr;if(c!==null&&(g=or.get(c),(_=gr).setIndex(g)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*fn()),_.setMode(I.LINES)):_.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*fn()),i.isLineSegments?_.setMode(I.LINES):i.isLineLoop?_.setMode(I.LINE_LOOP):_.setMode(I.LINE_STRIP)}else i.isPoints?_.setMode(I.POINTS):i.isSprite&&_.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(_n.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?or.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,h,t)}else _.render(f,h)},this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),A=dr.get(n),A.init(t),ie.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),F!==null&&F.updateLights(A.state.lightsArray),an=this.localClippingEnabled,(rn=fr.init(this.clippingPlanes,an))===!0&&fr.setGlobalState(this.clippingPlanes,t),F!==null&&pr.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ci(o,n,t,e),r.add(o)}else ci(i,n,t,e),r.add(i)}}),A=ie.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_n.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let li=null;function ui(){fi.stop()}function di(){fi.start()}let fi=new ta;function V(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nn:tn;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&cn.setFromMatrixPosition(e.matrixWorld).applyMatrix4(on);let i=cr.update(e),a=e.material;a.visible&&D.push(e,i,a,n,cn.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nn:tn;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=cr.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),cn.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),cn.copy(e.boundingSphere.center)),cn.applyMatrix4(e.matrixWorld).applyMatrix4(on)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,cn.z,s,t)}}else a.visible&&D.push(e,i,a,n,cn.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)V(i[e],t,n,r)}function pi(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),rn===!0&&fr.setGlobalState(P.clippingPlanes,n),r&&L.viewport(et.copy(r)),i.length>0&&hi(i,t,n),a.length>0&&hi(a,t,n),o.length>0&&hi(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function mi(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=_n.has(`EXT_color_buffer_half_float`)||_n.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new tt(1,1,{generateMipmaps:!0,type:e?le:y,minFilter:_,samples:Math.max(4,er.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:m.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||et;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(ot),(st=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),dn&&mr.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),rn===!0&&fr.setGlobalState(P.clippingPlanes,r),hi(e,n,r),ir.updateMultisampleRenderTarget(a),ir.updateRenderTargetMipmap(a),_n.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gi(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ir.updateMultisampleRenderTarget(a),ir.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(ot,st),d!==void 0&&(r.viewport=d),P.toneMapping=u}function hi(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gi(o,t,n,s,l,c)}}function gi(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function _i(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ea(e,t,n){t.isScene!==!0&&(t=ln);let r=R.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=lr.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=lr.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ar.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,si),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ra(e,s),d}else s.uniforms=lr.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=lr.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=fr.uniform),ra(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_i(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function H(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=du.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ra(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ia(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=er.textureFormatReadable(e.format),t.__typeReadable=er.textureTypeReadable(e.type)),t}fi.setAnimationLoop(function(e){li&&li(e)}),typeof self<`u`&&fi.setContext(self),this.setAnimationLoop=function(e){li=e,ri.setAnimationLoop(e),e===null?fi.stop():fi.start()},ri.addEventListener(`sessionstart`,ui),ri.addEventListener(`sessionend`,di),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){tr(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;F!==null&&F.renderStart(e,t);let n=ri.enabled===!0&&ri.isPresenting===!0,r=ae!==null&&(he===null||n)&&ae.begin(P,he);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ri.enabled===!0&&ri.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(ri.cameraAutoUpdate===!0&&ri.updateCamera(t),t=ri.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,he),A=dr.get(e,ie.length),A.init(t),A.state.textureUnits=ir.getTextureUnits(),ie.push(A),on.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nn.setFromArrayCamera(t):tn.setFromProjectionMatrix(on,uo,t.reversedDepth),an=this.localClippingEnabled,rn=fr.init(this.clippingPlanes,an),D=ur.get(e,j.length),D.init(),j.push(D),this.info.render.frame++,ri.enabled===!0&&ri.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&V(e,t,-1/0,P.sortObjects)}V(e,t,0,P.sortObjects),D.finish(),F!==null&&F.updateLights(A.state.lightsArray),P.sortObjects===!0&&D.sort(mt,ht),(dn=ri.enabled===!1||ri.isPresenting===!1||ri.hasDepthSensing()===!1)&&mr.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),rn===!0&&fr.beginShadows();let i=A.state.shadowsArray;if(pr.render(i,e,t),rn===!0&&fr.endShadows(),(r&&ae.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mi(n,r,e,i[t]);dn&&mr.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pi(D,e,n,n.viewport)}}else r.length>0&&mi(n,r,e,t),dn&&mr.render(e),pi(D,e,t)}he!==null&&me===0&&(ir.updateMultisampleRenderTarget(he),ir.updateRenderTargetMipmap(he)),r&&ae.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),ei.resetDefaultState(),ge=-1,_e=null,ie.pop(),ie.length>0?(A=ie[ie.length-1],ir.setTextureUnits(A.state.textureUnits),rn===!0&&fr.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,j.pop(),D=j.length>0?j[j.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return pe},this.getActiveMipmapLevel=function(){return me},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){he=e,pe=t,me=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),et.copy(e.viewport),nt.copy(e.scissor),rt=e.scissorTest,L.viewport(et),L.scissor(nt),L.setScissorTest(rt),ge=-1;return}if(o.__webglFramebuffer===void 0)ir.setupRenderTarget(e);else if(o.__hasExternalTextures)ir.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ir.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ir.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,et.copy(e.viewport),nt.copy(e.scissor),rt=e.scissorTest}else et.copy(gt).multiplyScalar(pt).round(),nt.copy(_t).multiplyScalar(pt).round(),rt=en;if(n!==0&&(r=ue),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(et),L.scissor(nt),L.setScissorTest(rt),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ge=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){tr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ia(o);if(u.__formatReadable===!1){tr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){tr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,_r.convert(c),_r.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,s,c=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let l=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&s!==void 0&&(l=l[s]),Array.isArray(l)&&(l=l[0]),l){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let s=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,l);let u=e.textures[c],d=u.format,f=u.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+c);let p=ia(u);if(p.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(p.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let m=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,m),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,_r.convert(d),_r.convert(f),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,s);let h=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await o(I,h,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,m),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(m),I.deleteSync(h),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ir.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=_r.convert(t.format),_=_r.convert(t.type),v;t.isData3DTexture?(ir.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ir.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ir.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,de),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,fe);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&ir.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ir.setTextureCube(e,0):e.isData3DTexture?ir.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ir.setTexture2DArray(e,0):ir.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){pe=0,me=0,he=null,L.reset(),ei.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return uo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=m._getDrawingBufferColorSpace(e),t.unpackColorSpace=m._getUnpackColorSpace()}},_p=Math.sin,em=Math.cos,tm=Math.PI,nm=(e,t,n)=>Math.min(n,Math.max(t,e)),rm=(e,t,n)=>e+(t-e)*n,im=e=>e*e*(3-2*e),am=(e,t)=>{for(let n=1;n<t.length;n++)if(e<=t[n][0]){let r=t[n-1],i=t[n],a=im((e-r[0])/(i[0]-r[0]||1));return r.length>2?r.slice(1).map((e,t)=>rm(e,i[t+1],a)):rm(r[1],i[1],a)}let n=t[t.length-1];return n.length>2?n.slice(1):n[1]},om=()=>[1,0,0,0,0,1,0,0,0,0,1,0],W=(e,t)=>{let n=Array(12);for(let r=0;r<3;r++)for(let i=0;i<4;i++)n[r*4+i]=e[r*4]*t[i]+e[r*4+1]*t[4+i]+e[r*4+2]*t[8+i]+(i===3?e[r*4+3]:0);return n},G=(e,t,n)=>[1,0,0,e,0,1,0,t,0,0,1,n],K=(e=0,t=0,n=0)=>W([em(t),0,_p(t),0,0,1,0,0,-_p(t),0,em(t),0],W([1,0,0,0,0,em(e),-_p(e),0,0,_p(e),em(e),0],[em(n),-_p(n),0,0,_p(n),em(n),0,0,0,0,1,0])),sm=(e,t)=>[e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3],e[4]*t[0]+e[5]*t[1]+e[6]*t[2]+e[7],e[8]*t[0]+e[9]*t[1]+e[10]*t[2]+e[11]],cm=[[0,.95,0],[0,1.1,0],[0,1.5,0],[.2,1.42,0],[.215,1.14,0],[-.2,1.42,0],[-.215,1.14,0],[.1,.92,0],[.105,.5,0],[-.1,.92,0],[-.105,.5,0],[-.22,.88,0],[.22,.88,0]],lm=[[0,1.3,0],[0,1.5,.62],[0,2,.98],[0,1.45,-.82],[.17,1.15,.55],[.17,.66,.55],[-.17,1.15,.55],[-.17,.66,.55],[.18,1.2,-.62],[.18,.68,-.66],[-.18,1.2,-.62],[-.18,.68,-.66]];function um(e,t,n){let r=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],i=Math.hypot(...r)||1;r=r.map(e=>e/i);let a=[r[1]*n[2]-r[2]*n[1],r[2]*n[0]-r[0]*n[2],r[0]*n[1]-r[1]*n[0]],o=Math.hypot(...a)||1;a=a.map(e=>e/o);let s=[a[1]*r[2]-a[2]*r[1],a[2]*r[0]-a[0]*r[2],a[0]*r[1]-a[1]*r[0]];return[a[0],r[0],s[0],e[0],a[1],r[1],s[1],e[1],a[2],r[2],s[2],e[2]]}function dm(e,t,n,r,i){let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=Math.hypot(...a),s=(n+r)*.995;o>s&&(a=a.map(e=>e*s/o),o=s,t=[e[0]+a[0],e[1]+a[1],e[2]+a[2]]),o=Math.max(o,.05);let c=a.map(e=>e/o),l=nm((n*n+o*o-r*r)/(2*n*o),-1,1),u=n*Math.sqrt(1-l*l),d=i[0]*c[0]+i[1]*c[1]+i[2]*c[2],f=[i[0]-c[0]*d,i[1]-c[1]*d,i[2]-c[2]*d],p=Math.hypot(...f)||1;f=f.map(e=>e/p);let m=[e[0]+c[0]*n*l+f[0]*u,e[1]+c[1]*n*l+f[1]*u,e[2]+c[2]*n*l+f[2]*u];return[um(e,m,[0,.2,1]),um(m,t,[0,.2,1]),t]}function fm(e,t=om()){let n=[],r=e.root||[0,0,0],i=W(t,W(G(r[0],.95+r[1],r[2]),K(r[3],r[4],r[5])));n[0]=i;let a=e.chest||[0,0,0];n[1]=W(i,W(G(0,.15,0),K(...a))),n[2]=W(n[1],W(G(0,.4,0),K(...e.head||[0,0,0])));let o=sm(n[1],[.2,.32,0]),s=sm(n[1],[-.2,.32,0]),c=e.w?W(t,W(G(r[0],r[1],r[2]),e.w)):null,l=e=>[e[0],e[4],e[8]],u=[-i[2],-i[6],-i[10]],d=l(i),f=c&&e.gR?sm(c,e.gR):sm(i,e.hr||[-.27,-.1,.06]),p=c&&e.gL?sm(c,e.gL):sm(i,e.hl||[.27,-.1,.06]),m=dm(s,f,.28,.27,[-d[0]*.7+u[0]*.5,-.8,-d[2]*.7+u[2]*.5]),h=dm(o,p,.28,.27,[d[0]*.7+u[0]*.5,-.8,d[2]*.7+u[2]*.5]);n[3]=h[0],n[4]=h[1],n[5]=m[0],n[6]=m[1];let g=e.legs||[0,0,0,0,0];n[7]=W(i,W(G(.1,-.03,0),K(g[0],0,g[4]||.03))),n[8]=W(n[7],W(G(.005,-.42,0),K(g[1]))),n[9]=W(i,W(G(-.1,-.03,0),K(g[2],0,-(g[4]||.03)))),n[10]=W(n[9],W(G(-.005,-.42,0),K(g[3]))),n[11]=c||W(G(...m[2]),[i[0],i[1],i[2],0,i[4],i[5],i[6],0,i[8],i[9],i[10],0]);let _=e.shield||[0,0,0];return n[12]=e.w2?W(t,W(G(r[0],r[1],r[2]),e.w2)):W(G(...h[2]),W([i[0],i[1],i[2],0,i[4],i[5],i[6],0,i[8],i[9],i[10],0],K(..._))),n}function pm(e,t,n={}){let r=e*2*tm,i=t===1?.75:t===2?.38:0,a=t===1?_p(r)*.09:t===2?_p(r*2)*.015:_p(r)*.006,o=t===1?-_p(r+.8)*.07:0,s=[],c=W(G(0,1.3+a+(n.y||0),n.z||0),K(o+(n.rx||0),0,n.rz||0));s[0]=c;let l=(e,t)=>lm[e].map((e,n)=>e-lm[t][n]),u=t===1?_p(r+1)*.12+.12:t===2?_p(r*2)*.05:_p(r)*.05+(n.nod||0);s[1]=W(c,W(G(...l(1,0)),K(u))),s[2]=W(s[1],W(G(...l(2,1)),K(-u*.6))),s[3]=W(c,W(G(...l(3,0)),K(t===1?.75:.1+_p(r)*.05,0,_p(r*2)*.08)));let d=t===1?[0,.5,2.9,3.4]:[0,tm,tm*1.5,tm/2];for(let e=0;e<4;e++){let t=4+e*2,a=r+d[e],o=i?-_p(a)*i:0,u=i?Math.max(0,em(a))*i*1.9:0;s[t]=W(c,W(G(...l(t,0)),K(o+(n.legs?n.legs[e]:0)))),s[t+1]=W(s[t],W(G(...l(t+1,t)),K(+u)))}return s}var mm=[-.06,.08,.1,.06,.1],hm=(e,t=.5)=>{let n=e*2*tm;return[-_p(n)*t,Math.max(0,em(n))*t*1.7+.08,_p(n)*t,Math.max(0,-em(n))*t*1.7+.08,.03]},gm=(e,t)=>-Math.abs(_p(e*2*tm))*t,_m=e=>_p(e*2*tm)*.008,eh={sw:(e,t)=>({w:W(G(-.27,.92+_m(e),.2+(t?_p(e*2*tm)*.1:0)),K(1.15)),gR:[0,0,0],hl:[.24,.16,.24],shield:[0,.25,0]}),ax:(e,t)=>({w:W(G(-.25,1,.2+(t?_p(e*2*tm)*.1:0)),K(.5,0,.25)),gR:[0,0,0],hl:t?[.26,-.02,-_p(e*2*tm)*.18+.05]:[.26,-.06,.06],shield:[0,.25,0]}),sp:(e,t)=>({w:W(G(-.3,1.1+_m(e),.14+(t?_p(e*2*tm)*.04:0)),K(t?.12:.03)),gR:[0,0,0],hl:[.24,.14,.22],shield:[0,.25,0]}),pk:(e,t)=>({w:W(G(-.2,1.15,.22),K(t?.22:.06)),gR:[0,-.12,0],gL:[0,.2,0]}),bo:(e,t)=>({w2:W(G(.3,.95+_m(e),.2+(t?_p(e*2*tm)*.08:0)),K(.5,.2)),hl:[.3,0,.2],hr:[-.27,-.08,t?-_p(e*2*tm)*.2:.05]}),gu:(e,t)=>({w:W(G(-.14,1.12+_m(e),.14),K(t?.55:.62,t?.95:.8,0)),gR:[0,-.03,0],gL:[0,0,.36]}),jv:(e,t)=>({w:W(G(-.3,1.12,.1),K(.25+(t?_p(e*2*tm)*.05:0))),gR:[0,0,0],hl:[.26,-.05,t?-_p(e*2*tm)*.2:.05]}),lz:(e,t)=>({w:W(G(-.17,1.55,.02),K(-.05)),gR:[0,-.16,.1],gL:[.02,-.14,.32]}),no:(e,t)=>({hr:[-.26,-.06,t?_p(e*2*tm)*.2:.05],hl:[.26,-.06,t?-_p(e*2*tm)*.2:.05]})},th={sw:e=>{let t=am(e,[[0,1.15,0,0],[.3,-.7,.1,.35],[.5,1.9,.34,-.35],[.7,1.7,.22,-.2],[1,1.15,0,0]]);return{w:W(G(-.22+t[2]*-.2,1.12+(t[0]<.3?.32:0),.25+t[1]),K(t[0],t[2]*1.3)),gR:[0,0,0],hl:[.2,.22,.26],shield:[0,.1,0],chest:[.1,t[2]*1.1,0],legs:[-.45,.35,.35,.15,.1],root:[0,-.05,t[1]*.3]}},ax:e=>{let t=am(e,[[0,.5,0],[.35,-1.1,.1],[.55,2.1,.3],[.72,1.9,.2],[1,.5,0]]);return{w:W(G(-.14,1.25-Math.max(0,t[0])*.14,.22+t[1]),K(t[0],0,.1)),gR:[0,.1,0],gL:[0,-.18,0],chest:[t[0]*.13,0,0],legs:[-.4,.3,.3,.15,.12],root:[0,-.05,0]}},sp:e=>{let t=am(e,[[0,0],[.35,-.28],[.52,.42],[.7,.3],[1,0]]);return{w:W(G(-.25,1.18,.12+t),K(1.5)),gR:[0,0,0],hl:[.2,.2,.28],shield:[0,.1,0],chest:[.12,-t*.9,0],legs:[-.5,.4,.38,.15,.1],root:[0,-.07,t*.25]}},pk:e=>{let t=am(e,[[0,0],[.35,-.22],[.55,.4],[.75,.25],[1,0]]);return{w:W(G(-.16,1.1,.1+t),K(1.5)),gR:[0,-.15,0],gL:[0,.35,0],chest:[.15,.5-t*.5,0],legs:[-.55,.45,.42,.15,.12],root:[0,-.09,t*.2]}},bo:e=>{let t=am(e,[[0,0],[.2,0],[.55,1],[.66,1],[.7,0],[1,0]]),n=am(e,[[0,.6],[.2,1],[.8,1],[1,.6]]);return{w2:W(G(.1,1.12+n*.28,.5),K(-.18,.1)),hl:[.1,.17+n*.28,.5],hr:[-.05-t*.06,.17+n*.27,.42-t*.42],chest:[0,-.75,0],head:[-.05,.7,0],legs:[-.25,.1,.25,.1,.14]}},gu:e=>{let t=am(e,[[0,0],[.03,1],[.12,.25],[.2,0],[1,0]]);return{w:W(G(-.1,1.44+t*.02,.1-t*.07),K(-t*.07)),gR:[0,-.03,0],gL:[0,0,.36],chest:[0,-.35,0],head:[.05,.25,-.1],legs:[-.3,.15,.28,.1,.1],root:[0,-.02,0]}},jv:e=>{let t=am(e,[[0,0,1.4],[.45,-.5,1.55],[.6,.5,1.3],[.8,.3,1.2],[1,0,1.4]]);return{w:W(G(-.24,1.55,t[0]),K(e>.6&&e<.97?1.3:t[1])),gR:[0,0,0],hl:[.28,.35,.3-t[0]*.4],chest:[t[0]*.25,-t[0]*.9-.3,0],legs:[-.45,.2,.4,.2,.1]}},lz:e=>{let t=am(e,[[0,0],[.03,1],[.2,0],[1,0]]);return{w:W(G(-.17,1.5,.04-t*.06),K(-.02-t*.05)),gR:[0,-.16,.1],gL:[.02,-.14,.32],root:[0,-.36,0],legs:[-1.45,1.35,.05,1.45,.12],chest:[.02,0,0]}},mg:e=>({w:W(G(-.1,.9,.24-Math.floor(e*8)%2*.012),K(0)),gR:[0,-.03,-.02],gL:[.06,-.02,.1],root:[0,-.38,0],legs:[-1.5,1.4,.05,1.5,.14],chest:[.22,0,0],head:[-.12,0,0]})},nh={chop:e=>{let t=am(e,[[0,.9,-.9],[.35,-.3,-1.1],[.5,1.55,.5],[.62,1.5,.45],[1,.9,-.9]]);return{w:W(G(-.05+t[1]*.12,1.12,.34),K(1.35,t[1]*.9,t[0]*.25)),gR:[0,-.1,0],gL:[0,.16,0],chest:[.12,t[1]*.55,0],legs:[-.35,.2,.3,.12,.16]}},mine:e=>{let t=am(e,[[0,.2],[.4,-1.2],[.58,2],[.7,1.9],[1,.2]]);return{w:W(G(-.04,1.28-Math.max(0,t)*.2,.25+Math.max(0,t)*.05),K(t)),gR:[0,.12,0],gL:[0,-.14,0],chest:[.1+Math.max(0,t)*.22,0,0],legs:[-.35,.3,.3,.15,.16],root:[0,-.05,0]}},hoe:e=>{let t=am(e,[[0,1.3],[.4,.5],[.6,2.1],[.8,2.3],[1,1.3]]);return{w:W(G(-.03,1.06,.3),K(t)),gR:[0,-.16,0],gL:[0,.2,0],chest:[.35,0,0],legs:[-.35,.25,.25,.1,.14],root:[0,-.05,0],head:[.1,0,0]}},hammer:e=>{let t=am(e,[[0,.9],[.4,-.5],[.55,1.7],[.7,1.5],[1,.9]]);return{w:W(G(-.18,1.25,.28),K(t)),gR:[0,0,0],hl:[.16,.12,.38],chest:[.15,.1,0],legs:[-.3,.2,.25,.12,.12]}},carry:e=>({legs:hm(e,.45),root:[0,gm(e,.03),0],hr:[-.13,.18,.28],hl:[.13,.18,.28],chest:[-.06,0,0],w:W(G(0,.2,-.9),K(0))}),pick:e=>{let t=_p(e*2*tm);return{hr:[-.12,.05+t*.1,.42],hl:[.12,.05-t*.1,.42],chest:[.55,0,0],legs:[-.7,.8,.1,.5,.12],root:[0,-.16,0],w:W(G(0,.1,-.6),K(0))}}},rh=[0,.62,-.08],ih=[-.95,1,-.95,1,.42],ah={man:{},rider:{},cart:{},mach:{},deer:{}};for(let e of Object.keys(eh))ah.man[`idle_`+e]=[16,2.4,t=>fm({legs:mm,head:[0,_p(t*6.283)*.25,0],...eh[e](t,0)})],ah.man[`walk_`+e]=[16,.95,t=>fm({legs:hm(t),root:[0,gm(t,.035),0,.04],chest:[.03,_p(t*2*tm)*.09,0],...eh[e](t,1)})],ah.man[`run_`+e]=[14,.62,t=>fm({legs:hm(t,.85),root:[0,gm(t,.07),0,.2],chest:[.08,_p(t*2*tm)*.16,0],...eh[e](t,1)})];for(let e of Object.keys(th))ah.man[`att_`+e]=[20,1,t=>fm(th[e](t))];for(let e of Object.keys(nh))ah.man[e]=[20,e===`carry`?1:1.25,t=>fm(nh[e](t))];ah.man.die1=[16,1.1,e=>{let t=Math.min(1,e*1.35),n=t*t*1.5;return fm({root:[0,-.86*im(t)+0,-.45*t,-n],legs:[-.2*t,.35*t,.15,.5*t,.14],hr:[-.45*t-.2,.2*t,.2],hl:[.5*t+.2,.25*t,.1],head:[.2,.3*t,0],w:W(G(-.55*t-.2,1-.96*im(t),.25),K(1.55*t+.2,.9*t))})}],ah.man.die2=[16,1,e=>{let t=Math.min(1,e*1.3),n=t*t*1.5;return fm({root:[.1*t,-.86*im(t),.5*t,n,.4*t],legs:[.15*t,.2,-.3*t,.6*t,.1],hr:[-.35,.45*t,.15],hl:[.35,.5*t,.1],head:[-.3*t,.5*t,0],w:W(G(-.4*t-.2,1-.96*im(t),.5),K(1.5*t+.2,-.8*t))})}];var oh=(e,t)=>[...fm({root:[0,0,0],legs:ih,...t},W(e[0],G(rh[0],rh[1]-.95-.07,rh[2]))),...e],sh={sw:eh.sw,sp:e=>({w:W(G(-.3,1.15,.1),K(.25)),gR:[0,0,0],hl:[.15,.1,.3]})};for(let e of[`sw`,`sp`])ah.rider[`idle_`+e]=[16,3,t=>oh(pm(t,0),sh[e](t,0))],ah.rider[`walk_`+e]=[16,.56,t=>oh(pm(t,1),{chest:[.16+_p(t*6.28)*.05,0,0],...sh[e](t,0)})],ah.rider[`att_`+e]=[20,1,t=>{let n=th[e](t);return oh(pm(t,0,{nod:-.15,rx:-.05-_p(t*tm)*.06}),{...n,legs:ih,root:[0,0,0]})}];ah.rider.die1=[16,1.2,e=>{let t=Math.min(1,e*1.3),n=im(t),r=pm(0,0,{rz:1.45*n,y:-.95*n,legs:[.3*t,-.3*t,.4*t,-.2*t],nod:.2*t});return[...fm({root:[-.7*n-.2,-.4-.48*n+(1-t),.3*t,-1.45*n,.6*n],legs:[-.3,.6,.1,.7,.3],hr:[-.5,.2,.1],hl:[.5,.2,.1],w:W(G(-1.1,1.1*(1-n)+.05,.4),K(1.55*n))}),...r]}],ah.rider.die2=ah.rider.die1;var ch=-2.25,lh=(e,t,n)=>{let r=pm(e,t),i=t?_p(e*2*tm*2)*.025:0;return[...fm({legs:[-.1,.15,.2,.15,.16],...n},G(.22,.66+i,ch)),...r,W(G(0,.55,ch),K(t?e*2*tm*2/6*6:0)),G(0,.55+i,ch)]};ah.cart.idle_bo=[16,3,e=>lh(e,0,eh.bo(e,0))],ah.cart.walk_bo=[16,.6,e=>lh(e,1,eh.bo(e,0))],ah.cart.att_bo=[20,1,e=>lh(e,0,th.bo(e))],ah.cart.die1=ah.cart.die2=[16,1.2,e=>{let t=ah.rider.die1[2](e),n=im(Math.min(1,e*1.3));return[...t,W(G(0,.55-.1*n,ch),K(0,0,.5*n)),W(G(0,.55-.2*n,ch),K(0,0,.5*n))]}],ah.deer.idle=[24,5,e=>pm(e,0,{nod:am(e,[[0,0],[.2,1.5],[.75,1.5],[.9,-.1],[1,0]])})],ah.deer.walk=[16,1.1,e=>pm(e,2)];var uh=(e,t)=>n=>{let r=[];for(let t=0;t<8;t++)r[t]=G(...e[t]||[0,0,0]);return t&&t(r,n,e),r},dh={ram:[[0,0,0],,[0,1.55,0],[0,.5,1.3],[0,.5,-1.3]],cat:[[0,0,0],,[0,1.05,.1],[0,.5,1.1],[0,.5,-1.1]],trb:[[0,0,0],,[0,4.6,0],[0,.45,1.6],[0,.45,-1.6],,,[0,4.6,0]],can:[[0,0,0],,[0,1,.1],[0,.62,.1],[0,.62,.1]],how:[[0,0,0],,[0,1.15,.1],[0,.55,.1],[0,.55,.1]],sup:[[0,0,0],,,[0,.5,1.5],[0,.55,-1]],trk:[[0,0,0],,,[0,.48,1.75],[0,.48,-1.35]],arm:[[0,0,0],[0,1.72,-.15],[0,1.95,.3],[0,.5,1.35],[0,.5,-1.25]],tk5:[[0,0,0],[0,1.55,.15],[0,1.85,.95]],ifv:[[0,0,0],[0,1.85,-.2],[0,2.05,.5]],mbt:[[0,0,0],[0,1.5,-.1],[0,1.82,1.2]],spg:[[0,0,0],[0,1.8,-.9],[0,2.3,.5]],flk:[[0,0,0],[0,1.35,-.9],[0,1.85,-.9],[0,.48,1.75],[0,.48,-1.35]],sam:[[0,0,0],[0,1.6,-1.1],[0,2.1,-1.1],[0,.5,1.9],[0,.5,-1.3]],bpl:[[0,0,0],,,,,[0,1.1,2.35]],jet:[[0,0,0]],hel:[[0,0,0],,,,,[0,2.75,.1],[.18,2.15,-4.3]]};for(let[e,t]of Object.entries(dh)){let n=e=>(n,r)=>{for(let i of[3,4])t[i]&&(n[i]=W(G(...t[i]),K(r*2*tm*e)))},r=(e,t)=>{e[0]=W(e[0],G(0,Math.abs(_p(t*12.566))*.012,0)),n(1)(e,t)},i=ah[e]={};i.idle=[e===`hel`||e===`bpl`?12:1,e===`hel`?.24:e===`bpl`?.14:1,uh(t,e===`hel`||e===`bpl`?(n,r)=>{t[5]&&(n[5]=W(G(...t[5]),e===`bpl`?K(0,0,r*2*tm):K(0,r*2*tm))),t[6]&&(n[6]=W(G(...t[6]),K(r*2*tm)))}:null)],i.walk=t[3]?[12,1,uh(t,r)]:i.idle,i.att=e===`ram`?[20,1,uh(t,(e,n)=>{e[2]=W(G(...t[2]),G(0,0,am(n,[[0,0],[.45,-.9],[.6,1.1],[.75,.3],[1,0]])))})]:e===`cat`?[24,1,uh(t,(e,n)=>{e[2]=W(G(...t[2]),K(am(n,[[0,0],[.03,1.5],[.2,1.45],[.85,0],[1,0]])))})]:e===`trb`?[24,1,uh(t,(e,n)=>{let r=am(n,[[0,0],[.07,2.4],[.16,2.1],[.3,2.25],[.9,0],[1,0]]);e[2]=W(G(...t[2]),K(r)),e[7]=W(e[2],W(G(0,0,1.5),W(K(-r),G(0,0,-1.5))))})]:e===`can`?[20,1,uh(t,(e,t)=>{let n=am(t,[[0,0],[.04,-.8],[.5,0],[1,0]]);for(let t=0;t<5;t++)e[t]=W(G(0,0,n),e[t])})]:t[2]?[20,1,uh(t,(t,n)=>{let r=am(n,[[0,0],[.03,e===`flk`?-.14:-.42],[.3,0],[1,0]]);t[2]=W(t[2],G(0,0,r))})]:i.idle}var fh=new URL(`./`,document.baseURI).href;async function ph(e,t,n,r){let a=await fetch(fh+e);if(!a.ok)throw Error(`${e} ${a.status}`);let o=await createImageBitmap(await a.blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`}),s=o.width,c=Math.round(o.height/(n||s)),l=o.height/c,u=(typeof OffscreenCanvas<`u`?new OffscreenCanvas(s,l):Object.assign(document.createElement(`canvas`),{width:s,height:l})).getContext(`2d`,{willReadFrequently:!0}),d=new Uint8Array(s*l*c*4);for(let e=0;e<c;e++){u.clearRect(0,0,s,l),u.drawImage(o,0,e*l,s,l,0,0,s,l);let t=u.getImageData(0,0,s,l).data;for(let n=0;n<l;n++)d.set(t.subarray((l-1-n)*s*4,(l-n)*s*4),(e*l+n)*s*4)}o.close();let f=new nt(d,s,l,c);return f.format=i,f.colorSpace=t?re:``,f.minFilter=_,f.magFilter=k,f.wrapS=f.wrapT=n?oe:se,f.generateMipmaps=!0,f.needsUpdate=!0,f.onUpdate=()=>{f.image.data=null,f.onUpdate=null},r(),f}async function mh(e){let t=await fetch(fh+`models.bin`);if(!t.ok)throw Error(`models `+t.status);let n=await t.arrayBuffer();new DataView(n).getUint16(0)===8075&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer());let r=new DataView(n),i=r.getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,i))),s={};for(let[e,t]of Object.entries(o)){let n=4+i+t.o,o=new Float32Array(t.v*3),c=new Int8Array(t.v*4),l=new Uint8Array(t.v*4),u=new Uint8Array(t.v*4),d=new Float32Array(t.v*2),f=new Uint16Array(t.i);for(let e=0;e<t.v;e++){let i=n+e*24;for(let n=0;n<3;n++)o[e*3+n]=r.getInt16(i+n*2,!0)*t.s,c[e*4+n]=r.getInt8(i+8+n),l[e*4+n]=r.getUint8(i+12+n);c[e*4+3]=r.getUint8(i+15)>>1,l[e*4+3]=r.getUint8(i+11),u[e*4]=r.getUint8(i+6),u[e*4+1]=r.getUint8(i+7),u[e*4+2]=r.getUint8(i+16),u[e*4+3]=r.getUint8(i+17),d[e*2]=r.getInt16(i+20,!0)/512,d[e*2+1]=r.getInt16(i+22,!0)/512}for(let e=0;e<t.i;e++)f[e]=r.getUint16(n+t.v*24+e*2,!0);let p=new pt;p.setAttribute(`position`,new a(o,3)),p.setAttribute(`aNor`,new a(c,4,!0)),p.setAttribute(`aCol`,new a(l,4,!0)),p.setAttribute(`aDat`,new a(u,4,!1)),p.setAttribute(`aUv`,new a(d,2)),p.setIndex(new a(f,1)),s[e]={geo:p,lo:t.lo,hi:t.hi,pts:t.pts||[]}}return e(),s}function hh(e=256){let t=[4,8,16,32,64].map((e,t)=>{let n=new Float32Array(e*e);for(let e=0;e<n.length;e++)n[e]=Math.abs(Math.sin(e*127.1+t*311.7)*43758.5453)%1;return{f:e,g:n}}),n=new Float32Array(e*e);for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=0,o=.5;for(let{f:n,g:s}of t){let t=i/e*n,c=r/e*n,l=Math.floor(t),u=Math.floor(c),d=t-l,f=c-u,p=d*d*(3-2*d),m=f*f*(3-2*f),h=(e,t)=>s[(u+t)%n*n+(l+e)%n];a+=o*((h(0,0)*(1-p)+h(1,0)*p)*(1-m)+(h(0,1)*(1-p)+h(1,1)*p)*m),o*=.5}n[r*e+i]=a}let r=new Uint8Array(e*e*4);for(let t=0;t<e;t++)for(let i=0;i<e;i++){let a=t*e+i,o=n[t*e+(i+1)%e],s=n[(t+1)%e*e+i];r[a*4]=Math.max(0,Math.min(255,128-(o-n[a])*9*128)),r[a*4+1]=Math.max(0,Math.min(255,128-(s-n[a])*9*128)),r[a*4+2]=Math.min(255,n[a]*265),r[a*4+3]=255}let a=new ct(r,e,e,i);return a.wrapS=a.wrapT=se,a.minFilter=_,a.magFilter=k,a.generateMipmaps=!0,a.needsUpdate=!0,a}async function gh(e,t){let n=0,r=()=>t(++n/9),a=e?`_m`:``,o=await(await fetch(fh+`meta.json`)).json();r();let s=e?384:768,[c,l,u,d,f,p,m,h]=await Promise.all([ph(`ground_c${a}.webp`,!0,0,r),ph(`ground_n${a}.webp`,!1,0,r),ph(`build_c${a}.webp`,!0,0,r),ph(`build_n${a}.webp`,!1,0,r),ph(`trees_c${a}.webp`,!0,s,r),ph(`trees_n${a}.webp`,!1,s,r),mh(r),fetch(fh+`sky.bin`).then(e=>e.arrayBuffer()).then(e=>(r(),new Uint8Array(e)))]),[g,_]=o.sky,v=new Float32Array(g*_*4);for(let e=0;e<_;e++)for(let t=0;t<g;t++){let n=(e*g+t)*4,r=((_-1-e)*g+t)*4,i=2**(h[n+3]-136);v[r]=h[n]*i,v[r+1]=h[n+1]*i,v[r+2]=h[n+2]*i,v[r+3]=1}let y=new ct(v,g,_,i,A);y.mapping=303,y.minFilter=y.magFilter=k,y.needsUpdate=!0;let b=function(){let e=[],t={},n=0;for(let[r,i]of Object.entries(ah)){t[r]={};for(let[a,[o,s,c]]of Object.entries(i))t[r][a]={row:n,n:o,dur:s},e.push([n,o,c,r]),n+=o+1}let r=new Float32Array(81*n*4),i=e=>e===`man`?cm:e===`deer`?lm:e===`rider`?[...cm,...lm]:e===`cart`?[...cm.map(e=>[e[0],e[1],e[2]]),...lm,[0,.55,ch],[0,.55,ch]]:Array.from({length:8},(t,n)=>dh[e][n]||[0,0,0]);for(let[t,n,a,o]of e){let e=i(o);for(let i=0;i<=n;i++){let s=a(o&&/^die/.test(``)?1:i/n);for(let n=0;n<s.length;n++){let a=W(s[n],G(-e[n][0],-e[n][1],-e[n][2])),o=((t+i)*81+n*3)*4;for(let e=0;e<12;e++)r[o+e]=a[e]}}}return{data:r,W:81,rows:n,index:t}}(),x=new ct(b.data,b.W,b.rows,i,A);x.minFilter=x.magFilter=ue,x.needsUpdate=!0;for(let t of[c,l,u,d])t.anisotropy=e?2:6;return{gc:c,gn:l,bc:u,bn:d,tc:f,tn:p,models:m,env:y,clip:x,clips:b.index,trees:o.trees,noise:hh()}}var _h={uTime:{value:0},uMap:{value:288},uFow:{value:null},uHgt:{value:null},uNoise:{value:null},uNight:{value:0},uWet:{value:0},uClouds:{value:.8},uFogCol:{value:new M(.55,.64,.74)},uFogDen:{value:.0016},uMist:{value:new M(.05,.062,.078)},uSunDir:{value:new ro(.4,.8,.3)},uSunCol:{value:new M(1,1,1)},uSkyCol:{value:new M(.4,.5,.7)},uGndCol:{value:new M(.2,.18,.14)},uWind:{value:new nn(.8,.5)},uTeam:{value:ea.map(e=>new M(e[1]))},uReveal:{value:0}},eg=`
uniform float uTime, uMap, uNight, uWet, uClouds, uFogDen, uReveal; uniform sampler2D uFow, uNoise; uniform vec3 uFogCol, uMist;
float cloudShade(vec2 p){ float n = texture2D(uNoise, p*.0022+uTime*vec2(.0011,.0007)).b*.65 + texture2D(uNoise, p*.0061-uTime*vec2(.0008,-.0005)).b*.35; return 1.-uClouds*.62*smoothstep(.5,.68,n); }
vec3 worldFinish(vec3 c, vec3 p, float d){
  vec2 f = texture2D(uFow, p.xz/uMap).rg; f = max(f, vec2(uReveal)); vec2 q = abs(p.xz/uMap-.5); float out1 = smoothstep(.5,.56,max(q.x,q.y)); f = mix(f, vec2(max(f.r*.75, uReveal), f.g*.4+uReveal*.6), out1);
  float l = dot(c, vec3(.3,.59,.11)); c = mix(mix(vec3(l)*vec3(.52,.56,.62), c*.5, .45), c, f.g);
  float n = texture2D(uNoise, p.xz*.006+uTime*.002).b; c = mix(uMist*(.75+.6*n), c, smoothstep(.12,.82,f.r+ (n-.5)*.35*(1.-f.r)));
  return mix(c, uFogCol, (1.-exp(-max(0.,d-70.)*uFogDen))*.85); }
`,tg=[2.84,2.9,2.2,1.25,1.3,2.33,2.06,1.45,1.35,1.35,2.84,2.65,2.49,2.49,2.65,1.25,1.3,2.49,2.7,1.5],ng=e=>{for(let t in _h)e.uniforms[t]=_h[t]},rg=e=>`
attribute vec4 aNor, aCol, aDat; attribute vec2 aUv; attribute vec4 iA, iB, iC, iD;
varying vec2 vUvM; varying vec3 vTint, vWP, vTeamC; varying float vAO; flat varying vec4 vDat; flat varying vec4 vX; varying float vLY;
uniform vec3 uTeam[6]; uniform float uTimeV; uniform sampler2D uClip; uniform vec4 uPiv;
vec3 gN;
${e?`vec4 rowAt(int c, float r0, float r1, float k){ return mix(texelFetch(uClip, ivec2(c, int(r0)), 0), texelFetch(uClip, ivec2(c, int(r1)), 0), k); }
void bonePos(float b, inout vec3 p, inout vec3 n){ int c = int(b)*3; vec4 x = rowAt(c, iB.x, iB.y, iB.z), y = rowAt(c+1, iB.x, iB.y, iB.z), z = rowAt(c+2, iB.x, iB.y, iB.z); vec4 q = vec4(p,1.); vec3 m = n; p = vec3(dot(x,q),dot(y,q),dot(z,q)); n = vec3(dot(x.xyz,m),dot(y.xyz,m),dot(z.xyz,m)); if (uPiv.w>.5 && (b==1.||b==2.)) { float s=sin(iB.w), e=cos(iB.w); p -= uPiv.xyz; p = vec3(e*p.x+s*p.z, p.y, -s*p.x+e*p.z)+uPiv.xyz; n = vec3(e*n.x+s*n.z, n.y, -s*n.x+e*n.z); } }`:``}
vec3 place(){
  vec3 p = position, n = aNor.xyz; int fl = int(aDat.y+.5); vLY = p.y;
  ${e?`vec3 p2 = p, n2 = n; bonePos(aDat.z, p, n); if (aNor.w > .01) { bonePos(aDat.w, p2, n2); p = mix(p, p2, aNor.w); n = mix(n, n2, aNor.w); }`:`if ((fl & 32) != 0) { p.y = .1 + (p.y-.1)*max(.05, iD.z); } p *= iB.xyz; n /= iB.xyz;`}
  if ((fl & 2) != 0) { float a = uTimeV*5.+p.x*2.+p.z*4.+iA.x; float k = .12; p.x += sin(a)*k; n.x += cos(a)*.35; }
  p *= iC.x; vec3 t = iC.yzw; if (t.x != 0. || t.y != 0.) { float s=sin(t.x), c=cos(t.x); p = vec3(p.x, c*p.y-s*p.z, s*p.y+c*p.z); n = vec3(n.x, c*n.y-s*n.z, s*n.y+c*n.z); s=sin(t.y); c=cos(t.y); p = vec3(c*p.x-s*p.y, s*p.x+c*p.y, p.z); n = vec3(c*n.x-s*n.y, s*n.x+c*n.y, n.z); }
  float s=sin(iA.w), c=cos(iA.w); p = vec3(c*p.x+s*p.z, p.y, -s*p.x+c*p.z); gN = normalize(vec3(c*n.x+s*n.z, n.y, -s*n.x+c*n.z)); p += iA.xyz;
  vUvM = aUv; vTint = aCol.rgb*aCol.rgb; vAO = aCol.a; vDat = aDat; vX = iD; vWP = p; vTeamC = uTeam[int(t.z+.5)]; return p; }
`,ig=`
precision highp sampler2DArray; uniform sampler2DArray uTexC, uTexN; uniform float uGain[20]; uniform float uModelH; uniform vec4 uGhost;
varying vec2 vUvM; varying vec3 vTint, vWP, vTeamC; varying float vAO; flat varying vec4 vDat; flat varying vec4 vX; varying float vLY;
vec3 gTn; float gGlow;
vec3 bump(vec3 N, vec3 P, vec2 uv, vec2 m, float k){ vec3 a = dFdx(P), b = dFdy(P); vec2 c = dFdx(uv), d = dFdy(uv); vec3 e = cross(b, N), f = cross(N, a), T = e*c.x+f*d.x, B = e*c.y+f*d.y; float i = inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); return normalize(T*(m.x*k*i)+B*(m.y*k*i)+N); }
`;function ag(e,{rig:t=!1,piv:n=null,normals:r=!0,h:i=4,ghost:a=!1}={}){let o={uTexC:{value:e.bc},uTexN:{value:e.bn},uGain:{value:tg},uClip:{value:e.clip},uPiv:{value:n?new dt(...n,1):new dt},uModelH:{value:i},uTimeV:_h.uTime,uGhost:{value:new dt(0,0,0,+!!a)}},s=e=>e.replace(`#include <common>`,`#include <common>
`+rg(t)),c=new en({roughness:1,metalness:0,transparent:a,opacity:a?.62:1,depthWrite:!a});c.onBeforeCompile=e=>{ng(e),Object.assign(e.uniforms,o),e.vertexShader=s(e.vertexShader).replace(`#include <beginnormal_vertex>`,`vec3 wPos = place(); vec3 objectNormal = gN;`).replace(`#include <begin_vertex>`,`vec3 transformed = wPos;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+eg+ig).replace(`#include <map_fragment>`,`
      int fl = int(vDat.y+.5); float lay = vDat.x; float wn = texture2D(uNoise, vWP.xz*.17+vWP.y*.11).b;
      if (vX.x < .999 && vLY > vX.x*uModelH*(1.05)+(wn-.5)*.5) discard;
      vec4 tc = texture(uTexC, vec3(vUvM, lay)), tn = texture(uTexN, vec3(vUvM, lay)); gTn = vec3(tn.xy*2.-1., tn.b);
      vec3 alb = tc.rgb*uGain[int(lay+.5)]*((fl&1)!=0 ? mix(vec3(dot(vTeamC, vec3(.3,.59,.11))), vTeamC, .86)*.78 : vTint); if ((fl&32)!=0) alb *= mix(vec3(.45,.95,.35), vec3(1.), smoothstep(.45,.95,vX.z));
      alb *= .82+.3*wn; alb = mix(alb, alb*vec3(.72,.68,.6), smoothstep(.9,.0,vLY)*.45*step(.5,uModelH)); float burn = vX.y; alb = mix(alb, vec3(.018,.016,.015)*(1.+wn), smoothstep(.0,.35,burn*1.35-wn*.7)); diffuseColor.rgb = alb;
      gGlow = ((fl&4)!=0) ? uNight*step(.34, fract(sin(floor(vWP.x*.7)*12.9+floor(vWP.z*.7)*78.2+floor(vWP.y*.45)*37.7)*43758.5))*(1.-burn) : 0.;
      if (uGhost.a > .5) diffuseColor.rgb = mix(alb, uGhost.rgb, .6);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(gTn.b, .2, 1.); if ((fl&8)!=0) roughnessFactor *= .62; if ((fl&64)!=0) roughnessFactor *= .6; if ((fl&16)!=0) roughnessFactor = .07; roughnessFactor = mix(roughnessFactor, roughnessFactor*.5, uWet); diffuseColor.rgb *= 1.-.28*uWet;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = (fl&8)!=0 ? .8 : 0.;`).replace(`#include <normal_fragment_maps>`,r?`normal = bump(normal, -vViewPosition, vUvM, gTn.xy, (fl&16)!=0 ? 0. : 1.);`:``).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += vec3(1.,.58,.22)*gGlow*2.6;`).replace(`#include <lights_fragment_begin>`,H.lights_fragment_begin.replaceAll(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= cloudShade(vWP.xz)*mix(1., vAO, .55);`)).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= vAO*vAO; reflectedLight.indirectSpecular *= vAO*vAO;`).replace(`#include <opaque_fragment>`,`outgoingLight = worldFinish(outgoingLight, vWP, length(vViewPosition));
#include <opaque_fragment>`)},c.customProgramCacheKey=()=>`uber${t}${r}`;let l=new fn({depthPacking:pe});if(l.onBeforeCompile=e=>{ng(e),Object.assign(e.uniforms,o),e.vertexShader=s(e.vertexShader).replace(`#include <begin_vertex>`,`vec3 transformed = place();`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
flat varying vec4 vX; varying float vLY; uniform float uModelH;`).replace(`#include <map_fragment>`,`if (vX.x < .999 && vLY > vX.x*uModelH*1.05) discard;`)},l.customProgramCacheKey=()=>`uberD${t}`,c.userData={depth:l,own:o},t){let e=new an({depthFunc:6,depthWrite:!1});e.onBeforeCompile=e=>{ng(e),Object.assign(e.uniforms,o),e.vertexShader=s(e.vertexShader).replace(`#include <begin_vertex>`,`vec3 transformed = place();`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = vec3(0.,1.,0.);`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 nq = projectionMatrix*vec4(mvPosition.xy, mvPosition.z+2.2, 1.); gl_Position.z = nq.z/nq.w*gl_Position.w;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTeamC; flat varying vec4 vX; uniform float uNight;`).replace(`#include <opaque_fragment>`,`if (vX.z < .5 || mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y), 2.) > .5) discard; outgoingLight = (vTeamC*.9+.06)*(1.-.72*uNight);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`uberX`,c.userData.xray=e}return c}var og=class{constructor(e,t,n={},r=32){this.src=t.geo,this.mat=ag(e,{h:t.hi[1],...n}),this.mesh=new fe(new de,this.mat),this.mesh.customDepthMaterial=this.mat.userData.depth,this.mesh.frustumCulled=!1,this.mesh.castShadow=n.shadow!==!1&&!n.ghost,this.mesh.receiveShadow=!0,this.mesh.matrixAutoUpdate=!1,n.rig&&n.xray!==!1&&this.mat.userData.xray&&(this.x=new fe(this.mesh.geometry,this.mat.userData.xray),this.x.frustumCulled=!1,this.x.matrixAutoUpdate=!1,this.x.renderOrder=.5,this.mesh.add(this.x),this.mesh.renderOrder=1),this.grow(r),this.n=0}grow(e){this.cap=e;let t=new de;for(let e of[`position`,`aNor`,`aCol`,`aDat`,`aUv`])t.setAttribute(e,this.src.attributes[e]);t.setIndex(this.src.index);let n=this.arr;this.arr=new Float32Array(e*16),n&&this.arr.set(n),this.ib=new rn(this.arr,16),this.ib.setUsage(u),[`iA`,`iB`,`iC`,`iD`].forEach((e,n)=>t.setAttribute(e,new on(this.ib,4,n*4))),this.mesh.geometry.dispose(),this.mesh.geometry=t,this.x&&(this.x.geometry=t)}begin(){this.n=0}add(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.n>=this.cap&&this.grow(this.cap*2);let g=this.arr,_=this.n++*16;g[_]=e,g[_+1]=t,g[_+2]=n,g[_+3]=r,g[_+4]=i,g[_+5]=a,g[_+6]=o,g[_+7]=s,g[_+8]=c,g[_+9]=l,g[_+10]=u,g[_+11]=d,g[_+12]=f,g[_+13]=p,g[_+14]=m,g[_+15]=h}end(){this.mesh.visible=this.n>0,this.mesh.geometry.instanceCount=this.n,this.n&&(this.ib.clearUpdateRanges(),this.ib.addUpdateRange(0,this.n*16),this.ib.needsUpdate=!0)}},sg=44,cg=16,lg=class{constructor(e,t,n){this.w=e;let r=this.N=e.N,i=this.V=e.map.V,a=this.H=Float32Array.from(e.H);this.chunks=[],this.group=new ln,_h.uMap.value=r*2;let o=new Uint16Array(i*i);for(let e=0;e<o.length;e++)o[e]=tn.toHalfFloat(a[e]);let s=this.ht=new ct(o,i,i,ir,le);s.minFilter=s.magFilter=k,s.needsUpdate=!0,_h.uHgt.value=s,this.fd=new Uint8Array(r*r*2),this.ft=new ct(this.fd,r,r,T),this.ft.minFilter=this.ft.magFilter=k,this.ft.needsUpdate=!0,_h.uFow.value=this.ft,this.fcur=new Float32Array(r*r*2),this.paintBase(),this.mat=this.material(t,n),this.mesh(a,i),this.water(t,n)}h(e,t){let n=this.N,r=this.V,i=this.H;if(e>=0&&t>=0&&e<=n&&t<=n)return i[t*r+e];let a=hr(e,0,n),o=hr(t,0,n),s=Math.max(Math.abs(e-a),Math.abs(t-o)),c=i[o*r+a],l=this.w.map.seed;return c<.2?c+(Math.min(c,-1)-c)*di(0,10,s)-di(6,30,s)*1.5:c+di(0,26,s)*(6+9*_r(e*.045,t*.045,l+5,3))}mesh(e,t){let n=this.N,r=(e,t,n,r,i)=>{let o=(n-e)/i,s=(r-t)/i,c=new Float32Array((o+1)*(s+1)*3),l=new Float32Array(c.length),u=[];for(let n=0;n<=s;n++)for(let r=0;r<=o;r++){let a=e+r*i,s=t+n*i,u=(n*(o+1)+r)*3;c[u]=a*2,c[u+1]=this.h(a,s),c[u+2]=s*2;let d=this.h(a-1,s)-this.h(a+1,s),f=this.h(a,s-1)-this.h(a,s+1),p=Math.hypot(d,4,f);l[u]=d/p,l[u+1]=4/p,l[u+2]=f/p}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=e*(o+1)+t,r=n+1,i=n+o+1,a=i+1;(t+e)%2?u.push(n,i,r,r,i,a):u.push(n,i,a,n,a,r)}let d=new pt;d.setAttribute(`position`,new a(c,3)),d.setAttribute(`normal`,new a(l,3)),d.setIndex(u),d.computeBoundingSphere();let f=new fe(d,this.mat);return f.receiveShadow=!0,f.castShadow=!1,f.matrixAutoUpdate=!1,this.group.add(f),f};for(let e=-44;e<n+sg;e+=cg)for(let t=-44;t<n+sg;t+=cg){let i=t+cg>0&&t<n,a=e+cg>0&&e<n,o=i&&a?1:2;this.chunks.push({x:t,y:e,st:o,m:r(t,e,t+cg,e+cg,o)})}}at(e,t){let n=this.V,r=this.H;e=hr(e/2,0,this.N-.001),t=hr(t/2,0,this.N-.001);let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=a*n+i;return(r[c]*(1-o)+r[c+1]*o)*(1-s)+(r[c+n]*(1-o)+r[c+n+1]*o)*s}level(e,t,n,r){let i=this.V,a=this.H,o=this.N,s=0,c=0;for(let o=t;o<=t+r;o++)for(let t=e;t<=e+n;t++)s+=a[o*i+t],c++;s/=c;for(let c=Math.max(0,t-2);c<=Math.min(o,t+r+2);c++)for(let l=Math.max(0,e-2);l<=Math.min(o,e+n+2);l++){let o=Math.max(e-l,l-e-n,t-c,c-t-r,0),u=c*i+l,d=o===0?1:o===1?.55:.15;a[u]+=(s-a[u])*d,this.ht.image.data[u]=tn.toHalfFloat(a[u])}this.ht.needsUpdate=!0;for(let i of this.chunks){if(i.x>e+n+4||i.y>t+r+4||i.x+cg<e-4||i.y+cg<t-4)continue;let a=i.m.geometry,o=a.attributes.position,s=a.attributes.normal,c=cg/i.st+1;for(let e=0;e<c;e++)for(let t=0;t<c;t++){let n=i.x+t*i.st,r=i.y+e*i.st,a=e*c+t,l=this.h(n-1,r)-this.h(n+1,r),u=this.h(n,r-1)-this.h(n,r+1),d=Math.hypot(l,4,u);o.array[a*3+1]=this.h(n,r),s.array[a*3]=l/d,s.array[a*3+1]=4/d,s.array[a*3+2]=u/d}o.needsUpdate=s.needsUpdate=!0}return s}paintBase(){let e=this.N,t=this.S=e*2,n=this.w,r=n.map.seed,a=this.ca=new Uint8Array(t*t*4),o=this.cb=new Uint8Array(t*t*4),s=new Float32Array(e*e);for(let t of n.nodes)if(t.k===0&&t.a>0)for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++){let i=t.x+r,a=t.y+n;i>=0&&a>=0&&i<e&&a<e&&(s[a*e+i]+=Math.max(0,1-Math.hypot(r,n)/2.6)*.34)}for(let i=0;i<t;i++)for(let c=0;c<t;c++){let l=(i*t+c)*4,u=c/2,d=i/2,f=n.height(c+.5,i+.5),p=Math.hypot(n.height(c+1.5,i+.5)-n.height(c-.5,i+.5),n.height(c+.5,i+1.5)-n.height(c+.5,i-.5))/2,m=ei(u*.35,d*.35,r+71),h=_r(u*.09,d*.09,r+72,3),g=s[Math.min(e-1,d|0)*e+Math.min(e-1,u|0)];a[l]=255*hr(g+m*.2*g,0,1),a[l+1]=255*hr(di(.12,.42,h+m*.18)*.85+di(.3,.5,p)*.3,0,1),a[l+2]=255*hr(di(.42,.8,p+m*.14),0,1),a[l+3]=255*hr(di(1.15,.35,f+m*.3)*(p<.6?1:.4),0,1),o[l]=255*hr(di(.1,-.9,f),0,1)}let c=e=>{let n=new ct(e,t,t,i);return n.minFilter=n.magFilter=k,n.needsUpdate=!0,n};this.ta=c(a),this.tb=c(o);for(let e of n.nodes)e.k>=3&&this.paint(e.x*2+1,e.y*2+1,e.k===5?4:2.6,1,.9);for(let e of n.map.starts)this.paint(e[0]*2,e[1]*2,15,1,.5)}paint(e,t,n,r,i,a){let o=this.S,s=r<4?this.ca:this.cb,c=r&3;for(let r=Math.max(0,Math.floor(t-n));r<=Math.min(o-1,t+n);r++)for(let l=Math.max(0,Math.floor(e-n));l<=Math.min(o-1,e+n);l++){let u=a?Math.max(Math.abs(l+.5-e),Math.abs(r+.5-t))/n:Math.hypot(l+.5-e,r+.5-t)/n;if(u>1)continue;let d=(r*o+l)*4+c,f=255*i*di(1,.45,u+ei(l*.4,r*.4,5)*.22);f>s[d]&&(s[d]=f)}r<4?this.da=1:this.db=1}flush(){this.da&&=(this.ta.needsUpdate=!0,0),this.db&&=(this.tb.needsUpdate=!0,0)}fog(e,t){let n=this.fcur,r=this.fd,i=e.length;for(let a=0;a<i;a++){let i=e[a]?255:0,o=e[a]===2?255:0;n[a*2]+=(i-n[a*2])*t,n[a*2+1]+=(o-n[a*2+1])*t,r[a*2]=n[a*2],r[a*2+1]=n[a*2+1]}this.ft.needsUpdate=!0}material(e,t){let n=new en({roughness:1,metalness:0}),r={uGC:{value:e.gc},uGN:{value:e.gn},uCA:{value:this.ta},uCB:{value:this.tb}};return n.onBeforeCompile=e=>{ng(e),Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP, vWN;`).replace(`#include <begin_vertex>`,`vec3 transformed = position; vWP = position; vWN = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+eg+ug+`
        precision highp sampler2DArray; uniform sampler2DArray uGC, uGN; uniform sampler2D uCA, uCB; varying vec3 vWP, vWN; vec3 gWN; float gRough, gPud;
        void lay(float l, float w, vec2 uv, vec3 tint, inout vec3 c, inout vec3 n, inout float t, vec2 dx, vec2 dy){ if (w < .02) return; vec3 a = textureGrad(uGC, vec3(uv, l), dx, dy).rgb*tint; vec3 m = textureGrad(uGN, vec3(uv, l), dx, dy).rgb; float h = w*(.35+1.3*dot(a, vec3(.33))/max(.02, dot(tint, vec3(.12)))); h = w*w*(.4+h); c += a*h; n += vec3(m.xy*2.-1., m.z)*h; t += h; }`).replace(`#include <map_fragment>`,`
        vec2 W = vWP.xz; vec4 ca = texture2D(uCA, W/uMap), cb = texture2D(uCB, W/uMap); vec2 eq = abs(W/uMap-.5); float ou = step(.5, max(eq.x, eq.y));
        vec4 nz = texture2D(uNoise, W*.013), nz2 = texture2D(uNoise, W*.11), nz3 = texture2D(uNoise, W*.0031); float sl = 1.-normalize(vWN).y;
        ca = mix(ca, vec4(smoothstep(.5,.62,nz.b)*.8, smoothstep(.55,.7,nz3.b)*.6, 0., smoothstep(1.2,.3,vWP.y)), ou); cb *= 1.-ou; cb.r = max(cb.r, smoothstep(.1,-.9,vWP.y)*ou);
        float rock = clamp(max(ca.b, smoothstep(.17,.34,sl+(nz2.b-.5)*.12)), 0., 1.), sand = ca.a*(1.-rock), mud = cb.r, field = cb.g, burnt = cb.b, worn = cb.a;
        float dirt = clamp(max(ca.g*.9+(nz2.b-.5)*.5*ca.g, worn), 0., 1.)*(1.-rock)*(1.-sand*.7), forest = ca.r*(1.-rock)*(1.-dirt*.6); float grass = clamp(1.-max(max(rock,sand),max(dirt,forest*.85)), 0., 1.)*(1.-mud)*(1.-field);
        vec3 c = vec3(0.), n = vec3(0.); float t = 0.; vec2 dx = dFdx(W), dy = dFdy(W); vec3 gr = grassTone(W, vWP.y, nz.b, nz3.b);
        float sw = smoothstep(.42,.58,nz2.b); lay(0., grass*(1.-sw*.7), W*.21, gr*3.1, c, n, t, dx*.21, dy*.21); lay(1., grass*sw, W.yx*.13+.37, gr*2.9, c, n, t, dx.yx*.13, dy.yx*.13);
        lay(2., forest, W*.23, vec3(1.35,1.3,1.1), c, n, t, dx*.23, dy*.23); lay(3., dirt*(1.-field), W*.17, vec3(1.35), c, n, t, dx*.17, dy*.17); vec2 ru = abs(vWN.x) > abs(vWN.z) ? vWP.zy : vWP.xy; ru = mix(W, ru, step(.2, sl)); lay(4., rock*1.25, ru*.11, vec3(1.5,1.45,1.35), c, n, t, dFdx(ru)*.11, dFdy(ru)*.11);
        lay(5., sand*(1.-mud), W*.16, vec3(1.3), c, n, t, dx*.16, dy*.16); lay(6., mud, W*.14, vec3(1.5), c, n, t, dx*.14, dy*.14); lay(7., field, W*.2, vec3(1.3), c, n, t, dx*.2, dy*.2);
        c /= t; n /= t; c *= .8+.42*nz2.b; c *= mix(.86, 1.12, nz.b); float wetE = smoothstep(.55,.05,vWP.y); c *= 1.-.45*wetE*(1.-step(vWP.y, -.02)*.3); gPud = uWet*smoothstep(.56,.66,nz.b*.5+nz2.b*.5)*(1.-rock)*smoothstep(.08,.02,sl); c *= 1.-.35*uWet; c = mix(c, c*.35, gPud*.6); c = mix(c, vec3(.022,.02,.018)*(1.+nz2.b), burnt*.9);
        gWN = normalize(normalize(vWN)+vec3(n.x, 0., -n.y)*.85*(1.-gPud)); gRough = mix(clamp(n.z, .45, 1.), .5, max(uWet*.5, wetE*.6)); gRough = mix(gRough, .06, gPud); diffuseColor.rgb = c;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = gRough;`).replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix*vec4(gWN,0.)).xyz);`).replace(`#include <lights_fragment_begin>`,H.lights_fragment_begin.replaceAll(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= cloudShade(vWP.xz);`)).replace(`#include <aomap_fragment>`,`float fo = 1.-.42*forest; reflectedLight.indirectDiffuse *= fo; reflectedLight.indirectSpecular *= fo*.8;`).replace(`#include <opaque_fragment>`,`outgoingLight = worldFinish(outgoingLight, vWP, length(vViewPosition));
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`terrain`,n}water(e,t){let n=(this.N+88)*2,r=new ht(n,n);r.rotateX(-Math.PI/2),r.translate(this.N,0,this.N);let i=this.wmat=new I({transparent:!0,depthWrite:!1,uniforms:{..._h},vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:eg+`uniform sampler2D uHgt; uniform vec3 uSunDir, uSunCol, uSkyCol; varying vec3 vP;
        void main(){ vec2 q = vP.xz/uMap; float V = uMap*.5+1.; float h = texture2D(uHgt, (vP.xz*.5+.5)/V).r; vec2 e = abs(q-.5); if (max(e.x,e.y) > .5) h = min(h, -1.) ; float d = -h; if (d < -.05) discard;
          vec2 w = vP.xz; vec2 n1 = texture2D(uNoise, w*.035+uTime*vec2(.014,.009)).xy, n2 = texture2D(uNoise, w*.083-uTime*vec2(.011,-.017)).xy, n3 = texture2D(uNoise, w*.21+uTime*vec2(-.02,.024)).xy; vec2 s = (n1+n2*.9+n3*.8-1.35)*vec2(.62); vec3 N = normalize(vec3(s.x, 1., s.y)), Vd = normalize(cameraPosition-vP);
          float fr = .045+.95*pow(1.-max(dot(N,Vd),0.),5.); vec3 R = reflect(-Vd, N); float k = smoothstep(0., 2.4, d); vec3 body = mix(vec3(.105,.115,.07), vec3(.014,.032,.03), k)*(uSkyCol*.9+uSunCol*max(uSunDir.y,0.)*.28); body *= .82+.36*texture2D(uNoise, w*.012+uTime*.003).b; vec3 sky = mix(uFogCol*.95, uSkyCol*.72, smoothstep(0.,.8,R.y)); sky *= .72+.5*smoothstep(.35,.65,texture2D(uNoise, (w+R.xz*26.)*.004+uTime*.0012).b);
          float sp = pow(max(dot(R, uSunDir),0.), 260.)*9.+pow(max(dot(R,uSunDir),0.),36.)*.25; vec3 c = mix(body, sky, fr)+uSunCol*sp*cloudShade(w);
          float fm = texture2D(uNoise, w*.16+uTime*.02).b, edge = smoothstep(.34+.1*sin(uTime*.9+w.x*.3+w.y*.2), .0, d); float foam = edge*smoothstep(.4,.62,fm); c = mix(c, (uSkyCol*.8+uSunCol*.5)*.75, foam*.75);
          float a = clamp(mix(smoothstep(-.03,.5,d)*.82, .97, k)+foam*.5+fr*.3, 0., 1.)*smoothstep(-.05,.04,d); c = worldFinish(c, vP, length(cameraPosition-vP)); float ex = texture2D(uFow, q).r; gl_FragColor = vec4(c, mix(1., a, max(ex, uReveal))*smoothstep(-.05,.04,d)); }`});this.wmesh=new fe(r,i),this.wmesh.renderOrder=2,this.wmesh.frustumCulled=!1,this.group.add(this.wmesh)}},ug=`
vec3 grassTone(vec2 w, float h, float a, float b){ vec3 lush = vec3(.083,.108,.036), mid = vec3(.145,.152,.058), dry = vec3(.265,.226,.115); float m = b*.75+a*.25+smoothstep(7.,15.,h)*.22-smoothstep(3.,.8,h)*.12; vec3 c = mix(lush, mid, smoothstep(.34,.52,m)); return mix(c, dry, smoothstep(.52,.74,m)); }
`,dg=e=>`
attribute vec4 iP, iQ; varying vec2 vUv; flat varying vec4 vF; varying vec3 vFr; varying vec3 vWP; flat varying vec3 vR, vUp, vD; flat varying vec2 vTn; flat varying float vCut; varying vec2 vLoc; uniform vec4 uTree[8]; uniform vec3 uSunDir; uniform float uTime; uniform vec2 uWind;
void main(){ int k = int(iQ.x+.5); vec4 T = uTree[k]; float s = iP.w; vec3 base = iP.xyz; vec3 c = base+vec3(0., T.x*.5*s, 0.); vec3 d = ${e?`normalize(uSunDir)`:`normalize(cameraPosition-c)`};
  float pitch = degrees(asin(clamp(d.y,-1.,1.))), yaw = atan(d.x, d.z)-iQ.y; float fy = fract((3.14159265-yaw)/6.2831853+.5+.0)*8.; fy = mod(-( -fy), 8.);
  float pf = clamp(pitch < 45. ? (pitch-22.)/23. : 1.+(pitch-45.)/23., 0., 2.); float p0 = min(floor(pf), 1.); vF = vec4(floor(fy), mod(floor(fy)+1., 8.), p0, p0+1.); vFr = vec3(fract(fy), pf-p0, float(k));
  vec3 r = normalize(vec3(d.z, 0., -d.x)), u = cross(d, r); float H = T.y*s; vec2 q = position.xy*2.; vec3 w = c+(r*q.x+u*q.y)*H; float sway = sin(uTime*1.3+base.x*.3+base.z*.2)*.05+sin(uTime*2.9+base.x)*.015; w.xz += uWind*sway*max(0., q.y+.4)*s;
  if (iQ.w > 0.) { float a = iQ.w*1.5; vec3 o = w-base; float si = sin(a), co = cos(a); vec3 f = vec3(sin(iQ.y), 0., cos(iQ.y)); float fw = dot(o, f); o += f*(fw*co+o.y*si-fw)+vec3(0., o.y*co-fw*si-o.y, 0.); w = base+o; }
  vUv = position.xy+.5; vLoc = q; vWP = w; vR = r; vUp = u; vD = d; vTn = vec2(iQ.z, T.z); vCut = (-.5*T.x*sqrt(max(0.,1.-d.y*d.y))+T.w)/T.y; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); ${e?``:`gl_Position.z -= .0006*gl_Position.w;`} }`,fg=`
precision highp sampler2DArray; uniform sampler2DArray uTC, uTN; varying vec2 vUv, vLoc; flat varying vec4 vF; varying vec3 vFr; varying vec3 vWP; flat varying vec3 vR, vUp, vD; flat varying vec2 vTn; flat varying float vCut;
vec2 cell(float y, float p){ vec2 u = clamp(vUv, .004, .996); return vec2((y+u.x)/8., 1.-(p+1.-u.y)/3.); }
vec4 pick(sampler2DArray t, out float a){ vec2 dx = dFdx(vUv)*vec2(.125,.3333), dy = dFdy(vUv)*vec2(.125,.3333); vec4 w = vec4((1.-vFr.x)*(1.-vFr.y), vFr.x*(1.-vFr.y), (1.-vFr.x)*vFr.y, vFr.x*vFr.y); w = w*w*w; w /= dot(w, vec4(1.)); vec4 A = textureGrad(t, vec3(cell(vF.x,vF.z), vFr.z), dx, dy), B = textureGrad(t, vec3(cell(vF.y,vF.z), vFr.z), dx, dy), C = textureGrad(t, vec3(cell(vF.x,vF.w), vFr.z), dx, dy), D = textureGrad(t, vec3(cell(vF.y,vF.w), vFr.z), dx, dy); a = A.a*w.x+B.a*w.y+C.a*w.z+D.a*w.w; return vec4((A.rgb*A.a*w.x+B.rgb*B.a*w.y+C.rgb*C.a*w.z+D.rgb*D.a*w.w)/max(a,.001), a); }
vec3 pickN(){ vec2 dx = dFdx(vUv)*vec2(.125,.3333), dy = dFdy(vUv)*vec2(.125,.3333); float y = vFr.x < .5 ? vF.x : vF.y, p = vFr.y < .5 ? vF.z : vF.w; return textureGrad(uTN, vec3(cell(y,p), vFr.z), dx, dy).rgb*2.-1.; }
`,pg=class{constructor(e,t,n,r){this.w=e;let i=t.trees.map(e=>new dt(e.h,e.half,e.r,e.n===`fir2`?.95:.06));for(;i.length<8;)i.push(i[0]);let a=t.trees.map(e=>e.n),o={oak:8.2,round:7.6,wide:6.6,umbra:7.2,fir2:13,bush:3};this.items=new Map;let s=e.nodes.filter(e=>e.k===0),c=this.geo=new de,l=new ht(1,1);c.setAttribute(`position`,l.attributes.position),c.setIndex(l.index),this.n=s.length;let u=this.P=new Float32Array(Math.max(1,this.n)*4),d=this.Q=new Float32Array(u.length);s.sort((e,t)=>e.y-t.y||e.x-t.x),s.forEach((n,r)=>{let i=e.map.seed,s=si(n.x,n.y,i+1),c=e.height(n.x*2+1,n.y*2+1),l=c>7.5||e.set.type===1,f=s*100,p=l?f<74?`fir2`:f<90?`oak`:`bush`:f<34?`oak`:f<58?`round`:f<76?`wide`:f<88?`umbra`:f<94?`fir2`:`bush`,m=(e=>Math.max(0,a.indexOf(e)))(p),h=o[p]/t.trees[m].h*(.78+.5*si(n.y,n.x,i+2));u[r*4]=n.x*2+1+(si(n.x,n.y,31)-.5)*1.1,u[r*4+1]=c-(p===`fir2`?.78:.1),u[r*4+2]=n.y*2+1+(si(n.x,n.y,32)-.5)*1.1,u[r*4+3]=n.a>0?h:0,d[r*4]=m,d[r*4+1]=si(n.x,n.y,33)*6.283,d[r*4+2]=si(n.x,n.y,34),d[r*4+3]=0,this.items.set(n.i,r)}),c.setAttribute(`iP`,this.aP=new ut(u,4)),c.setAttribute(`iQ`,this.aQ=new ut(d,4)),c.instanceCount=this.n;let f={..._h,uTC:{value:t.tc},uTN:{value:t.tn},uTree:{value:i}},p=new I({uniforms:f,vertexShader:dg(!1),side:2,alphaToCoverage:n.msaa>0,fragmentShader:eg+fg+`uniform vec3 uSunDir, uSunCol, uSkyCol, uGndCol;
      void main(){ float a; vec4 c = pick(uTC, a); vec2 lq = vLoc*vTn.y*2.2+vTn.x*9.; float l1 = texture2D(uNoise, lq*.21).b, l2 = texture2D(uNoise, lq*.57+.3).b; float lf = (l1*.6+l2*.4-.5)*2.; if (vLoc.y < vCut) discard; float crown = smoothstep(-.62,-.3,vLoc.y); a += lf*.55*crown*smoothstep(1.,.55,a); if (a < .36) discard; vec3 m = pickN(); vec3 n = normalize(vR*m.x+vUp*m.y+vD*m.z); vec3 ball = normalize(vR*vLoc.x+vUp*(vLoc.y+.1)+vD*.75+vec3(0.,.35,0.)); n = normalize(n*.55+ball);
        vec3 alb = c.rgb*mix(vec3(.62,.58,.46), vec3(.4,.56,.4), vTn.x)*(.78+.4*fract(vTn.x*7.3)); float gy = dot(alb, vec3(.33)); alb = mix(vec3(gy)*vec3(.9,1.12,.62), alb, .8); alb *= mix(1., clamp(.95+lf*1.15, .3, 1.75), crown); alb *= mix(vec3(.42,.36,.3), vec3(1.), smoothstep(-.9,-.45,vLoc.y)); float nl = dot(n, uSunDir), tr = pow(max(dot(-vD, uSunDir), 0.), 3.)*.5; float cs = cloudShade(vWP.xz); float hgt = smoothstep(-1., .7, vLoc.y); vec3 L = uSunCol*cs*(max(nl*.85+.15, 0.)*mix(.45,1.,hgt)+tr*.6)+mix(uGndCol, uSkyCol, n.y*.5+.5)*mix(.5,1.15,hgt); vec3 o = alb*L*(1.-.15*uWet); o = worldFinish(o, vWP, length(cameraPosition-vWP)); gl_FragColor = vec4(o, smoothstep(.36,.6,a)); }`}),m=new I({uniforms:f,vertexShader:dg(!0),side:2,fragmentShader:fg+`void main(){ float a; pick(uTC, a); if (a < .4 || vLoc.y < vCut) discard; gl_FragColor = vec4(1.); }`});this.mesh=new fe(c,p),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.customDepthMaterial=m,this.fall=[]}cut(e,t,n){let r=this.items.get(e);if(r===void 0)return null;let i=r*4;return this.Q[i+1]=Math.atan2(this.P[i]-t,this.P[i+2]-n),this.fall.push([r,0]),[this.P[i],this.P[i+1],this.P[i+2]]}hide(e){let t=this.items.get(e);t!==void 0&&this.P[t*4+3]&&(this.P[t*4+3]=0,this.aP.needsUpdate=!0)}tick(e){if(this.fall.length){for(let t of this.fall){t[1]+=e;let n=t[0]*4;this.Q[n+3]=Math.min(1,(t[1]/1.5)**2.2),t[1]>6&&(this.P[n+1]-=e*.5),t[1]>9&&(this.P[n+3]=0,t[2]=1)}this.fall=this.fall.filter(e=>!e[2]),this.aP.needsUpdate=this.aQ.needsUpdate=!0}}},mg=7e3,hg={smoke:0,dust:1,fire:2,flash:3,spark:4,dark:5,splash:6,white:7},gg=class{constructor(e){this.i=0,this.t=0;let t=new de,n=new ht(1,1);t.setAttribute(`position`,n.attributes.position),t.setIndex(n.index),this.a=new Float32Array(mg*12),this.ib=new rn(this.a,12),this.ib.setUsage(u);for(let e=0;e<mg;e++)this.a[e*12+7]=-99;t.setAttribute(`iA`,new on(this.ib,4,0)),t.setAttribute(`iB`,new on(this.ib,4,4)),t.setAttribute(`iC`,new on(this.ib,4,8)),t.instanceCount=mg;let r=new I({uniforms:_h,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,vertexShader:`attribute vec4 iA, iB, iC; uniform float uTime; uniform vec2 uWind; varying vec2 vU; varying float vA, vS; flat varying int vK; varying vec3 vP;
      void main(){ float age = uTime-iB.w, life = iC.x, f = age/life; vK = int(iC.w+.5); if (f < 0. || f > 1.) { gl_Position = vec4(0.,0.,-9.,1.); return; } bool heavy = vK==4||vK==6; float drag = heavy ? .25 : 1.9; float t = (1.-exp(-drag*age))/drag; vec3 p = iA.xyz+iB.xyz*t; if (heavy) p.y -= 4.9*age*age; else p.xz += uWind*age*(vK==2||vK==3 ? .1 : .55)*min(1., age*.7);
        float s = mix(iC.y, iC.z, vK==2 ? f : sqrt(f)); vA = f; vS = iA.w; vU = position.xy*2.; float a = iA.w*6.28+age*(iA.w-.5)*.8, sn = sin(a), cs = cos(a); vec2 q = vec2(cs*position.x-sn*position.y, sn*position.x+cs*position.y)*s; vec4 v = viewMatrix*vec4(p,1.); v.xy += q; v.z += s*.22; vP = p; gl_Position = projectionMatrix*v; }`,fragmentShader:eg+`uniform vec3 uSunCol, uSkyCol; varying vec2 vU; varying float vA, vS; flat varying int vK; varying vec3 vP;
      void main(){ float r = length(vU); if (r > 1.) discard; float n = texture2D(uNoise, vU*.23+vS*7.).b, n2 = texture2D(uNoise, vU*.55+vS*3.+vA*.2).b; float b = smoothstep(1.05, 0., r*1.15+(n-.5)*2.1+(n2-.5)*.9)*smoothstep(1., .55, r); vec3 L = uSkyCol*.85+uSunCol*.42*(.6+.5*vU.y*.5+.3*n2); vec4 o = vec4(0.); float fo = smoothstep(.05,.9,max(texture2D(uFow, vP.xz/uMap).g, uReveal)); if (fo < .05) discard;
        if (vK==0) { float a = b*(1.-vA)*.42*min(1., vA*5.); o = vec4(vec3(.34,.33,.32)*L*a, a); } else if (vK==7) { float a = b*pow(1.-vA,1.4)*.72; o = vec4(vec3(.86,.85,.82)*L*a, a); } else if (vK==5) { float a = b*(1.-vA)*.72*min(1., vA*6.); o = vec4(vec3(.055,.05,.047)*L*a, a); } else if (vK==1) { float a = b*(1.-vA)*.36*min(1., vA*7.+.15); o = vec4(vec3(.44,.36,.26)*L*a, a); }
        else if (vK==2) { float h = b*(1.-vA); vec3 c = mix(vec3(.9,.13,.02), vec3(1.6,.9,.3), smoothstep(.25,.9,h))*smoothstep(.05,.55,h); o = vec4(c*2.4, h*.35); } else if (vK==3) { float h = pow(max(0.,1.-r),2.)*(1.-vA); o = vec4(vec3(2.6,1.7,.75)*h*5., 0.); } else if (vK==4) { float h = smoothstep(.5,0.,r)*(1.-vA); o = vec4(vec3(2.5,1.3,.4)*h*3., 0.); } else { float a = b*(1.-vA)*.7; o = vec4(vec3(.7,.75,.78)*L*a, a); }
        gl_FragColor = o*fo; }`});this.mesh=new fe(t,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.lo=0,this.hi=-1}put(e,t,n,r,i,a,o,s,c,l,u=0){let d=this.i++%mg,f=d*12,p=this.a;p[f]=t,p[f+1]=n,p[f+2]=r,p[f+3]=Math.random(),p[f+4]=i,p[f+5]=a,p[f+6]=o,p[f+7]=this.t+u,p[f+8]=s,p[f+9]=c,p[f+10]=l,p[f+11]=hg[e],(this.mod||=[]).push(d)}burst(e,t,n,r,i,a,o,s,c,l,u=.3){for(let d=0;d<i;d++){let i=Math.random()*6.283,d=Math.random();this.put(e,t+Math.sin(i)*u*d,n+Math.random()*u*.5,r+Math.cos(i)*u*d,Math.sin(i)*a*d,o*(.4+Math.random()*.8),Math.cos(i)*a*d,s*(.7+Math.random()*.6),c*(.7+Math.random()*.6),l*(.7+Math.random()*.6))}}boom(e,t,n,r){let i=r/3;this.put(`flash`,e,t+.6,n,0,0,0,.16,7*i,10*i),this.burst(`fire`,e,t+.3,n,Math.round(6+5*i),5*i,5*i,.5,1.1*i,2.4*i,.5),this.burst(`dark`,e,t+.5,n,Math.round(5+4*i),4*i,5*i,2.2,1.2*i,4.4*i,.6),this.burst(`dust`,e,t+.2,n,Math.round(7+5*i),7*i,2.4*i,1.7,+i,3.6*i,.8),this.burst(`spark`,e,t+.4,n,Math.round(8*i+4),9*i,9*i,.8,.22,.1,.3)}flush(e){if(this.t=e,!this.mod)return;this.ib.clearUpdateRanges();let t=this.mod;if(t.length>400)this.ib.addUpdateRange(0,mg*12);else{let e=t[0],n=e;for(let r=1;r<=t.length;r++)t[r]!==n+1&&(this.ib.addUpdateRange(e*12,(n-e+1)*12),e=t[r]),n=t[r]}this.ib.needsUpdate=!0,this.mod=null}},_g=class{constructor(){let e=new de,t=[],n=[];for(let e=0;e<=40;e++){let r=e/40*6.2832;if(t.push(Math.sin(r),0,Math.cos(r),Math.sin(r),1,Math.cos(r)),e<40){let t=e*2;n.push(t,t+1,t+2,t+1,t+3,t+2)}}e.setAttribute(`position`,new a(new Float32Array(t),3)),e.setIndex(n),this.ring=this.pool(e,8,[`iA`,`iB`],`attribute vec4 iA, iB; uniform sampler2D uHgt; uniform float uMap; varying vec4 vC; varying float vE; void main(){ float r = iA.z+position.y*iA.w; vec2 w = iA.xy+position.xz*r; float h = texture2D(uHgt, (w*.5+.5)/(uMap*.5+1.)).r; vE = position.y; vC = iB; gl_Position = projectionMatrix*viewMatrix*vec4(w.x, max(h,0.)+.16, w.y, 1.); gl_Position.z -= .0012*gl_Position.w; }`,`varying vec4 vC; varying float vE; void main(){ float a = vC.a*smoothstep(0.,.25,vE)*smoothstep(1.,.75,vE); gl_FragColor = vec4(vC.rgb*a, a*.9); }`,600,3);let r=new de,i=new ht(1,1);r.setAttribute(`position`,i.attributes.position),r.setIndex(i.index),this.bar=this.pool(r,8,[`iA`,`iB`],`attribute vec4 iA, iB; varying vec2 vU; varying vec4 vB; void main(){ vec4 v = viewMatrix*vec4(iA.xyz,1.); float k = -v.z*.0011; v.xy += position.xy*vec2(iA.w, .0)+vec2(0., position.y*max(.26, 7.*k)); vU = position.xy+.5; vB = iB; gl_Position = projectionMatrix*v; gl_Position.z = gl_Position.w*-.98; }`,`varying vec2 vU; varying vec4 vB; void main(){ float b = vU.y; float ed = step(.03,vU.x)*step(vU.x,.97)*step(.18,b)*step(b,.82); float f = step(vU.x, vB.x); vec3 hp = mix(vec3(.75,.12,.06), mix(vec3(.85,.6,.1), vec3(.25,.62,.16), smoothstep(.45,.75,vB.x)), smoothstep(.1,.45,vB.x)); vec3 c = mix(vec3(.03), hp, f*ed); if (vB.y > .5) c = mix(vec3(.03), vec3(.35,.6,.9), f*ed); gl_FragColor = vec4(c, .92); }`,500,8);let o=new de;o.setAttribute(`position`,i.attributes.position),o.setIndex(i.index),this.trace=this.pool(o,12,[`iA`,`iB`,`iC`],`attribute vec4 iA, iB, iC; uniform float uTime; varying vec2 vU; varying vec4 vC; void main(){ float age = uTime-iA.w, L = distance(iA.xyz, iB.xyz); float hd = age*iB.w, tl = hd-iC.w; vec3 d = (iB.xyz-iA.xyz)/max(L,.01); float s = clamp(mix(tl, hd, position.x+.5), 0., L); vec3 p = iA.xyz+d*s; vec4 v = viewMatrix*vec4(p,1.); vec2 dv = normalize((viewMatrix*vec4(d,0.)).xy+1e-5); v.xy += vec2(-dv.y, dv.x)*position.y*max(.05, -v.z*.0016); vU = position.xy+.5; vC = vec4(iC.rgb, tl < L && hd > 0. ? 1. : 0.); gl_Position = projectionMatrix*v; }`,`varying vec2 vU; varying vec4 vC; void main(){ if (vC.a < .5) discard; float a = smoothstep(0.,1.,vU.x)*smoothstep(0.,.4,vU.y)*smoothstep(1.,.6,vU.y); gl_FragColor = vec4(vC.rgb*a*3., 0.); }`,400,6),this.ti=0}pool(e,t,n,r,i,a,o){let s=new Float32Array(a*t),c=new rn(s,t);c.setUsage(u),n.forEach((t,n)=>e.setAttribute(t,new on(c,4,n*4))),e.instanceCount=0;let l=new fe(e,new I({uniforms:_h,vertexShader:r,fragmentShader:i,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:o===8?204:201,blendDst:205,depthTest:o!==8}));return l.frustumCulled=!1,l.renderOrder=o,{a:s,ib:c,g:e,m:l,n:0,cap:a,st:t}}begin(){this.ring.n=this.bar.n=0}circle(e,t,n,r,i,a){let o=this.ring;if(o.n>=o.cap)return;let s=o.n++*8,c=o.a;c[s]=e,c[s+1]=t,c[s+2]=n,c[s+3]=r,c[s+4]=i.r,c[s+5]=i.g,c[s+6]=i.b,c[s+7]=a}hp(e,t,n,r,i,a=0){let o=this.bar;if(o.n>=o.cap)return;let s=o.n++*8,c=o.a;c[s]=e,c[s+1]=t,c[s+2]=n,c[s+3]=r,c[s+4]=i,c[s+5]=a}tracer(e,t,n,r,i,a,o,s,c,l,u,d){let f=this.trace,p=this.ti++%f.cap*12,m=f.a;m[p]=t,m[p+1]=n,m[p+2]=r,m[p+3]=e,m[p+4]=i,m[p+5]=a,m[p+6]=o,m[p+7]=s,m[p+8]=l,m[p+9]=u,m[p+10]=d,m[p+11]=c,f.g.instanceCount=Math.min(f.cap,this.ti),f.ib.needsUpdate=!0}end(){for(let e of[this.ring,this.bar])e.g.instanceCount=e.n,e.m.visible=e.n>0,e.ib.needsUpdate=!0}},q={THATCH:0,PLANK:1,BARK:2,RUBBLE:3,ASHLAR:4,CLAY:5,PLASTER:6,TILE:7,SLATE:8,BRICK:9,CONC:10,CORR:11,METAL:12,CLOTH:13,LEATHER:14,MARBLE:15,COBBLE:16,WOOL:17,ROCK:18,EARTH:19},e_=[2,2.4,1.5,3,3.4,3.5,4,2.2,2.4,1.9,4,2,3,.7,.9,3,2.6,.5,2.2,4],t_={TEAM:1,WAVE:2,GLOW:4,METAL:8,GLASS:16,CROP:32,SHINY:64},n_=(e,t)=>{let n=Array(12);for(let r=0;r<3;r++)for(let i=0;i<4;i++)n[r*4+i]=e[r*4]*t[i]+e[r*4+1]*t[4+i]+e[r*4+2]*t[8+i]+(i===3?e[r*4+3]:0);return n},r_=e=>{let t=parseInt(e.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},i_=class{constructor(e=1){this.q=e,this.p=[],this.n=[],this.uv=[],this.l=[],this.c=[],this.b=[],this.f=[],this.i=[],this.M=[1,0,0,0,0,1,0,0,0,0,1,0],this.S=[],this.mat(q.PLASTER,`#ffffff`),this.bn=[0,0,0],this.pts=[],this.seed=7}rnd(e=0,t=1){return this.seed=this.seed*16807%0x7fffffff,e+(t-e)*(this.seed/0x7fffffff)}mat(e,t,n=0){return this.ml=e,this.mc=typeof t==`string`?r_(t):t||[1,1,1],this.mf=n,this}bone(e,t=e,n=0){return this.bn=[e,t,n],this}push(){return this.S.push(this.M),this}pop(){return this.M=this.S.pop(),this}at(e,t,n,r){return this.push(),this.M=n_(this.M,[1,0,0,e,0,1,0,t,0,0,1,n]),r&&(r(this),this.pop()),this}rx(e){let t=Math.cos(e),n=Math.sin(e);return this.M=n_(this.M,[1,0,0,0,0,t,-n,0,0,n,t,0]),this}ry(e){let t=Math.cos(e),n=Math.sin(e);return this.M=n_(this.M,[t,0,n,0,0,1,0,0,-n,0,t,0]),this}rz(e){let t=Math.cos(e),n=Math.sin(e);return this.M=n_(this.M,[t,-n,0,0,n,t,0,0,0,0,1,0]),this}sc(e,t=e,n=e){return this.M=n_(this.M,[e,0,0,0,0,t,0,0,0,0,n,0]),this}point(e,t,n,r){let i=this.M;return this.pts.push([e,i[0]*t+i[1]*n+i[2]*r+i[3],i[4]*t+i[5]*n+i[6]*r+i[7],i[8]*t+i[9]*n+i[10]*r+i[11]]),this}v(e,t,n,r,i,a,o,s){let c=this.M;this.p.push(c[0]*e+c[1]*t+c[2]*n+c[3],c[4]*e+c[5]*t+c[6]*n+c[7],c[8]*e+c[9]*t+c[10]*n+c[11]);let l=c[0]*r+c[1]*i+c[2]*a,u=c[4]*r+c[5]*i+c[6]*a,d=c[8]*r+c[9]*i+c[10]*a,f=Math.sqrt(l*l+u*u+d*d)||1;this.n.push(l/f,u/f,d/f);let p=e_[this.ml];return this.uv.push(o/p,s/p),this.l.push(this.ml),this.c.push(...this.mc),this.b.push(...this.bn),this.f.push(this.mf),this.p.length/3-1}flip(){let e=this.M;return e[0]*(e[5]*e[10]-e[6]*e[9])-e[1]*(e[4]*e[10]-e[6]*e[8])+e[2]*(e[4]*e[9]-e[5]*e[8])<0}tri(e,t,n){let r=this.p,i=this.n,a=(e,t)=>r[e*3+t],o=a(t,0)-a(e,0),s=a(t,1)-a(e,1),c=a(t,2)-a(e,2),l=a(n,0)-a(e,0),u=a(n,1)-a(e,1),d=a(n,2)-a(e,2),f=r=>i[e*3+r]+i[t*3+r]+i[n*3+r];(s*d-c*u)*f(0)+(c*l-o*d)*f(1)+(o*u-s*l)*f(2)<0?this.i.push(e,n,t):this.i.push(e,t,n)}quad(e,t,n,r,i=2.1,a=0,o=0){let s=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],c=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],l=Math.hypot(...s),u=Math.hypot(...c),d=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]],f=Math.max(1,Math.min(10,Math.round(l/i))),p=Math.max(1,Math.min(10,Math.round(u/i))),m=[];for(let i=0;i<=p;i++)for(let s=0;s<=f;s++){let c=s/f,h=i/p,g=i=>(e[i]*(1-c)+t[i]*c)*(1-h)+(r[i]*(1-c)+n[i]*c)*h;m.push(this.v(g(0),g(1),g(2),d[0],d[1],d[2],c*l+a,h*u+o))}for(let e=0;e<p;e++)for(let t=0;t<f;t++){let n=e*(f+1)+t;this.tri(m[n],m[n+1],m[n+f+2]),this.tri(m[n],m[n+f+2],m[n+f+1])}return this}tri3(e,t,n){let r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],a=[r[1]*i[2]-r[2]*i[1],r[2]*i[0]-r[0]*i[2],r[0]*i[1]-r[1]*i[0]],o=Math.hypot(...r)||1,s=(r[0]*i[0]+r[1]*i[1]+r[2]*i[2])/o,c=Math.sqrt(Math.max(0,i[0]**2+i[1]**2+i[2]**2-s*s));return this.tri(this.v(...e,...a,0,0),this.v(...t,...a,o,0),this.v(...n,...a,s,c)),this}box(e,t,n,r=`b`,i=2.1){let a=e/2,o=n/2,s=e=>!r.includes(e),c=this.rnd(0,3);return s(`s`)&&this.quad([-a,0,o],[a,0,o],[a,t,o],[-a,t,o],i,c),s(`n`)&&this.quad([a,0,-o],[-a,0,-o],[-a,t,-o],[a,t,-o],i,c+1),s(`e`)&&this.quad([a,0,o],[a,0,-o],[a,t,-o],[a,t,o],i,c+2),s(`w`)&&this.quad([-a,0,-o],[-a,0,o],[-a,t,o],[-a,t,-o],i,c+3),s(`t`)&&this.quad([-a,t,o],[a,t,o],[a,t,-o],[-a,t,-o],i,c),s(`b`)&&this.quad([-a,0,-o],[a,0,-o],[a,0,o],[-a,0,o],i,c),this}bbox(e,t,n,r=.05){let i=e/2,a=n/2,o=[[-i+r,a],[i-r,a],[i,a-r],[i,-a+r],[i-r,-a],[-i+r,-a],[-i,-a+r],[-i,a-r]],s=o.map(([e,t])=>[Math.sign(e)*(Math.abs(e)-r),Math.sign(t)*(Math.abs(t)-r)]);for(let e=0;e<8;e++){let n=o[e],i=o[(e+1)%8],a=s[e],c=s[(e+1)%8];this.quad([n[0],0,n[1]],[i[0],0,i[1]],[i[0],t-r,i[1]],[n[0],t-r,n[1]],2.1,e%2?0:e),this.quad([n[0],t-r,n[1]],[i[0],t-r,i[1]],[c[0],t,c[1]],[a[0],t,a[1]])}return this.quad([-i+r,t,a-r],[i-r,t,a-r],[i-r,t,-a+r],[-i+r,t,-a+r]),this}loft(e,t=8,n=3,r=0){t=Math.max(4,Math.round(t*this.q));let i=e.length,a=[],o=[];for(let[n,i,o=i,s=0,c=0]of e)for(let e=0;e<=t;e++){let l=e/t*Math.PI*2,u=Math.sin(l),d=Math.cos(l);if(r){let e=1/(Math.abs(u)**(2+r*6)+Math.abs(d)**(2+r*6))**(1/(2+r*6));u*=e,d*=e}a.push([s+u*i,n,c+d*o])}let s=a.map(()=>[0,0,0]),c=t+1,l=(e,t,n)=>{let r=a[e],i=a[t],o=a[n],c=[i[0]-r[0],i[1]-r[1],i[2]-r[2]],l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]];for(let r of[e,t,n])for(let e=0;e<3;e++)s[r][e]+=u[e]},u=[];for(let e=0;e<i-1;e++)for(let n=0;n<t;n++){let t=e*c+n,r=t+1,i=t+c+1,a=t+c;u.push([t,r,i],[t,i,a])}for(let e of u)l(...e);for(let e=0;e<i;e++){let n=e*c,r=n+t;for(let e=0;e<3;e++)s[n][e]=s[r][e]=s[n][e]+s[r][e]}let d=0;for(let n=0;n<i;n++){n&&(d+=Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));let r=Math.max(.05,e.reduce((e,t)=>Math.max(e,t[1]),0))*6.283;for(let e=0;e<=t;e++){let i=n*c+e;o.push(this.v(...a[i],...s[i],e/t*r,d))}}for(let e of u)this.tri(o[e[0]],o[e[1]],o[e[2]]);for(let[r,o,s]of[[1,0,-1],[2,i-1,1]])if(n&r&&e[o][1]>.004){let n=e[o],r=this.v(n[3]||0,n[0],n[4]||0,0,s,0,0,0),i=[];for(let e=0;e<=t;e++){let t=a[o*c+e];i.push(this.v(...t,0,s,0,t[0],t[2]))}for(let e=0;e<t;e++)s>0?this.tri(r,i[e],i[e+1]):this.tri(r,i[e+1],i[e])}return this}cyl(e,t,n,r=10,i=2){return this.loft([[0,e],[n,t]],r,i)}ball(e,t=e,n=e,r=8){let i=Math.max(3,Math.round(r*.6*this.q)),a=[];for(let r=0;r<=i;r++){let o=-Math.PI/2+r/i*Math.PI;a.push([Math.sin(o)*t,Math.max(5e-4,Math.cos(o))*e,Math.max(5e-4,Math.cos(o))*n])}return this.loft(a,r,0)}rod(e,t,n,r=n,i=6,a=3){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(...o);return this.push(),this.M=n_(this.M,[1,0,0,e[0],0,1,0,e[1],0,0,1,e[2]]),this.ry(Math.atan2(o[0],o[2])),this.rx(Math.acos(Math.max(-1,Math.min(1,o[1]/s)))),this.loft([[0,n],[s,r]],i,a),this.pop(),this}beam(e,t,n,r=n){let i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=Math.hypot(...i);return this.push(),this.M=n_(this.M,[1,0,0,e[0],0,1,0,e[1],0,0,1,e[2]]),this.ry(Math.atan2(i[0],i[2])),this.rx(Math.acos(Math.max(-1,Math.min(1,i[1]/a)))),this.box(n,a,r,``,9),this.pop(),this}ext(e,t,n=0){let r=0;e.forEach((t,n)=>{let i=e[(n+1)%e.length];r+=t[0]*i[1]-i[0]*t[1]}),r<0&&(e=[...e].reverse()),e=e.map(e=>e);let i=t/2,a=e.length,o=0,s=e.map((t,n)=>{let r=e[(n+1)%a],i=r[0]-t[0],o=r[1]-t[1],s=Math.hypot(i,o)||1;return[-o/s,i/s]});for(let r=0;r<a;r++){let c=e[r],l=e[(r+1)%a],u=Math.hypot(l[0]-c[0],l[1]-c[1]),d=s[r],f=s[r];if(n){let e=s[(r+a-1)%a],t=s[(r+1)%a];d=[d[0]+e[0],d[1]+e[1]],f=[f[0]+t[0],f[1]+t[1]]}let p=[this.v(i,c[1],c[0],0,-1*d[1],-1*d[0],0,o),this.v(-i,c[1],c[0],0,-1*d[1],-1*d[0],t,o),this.v(-i,l[1],l[0],0,-1*f[1],-1*f[0],t,o+u),this.v(i,l[1],l[0],0,-1*f[1],-1*f[0],0,o+u)];this.tri(p[0],p[1],p[2]),this.tri(p[0],p[2],p[3]),o+=u}for(let t of[1,-1]){let n=0,r=0;for(let t of e)n+=t[0]/a,r+=t[1]/a;let o=this.v(t*i,r,n,t,0,0,n,r),s=e.map(e=>this.v(t*i,e[1],e[0],t,0,0,e[0],e[1]));for(let e=0;e<a;e++)t>0?this.tri(o,s[(e+1)%a],s[e]):this.tri(o,s[e],s[(e+1)%a])}return this}gable(e,t,n,r=.45,i=.16,a=null){let o=e/2+r,s=t/2,c=n/s,l=s+r,u=-r*c,d=Math.max(1,Math.round(e/2.6)),f=Math.min(.12,e*.008),p=e=>n-Math.sin(e*Math.PI)*f;for(let e=0;e<d;e++){let t=e/d,n=(e+1)/d,r=-o+t*2*o,i=-o+n*2*o,a=p(t),s=p(n);this.quad([r,u,l],[i,u,l],[i,s,0],[r,a,0],2.1,r),this.quad([i,u,-l],[r,u,-l],[r,a,0],[i,s,0],2.1,-i)}let m=[this.ml,this.mc];this.mat(q.PLANK,`#6b5a48`);for(let e of[1,-1]){this.quad(...e>0?[[-o,u-i,l],[o,u-i,l],[o,u,l],[-o,u,l]]:[[o,u-i,-l],[-o,u-i,-l],[-o,u,-l],[o,u,-l]],4),this.quad(...e>0?[[-o,n-i,0],[o,n-i,0],[o,u-i,l],[-o,u-i,l]]:[[o,n-i,0],[-o,n-i,0],[-o,u-i,-l],[o,u-i,-l]],4);for(let t of[1,-1]){let r=[t*o,u-i,e*l],a=[t*o,n-i,0],s=[t*o,n,0],c=[t*o,u,e*l];t*e>0?this.quad(r,a,s,c,9):this.quad(c,s,a,r,9)}}if(a){this.ml=a[0],this.mc=typeof a[1]==`string`?r_(a[1]):a[1];let t=e/2;for(let e of[1,-1])e>0?this.tri3([t,0,s],[t,0,-s],[t,n,0]):this.tri3([-t,0,-s],[-t,0,s],[-t,n,0])}return this.ml=m[0],this.mc=m[1],this}hip(e,t,n,r=.45){let i=e/2+r,a=t/2+r,o=Math.max(0,i-a),s=-r*n/(t/2);this.quad([-i,s,a],[i,s,a],[o,n,0],[-o,n,0]),this.quad([i,s,-a],[-i,s,-a],[-o,n,0],[o,n,0]),this.tri3([i,s,a],[i,s,-a],[o,n,0]),this.tri3([-i,s,-a],[-i,s,a],[-o,n,0]);let c=[this.ml,this.mc];return this.mat(q.PLANK,`#5b4c3e`),this.quad([-i,s,-a],[i,s,-a],[i,s,a],[-i,s,a],3),this.ml=c[0],this.mc=c[1],this}done(){return{p:Float32Array.from(this.p),n:Float32Array.from(this.n),uv:Float32Array.from(this.uv),l:Uint8Array.from(this.l),c:Float32Array.from(this.c),b:Float32Array.from(this.b),f:Uint8Array.from(this.f),i:Uint32Array.from(this.i),pts:this.pts}}},a_=t_.TEAM,J=t_.METAL,o_=`#ffffff`,s_=`#b98a68`,c_=`#8d9196`,l_=`#b9bec4`,u_=`#b08a4e`,d_=`#7a5c3e`,f_=`#3a342e`,p_=`#6e4a2e`;function m_(e,t=1){let n=new i_(t),r=t<.8,i=e.skin||s_,a=e.top||[q.CLOTH,`#a08c6c`,0],o=e.legs,s=(e,t)=>n.mat(...e||t),c=e.sleeve??1;for(let[t,a,c,l]of[[1,.1,7,8],[-1,-.1,9,10]]){s(o,[q.LEATHER,i]);let u=e.baggy?1.25:1;n.bone(c),n.at(a,0,0,e=>e.loft([[.46,.058*u,.06*u],[.7,.076*u,.08*u],[.93,.09,.1]],7,0)),n.bone(l),e.boots===2&&s([q.LEATHER,e.bootc||f_]),n.at(a+t*.005,0,0,e=>e.loft([[.05,.046,.052],[.22,.052*u,.06*u],[.36,.056*u,.066*u],[.53,.058*u,.062*u]],7,0)),s([q.LEATHER,e.boots?e.bootc||f_:i]),n.at(a+t*.005,0,.04,e=>r?e.box(.09,.085,.24):e.bbox(.095,.09,.25,.025)),e.greave&&(n.mat(q.METAL,e.greave,J),n.at(a+t*.005,0,.012,e=>e.loft([[.12,.05,.056],[.34,.064,.074],[.5,.066,.07]],7,0)))}if(s(a),n.bone(0),n.loft([[.84,.15,.115],[.95,.158,.12],[1.1,.15,.112]],9,0),n.bone(1),n.loft([[1.06,.152,.114],[1.2,.176,.126],[1.34,.195,.126],[1.43,.165,.105],[1.48,.075,.07]],9,0),e.skirt){s(e.skirtm||a);let t=.95-e.skirt,r=.17+e.skirt*.16;n.bone(0),n.loft([[t,r,r*.88],[.8,.175,.145],[1,.16,.124]],9,0)}e.belt!==0&&(n.mat(q.LEATHER,e.beltc||p_),n.bone(0),n.loft([[.985,.164,.127],[1.04,.162,.125]],9,0)),e.sash&&(n.mat(q.WOOL,o_,a_),n.bone(1),n.at(0,1.26,0,e=>{e.rz(.75),e.loft([[-.035,.225,.145],[.035,.225,.145]],9,0)}));for(let[t,r,o]of[[1,3,4],[-1,5,6]])s(c>0?a:[q.LEATHER,i]),n.bone(r),n.at(t*.2,1.42,0,e=>e.ball(.07,.065,.07,6)),n.rod([t*.2,1.42,0],[t*.215,1.13,0],.06,.048,6,0),s(c>1?a:[q.LEATHER,i]),n.bone(o),n.rod([t*.215,1.15,0],[t*.22,.9,0],.047,.036,6,0),s([q.LEATHER,e.glove||i]),n.at(t*.22,.87,.005,e=>e.ball(.038,.052,.046,5)),e.pauld&&(n.mat(q.METAL,e.pauld,J),n.bone(r),n.at(t*.215,1.44,0,e=>e.ball(.095,.08,.1,7))),e.vamb&&(n.mat(q.METAL,e.vamb,J),n.bone(o),n.rod([t*.215,1.13,0],[t*.22,.93,0],.058,.046,6,0));if(e.armor){let[t,r,i,a=1]=e.armor;n.mat(t,r,i),n.bone(1),n.loft([[1.02,.165*a,.13*a],[1.16,.186*a,.143*a],[1.32,.21*a,.15*a],[1.42,.18*a,.125*a],[1.475,.1,.085]],9,0),e.tass&&(n.bone(0),n.loft([[.95-e.tass,.19,.155],[1.04,.17,.134]],9,0))}if(n.bone(2),n.mat(q.LEATHER,i),n.loft([[1.44,.055,.055],[1.54,.052,.056]],6,0),n.at(0,1.635,.012,e=>{e.ball(.08,.112,.095,8),r||e.at(0,-.01,.09,e=>e.box(.022,.035,.03))}),e.beard&&(n.mat(q.WOOL,e.hair||`#3a2a1c`),n.at(0,1.57,.05,e=>e.ball(.062,.07,.055,6))),e.hair!==0&&!e.full&&(n.mat(q.WOOL,e.hair||`#3a2a1c`),n.at(0,1.665,-.018,t=>t.ball(.088,e.long?.13:.102,.096,7))),(h_[e.helm]||(()=>{}))(n,e),e.cloak){s(e.cloak),n.bone(1,0,.4);for(let e of[0])n.loft([[.5,.2,.05,0,-.25],[.9,.19,.055,0,-.19],[1.3,.19,.06,0,-.13999999999999999],[1.45,.12,.08,0,-.06999999999999999]],8,0)}if(e.pack&&(n.bone(1),n.mat(q.CLOTH,e.pack),n.at(0,1.1,-.2,e=>r?e.box(.28,.32,.14):e.bbox(.3,.34,.15,.03)),r||(n.mat(q.WOOL,e.roll||`#77705a`),n.rod([-.17,1.48,-.2],[.17,1.48,-.2],.055,.055,6))),e.quiver&&(n.bone(1),n.mat(q.LEATHER,p_),n.rod([.09,1.02,-.16],[-.1,1.5,-.2],.045,.055,6,1),n.mat(q.PLANK,`#e8dcc0`),n.rod([-.1,1.5,-.2],[-.13,1.58,-.21],.045,.05,5)),e.pouch&&!r){n.bone(0),n.mat(q.LEATHER,e.pouch);for(let e of[-.12,0,.12])n.at(e,.96,.13,e=>e.box(.07,.09,.05))}if(e.shield&&(n.bone(12),n.at(.22,.88,0,t=>g_[e.shield[0]](t,e.shield[1]))),e.tool){let t=e.tool===`bow`;n.bone(t?12:11),n.at(t?.22:-.22,.88,0,t=>t1[e.tool](t,e))}return n}var h_={band:e=>{e.mat(q.WOOL,o_,a_),e.at(0,1.675,0,e=>e.loft([[-.018,.09,.102],[.018,.089,.1]],8,0))},cap:(e,t)=>{e.mat(q.LEATHER,p_),e.at(0,1.65,0,e=>e.loft([[0,.098,.11],[.06,.09,.1],[.115,.05,.055],[.13,.01,.01]],8,0)),e.mat(q.WOOL,o_,a_),e.at(0,1.655,0,e=>e.loft([[-.005,.102,.114],[.025,.101,.112]],8,0))},bronze:e=>{e.mat(q.METAL,u_,J),e.at(0,1.64,0,e=>e.loft([[-.07,.1,.1,0,-.01],[.02,.102,.115],[.08,.09,.1],[.14,.03,.03],[.16,.008,.008]],9,0)),e.mat(q.WOOL,o_,a_);for(let t=0;t<5;t++){let n=-.5+t*.5;e.at(0,1.7+Math.cos(n)*.1,Math.sin(n)*-.1,e=>{e.rx(-n),e.box(.035,.11,.07)})}},iron:e=>{e.mat(q.METAL,c_,J),e.at(0,1.645,0,e=>{e.loft([[-.02,.102,.115],[.06,.096,.108],[.12,.05,.055],[.15,.01,.01]],9,0),e.at(.088,-.1,.02,e=>e.box(.02,.1,.06)),e.at(-.088,-.1,.02,e=>e.box(.02,.1,.06)),e.at(0,-.035,-.1,e=>{e.rx(-.5),e.box(.17,.015,.08)})}),e.mat(q.WOOL,o_,a_),e.at(0,1.79,-.01,e=>e.box(.03,.09,.2))},great:e=>{e.mat(q.METAL,l_,J),e.at(0,1.5,.005,e=>e.loft([[0,.098,.11],[.15,.105,.122],[.25,.09,.1],[.285,.03,.035]],9,2)),e.mat(q.METAL,`#26241f`),e.at(0,1.645,.115,e=>e.box(.13,.018,.02)),e.mat(q.WOOL,o_,a_),e.at(0,1.78,-.03,e=>{e.rx(-.5),e.loft([[0,.012],[.1,.03],[.2,.012]],5,0)})},kettle:e=>{e.mat(q.METAL,c_,J),e.at(0,1.68,0,e=>e.loft([[-.02,.17,.18],[.005,.1,.112],[.07,.085,.095],[.11,.02,.02]],9,0))},tri:e=>{e.mat(q.WOOL,`#2b2622`),e.at(0,1.7,0,e=>{e.loft([[0,.1,.11],[.08,.09,.1],[.1,.03,.03]],8,0);for(let t=0;t<3;t++)e.push().ry(t*2.094+1.047).at(0,0,.1).rx(.35).box(.22,.09,.02).pop().pop()}),e.mat(q.WOOL,o_,a_),e.at(.07,1.74,.08,e=>e.ball(.02,.03,.02,5))},mitre:e=>{e.mat(q.WOOL,o_,a_),e.at(0,1.68,0,e=>e.loft([[0,.1,.11],[.14,.085,.08],[.28,.02,.03,0,-.03]],8,0)),e.mat(q.METAL,u_,J),e.at(0,1.69,.09,e=>{e.rx(-.15),e.box(.11,.14,.02)})},cuir:e=>{e.mat(q.METAL,l_,J),e.at(0,1.64,0,e=>{e.loft([[-.02,.102,.115],[.07,.095,.108],[.13,.04,.05]],9,2),e.at(0,0,.11,e=>{e.rx(.3),e.box(.15,.012,.07)}),e.at(0,.09,-.02,e=>{e.mat(q.METAL,u_,J),e.box(.025,.1,.2)})}),e.mat(q.WOOL,`#211c18`),e.at(0,1.78,-.1,e=>{e.rx(-2.5),e.loft([[0,.035],[.14,.04],[.28,.012]],5,0)})},brod:(e,t)=>{e.mat(q.METAL,t.helmc||`#5a5d45`),e.at(0,1.675,.005,e=>e.loft([[-.03,.135,.155],[-.012,.11,.125],[.05,.1,.112],[.1,.03,.035]],9,0))},mod:(e,t)=>{e.mat(q.CLOTH,t.helmc||`#77705a`),e.at(0,1.65,-.005,e=>{e.loft([[-.055,.106,.118],[.03,.112,.126],[.085,.09,.1],[.12,.02,.03]],9,0)}),e.mat(q.METAL,`#22241f`),e.at(0,1.69,.11,e=>e.box(.06,.05,.05))},straw:e=>{e.mat(q.THATCH,`#d8bd80`),e.at(0,1.7,0,e=>e.loft([[-.03,.2,.21],[0,.1,.11],[.08,.08,.09],[.1,.02,.02]],9,0))},hard:e=>{e.mat(q.METAL,`#d9a92e`),e.at(0,1.67,.01,e=>e.loft([[-.02,.12,.145],[0,.1,.115],[.06,.092,.104],[.1,.03,.03]],9,0))},flat:e=>{e.mat(q.WOOL,`#4c4438`),e.at(0,1.7,.015,e=>e.loft([[-.01,.1,.125],[.03,.12,.13],[.06,.06,.07]],8,2))}},g_={round:(e,t)=>{e.at(.03,.05,.09,e=>{e.rx(Math.PI/2-.05),e.mat(q.PLANK,d_),e.loft([[-.01,.33,.33],[.01,.34,.34]],12,3),e.mat(q.LEATHER,o_,a_),e.loft([[.012,.31,.31],[.045,.19,.19],[.06,.02,.02]],12,0),e.mat(q.METAL,t||u_,J),e.loft([[.03,.085,.085],[.075,.06,.06],[.1,.01,.01]],8,0);for(let t of[.325])e.loft([[-.015,t+.02,t+.02],[.02,t+.02,t+.02],[.022,t-.015,t-.015]],12,0)})},tower:(e,t)=>{e.at(.02,-.22,.1,e=>{e.mat(q.LEATHER,o_,a_);for(let t=0;t<4;t++){let n=-.5+t/4,r=-.5+(t+1)/4,i=e=>.1-e*e*.42;e.quad([n*.62,0,i(n)],[r*.62,0,i(r)],[r*.62,1,i(r)],[n*.62,1,i(n)],9),e.quad([r*.62,0,i(r)-.02],[n*.62,0,i(n)-.02],[n*.62,1,i(n)-.02],[r*.62,1,i(r)-.02],9)}e.mat(q.METAL,t||u_,J),e.at(0,.5,.1,e=>e.ball(.08,.08,.05,7)),e.at(0,.95,.03,e=>e.box(.62,.05,.06)),e.at(0,0,.03,e=>e.box(.62,.05,.06))})},kite:e=>{e.at(.02,.05,.1,e=>{let t=[[0,-.62],[.2,-.2],[.25,.12],[.2,.3],[0,.36],[-.2,.3],[-.25,.12],[-.2,-.2]];e.mat(q.LEATHER,o_,a_);for(let n=0;n<8;n++){let r=t[n],i=t[(n+1)%8];e.tri3([0,.05,.07],[r[0],r[1],0],[i[0],i[1],0])}e.mat(q.PLANK,d_);for(let n=0;n<8;n++){let r=t[n],i=t[(n+1)%8];e.tri3([0,.05,-.01],[i[0],i[1],-.01],[r[0],r[1],-.01])}e.mat(q.METAL,l_,J);for(let n=0;n<8;n++){let r=t[n],i=t[(n+1)%8];e.rod([r[0],r[1],0],[i[0],i[1],0],.012,.012,4,0)}})}},__=(e,t,n,r=.016,i=d_)=>{e.mat(q.PLANK,i),e.rod([0,t,0],[0,n,0],r,r,5)},e1=(e,t,n,r,i=l_)=>{e.mat(q.METAL,i,J|t_.SHINY),e.at(0,t,0,e=>{e.quad([0,0,r],[.012,0,0],[.008,n*.8,0],[0,n*.8,r*.8],9),e.quad([.012,0,0],[0,0,-r],[0,n*.8,-r*.8],[.008,n*.8,0],9),e.quad([0,0,-r],[-.012,0,0],[-.008,n*.8,0],[0,n*.8,-r*.8],9),e.quad([-.012,0,0],[0,0,r],[0,n*.8,r*.8],[-.008,n*.8,0],9),e.tri3([.008,n*.8,0],[0,n*.8,-r*.8],[0,n,0]),e.tri3([0,n*.8,r*.8],[.008,n*.8,0],[0,n,0]),e.tri3([-.008,n*.8,0],[0,n*.8,r*.8],[0,n,0]),e.tri3([0,n*.8,-r*.8],[-.008,n*.8,0],[0,n,0])})},t1={club:e=>{e.mat(q.BARK,`#8a6a48`),e.loft([[-.14,.018],[.1,.022],[.45,.05],[.62,.055],[.7,.03]],6,3),e.mat(q.ROCK,`#9a948a`);for(let t of[0,2.1,4.2])e.at(Math.sin(t)*.05,.52,Math.cos(t)*.05,e=>e.ball(.025,.035,.025,4))},spear:e=>{__(e,-.95,1.2),e1(e,1.2,.26,.035,u_)},spear2:e=>{__(e,-1,1.45),e1(e,1.45,.3,.035,c_)},pike:e=>{__(e,-.9,3.1,.018),e1(e,3.1,.28,.03)},jav:e=>{__(e,-.6,.75,.012),e.mat(q.ROCK,`#8b8478`),e.at(0,.75,0,e=>e.loft([[0,.022],[.05,.028],[.16,.004]],4,0))},axe:e=>{__(e,-.28,.5,.018),e.mat(q.METAL,u_,J),e.at(0,.42,.02,e=>e.ext([[0,-.04],[.14,-.11],[.17,0],[.14,.11],[0,.04]],.025))},hatchet:e=>{__(e,-.3,.48,.016),e.mat(q.ROCK,`#8f887c`),e.at(0,.41,.02,e=>e.ext([[0,-.035],[.13,-.08],[.15,0],[.13,.08],[0,.035]],.035))},axe2:e=>{__(e,-.34,.5,.017),e.mat(q.METAL,l_,J),e.at(0,.43,.02,e=>e.ext([[0,-.035],[.13,-.09],[.15,0],[.13,.09],[0,.035]],.025))},pickaxe:e=>{__(e,-.34,.48,.018),e.mat(q.METAL,c_,J),e.at(0,.45,0,e=>{e.rod([0,0,0],[0,-.07,.28],.025,.008,5),e.rod([0,0,0],[0,-.07,-.26],.025,.012,5)})},hoe:e=>{__(e,-.5,.85,.015),e.mat(q.METAL,c_,J),e.at(0,.84,.06,e=>{e.rx(.3),e.box(.16,.015,.16)})},hammer:e=>{__(e,-.16,.22,.016),e.mat(q.METAL,c_,J),e.at(0,.22,0,e=>e.box(.07,.07,.16))},wrench:e=>{e.mat(q.METAL,l_,J),e.at(0,-.1,0,e=>e.box(.03,.4,.02)),e.at(0,.3,.02,e=>e.box(.04,.08,.09))},sword:e=>{e.mat(q.LEATHER,p_),e.rod([0,-.07,0],[0,.07,0],.016,.016,5),e.mat(q.METAL,u_,J),e.at(0,.07,0,e=>e.box(.04,.03,.12)),e.at(0,-.1,0,e=>e.ball(.025,.025,.025,5)),e1(e,.1,.52,.03)},longsword:e=>{e.mat(q.LEATHER,`#3b2a20`),e.rod([0,-.11,0],[0,.09,0],.015,.015,5),e.mat(q.METAL,l_,J),e.at(0,.09,0,e=>e.box(.03,.025,.24)),e.at(0,-.13,0,e=>e.ball(.028,.028,.028,5)),e1(e,.11,.86,.028)},sabre:e=>{e.mat(q.METAL,u_,J),e.at(0,0,.05,e=>e.box(.03,.16,.015)),e.at(0,.08,0,e=>e.box(.04,.02,.12)),e1(e,.1,.84,.022)},lance:e=>{e.mat(q.PLANK,d_),e.loft([[-.7,.022],[-.1,.03],[.1,.035],[2.2,.015]],6,1),e.mat(q.METAL,l_,J),e.at(0,.1,0,e=>e.loft([[0,.09],[.14,.03]],7,0)),e1(e,2.2,.18,.025),e.mat(q.WOOL,o_,a_|t_.WAVE),e.quad([0,1.7,-.02],[0,1.7,-.55],[0,2.05,-.4],[0,2.1,-.02],.3),e.quad([0,1.7,-.55],[0,1.7,-.02],[0,2.1,-.02],[0,2.05,-.4],.3)},bow:e=>{e.mat(q.PLANK,`#6a4528`);let t=[[-.72,-.2],[-.5,-.04],[-.2,.05],[.2,.05],[.5,-.04],[.72,-.2]];for(let n=0;n<5;n++)e.rod([0,t[n][0],t[n][1]],[0,t[n+1][0],t[n+1][1]],.008+(n===2?.01:.005),.008+(n===2?.01:.005),5,0);e.mat(q.CLOTH,`#e9e2d0`),e.rod([0,-.72,-.2],[0,.72,-.2],.004,.004,3,0)},xbow:e=>{e.mat(q.PLANK,d_),e.at(0,-.03,.12,e=>e.box(.05,.06,.8)),e.mat(q.METAL,c_,J);for(let t of[1,-1])e.rod([0,0,.48],[t*.24,0,.42],.016,.012,5,0),e.rod([t*.24,0,.42],[t*.36,0,.3],.012,.008,5,0),e.rod([t*.36,.01,.3],[0,.01,.1],.004,.004,3,0)},musket:e=>n1(e,1.12,d_,.5,c_,1),rifle:e=>n1(e,.8,`#6b4c30`,.6,`#3c3e40`,.3),carbine:e=>n1(e,.5,`#2f302c`,.1,`#2a2c2e`,0,1),rocket:e=>{e.mat(q.METAL,`#565a42`),e.at(0,0,-.55,e=>{e.rx(Math.PI/2),e.cyl(.055,.055,1.35,8,0),e.cyl(.05,.05,1.34,8,3)}),e.mat(q.METAL,`#2d2e2a`),e.at(0,-.14,.1,e=>e.box(.03,.14,.05)),e.at(0,-.14,.32,e=>e.box(.03,.12,.04))},atgm:e=>{e.mat(q.METAL,`#5e614a`),e.at(0,.02,-.5,e=>{e.rx(Math.PI/2),e.cyl(.085,.085,1.15,9,3)}),e.mat(q.METAL,`#23251f`),e.at(.1,-.08,.05,e=>e.box(.1,.18,.2)),e.at(0,-.14,.2,e=>e.box(.03,.12,.05))},mgun:e=>{e.mat(q.METAL,`#3a3c3b`,J),e.at(0,-.06,-.05,e=>e.box(.09,.13,.45)),e.at(0,0,.4,e=>{e.rx(Math.PI/2),e.cyl(.042,.042,.55,8,3),e.cyl(.014,.014,.75,5)}),e.mat(q.METAL,`#4c4f3c`);for(let t of[[-.3,-.5,.45],[.3,-.5,.45],[0,-.5,-.45]])e.rod([0,-.06,.15],t,.015,.015,5);e.at(.14,-.1,.05,e=>e.box(.14,.13,.2))},gren:e=>{e.mat(q.METAL,`#2b2b2a`,J),e.at(0,.04,0,e=>e.ball(.055,.055,.055,7)),e.mat(q.CLOTH,`#c9b88a`),e.rod([0,.09,0],[.02,.15,0],.006,.004,4)}};function n1(e,t,n,r,i,a,o){e.mat(o?q.METAL:q.PLANK,n),e.at(0,-.05,-.22,e=>{e.rx(.12),e.box(.042,.11,.26)}),e.at(0,-.035,.12,e=>e.box(.045,.07,.5)),r&&e.at(0,-.02,.36+r/2,e=>e.box(.036,.04,r)),e.mat(q.METAL,i,J),e.at(0,.018,.2,e=>{e.rx(Math.PI/2),e.cyl(.013,.011,t,6,2)}),a&&e.at(0,.01,.2+t,e=>{e.rx(Math.PI/2),e.box(.012,.36*Math.min(1,a+.5),.022)}),o?(e.at(0,-.2,.14,e=>{e.rx(-.2),e.box(.03,.18,.07)}),e.at(0,.035,.1,e=>e.box(.035,.045,.16))):e.at(.02,.01,.12,e=>e.box(.03,.04,.08))}var r=(e,t=o_)=>[e,t,a_],i1={wrk0:{top:[q.LEATHER,`#8f7150`],sleeve:0,skirt:.22,beard:1,long:1,helm:`band`,hair:`#2c2018`},wrk1:{top:r(q.CLOTH,`#e8dcc4`),sleeve:1,skirt:.36,skin:`#a87850`,boots:1,bootc:p_},wrk2:{top:r(q.WOOL,`#d8cdb8`),sleeve:2,skirt:.3,legs:[q.WOOL,`#6f5f48`],boots:2,bootc:p_,helm:`straw`},wrk3:{top:r(q.CLOTH),sleeve:2,legs:[q.CLOTH,`#46505c`],baggy:1,boots:2,helm:`flat`,hair:`#4a3826`},wrk4:{top:r(q.CLOTH),sleeve:2,legs:[q.CLOTH,`#3f4a58`],baggy:1,boots:2,helm:`hard`,armor:[q.CLOTH,`#e07a1c`,0,1.02]},sct0:{top:[q.LEATHER,`#a8875f`],sleeve:0,skirt:.18,helm:`band`,sash:1,tool:`jav`,skin:`#a87850`},clb:{top:[q.LEATHER,`#7e6142`],sleeve:0,skirt:.24,beard:1,long:1,helm:`band`,sash:1,tool:`club`},jav:{top:[q.LEATHER,`#9a7c56`],sleeve:0,skirt:.2,helm:`band`,sash:1,tool:`jav`,hair:`#5a3c22`},axe:{top:r(q.CLOTH),skirt:.34,sleeve:1,armor:[q.LEATHER,`#7a4f30`],helm:`bronze`,shield:[`round`],tool:`axe`,boots:1,bootc:p_,skin:`#a87850`},spm:{top:r(q.CLOTH),skirt:.36,sleeve:1,armor:[q.CLOTH,`#cdbb96`],helm:`cap`,shield:[`round`,`#8a6a48`],tool:`spear`,boots:1,bootc:p_,skin:`#a87850`},bow:{top:r(q.CLOTH),skirt:.34,sleeve:1,helm:`band`,tool:`bow`,quiver:1,boots:1,bootc:p_,skin:`#a87850`},lgn:{top:r(q.WOOL),skirt:.36,sleeve:1,armor:[q.METAL,`#a9adb0`,J],tass:.1,pauld:`#a9adb0`,helm:`iron`,shield:[`tower`],tool:`sword`,boots:1,bootc:p_},hop:{top:r(q.CLOTH),skirt:.32,sleeve:0,armor:[q.METAL,u_,J],helm:`bronze`,greave:u_,shield:[`round`],tool:`spear2`,boots:1,bootc:p_,cloak:r(q.WOOL)},arc:{top:r(q.CLOTH),skirt:.34,sleeve:1,armor:[q.LEATHER,`#5d4331`],helm:`cap`,tool:`bow`,quiver:1,legs:[q.WOOL,`#8b7a5c`],boots:2,bootc:p_},maa:{top:[q.METAL,`#8b8e92`,J],skirt:.34,skirtm:r(q.WOOL),sleeve:2,armor:r(q.WOOL),pauld:l_,vamb:l_,greave:l_,legs:[q.METAL,`#8b8e92`,J],helm:`great`,full:1,shield:[`kite`],tool:`longsword`,boots:2,glove:`#77797c`},pik:{top:[q.WOOL,`#8c7a5a`],skirt:.3,sleeve:2,armor:r(q.CLOTH),helm:`kettle`,legs:[q.WOOL,`#5e5240`],tool:`pike`,boots:2,bootc:p_},xbw:{top:r(q.WOOL),skirt:.3,sleeve:2,armor:[q.LEATHER,`#6a4e36`],helm:`kettle`,legs:[q.WOOL,`#4f4638`],tool:`xbow`,quiver:1,boots:2,bootc:p_},grn:{top:r(q.WOOL),skirt:.26,sleeve:2,legs:[q.WOOL,`#d9d2c0`],baggy:0,boots:2,helm:`mitre`,tool:`gren`,pouch:`#2d2620`,sash:0},msk:{top:r(q.WOOL),skirt:.28,sleeve:2,legs:[q.WOOL,`#ddd6c6`],boots:2,helm:`tri`,tool:`musket`,pack:`#6b5a42`,pouch:`#2d2620`},rfl:{top:[q.WOOL,`#7d7455`],skirt:.14,sleeve:2,legs:[q.WOOL,`#6e664b`],baggy:1,boots:2,bootc:`#4a3626`,helm:`brod`,tool:`rifle`,pack:`#7c7556`,pouch:`#8a7f5e`,band:1},mgn:{top:[q.WOOL,`#75704f`],skirt:.12,sleeve:2,legs:[q.WOOL,`#6e664b`],baggy:1,boots:2,helm:`brod`,tool:`mgun`,pouch:`#8a7f5e`,band:1},atg:{top:[q.WOOL,`#6f6c50`],skirt:.12,sleeve:2,legs:[q.WOOL,`#66614a`],baggy:1,boots:2,helm:`brod`,tool:`rocket`,pouch:`#8a7f5e`,band:1},mod:{top:[q.CLOTH,`#8b8468`],sleeve:2,legs:[q.CLOTH,`#857e62`],baggy:1,boots:2,bootc:`#6a5a44`,helm:`mod`,helmc:`#8a8368`,armor:[q.CLOTH,`#5f5d48`,0,1.08],tool:`carbine`,pack:`#6b6850`,pouch:`#5f5d48`,band:1},atm:{top:[q.CLOTH,`#8b8468`],sleeve:2,legs:[q.CLOTH,`#857e62`],baggy:1,boots:2,bootc:`#6a5a44`,helm:`mod`,helmc:`#8a8368`,armor:[q.CLOTH,`#5f5d48`,0,1.08],tool:`atgm`,pouch:`#5f5d48`,band:1},cht:{top:r(q.CLOTH),skirt:.34,sleeve:1,armor:[q.LEATHER,`#7a4f30`],helm:`bronze`,tool:`bow`,quiver:1,skin:`#a87850`},hrs:{top:r(q.WOOL),skirt:.24,sleeve:1,armor:[q.LEATHER,`#5d4331`],helm:`iron`,cloak:r(q.WOOL),shield:[`round`,c_],tool:`sword`,legs:[q.WOOL,`#7c6a4e`],boots:2,bootc:p_},kng:{top:[q.METAL,`#8b8e92`,J],skirt:.26,skirtm:r(q.WOOL),sleeve:2,armor:r(q.WOOL),pauld:l_,vamb:l_,greave:l_,legs:[q.METAL,`#8b8e92`,J],helm:`great`,full:1,shield:[`kite`],tool:`lance`,boots:2,glove:`#77797c`},cui:{top:r(q.WOOL),skirt:.16,sleeve:2,armor:[q.METAL,l_,J|t_.SHINY],helm:`cuir`,legs:[q.LEATHER,`#d8d0bc`],boots:2,bootc:`#1e1a17`,tool:`sabre`,glove:`#d8d0bc`},sct1:{top:r(q.CLOTH),skirt:.28,sleeve:1,cloak:[q.WOOL,`#7d6a4c`],helm:`cap`,legs:[q.WOOL,`#8b7a5c`],boots:2,bootc:p_,tool:`spear`}},a1=(e,t)=>{if(t.band){for(let[t,n]of[[1,3],[-1,5]])e.bone(n),e.mat(q.WOOL,o_,a_),e.rod([t*.205,1.33,0],[t*.211,1.21,0],.066,.062,6,0);e.bone(2),e.mat(q.WOOL,o_,a_),e.at(0,1.665,0,e=>e.loft([[-.012,.117,.131],[.014,.116,.13]],8,0))}},o1=[`#5c4232`,`#3a2c24`,`#735640`,`#8d857a`,`#4a3428`];function s1(e,t,n={}){let r=n.coat||o1[0],i=[q.LEATHER,r];e.q,e.mat(...i),e.bone(t),e.at(0,1.3,0,e=>{e.rx(Math.PI/2),e.loft([[-.86,.07,.1,0,.02],[-.78,.2,.24,0,0],[-.5,.265,.28,0,0],[-.1,.25,.27,0,.06],[.3,.255,.29,0,.03],[.6,.22,.29,0,-.03],[.78,.12,.2,0,-.06]],10,3)}),e.bone(t+1,t,.25),e.push(),e.loft([[1.36,.15,.25,0,.56],[1.55,.13,.21,0,.7],[1.78,.1,.16,0,.84],[1.98,.085,.13,0,.94]],8,0),e.pop(),e.bone(t+2),e.at(0,2,.96,e=>{e.rx(.95),e.loft([[-.1,.07,.1],[.05,.09,.12],[.25,.07,.09],[.42,.05,.06],[.5,.04,.05]],7,3)});for(let t of[-.055,.055])e.at(t,2.1,.93,e=>e.loft([[0,.025],[.11,.004]],4,0));e.mat(q.WOOL,n.mane||`#1e1612`),e.bone(t+1),e.beam([0,1.55,.5],[0,2.1,.84],.035,.14),e.bone(t+3),e.at(0,1.45,-.84,e=>{e.rx(.12),e.rz(Math.PI),e.loft([[0,.04],[.25,.07],[.6,.06],[.85,.015]],6,0)});for(let n=0;n<4;n++){let r=(n%2?-1:1)*(n<2?.16:.17),a=n<2?.55:-.64;e.mat(...i),e.bone(t+4+n*2,t,.15),e.at(r,0,a,e=>e.loft(n<2?[[.64,.05,.06],[.85,.065,.085],[1.2,.09,.15,0,-.03]]:[[.66,.055,.065,0,-.03],[.88,.08,.12,0,0],[1.25,.11,.2,0,.06]],7,0)),e.bone(t+5+n*2),e.at(r,0,a+(n<2?0:-.03),e=>{e.loft([[.1,.034,.04],[.2,.032,.035],[.42,.034,.04],[.66,.05,.06]],6,0),e.mat(q.LEATHER,`#241c17`),e.loft([[0,.06,.07],[.1,.038,.044]],6,0)})}n.saddle&&(e.bone(t),e.mat(q.WOOL,o_,a_),e.at(0,1.34,-.06,e=>{e.rx(Math.PI/2),e.loft([[-.36,.272,.245,0,.035],[.3,.272,.245,0,.035]],10,0)}),e.mat(q.LEATHER,p_),e.at(0,1.55,-.08,e=>{e.box(.26,.06,.42),e.at(0,.02,-.2,e=>e.box(.26,.1,.06)),e.at(0,.02,.19,e=>e.box(.16,.1,.06))})),n.bard&&(e.bone(t),e.mat(q.WOOL,o_,a_),e.at(0,1.2,0,e=>{for(let t of[1,-1]){let n=[[t*.29,.25,.62],[t*.31,.25,-.74],[t*.36,-.5,-.78],[t*.34,-.5,.66]];t>0?e.quad(n[0],n[3],n[2],n[1],.6):e.quad(n[0],n[1],n[2],n[3],.6),t>0?e.quad(n[1],n[2],n[3],n[0],.6):e.quad(n[3],n[2],n[1],n[0],.6)}}),e.mat(q.METAL,l_,J),e.bone(t+2),e.at(0,2.05,1,e=>{e.rx(.95),e.loft([[-.02,.08,.07,0,-.05],[.35,.065,.05,0,-.045]],6,0)}))}function c1(e,t){let n=m_(i1[e],t);return s1(n,13,{kng:{bard:1,saddle:1,coat:`#4a3428`},cui:{saddle:1,coat:`#2c211b`},hrs:{saddle:1},sct1:{saddle:1,coat:`#735640`}}[e]||{saddle:1}),n}function l1(e,t,n,r=d_,i=8,a=0){if(e.rz(Math.PI/2),e.mat(a?q.LEATHER:q.PLANK,r),a){e.at(0,-n/2,0,e=>e.loft([[0,t*.92],[n*.2,t],[n*.8,t],[n,t*.92]],12,3)),e.mat(q.METAL,a,0),e.at(0,-n/2-.012,0,e=>e.loft([[0,t*.5],[n+.024,t*.5]],8,3));return}let o=Math.max(6,Math.round(12*e.q));for(let r=0;r<o;r++){let i=r/o*6.2832,a=(r+1)/o*6.2832;e.beam([Math.sin(i)*t*.94,0,Math.cos(i)*t*.94],[Math.sin(a)*t*.94,0,Math.cos(a)*t*.94],n,t*.12)}for(let n=0;n<i;n++){let r=n/i*6.2832;e.rod([0,0,0],[Math.sin(r)*t*.9,0,Math.cos(r)*t*.9],t*.045,t*.035,4,0)}e.at(0,-n*.8,0,e=>e.cyl(t*.16,t*.16,n*1.6,7,3))}function u1(e,t,n,r,i,a=`#3b3a36`,o=6){for(let s of[1,-1])e.at(s*i,0,0,e=>{e.mat(q.METAL,a);let i=n/2;e.ext([[i-r*.9,.02],[i-r*.25,r*.42],[i-r*.1,r*.72],[i-r*.3,r],[-i+r*.3,r],[-i+r*.1,r*.72],[-i+r*.25,r*.42],[-i+r*.9,.02]],t),e.mat(q.METAL,`#54523f`);for(let a=0;a<o;a++)e.at(s*t*.5,r*.36,-i+r*.95+a*(n-r*1.9)/(o-1),e=>{e.rz(Math.PI/2),e.at(0,-.03,0,e=>e.cyl(r*.33,r*.33,.06,9,3))});for(let n of[1,-1])e.at(s*t*.5,r*.68,n*(i-r*.48),e=>{e.rz(Math.PI/2),e.at(0,-.03,0,e=>e.cyl(r*.27,r*.27,.06,9,3))})})}var d1=(e,t,n,r)=>{e.push().rx(Math.PI/2),e.loft([[0,t*1.5],[n*.18,t*1.5],[n*.2,t*1.15],[n*.9,t],...r?[[n*.9,t*1.5],[n,t*1.5]]:[[n,t]]],9,2),e.pop(),e.mat(q.METAL,`#151515`),e.at(0,0,n+.004,e=>{e.rx(Math.PI/2),e.cyl(t*.7,t*.7,.005,8,2)})},f1=(e,t,n,r,i=1.1)=>{e.mat(q.METAL,`#888`),e.rod([t,n,r],[t,n+i,r],.014,.012,4),e.mat(q.WOOL,o_,a_|t_.WAVE);for(let a of[1,-1])a>0?e.quad([t,n+i-.42,r],[t,n+i-.42,r-.62],[t,n+i,r-.62],[t,n+i,r],.22):e.quad([t,n+i-.42,r-.62],[t,n+i-.42,r],[t,n+i,r],[t,n+i,r-.62],.22)},p1=(e,t,n,r)=>{e.mat(q.METAL,o_,a_),e.box(t,n,r)},m1={ram:e=>{e.bone(0),e.mat(q.PLANK,d_);for(let t of[-.85,.85]){e.at(t,.5,0,e=>e.box(.16,.2,3.9));for(let n of[-1.6,0,1.6])e.beam([t,.6,n],[t*.92,2.1,n],.14);e.at(t*.95,2.05,0,e=>e.box(.14,.14,3.9))}for(let t of[-1.7,1.7])e.at(0,.5,t,e=>e.box(1.7,.18,.16));e.at(0,2.15,0,e=>{e.ry(Math.PI/2),e.mat(q.LEATHER,`#7d5e3e`),e.gable(3.9,2,.9,.18,.1)}),e.mat(q.WOOL,o_,a_),e.at(0,2.45,0,e=>{for(let t of[1,-1]){let n=[t*.25,.55,.5],r=[t*1.2,-.34,.5],i=[t*1.2,-.34,-.5],a=[t*.25,.55,-.5];t>0?e.quad(r,i,a,n,1):e.quad(n,a,i,r,1)}}),e.bone(2),e.mat(q.BARK,`#6d5138`),e.at(0,1.35,-2.1,e=>{e.rx(Math.PI/2),e.cyl(.2,.22,4.1,9,3)}),e.mat(q.METAL,c_,J),e.at(0,1.35,2,e=>{e.rx(Math.PI/2),e.loft([[0,.27],[.3,.27],[.55,.13],[.6,.02]],9,3)}),e.mat(q.CLOTH,`#c8b48a`);for(let t of[-1.3,1.1])e.rod([0,1.4,t],[0,2.9,t],.03,.03,4,0);for(let t of[3,4]){e.bone(t);for(let n of[-1.05,1.05])e.at(n,.5,t===3?1.3:-1.3,e=>l1(e,.5,.14,`#6a5036`,0,`#4a4a48`))}return e},cat:e=>{e.bone(0),e.mat(q.PLANK,`#86643f`);for(let t of[-.7,.7])e.at(t,.5,0,e=>e.box(.2,.26,3.4)),e.beam([t,.7,.5],[t,2,.2],.2),e.beam([t,.7,1.4],[t,1.9,.25],.14);for(let t of[-1.5,-.4,.6,1.5])e.at(0,.55,t,e=>e.box(1.5,.16,.18));e.at(0,1.92,.22,e=>e.box(1.75,.26,.26)),e.mat(q.LEATHER,p_),e.at(0,1.86,.1,e=>e.box(.4,.38,.14)),e.mat(q.CLOTH,`#cbb891`),e.rod([-.72,1.05,.1],[.72,1.05,.1],.15,.15,8),f1(e,.75,2.1,.2,.9),e.bone(2),e.mat(q.PLANK,d_),e.beam([0,1.05,.1],[0,1.22,-1.9],.13),e.at(0,1.2,-2.05,e=>e.loft([[-.08,.1],[.02,.26],[.1,.28]],8,1)),e.mat(q.ROCK,`#aaa49a`),e.at(0,1.38,-2.05,e=>e.ball(.2,.2,.2,7));for(let t of[3,4]){e.bone(t);for(let n of[-.95,.95])e.at(n,.5,t===3?1.1:-1.1,e=>l1(e,.5,.1,`#77593a`,8))}return e},trb:e=>{e.bone(0),e.mat(q.PLANK,`#7d5c3a`);for(let t of[-.95,.95])e.at(t,.4,0,e=>e.box(.22,.28,4.6)),e.beam([t,.6,1.7],[t*.55,4.7,0],.2),e.beam([t,.6,-1.7],[t*.55,4.7,0],.2),e.beam([t*.8,2.2,1.05],[t*.8,2.2,-1.05],.13);for(let t of[-2,-.7,.7,2])e.at(0,.42,t,e=>e.box(2,.18,.2));e.mat(q.METAL,c_,J),e.rod([-.75,4.6,0],[.75,4.6,0],.07,.07,7),f1(e,.55,4.7,0,1),e.bone(2),e.mat(q.PLANK,d_),e.beam([0,4.6,1.5],[0,4.6,.1],.24),e.beam([0,4.6,.1],[0,2.35,-3.9],.18),e.mat(q.CLOTH,`#cbb891`),e.rod([0,2.35,-3.9],[0,.9,-2.4],.02,.02,4,0),e.mat(q.ROCK,`#aaa49a`),e.at(0,.85,-2.3,e=>e.ball(.26,.26,.26,7)),e.bone(7),e.mat(q.PLANK,`#5d4630`),e.at(0,2.9,1.5,e=>{e.bbox(.95,1.15,.95,.05),e.mat(q.METAL,c_,J),e.at(0,.25,0,e=>e.box(1,.08,1)),e.at(0,.8,0,e=>e.box(1,.08,1)),e.rod([0,1.1,0],[0,1.75,0],.05,.05,5)});for(let t of[3,4]){e.bone(t);for(let n of[-1.2,1.2])e.at(n,.45,t===3?1.6:-1.6,e=>l1(e,.45,.14,`#6a5036`,0,`#4a4a48`))}return e},can:e=>{e.bone(0),e.mat(q.PLANK,`#5f6b58`);for(let t of[-.24,.24])e.beam([t,.95,.45],[t*.6,.18,-1.75],.12,.24);e.at(0,.3,-1.35,e=>e.box(.3,.12,.5)),e.mat(q.METAL,`#2f3030`,J),e.rod([-.8,.62,.1],[.8,.62,.1],.05,.05,6),e.mat(q.METAL,`#9a7a42`,J|t_.SHINY),e.at(0,1.02,-.75,e=>{e.rx(Math.PI/2-.05),e.loft([[-.12,.04],[-.06,.07],[0,.17],[.5,.155],[.52,.17],[1.1,.125],[1.85,.105],[1.9,.135],[1.98,.13]],11,3)}),e.mat(q.METAL,`#111`),e.at(0,1.13,1.235,e=>{e.rx(Math.PI/2-.05),e.cyl(.07,.07,.01,8,2)}),f1(e,-.3,.9,-.2,.9);for(let t of[-.72,.72])e.bone(3),e.at(t,.62,.1,e=>l1(e,.62,.09,`#5f6b58`,10));return e},how:e=>{let t=`#5d614a`;e.bone(0),e.mat(q.METAL,t);for(let t of[1,-1])e.beam([t*.25,.6,-.2],[t*.85,.16,-3],.14,.2),e.at(t*.87,0,-3.05,e=>{e.rx(-.4),e.box(.34,.4,.08)});e.at(0,.6,0,e=>e.bbox(.9,.5,.7,.05));for(let t of[1,-1])e.at(t*.7,.62,.42,e=>{e.rx(-.18),e.bbox(.95,1.05,.05,.015)});e.at(0,.62,.42,e=>{e.rx(-.18),e.box(.5,.38,.05)}),e.mat(q.METAL,o_,a_),e.at(.72,1,.5,e=>{e.rx(-.18),e.box(.4,.28,.02)}),e.bone(2),e.mat(q.METAL,t),e.at(0,1.2,-.5,e=>{e.rx(-.32),e.at(0,-.16,0,e=>e.box(.32,.32,.9)),e.at(0,.13,.2,e=>{e.rx(Math.PI/2),e.cyl(.07,.07,1.3,7,3)}),e.at(0,0,.2,e=>d1(e,.1,2.9,1))}),e.bone(3);for(let n of[-.95,.95])e.at(n,.55,.1,e=>l1(e,.55,.2,`#26241f`,0,t));return e},sup:e=>{e.bone(0),e.mat(q.PLANK,`#80603c`),e.at(0,.75,0,e=>e.box(1.5,.12,3.4));for(let t of[-.75,.75])e.at(t,.8,0,e=>e.box(.08,.5,3.4));e.mat(q.CLOTH,`#d9cba8`);for(let t=0;t<5;t++){let n=t/5*Math.PI,r=(t+1)/5*Math.PI,i=e=>[Math.cos(e)*.82,1.25+Math.sin(e)*.95],a=i(n),o=i(r);e.quad([a[0],a[1],1.3],[a[0],a[1],-1.6],[o[0],o[1],-1.6],[o[0],o[1],1.3],1.2),e.quad([a[0]*.97,a[1],-1.6],[a[0]*.97,a[1],1.3],[o[0]*.97,o[1],1.3],[o[0]*.97,o[1],-1.6],3)}e.mat(q.CLOTH,o_,a_);for(let t=0;t<5;t++){let n=t/5*Math.PI,r=(t+1)/5*Math.PI,i=e=>[Math.cos(e)*.84,1.25+Math.sin(e)*.97],a=i(n),o=i(r);e.quad([a[0],a[1],.1],[a[0],a[1],-.45],[o[0],o[1],-.45],[o[0],o[1],.1],3)}e.mat(q.CLOTH,`#a08a62`);for(let[t,n]of[[-.35,.5],[.3,.2],[-.2,-.6],[.35,-1]])e.at(t,.85,n,e=>e.ball(.32,.36,.3,7));e.mat(q.PLANK,d_),e.beam([0,.75,1.6],[0,.8,3.3],.1);for(let t of[3,4]){e.bone(t);for(let n of[-.95,.95])e.at(n,t===3?.5:.55,t===3?1.5:-1,e=>l1(e,t===3?.5:.55,.1,`#6f5234`,8))}e.bone(0);for(let t of[-.45,.45])e.at(t,0,2.9,e=>h1(e));return e},trk:e=>_1(e,`trk`,e=>{e.mat(q.CLOTH,`#6b6d4f`);for(let t=0;t<5;t++){let n=t/5*Math.PI,r=(t+1)/5*Math.PI,i=e=>[Math.sign(Math.cos(e))*Math.abs(Math.cos(e))**.5*1.06,1.75+Math.sin(e)**.6*.9],a=i(n+1e-4),o=i(r-1e-4);e.quad([a[0],a[1],.55],[a[0],a[1],-2.35],[o[0],o[1],-2.35],[o[0],o[1],.55],1.4)}e.at(0,1.1,.55,e=>e.box(2.1,1.5,.03)),e.mat(q.CLOTH,o_,a_);for(let t of[1,-1])e.at(t*1.08,1.75,-.9,e=>e.box(.02,.5,.9));e.mat(q.PLANK,`#6d5b3f`),e.at(0,1.1,-2.2,e=>e.box(1.5,.9,.3))}),flk:e=>_1(e,`flk`,e=>{e.bone(1),e.mat(q.METAL,`#5d614a`),e.at(0,1.15,-.9,e=>{e.cyl(.5,.4,.35,9,3),e.at(0,.35,0,e=>e.box(.7,.4,.5)),e.at(.55,.1,0,e=>e.box(.25,.8,.9)),e.at(-.55,.1,0,e=>e.box(.25,.8,.9))}),e.bone(2),e.at(0,1.85,-.9,e=>{e.rx(-.75);for(let t of[-.3,.3])for(let n of[-.1,.14])e.mat(q.METAL,`#33342c`,J),e.at(t,n,-.2,e=>d1(e,.045,2.1,1)),e.at(t,n-.1,-.4,e=>e.box(.14,.2,.6))})}),sam:e=>_1(e,`sam`,e=>{e.bone(1),e.mat(q.METAL,`#7c7a62`),e.at(0,1.35,-1.1,e=>{e.cyl(.6,.5,.25,9,3),e.at(0,.2,0,e=>e.box(.8,.5,.6))}),e.bone(2),e.at(0,2.1,-1.1,e=>{e.rx(-.6);for(let t of[-.62,.62])for(let n of[-.25,.25])e.mat(q.METAL,`#7c7a62`),e.at(t,n-.22,-1.2,e=>e.bbox(.46,.46,2.5,.04)),e.mat(q.METAL,`#e8e6de`),e.at(t,n+.01,1.32,e=>e.ball(.14,.14,.1,7));e.mat(q.METAL,`#8a8870`),e.at(0,-.1,-.2,e=>e.box(.5,.25,.6))})},`#7c7a62`,1),arm:e=>{let t=`#65684c`;e.bone(0),e.mat(q.METAL,t),e.ext([[2.1,.55],[2.35,.9],[1.9,1.15],[.9,1.25],[.6,1.72],[-1.3,1.72],[-2,1.25],[-2.15,.6]],1.55),e.at(0,.62,-.1,e=>{for(let t of[1,-1])for(let n of[1.45,-1.15])e.at(t*.95,.28,n,e=>e.bbox(.42,.12,1.25,.03))}),e.mat(q.METAL,`#1b1c18`,t_.GLASS),e.at(0,1.42,.8,e=>{e.rx(-.55),e.box(1.1,.16,.03)});for(let t of[1,-1])e.at(t*.785,1.42,.2,e=>e.box(.01,.14,.3));e.mat(q.METAL,`#e9e4cc`,t_.GLOW);for(let t of[1,-1])e.at(t*.55,.98,2.24,e=>e.ball(.09,.09,.05,6));e.at(0,1.25,-1.72,e=>{e.rx(-.58),p1(e,.8,.5,.02)}),e.mat(q.METAL,`#4d4f3a`),e.at(0,1,-2.1,e=>e.box(.9,.4,.25)),e.bone(1),e.mat(q.METAL,t),e.at(0,1.72,-.15,e=>e.loft([[0,.62],[.42,.5],[.46,.3]],9,2,.3)),e.bone(2),e.mat(q.METAL,`#2b2c29`,J),e.at(0,1.95,.3,e=>d1(e,.035,1.15));for(let n of[3,4]){e.bone(n);for(let r of[-.92,.92])e.at(r,.5,n===3?1.35:-1.25,e=>l1(e,.5,.28,`#22211e`,0,t))}return e},tk5:e=>{let t=`#64674a`;e.bone(0),u1(e,.48,5.3,1.02,1.12),e.mat(q.METAL,t),e.ext([[2.35,.55],[2.65,.85],[1.55,1.45],[1.3,1.55],[-1.7,1.55],[-2.6,1.3],[-2.5,.5]],1.8);for(let t of[1,-1])e.at(t*1.14,1.06,-.1,e=>e.bbox(.62,.07,4.9,.02)),e.at(t*1.16,1.12,-.9,e=>e.bbox(.42,.28,.9,.03));e.mat(q.METAL,`#39382f`),e.at(0,1.5,-1.9,e=>e.box(1.1,.1,.8));for(let t of[1,-1])e.rod([t*.6,1.2,-2.6],[t*.6,1.2,-2.9],.08,.08,7);e.mat(q.METAL,`#e9e4cc`,t_.GLOW);for(let t of[1,-1])e.at(t*.7,1.24,2.1,e=>e.ball(.08,.08,.06,6));e.mat(q.METAL,`#2b2c29`,J),e.at(.5,1.12,2.25,e=>d1(e,.03,.45)),e.bone(1),e.mat(q.METAL,t),e.at(0,1.55,.15,e=>{e.loft([[0,.78,.98],[.28,.84,1.06],[.6,.64,.8],[.66,.4,.5]],10,2,.35),e.at(-.28,.62,-.25,e=>e.cyl(.3,.28,.2,9,2)),e.at(.3,.64,-.1,e=>e.cyl(.24,.24,.05,9,2))}),e.at(0,1.72,-.9,e=>p1(e,.9,.34,.06));for(let t of[1,-1])e.at(t*.84,1.72,-.1,e=>p1(e,.03,.26,.5));return f1(e,.5,2.15,-.5,1),e.bone(2),e.mat(q.METAL,t),e.at(0,1.66,.95,e=>e.bbox(.62,.42,.35,.06)),e.at(0,1.87,1.15,e=>d1(e,.075,2.3,1)),e},ifv:e=>{let t=`#87826a`;e.bone(0),u1(e,.44,5.8,.98,1.22,`#3b3a36`,6),e.mat(q.METAL,t),e.ext([[2.7,.6],[3,.9],[1.5,1.72],[1.2,1.85],[-2.9,1.85],[-2.95,.6]],2.05);for(let t of[1,-1])e.at(t*1.28,.8,-.1,e=>e.bbox(.5,.55,5.4,.05));e.mat(q.METAL,`#5b5846`),e.at(0,.75,-2.98,e=>e.box(1.3,1,.05)),e.mat(q.METAL,`#e9e4cc`,t_.GLOW);for(let t of[1,-1])e.at(t*.85,1.12,2.66,e=>e.ball(.08,.08,.06,6));e.bone(1),e.mat(q.METAL,t),e.at(0,1.85,-.2,e=>{e.loft([[0,.8,.95],[.4,.72,.85],[.5,.5,.6]],8,2,.7),e.at(.45,.48,-.2,e=>e.box(.28,.28,.3))}),e.mat(q.METAL,`#1c2420`,t_.GLASS),e.at(.45,2.45,-.04,e=>e.box(.2,.16,.02));for(let t of[1,-1])e.at(t*.78,2,-.2,e=>p1(e,.03,.22,.6));return e.mat(q.METAL,`#6e6a55`),e.at(-.85,1.98,-.1,e=>e.bbox(.22,.3,1.1,.03)),f1(e,-.5,2.3,-.8,1),e.bone(2),e.mat(q.METAL,`#2b2c29`,J),e.at(0,2.07,.55,e=>d1(e,.045,2.1,1)),e},mbt:e=>{let t=`#8a846a`;e.bone(0),u1(e,.6,7,1.05,1.42,`#3b3a36`,7),e.mat(q.METAL,t),e.ext([[2.9,.6],[3.35,.95],[1.7,1.42],[1.2,1.5],[-3.1,1.5],[-3.3,1.2],[-3.2,.6]],2.3);for(let t of[1,-1])e.at(t*1.72,.5,.2,e=>e.bbox(.07,.72,5.8,.02)),e.at(t*1.42,1.12,-.1,e=>e.bbox(.66,.1,6.6,.02));e.mat(q.METAL,`#55523f`),e.at(0,1.48,-2.3,e=>e.box(1.9,.08,1.5)),e.mat(q.METAL,`#e9e4cc`,t_.GLOW);for(let t of[1,-1])e.at(t*1.15,1.18,2.75,e=>e.ball(.09,.09,.06,6));e.bone(1),e.mat(q.METAL,t),e.at(0,1.5,-.1,e=>{e.ext([[1.55,.08],[1.62,.3],[1,.66],[-1.75,.7],[-1.85,.1]],1.5);for(let t of[1,-1]){let n=[[t*.75,.06,1.5],[t*1.28,.06,.55],[t*1.3,.06,-1.7],[t*.75,.06,-1.8]],r=[[t*.75,.66,1],[t*1.15,.6,.35],[t*1.15,.6,-1.7],[t*.75,.69,-1.75]];for(let i=0;i<3;i++)t>0?e.quad(n[i],n[i+1],r[i+1],r[i]):e.quad(n[i+1],n[i],r[i],r[i+1]);t>0?e.quad(r[0],r[1],r[2],r[3]):e.quad(r[3],r[2],r[1],r[0])}e.at(-.42,.68,-.3,e=>{e.cyl(.34,.32,.14,9,2),e.mat(q.METAL,`#2b2c29`,J),e.at(0,.22,.2,e=>d1(e,.025,.8))}),e.mat(q.METAL,`#6e6a55`),e.at(.4,.68,.2,e=>e.bbox(.3,.26,.36,.03)),e.at(0,.1,-2.05,e=>e.box(2,.45,.4))}),e.mat(q.METAL,`#1c2420`,t_.GLASS),e.at(.4,2.27,.29,e=>e.box(.2,.12,.02));for(let t of[1,-1])e.at(t*1.27,1.66,-.9,e=>p1(e,.03,.26,.8));return f1(e,.7,2.15,-1.4,1.2),e.bone(2),e.mat(q.METAL,t),e.at(0,1.62,1.25,e=>e.bbox(.5,.38,.4,.06)),e.at(0,1.82,1.5,e=>{e.push().rx(Math.PI/2),e.loft([[0,.12],[1.7,.11],[1.7,.15],[2.3,.15],[2.3,.1],[4.1,.09]],9,2),e.pop()}),e},spg:e=>{let t=`#868168`;e.bone(0),u1(e,.5,6.6,1,1.32,`#3b3a36`,7),e.mat(q.METAL,t),e.ext([[2.9,.6],[3.2,.95],[2,1.5],[1.6,1.8],[-3.1,1.8],[-3.2,.6]],2.2);for(let t of[1,-1])e.at(t*1.35,1.05,0,e=>e.bbox(.6,.1,6.2,.02));e.mat(q.METAL,`#e9e4cc`,t_.GLOW);for(let t of[1,-1])e.at(t*.95,1.28,2.6,e=>e.ball(.08,.08,.06,6));e.bone(1),e.mat(q.METAL,t),e.at(0,1.8,-.9,e=>{e.ext([[1.5,.02],[1.55,.5],[1.1,1.3],[-1.9,1.35],[-2,.02]],2.5),e.at(.7,1.33,-.3,e=>e.cyl(.32,.3,.18,9,2))});for(let t of[1,-1])e.at(t*1.26,2.3,-1.3,e=>p1(e,.03,.4,.9));return e.mat(q.METAL,`#5b5846`),e.at(0,2,-2.92,e=>e.box(1.4,.8,.1)),f1(e,-.9,3.1,-2.2,1.1),e.bone(2),e.mat(q.METAL,t),e.at(0,2.3,.5,e=>{e.rx(-.28),e.at(0,-.3,-.1,e=>e.bbox(.6,.6,.5,.08)),e.at(0,0,.2,e=>d1(e,.13,4.3,1))}),e},bpl:e=>{let t=`#6d7358`;e.bone(0),e.mat(q.METAL,t),e.at(0,1.1,0,e=>{e.rx(Math.PI/2),e.loft([[-3.4,.08,.12,0,-.1],[-2.2,.22,.26,0,-.05],[-.6,.4,.5],[.6,.46,.62,0,.03],[1.6,.48,.55],[2.25,.42,.45]],10,3)}),g1(e,[0,.95,.7],5.2,1.5,.85,.16,t,.2),g1(e,[0,1.25,-3],1.9,.8,.5,.08,t,0),e.mat(q.METAL,t),e.at(0,1.2,-3.1,e=>e.ext([[.45,0],[-.1,1.05],[-.5,1.05],[-.5,0]],.08)),e.mat(q.METAL,`#26333a`,t_.GLASS),e.at(0,1.55,.45,e=>e.loft([[0,.3,.75],[.22,.24,.55],[.36,.08,.25]],8,0));for(let t of[1,-1])e.at(t*3.6,1.16,.55,e=>{e.rx(0),e.mat(q.METAL,o_,a_),e.box(.9,.035,1.05),e.at(0,-.14,0,e=>e.box(.9,.035,1.05))}),e.mat(q.METAL,`#333`),e.rod([t*.9,.9,.8],[t*1.05,.35,.9],.05,.05,6),e.at(t*1.05,.28,.9,e=>l1(e,.28,.14,`#1f1e1c`,0,`#777`)),e.mat(q.METAL,`#4a4c3c`),e.at(t*1.9,.72,.7,e=>{e.rx(Math.PI/2),e.at(0,-.55,0,e=>e.loft([[0,.02],[.15,.14],[.8,.15],[1.1,.03]],8,0))});e.mat(q.METAL,o_,a_),e.at(0,1.75,-3.42,e=>e.box(.1,.45,.34)),e.at(0,1.1,1.95,e=>{e.rx(Math.PI/2),e.loft([[0,.475,.515],[.22,.45,.485]],10,0)}),e.bone(5),e.mat(q.METAL,`#222`),e.at(0,1.1,2.3,e=>{e.rx(Math.PI/2),e.loft([[-.05,.16],[.12,.13],[.3,.02]],8,1)});for(let t of[1,-1])e.beam([0,1.1,2.38],[0,1.1+t*1.3,2.38],.14,.03);return e},jet:e=>{let t=`#8b9297`;e.bone(0),e.mat(q.METAL,t),e.at(0,1.5,0,e=>{e.rx(Math.PI/2),e.loft([[-4.6,.42,.42],[-3.5,.62,.55],[-1,.72,.6],[1.2,.6,.6,0,0],[2.8,.42,.46,0,.02],[4.3,.2,.2,0,.08],[5.1,.02,.02,0,.1]],10,0,.15)}),e.mat(q.METAL,`#2a2622`),e.at(0,1.5,-4.62,e=>{e.rx(Math.PI/2),e.loft([[0,.4],[.5,.3]],10,0),e.loft([[.4,.3],[.41,.3]],10,2)});for(let n of[1,-1])e.mat(q.METAL,t),e.at(n*.78,1.15,.9,e=>e.bbox(.42,.6,2.4,.06)),e.mat(q.METAL,`#1a1a1a`),e.at(n*.78,1.2,2.11,e=>e.box(.32,.5,.01));g1(e,[0,1.45,-.6],3.9,3.4,.8,.12,t,2.3),g1(e,[0,1.45,-3.7],2.1,1.6,.7,.08,t,1);for(let n of[1,-1])e.mat(q.METAL,t),e.at(n*.55,1.9,-3.2,e=>{e.rz(-n*.28),e.ext([[.9,0],[-.7,1.55],[-1.3,1.55],[-1.1,0]],.08),e.mat(q.METAL,o_,a_),e.at(0,1.1,-.72,e=>e.box(.1,.34,.62))}),e.mat(q.METAL,`#e4e2da`),e.at(n*2.3,1.2,-.9,e=>{e.rx(Math.PI/2),e.at(0,-.9,0,e=>e.loft([[0,.1],[1.7,.1],[2,.02]],7,1))}),e.mat(q.METAL,o_,a_),e.at(n*2.7,1.5,-1.55,e=>e.box(.9,.05,.9));return e.mat(q.METAL,`#26333a`,t_.GLASS),e.at(0,2,2.3,e=>{e.loft([[-.1,.32,.95],[.18,.26,.72],[.36,.08,.3]],8,0)}),e},hel:e=>{let t=`#5c6049`;e.bone(0),e.mat(q.METAL,t),e.at(0,1.55,0,e=>{e.rx(Math.PI/2),e.loft([[-4.2,.12,.14,0,-.35],[-2.2,.2,.26,0,-.25],[-1.2,.5,.6,0,-.1],[.2,.58,.78,0,-.05],[1.4,.5,.66,0,.08],[2.2,.34,.4,0,.25],[2.75,.05,.06,0,.35]],10,3,.2)}),e.at(0,2.2,-.1,e=>e.bbox(.75,.42,1.7,.1)),e.mat(q.METAL,t),e.at(0,1.8,-4.1,e=>e.ext([[.5,0],[-.1,1],[-.5,1],[-.35,0]],.12)),e.at(0,1.8,-3.5,e=>e.box(1.5,.06,.4)),e.mat(q.METAL,`#22343a`,t_.GLASS),e.at(0,1.95,1.25,e=>{e.rx(.42),e.loft([[-.25,.44,.85],[.16,.36,.62],[.3,.15,.3]],8,2,.3)}),g1(e,[0,1.45,-.1],1.9,.8,.6,.1,t,0);for(let t of[1,-1])for(let n of[1.1,1.65])e.mat(q.METAL,`#3b3d30`),e.at(t*n,1.2,-.5,e=>{e.rx(Math.PI/2),e.loft([[0,.16],[1.15,.16],[1.2,.1]],8,3)});for(let t of[1,-1])e.mat(q.METAL,o_,a_),e.at(t*.22,1.72,-2.5,e=>e.box(.03,.3,.7)),e.mat(q.METAL,`#333`),e.rod([t*.4,1.1,.7],[t*.8,.35,.8],.05,.05,6),e.at(t*.82,.28,.8,e=>l1(e,.28,.16,`#1f1e1c`,0,`#666`));return e.mat(q.METAL,`#2b2c29`,J),e.at(0,.85,1.7,e=>d1(e,.045,1.1)),e.rod([0,2.55,.1],[0,2.78,.1],.1,.1,7),e.bone(5),e.mat(q.METAL,`#2c2d28`),e.at(0,2.75,.1,e=>{for(let t=0;t<4;t++)e.push().ry(t*Math.PI/2).at(0,0,2.1).box(.24,.03,4).pop().pop();e.cyl(.14,.1,.14,7,3)}),e.bone(6),e.at(.18,2.65,-4.3,()=>{}),e.at(.18,2.15,-4.3,e=>{for(let t=0;t<4;t++){let n=t*Math.PI/2;e.beam([0,0,0],[0,Math.cos(n)*.7,Math.sin(n)*.7],.03,.12)}}),e}};function h1(e){let t=`#7d5b3e`;e.mat(q.LEATHER,t),e.at(0,1,0,e=>{e.rx(Math.PI/2),e.loft([[-.75,.12,.15],[-.6,.26,.3],[0,.29,.33],[.5,.27,.32,0,-.06],[.72,.16,.2,0,-.06]],9,3)}),e.at(0,1.1,.85,e=>{e.rx(.5),e.loft([[0,.12,.14,0,0],[0,.12,.14],[.01,.12,.14]],6,0),e.ball(.14,.15,.26,7)}),e.mat(q.PLANK,`#d8cfb8`);for(let t of[1,-1])e.rod([t*.1,1.22,.85],[t*.34,1.38,.92],.03,.008,5,0);e.mat(q.LEATHER,t);for(let t of[-.18,.18])for(let n of[-.52,.48])e.at(t,0,n,e=>e.loft([[0,.055],[.1,.045],[.5,.06],[.85,.1]],6,0))}function g1(e,t,n,r,i,a,o,s){e.mat(q.METAL,o);for(let o of[1,-1]){let c=[0,t[1],t[2]+r/2],l=[0,t[1],t[2]-r/2],u=[o*n,t[1]+n*.02,t[2]-r/2+i-s+(r-i)/2*0],d=[o*n,t[1]+n*.02,u[2]-i],f=[0,t[1]+a,t[2]+r*.12],p=[o*n,t[1]+n*.02+a*.3,u[2]-i*.35],m=(t,n,r,i)=>o>0?e.quad(t,n,r,i,1.4):e.quad(i,r,n,t,1.4);m(c,u,p,f),m(f,p,d,l),m(l,d,[d[0],d[1]-a*.5,d[2]+i*.5],[0,t[1]-a*.5,t[2]]),m([0,t[1]-a*.5,t[2]],[d[0],d[1]-a*.5,d[2]+i*.5],u,c)}}function _1(e,t,n,r=`#64674a`,i){e.bone(0),e.mat(q.METAL,r),e.at(0,.62,-.2,e=>e.box(.9,.22,5)),e.at(0,.95,-.9,e=>e.bbox(2.1,.16,3,.03)),e.at(0,.8,1.15,e=>{e.ext(i?[[1.35,0],[1.4,.75],[.95,1.55],[-.5,1.6],[-.5,0]]:[[.55,0],[.55,.62],[.32,1.3],[-.5,1.35],[-.5,0]],1.95)}),i||(e.at(0,.78,2.05,e=>e.bbox(1.3,.68,1.05,.1)),e.mat(q.METAL,`#2c2c28`),e.at(0,.85,2.59,e=>e.box(.9,.5,.02))),e.mat(q.METAL,`#20282b`,t_.GLASS),i?e.at(0,1.65,2.37,e=>{e.rx(-.51),e.box(1.7,.62,.02)}):e.at(0,1.46,1.62,e=>{e.rx(-.32),e.box(1.6,.5,.02)});for(let t of[1,-1])e.at(t*.985,1.55,i?1.5:1.1,e=>e.box(.01,.4,.6));e.mat(q.METAL,r);for(let t of[1,-1])e.at(t*.9,.88,1.85,e=>e.bbox(.42,.08,1.25,.02)),e.at(t*.9,.95,-1.35,e=>e.bbox(.42,.06,1.35,.02));e.mat(q.METAL,`#e9e4cc`,t_.GLOW);for(let t of[1,-1])e.at(t*.78,1.08,i?2.55:2.5,e=>e.ball(.1,.1,.06,6));e.mat(q.METAL,o_,a_);for(let t of[1,-1])e.at(t*.985,.95,i?1.5:1.15,e=>e.box(.02,.3,.6));n(e);for(let n of[3,4]){e.bone(n);for(let i of[-.9,.9])e.at(i,.48,n===3?dh[t][3][2]:dh[t][4][2],e=>l1(e,.48,.28,`#201f1c`,0,r))}return e}var e0=(e,t,n,r={})=>({rig:e,hold:t,models:n,scale:1.18,...r}),t0={clb:e0(`man`,`ax`,[`clb`],{att:`sw`}),jav:e0(`man`,`jv`,[`jav`]),axe:e0(`man`,`ax`,[`axe`],{att:`sw`}),spm:e0(`man`,`sp`,[`spm`]),bow:e0(`man`,`bo`,[`bow`]),lgn:e0(`man`,`sw`,[`lgn`]),hop:e0(`man`,`sp`,[`hop`]),arc:e0(`man`,`bo`,[`arc`]),maa:e0(`man`,`sw`,[`maa`]),pik:e0(`man`,`pk`,[`pik`]),xbw:e0(`man`,`gu`,[`xbw`]),grn:e0(`man`,`jv`,[`grn`]),msk:e0(`man`,`gu`,[`msk`]),rfl:e0(`man`,`gu`,[`rfl`]),mod:e0(`man`,`gu`,[`mod`]),mgn:e0(`man`,`gu`,[`mgn`,`rfl`,`rfl`],{att:`mg`,hold0:`lz`}),atg:e0(`man`,`gu`,[`atg`,`rfl`,`rfl`],{att:`lz`,hold0:`lz`}),atm:e0(`man`,`gu`,[`atm`,`mod`,`mod`],{att:`lz`,hold0:`lz`}),sct:e0(`man`,`sp`,[`sct0`]),sct1:e0(`rider`,`sp`,[`sct1`],{scale:1.1}),hrs:e0(`rider`,`sw`,[`hrs`],{scale:1.1}),kng:e0(`rider`,`sp`,[`kng`],{scale:1.14}),cui:e0(`rider`,`sw`,[`cui`],{scale:1.14}),cht:e0(`cart`,`bo`,[`cht`],{scale:1.05,zoff:1}),...Object.fromEntries(Object.keys(dh).map(e=>[e,e0(e,``,[e],{scale:{mbt:.78,spg:.78,ifv:.8,tk5:.86,trb:.95,jet:.95,bpl:.95,hel:.9,arm:.9,trk:.9,flk:.9,sam:.84,sup:.88}[e]||1,crew:{ram:[`axe`,4],cat:[`arc`,3],trb:[`xbw`,4],can:[`msk`,3],how:[`rfl`,4]}[e]})]))},n0={};for(let[e,t]of Object.entries(i1))[`hrs`,`kng`,`cui`,`cht`,`sct1`].includes(e)||(n0[e]=e=>{let n=m_(t,e);return a1(n,t),n});for(let e of[`hrs`,`kng`,`cui`,`sct1`])n0[e]=t=>c1(e,t);n0.cht=function(e){let t=m_(i1.cht,e);for(let e of[-.42,.42])t.at(e,0,0,t=>s1(t,13,{coat:e<0?`#735640`:`#5c4232`}));let n=-2.25;t.bone(26),t.mat(q.PLANK,`#8a6844`),t.at(0,.62,n,e=>e.box(1.15,.06,.9)),t.mat(q.LEATHER,o_,a_),t.at(0,.66,-1.82,e=>e.bbox(1.15,.62,.06,.02));for(let e of[-.56,.56])t.at(e,.66,-2.15,e=>e.bbox(.05,.5,.7,.02));t.mat(q.METAL,u_,J),t.at(0,1.27,-1.82,e=>e.box(1.2,.04,.08)),t.mat(q.PLANK,d_),t.beam([0,.66,-1.95],[0,1.3,.6],.07),t.beam([-.5,1.42,.5],[.5,1.42,.5],.05),t.bone(25),t.rod([-.75,.55,n],[.75,.55,n],.035,.035,6);for(let e of[-.72,.72])t.at(e,.55,n,e=>l1(e,.55,.06,`#7a5c3e`,6));return t},n0.deer=function(e){let t=new i_(e);s1(t,0,{coat:`#9a6f45`,mane:`#9a6f45`}),t.bone(2),t.mat(q.BARK,`#8c7355`);for(let e of[1,-1]){let n=[e*.05,2.1,.9],r=[e*.3,2.45,.72],i=[e*.34,2.85,.8];t.rod(n,r,.025,.02,5,0),t.rod(r,i,.02,.008,5,0),t.rod(r,[e*.2,2.7,1],.016,.006,4,0),t.rod([e*.18,2.28,.8],[e*.16,2.5,1.02],.015,.006,4,0)}return t};for(let e of Object.keys(dh))n0[e]=t=>m1[e](new i_(t));var r0=(e,t)=>n=>{let r=new i_(n);return r.bone(e),r.at(...e===11?[-.22,.88,0]:[.22,.88,0],t),r};for(let e of[`hatchet`,`axe2`,`pickaxe`,`hoe`,`hammer`,`wrench`])n0[`t_`+e]=r0(11,t=>t1[e](t));n0.t_log=r0(11,e=>{e.mat(q.BARK,`#8a6c4c`),e.at(0,.1,1.2,e=>e.rod([-.5,0,0],[.5,.02,0],.1,.09,7))}),n0.t_sack=r0(11,e=>{e.mat(q.CLOTH,`#c2a877`),e.at(0,.12,1.18,e=>e.ball(.2,.17,.16,7))}),n0.t_rock=r0(11,e=>{e.mat(q.ROCK,`#b6b0a4`),e.at(0,.1,1.18,e=>e.ball(.19,.14,.15,5))}),n0.t_ore=r0(11,e=>{e.mat(q.PLANK,`#7a5c3e`),e.at(0,0,1.18,e=>e.box(.36,.2,.28)),e.mat(q.ROCK,`#8b5a3c`),e.at(0,.2,1.18,e=>e.ball(.16,.08,.12,5))});var i0=e=>t=>{let n=new i_(t);return e(n),n};Object.assign(n0,{p_arrow:i0(e=>{e.mat(q.PLANK,`#b89a6c`),e.rod([0,0,-.5],[0,0,.5],.018,.018,4),e.mat(q.METAL,c_,J),e.rod([0,0,.5],[0,0,.64],.035,.004,4),e.mat(q.CLOTH,`#eee6d4`),e.beam([0,0,-.52],[0,0,-.3],.1,.01),e.beam([0,0,-.52],[0,0,-.3],.01,.1)}),p_jav:i0(e=>{e.rx(Math.PI/2),t1.jav(e)}),p_boulder:i0(e=>{e.mat(q.ROCK,`#b0a99c`),e.ball(.3,.28,.31,6)}),p_shot:i0(e=>{e.mat(q.METAL,`#1e1e1e`,J),e.ball(.13,.13,.13,7)}),p_shell:i0(e=>{e.mat(q.METAL,`#5a5b44`),e.rx(Math.PI/2),e.loft([[-.3,.09],[.1,.1],[.4,.01]],7,1)}),p_missile:i0(e=>{e.mat(q.METAL,`#e6e3da`),e.rx(Math.PI/2),e.loft([[-.6,.07],[.4,.07],[.62,.01]],7,1),e.mat(q.METAL,`#555`);for(let t=0;t<4;t++)e.push().ry(t*Math.PI/2).at(0,-.6,.12).box(.015,.25,.16).pop().pop()}),p_bomb:i0(e=>{e.mat(q.METAL,`#4a4c3c`),e.rx(Math.PI/2),e.loft([[-.55,.05],[-.4,.17],[.4,.19],[.7,.02]],8,1);for(let t=0;t<4;t++)e.push().ry(t*Math.PI/2).at(0,-.8,.12).box(.02,.32,.2).pop().pop()})});var a0=[`wrk0`,`wrk1`,`wrk1`,`wrk2`,`wrk2`,`wrk3`,`wrk4`],o0=[`t_sack`,`t_log`,`t_rock`,`t_ore`],s0=Math.sin,c0=Math.cos,l0=(e,t)=>e+Math.random()*(t-e),u0={1:[[0,0]],2:[[-1.35,0],[1.35,0]],3:[[0,.8],[-1.1,-.6],[1.1,-.6]],5:[[0,.75],[-1.15,.6],[1.15,.55],[-.6,-.65],[.62,-.7]]},d0=[[0,1.1],[-1.6,-.9],[1.6,-.9]],f0={arrow:.16,bolt:.07,jav:.2,boulder:.34,grenade:.4,shot:.05,shell:.3,rocket:.03,missile:.1,flak:0,bomb:0},p0=class{constructor(e){this.v=e,this.A=e.A,this.b=new Map,this.u=new Map,this.dead=[],this.pj=[],this.now=0,this.deer=[]}batch(e,t){let n=this.b.get(e);if(!n){let r=t&&dh[t];n=new og(this.A,this.A.models[e]||this.A.models[e.replace(/^l_/,`u_`)],{rig:!!t,piv:r&&r[1]?r[1]:null,normals:e[0]===`u`&&this.v.q.detail}),this.b.set(e,n),this.v.scene.add(n.mesh)}return n}look(e){return e.t===`wrk`?{rig:`man`,hold:`no`,models:[a0[this.v.w.P[e.p].era]],scale:1.18}:e.t===`sct`?this.v.w.P[e.p].era?t0.sct1:t0.sct:t0[e.t]}enter(e){let t=z[e.t],n=this.look(e),r=[],i=t.cls===`cav`&&t.men===3?d0:u0[t.men]||u0[1],a=Math.max(1,Math.ceil(e.hp/t.hp*t.men)),o=(t,n,i,a,o,s)=>r.push({i:t,m:n,rig:i,hold:a,ox:o[0],oz:o[1],x:e.x+o[0],z:e.z+o[1],yaw:e.yaw,sp:0,ph:Math.random(),c:``,f:0,pr:0,bl:1,at:-9,ad:1,v:Math.random(),crew:s,ja:l0(-.14,.14),jb:l0(-.14,.14)});for(let e=0;e<a;e++)o(e,n.models[Math.min(e,n.models.length-1)],n.rig,e===0&&n.hold0?n.hold0:n.hold,i[e]||[0,0]);if(n.crew)for(let t=0;t<n.crew[1];t++)o(10+t,n.crew[0],`man`,`no`,e.t===`ram`?[t%2?.45:-.45,-.8+(t>>1)*1.3]:[t%2?1.5:-1.5,-1.1-(t>>1)*.9],1);let s={id:e.id,t:e.t,p:e.p,x:e.x,z:e.z,yaw:e.yaw,ty:e.ty,px:e.x,pz:e.z,pyaw:e.yaw,pty:e.ty,fly:e.fly||0,pfly:e.fly||0,men:r,L:n,d:t,n:a,skin:n.models[0],melee:-9,to:0,roll:0,y:0,vis:!0};return this.u.set(e.id,s),s}tick(e){let t=new Set;for(let n of e.list){if(n.k!==`u`||n.gar)continue;let r=this.u.get(n.id);r&&(r.t!==n.t||this.look(n).models[0]!==r.skin)&&(this.u.delete(n.id),r=null),r||=this.enter(n),t.add(n.id),r.px=r.x,r.pz=r.z,r.pyaw=r.yaw,r.pty=r.ty,r.pfly=r.fly,r.x=n.x,r.z=n.z,r.yaw=n.yaw,r.ty=n.ty,r.fly=n.fly||0,r.s=n,r.vis=this.v.sees(n);let i=Math.max(1,Math.ceil(n.hp/r.d.hp*r.d.men));for(;r.men.filter(e=>!e.crew).length>i;){let t=r.men.findIndex(e=>!e.crew&&e.i===Math.max(...r.men.filter(e=>!e.crew).map(e=>e.i))),n=r.men.splice(t,1)[0];r.vis&&this.corpse(r,n,e.t)}for(;r.men.filter(e=>!e.crew).length<i;){let e=new Set(r.men.map(e=>e.i)),t=0;for(;e.has(t);)t++;let i=(r.d.cls===`cav`&&r.d.men===3?d0:u0[r.d.men])[t]||[0,0];r.men.push({i:t,m:r.L.models[Math.min(t,r.L.models.length-1)],rig:r.L.rig,hold:r.L.hold,ox:i[0],oz:i[1],x:n.x,z:n.z,yaw:n.yaw,sp:0,ph:Math.random(),c:``,f:0,pr:0,bl:1,at:-9,ad:1,v:Math.random(),ja:0,jb:0})}}for(let e of this.u.keys())t.has(e)||this.u.delete(e)}corpse(e,t,n,r,i){let a=t.rig!==`man`&&t.rig!==`rider`&&t.rig!==`cart`;this.dead.length>260&&this.dead.shift(),this.dead.push({m:t.m,rig:t.rig,x:t.x,z:t.z,y:t.y??this.v.ter.at(t.x,t.z),yaw:r===void 0?t.yaw:Math.atan2(r-t.x,i-t.z)+l0(-.5,.5),t0:this.now,mach:a,team:this.v.col(e.p),sc:t.crew?1.18:e.L.scale,die:Math.random()<.5?`die1`:`die2`,v:t.v,ty:e.ty-e.yaw,air:+(e.fly>.2),vy:0,roll:0,s:0})}event(e,t){let n=this.v;if(e.e===`shot`){let t=this.u.get(e.id),r=e.q;n.sound(`s_`+r.k,r.x0,r.z0),t&&this.attack(t,r),this.shoot(t,r)}else if(e.e===`land`){let r=e.q,i=n.ter.at(r.x1,r.z1);if(!n.seesAt(r.x1,r.z1))return;if(r.k===`boulder`)n.fx.burst(`dust`,r.x1,i,r.z1,14,6,4,1.5,.8,3,.6),n.ter.paint(r.x1,r.z1,1.8,1,.9),n.sound(`i_boulder`,r.x1,r.z1),n.shake(r.x1,r.z1,.5);else if(r.spl&&r.dt!==`stone`){let e=r.k===`shot`?1.6:r.spl;r.k===`shot`?n.fx.burst(`dust`,r.x1,i,r.z1,12,8,4,1.1,.5,2.4,.5):(n.fx.boom(r.x1,i,r.z1,e),n.ter.paint(r.x1,r.z1,e*.62,6,.8)),n.sound(r.k===`shot`?`i_shot`:`i_boom`,r.x1,r.z1,Math.min(1.5,e/3)),n.shake(r.x1,r.z1,e/4)}else if(r.k===`missile`||r.k===`rocket`){let e=t.get(r.t),a=e&&e.fly?17:.8;n.fx.boom(r.x1,i+a,r.z1,1.7),n.sound(`i_boom`,r.x1,r.z1,.6)}}else if(e.e===`hit`){let t=this.u.get(e.id);if(t){t.melee=this.now,t.to=e.to;for(let e of t.men)!e.crew&&Math.random()<.8&&(e.at=this.now+Math.random()*.25,e.ad=t.d.dt===`ram`?1.6:l0(.85,1.1));t.vis&&n.sound(t.t===`ram`?`ram`:t.d.era<1?`club`:`clash`,t.x,t.z)}}else if(e.e===`hurt`){let t=this.u.get(e.id);t&&t.vis&&(t.hurt=this.now,dh[t.L.rig]&&e.dt!==`arrow`&&n.fx.burst(`spark`,t.x,n.ter.at(t.x,t.z)+1.4+t.fly*17,t.z,5,5,4,.4,.14,.05,.8))}else if(e.e===`die`){let r=this.u.get(e.id);if(r){if(n.seesAt(e.x,e.z)){for(let n of r.men)this.corpse(r,n,t.t,e.sx,e.sz);if(dh[r.L.rig]){let t=n.ter.at(e.x,e.z);z[e.t].era>=5?(n.fx.boom(e.x,t+1+(e.fly?16:0),e.z,3.4),n.ter.paint(e.x,e.z,2.6,6,.8),n.sound(`i_boom`,e.x,e.z,1.2)):(n.fx.burst(`dust`,e.x,t,e.z,14,4,3,1.6,.8,3,1),n.sound(`wood`,e.x,e.z))}else n.sound(`die`,e.x,e.z)}this.u.delete(e.id)}}}attack(e,t){let n=e.L.hold===`bo`,r=e.d.cd;for(let t of e.men)t.crew||(t.at=this.now+(n||e.d.men>1?Math.random()*.28:0),t.ad=Math.max(.35,Math.min(r*.96,n?1.5:e.L.hold===`gu`?1.1:dh[e.L.rig]?Math.max(.6,r*.9):1.15)))}shoot(e,t){let n=this.v,r=(t.t1-t.t0)/10,i=this.u.get(t.t),a=n.ter.at(t.x1,t.z1)+(i&&i.fly>.3?17:t.spl?.1:1.1),o=e?e.men.filter(e=>!e.crew):null,s=n.seesAt(t.x0,t.z0),c=n.seesAt(t.x1,t.z1);if(!s&&!c)return;let l=o&&o.length>1&&!e.L.hold0?o:[o&&o[0]];l.forEach((i,o)=>{let s=i?i.x:t.x0,c=i?i.z:t.z0,u=n.ter.at(s,c),d=e&&dh[e.L.rig],f=t.x1-s,p=t.z1-c,m=Math.hypot(f,p)||1,h=d?{tk5:3.1,mbt:4.4,spg:4.2,how:2.2,can:1.2,arm:1.4,ifv:2.4,flk:1.4}[e.t]||0:.9,g=t.k===`bomb`?0:f/m*h,_=t.k===`bomb`?0:p/m*h,v=e?e.fly>.3?e.d.hover?14.2:21:d?{trb:7,cat:2.6,mbt:1.5,tk5:1.6,spg:3,how:2.1,can:1.2,ifv:1.9,arm:1.75,flk:3,sam:3}[e.t]||1.6:e.L.rig===`rider`?2.3:e.t===`mgn`||e.L.hold0===`lz`?.9:1.6:n.w.get(t.s)?.w>3?5:6.4,y=s+g,b=u+v,x=c+_,S=(i?Math.max(0,i.at-this.now):Math.random()*.1)+({bo:.5,jv:.4}[e?.L.hold]||0)*(r>.35?1:.2),C=l.length>1?l0(-1.5,1.5):0,w=l.length>1?l0(-1.5,1.5):0;if(t.k===`ball`||t.k===`flak`){let i=e?.t===`msk`,o=n.time+S;if(n.fx.put(`flash`,y,b,x,0,0,0,.07,.9,.5,S),i||e&&e.d.era===4)for(let e=0;e<4;e++)n.fx.put(`white`,y+g*e*.3,b,x+_*e*.3,f/m*l0(1.5,4),l0(.1,.6),p/m*l0(1.5,4),l0(2.2,4),.35,2.3,S);n.marks.tracer(o,y,b,x,t.x1+C,a+l0(-.4,.6),t.z1+w,i?160:190,i?2:5,1,.8,.4),t.k===`flak`?n.fx.put(`dark`,t.x1+l0(-2,2),a+l0(-2,2),t.z1+l0(-2,2),0,.3,0,1.6,.5,1.8,r):(!t.miss||Math.random()<.5)&&n.fx.put(`dust`,t.x1+C,a-.8,t.z1+w,0,1,0,.6,.2,.9,S+m/190);return}(t.k===`shell`||t.k===`shot`)&&(n.fx.put(`flash`,y,b,x,0,0,0,.1,3,2),n.fx.burst(t.k===`shot`?`white`:`smoke`,y,b,x,8,3,1,2,.6,2.8,.3),n.fx.burst(`dust`,s,u,c,7,5,1,1.1,.6,2.4,1.4)),(t.k===`rocket`||t.k===`missile`)&&n.fx.burst(`white`,y-g,b,x-_,6,2,.5,1.4,.4,1.8,.2);let T=t.k===`shell`&&t.dt===`cannon`?.005:f0[t.k]||0;this.pj.push({k:t.k,x0:y,y0:b,z0:x,x1:t.x1+C,y1:a,z1:t.z1+w,t0:this.now+Math.min(S,r*.5),T:Math.max(.08,r-Math.min(S,r*.5)),a:T*m,hg:t.hg?t.t:0,sm:0})})}frame(e,t,n){this.now=n;let r=this.v,i=r.cam.dist<(r.q.detail?62:34),a=i?`u_`:`l_`,o=this.A.clips;for(let e of this.b.values())e.begin();for(let s of this.u.values()){let c=s.s;if(!c)continue;let l=s.px+(s.x-s.px)*t,u=s.pz+(s.z-s.pz)*t,d=s.pyaw+ri(s.yaw-s.pyaw)*t;if(s.cx=l,s.cz=u,!s.vis||!r.inView(l,u,6)){if(Math.hypot(l-s.men[0].x,u-s.men[0].z)>8)for(let e of s.men)e.x=l,e.z=u;continue}let f=s0(d),p=c0(d),m=r.col(s.p),h=s.d,g=n-s.melee<1.6?this.u.get(s.to):null,_=s.pfly+(s.fly-s.pfly)*t,v=0;for(let y of s.men){h.men;let b=(y.ox+y.ja)*1,x=(y.oz+y.jb)*1,S=l+p*b+f*x,C=u-f*b+p*x;if(g&&h.men>1&&g.men.length){let e=g.men[y.i%g.men.length];Math.hypot(e.x-y.x,e.z-y.z)>h.r+(s.L.rig===`rider`?1.5:.95)?(S=e.x-(e.x-S)*.28,C=e.z-(e.z-C)*.28):(S=y.x,C=y.z),y.face=Math.atan2(e.x-y.x,e.z-y.z)}else y.face=g&&h.men===1?Math.atan2(g.cx-y.x,g.cz-y.z):d;let w=S-y.x,T=C-y.z,E=Math.hypot(w,T);E>14&&(y.x=S,y.z=C,E=0);let ee=h.men===1&&!y.crew?1:1-Math.exp(-e*7),D=Math.min(1,(h.spd*1.9+1.5)*e/Math.max(E*ee,1e-5)),O=w*ee*D,te=T*ee*D;y.x+=O,y.z+=te;let ne=Math.hypot(O,te)/Math.max(e,.004);y.sp+=(ne-y.sp)*Math.min(1,e*9);let re=dh[y.rig],k=y.sp>(re?.15:.45)&&(c.mv||h.men>1||y.crew),A=re||h.men===1&&!y.crew&&!g?d:k&&y.sp>.8?Math.atan2(w,T):y.face;y.yaw+=ri(A-y.yaw)*(re?1:1-Math.exp(-e*9));let j=r.ter.at(y.x,y.z);j=Math.max(j,-.75);let ie=h.cls===`air`;if(ie){let t=(h.hover?15:21.5)*_;y.ay=y.ay===void 0?j:y.ay+(Math.max(j,0)-y.ay)*Math.min(1,e*1.2),j=(_>.05?y.ay:j+.05)+t}y.y=j;let M=o[y.rig],ae=y.hold,N,oe,P=null,se=!0,F=n-y.at;if(re)(N=F>=0&&F<y.ad&&M.att!==M.idle?`att`:k&&!ie?`walk`:`idle`)==`att`?oe=F/y.ad:N===`walk`?(y.ph+=y.sp*e/3.1,oe=y.ph):oe=n/M.idle.dur+y.v;else if(s.t===`wrk`){let t=c.ca>0&&(c.o.ret||c.mv),i=c.o.t;if(k)N=t?`carry`:`walk_no`,y.ph+=y.sp*e/1.9,oe=y.ph,t&&(P=o0[c.cr]||`t_sack`);else if(c.wk){let e=r.w.P[s.p].era,t=i===`gath`?c.o.k:-1;i===`gath`&&t===0?(N=`chop`,P=e<2?`t_hatchet`:`t_axe2`):i===`gath`&&t>=3?(N=`mine`,P=`t_pickaxe`):i===`gath`?N=`pick`:i===`farm`?(N=`hoe`,P=`t_hoe`):(N=`hammer`,P=e<5?`t_hammer`:`t_wrench`),oe=n/M[N].dur+y.v;let a=oe%1;y.wf!==void 0&&y.wf<.55&&a>=.55&&this.workFx(N,y,c),y.wf=a}else N=`idle_no`,oe=n/2.4+y.v}else if(F>=0&&F<y.ad&&!(k&&y.sp>2.2))N=`att_`+(y.i===0&&s.L.hold0?s.L.att:y.i&&s.L.hold0?`gu`:y.rig===`man`&&s.L.att||ae),M[N]||(N=`att_`+ae),oe=F/y.ad,se=!1,M[N]||(N=`idle_`+ae,se=!0);else if(k){let t=y.sp>4.1&&M[`run_`+ae];N=(t?`run_`:`walk_`)+ae,y.ph+=y.sp*e/(y.rig===`man`?t?3:1.95:5.6),oe=y.ph}else N=`idle_`+ae,oe=n/M[`idle_`+ae].dur+y.v;let ce=M[N];y.c!==N&&(y.pr=y.f,y.c=N,y.bl=+!y.pr);let le=se?(oe-Math.floor(oe))*ce.n:Math.min(.999,oe)*ce.n,ue=ce.row+Math.floor(le);y.f=ue;let de=ue,fe=ue+1,pe=le-Math.floor(le);y.bl<1&&(y.bl=Math.min(1,y.bl+e*6),de=y.pr,fe=ue,pe=y.bl);let me=0,he=0,ge=0;if(re){if(ge=h.turret?s.pty+ri(s.ty-s.pty)*t-d:0,ie){let t=ri(s.yaw-s.pyaw)*10;s.roll+=(Math.max(-1,Math.min(1,t*(h.hover?.25:.75)))-s.roll)*Math.min(1,e*4),he=-s.roll*+(_>.5),me=h.hover?Math.min(.22,y.sp*.018):0,j+=h.hover?s0(n*1.3+y.v*9)*.25:0,c.hp<h.hp*.45&&Math.random()<e*14&&r.fx.put(`dark`,y.x,j,y.z,0,.5,0,1.6,.4,1.8)}else{let t=s0(y.yaw),n=c0(y.yaw),i=Math.atan2(r.ter.at(y.x-t*1.7,y.z-n*1.7)-r.ter.at(y.x+t*1.7,y.z+n*1.7),3.4),a=Math.atan2(r.ter.at(y.x+n*1.7,y.z-t*1.7)-r.ter.at(y.x-n*1.7,y.z+t*1.7),3.4);y.tp=(y.tp||0)+(i-(y.tp||0))*Math.min(1,e*8),y.tr=(y.tr||0)+(a-(y.tr||0))*Math.min(1,e*8),me=y.tp,he=y.tr,k&&y.sp>2&&Math.random()<e*9&&r.fx.put(`dust`,y.x-t*2,j+.2,y.z-n*2,0,.5,0,1.5,.5,2.2),k&&h.era>=5&&Math.random()<e*5&&r.fx.put(`smoke`,y.x-t*2,j+1,y.z-n*2,0,.6,0,1.2,.2,1)}}else y.sp>3&&y.rig!==`man`&&Math.random()<e*5&&r.fx.put(`dust`,y.x,j+.1,y.z,0,.6,0,1.2,.4,1.7);let _e=y.crew?1.18:s.L.scale*(h.men>1?.96+y.v*.08:1);this.batch(a+y.m,y.rig).add(y.x,j,y.z,y.yaw,de,fe,pe,ge,_e,me,he,m,1,h.cls!==`air`&&re?Math.max(0,.3-c.hp/h.hp)*.9:0,1,y.v),P&&i&&this.batch(`u_`+P,`man`).add(y.x,j,y.z,y.yaw,de,fe,pe,0,_e,0,0,m,1,0,1,0),v=Math.max(v,j),re&&!ie&&c.hp<h.hp*.35&&h.era>=5&&Math.random()<e*6&&r.fx.put(`dark`,y.x,j+1.8,y.z,0,1,0,1.8,.4,1.9)}s.top=v}this.corpses(e,a),this.flight(e),r.deerOn!==0&&this.herd(n,a);for(let e of this.b.values())e.end()}workFx(e,t,n){let r=this.v,i=t.x+s0(t.yaw)*1.1,a=t.z+c0(t.yaw)*1.1,o=r.ter.at(i,a);e===`chop`?(r.fx.burst(`dust`,i,o+1,a,2,1.4,1,.6,.08,.3,.1),r.sound(`chop`,i,a)):e===`mine`?(r.fx.burst(`dust`,i,o+.4,a,3,1.5,1.2,.8,.12,.5,.2),r.fx.burst(`spark`,i,o+.5,a,2,2.5,2,.25,.06,.02,.1),r.sound(`mine`,i,a)):e===`hammer`?r.sound(`hammer`,i,a):e===`hoe`&&Math.random()<.5&&r.fx.burst(`dust`,i,o+.1,a,2,.7,.6,.7,.1,.4,.1)}corpses(e,t){let n=this.v,r=this.A.clips;for(let i of this.dead){let a=this.now-i.t0,o=0,s=i.y;if(i.mach){if(i.air){i.vy-=11*e,i.y+=i.vy*e,i.roll+=e*1.1,i.x+=s0(i.yaw)*9*e,i.z+=c0(i.yaw)*9*e;let t=n.ter.at(i.x,i.z);i.y<t+.4&&(i.air=0,i.y=t-.3,n.fx.boom(i.x,t,i.z,3.5),n.ter.paint(i.x,i.z,3,6,.9),n.sound(`i_boom`,i.x,i.z,1.2)),s=i.y,Math.random()<e*25&&n.fx.put(`dark`,i.x,s,i.z,0,0,0,1.8,.6,2.4)}else a<16&&Math.random()<e*7&&(n.fx.put(`dark`,i.x+l0(-.5,.5),s+1.2,i.z+l0(-.5,.5),0,1.6,0,2.4,.5,2.6),a<9&&n.fx.put(`fire`,i.x+l0(-.6,.6),s+.9,i.z+l0(-.6,.6),0,1.2,0,.5,.5,1));if(o=Math.max(0,a-20)*.25,a>27&&(i.s=1),!n.inView(i.x,i.z,5))continue;let c=r[i.rig].idle;this.batch(t+i.m,i.rig).add(i.x,s-o,i.z,i.yaw,c.row,c.row,0,i.ty+.5,i.sc,.05,i.air?i.roll:.06,i.team,1,Math.min(1,a*1.5+.2),0,i.v);continue}let c=r[i.rig][i.die]||r.man.die1,l=Math.min(.999,a/c.dur)*c.n,u=Math.floor(l);o=Math.max(0,a-15)*.07,a>21&&(i.s=1),n.inView(i.x,i.z,4)&&this.batch(t+i.m,i.rig).add(i.x,s-o+.03,i.z,i.yaw,c.row+u,c.row+u+1,l-u,0,i.sc,0,0,i.team,1,0,0,i.v)}this.dead=this.dead.filter(e=>!e.s)}flight(e){let t=this.v,n={arrow:`p_arrow`,bolt:`p_arrow`,jav:`p_jav`,boulder:`p_boulder`,grenade:`p_shot`,shot:`p_shot`,shell:`p_shell`,rocket:`p_missile`,missile:`p_missile`,bomb:`p_bomb`};for(let r of this.pj){let i=(this.now-r.t0)/r.T;if(i<0)continue;if(i>=1){r.s=1;continue}if(r.hg){let e=this.u.get(r.hg);e&&e.cx!==void 0&&(r.x1=e.cx,r.z1=e.cz,r.y1=t.ter.at(e.cx,e.cz)+1.2+e.fly*15)}let a=e=>[r.x0+(r.x1-r.x0)*e,r.y0+(r.y1-r.y0)*(r.k===`bomb`?e*e:e)+r.a*4*e*(1-e),r.z0+(r.z1-r.z0)*e],o=a(i),s=a(Math.min(1,i+.03)),c=s[0]-o[0],l=s[1]-o[1],u=s[2]-o[2];(r.k===`missile`||r.k===`rocket`)&&Math.random()<e*70&&t.fx.put(`white`,...o,0,0,0,1.3,.18,.9),this.batch(`u_`+n[r.k],``).add(o[0],o[1],o[2],Math.atan2(c,u),1,1,1,0,r.k===`bolt`?.8:1,r.k===`boulder`?this.now*6:-Math.atan2(l,Math.hypot(c,u)),0,0,1,0,1,0)}this.pj=this.pj.filter(e=>!e.s)}herd(e,t){let n=this.v,r=this.A.clips.deer;for(let i of n.deer){if(i.a<=0)continue;let a=i.x*2+1,o=i.y*2+1;if(!n.inView(a,o,6)||!n.w.vis[n.team][i.y*n.w.N+i.x])continue;let s=i.v*.37,c=e=>[a+s0(e*.11+s)*1.7+s0(e*.05+s*3)*1.1,o+c0(e*.09+s*2)*1.7],l=c(e),u=c(e+.6),d=Math.hypot(u[0]-l[0],u[1]-l[1])/.6>.13,f=d?r.walk:r.idle,p=((d?e*.55:e/r.idle.dur)+s)%1*f.n,m=Math.floor(p);this.batch(t+`deer`,`deer`).add(l[0],n.ter.at(...l),l[1],Math.atan2(u[0]-l[0],u[1]-l[1]),f.row+m,f.row+m+1,p-m,0,.78,0,0,0,1,0,1,0)}}},m0=(e,t)=>e+Math.random()*(t-e),h0=class{constructor(e){this.v=e,this.A=e.A,this.b=new Map,this.known=new Map,this.rub=[],this.ghosts=new Map,this.acc=0}batch(e){let t=this.b.get(e);return t||(t=new og(this.A,this.A.models[e],{normals:this.v.q.normals},8),this.b.set(e,t),this.v.scene.add(t.mesh)),t}key(e,t){let n=ar[t];for(;n<4;n++)if(this.A.models[`b_${e}${n}`])return`b_${e}${n}`;for(n=ar[t];n>=0;n--)if(this.A.models[`b_${e}${n}`])return`b_${e}${n}`;return`b_hse0`}yaw(e){return e.t===`hse`||e.t===`sto`?[0,0,Math.PI/2,-Math.PI/2][Math.floor(si(e.tx,e.tz,3)*4)]:e.t===`twr`||e.t===`oil`?0:e.r?Math.PI/2:0}tick(e){let t=this.v,n=t.team,r=this.known,i=new Set;for(let a of e.list){if(a.k!==`b`||a.hp<=0)continue;i.add(a.id);let o=e.P[a.p].team===n||t.reveal||e.visB(n,a),s=r.get(a.id);if(!o)continue;if(!s){s={id:a.id,t:a.t,tx:a.tx,tz:a.tz,w:a.w,h:a.h,x:a.x,z:a.z,p:a.p,r:a.r,y:0,yaw:this.yaw(a),sm:Math.random()},r.set(a.id,s);let e=B[a.t];s.y=e.wall?t.ter.at(a.x,a.z)-.15:t.ter.level(a.tx,a.tz,a.w,a.h),e.wall?t.ter.paint(a.x,a.z,2,7,.6):t.ter.paint(a.x,a.z,Math.max(a.w,a.h)+(e.flat?.3:2.2),e.flat?5:7,e.flat?1:.8,1)}let c=e.P[a.p];s.era!==void 0&&s.era!==c.era&&ar[s.era]!==ar[c.era]&&t.fx.burst(`dust`,a.x,s.y+1,a.z,26,a.w,3,2,1,4,a.w*.8),s.era=c.era,s.pr=a.pr,s.f=a.hp/e.bmax(a),s.ok=a.pr<1?Math.min(1,s.f/Math.max(.02,a.pr)):s.f,s.busy=a.q.length>0,s.cd=a.cd}for(let[a,o]of r)if(!i.has(a)){let i=Math.min(e.N-1,o.tz+(o.h>>1))*e.N+o.tx+(o.w>>1);(t.reveal||e.P[o.p].team===n||e.vis[n][i]===2)&&r.delete(a)}}raze(e){let t=this.v;if(!t.seesAt(e.x,e.z))return;let n=this.known.get(e.id),r=n?n.y:t.ter.at(e.x,e.z),i=Math.max(e.w,e.h),a=B[e.t];a.flat||(this.rub.push({x:e.x,y:r,z:e.z,w:e.w*2,h:e.h*2,t0:t.now,key:n?this.key(e.t,e.era):null,yaw:n?n.yaw:0,team:t.col(e.p),pr:e.pr,top:this.A.models[this.key(e.t,e.era)].hi[1],wall:!!a.wall}),t.fx.burst(`dust`,e.x,r+.5,e.z,Math.min(50,8+i*5),i*1.2,4,3.2,1.2,4.5,i*.9),t.fx.burst(`dark`,e.x,r+1,e.z,Math.min(20,i*2),i*.6,4,3.4,1.2,4,i*.6),t.sound(a.wall?`i_boulder`:`crash`,e.x,e.z),t.shake(e.x,e.z,a.wall?.2:.7),t.ter.paint(e.x,e.z,i,6,.45,1)),this.known.delete(e.id)}frame(e,t){let n=this.v,r=n.w;n.night;for(let e of this.b.values())e.begin();this.acc+=e;for(let i of this.known.values()){let a=B[i.t],o=Math.max(i.w,i.h)*1.5;if(!n.inView(i.x,i.z,o+6))continue;let s=this.key(i.t,i.era),c=n.col(i.p),l=Math.max(0,Math.min(1,(.62-i.ok)*1.5)),u=this.A.models[s],d=1;if(a.flat){let e=(t/90+i.sm)%1;d=i.pr<1?.1:e<.78?.18+e*1.05:Math.max(.12,1-(e-.78)*5)}if(i.t===`wal`){let e=s.slice(-1);this.batch(s).add(i.x,i.y,i.z,0,1,1,1,0,1,0,0,c,i.pr,l,1,0);let t=r.N,n=(e,n)=>{let a=r.bldAt[(i.tz+n)*t+i.tx+e],o=a&&r.E.get(a);return o&&(o.t===`wal`||o.t===`gat`)&&r.P[o.p].team===r.P[i.p].team?o:null};for(let[t,r,a]of[[0,1,0],[1,0,Math.PI/2],[0,-1,Math.PI],[-1,0,-Math.PI/2]]){let o=n(t,r);o&&(o.t===`gat`||t+r>0)&&this.batch(`b_arm`+e).add(i.x,i.y,i.z,a,1,1,o.t===`gat`?.8:1,0,1,0,0,c,Math.min(i.pr,o.pr),l,1,0)}}else{if(this.batch(s).add(i.x,i.y-(a.flat?(1-i.pr)*.24:0),i.z,i.yaw,1,1,1,0,1,0,0,c,a.flat?1:i.pr,l,d,i.sm),i.pr<1&&!a.flat){let t=Math.max(2,Math.min(9,u.hi[1]*.8));this.batch(`x_scaf`).add(i.x,i.y,i.z,i.yaw,i.w*2-.3,t*Math.min(1,.25+i.pr*1.3),i.h*2-.3,0,1,0,0,0,1,0,1,0),Math.random()<e*2&&n.fx.put(`dust`,i.x+m0(-i.w,i.w),i.y+.3,i.z+m0(-i.h,i.h),0,.7,0,1.6,.5,2)}if(i.pr>=1){for(let t of u.pts){let r=Math.sin(i.yaw),a=Math.cos(i.yaw),o=i.x+a*t[1]+r*t[3],s=i.y+t[2],c=i.z-r*t[1]+a*t[3];if(t[0]===`smoke`){let t=i.t===`stb`||i.t===`sge`;Math.random()<e*(t?i.busy?8:1.4:1.6)&&n.fx.put(t?`dark`:`smoke`,o,s,c,m0(-.2,.2),t?1.8:1,m0(-.2,.2),t?5:3.6,.3,t?3.4:1.9)}else(t[0]===`fire`||t[0]===`flare`)&&(Math.random()<e*9&&n.fx.put(`fire`,o,s,c,0,1.3,0,.55,.55,.25),Math.random()<e*1.4&&n.fx.put(`smoke`,o,s+.7,c,0,1,0,2.6,.25,1.4))}if(i.f<.55&&!a.flat&&!a.wall){let t=(.55-i.f)*22*Math.min(2,i.w/5);if(Math.random()<e*t){let e=i.x+m0(-.8,.8)*i.w,t=i.z+m0(-.8,.8)*i.h,r=i.y+m0(.2,.75)*u.hi[1];n.fx.put(`dark`,e,r,t,0,1.6,0,3,.7,3.4),i.f<.4&&(n.fx.put(`fire`,e,r,t,0,1.8,0,.8,.9,1.7),n.fx.put(`fire`,e+.4,r-.4,t,0,1.5,0,.7,.7,1.4))}}}}}for(let r of this.rub){let i=t-r.t0;if(!n.inView(r.x,r.z,r.w)){i>75&&(r.s=1);continue}if(i<2.2&&r.key){let e=i/2.2;this.batch(r.key).add(r.x,r.y-e*e*r.top*.85,r.z,r.yaw,1,1,1,0,1,Math.sin(i*3)*.03*e,.09*e,r.team,r.pr,.75,1,0)}let a=Math.max(0,i-65)*.1;r.wall||this.batch(`x_rubble`).add(r.x,r.y-.1-a,r.z,0,r.w*.95,Math.min(1,.3+i*.4)*Math.min(13,r.w*.9),r.h*.95,0,1,0,0,0,1,.3,1,0),i<25&&Math.random()<e*2.5&&n.fx.put(`dark`,r.x+m0(-.4,.4)*r.w,r.y+.6,r.z+m0(-.4,.4)*r.h,0,1,0,3,.5,2.6),i>75&&(r.s=1)}this.rub=this.rub.filter(e=>!e.s);for(let e of this.b.values())e.end()}plan(e,t,n){for(let e of this.ghosts.values())e.begin();if(e){let r=this.key(e,t);for(let e of[!0,!1]){let t=r+e,i=this.ghosts.get(t);if(!i&&n.some(t=>t[4]===e)&&(i=new og(this.A,this.A.models[r],{ghost:!0,normals:!1},8),i.mat.userData.own.uGhost.value.set(e?.1:.8,e?.55:.05,e?.2:.03,1),this.ghosts.set(t,i),this.v.scene.add(i.mesh),i.mesh.renderOrder=4),i)for(let t of n)t[4]===e&&i.add(t[0],t[2],t[1],t[3],1,1,1,0,1,0,0,this.v.col(this.v.me),1,0,.6,0)}}for(let e of this.ghosts.values())e.end()}},g0=class{constructor(e){this.v=e,this.b={};let t=e.w;for(let t of[`stone0`,`stone1`,`metal0`,`metal1`,`berry`,`oilpool`,`stump`,`rock`])this.b[t]=new og(e.A,e.A.models[`x_`+t],{normals:e.q.normals},64),e.scene.add(this.b[t].mesh);this.stumps=[],this.scatter=[];let n=t.map.seed,r=t.N;for(let e=3;e<r-3;e+=2)for(let i=3;i<r-3;i+=2)si(i,e,n+77)<.012&&!t.block[e*r+i]&&t.height(i*2,e*2)>.2&&this.scatter.push([i*2+1,e*2+1,.18+si(i,e,78)*.42,si(i,e,79)*6]);this.build()}build(){let e=this.v.w,t=this.v.ter;for(let e of Object.values(this.b))e.begin();let n=(e,n,r,i,a,o=0)=>this.b[e].add(n,t.at(n,r)+o,r,a,1,1,1,0,i,0,0,0,1,0,1,0);for(let t of e.nodes){if(t.a<=0||t.k===0||t.k===2)continue;let r=t.x*2+1,i=t.y*2+1,a=t.v*.01,o=.82+t.v%40/100;t.k===5?e.bldAt[t.y*e.N+t.x]||n(`oilpool`,r,i,1.25,a):n(t.k===1?`berry`:t.k===3?t.v%2?`stone0`:`stone1`:t.v%2?`metal0`:`metal1`,r,i,o*(t.k===1?.95:.9*(.55+.45*Math.min(1,t.a/400))),a)}for(let e of this.stumps)n(`stump`,e[0],e[1],.8,e[0]);for(let e of this.scatter)n(`rock`,e[0],e[1],e[2],e[3],-.1);for(let e of Object.values(this.b))e.end()}},_0=class{constructor(e){this.w=e;let t=e.N*e.N;this.g=new Float64Array(t),this.from=new Int32Array(t),this.mark=new Int32Array(t),this.done=new Int32Array(t),this.stamp=0,this.hk=new Float64Array(t*4),this.hv=new Int32Array(t*4),this.hn=0,this.spent=0}push(e,t){let{hk:n,hv:r}=this,i=this.hn++;for(;i>0;){let t=i-1>>1;if(n[t]<=e)break;n[i]=n[t],r[i]=r[t],i=t}n[i]=e,r[i]=t}pop(){let{hk:e,hv:t}=this,n=t[0],r=--this.hn,i=e[r],a=t[r],o=0;for(;;){let n=o*2+1;if(n>=r||(n+1<r&&e[n+1]<e[n]&&n++,e[n]>=i))break;e[o]=e[n],t[o]=t[n],o=n}return e[o]=i,t[o]=a,n}find(e,t,n,r,i,a,o=14e3){let{w:s,g:c,from:l,mark:u,done:d}=this,f=s.N,p=s.cost,m=++this.stamp;this.hn=0;let h=e=>{let a=e%f,o=(e-a)/f,s=a<t?t-a:a>r?a-r:0,c=o<n?n-o:o>i?o-i:0;return s>c?s+c*.41421356:c+s*.41421356},g=e,_=h(e),v=0;for(c[e]=0,l[e]=-1,u[e]=m,this.push(_,e);this.hn&&v<o;){let e=this.pop();if(d[e]===m)continue;d[e]=m,v++;let t=h(e);if(t<_&&(_=t,g=e),t===0){g=e;break}let n=e%f,r=(e-n)/f;for(let t=0;t<8;t++){let i=ev[t],o=tv[t],g=n+i,_=r+o;if(g<0||_<0||g>=f||_>=f)continue;let v=_*f+g;if(d[v]===m||!s.pass(v,a)||t>3&&(!s.pass(r*f+g,a)||!s.pass(_*f+n,a)))continue;let y=c[e]+(t>3?1.41421356:1)*(p[e]+p[v])*.5;u[v]===m&&y>=c[v]||(u[v]=m,c[v]=y,l[v]=e,this.push(y+h(v),v))}}this.spent+=v;let y=[];for(let e=g;e>=0;e=l[e])y.push(e);return y.reverse(),y}field(e,t,n){let{w:r,g:i,from:a,mark:o,done:s}=this,c=r.N,l=r.cost,u=++this.stamp;this.hn=0;let d=new Set(t);for(i[e]=0,a[e]=-1,o[e]=u,this.push(0,e);this.hn&&d.size;){let e=this.pop();if(s[e]===u)continue;s[e]=u,d.delete(e);let t=e%c,f=(e-t)/c;for(let d=0;d<8;d++){let p=t+ev[d],m=f+tv[d];if(p<0||m<0||p>=c||m>=c)continue;let h=m*c+p;if(s[h]===u||!r.pass(h,n)||d>3&&(!r.pass(f*c+p,n)||!r.pass(m*c+t,n)))continue;let g=i[e]+(d>3?1.41421356:1)*(l[e]+l[h])*.5;o[h]===u&&g>=i[h]||(o[h]=u,i[h]=g,a[h]=e,this.push(g,h))}}return e=>{if(o[e]!==u)return null;let t=[];for(;e>=0;e=a[e])t.push(e);return t}}pull(e,t){let n=this.w.N,r=[],i=0;for(;i<e.length-1;){let a=Math.min(e.length-1,i+24);for(;a>i+1&&!this.w.clear(e[i]%n,e[i]/n|0,e[a]%n,e[a]/n|0,t);)a=a-i>6?a-3:a-1;a<=i&&(a=i+1),r.push(e[a]%n*2+1,(e[a]/n|0)*2+1),i=a}return r}},ev=[1,-1,0,0,1,1,-1,-1],tv=[0,0,1,-1,1,-1,1,-1],nv=[18,29,37,43,47,50,50],rv=[10,17,26,36,46,56,64],iv=[720,460,300],av=[[.52,.36,.04,.08,0],[.46,.3,.09,.15,0],[.42,.26,.1,.22,0],[.4,.23,.1,.27,0],[.4,.2,.09,.31,0],[.38,.17,.1,.35,0],[.38,.15,.08,.39,0]],ov={inf:[1,1,1.1,1.1,.9,.7,0],rng:[1,1.2,1.2,1.2,1.7,1.5,1.6],spr:[0,.5,.6,.6,.3,.5,.6],cav:[0,.7,1,1.2,1.1,.6,.9],tnk:[0,0,0,0,0,1.3,1.6],sge:[0,0,.35,.4,.6,.5,.5],ram:[0,.3,.2,0,0,0,0],sup:[0,.15,.2,.2,.2,.25,.25],aa:[0,0,0,0,0,.1,.1],air:[0,0,0,0,0,.5,.5],hel:[0,0,0,0,0,0,.7]};function sv(e,t){let n=t.ai,r=e.N,i=t.team,a=n.lvl,o=e.t/10;e.map.starts[t.i],n.n++;let s=[],c=[],l=[],u=[],d=null,f=0,p=1e9,m={},h={},g={},_={};for(let n of e.list)if(!(n.hp<=0)){if(n.p===t.i){if(n.k===`b`){l.push(n),m[n.t]=(m[n.t]||0)+1,n.pr>=1&&(h[n.t]=(h[n.t]||0)+1);for(let e of n.q)if(e.k===`u`){let t=z[e.id].line;_[t]=(_[t]||0)+1}}else if(n.t===`wrk`)s.push(n);else if(n.t===`sct`)u.push(n);else{c.push(n);let e=z[n.t].line;_[e]=(_[e]||0)+1}}else if(e.P[n.p].team!==i&&n.k===`u`&&e.seen(i,n.x,n.z)){let e=z[n.t].cls;e!==`wrk`&&(g[e]=(g[e]||0)+1)}}if(!l.length)return;let v=l.filter(e=>e.t===`tc`&&e.pr>=1),y=v[0]||l[0];n.seen||={};for(let e in g)n.seen[e]=Math.max(n.seen[e]||0,g[e]);if(n.n%20==0)for(let e in n.seen)n.seen[e]*=.9;for(let t of e.list)if(t.k===`u`&&t.hp>0&&e.P[t.p].team!==i&&t.t!==`sct`&&t.t!==`wrk`&&e.seen(i,t.x,t.z)){let n=1e9;for(let r of l)r.t!==`wal`&&(n=Math.min(n,e.gapB(t.x,t.z,r)));n<26&&(f+=z[t.t].pop,n<p&&(p=n,d=t))}let b=t.res,x=e.set.pop||120,S=Math.min(Math.round(nv[t.era]*[.7,1,1.12][a]),Math.floor(x*.48)),C=n=>e.apply({p:t.i,...n}),w=pr[t.era+1],T=w&&e.eraHave(t)>=e.eraNeed(t)&&s.length>=S*.7,E=l.some(e=>e.q.some(e=>e.k===`e`));n.sv=!T||E?0:(n.sv||0)+1;let ee=T&&!E&&!d&&n.sv%150<125?w.cost:null,D=(e,t=1)=>{for(let n=0;n<5;n++)if(e[n]&&b[n]<e[n]*t+(ee?ee[n]*(a===0?.6:1):0))return!1;return!0};if(T&&!E&&v.length&&C({c:`train`,id:v[0].id,k:`e`}),s.length+l.reduce((e,t)=>e+t.q.filter(e=>e.id===`wrk`).length,0)<S)for(let e of v)e.q.length<2&&b[0]>=50&&C({c:`train`,id:e.id,k:`u`,t:`wrk`});let O=s.filter(e=>e.o.t===`build`).length,te=(e,t,n)=>s.filter(e=>!e.gar&&e.o.t!==`build`).sort((e,r)=>V(e.x-t,e.z-n)-V(r.x-t,r.z-n)||e.id-r.id).slice(0,e).map(e=>e.id),ne=!1,re=(n,r,i,a,o,s=2,c=1)=>{if(ne||e.bEra(n)>t.era||!e.can(t,B[n].cost))return!1;let l=function(e,t,n,r,i,a,o,s){let[c,l]=e.size(n,0),u=e.N;r-=c>>1,i-=l>>1;let d=e.rng.int(8);for(let f=a;f<=o;f+=f<6?1:2){let a=Math.max(1,Math.round(f*2.6));for(let o=0;o<a;o++){let p=(o+d/8)/a*fi,m=r+Math.round(ti(p)*f),h=i+Math.round(ui(p)*f);if(!e.canPlace(n,m,h,0,t.i))continue;let g=!0;for(let t=h-s;t<h+l+s&&g;t++)for(let n=m-s;n<m+c+s;n++){let r=t*u+n;if(e.bldAt[r]||s&&e.nodeAt[r]>=0&&e.nodes[e.nodeAt[r]].k){g=!1;break}}if(g&&s){let t=0;for(let n=h-2;n<h+l+2;n++)for(let r=m-2;r<m+c+2;r++)e.block[n*u+r]&&t++;t>(c+l)*1.3&&(g=!1)}if(g)return[m,h]}}return null}(e,t,n,r,i,a,o,c);if(!l)return!1;let u=te(s,(l[0]+2)*2,(l[1]+2)*2);return u.length?(C({c:`place`,t:n,at:[[l[0],l[1],0]],ids:u}),ne=!0,!0):!1},k=Math.floor(y.x/2),A=Math.floor(y.z/2),j=r/2-k,ie=r/2-A,M=V(j,ie)||1,ae=j/M,N=ie/M;!v.length&&!m.tc&&re(`tc`,k,A,0,20,8);for(let e of l)if(e.pr<1&&!s.some(t=>t.o.t===`build`&&t.o.id===e.id)){let t=te(e.t===`tc`?6:2,e.x,e.z);t.length&&O<s.length*.4&&C({c:`work`,id:e.id,ids:t})}let oe=[0,0,0,0,0],P=[[],[],[],[],[]],se=[];for(let t of s)if(!t.gar){if(t.o.t===`gath`){let n=mr[e.nodes[t.o.n].k].r;oe[n]++,P[n].push(t)}else t.o.t===`farm`?(oe[0]++,P[0].push(t)):t.o.t===`idle`&&se.push(t)}let F=w?w.cost.map((e,t)=>Math.max(e,[250,250,120,150,0][t])):[700,500,250,700,300],ce=av[t.era].map((e,t)=>e*hr(1+(F[t]-b[t])/F[t]*.8,.25,1.8));ce[4]=0,t.era===0&&o<150&&(ce=[.62,.38,0,0,0]);let le=ce.reduce((e,t)=>e+t,0),ue=ce.map(e=>e/le*(s.length-O)),de=n=>{let r=0,i=-1e9;for(let e=0;e<4;e++){let t=ue[e]-oe[e];t>i&&(i=t,r=e)}for(let i of[r,1,0,3,2])if(uv(e,t,n,i,y,C,re))return oe[i]++,!0;return!1};for(let e=0;e<Math.min(6,se.length);e++)de(se[(e+n.n*5)%se.length]);if(n.n%6==0&&!se.length){let n=0,r=0,i=-1e9,o=-1e9;for(let e=0;e<4;e++){let t=ue[e]-oe[e];t>o&&(o=t,r=e),-t>i&&(i=-t,n=e)}if(o>1.5&&i>1.5)for(let i of P[n].filter(e=>!e.ca).slice(0,a+1))uv(e,t,i,r,y,C,re)}let fe=l.filter(e=>e.t===`hse`&&e.pr<1).length;t.cap<x&&t.cap+fe*10-t.pop<7+t.era*3&&fe<2&&re(`hse`,k-Math.round(ae*8),A-Math.round(N*8),4,24,2);let pe=(m.frm||0)*3,me=P[0].filter(e=>e.o.t===`farm`).length,he=n.wild??1;if(!ne&&(!he||t.era>0)&&pe<ue[0]-(he?6:0)&&(m.frm||0)*3<S*.6&&l.filter(e=>e.t===`frm`&&e.pr<1).length<2&&(!ee||me>=pe)){let e=l.filter(e=>B[e.t].drop&&e.pr>=1),t=e[(m.frm||0)%e.length]||y;re(`frm`,Math.floor(t.x/2),Math.floor(t.z/2),3,20,1,0)}let ge=[[`bar`,1,o>45&&s.length>8],[`sto`,1,o>30],[`stb`,1,t.era>=1],[`twr`,1,t.era>=1&&o>200],[`sge`,1,t.era>=1&&s.length>15],[`acd`,1,t.era>=1&&s.length>16],[`mkt`,1,t.era>=1&&s.length>17],[`bar`,2,t.era>=2&&s.length>26],[`twr`,3,t.era>=2&&a>0],[`air`,1,t.era>=5],[`stb`,2,t.era>=3&&s.length>30],[`tc`,2,t.era>=2&&a>0&&s.length>26],[`bar`,3,t.era>=4&&a>1],[`twr`,5,t.era>=4&&a>0]];if(!ne&&(n.n%3==0||t.era===0))for(let[n,r,i]of ge){if(!i||(m[n]||0)>=r)continue;if(!((m[n]||0)===0&&e.eraHave(t)<e.eraNeed(t))&&!D(B[n].cost))break;let a=n===`twr`?15:n===`bar`||n===`stb`||n===`sge`?11:n===`tc`?24:-6;re(n,k+Math.round(ae*a)+(n===`twr`?e.rng.int(13)-6:0),A+Math.round(N*a)+(n===`twr`?e.rng.int(13)-6:0),0,n===`tc`?30:22,n===`tc`?5:3);break}if(t.era>=5&&!ne&&(m.oil||0)<3&&e.can(t,B.oil.cost)){let n=null,a=52;for(let t of e.nodes)if(t.k===5&&!e.bldAt[t.y*r+t.x]&&e.vis[i][t.y*r+t.x]){let e=V(t.x-k,t.y-A);e<a&&(a=e,n=t)}if(n){for(let[r,i]of[[1,1],[0,1],[2,1],[1,0],[1,2],[0,0],[2,2],[0,2],[2,0]])if(e.canPlace(`oil`,n.x-r,n.y-i,0,t.i)){C({c:`place`,t:`oil`,at:[[n.x-r,n.y-i,0]],ids:te(3,n.x*2,n.y*2)}),ne=!0;break}}}if(t.era>=1&&h.mkt&&n.n%4==0){let e=0,n=0,r=t.era>=5?5:4;for(let t=0;t<r;t++){let r=b[t]/F[t];F[t]&&r>b[e]/(F[e]||1)&&(e=t),F[t]&&r<b[n]/(F[n]||1)&&(n=t)}e!==n&&b[e]>F[e]*(T?1.25:1.6)+200&&b[n]<F[n]*(T?1:.6)&&C({c:`trade`,a:e,b:n})}if(n.n%5==0){for(let r of l)if(r.pr>=1&&!r.q.length&&(r.t===`sto`||r.t===`acd`||r.t===`tc`&&s.length>=S*.8)){let i=0;for(let a of Object.values(ai))if(a.at===r.t&&!e.deny(r,`t`,a.id)&&(a.at===`sto`?e.can(t,a.cost)&&(!ee||n.sv<40):D(a.cost,1.5))){C({c:`train`,id:r.id,k:`t`,t:a.id}),i=1;break}if(i)break}}let _e=c.reduce((e,t)=>e+z[t.t].pop,0),et=n.seen,tt=(et.veh||0)+(et.tnk||0)*1.6,nt=x-t.pop>2&&t.pop-s.length<x-S,rt=!!d||_e<(ee?3+t.era*2:4+t.era*3);if(nt&&(s.length>9||d))for(let n of l){if(n.pr<1||!B[n.t].prod||n.q.length>=(a?2:1))continue;let r=null,i=0;for(let a of B[n.t].lines){let n=lr(a,t.era);if(!n||!ov[a])continue;let o=ov[a][t.era];a===`spr`&&(o*=1+Math.min(2,((et.cav||0)*.5+tt*.8)/4)),a===`aa`&&(o*=1+(et.air||0)*5),a===`tnk`&&(o*=1+tt*.1),a===`sup`&&(_.sup||0)>=1+(_e>30)&&(o=0),a===`air`&&e.planeRoom(t)<1&&(o=0),(o/=(_[a]||0)+1)>i&&(rt?e.can(t,n.cost):D(n.cost,1.1))&&(i=o,r=n)}r&&C({c:`train`,id:n.id,k:`u`,t:r.id})}let it=y.x+ae*26,at=y.z+N*26;for(let e of l)B[e.t].prod&&e.pr>=1&&!e.ral&&C({c:`rally`,ids:[e.id],x:it,z:at});for(let t of u)if(t.o.t===`idle`){let a=e.P.filter(e=>e.alive&&e.team!==i),o,s;if(n.n<400&&a.length&&e.rng.next()<.3){let t=e.map.starts[a[e.rng.int(a.length)].i];o=t[0]*2+e.rng.range(-50,50),s=t[1]*2+e.rng.range(-50,50)}else for(let t=0;t<8&&(o=e.rng.range(10,r*2-10),s=e.rng.range(10,r*2-10),e.vis[i][e.tile(o,s)]);t++);C({c:`move`,ids:[t.id],x:o,z:s})}let ot=c.filter(e=>!e.gar&&e.rt<=0),st=e=>e.map(e=>e.id);if(d){let t=ot.filter(e=>n.mode!==`atk`||V(e.x-d.x,e.z-d.z)<70).filter(e=>e.o.t===`idle`||e.o.t===`move`&&!e.tg);t.length&&C({c:`amove`,ids:st(t),x:d.x,z:d.z}),a>0&&f>6&&_e<f*.4&&!n.bell&&y.t===`tc`&&V(d.x-y.x,d.z-y.z)<34&&(C({c:`bell`}),n.bell=e.t)}else n.bell&&e.t-n.bell>120&&(C({c:`eject`,ids:st(l.filter(e=>e.gn))}),n.bell=0);let ct=Math.min(rv[t.era]*[.9,1,.9][a],(x-S)*.8);if(n.mode!==`atk`){if(!d&&_e>=ct&&o>iv[a]&&e.t>=n.next){let r=lv(e,t,y);r&&(n.mode=`atk`,n.sz=_e,n.tx=r[0],n.tz=r[1],n.ids=st(ot),n.at=e.t,cv(e,ot,r,C,ae,N))}else if(n.n%4==0){let e=ot.filter(e=>e.o.t===`idle`&&V(e.x-it,e.z-at)>34);e.length&&C({c:`move`,ids:st(e),x:it,z:at});let n=ot.filter(e=>lr(z[e.t].line,t.era)!==z[e.t]);n.length&&D([150,100,0,150,0],2)&&C({c:`up`,ids:st(n)})}}else{let r=ot.filter(e=>n.ids.includes(e.id));if(r.reduce((e,t)=>e+z[t.t].pop*t.hp/z[t.t].hp,0)<n.sz*.3||e.t-n.at>4200)n.mode=``,n.next=e.t+[900,500,300][a],C({c:`move`,ids:st(r),x:it,z:at});else if(n.n%3==0){let i=r.filter(e=>e.o.t===`idle`);if(i.length>r.length*.45){let i=lv(e,t,r[0]);i&&(n.tx=i[0],n.tz=i[1],cv(e,r,i,C,ae,N))}else i.length&&C({c:`amove`,ids:st(i),x:n.tx,z:n.tz});if(n.n%12==0){let t=ot.filter(e=>!n.ids.includes(e.id)&&e.o.t===`idle`),r=t.reduce((e,t)=>e+z[t.t].pop,0);r>10&&!d&&(n.ids.push(...st(t)),n.sz+=r*.5,cv(e,t,[n.tx,n.tz],C,ae,N))}}}}function cv(e,t,n,r){let i=t.filter(e=>e.load!==void 0),a=t.filter(e=>e.load===void 0);if(a.length&&r({c:`amove`,ids:a.map(e=>e.id),x:n[0],z:n[1]}),i.length&&a.length){let e=a[0],t=V(n[0]-e.x,n[1]-e.z)||1;r({c:`move`,ids:i.map(e=>e.id),x:n[0]-(n[0]-e.x)/t*Math.min(28,t*.5),z:n[1]-(n[1]-e.z)/t*Math.min(28,t*.5)})}}function lv(e,t,n){let r=null,i=1e9,a=e.vis[t.team];for(let o of e.list)if(o.k===`b`&&o.hp>0&&e.P[o.p].team!==t.team&&a[e.tile(o.x,o.z)]&&o.t!==`wal`&&o.t!==`gat`&&o.t!==`frm`){let e=V(o.x-n.x,o.z-n.z)*(o.t===`twr`?1.3:1);e<i&&(i=e,r=[o.x,o.z+o.h+1])}if(r)return r;for(let a of e.P)if(a.alive&&a.team!==t.team){let t=e.map.starts[a.i],o=V(t[0]*2-n.x,t[1]*2-n.z);o<i&&(i=o,r=[t[0]*2,t[1]*2])}return r}function uv(e,t,n,r,i,a,o){let s=Math.floor(i.x/2),c=Math.floor(i.z/2),l=r===0?[1,2]:r===1?[0]:r===2?[3]:[4],u=null,d=1e9,f=e.list.filter(e=>e.k===`b`&&e.p===t.i&&e.hp>0&&B[e.t].drop),p=e.vis[t.team],m=r===0?24:44;for(let t of l)for(let r of e.nodes){if(r.k!==t||r.a<=0||!p[r.y*e.N+r.x]||(e.gc.get(r.i)||0)>=mr[t].max)continue;let i=Math.abs(r.x-s)+Math.abs(r.y-c);if(i>m*1.4)continue;let a=1e9;for(let t of f)a=Math.min(a,e.gapB(r.x*2+1,r.y*2+1,t));(a=a+i*.5+V(n.x-r.x*2,n.z-r.y*2)*.15)<d&&(d=a,u=r)}if(r===0){t.ai.wild=+!!u;let r=e.freeFarm(n);if(r&&(!u||d>46))return a({c:`work`,id:r.id,ids:[n.id]}),e.gc.set(-r.id,(e.gc.get(-r.id)||0)+1),!0;if(!u)return!1}if(!u)return!1;let h=1e9;for(let t of f)h=Math.min(h,e.gapB(u.x*2+1,u.y*2+1,t));return h>15&&f.length<9&&o(`sto`,u.x,u.y,2,8,2,0),a({c:`gath`,n:u.i,ids:[n.id]}),e.gc.set(u.i,(e.gc.get(u.i)||0)+1),!0}var dv=8,fv={gun:1,mg:1,at:1,cannon:1},pv={inf:1,rng:1,spr:1,wrk:1},mv={};function hv(e){if(mv[e])return mv[e];let t=Math.ceil(e*6.6),n=[];for(let r=0;r<t;r++){let i=r/t*fi,a=ti(i),o=ui(i),s=[],c=0,l=0;for(let t=1;t<=e;t+=.9){let e=Math.round(a*t),n=Math.round(o*t);(e!==c||n!==l)&&(c=e,l=n,s.push(e,n,t))}n.push(s)}return mv[e]=n}var gv=e=>(e/gr+.08)%1;function _v(e){let t=gv(e);return t<.7?1:t<.76?1-(t-.7)/.06:t<.94?0:(t-.94)/.06}function ey(e,t){let n=Math.floor(e/1e3),r=e=>+(e>0&&si(e,77,t)<.22),i=e%1e3/1e3,a=r(n),o=r(n+1);return i<.9?a:mi(a,o,(i-.9)/.1)}var ty=class e{constructor(e){this.set=e,this.t=0,this.rng=new li(e.seed^42405),this.nid=1,this.ev=[],this.over=null;let t=this.map=pi({size:dr[e.size].s,type:gi[e.type].id,seed:e.seed,slots:e.players.length});this.N=t.N,this.H=t.H,this.nodes=t.nodes,this.nodeAt=t.nodeAt,this.block=t.block;let n=this.N*this.N;this.bldAt=new Int32Array(n),this.gate=new Uint8Array(n),this.cost=new Float32Array(n);for(let e=0;e<this.N;e++)for(let n=0;n<this.N;n++){let r=e*t.V+n,i=t.H[r],a=t.H[r+1],o=t.H[r+t.V],s=t.H[r+t.V+1];this.cost[e*this.N+n]=1+(Math.max(i,a,o,s)-Math.min(i,a,o,s))*.55+((i+s)/2<0?1.1:0)}for(let e of this.nodes)this.block[e.y*this.N+e.x]|=4;this.E=new Map,this.list=[],this.pj=[],this.pq=[],this.path=new _0(this),this.hash=new Map,this.gc=new Map,this.dirty=new Set,this.P=e.players.map((t,n)=>({i:n,name:t.name,color:t.color,team:t.team,ai:t.ai?{lvl:t.lvl??1,next:0,atk:0,n:0}:null,alive:!0,res:e.res===2?[2e3,2e3,1500,1500,500]:e.res===1?[700,600,400,350,0]:[300,250,150,100,0],era:e.era||0,pop:0,cap:0,tech:[],pr:[1,1,1,1,1],m:{g0:1,g1:1,g2:1,g3:1,g4:1,cap:0,wspd:1,am:1,ar:1,rr:0,acc:0,df:0,dv:0,sup:1,heal:0,bhp:1,mor:1,trn:1},st:{k:0,l:0,b:0,g:[0,0,0,0,0],hist:[]},wt:0}));let r=Math.max(...this.P.map(e=>e.team))+1;this.vis=Array.from({length:r},()=>new Uint8Array(n)),e.fresh!==!1&&this.P.forEach((e,n)=>{let r=t.starts[n],i=this.addBuilding(`tc`,n,r[0]-4,r[1]-4,0,!0);for(let e=0;e<6;e++){let t=this.freeNear(i,i.x+ti(e)*20,i.z+ui(e)*20);this.addUnit(`wrk`,n,t[0],t[1])}let a=this.freeNear(i,i.x,i.z+30);this.addUnit(`sct`,n,a[0],a[1])});for(let e=0;e<r;e++)this.look(e);this.count()}height(e,t){let n=this.map.V,r=this.H;e=hr(e/2,0,this.N-.001),t=hr(t/2,0,this.N-.001);let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=a*n+i;return(r[c]*(1-o)+r[c+1]*o)*(1-s)+(r[c+n]*(1-o)+r[c+n+1]*o)*s}tile(e,t){return hr(Math.floor(t/2),0,this.N-1)*this.N+hr(Math.floor(e/2),0,this.N-1)}pass(e,t){let n=this.block[e];return n===0||n===8&&this.gate[e]===t+1}clear(e,t,n,r,i){let a=Math.abs(n-e),o=Math.abs(r-t),s=e<n?1:-1,c=t<r?1:-1,l=this.N,u=a-o,d=this.cost[t*l+e];for(let f=a+o+1;f>0;f--){let p=t*l+e;if(!this.pass(p,i)||this.cost[p]>d+.9)return!1;if(e===n&&t===r)break;let m=2*u;if(m>-o&&m<a){if(!this.pass(t*l+e+s,i)||!this.pass((t+c)*l+e,i))return!1;u+=a-o,e+=s,t+=c,f--}else m>-o?(u-=o,e+=s):(u+=a,t+=c)}return!0}los(e,t,n,r,i,a){let o=V(r-e,i-t),s=Math.floor(o/3);for(let o=1;o<s;o++){let c=o/s;if(this.height(mi(e,r,c),mi(t,i,c))>mi(n,a,c)+.25)return!1}return!0}seen(e,t,n){return this.vis[e][this.tile(t,n)]===2}get(e){let t=this.E.get(e);return t&&t.hp>0?t:null}addUnit(e,t,n,r){let i=z[e],a={id:this.nid++,k:`u`,t:e,p:t,x:n,z:r,yaw:0,hp:i.hp,o:{t:`idle`},q:[],path:null,pi:0,gx:0,gz:0,pw:0,stk:0,cd:0,tg:0,ty:0,sup:100,mor:100,rt:0,hit:-999,st:0,vet:0,xp:0,gar:0,hx:n,hz:r,ca:0,cr:0,gs:0,cov:0,mv:0,wk:0};return(e===`sup`||e===`trk`)&&(a.load=400),i.cls===`air`&&(a.am=i.ammo||0,a.fly=+!!i.hover,a.hm=0,a.re=0),this.E.set(a.id,a),this.list.push(a),a}bmax(e){let t=B[e.t],n=this.P[e.p];return Math.round(t.hp*(1+(t.flat?0:.22*Math.max(0,n.era-t.era)))*n.m.bhp)}size(e,t){let n=B[e];return t?[n.h,n.w]:[n.w,n.h]}addBuilding(e,t,n,r,i,a){let[o,s]=this.size(e,i),c={id:this.nid++,k:`b`,t:e,p:t,tx:n,tz:r,r:i,w:o,h:s,x:(n+o/2)*2,z:(r+s/2)*2,hp:1,pr:+!!a,q:[],qp:0,ral:null,cd:0,tg:0,hit:-999,gn:0,age:this.t};return e===`frm`&&(c.fd=600),a&&(c.hp=this.bmax(c)),this.E.set(c.id,c),this.list.push(c),this.stampB(c,!0),c}stampB(e,t){let n=B[e.t],r=this.N;for(let i=e.tz;i<e.tz+e.h;i++)for(let a=e.tx;a<e.tx+e.w;a++){let o=i*r+a;this.bldAt[o]=t?e.id:0,n.flat||(t?this.block[o]|=8:this.block[o]&=-9),this.gate[o]=t&&n.gate?this.P[e.p].team+1:0}}canPlace(e,t,n,r,i){let a=B[e],[o,s]=this.size(e,r),c=this.N,l=this.map.V,u=this.vis[this.P[i].team];if(t<2||n<2||t+o>c-2||n+s>c-2)return!1;let d=99,f=-99,p=0;for(let e=n;e<n+s;e++)for(let n=t;n<t+o;n++){let t=e*c+n;if(!u[t])return!1;if(this.bldAt[t]){let e=this.E.get(this.bldAt[t]);if(a.gate&&e&&e.t===`wal`&&e.p===i)continue;return!1}let r=this.nodeAt[t];if(r>=0&&a.on===5&&this.nodes[r].k===5)p=1;else if(this.block[t])return!1;let o=this.H[e*l+n];if(o<.12)return!1;d=Math.min(d,o),f=Math.max(f,o)}return a.on===5&&!p?!1:f-d<(a.wall?3:2.6)}freeNear(e,t,n){let r=this.N,i=null,a=1e9;for(let o=1;o<7&&!i;o++)for(let s=e.tz-o;s<e.tz+e.h+o;s++)for(let c=e.tx-o;c<e.tx+e.w+o;c++){if(s>e.tz-o&&s<e.tz+e.h+o-1&&c>e.tx-o&&c<e.tx+e.w+o-1||c<1||s<1||c>=r-1||s>=r-1||!this.pass(s*r+c,this.P[e.p].team))continue;let l=[(c+.5)*2,(s+.5)*2],u=V(l[0]-t,l[1]-n);u<a&&(a=u,i=l)}return i||[e.x,e.z]}openTile(e,t,n){let r=this.N,i=hr(Math.floor(e/2),1,r-2),a=hr(Math.floor(t/2),1,r-2);if(this.pass(a*r+i,n))return[e,t];for(let o=1;o<14;o++){let s=null,c=1e9;for(let l=a-o;l<=a+o;l++)for(let u=i-o;u<=i+o;u++){if(Math.max(Math.abs(l-a),Math.abs(u-i))!==o||u<1||l<1||u>=r-1||l>=r-1||!this.pass(l*r+u,n))continue;let d=V((u+.5)*2-e,(l+.5)*2-t);d<c&&(c=d,s=[(u+.5)*2,(l+.5)*2])}if(s)return s}return[e,t]}gapB(e,t,n){let r=Math.max(Math.abs(e-n.x)-n.w*2/2,0),i=Math.max(Math.abs(t-n.z)-n.h*2/2,0);return V(r,i)}gap(e,t){let n=z[e.t]?z[e.t].rad:0;return t.k===`b`?this.gapB(e.x,e.z,t)-n:V(e.x-t.x,e.z-t.z)-n-z[t.t].rad}ally(e,t){return this.P[e].team===this.P[t].team}can(e,t){for(let n=0;n<5;n++)if(e.res[n]<t[n])return!1;return!0}pay(e,t,n=1){for(let r=0;r<5;r++)e.res[r]-=t[r]*n}has(e,t){for(let n of this.list)if(n.k===`b`&&n.p===e.i&&n.t===t&&n.pr>=1&&n.hp>0)return!0;return!1}eraNeed(e){return Math.min(2+e.era,6)}eraHave(e){let t=new Set;for(let n of this.list)n.k===`b`&&n.p===e.i&&n.pr>=1&&n.t!==`tc`&&n.t!==`wal`&&n.t!==`gat`&&t.add(n.t);return t.size}tcCost(e){return B.tc.cost}bEra(e){return e===`tc`?1:B[e].era}planeRoom(e){let t=0,n=0;for(let r of this.list)if(r.p===e.i&&r.hp>0&&(r.t===`air`&&r.pr>=1&&(t+=6),r.k===`u`&&z[r.t].cls===`air`&&!z[r.t].hover&&n++,r.t===`air`))for(let e of r.q)e.k===`u`&&!z[e.id].hover&&n++;return t-n}deny(e,t,n){let r=this.P[e.p],i=B[e.t];if(e.pr<1)return`בבנייה`;if(e.q.length>=10)return`התור מלא`;if(t===`u`){let e=z[n];if(!e||!i.lines||!i.lines.includes(e.line))return`-`;if(lr(e.line,r.era)!==e)return`לא זמין בעידן הזה`;if(!this.can(r,e.cost))return`חסרים משאבים`;if(e.cls===`air`&&!e.hover&&this.planeRoom(r)<1)return`אין מקום בשדה התעופה`}else if(t===`t`){let t=ai[n];if(!t||t.at!==e.t)return`-`;if(r.tech.includes(n))return`כבר פותח`;if(this.list.some(e=>e.k===`b`&&e.p===r.i&&e.q.some(e=>e.k===`t`&&e.id===n)))return`בפיתוח`;if(t.era>r.era)return`מ${pr[t.era].n}`;if(t.req&&!r.tech.includes(t.req))return`דורש ${ai[t.req].n}`;if(!this.can(r,t.cost))return`חסרים משאבים`}else if(t===`e`){let t=pr[r.era+1];if(!t||e.t!==`tc`)return`-`;if(this.list.some(e=>e.k===`b`&&e.p===r.i&&e.q.some(e=>e.k===`e`)))return`כבר בדרך`;if(this.eraHave(r)<this.eraNeed(r))return`צריך ${this.eraNeed(r)} סוגי מבנים (יש ${this.eraHave(r)})`;if(!this.can(r,t.cost))return`חסרים משאבים`}return``}apply(e){this.evOld&&=(this.ev.length=0,!1);let t=this.P[e.p];if(!t||!t.alive&&e.c!==`ai`)return;let n=this.N,r=(e.ids||[]).slice(0,400).map(e=>this.get(e)).filter(t=>t&&t.k===`u`&&t.p===e.p&&!t.gar),i=Number.isFinite(e.x)&&Number.isFinite(e.z);i&&(e.x=hr(e.x,3,n*2-3),e.z=hr(e.z,3,n*2-3));let a=(t,n)=>{t.rt>0||(e.q&&t.o.t!==`idle`?t.q.length<12&&t.q.push(n):this.order(t,n,!0))};switch(e.c){case`move`:case`amove`:i&&r.length&&this.group(r,e,a);break;case`atk`:{let t=this.get(e.id);if(!t||this.ally(t.p,e.p))break;for(let e of r)a(e,{t:`atk`,id:t.id});break}case`gath`:{let i=this.nodes[e.n];if(!i||i.a<=0||i.k===5)break;let o=r.filter(e=>e.t===`wrk`),s=mr[i.k].max,c=this.vis[t.team],l=this.crews();if(!e.q)for(let e of o){let t=e.o.t===`gath`?e.o.n:e.o.t===`farm`?-e.o.id:0;l.has(t)&&l.set(t,l.get(t)-1)}let u=e=>Math.max(Math.abs(e.x-i.x),Math.abs(e.y-i.y)),d=o.length?this.nodes.filter(e=>e.k===i.k&&e.a>0&&u(e)<13&&c[e.y*n+e.x]).sort((e,t)=>V(e.x-i.x,e.y-i.y)-V(t.x-i.x,t.y-i.y)||e.i-t.i):[],f=0,p=0;for(let e of o){for(;f<d.length&&(l.get(d[f].i)||0)>=s;)f++;f>=d.length?p++:(l.set(d[f].i,(l.get(d[f].i)||0)+1),a(e,{t:`gath`,n:d[f].i,k:i.k}))}p&&this.ev.push({e:`full`,p:e.p,k:i.k,n:p});for(let t of r)t.t!==`wrk`&&this.group([t],{...e,c:`move`,x:i.x*2+1,z:i.y*2+1},a);break}case`work`:{let t=this.get(e.id);if(!t||t.k!==`b`||!this.ally(t.p,e.p))break;for(let n of r)n.t===`wrk`&&a(n,t.pr>=1&&t.t===`frm`&&t.p===e.p&&t.hp>=this.bmax(t)*.99?{t:`farm`,id:t.id}:{t:`build`,id:t.id});break}case`place`:{let i=B[e.t];if(!i||this.bEra(e.t)>t.era||!Array.isArray(e.at))break;let a=null;for(let[o,s,c]of e.at.slice(0,60)){if(!Number.isInteger(o)||!Number.isInteger(s)||!this.can(t,i.cost)||!this.canPlace(e.t,o,s,+!!c,e.p))continue;if(this.list.filter(t=>t.t===e.t&&t.p===e.p&&t.hp>0).length>=i.max)break;if(this.pay(t,i.cost),i.gate){let[t,r]=this.size(e.t,+!!c);for(let e=s;e<s+r;e++)for(let r=o;r<o+t;r++){let t=this.get(this.bldAt[e*n+r]);t&&(t.hp=0,this.stampB(t,!1))}}let l=this.addBuilding(e.t,e.p,o,s,+!!c,!1);this.ev.push({e:`place`,id:l.id,p:e.p}),r.forEach(t=>{t.t===`wrk`&&(!a&&!e.q?this.order(t,{t:`build`,id:l.id},!0):t.q.length<60&&t.q.push({t:`build`,id:l.id}))}),a||=l}break}case`train`:{let n=this.get(e.id);if(!n||n.k!==`b`||n.p!==e.p)break;for(let r=0;r<Math.min(5,e.n||1)&&!this.deny(n,e.k,e.t);r++){let r=e.k===`u`?z[e.t].cost:e.k===`t`?ai[e.t].cost:pr[t.era+1].cost;this.pay(t,r),n.q.push({k:e.k,id:e.t||``,cost:r})}break}case`cancel`:{let n=this.get(e.id);if(!n||n.k!==`b`||n.p!==e.p)break;if(n.pr<1&&!n.q.length){this.pay(t,B[n.t].cost,-(1-n.pr)*.9),n.hp=0,this.kill(n,null,!0);break}let r=n.q.splice(e.i|0,1)[0];r&&(this.pay(t,r.cost,-1),e.i|0||(n.qp=0));break}case`rally`:for(let t of e.ids||[]){let n=this.get(t);n&&n.k===`b`&&n.p===e.p&&i&&(n.ral={x:e.x,z:e.z,n:Number.isInteger(e.n)&&this.nodes[e.n]?e.n:-1,id:e.id|0})}break;case`stop`:for(let e of r)e.q=[],this.order(e,{t:`idle`},!0);break;case`stance`:for(let t of r)t.st=hr(e.v|0,0,2),t.hx=t.x,t.hz=t.z;break;case`garr`:{let t=this.get(e.id);if(!t||t.k!==`b`||t.p!==e.p||!B[t.t].gar)break;for(let e of r)pv[z[e.t].cls]&&a(e,{t:`garr`,id:t.id});break}case`bell`:for(let t of this.list)if(t.k===`u`&&t.p===e.p&&t.t===`wrk`&&!t.gar&&t.hp>0){let n=null,r=90;for(let i of this.list)if(i.k===`b`&&i.p===e.p&&i.pr>=1&&i.hp>0&&B[i.t].gar){let e=this.gapB(t.x,t.z,i);e<r&&(r=e,n=i)}if(n){let e=t.o.t===`gath`||t.o.t===`farm`?{...t.o}:null;this.order(t,{t:`garr`,id:n.id},!0),t.q=e?[e]:[]}}break;case`eject`:for(let t of e.ids||[]){let n=this.get(t);n&&n.k===`b`&&n.p===e.p&&this.eject(n)}break;case`kill`:for(let t of(e.ids||[]).slice(0,200)){let n=this.get(t);n&&n.p===e.p&&(n.hp=0,this.kill(n,null,!0))}break;case`up`:for(let n of r){let r=z[n.t],i=lr(r.line,t.era);if(!i||i===r||r.cls===`wrk`||r.line===`sct`)continue;let a=i.cost.map((e,t)=>Math.max(0,Math.round(e-r.cost[t]*.6)));this.can(t,a)&&this.list.some(t=>t.k===`b`&&t.p===e.p&&t.pr>=1&&t.hp>0&&t.t===i.from&&this.gapB(n.x,n.z,t)<30)&&(this.pay(t,a),n.hp=Math.max(1,Math.round(n.hp/r.hp*i.hp)),n.t=i.id,n.path=null,this.ev.push({e:`up`,id:n.id,x:n.x,z:n.z}))}break;case`trade`:{let n=e.a|0,r=e.b|0;if(n<0||n>4||r<0||r>4||n===r||t.res[n]<100||(r===4||n===4)&&t.era<5||!this.has(t,`mkt`))break;t.res[n]-=100,t.res[r]+=Math.floor(75*t.pr[n]/t.pr[r]),t.pr[n]=Math.max(.35,t.pr[n]*.94),t.pr[r]=Math.min(2.8,t.pr[r]*1.06);break}case`give`:{let n=this.P[e.to|0],r=e.a|0;if(!n||!n.alive||n===t||n.team!==t.team||r<0||r>4||t.res[r]<100)break;t.res[r]-=100,n.res[r]+=90,this.ev.push({e:`gift`,p:n.i,from:t.i,a:r});break}case`resign`:this.defeat(t);break;case`ai`:t.alive&&(t.ai=e.v?t.ai||{lvl:1,next:0,atk:0,n:0}:null)}}group(e,t,n){let r=this.P[t.p].team,i={inf:0,spr:0,tnk:0,veh:1,cav:1,rng:2,wrk:3,air:3,sge:4,sup:5},a=0,o=0;for(let t of e)a+=t.x,o+=t.z;a/=e.length,o/=e.length;let s=this.openTile(t.x,t.z,r),c=Number.isFinite(t.yaw)?t.yaw:ii(s[0]-a,s[1]-o),l=ti(c),u=ui(c),d=e.map(e=>({u:e,d:z[e.t],r:i[z[e.t].cls],s:(e.x-a)*u-(e.z-o)*l}));d.sort((e,t)=>e.r-t.r||e.u.id-t.u.id);let f=d.reduce((e,t)=>Math.max(e,t.d.rad),0)*2+.7,p=Math.max(1,Math.min(d.length,t.w>6?Math.round(t.w/f)+1:Math.ceil(Math.sqrt(d.length*2.2)))),m=Math.ceil(d.length/p),h=t.w>6&&p>1?hr(t.w/(p-1),f,f*2.4):f,g=t.c===`amove`?d.reduce((e,t)=>t.d.cls===`air`?e:Math.min(e,t.d.spd),99):0,_=d.filter(e=>e.d.cls!==`air`),v=_.length>4?this.path.field(this.tile(s[0],s[1]),_.map(e=>this.tile(e.u.x,e.u.z)),r):null;for(let e=0;e<m;e++){let i=d.slice(e*p,(e+1)*p).sort((e,t)=>e.s-t.s||e.u.id-t.u.id);i.forEach((a,o)=>{let c=(o-(i.length-1)/2)*h,p=-e*f,m=a.u,_=hr(s[0]+u*c+l*p,2,this.N*2-2),y=hr(s[1]-l*c+u*p,2,this.N*2-2);if(d.length===1)_=s[0],y=s[1];else if(a.d.cls!==`air`){[_,y]=this.openTile(_,y,r);let e=this.tile(s[0],s[1]),t=this.tile(_,y);this.clear(e%this.N,e/this.N|0,t%this.N,t/this.N|0,r)||(_=s[0]+ti(o*2.4)*2,y=s[1]+ui(o*2.4)*2,[_,y]=this.openTile(_,y,r))}let b=t.q&&m.o.t!==`idle`;if(n(m,{t:t.c,x:_,z:y}),m.gs=g<a.d.spd?g:0,m.q.length&&b||(m.hx=_,m.hz=y),v&&!b&&a.d.cls!==`air`&&m.rt<=0){let e=v(this.tile(m.x,m.z));e&&e.length>1&&(m.path=this.path.pull(e,r),m.path.splice(-2,2,_,y),m.pi=0,m.gx=_,m.gz=y,m.pw=0,m.stk=0)}})}}order(e,t,n){e.o=t,e.tg=0,e.wk=0,e.gs=0,n&&(e.q=[],e.path=null,e.pw=0),e.stk=0,(t.t===`idle`||t.t===`move`)&&t.t===`idle`&&(e.hx=e.x,e.hz=e.z),e.am!==void 0&&!z[e.t].hover&&t.t!==`idle`&&(e.re=0)}next(e){let t=e.q.shift();e.path=null,this.order(e,t||{t:`idle`})}eject(e){for(let t of this.list)if(t.k===`u`&&t.gar===e.id&&t.hp>0){let n=this.freeNear(e,t.x+5,t.z+20);t.gar=0,t.x=n[0],t.z=n[1],this.next(t)}e.gn=0}tick(){if(this.over&&this.t>this.over.t+50){this.ev.length=0;return}this.evOld!==!1&&(this.ev.length=0),this.evOld=!1,this.t++;let e=this.t;this.light=_v(e),this.rain=ey(e,this.set.seed),this.hash.clear(),this.gc.clear();for(let e of this.list)if(e.k===`u`&&e.hp>0&&!e.gar){let t=Math.floor(e.x/dv)*1e3+Math.floor(e.z/dv),n=this.hash.get(t);n?n.push(e):this.hash.set(t,[e]),e.o.t===`gath`?this.gc.set(e.o.n,(this.gc.get(e.o.n)||0)+1):e.o.t===`farm`&&this.gc.set(-e.o.id,(this.gc.get(-e.o.id)||0)+1)}for(this.path.spent=0;this.pq.length&&this.path.spent<26e3;){let e=this.get(this.pq.shift());e&&e.pw&&this.solve(e)}let t=this.list,n=t.length;for(let e=0;e<n;e++){let n=t[e];n.hp<=0||(n.k===`u`?this.unit(n):this.building(n))}this.separate(),this.shots();let r=this.vis.length;if(e%5<r&&this.look(e%5),r>5&&e%5==4)for(let e=5;e<r;e++)this.look(e);for(let t of this.P)if(t.ai&&t.alive&&!this.over&&(e+t.i*3)%10==0&&sv(this,t),e%10==0)for(let e=0;e<5;e++)t.pr[e]+=(1-t.pr[e])*.004;if(this.list.some(e=>e.hp<=0)&&(this.list=this.list.filter(e=>e.hp>0||(this.E.delete(e.id),!1))),this.count(),this.evOld=!0,e%10==0&&this.victory(),e%150==0)for(let e of this.P){let t=0;for(let n of this.list)n.k===`u`&&n.p===e.i&&z[n.t].cls!==`wrk`&&(t+=z[n.t].cost.reduce((e,t)=>e+t,0)*n.hp/z[n.t].hp);e.st.hist.push([Math.round(t),Math.round(e.st.g[0]+e.st.g[1]+e.st.g[2]+e.st.g[3]+e.st.g[4]),e.era])}}count(){for(let e of this.P)e.pop=0,e.cap=0;for(let e of this.list)e.hp<=0||(e.k===`u`?this.P[e.p].pop+=z[e.t].pop:e.pr>=1&&B[e.t].pop&&(this.P[e.p].cap+=B[e.t].pop));for(let e of this.P)e.cap=Math.min(e.cap,this.set.pop||120)}victory(){for(let e of this.P)if(e.alive){let t=!1;for(let n of this.list)if(n.p===e.i&&n.k===`b`&&n.pr>=1&&(n.t===`tc`||B[n.t].prod)){t=!0;break}t||this.defeat(e),this.list.find(t=>t.p===e.i&&t.t===`wnd`&&t.pr>=1&&t.hp>0)?(e.wt+=10,e.wt===10&&this.ev.push({e:`wonder`,p:e.i}),e.wt>=4800&&!this.over&&(this.over={team:e.team,t:this.t,why:`wonder`})):e.wt=0}let e=new Set(this.P.filter(e=>e.alive).map(e=>e.team));e.size<=1&&!this.over&&this.P.some(e=>!e.alive)&&(this.over={team:[...e][0]??-1,t:this.t,why:`conquest`})}defeat(e){if(e.alive){e.alive=!1,this.ev.push({e:`defeat`,p:e.i});for(let t of this.list)t.p===e.i&&t.hp>0&&(t.hp=0,this.kill(t,null,!0));this.victoryCheck=1}}look(e){let t=this.vis[e],n=this.N,r=this.map.V,i=this.H;for(let e=0;e<t.length;e++)t[e]===2&&(t[e]=1);let a=.68+.32*this.light0(),o=1-.12*(this.rain||0);for(let s of this.list){if(s.hp<=0||this.P[s.p].team!==e||s.gar)continue;let c=s.k===`u`?z[s.t]:B[s.t],l=s.k===`b`?s.pr<1?4:c.sight*(.5+.5*a):c.sight*(c.nv?1:a)*o,u=hr(Math.floor(s.x/2),0,n-1),d=hr(Math.floor(s.z/2),0,n-1),f=c.cls===`air`&&s.fly,p=this.height(s.x,s.z)+(f?24:c.high||2.2);if(l=Math.max(3,Math.round(l)),t[d*n+u]=2,s.k===`b`)for(let e=Math.max(0,s.tz-1);e<=Math.min(n-1,s.tz+s.h);e++)for(let r=Math.max(0,s.tx-1);r<=Math.min(n-1,s.tx+s.w);r++)t[e*n+r]=2;for(let e of hv(l)){let a=-99;for(let o=0;o<e.length;o+=3){let s=u+e[o],c=d+e[o+1];if(s<0||c<0||s>=n||c>=n)break;let l=e[o+2]*2,f=i[c*r+s];(f+1.4-p)/l>=a&&(t[c*n+s]=2);let m=(f-p)/l;m>a&&(a=m)}}}}light0(){return this.light??1}walk(e,t,n,r){if((!e.path||V(e.gx-t,e.gz-n)>(r?.1:2))&&(!e.pw||V(e.gx-t,e.gz-n)>2)){e.gx=t,e.gz=n;let i=this.P[e.p].team,a=this.tile(e.x,e.z),o=this.tile(t,n),s=this.N;z[e.t].hover||!r&&this.clear(a%s,a/s|0,o%s,o/s|0,i)?(e.path=[t,n],e.pi=0,e.pw=0):e.pw?e.pw=r?r.id:-1:(e.pw=r?r.id:-1,this.pq.push(e.id))}return this.follow(e)}solve(e){let t=this.P[e.p].team,n=this.N,r=this.tile(e.x,e.z),i=e.pw>0?this.E.get(e.pw):null;e.pw=0;let a,o=this.tile(e.gx,e.gz),s=o%n,c=(o-s)/n;a=i&&i.k===`b`?this.path.find(r,i.tx-1,i.tz-1,i.tx+i.w,i.tz+i.h,t):this.pass(o,t)?this.path.find(r,s,c,s,c,t):this.path.find(r,s-1,c-1,s+1,c+1,t);let l=a[a.length-1];e.path=this.path.pull(a,t),e.pi=0,!i&&l===o&&(e.path.length?e.path.splice(-2,2,e.gx,e.gz):e.path=[e.gx,e.gz]),e.path.length||(e.path=[e.x,e.z])}follow(e){let t=z[e.t],n=e.path;if(!n)return!1;let r=this.P[e.p];if(e.pi>=n.length)return!0;let i=n[e.pi],a=n[e.pi+1],o=i-e.x,s=a-e.z,c=V(o,s),l=e.pi+2>=n.length,u=(e.gs||t.spd)/10;t.cls===`wrk`&&(u*=r.m.wspd),e.rt>0?u*=1.25:e.sup<=0&&(u*=.75);let d=t.cls===`veh`||t.cls===`tnk`||t.cls===`sge`||t.cls===`sup`||e.t===`cht`;if(c<=Math.max(u,l?.15:.9))return l?(e.pi=n.length,!0):(e.pi+=2,!1);let f=ii(o,s);e.yaw=ci(e.yaw,f,d?.16:.45);let p=o/c,m=s/c;if(d){let t=Math.abs(ri(f-e.yaw));u*=t>1.2?.15:1-t*.55}if(!t.hover){let t=this.height(e.x,e.z),n=(this.height(e.x+p*1.5,e.z+m*1.5)-t)/1.5;u*=hr(1-n*.8,.45,1.1),t<0&&(u*=.55),this.rain>.5&&d&&(u*=.88)}u=Math.min(u,c),e.mv=1;let h=e.x+p*u,g=e.z+m*u,_=r.team;return t.hover?(e.x=h,e.z=g,!1):(this.pass(this.tile(h,g),_)||!this.pass(this.tile(e.x,e.z),_)?(e.x=h,e.z=g,e.stk=Math.max(0,e.stk-.2)):this.pass(this.tile(h,e.z),_)&&Math.abs(p)>.1?(e.x=h,e.stk+=.6):this.pass(this.tile(e.x,g),_)&&Math.abs(m)>.1?(e.z=g,e.stk+=.6):e.stk+=1,e.stk>9&&(e.stk=0,e.path=null,e.fail=(e.fail||0)+1,e.fail>5)&&(e.fail=0,!0))}separate(){for(let[e,t]of this.hash)for(let n of[0,1,1e3,1001,999]){let r=n?this.hash.get(e+n):t;if(r)for(let e=0;e<t.length;e++){let i=t[e],a=z[i.t],o=a.cls===`air`;if(!(i.hp<=0||o&&!a.hover||i.wk))for(let t=n?0:e+1;t<r.length;t++){let e=r[t],n=z[e.t];if(e.hp<=0||e.wk||n.cls===`air`!==o||o&&!n.hover)continue;let s=e.x-i.x,c=e.z-i.z,l=(a.rad+n.rad)*.92,u=s*s+c*c;if(u>=l*l)continue;let d=Math.sqrt(u),f=l-d,p,m;if(d<.01){let t=(i.id*7+e.id*13)%63/10;p=ti(t),m=ui(t)}else p=s/d,m=c/d;let h=a.rad*a.rad*(i.mv?1:i.cd>0?3:1.4),g=n.rad*n.rad*(e.mv?1:e.cd>0?3:1.4),_=Math.min(f*.35,.22)/(h+g);this.shove(i,-p*_*g*2,-m*_*g*2,a),this.shove(e,p*_*h*2,m*_*h*2,n)}}}}shove(e,t,n,r){let i=hr(e.x+t,2,this.N*2-2),a=hr(e.z+n,2,this.N*2-2);(r.hover||this.pass(this.tile(i,a),this.P[e.p].team))&&(e.x=i,e.z=a)}unit(e){let t=z[e.t],n=this.P[e.p];if(e.cd>0&&e.cd--,(this.t+e.id)%10==0&&this.upkeep(e,t,n),e.hp<=0)return;if(e.gar){let n=this.get(e.gar);n?(e.x=n.x,e.z=n.z,e.hp=Math.min(t.hp,e.hp+.12)):e.gar=0;return}if(e.mv=0,e.wk=0,t.cls===`air`&&!t.hover)return this.plane(e,t,n);if(e.rt>0)return this.rout(e);let r=e.o;switch(r.t){case`idle`:t.atk&&e.t!==`wrk`&&e.t!==`sct`&&this.guard(e,t);break;case`move`:this.walk(e,r.x,r.z)&&(e.hx=e.x,e.hz=e.z,this.next(e));break;case`amove`:if(t.atk&&this.fight(e,t,1))break;this.walk(e,r.x,r.z)&&(e.hx=e.x,e.hz=e.z,this.next(e));break;case`atk`:{let i=this.get(r.id);if(!i||this.ally(i.p,e.p)||i.gar||!t.atk||!(_i[t.dt][this.cls(i)]>0)||i.k===`u`&&!this.seen(n.team,i.x,i.z)){this.next(e),e.o.t===`idle`&&t.atk&&e.t!==`wrk`&&(e.hx=e.x,e.hz=e.z);break}this.engage(e,t,i);break}case`gath`:this.gather(e,n);break;case`farm`:this.farm(e,n);break;case`build`:this.build(e,n);break;case`garr`:{let t=this.get(r.id);if(!t||t.pr<1||t.gn>=B[t.t].gar){this.next(e);break}if(this.gapB(e.x,e.z,t)<2.6){e.gar=t.id,t.gn++,e.path=null;break}this.walk(e,t.x,t.z,t)}}if(t.turret&&e.o.t!==`idle`&&e.o.t!==`atk`&&!(e.o.t===`amove`&&e.tg)){let n=e.tg?this.get(e.tg):null;(!n||this.gap(e,n)>this.reach(e,t,n))&&(n=(this.t+e.id)%4==0?this.seek(e,t,t.r+t.rad+2,0):null,e.tg=n?n.id:0),n?this.aim(e,t,n):e.ty=ci(e.ty,e.yaw,.12)}else t.turret&&!e.tg&&e.o.t===`idle`&&(e.ty=ci(e.ty,e.yaw,.05))}cls(e){return e.k===`b`?`bld`:e.am!==void 0&&!e.fly?`veh`:z[e.t].cls}upkeep(e,t,n){if(e.gar){e.sup=100;return}if(t.cls===`wrk`||e.t===`sct`){n.m.heal&&e.hp<t.hp&&this.t-e.hit>80&&(e.hp=Math.min(t.hp,e.hp+1));return}let r=0,i=0;for(let t of this.list)if(t.k===`b`&&t.pr>=1&&t.hp>0&&B[t.t].sup&&this.ally(t.p,e.p)&&this.gapB(e.x,e.z,t)<B[t.t].sup){r=1;break}if(e.load!==void 0){r&&(e.load=Math.min(400,e.load+20));return}r||this.around(e.x,e.z,18,n=>{n.load>0&&!i&&this.ally(n.p,e.p)&&(i=1,e.sup<95||e.hp<t.hp)&&(n.load=Math.max(0,n.load-1.2))}),e.sup=r||i?Math.min(100,e.sup+12):Math.max(0,e.sup-(e.mv?.42:.3)*(t.supx||1)*n.m.sup);let a=this.t-e.hit>60;if(a&&e.hp<t.hp&&(i?e.hp=Math.min(t.hp,e.hp+t.hp*.012):r&&(e.hp=Math.min(t.hp,e.hp+t.hp*(n.m.heal?.011:.004)))),e.sup<=0&&e.hp>t.hp*.4&&(e.hp-=t.hp*.004),e.mor=Math.min(e.sup>0?100:55,e.mor+(a?5:.8)+(r?1.5:0)),e.cov=0,t.men>1&&pv[t.cls]){let t=this.tile(e.x,e.z),n=this.N,r=0;for(let e of[1,-1,n,-n,n+1,n-1,-n+1,-n-1]){let n=this.nodeAt[t+e];n>=0&&this.nodes[n].k===0&&r++}r>=2&&(e.cov=1)}}around(e,t,n,r){let i=Math.floor((e-n)/dv),a=Math.floor((e+n)/dv),o=Math.floor((t-n)/dv),s=Math.floor((t+n)/dv);for(let c=i;c<=a;c++)for(let i=o;i<=s;i++){let a=this.hash.get(c*1e3+i);if(a)for(let i of a)i.hp>0&&!i.gar&&(i.x-e)*(i.x-e)+(i.z-t)*(i.z-t)<=n*n&&r(i)}}seek(e,t,n,r){let i=this.P[e.p].team,a=null,o=1e9;if(this.around(e.x,e.z,n,n=>{if(this.P[n.p].team===i)return;let r=_i[t.dt][this.cls(n)];if(!r||!this.seen(i,n.x,n.z))return;let s=V(n.x-e.x,n.z-e.z);if(t.min&&s<t.min+1)return;let c=(s+3)/(.35+Math.min(r,2))*(n.t===`wrk`?1.5:1)*(n.rt>0?1.7:1)*(n.id===e.tg?.7:1);c<o&&(o=c,a=n)}),(!a||t.dt===`ram`||t.dt===`stone`)&&r){let r=t.dt===`ram`||t.dt===`stone`?1e9:o;for(let o of this.list)if(o.k===`b`&&o.hp>0&&this.P[o.p].team!==i){let s=this.gapB(e.x,e.z,o);if(s>n+2||t.min&&s<t.min||!this.visB(i,o))continue;let c=(s+3)*(o.t===`wal`?4:o.t===`frm`?2.5:B[o.t].atk?.7:1);c<r&&(r=c,a=o)}}return a}visB(e,t){let n=this.N,r=this.vis[e];return r[t.tz*n+t.tx]===2||r[(t.tz+t.h-1)*n+t.tx+t.w-1]===2||r[(t.tz+(t.h>>1))*n+t.tx+(t.w>>1)]===2}fight(e,t,n){let r=e.tg?this.get(e.tg):null;if(r&&(r.gar||r.k===`u`&&!this.seen(this.P[e.p].team,r.x,r.z)||this.gap(e,r)>t.sight*2+6)&&(r=null),!r||(this.t+e.id)%12==0){if(!r&&(this.t+e.id)%4)return!1;r=this.seek(e,t,Math.max(t.r+5,t.sight*2*(t.cls===`sge`?1.6:.85)),n)||r}return e.tg=r?r.id:0,r?(this.engage(e,t,r),!0):!1}guard(e,t){let n=V(e.x-e.hx,e.z-e.hz),r=e.st===0?34:e.st===1?12:0;if(e.st===2){let n=e.tg?this.get(e.tg):null;(!n||this.gap(e,n)>this.reach(e,t,n)||(this.t+e.id)%12==0)&&(n=(this.t+e.id)%4?null:this.seek(e,t,t.r+t.rad+3,0),e.tg=n?n.id:0),n&&this.gap(e,n)<=this.reach(e,t,n)&&this.engage(e,t,n)}else e.back?(n<3||this.walk(e,e.hx,e.hz))&&(e.back=0,e.path=null):n>r&&!e.tg?e.back=1:this.fight(e,t,0)?n>r&&(e.tg=0,e.back=1,e.path=null):n>4&&(e.back=1)}reach(e,t,n){if(t.r<4)return t.r+.6;let r=this.P[e.p],i=this.height(e.x,e.z)-this.height(n.x,n.z);return t.r+(t.cls===`rng`||t.dt===`arrow`?r.m.rr:0)+hr(i*.6,-3,7)}engage(e,t,n){let r=this.gap(e,n),i=this.reach(e,t,n);t.min&&r<t.min?(e.o.t===`atk`&&r<t.min-2&&this.next(e),e.tg=0):r<=i&&!(e.blk>this.t)?(e.path=null,this.aim(e,t,n)===2&&(e.blk=this.t+12)):(e.st!==2||e.o.t===`atk`)&&(n.k===`b`?this.walk(e,n.x,n.z,n):(e.path&&(this.t+e.id)%8==0&&V(e.gx-n.x,e.gz-n.z)>1.5&&(e.path=null),this.walk(e,n.x,n.z),t.r<4&&r<1.2&&e.path&&e.pi>=e.path.length&&(e.path=null)),e.gs=0)}aim(e,t,n){let r=ii(n.x-e.x,n.z-e.z);if(t.turret?e.ty=ci(e.ty,r,.2):e.yaw=ci(e.yaw,r,t.cls===`sge`?.1:.5),e.act=this.t,e.cd>0||Math.abs(ri((t.turret?e.ty:e.yaw)-r))>.25)return 0;let i=this.height(e.x,e.z),a=this.height(n.x,n.z);if(fv[t.dt]&&!n.fly&&!t.hover&&!this.los(e.x,e.z,i+1.6,n.x,n.z,a+(n.k===`b`?3:1.6)))return 2;let o=this.P[e.p],s=t.rain&&this.rain>.5?t.rain:1;e.cd=Math.round(t.cd*10/s),e.sup=Math.max(0,e.sup-(t.r<4?.12:.22)*(t.supx||1)*o.m.sup*Math.min(1,t.cd));let c=t.r>=4,l=t.atk*(t.men>1?.35+.65*Math.ceil(e.hp/t.hp*t.men)/t.men:1)*(1+e.vet*.1)*(e.sup<=0?.55:1)*(c?o.m.ar:o.m.am),u=i-a;if(t.hover||(l*=u>1.5?1.15:u<-1.5?.9:1),!c)return this.ev.push({e:`hit`,id:e.id,to:n.id}),this.hurt(n,l,t.dt,e),1;let d=this.gap(e,n),f=1-(1-(t.acc??1))*(1-o.m.acc);return this.fire(e,t.proj,e.x,e.z,n,l,t.dt,t.spl||0,(t.spread||0)*(1-o.m.acc)*d,t.pierce||0,f*(n.cov?.75:1)*(this.light<.5&&!t.nv?.85:1)),1}fire(e,t,n,r,i,a,o,s,c,l,u){let d={jav:20,arrow:32,bolt:44,boulder:22,grenade:14,shot:62,ball:300,shell:o===`cannon`?150:48,rocket:48,missile:42,flak:160,bomb:26}[t],f=V(i.x-n,i.z-r),p=Math.max(1,Math.round(f/d*10));t===`bomb`&&(p=7);let m=i.x,h=i.z;if(i.k===`u`&&i.mv&&!i.fly&&t!==`ball`){let e=z[i.t].spd*p/10*(s&&o!==`cannon`?.55:.9);m+=ti(i.yaw)*e,h+=ui(i.yaw)*e}if(c){let e=c*Math.sqrt(this.rng.next()),t=this.rng.next()*fi;m+=ti(t)*e,h+=ui(t)*e}let g=+(!s&&this.rng.next()>u);g&&(m+=this.rng.range(-3,3),h+=this.rng.range(-3,3));let _={id:this.nid++,k:t,p:e.p,s:e.id,t:i.id,x0:n,z0:r,x1:m,z1:h,t0:this.t,t1:this.t+p,a,dt:o,spl:s,pc:l,miss:g,hg:+(t===`missile`||t===`flak`)};this.pj.push(_),this.ev.push({e:`shot`,q:_,id:e.id})}shots(){if(!this.pj.length)return;let e=0;for(let t of this.pj){if(t.t1>this.t){this.pj[e++]=t;continue}let n=this.get(t.t),r=this.E.get(t.s)||{p:t.p,id:0,x:t.x0,z:t.z0,k:`x`};if(t.hg&&n&&!n.gar&&(t.x1=n.x,t.z1=n.z),this.ev.push({e:`land`,q:t}),t.spl){let e=this.P[t.p].team;this.around(t.x1,t.z1,t.spl+2,n=>{let i=Math.max(0,V(n.x-t.x1,n.z-t.z1)-z[n.t].rad*.7);if(i>t.spl||n.fly&&!t.hg)return;let a=this.P[n.p].team===e;this.hurt(n,t.a*(1-.65*i/t.spl)*(a?.25:1),t.dt,r,t.x0,t.z0,t.pc)});let n=new Set;for(let i=-t.spl;i<=t.spl;i+=1.5)for(let a=-t.spl;a<=t.spl;a+=1.5){let o=this.bldAt[this.tile(t.x1+a,t.z1+i)];if(o&&!n.has(o)){n.add(o);let i=this.get(o);if(i&&this.P[i.p].team!==e){let e=this.gapB(t.x1,t.z1,i);e<=t.spl&&this.hurt(i,t.a*(1-.5*e/t.spl),t.dt,r,t.x0,t.z0)}}}}else n&&!t.miss&&!n.gar&&(n.k===`b`?this.gapB(t.x1,t.z1,n)<2:t.hg||t.k===`ball`||V(n.x-t.x1,n.z-t.z1)<z[n.t].rad+1.4)&&this.hurt(n,t.a,t.dt,r,t.x0,t.z0,t.pc)}this.pj.length=e}hurt(e,t,n,r,i=r.x,a=r.z,o=0){if(e.hp<=0)return;let s=this.P[e.p];if(e.hit=this.t,e.by=r.id||0,e.k===`b`){let i=_i[n].bld;e.hp-=t*i*(e.pr<1?1.5:1),e.hp<=0&&(r.p!==void 0&&this.P[r.p].st.b++,this.kill(e,r));return}let c=z[e.t],l=this.cls(e),u=_i[n][l];if(!u)return;let d=Math.abs(ri(ii(i-e.x,a-e.z)-e.yaw)),f=l===`veh`||l===`tnk`,p=1,m=1;n!==`aa`&&n!==`blast`&&n!==`stone`&&(f?p=d>2.2?2:d>1?1.45:1:c.men>1&&(p=d>2.2?1.45:d>1.1?1.2:(e.t===`hop`||e.t===`pik`)&&n===`melee`?.8:1,m=d>1.1?1.6:1));let h=c.ar+(l===`veh`||l===`tnk`||l===`air`?s.m.dv:c.cls===`sge`||c.cls===`sup`?0:s.m.df);h=Math.max(0,h-o);let g=t*u*p;g=Math.max(g*.22,g-h*(n===`mg`?.5:1)),e.rt>0&&(g*=1.25);let _=e.hp;if(e.hp-=g,c.men>1&&!f&&(e.mor-=g/c.hp*75*m/s.m.mor),e.o.t===`idle`&&!e.tg&&c.atk&&r.k&&e.t!==`wrk`&&e.st!==2){let t=this.get(r.id);t&&_i[c.dt][this.cls(t)]&&this.seen(s.team,t.x,t.z)&&(e.tg=t.id)}if(this.ev.push({e:`hurt`,id:e.id,dt:n,n:Math.ceil(_/c.hp*c.men)-Math.max(0,Math.ceil(e.hp/c.hp*c.men)),sx:i,sz:a}),e.hp<=0){let t=this.P[r.p];if(t&&t.st.k++,s.st.l++,r.k===`u`&&this.get(r.id)){r.xp+=c.pop;let e=r.xp>=16?3:r.xp>=8?2:+(r.xp>=3);e>r.vet&&(r.vet=e,this.ev.push({e:`vet`,id:r.id})),r.mor=Math.min(100,r.mor+12)}this.kill(e,r),this.around(e.x,e.z,11,t=>{t.p===e.p&&t!==e&&z[t.t].men>1&&(t.mor-=9/s.m.mor)})}else e.mor<=0&&e.rt<=0&&c.men>1&&!f&&c.cls!==`sge`&&(e.mor=0,e.rt=90,e.path=null,e.tg=0,e.o={t:`idle`},e.q=[],this.ev.push({e:`rout`,id:e.id}))}rout(e){e.rt--;let t=null,n=1e9;if(!e.path){for(let r of this.list)if(r.k===`b`&&r.p===e.p&&r.pr>=1&&r.hp>0&&!B[r.t].wall&&r.t!==`frm`){let i=V(r.x-e.x,r.z-e.z)*(r.t===`tc`?.8:1);i<n&&(n=i,t=r)}if(t&&n>16)this.walk(e,t.x,t.z,t);else if(!t){let t=this.openTile(e.x-ti(e.yaw)*30,e.z-ui(e.yaw)*30,this.P[e.p].team);this.walk(e,t[0],t[1])}}let r=e.path?this.follow(e):!1;e.rt<=0&&(e.mor<45&&!r?e.rt=10:(e.mor=Math.max(e.mor,45),e.hx=e.x,e.hz=e.z,e.path=null,this.order(e,{t:`idle`},!0)))}kill(e,t,n){if(e.hp=0,e.k===`b`){this.stampB(e,!1);for(let t of this.list)if(t.k===`u`&&t.gar===e.id){let n=this.openTile(e.x+this.rng.range(-5,5),e.z+this.rng.range(-5,5),this.P[t.p].team);t.gar=0,t.x=n[0],t.z=n[1],t.hp*=.6,this.next(t)}this.ev.push({e:`raze`,id:e.id,t:e.t,p:e.p,x:e.x,z:e.z,w:e.w,h:e.h,era:this.P[e.p].era,pr:e.pr})}else this.ev.push({e:`die`,id:e.id,t:e.t,p:e.p,x:e.x,z:e.z,yaw:e.yaw,sx:t?t.x:e.x,sz:t?t.z:e.z,fly:+!!e.fly})}plane(e,t,n){let r=this.get(e.hm);if(!r||r.pr<1){r=null;let t=1e9;for(let n of this.list)if(n.k===`b`&&n.t===`air`&&n.p===e.p&&n.pr>=1&&n.hp>0){let i=V(n.x-e.x,n.z-e.z);i<t&&(t=i,r=n)}e.hm=r?r.id:0}let i=e.o,a=i.t===`atk`?this.get(i.id):null;if(i.t===`atk`&&!a){this.next(e);return}let o=i.t!==`idle`&&e.am>0&&e.hp>t.hp*.3,s,c;if(!e.fly){if(!r){e.fly=1;return}e.x=r.x+(e.id%3-1)*4.5,e.z=r.z+(e.id%2-.5)*6,e.yaw=0,e.hp=Math.min(t.hp,e.hp+.3),e.am<t.ammo?++e.re>=50&&(e.re=0,e.am++):o&&(e.fly=1,e.cd=5);return}if(e.fly=Math.min(1,e.fly+.04),!o){if(r){if(s=r.x,c=r.z,V(s-e.x,c-e.z)<7){e.fly=0,e.re=0,i.t===`move`&&this.next(e);return}}else if(s=e.hx,c=e.hz,e.sup-=.15,e.sup<=0){e.hp=0,this.kill(e,null);return}}else if(a)s=a.x,c=a.z;else if(s=i.x,c=i.z,i.t===`amove`){if(!this.get(e.tg)&&(this.t+e.id)%5==0){let n=this.seek(e,t,46,1);e.tg=n?n.id:0}let n=this.get(e.tg);n?(a=n,s=n.x,c=n.z):V(s-e.x,c-e.z)<10&&this.next(e)}else V(s-e.x,c-e.z)<8&&e.q.length&&this.next(e);let l=V(s-e.x,c-e.z),u=ii(s-e.x,c-e.z),d=t.spd>30?.17:.15;(l>32||!a||Math.abs(ri(u-e.yaw))<.6)&&(e.yaw=ci(e.yaw,u,d));let f=t.spd/10;e.x=hr(e.x+ti(e.yaw)*f,-20,this.N*2+20),e.z=hr(e.z+ui(e.yaw)*f,-20,this.N*2+20),e.mv=1,a&&o&&e.cd<=0&&l<t.spd*.7+2+(a.k===`b`?a.w:0)&&Math.abs(ri(u-e.yaw))<.35&&(e.cd=Math.round(t.cd*10),e.am--,this.fire(e,`bomb`,e.x,e.z,a,t.atk*(1+e.vet*.1),t.dt,t.spl,t.spread*20,0,1))}drop(e){let t=null,n=1e9;for(let r of this.list)if(r.k===`b`&&r.p===e.p&&r.pr>=1&&r.hp>0&&B[r.t].drop){let i=this.gapB(e.x,e.z,r);i<n&&(n=i,t=r)}return t}cap(e){return 12+e.m.cap}haul(e,t){let n=this.get(e.o.d);if(!n||n.pr<1){if(!(n=this.drop(e)))return this.next(e),!1;e.o.d=n.id,e.path=null}return this.gapB(e.x,e.z,n)<2.4?(t.res[e.cr]+=e.ca,t.st.g[e.cr]+=e.ca,e.ca=0,e.o.ret=0,e.o.d=0,e.path=null,!0):(this.walk(e,n.x,n.z,n),!1)}crews(){let e=new Map,t=t=>e.set(t,(e.get(t)||0)+1);for(let e of this.list)e.k===`u`&&e.hp>0&&!e.gar&&(e.o.t===`gath`?t(e.o.n):e.o.t===`farm`&&t(-e.o.id));return e}shift(e,t){this.gc.set(e,(this.gc.get(e)||1)-1),t!==null&&this.gc.set(t,(this.gc.get(t)||0)+1)}findNode(e,t,n,r,i){let a=null,o=1e9,s=this.vis[this.P[e.p].team];for(let c=Math.max(0,r-i);c<=Math.min(this.N-1,r+i);c++)for(let l=Math.max(0,n-i);l<=Math.min(this.N-1,n+i);l++){let i=this.nodeAt[c*this.N+l];if(i<0)continue;let u=this.nodes[i];if(u.k!==t||u.a<=0||!s[c*this.N+l]||(this.gc.get(i)||0)>=mr[t].max)continue;let d=V(l-n,c-r)+V(l*2-e.x,c*2-e.z)*.2;d<o&&(o=d,a=u)}return a}gather(e,t){let n=e.o,r=this.nodes[n.n],i=mr[r.k].r;if(e.ca>0&&e.cr!==i&&!n.ret&&(e.ca=0),n.ret){this.haul(e,t)&&r.a;return}if(r.a<=0){let t=this.findNode(e,r.k,r.x,r.y,12);t?(this.shift(r.i,t.i),n.n=t.i,e.path=null):e.ca>0?n.ret=1:this.next(e);return}if(n.in!==r.i&&(this.gc.get(r.i)||0)>mr[r.k].max){let t=this.findNode(e,r.k,r.x,r.y,12);this.shift(r.i,t?t.i:null),t?(n.n=t.i,e.path=null):(this.ev.push({e:`full`,p:e.p,k:r.k,n:1}),this.next(e));return}let a=r.x*2+1,o=r.y*2+1,s=V(a-e.x,o-e.z);if(s>2.35&&!(n.on===r.i&&s<3.6)){if(this.walk(e,a,o)){if(s<3.5){n.on=r.i;return}if(n.bad=(n.bad||0)+1,e.path=null,n.bad>2){let t=this.findNode(e,r.k,Math.floor(e.x/2),Math.floor(e.z/2),10);t&&t!==r&&n.bad<6?(this.shift(r.i,t.i),n.n=t.i):this.next(e)}}return}e.path=null,e.wk=1,n.in=r.i,e.yaw=ci(e.yaw,ii(a-e.x,o-e.z),.4),e.act=this.t,e.cr=i;let c=Math.min(r.a,mr[r.k].rate*t.m[`g`+i]*(t.ai&&t.ai.lvl===0?.8:t.ai&&t.ai.lvl===2?1.12:1)/10);if(e.ca+=c,r.a-=c,this.dirty.add(r.i),r.a<=.001){r.a=0;let t=r.y*this.N+r.x;this.nodeAt[t]=-1,this.block[t]&=-5,this.ev.push({e:`node`,i:r.i,x:e.x,z:e.z})}e.ca>=this.cap(t)&&(n.ret=1)}farm(e,t){let n=e.o,r=this.get(n.id);if(!r||r.pr<1){this.next(e);return}if(e.ca>0&&e.cr!==0&&(e.ca=0),n.ret){this.haul(e,t);return}if(!n.s){if((this.gc.get(-r.id)||0)>3){let t=this.freeFarm(e);this.shift(-r.id,t?-t.id:null),t?n.id=t.id:(this.ev.push({e:`full`,p:e.p,k:-1,n:1}),this.next(e));return}n.s=1+e.id%8}let i=n.s*.7854+Math.floor(this.t/90)*1.1,a=r.x+ti(i)*2.9,o=r.z+ui(i)*2.9;if(V(a-e.x,o-e.z)>.6){if(this.walk(e,a,o),this.gapB(e.x,e.z,r)>.5)return}else e.path=null;if(!(r.fd>0)){if(!this.can(t,oi)){e.ca>1&&(n.ret=1),this.ev.push({e:`dry`,p:e.p,x:r.x,z:r.z});return}this.pay(t,oi),r.fd=600,this.ev.push({e:`sow`,id:r.id})}e.wk=1,e.act=this.t,e.cr=0;let s=Math.min(r.fd,or*(.85+.1*t.era)*t.m.g0*(t.ai&&t.ai.lvl===0?.8:1)/10);r.fd-=s,e.ca+=s,e.ca>=this.cap(t)&&(n.ret=1)}freeFarm(e){let t=null,n=1e9;for(let r of this.list)if(r.t===`frm`&&r.p===e.p&&r.pr>=1&&r.hp>0&&(this.gc.get(-r.id)||0)<3){let i=V(r.x-e.x,r.z-e.z);i<n&&(n=i,t=r)}return t}build(e,t){let n=e.o,r=this.get(n.id);if(!r){this.next(e);return}let i=this.bmax(r);if(r.pr>=1&&r.hp>=i)this.after(e,r,t);else if(!(this.gapB(e.x,e.z,r)<2.4))this.walk(e,r.x,r.z,r)&&this.gapB(e.x,e.z,r)>3&&(n.bad=(n.bad||0)+1,e.path=null,n.bad>3&&this.next(e));else if(e.path=null,e.wk=1,e.act=this.t,e.yaw=ci(e.yaw,ii(r.x-e.x,r.z-e.z),.4),r.pr<1){let e=r.bn===this.t?++r.bc:(r.bn=this.t,r.bc=1),t=(e===1?1:e===2?.7:e===3?.55:.4)/(B[r.t].t*10);r.pr=Math.min(1,r.pr+t),r.hp=Math.min(i,r.hp+t*i),r.pr>=.9999&&(r.pr=1,this.ev.push({e:`built`,id:r.id,t:r.t,p:r.p}))}else r.hp=Math.min(i,r.hp+i*.006/2)}after(e,t,n){if(e.q.length)return this.next(e);let r=new Set;for(let t of this.list)t.k===`u`&&t!==e&&t.o.t===`build`&&r.add(t.o.id);let i=null,a=44;for(let t of this.list)if(t.k===`b`&&t.p===e.p&&t.pr<1&&t.hp>0&&!r.has(t.id)){let n=this.gapB(e.x,e.z,t);n<a&&(a=n,i=t)}if(i){this.order(e,{t:`build`,id:i.id}),e.path=null;return}if(t.t===`frm`&&t.p===e.p){this.order(e,{t:`farm`,id:t.id}),e.path=null;return}if(B[t.t].drop){let n=Math.floor(t.x/2),r=Math.floor(t.z/2),i=null,a=1e9;for(let t of[0,3,4,1]){let o=this.findNode(e,t,n,r,9);if(o){let e=V(o.x-n,o.y-r);e<a&&(a=e,i=o)}}if(i){this.order(e,{t:`gath`,n:i.i,k:i.k}),e.path=null;return}}let o=null,s=40;for(let t of this.list)if(t.k===`b`&&t.p===e.p&&t.pr<1&&t.hp>0){let n=this.gapB(e.x,e.z,t);n<s&&(s=n,o=t)}o?(this.order(e,{t:`build`,id:o.id}),e.path=null):this.next(e)}building(e){let t=B[e.t],n=this.P[e.p];if(e.cd>0&&e.cd--,e.pr<1)return;if(!t.wall&&!t.flat&&e.hp<this.bmax(e)*.33&&this.t-e.hit<900&&(e.hp-=this.bmax(e)*22e-5,e.hp<=0)){this.kill(e,null);return}if(e.t===`oil`){let t=this.nodeIn(e);if(t&&t.a>0){let e=cr*n.m.g4/10;t.a-=e,n.res[4]+=e,n.st.g[4]+=e,this.dirty.add(t.i)}}if(t.atk&&e.cd<=0){let r=e.tg?this.get(e.tg):null,i=t.r+(n.era>=5?5:0)+n.m.rr,a={x:e.x,z:e.z,p:e.p,tg:e.tg};if((!r||this.gapB(r.x,r.z,e)>i||!this.seen(n.team,r.x,r.z))&&(r=this.t%5==e.id%5?this.seek(a,{dt:n.era>=5?`mg`:n.era===4?`gun`:`arrow`},i+e.w,0):null,e.tg=r?r.id:0),r){let i=1+Math.floor(e.gn/2);e.cd=Math.round(t.cd*10*(n.era>=5?.5:1));for(let a=0;a<i;a++)this.fire(e,n.era>=4?`ball`:`arrow`,e.x+(a%3-1),e.z+a%2,r,t.atk*(1+n.era*.22)*(n.era>=5?.65:1),n.era>=5?`mg`:n.era===4?`gun`:`arrow`,0,0,0,.85)}}let r=e.q[0];if(!r)return;let i=(r.k===`u`?z[r.id].t/n.m.trn:r.k===`t`?ai[r.id].t:pr[n.era+1].t)*10;if(r.k===`u`&&e.qp===0&&n.pop+z[r.id].pop>n.cap)e.wait=1;else if(e.wait=0,!(++e.qp<i)){if(r.k===`u`){let t=z[r.id];if(n.pop+t.pop>n.cap){e.qp=i-1,e.wait=1;return}e.q.shift(),e.qp=0;let a=e.ral,o=t.cls===`air`&&!t.hover?[e.x,e.z]:this.freeNear(e,a?a.x:e.x+3,a?a.z:e.z+30),s=this.addUnit(r.id,e.p,o[0],o[1]);if(s.yaw=a?ii(a.x-o[0],a.z-o[1]):0,s.ty=s.yaw,s.am!==void 0&&(s.hm=e.id),n.pop+=t.pop,this.ev.push({e:`born`,id:s.id,p:e.p,b:e.id,t:s.t}),a&&(t.cls!==`air`||t.hover)){let e=a.n>=0?this.nodes[a.n]:null,t=a.id?this.get(a.id):null;if(s.t===`wrk`&&e){let t=e.a>0&&(this.gc.get(e.i)||0)<mr[e.k].max?e:this.findNode(s,e.k,e.x,e.y,12);s.o=t?{t:`gath`,n:t.i,k:t.k}:{t:`move`,x:a.x,z:a.z}}else if(s.t===`wrk`&&t&&t.k===`b`)s.o=t.t===`frm`&&t.pr>=1?{t:`farm`,id:t.id}:{t:`build`,id:t.id};else{let e=this.openTile(a.x+this.rng.range(-3,3),a.z+this.rng.range(-3,3),n.team);s.o={t:`move`,x:e[0],z:e[1]}}}}else r.k===`t`?(e.q.shift(),e.qp=0,this.research(n,r.id)):(e.q.shift(),e.qp=0,this.advance(n))}}nodeIn(e){for(let t=e.tz;t<e.tz+e.h;t++)for(let n=e.tx;n<e.tx+e.w;n++){let e=this.nodeAt[t*this.N+n];if(e>=0)return this.nodes[e]}return null}rescale(e,t){let n=new Map;for(let t of this.list)t.k===`b`&&t.p===e.i&&n.set(t,this.bmax(t));t();for(let[e,t]of n)e.hp=e.hp*this.bmax(e)/t}research(e,t){if(e.tech.includes(t))return;let n=ai[t];this.rescale(e,()=>{e.tech.push(t);for(let t in n.e)e.m[t]+=n.e[t]}),this.ev.push({e:`tech`,p:e.i,id:t})}advance(e){this.rescale(e,()=>{e.era++}),this.ev.push({e:`era`,p:e.i,era:e.era})}save(){let e=e=>{let t=[],n=e[0],r=0;for(let i=0;i<e.length;i++)e[i]===n?r++:(t.push(n,r),n=e[i],r=1);return t.push(n,r),t};return{v:1,set:this.set,t:this.t,rs:this.rng.s,nid:this.nid,over:this.over,P:this.P,L:this.list,pj:this.pj,pq:this.pq,nd:[...this.dirty].sort((e,t)=>e-t).map(e=>[e,this.nodes[e].a]),vis:this.vis.map(e)}}static load(t){t=JSON.parse(JSON.stringify(t));let n=new e({...t.set,fresh:!1});n.set=t.set,n.t=t.t,n.rng.s=t.rs,n.nid=t.nid,n.over=t.over,n.P=t.P,n.list=t.L,n.pj=t.pj,n.pq=t.pq,n.E.clear();for(let e of n.list)n.E.set(e.id,e),e.k===`b`&&e.hp>0&&n.stampB(e,!0);for(let[e,r]of t.nd){let t=n.nodes[e],i=t.y*n.N+t.x;t.a=r,n.dirty.add(e),r<=0&&(n.nodeAt[i]=-1,n.block[i]&=-5)}return t.vis.forEach((e,t)=>{let r=0;for(let i=0;i<e.length;i+=2)n.vis[t].fill(e[i],r,r+e[i+1]),r+=e[i+1]}),n.light=_v(n.t),n.rain=ey(n.t,t.set.seed),n}sum(){let e=0x811c9dc5^this.t^this.rng.s,t=new Float64Array(1),n=new Int32Array(t.buffer),r=r=>{t[0]=r+0,e=Math.imul(e^n[0],16777619),e=Math.imul(e^n[1],16777619),e^=e>>>15};for(let e of this.list)r(e.id),r(e.x),r(e.z),r(e.hp),r(e.k===`u`?e.mor:e.pr);for(let e of this.P)for(let t of e.res)r(t);return e>>>0}},ny=(e,t,n)=>e+(t-e)*n,ry=(e,t,n)=>Math.min(n,Math.max(t,e)),iy=(e,t,n)=>(n=ry((n-e)/(t-e),0,1))*n*(3-2*n),ay={low:{dpr:1.2,shadow:1024,msaa:0,grass:0,detail:0,normals:!1,bloom:1,small:1},mid:{dpr:1.35,shadow:2048,msaa:2,grass:16e3,detail:1,normals:!0,bloom:1,small:0},high:{dpr:1.75,shadow:4096,msaa:4,grass:42e3,detail:1,normals:!0,bloom:1,small:0}},oy=class{constructor(e,t){this.r=e,this.q=t,this.cam=new l(-1,1,1,-1,0,1);let n=new pt;n.setAttribute(`position`,new a(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new fe(n),this.m.frustumCulled=!1,this.sc=new rt,this.sc.add(this.m);let r=(e,t)=>new I({vertexShader:`varying vec2 v; void main(){ v = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1});this.down=r(`varying vec2 v; uniform sampler2D t; uniform vec2 px; uniform float th; void main(){ vec3 c = vec3(0.); float w = 0.; for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) { vec3 s = min(texture2D(t, v+vec2(x,y)*px).rgb, vec3(24.)); float k = 1./(1.+dot(s,vec3(.33))*th); c += s*k; w += k; } c /= w; if (th > 0.) { float l = max(c.r,max(c.g,c.b)); c *= smoothstep(.9, 2.2, l); } gl_FragColor = vec4(c,1.); }`,{t:{value:null},px:{value:new nn},th:{value:0}}),this.up=r(`varying vec2 v; uniform sampler2D t, b; uniform vec2 px; uniform float k; void main(){ vec3 c = vec3(0.); for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) c += texture2D(t, v+vec2(x,y)*px).rgb*float((2-abs(x))*(2-abs(y))); gl_FragColor = vec4(c/16.*k+texture2D(b, v).rgb, 1.); }`,{t:{value:null},b:{value:null},px:{value:new nn},k:{value:.8}}),this.out=r(`varying vec2 v; uniform sampler2D t, b; uniform float ex, time, night, sharp, fade; uniform vec2 px; 
      vec3 agx(vec3 c){ c = mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*c; c = clamp((log2(max(c,1e-7))+12.47393)/16.5, 0., 1.); vec3 x2 = c*c, x4 = x2*x2; return 15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232; }
      void main(){ vec3 c = texture2D(t, v).rgb; vec3 n = (texture2D(t, v+vec2(px.x,0.)).rgb+texture2D(t, v-vec2(px.x,0.)).rgb+texture2D(t, v+vec2(0.,px.y)).rgb+texture2D(t, v-vec2(0.,px.y)).rgb)*.25; c = max(vec3(0.), c+(c-min(n, c*3.+.1))*sharp); c += texture2D(b, v).rgb*.085; vec2 q = v-.5; c *= 1.-dot(q,q)*.4; c = agx(c*ex);
        float l = dot(c, vec3(.2126,.7152,.0722)); c = mix(vec3(l), c, mix(1.28, 1.02, night)); c = pow(max(c, 0.), vec3(1.08)); c = mix(c, c*vec3(1.035,1.,.955), .8*(1.-night)); c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233))+time)*43758.5453)-.5)/190.; gl_FragColor = vec4(mix(c, vec3(.02,.025,.03), fade), 1.); }`,{t:{value:null},b:{value:null},ex:{value:1},time:{value:0},night:{value:0},sharp:{value:.22},px:{value:new nn},fade:{value:0}})}size(e,t){for(let e of[this.rt,...this.lv||[]])e&&e.dispose();let n={type:le,depthBuffer:!1,minFilter:k,magFilter:k};this.rt=new tt(e,t,{...n,depthBuffer:!0,samples:this.q.msaa}),this.lv=[];let r=e,i=t;for(let e=0;e<5;e++)r=Math.max(2,r>>1),i=Math.max(2,i>>1),this.lv.push(new tt(r,i,n));this.ul=this.lv.slice(0,4).map(e=>new tt(e.width,e.height,n)),this.w=e,this.h=t}pass(e,t){this.m.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}run(e,t){let n=this.r;n.setRenderTarget(this.rt),n.clear(),n.render(e,t);let r=this.rt.texture,i=this.w,a=this.h;this.lv.forEach((e,t)=>{let n=this.down.uniforms;n.t.value=r,n.px.value.set(1/i,1/a),n.th.value=+!t,this.pass(this.down,e),r=e.texture,i=e.width,a=e.height});for(let e=3;e>=0;e--){let t=this.up.uniforms;t.t.value=r,t.b.value=this.lv[e].texture,t.px.value.set(1/i,1/a),this.pass(this.up,this.ul[e]),r=this.ul[e].texture,i=this.ul[e].width,a=this.ul[e].height}let o=this.out.uniforms;o.t.value=this.rt.texture,o.b.value=r,o.px.value.set(1/this.w,1/this.h),this.pass(this.out,null)}},sy=class{constructor(e,t,n,r){this.A=t,this.q={...ay[n]},this.audio=r;let i=this.r=new gp({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1});i.toneMapping=0,i.outputColorSpace=F,i.shadowMap.enabled=!0,i.shadowMap.type=1,i.autoClear=!1,i.info.autoReset=!0,i.setClearColor(658704,1);let a=new po(i);this.envRT=a.fromEquirectangular(t.env),a.dispose(),_h.uNoise.value=t.noise,this.post=new oy(i,this.q),this.cam={x:0,z:0,dist:62,yaw:0,tx:0,tz:0,td:62,tyaw:0,shake:0},this.camera=new _t(34,1,1,900),this.fr=new v,this.sp=new st,this.time=0,this.scale=1,this.ft=16,this.team=0,this.me=0,this.reveal=!1,this.resize(),this.portraits=new Map}open(e,t){this.close(),this.w=e,this.me=t,this.team=e.P[t]?.team??0;let n=this.scene=new rt;n.environment=this.envRT.texture,n.matrixWorldAutoUpdate=!0,_h.uTeam.value=[0,1,2,3,4,5].map(e=>_h.uTeam.value[e]),this.sun=new ie(0xffffff,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(this.q.shadow,this.q.shadow),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.07,this.sun.shadow.radius=1.6,n.add(this.sun,this.sun.target),this.ter=new lg(e,this.A,this.q),n.add(this.ter.group),this.trees=new pg(e,this.A,this.q),n.add(this.trees.mesh),this.fx=new gg(this.A),n.add(this.fx.mesh),this.marks=new _g,n.add(this.marks.ring.m,this.marks.bar.m,this.marks.trace.m),this.army=new p0(this),this.town=new h0(this),this.land=new g0(this),this.deer=e.nodes.filter(e=>e.k===2),this.q.grass?(this.grass=function(e,t,n){let r=new de,i=[],o=[];for(let e=0;e<6;e++){let t=i.length/4;for(let[t,n]of[[-1,0],[1,0],[-.7,.5],[.7,.5],[0,1]])i.push(t,n,e,0);o.push(t,t+1,t+3,t,t+3,t+2,t+2,t+3,t+4)}r.setAttribute(`position`,new a(new Float32Array(i.filter((e,t)=>t%4!=3)),3)),r.setIndex(o);let s=new Float32Array(t*4);for(let e=0;e<t;e++)s[e*4]=Math.random()*n,s[e*4+1]=Math.random()*n,s[e*4+2]=Math.random(),s[e*4+3]=Math.random();r.setAttribute(`iG`,new ut(s,4)),r.instanceCount=t;let c={..._h,uCA:{value:e.ta},uCB:{value:e.tb},uCen:{value:new nn},uSpan:{value:n}},l=new I({uniforms:c,side:2,vertexShader:eg+ug+`attribute vec4 iG; uniform sampler2D uHgt, uCA, uCB; uniform vec2 uCen, uWind; uniform float uSpan; varying vec3 vC, vP; varying float vH;
    void main(){ vec2 w = iG.xy+floor((uCen-iG.xy)/uSpan+.5)*uSpan; vec2 q = w/uMap; vec4 ca = texture2D(uCA, q), cb = texture2D(uCB, q); float V = uMap*.5+1.; float h = texture2D(uHgt, (w*.5+.5)/V).r; float k = 1.-max(max(ca.g*1.1, ca.b*1.6), max(ca.a*1.3, max(max(cb.r, cb.g*2.), max(cb.b*1.5, max(cb.a*1.4, ca.r*.55))))); k *= step(.3,h)*step(0.,q.x)*step(0.,q.y)*step(q.x,1.)*step(q.y,1.); float fd = length(w-uCen)/uSpan*2.; k *= smoothstep(1.,.75,fd);
      float nb = texture2D(uNoise, w*.021).b; float s = (.2+.3*iG.z)*smoothstep(.3,.75,k)*(.35+nb*1.3); float b = position.z, an = b*1.05+iG.w*6.28, ln = .25+.35*fract(iG.w*17.+b*.37); vec2 dir = vec2(sin(an), cos(an)); float t = position.y; vec2 side = vec2(dir.y, -dir.x); float gust = texture2D(uNoise, w*.01-uTime*uWind*.05).b; vec2 off = dir*(.06+t*t*ln*s*1.1)+side*position.x*.02*(1.+s)+uWind*t*t*s*(gust*1.1-.25+sin(uTime*3.+w.x+b)*.06);
      vec3 p = vec3(w.x+off.x, h+t*s*(1.-.3*ln), w.y+off.y); vP = p; vH = t; vec3 g = grassTone(w, h, texture2D(uNoise, w*.013).b, texture2D(uNoise, w*.0031).b); vC = g*(.55+iG.z*.3)*mix(vec3(1.), vec3(1.15,1.05,.8), t*iG.w); gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); if (s < .05) gl_Position = vec4(0.,0.,-9.,1.); }`,fragmentShader:eg+`uniform vec3 uSunCol, uSkyCol, uSunDir; varying vec3 vC, vP; varying float vH; void main(){ float cs = cloudShade(vP.xz); vec3 c = vC*(.5+.85*vH)*(uSunCol*cs*(.35+.6*max(uSunDir.y,0.))+uSkyCol*.95); c = worldFinish(c, vP, length(cameraPosition-vP)); gl_FragColor = vec4(c, 1.); }`}),u=new fe(r,l);return u.frustumCulled=!1,u.userData.u=c,u}(this.ter,this.q.grass,74),n.add(this.grass)):this.grass=null;for(let t of e.nodes)t.k===0&&t.a<=0&&this.trees.hide(t.i);let r=e.map.starts[t]||[e.N/2,e.N/2];Object.assign(this.cam,{x:r[0]*2,z:r[1]*2+4,tx:r[0]*2,tz:r[1]*2+4,dist:60,td:60,yaw:0,tyaw:0}),this.now=0,this.al=1,this.ter.fog(e.vis[this.team],1),this.tick([]),this.sel=[],this.flash=[]}close(){if(this.scene){this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material!==this.post.out&&e.material.dispose(),e.customDepthMaterial?.dispose()});for(let e of[this.ter.ht,this.ter.ft,this.ter.ta,this.ter.tb])e.dispose();this.sun.shadow.map?.dispose(),this.scene=null,this.w=null}}col(e){return this.w.P[e].color}sees(e){return this.reveal||this.w.P[e.p].team===this.team||this.w.seen(this.team,e.x,e.z)}seesAt(e,t){return this.reveal||this.w.seen(this.team,e,t)}inView(e,t,n){return this.sp.center.set(e,this.ter.at(e,t)+2,t),this.sp.radius=n+3,this.fr.intersectsSphere(this.sp)}sound(e,t,n,r=1){if(!this.audio||!this.seesAt(t,n))return;let i=1-Math.hypot(t-this.cam.x,n-this.cam.z)/(40+this.cam.dist);i>0&&this.audio.at(e,i*i*r*Math.min(1,50/this.cam.dist),ry((t-this.cam.x)*Math.cos(this.cam.yaw)/60,-1,1))}shake(e,t,n){let r=Math.hypot(e-this.cam.x,t-this.cam.z);r<60&&(this.cam.shake=Math.min(1,this.cam.shake+n*(1-r/60)*.5))}tick(e){let t=this.w;this.army.now=this.now;for(let n of e)if(n.e===`node`){if(t.nodes[n.i].k===0){let e=this.trees.cut(n.i,n.x,n.z);e&&this.seesAt(e[0],e[2])&&(this.sound(`tree`,e[0],e[2]),this.fx.burst(`dust`,e[0],e[1]+.3,e[2],5,2,1,1.4,.3,1.3,.6),this.land.stumps.push([e[0],e[2]]),this.land.stumps.length>220&&this.land.stumps.shift(),this.land.dirty=1)}else this.land.dirty=1}else if(n.e===`raze`)this.town.raze(n);else if(n.e===`built`||n.e===`place`){if(this.land.dirty=1,n.e===`built`){let e=t.get(n.id);e&&this.seesAt(e.x,e.z)&&(this.fx.burst(`dust`,e.x,this.ter.at(e.x,e.z)+.3,e.z,10+e.w,4,1.4,1.6,.5,2.4,e.w),this.sound(`built`,e.x,e.z))}}else n.e===`up`?this.fx.burst(`dust`,n.x,this.ter.at(n.x,n.z)+.5,n.z,8,2,2,1,.4,1.6,1):this.army.event(n,t);this.army.tick(t),this.town.tick(t),this.land.dirty&&t.t%5==0&&(this.land.build(),this.land.dirty=0),this.tickAt=this.now}light(){let e=this.w.t+this.al,t=gv(e),n=_v(e),r=ey(e,this.w.set.seed),i=t<.73?t/.73:t>.97?(t-1)/.73:0,a=ny(.3,1.02,Math.sin(ry(i*.96+.09,0,1)*Math.PI)),o=ny(1.15,-1.25,ry(i,0,1)),s=1-n;this.night=s;let c=ny(a,.85,iy(.35,.65,s)),l=ny(o,.6,iy(.35,.65,s));_h.uSunDir.value.set(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)*.75+.18).normalize();let u=1-iy(.28,.75,a),d=_h.uSunCol.value.setRGB(3.9,ny(3.55,2.5,u),ny(3.05,1.35,u)).multiplyScalar(n*(1-.72*r)),f=iy(.45,.9,s);d.r+=.2*f,d.g+=.3*f,d.b+=.52*f,this.sun.color.copy(d),this.sun.intensity=1,_h.uSkyCol.value.setRGB(ny(.58,.6,u),ny(.74,.62,u),ny(1.02,.74,u)).multiplyScalar(ny(.115,1,n)*(1-.25*r)),_h.uGndCol.value.setRGB(.34,.3,.22).multiplyScalar(ny(.08,1,n)),this.scene.environmentIntensity=ny(.11,.78,n)*(1-.25*r),_h.uFogCol.value.setRGB(ny(.5,.62,u),ny(.58,.52,u),ny(.68,.46,u)).multiplyScalar(ny(.05,1,n)*(1-.3*r)),_h.uFogDen.value=ny(.0013,.0045,r),_h.uNight.value=iy(.25,.8,s),_h.uWet.value+=(r-_h.uWet.value)*.01,_h.uClouds.value=ny(.75,.3,r)*ny(.2,1,n),this.rain=r,this.post.out.uniforms.ex.value=ny(1.6,1.12,n)*(1+.18*r),this.post.out.uniforms.night.value=s}resize(){let e=innerWidth,t=innerHeight,n=Math.min(this.q.dpr,devicePixelRatio||1)*this.scale;this.r.setPixelRatio(1),this.r.setSize(Math.round(e*n),Math.round(t*n),!1),this.post.size(Math.round(e*n),Math.round(t*n)),this.camera.aspect=e/t,this.camera.fov=e/t<1?46:34,this.camera.updateProjectionMatrix(),this.W=e,this.H=t}adapt(e){if(this.ft+=(e-this.ft)*.03,this.ac=(this.ac||0)+e,this.ac<2500||this.fixed)return;this.ac=0;let t=this.scale;this.ft>30&&t>.55?this.scale=Math.max(.55,t*.87):this.ft<15.5&&t<1&&(this.scale=Math.min(1,t*1.08)),Math.abs(this.scale-t)>.01&&this.resize()}move(e){let t=this.cam,n=this.w.N*2,r=1-Math.exp(-e*12);t.td=ry(t.td,16,this.maxDist||125),t.tx=ry(t.tx,6,n-6),t.tz=ry(t.tz,6,n-2),t.x+=(t.tx-t.x)*r,t.z+=(t.tz-t.z)*r,t.dist+=(t.td-t.dist)*r,t.yaw+=(t.tyaw-t.yaw)*r;let i=this.ter.at(t.x,t.z);t.y=t.y===void 0?i:t.y+(Math.max(i,0)-t.y)*(1-Math.exp(-e*4));let a=t.pitch??ny(.6,.93,iy(20,110,t.dist)),o=Math.sin(a)*t.dist,s=Math.cos(a)*t.dist;t.shake=Math.max(0,t.shake-e*1.8);let c=t.shake*t.shake*1.1,l=this.time*31;this.camera.position.set(t.x+Math.sin(t.yaw)*s+Math.sin(l)*c,t.y+o+Math.sin(l*1.3)*c,t.z+Math.cos(t.yaw)*s),this.camera.lookAt(t.x+Math.sin(l*.9)*c*.3,t.y+1,t.z),this.camera.updateMatrixWorld(),this.fr.setFromProjectionMatrix(new ft().multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse))}shadowBox(){let e=this.cam,t=this.sun,n=_h.uSunDir.value,r=ry(e.dist*.82+14,30,112),i=e.x-Math.sin(e.yaw)*e.dist*.12,a=e.z-Math.cos(e.yaw)*e.dist*.12,o=t.shadow.camera;Math.abs(o.right-r)>.01&&(o.left=-r,o.right=r,o.top=r,o.bottom=-r,o.near=1,o.far=420,o.updateProjectionMatrix());let s=r*2/this.q.shadow,c=new ro(n.z,0,-n.x).normalize(),l=new ro().crossVectors(n,c),u=new ro(i,e.y,a),d=Math.round(u.dot(c)/s)*s,f=Math.round(u.dot(l)/s)*s,p=u.dot(n);u.copy(c).multiplyScalar(d).addScaledVector(l,f).addScaledVector(n,p),t.target.position.copy(u),t.position.copy(u).addScaledVector(n,200),t.target.updateMatrixWorld(),t.updateMatrixWorld()}frame(e,t,n){this.scene&&(this.time+=e,this.now+=e,this.al=t,_h.uTime.value=this.time,_h.uReveal.value=+!!this.reveal,this.move(e),this.light(),this.shadowBox(),this.fa=(this.fa||0)+e,this.fa>.07&&(this.ter.fog(this.w.vis[this.team],1-Math.exp(-this.fa*5)),this.fa=0),this.grass&&(this.grass.userData.u.uCen.value.set(this.cam.x-Math.sin(this.cam.yaw)*6,this.cam.z-Math.cos(this.cam.yaw)*6),this.grass.visible=this.cam.dist<88),this.trees.tick(e),this.army.frame(e,t,this.now),this.town.frame(e,this.now),this.marks.begin(),n&&n(this),this.marks.end(),this.rain>.2&&this.drops(e),this.ter.flush(),this.fx.flush(this.time),this.post.out.uniforms.time.value=this.time%17,this.post.run(this.scene,this.camera))}drops(e){let t=this.cam,n=Math.min(40,e*900*this.rain);for(let e=0;e<n;e++){let e=t.dist*.7+8,n=t.x+(Math.random()-.5)*2*e,r=t.z+(Math.random()-.5)*2*e,i=Math.max(0,this.ter.at(n,r));this.marks.tracer(this.time,n+1.5,i+13,r,n,i,r,42,1.3,.1,.12,.14),Math.random()<.3&&this.fx.put(`splash`,n,i+.05,r,0,.7,0,.25,.1,.35,.3)}}ray(e,t){return new ro(e/this.W*2-1,1-t/this.H*2,.5).unproject(this.camera).sub(this.camera.position).normalize()}ground(e,t){let n=this.camera.position,r=this.ray(e,t);if(r.y>-.01)return null;let i=(n.y-40)/-r.y,a=Math.max(0,i),o=2;for(let e=0;e<400;e++){let e=n.x+r.x*a,t=n.y+r.y*a,i=n.z+r.z*a;if(t<=Math.max(0,this.ter.at(e,i))){if(o<.05)return{x:e,z:i,y:t};a-=o,o/=4}a+=o}return null}project(e,t,n){let r=(this.pv||=new ro).set(e,t,n).project(this.camera);return[(r.x*.5+.5)*this.W,(.5-r.y*.5)*this.H,r.z]}portrait(e,t,n,r=0,i=128){let a=`${e}${t}${n}${r}`;if(this.portraits.has(a))return this.portraits.get(a);let o=new rt;o.environment=this.envRT.texture,o.environmentIntensity=.9;let s=new ie(0xfff0d8,3.4);s.position.set(-3,5,4),o.add(s);let c=new ie(0x9fc0ff,1.6);c.position.set(4,3,-5),o.add(c);let l={};for(let e of[`uFow`,`uReveal`,`uClouds`,`uFogDen`,`uNight`,`uWet`])l[e]=_h[e].value;Object.assign(_h.uReveal,{value:1}),_h.uClouds.value=0,_h.uFogDen.value=0,_h.uNight.value=.35,_h.uWet.value=0;let u=[],d,f,p=.55,m=(e,t,n,i,a,s)=>{let c=this.A.models[e],l=t&&dh[t],d=new og(this.A,c,{rig:!!t,piv:l&&l[1]?l[1]:null,normals:!0,xray:!1},1);return d.begin(),d.add(i,0,a,p,t?n:1,t?n:1,+!t,0,s,0,0,r,1,0,.9,.3),d.end(),o.add(d.mesh),u.push(d),c};if(e===`u`){let e=t===`wrk`?{rig:`man`,hold:`no`,models:[[`wrk0`,`wrk1`,`wrk1`,`wrk2`,`wrk2`,`wrk3`,`wrk4`][n]]}:t===`sct`&&n?t0.sct1:t0[t],r=dh[e.rig],i=this.A.clips[e.rig],a=i[`idle_`+(e.hold0||e.hold)]||i.idle,o=m(`u_`+e.models[0],e.rig,a.row+1,0,0,1);d=o.lo,f=o.hi,e.rig===`man`?(d=[-.5,.78,-.4],f=[.5,1.95,.5]):(e.rig===`rider`||e.rig===`cart`)&&(d=[-.6,.7,-1],f=[.6,2.75,1.3]),r&&(p=.8)}else{let e=ar[n];for(;e<4&&!this.A.models[`b_${t}${e}`];)e++;e>3&&(e=3);let r=m(`b_${t}${e}`,null,1,0,0,1);d=r.lo,f=r.hi,p=.6}u[0].arr[3]=p,u[0].ib.needsUpdate=!0;let h=new ro((d[0]+f[0])/2,(d[1]+f[1])/2,(d[2]+f[2])/2).applyAxisAngle(new ro(0,1,0),p),g=Math.hypot(f[0]-d[0],f[1]-d[1],f[2]-d[2])/2,_=new _t(24,1,.1,200),v=g/Math.sin(.209)*.86;_.position.set(h.x,h.y+v*(e===`b`?.46:.24),h.z+v*.9),_.lookAt(h);let y=this.prt||=new tt(i,i,{samples:4,type:le}),b=this.prt2||=new tt(i,i),x=this.r;x.setRenderTarget(y),x.setClearColor(0,0),x.clear();let S=x.shadowMap.enabled;x.shadowMap.enabled=!1,x.render(o,_),x.shadowMap.enabled=S,x.setClearColor(658704,1),this.pm||=new I({uniforms:{t:{value:null}},vertexShader:`varying vec2 v; void main(){ v = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D t; void main(){ vec4 c = texture2D(t, v); vec3 q = c.rgb/max(c.a,.01); q = q*(2.51*q+.03)/(q*(2.43*q+.59)+.14); gl_FragColor = vec4(pow(q, vec3(.4545)), c.a); }`,depthTest:!1,transparent:!1,blending:0}),this.pm.uniforms.t.value=y.texture,this.post.pass(this.pm,b);let C=new Uint8Array(i*i*4);x.readRenderTargetPixels(b,0,0,i,i,C),x.setRenderTarget(null);let w=document.createElement(`canvas`);w.width=w.height=i;let T=new ImageData(i,i);for(let e=0;e<i;e++)T.data.set(C.subarray((i-1-e)*i*4,(i-e)*i*4),e*i*4);w.getContext(`2d`).putImageData(T,0,0);let E=w.toDataURL(`image/png`);for(let e of u)e.mesh.geometry.dispose(),e.mat.dispose();for(let e in l)_h[e].value=l[e];return this.portraits.set(a,E),E}},cy={food:`<path d="M12 21V9"/><path d="M12 12c-3 0-4.5-1.6-4.5-4.2 2.9 0 4.5 1.5 4.5 4.2zM12 12c3 0 4.5-1.6 4.5-4.2-2.9 0-4.5 1.5-4.5 4.2zM12 17c-3 0-4.5-1.6-4.5-4.2 2.9 0 4.5 1.5 4.5 4.2zM12 17c3 0 4.5-1.6 4.5-4.2-2.9 0-4.5 1.5-4.5 4.2zM12 8.500c-1.700-1.600-1.700-4 0-5.500 1.700 1.500 1.700 3.900 0 5.500z"/>`,wood:`<ellipse cx="6.500" cy="12" rx="2.800" ry="4.800"/><path d="M6.500 7.200H18c1.500 0 2.800 2.100 2.800 4.800s-1.300 4.800-2.800 4.800H6.500M6.500 10.500v3M11 10h5M13 14h5"/>`,stone:`<path d="M4 17l2.500-7 5-4 6 2.500L20.500 15l-3 4h-10zM6.500 10l5 3 6-4.500M11.500 13l-1 6"/>`,metal:`<path d="M3.500 17l2-6h7l2 6zM10 11l2-5h7l2 5h-8.500M14.500 17h6L21 11"/>`,fuel:`<path d="M12 3.500c3.500 4.500 5.500 7.200 5.500 10.200a5.500 5.500 0 0 1-11 0c0-3 2-5.700 5.500-10.200zM9.500 14.500a2.600 2.600 0 0 0 2.500 2.500"/>`,pop:`<circle cx="12" cy="7.500" r="3.500"/><path d="M5 20c0-4.200 3-6.800 7-6.800s7 2.600 7 6.800"/>`,idle:`<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.500l3.500 2"/>`,army:`<path d="M5 4l12 13M19 4L7 17M4.500 15l4.500 4.500M19.500 15L15 19.500M6 18l-2 2M18 18l2 2"/>`,menu:`<path d="M4 7h16M4 12h16M4 17h16"/>`,chat:`<path d="M4 5h16v11H11l-4.500 4v-4H4z"/>`,sound:`<path d="M4 10v4h3.500L12 18V6L7.500 10zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>`,mute:`<path d="M4 10v4h3.500L12 18V6L7.500 10zM16 10l5 5M21 10l-5 5"/>`,music:`<path d="M9 18V6l10-2v11"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="15" r="2.500"/>`,help:`<path d="M8.500 9a3.500 3.500 0 1 1 5 3.200c-1 .6-1.500 1.300-1.500 2.300M12 18v.5"/><circle cx="12" cy="12" r="9.500"/>`,stop:`<rect x="6.500" y="6.500" width="11" height="11" rx="1"/>`,attack:`<path d="M5 19L17.500 6.500M14 5l5.500-.5L19 10M4.500 15.500l4 4"/>`,aggr:`<path d="M12 3v5M12 16v5M3 12h5M16 12h5"/><circle cx="12" cy="12" r="3"/>`,def:`<path d="M12 3.500l7 2.500v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6z"/>`,hold:`<path d="M12 3.500l7 2.500v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6zM8.500 12h7"/>`,up:`<path d="M12 20V6M6 11.500L12 5.500l6 6M6 20h12"/>`,out:`<path d="M11 4H5v16h6M14 8l4 4-4 4M18 12H9"/>`,del:`<path d="M5 7h14M9 7V4.500h6V7M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5"/>`,bell:`<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4"/>`,build:`<path d="M4 20l8-8M10 6l3-3 6 6-3 3zM12 8l-3.500 3.500 4 4L16 12"/>`,back:`<path d="M10 6l6 6-6 6"/>`,era:`<path d="M6 3.500h12M6 20.500h12M7.500 3.500c0 5 9 6 9 12v5M16.500 3.500c0 5-9 6-9 12v5"/>`,cancel:`<path d="M6 6l12 12M18 6L6 18"/>`,box:`<rect x="4.500" y="4.500" width="15" height="15" rx="1" stroke-dasharray="3.500 2.500"/>`,trade:`<path d="M4 9h14l-4-4M20 15H6l4 4"/>`,tech:`<path d="M9.500 3.500h5M10.500 3.500v6L5 18.500A1.500 1.500 0 0 0 6.500 21h11a1.500 1.500 0 0 0 1.500-2.500l-5.500-9v-6M8 15h8"/>`,supply:`<path d="M4 9l8-4.500L20 9v7l-8 4.500L4 16zM4 9l8 4.500L20 9M12 13.500v7"/>`,morale:`<path d="M6 21V4M6 4.500c4-2 7 2 12 0v8c-5 2-8-2-12 0"/>`,pause:`<path d="M8.500 5.500v13M15.500 5.500v13"/>`,play:`<path d="M8 5l11 7-11 7z"/>`,full:`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,link:`<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.300 1.300M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.300-1.300"/>`},Y=(e,t=``)=>`<svg class="ic ${t}" viewBox="0 0 24 24" aria-hidden="true">${cy[e]||cy.help}</svg>`,ly=[`food`,`wood`,`stone`,`metal`,`fuel`],uy=e=>({g:`tech`,a:`attack`,r:`aggr`,d:`def`,l:`supply`,h:`morale`,b:`build`,c:`supply`,w:`wood`,f:`food`,m:`metal`})[e[0]]||`tech`,dy=class{constructor(e){this.g=e,this.box=document.getElementById(`tags`),this.c=[],this.on=!0}open(){let e=this.g.w,t=e.N,n=new Uint8Array(e.nodes.length);this.box.innerHTML=``,this.c=[],this.of=new Int32Array(e.nodes.length).fill(-1),this.kn=Float32Array.from(e.nodes,e=>mr[e.k].a),this.hv=this.add(`hov`);for(let r of e.nodes){if(n[r.i])continue;let i=r.k?4:2,a=r.k?7:8,o=[r],s=[];for(n[r.i]=1;o.length;){let c=o.pop();s.push(c.i);for(let s=c.y-i;s<=c.y+i;s++)for(let l=c.x-i;l<=c.x+i;l++){if(l<0||s<0||l>=t||s>=t||Math.hypot(l-r.x,s-r.y)>a)continue;let i=e.nodeAt[s*t+l];i>=0&&!n[i]&&e.nodes[i].k===r.k&&(n[i]=1,o.push(e.nodes[i]))}}let c={k:r.k,ids:s,el:null,n:0};for(let e of s)this.of[e]=this.c.length;this.c.push(c)}this.count()}add(e){let t=document.createElement(`div`);return t.className=`tag `+(e||``),t.hidden=!0,this.box.append(t),t}put(e,t){e.h!==t&&(e.h=t,e.innerHTML=t,e.w=0)}left(e){return this.kn[e]}crew(e){let t=0,n=this.g.w,r=n.P[this.g.me].team;for(let i of n.list)i.k===`u`&&i.hp>0&&!i.gar&&n.P[i.p].team===r&&(e>0||Object.is(e,0)?i.o.t===`gath`&&i.o.n===e:i.o.t===`farm`&&i.o.id===-e)&&t++;return t}count(){let e=this.g,t=e.w,n=t.vis[e.v.team],r=t.P[e.me].team,i=new Map;for(let e of t.list)if(e.k===`u`&&e.hp>0&&e.o.t===`gath`&&t.P[e.p].team===r){let t=this.of[e.o.n];i.set(t,(i.get(t)||0)+1)}this.c.forEach((r,a)=>{let o=0,s=0,c=0,l=0;for(let i of r.ids){let r=t.nodes[i],a=n[r.y*t.N+r.x];(a||e.v.reveal)&&((a===2||e.v.reveal)&&(this.kn[i]=r.a),this.kn[i]<=0||r.k===5&&t.bldAt[r.y*t.N+r.x]||(o+=this.kn[i],s++,c+=r.x,l+=r.y))}if(!(this.on&&(r.k?s>0:s>=5))){r.el&&(r.el.hidden=!0),r.show=!1;return}r.show=!0,r.x=c/s*2+1,r.z=l/s*2+1,r.y=this.g.v.ter.at(r.x,r.z)+(r.k?2.6:8.5),r.el||=this.add(r.k?``:`wood`);let u=mr[r.k],d=i.get(a)||0,f=s*u.max;this.put(r.el,`${Y(ly[u.r])}<b>${s===1?u.n:u.g}</b><i>${Math.round(o).toLocaleString(`he`)}</i>${d?`<u>${Y(`pop`)}${r.k?`${d}/${f}`:d}</u>`:``}`)})}frame(){let e=this.g,t=e.v,n=t.W,r=t.H,i=performance.now();i-(this.at||0)>600&&(this.at=i,this.count(),this.ui=[...document.querySelectorAll(`#hud header,#minibox,#info,#cards,#todo,#side button`)].map(e=>e.getBoundingClientRect()).filter(e=>e.width).map(e=>[e.left,e.top,e.right,e.bottom]));let a=[...this.ui],o=e.hover,s=this.hv,c=null;if(o?.n&&!e.place){let e=o.n,n=mr[e.k];c=[e.x*2+1,t.ter.at(e.x*2+1,e.y*2+1)+(e.k?1.9:5.5),e.y*2+1,`${Y(ly[n.r])}<b>${n.n}</b><i>${Math.ceil(this.kn[e.i])}</i>${n.max?`<u>${Y(`pop`)}${this.crew(e.i)}/${n.max}</u>`:``}`]}else o?.e&&o.e.t===`frm`&&o.e.p===e.me&&o.e.pr>=1&&!e.place&&(c=[o.e.x,t.ter.at(o.e.x,o.e.z)+1.8,o.e.z,`${Y(`food`)}<b>שדה</b><i>${Math.ceil(o.e.fd??600)}</i><u>${Y(`pop`)}${this.crew(-o.e.id)}/3</u>`]);s.hidden=!c,c&&(this.put(s,c[3]),this.place(s,c[0],c[1],c[2],a,n,r,!0));let l=o?.n?this.of[o.n.i]:-1,u=this.c.filter((e,t)=>e.show&&(t!==l||e.k===0||e.ids.length>1));for(let e of u)e.d=Math.hypot(e.x-t.cam.x,e.z-t.cam.z);u.sort((e,t)=>(e.k?0:40)+e.d-(t.k?0:40)-t.d);for(let e of u)this.place(e.el,e.x,e.y,e.z,a,n,r)}place(e,t,n,r,i,a,o,s){let c=this.g.v.project(t,n,r);if(c[2]>1||c[0]<-60||c[1]<-20||c[0]>a+60||c[1]>o+30){e.hidden=!0;return}e.hidden=!1,e.w||(e.w=e.offsetWidth,e.ht=e.offsetHeight);let l=[c[0]-e.w/2-3,c[1]-e.ht-2,c[0]+e.w/2+3,c[1]+2];!s&&i.some(e=>l[0]<e[2]&&l[2]>e[0]&&l[1]<e[3]&&l[3]>e[1])?e.hidden=!0:(i.push(l),e.style.transform=`translate(${(c[0]-e.w/2).toFixed(1)}px,${(c[1]-e.ht).toFixed(1)}px)`)}panel(e){let t=this.g.w.nodes[e],n=mr[t.k],r=this.kn[e],i=this.crew(e);return`<div class="face res">${Y(ly[n.r])}</div><div class="t"><h3>${n.n}</h3><div class="bar hp"><s style="--v:${(r/n.a).toFixed(3)}"></s><em>${Math.ceil(r)}/${n.a}</em></div><p>${n.max?`${Y(`pop`)}${i} מתוך ${n.max} אזרחים. ${i>=n.max?`אין מקום לעוד.`:``} כשהוא נגמר, העובדים עוברים לשכן הקרוב.`:`מהעידן התעשייתי בונים עליו קידוח נפט. הכמות מוגבלת.`}</p></div>`}},fy=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),py=e=>document.getElementById(e),my=[`KeyQ`,`KeyW`,`KeyE`,`KeyR`,`KeyT`,`KeyA`,`KeyS`,`KeyD`,`KeyF`,`KeyG`,`KeyZ`,`KeyX`,`KeyC`,`KeyV`,`KeyB`],hy=e=>{let t=Math.floor(e/10);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},gy=(e,t)=>e.map((e,n)=>e?`<span class="${t&&t.res[n]<e?`lack`:``}">${Y(ly[n])}${e}</span>`:``).join(``),_y={inf:`Q`,rng:`W`,spr:`E`,wrk:`Q`,sct:`W`,cav:`Q`,tnk:`W`,sge:`Q`,ram:`W`,sup:`E`,aa:`R`,air:`Q`,hel:`W`},e2=e=>{try{return e&&localStorage.setItem(`elp-known`,`1`),localStorage.getItem(`elp-known`)}catch{return e||null}},t2=class{constructor(e){this.g=e,this.page=``,this.html={},this.msgs=[],this.mm=py(`mini`),this.mx=this.mm.getContext(`2d`),this.acts=new Map,this.tags=new dy(e),this.bind()}set(e,t){this.html[e]!==t&&(this.html[e]=t,py(e).innerHTML=t)}open(){let e=this.g.w;py(`bchat`).hidden=!this.g.s.net,this.html={},this.msgs=[],py(`log`).innerHTML=``,this.base(),this.tags.on=this.g.opt.tags,this.tags.open(),py(`hud`).dataset.era=e.P[this.g.me].era,document.documentElement.style.setProperty(`--team`,ea[e.P[this.g.me].color][1]),this.todo=e2()?null:[...n2]}base(){let e=this.g.w,t=e.N,n=this.bg=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`),i=r.createImageData(t,t),a=i.data;for(let n=0;n<t;n++)for(let r=0;r<t;r++){let i=n*t+r,o=e.height(r*2+1,n*2+1),s=e.height(r*2-1,n*2-1),c=104+o*4,l=118+o*2.4,u=66+o*4;if(e.block[i]&2&&(c=128,l=120,u=108),o<0){let e=Math.min(1,-o/2);c=84-42*e,l=124-44*e,u=134-30*e}let d=1+(o-s)*.1;a[i*4]=c*d,a[i*4+1]=l*d,a[i*4+2]=u*d,a[i*4+3]=255}r.putImageData(i,0,0),this.nod=document.createElement(`canvas`),this.nod.width=this.nod.height=t,this.fogc=document.createElement(`canvas`),this.fogc.width=this.fogc.height=t,this.fim=this.fogc.getContext(`2d`).createImageData(t,t),this.nodes()}nodes(){let e=this.g.w,t=this.nod.getContext(`2d`);t.clearRect(0,0,e.N,e.N);let n=[`#3f5a2c`,`#c0392b`,`#a87b4c`,`#e8e4da`,`#d98a3c`,`#111`];for(let r of e.nodes)r.a>0&&(t.fillStyle=n[r.k],t.fillRect(r.x-+(r.k===5),r.y-+(r.k===5),r.k===5?3:1,r.k===5?3:1))}refresh(){let e=this.g,t=e.w,n=t.P[e.me],r=e.selected(),i=[0,0,0,0,0],a=0,o=0;for(let n of t.list)if(n.k===`u`&&n.p===e.me&&n.hp>0){if(n.t===`wrk`){if(n.gar)continue;n.o.t===`idle`?a++:n.o.t===`gath`?i[mr[n.o.k].r]++:n.o.t===`farm`&&i[0]++}else z[n.t].atk&&o++}r.some(e=>e.t===`oil`)&&(i[4]=0),this.set(`res`,sr.map((e,t)=>t===4&&n.era<5&&n.res[4]<1?``:`<div class="r" title="${e}: ${i[t]} אזרחים אוספים">${Y(ly[t])}<b>${Math.floor(n.res[t])}</b><i>${t<4?i[t]:``}</i></div>`).join(``)+`<div class="r pop ${n.pop>=n.cap?`full`:``}" title="אוכלוסייה. בתים מגדילים את המקום">${Y(`pop`)}<b>${n.pop}/${n.cap}</b></div>`),this.set(`clock`,`<b>${pr[n.era].n}</b><span>${hy(t.t)}${e.s.ping>1?` · ${Math.round(e.s.ping)}ms`:``}</span>`),py(`hud`).dataset.era=n.era,this.set(`side`,`<button data-a="idle" class="${a?`hot`:``}" title="אזרח מובטל הבא ( . )">${Y(`idle`)}${a?`<em>${a}</em>`:``}</button><button data-a="army" title="כל הצבא ( , )">${Y(`army`)}${o?`<em>${o}</em>`:``}</button>${e.touch?`<button data-a="boxmode" class="${e.in.boxMode?`on`:``}" title="בחירה במלבן">${Y(`box`)}</button>${r.length?`<button data-a="none" title="ביטול בחירה">${Y(`cancel`)}</button>`:``}`:``}`),this.info(r,n),this.cards(r,n),this.prog(r),this.wonder(t),this.todo&&this.check(t,n),this.wait()}wonder(e){let t=e.P.filter(e=>e.wt>0&&e.alive);this.set(`wonder`,t.map(e=>`<div><b>${fy(e.name)}</b> מחזיק בפלא. ניצחון בעוד ${hy(ur-e.wt)}</div>`).join(``))}wait(){let e=this.g.s;this.set(`hold`,e.wait?`<div>ממתינים ל<b>${fy(e.wait)}</b>, החיבור שלו איטי</div>`:e.paused?`<div><b>המשחק מושהה</b><button data-a="pause">${Y(`play`)}להמשיך</button></div>`:``)}face(e,t,n,r){return`<img alt="" src="${this.g.v.portrait(e,t,n,r)}">`}info(e,t){let n=this.g,r=n.w;if(!e.length){if(n.node!==null&&this.tags.left(n.node)>0){py(`info`).hidden=!1,this.set(`info`,this.tags.panel(n.node));return}n.node=null,this.set(`info`,``),py(`info`).hidden=!0;return}if(py(`info`).hidden=!1,e.length===1){let t=e[0],i=t.p===n.me,a=r.P[t.p],o=a.color,s=i?``:`<span class="who" style="--c:${ea[o][1]}">${fy(a.name)}</span>`;if(t.k===`u`){let e=z[t.t];lr(e.line,a.era),this.set(`info`,`<div class="face" style="--c:${ea[o][1]}">${this.face(`u`,t.t,a.era,o)}</div><div class="t"><h3>${e.n}${t.vet?` <i class="vet">${`★`.repeat(t.vet)}</i>`:``}${s}</h3><div class="bar hp"><s data-v="hp"></s><em data-v="hpt"></em></div>${e.cls!==`wrk`&&e.cls!==`sup`&&i?`<div class="two"><div class="bar mor" title="מורל: באפס היחידה בורחת">${Y(`morale`)}<s data-v="mor"></s></div><div class="bar sup" title="אספקה: מתמלאת ליד מבנים ועגלות">${Y(`supply`)}<s data-v="sup"></s></div></div>`:``}<p class="st">${e.atk?`<span title="נזק להתקפה">${Y(`attack`)}${Math.round(e.atk*(e.r<4?a.m.am:a.m.ar)*(1+t.vet*.1))}</span>`:``}<span title="שריון">${Y(`def`)}${e.ar+([`veh`,`tnk`,`air`].includes(e.cls)?a.m.dv:a.m.df)}</span>${e.r>=4?`<span title="טווח במטרים">${Y(`aggr`)}${Math.round(e.r+(e.cls===`rng`?a.m.rr:0))} מ׳</span>`:``}${e.ammo?`<span title="פצצות">${Y(`box`)}${t.am}/${e.ammo}</span>`:``}${t.load===void 0?``:`<span title="מלאי אספקה">${Y(`supply`)}${Math.round(t.load)}</span>`}${t.cov?`<span class="ok">במחסה יער</span>`:``}${t.sup<=0?`<span class="bad">אין אספקה</span>`:``}${t.rt>0?`<span class="bad">בבריחה!</span>`:``}${t.ca>.5?`<span>${Y(ly[t.cr])}${Math.floor(t.ca)}</span>`:``}</p></div>`)}else{let e=B[t.t];r.bmax(t);let n=``;i&&t.q.length&&(n=`<div class="q">${t.q.map((e,n)=>`<button data-a="cancel:${t.id}:${n}" title="ביטול והחזר">${e.k===`u`?this.face(`u`,e.id,a.era,o):Y(e.k===`e`?`era`:uy(e.id))}${n?``:`<s data-v="qp"></s>`}</button>`).join(``)}${t.wait?`<span class="bad">אין מקום, צריך בתים</span>`:``}</div>`);let c=t.t===`oil`?r.nodeIn(t):null;this.set(`info`,`<div class="face" style="--c:${ea[o][1]}">${this.face(`b`,t.t,Math.max(a.era,e.era),o)}</div><div class="t"><h3>${fr(e,a.era)}${s}</h3><div class="bar hp"><s data-v="hp"></s><em data-v="hpt"></em></div>${t.pr<1?`<p>${Y(`build`)}בבנייה, <span data-v="pr"></span></p>`:n||`<p class="d">${e.d}${t.gn?` בפנים: ${t.gn}/${e.gar}.`:``}${c?` נשארו ${Math.round(c.a)}.`:``}${t.t===`frm`?` נשארו ${Math.ceil(t.fd??0)} מזון, ${this.tags.crew(-t.id)} מתוך 3 אזרחים.`:``}</p>`}</div>`)}return}let i=new Map;for(let t of e){let e=t.k+t.t;(i.get(e)||i.set(e,[]).get(e)).push(t)}this.set(`info`,`<div class="many">${[...i.values()].map(e=>{let n=e[0],i=e.reduce((e,t)=>e+t.hp/(t.k===`u`?z[t.t].hp:r.bmax(t)),0)/e.length;return`<button data-a="only:${n.k}:${n.t}" title="${n.k===`u`?z[n.t].n:B[n.t].n}">${this.face(n.k,n.t,t.era,r.P[n.p].color)}<b>${e.length}</b><s style="--v:${i.toFixed(2)}"></s></button>`}).join(``)}</div>`)}prog(e){let t=e[0];if(e.length!==1)return;let n=this.g.w,r=t.k===`u`?z[t.t].hp:n.bmax(t),i=(e,t)=>{for(let n of document.querySelectorAll(`#info [data-v=${e}]`))t(n)},a=e=>t=>t.style.setProperty(`--v`,e.toFixed(3));if(i(`hp`,a(t.hp/r)),i(`hpt`,e=>{e.textContent=`${Math.ceil(t.hp)}/${r}`}),t.k===`u`)i(`mor`,a(t.mor/100)),i(`sup`,a(t.sup/100));else{i(`pr`,e=>{e.textContent=Math.floor(t.pr*100)+`%`});let e=t.q[0],r=n.P[t.p];e&&i(`qp`,a(t.qp/((e.k===`u`?z[e.id].t/r.m.trn:e.k===`t`?ai[e.id].t:pr[r.era+1]?.t||60)*10)))}}cards(e,t){let n=this.g,r=n.w,i=e.filter(e=>e.p===n.me),a=Array(15).fill(``);this.acts.clear();let o=(e,t,n,r,i,o=``)=>{let s=my.indexOf(`Key`+e);s<0||(this.acts.set(my[s],[t,i]),this.tips[t]=r,a[s]=`<button data-a="${t}" class="${i?`off `:``}${o}" ${i&&i!==1?`data-w="${fy(i)}"`:``}>${n}<kbd>${e}</kbd></button>`)};this.tips={};let s=i.filter(e=>e.k===`u`),c=s.filter(e=>e.t===`wrk`),l=i.filter(e=>e.k===`b`&&e.pr>=1);if(n.place)o(`Q`,`unplace`,Y(`cancel`),[`ביטול הבנייה`]);else if(s.length&&(this.page===`build`||c.length===s.length&&this.page!==`order`))for(let e of ni){let i=B[e],a=r.bEra(e),s=a>t.era?`מ${pr[a].n}`:i.max<99&&r.list.some(t=>t.t===e&&t.p===n.me)?`כבר קיים`:r.can(t,i.cost)?``:`חסרים משאבים`;o(i.k,`build:`+e,this.face(`b`,e,Math.max(t.era,i.era),t.color),[fr(i,t.era),i.d,gy(i.cost,t),s],s,a>t.era?`lock`:``)}else if(s.length){let e=s[0].st,r=s.some(e=>z[e.t].atk&&e.t!==`wrk`);if(o(`A`,`amove`,Y(`attack`),[`התקדמות בקרב`,`הולכים ליעד ונלחמים בדרך. אפשר גם Ctrl ולחיצה ימנית.`],0,n.mode===`amove`?`on`:``),o(`S`,`stop`,Y(`stop`),[`עצירה`]),r){o(`Q`,`stance:0`,Y(`aggr`),[`עמדה התקפית`,`רודפים אחרי אויבים.`],0,e===0?`on`:``),o(`W`,`stance:1`,Y(`def`),[`עמדת הגנה`,`נלחמים קרוב וחוזרים למקום.`],0,e===1?`on`:``),o(`E`,`stance:2`,Y(`hold`),[`החזקת עמדה`,`לא זזים מהמקום.`],0,e===2?`on`:``);let n=s.filter(e=>{let n=z[e.t].line;return n!==`wrk`&&n!==`sct`&&lr(n,t.era)!==z[e.t]});if(n.length){let e=lr(z[n[0].t].line,t.era);o(`R`,`up`,Y(`up`),[`שדרוג ל${e.n}`,`${n.length} יחידות מיושנות. צריך לעמוד ליד ${B[e.from].n}.`,gy(e.cost.map((e,t)=>Math.max(0,Math.round(e-z[n[0].t].cost[t]*.6))),t)])}}c.length&&o(`Z`,`page:build`,Y(`build`),[`בנייה`]),o(`B`,`del`,Y(`del`),[`פירוק`,`לחיצה כפולה מסירה את היחידות שנבחרו.`])}else if(l.length){let e=l[0],n=B[e.t];if(n.lines)for(let i of n.lines){let n=lr(i,t.era);if(!n)continue;let a=r.deny(e,`u`,n.id);o(_y[i],`train:u:${n.id}`,this.face(`u`,n.id,t.era,t.color),[n.n,n.d,gy(n.cost,t),a===`-`?``:a,`${hi[n.cls]} · ${n.pop} מקומות · Shift מאמן חמישה`],a)}let i=Object.values(ai).filter(n=>n.at===e.t&&!t.tech.includes(n.id)&&(!n.req||t.tech.includes(n.req))),s=e.t===`tc`?[`A`,`S`]:e.t===`sto`?[`Q`,`W`,`E`]:[`Q`,`W`,`E`,`R`,`T`,`A`,`S`,`D`,`F`,`G`,`Z`,`X`,`C`,`V`];if(i.sort((e,t)=>e.era-t.era).slice(0,s.length).forEach((n,i)=>{let a=r.deny(e,`t`,n.id);o(s[i],`train:t:${n.id}`,Y(uy(n.id))+`<span>${n.n}</span>`,[n.n,n.d,gy(n.cost,t),a],a,`tech `+(n.era>t.era?`lock`:``))}),e.t===`tc`){let n=pr[t.era+1];if(n){let i=r.deny(e,`e`,``);o(`T`,`train:e:`,Y(`era`)+`<span>${n.s}</span>`,[`מעבר ל${n.n}`,`צריך ${r.eraNeed(t)} סוגי מבנים שונים. יש לך ${r.eraHave(t)}.`,gy(n.cost,t),i],i,`eraup`)}o(`Z`,`bell`,Y(`bell`),[`פעמון אזעקה`,`כל האזרחים נכנסים למקום מוגן.`])}e.gn&&o(`X`,`eject`,Y(`out`),[`יציאה החוצה`,`${e.gn} בפנים.`]),e.t===`mkt`&&this.market(a,t,e),n.wall&&B.gat,o(`B`,`del`,Y(`del`),[`הריסה`,`לחיצה כפולה הורסת את המבנה.`])}else i.length&&i[0].k===`b`&&o(`Q`,`cancel:${i[0].id}:0`,Y(`cancel`),[`ביטול הבנייה`,`רוב העלות חוזרת.`]);this.set(`cards`,i.length||n.place?a.map(e=>e||`<u></u>`).join(``):``),py(`cards`).hidden=!(i.length||n.place)}market(e,t){let n=t.era>=5?5:4,r=(e,n)=>Math.floor(75*t.pr[e]/t.pr[n]);this.tr??=[1,0];let i=this.tr;`QWERT`.split(``).slice(0,n).forEach((t,n)=>this.slot(e,t,`sell:`+n,Y(ly[n])+`<span>מוכר</span>`,[`מוכר `+sr[n]],i[0]===n?`on`:``)),`ASDFG`.split(``).slice(0,n).forEach((n,a)=>this.slot(e,n,`buy:`+a,Y(ly[a])+`<span>${a===i[0]?`–`:r(i[0],a)}</span>`,[`100 `+sr[i[0]]+` תמורת `+(a===i[0]?`–`:r(i[0],a))+` `+sr[a]],``,a===i[0]||t.res[i[0]]<100))}slot(e,t,n,r,i,a,o){let s=my.indexOf(`Key`+t);this.acts.set(my[s],[n,o]),this.tips[n]=i,e[s]=`<button data-a="${n}" class="tech ${a} ${o?`off`:``}">${r}<kbd>${t}</kbd></button>`}map(){let e=this.g,t=e.w,n=t.N,r=this.mx,i=this.mm.width,a=i/n,o=e.v.team,s=this.fim.data,c=t.vis[o];for(let t=0;t<c.length;t++)s[t*4]=14,s[t*4+1]=15,s[t*4+2]=17,s[t*4+3]=e.v.reveal||c[t]===2?0:c[t]?105:255;this.fogc.getContext(`2d`).putImageData(this.fim,0,0),r.imageSmoothingEnabled=!0,r.drawImage(this.bg,0,0,i,i),r.drawImage(this.nod,0,0,i,i),r.drawImage(this.fogc,0,0,i,i);let l=Math.max(2,i/75);for(let n of e.v.town.known.values())r.fillStyle=ea[t.P[n.p].color][1],r.fillRect(n.tx*a,n.tz*a,Math.max(l,n.w*a),Math.max(l,n.h*a));for(let n of t.list)n.k===`u`&&!n.gar&&n.hp>0&&e.v.sees(n)&&(r.fillStyle=ea[t.P[n.p].color][1],r.fillRect(n.x/2*a-l/2,n.z/2*a-l/2,l,l));r.strokeStyle=`#fff`,r.lineWidth=Math.max(1,i/200),r.beginPath(),[[0,0],[1,0],[1,1],[0,1]].forEach(([t,n],i)=>{let o=e.v.camera.position,s=e.v.ray(t*e.v.W,n*e.v.H),c=Math.min(260,o.y/Math.max(.05,-s.y)),l=(o.x+s.x*c)/2*a,u=(o.z+s.z*c)/2*a;i?r.lineTo(l,u):r.moveTo(l,u)}),r.closePath(),r.stroke();let u=performance.now();e.pings=e.pings.filter(e=>u-e.t<4500);for(let t of e.pings){let e=(u-t.t)/900%1;r.strokeStyle=t.c,r.lineWidth=2,r.beginPath(),r.arc(t.x/2*a,t.z/2*a,2+e*i*.07,0,7),r.stroke()}}say(e,t=``,n=!1){let r=document.createElement(`div`);for(r.className=t,n?r.innerHTML=e:r.textContent=e,py(`log`).append(r);py(`log`).children.length>7;)py(`log`).firstChild.remove();setTimeout(()=>r.classList.add(`old`),8500),setTimeout(()=>r.remove(),1e4)}check(e,t){let n=this.g;for(;this.todo.length&&this.todo[0][1](e,t,n);)this.todo.shift(),n.audio.ui(`built`);this.set(`todo`,this.todo.length?`<button data-a="skiptodo" title="הסתרת ההדרכה">${Y(`cancel`)}</button><b>צעד ראשון: </b>${n.touch&&this.todo[0][2]||this.todo[0][0]}`:``),this.todo.length||(this.todo=null,e2(1))}tip(e){let t=py(`tip`),n=e?.dataset.a,r=n&&this.tips?.[n];if(!r){e?.title,t.hidden=!0;return}t.innerHTML=`<b>${r[0]}</b>${r[2]?`<div class="cost">${r[2]}</div>`:``}${r[1]?`<p>${r[1]}</p>`:``}${r[4]?`<small>${r[4]}</small>`:``}${r[3]&&r[3]!==`-`?`<p class="bad">${r[3]}</p>`:``}`,t.hidden=!1;let i=e.getBoundingClientRect(),a=t.offsetWidth;t.style.left=Math.max(8,Math.min(innerWidth-a-8,i.left+i.width/2-a/2))+`px`,t.style.top=Math.max(8,i.top-t.offsetHeight-10)+`px`}bind(){let e=py(`hud`),t=null,n;e.addEventListener(`pointerdown`,e=>{let r=e.target.closest(`[data-a]`);r&&(e.preventDefault(),this.g.audio.start(),t=[r.dataset.a,performance.now(),e.shiftKey],e.pointerType!==`mouse`&&(clearTimeout(n),n=setTimeout(()=>{this.tip(r),t&&(t[3]=1)},420)))}),e.addEventListener(`pointerup`,e=>{clearTimeout(n);let r=document.elementFromPoint(e.clientX,e.clientY)?.closest?.(`[data-a]`);e.pointerType!==`mouse`&&this.tip(null),t&&!t[3]&&r&&r.dataset.a===t[0]&&this.g.act(t[0],t[2],r.classList.contains(`off`)&&(r.dataset.w||1)),t=null}),e.addEventListener(`pointerover`,e=>{e.pointerType===`mouse`&&this.tip(e.target.closest(`#cards [data-a]`))}),e.addEventListener(`pointerleave`,()=>this.tip(null)),e.addEventListener(`contextmenu`,e=>e.preventDefault());let r=e=>{let t=this.mm.getBoundingClientRect();return[(e.clientX-t.left)/t.width*this.g.w.N*2,(e.clientY-t.top)/t.height*this.g.w.N*2]},i=0;this.mm.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.mm.setPointerCapture(e.pointerId);let[t,n]=r(e);e.button===2?this.g.order(t,n,e,null):e.altKey?this.g.issue({c:`ping`,x:t,z:n}):this.g.mode===`amove`?(this.g.order(t,n,{ctrlKey:!0}),this.g.mode=``):(i=1,this.g.v.cam.tx=t,this.g.v.cam.tz=n)}),this.mm.addEventListener(`pointermove`,e=>{if(i){let[t,n]=r(e);this.g.v.cam.tx=t,this.g.v.cam.tz=n}});for(let e of[`pointerup`,`pointercancel`])this.mm.addEventListener(e,()=>{i=0})}},n2=[[`לחצו על <b>מרכז היישוב</b> ואמנו אזרח עם <kbd>Q</kbd>`,(e,t,n)=>e.list.some(e=>e.p===n.me&&e.q?.some(e=>e.id===`wrk`))||e.list.filter(e=>e.p===n.me&&e.t===`wrk`).length>6,`הקישו על <b>מרכז היישוב</b> ואז על האזרח`],[`סמנו אזרחים בגרירה, ולחצו <b>לחיצה ימנית על עץ</b>`,(e,t,n)=>e.list.some(e=>e.p===n.me&&e.o?.t===`gath`&&e.o.k===0),`בחרו אזרח בהקשה, ואז הקישו <b>על עץ</b>`],[`שלחו אזרחים גם ל<b>שיחי הפרי</b>, כדי שיהיה מזון`,(e,t,n)=>e.list.some(e=>e.p===n.me&&e.o?.t===`gath`&&mr[e.o.k].r===0),`שלחו אזרחים גם ל<b>שיחי הפרי</b>`],[`בחרו אזרח ובנו <b>בית</b> עם <kbd>W</kbd>. הוא נותן מקום לעוד 10 אנשים`,(e,t,n)=>e.list.some(e=>e.p===n.me&&e.t===`hse`),`בחרו אזרח ובנו <b>בית</b>. הוא נותן מקום לעוד 10 אנשים`],[`בנו <b>מחסן</b> ליד היער, כדי שההליכה תתקצר`,(e,t,n)=>e.list.some(e=>e.p===n.me&&e.t===`sto`)],[`בנו <b>קסרקטין</b> ואמנו לוחמים`,(e,t,n)=>e.list.some(e=>e.p===n.me&&e.t===`bar`)],[`אספו 400 מזון ו-100 עץ, ועברו ל<b>תקופת הברונזה</b> במרכז היישוב`,(e,t)=>t.era>0]],r2=e=>document.getElementById(e),i2=class{constructor(e){this.g=e,this.keys=new Set,this.m={x:innerWidth/2,y:innerHeight/2,on:!1},this.groups={},this.boxMode=!1;let t=r2(`c`);this.pt=new Map;let n=()=>e.s&&!e.ended&&!document.querySelector(`#modal:not([hidden])`);t.addEventListener(`contextmenu`,e=>e.preventDefault()),t.addEventListener(`pointerdown`,r=>{if(n()){if(e.audio.start(),document.activeElement?.blur?.(),t.setPointerCapture(r.pointerId),r.pointerType!==`mouse`)return this.tdown(r);e.touch=!1,this.m.x=r.clientX,this.m.y=r.clientY,this.d={b:r.button,x:r.clientX,y:r.clientY,sx:r.clientX,sy:r.clientY,g:e.v.ground(r.clientX,r.clientY),ctrl:r.ctrlKey||r.metaKey},r.button===1&&r.preventDefault(),r.button===0&&e.place&&e.placeStart()}}),t.addEventListener(`pointermove`,t=>{if(!n())return;if(t.pointerType!==`mouse`)return this.tmove(t);this.m.x=t.clientX,this.m.y=t.clientY,this.m.on=!0;let r=this.d;if(r&&(r.b===1&&(e.v.cam.tyaw-=(t.clientX-r.sx)*.006,e.v.cam.td*=1+(t.clientY-r.sy)*.003),r.sx=t.clientX,r.sy=t.clientY,r.b===0&&!e.place&&Math.hypot(t.clientX-r.x,t.clientY-r.y)>6&&(r.box=!0,this.box(r.x,r.y,t.clientX,t.clientY)),r.b===2&&r.g&&Math.hypot(t.clientX-r.x,t.clientY-r.y)>14)){let n=e.v.ground(t.clientX,t.clientY);r.line=n&&Math.hypot(n.x-r.g.x,n.z-r.g.z)>5?n:null}}),t.addEventListener(`pointerup`,t=>{if(t.pointerType!==`mouse`)return this.tup(t);let r=this.d;if(this.d=null,r2(`box`).hidden=!0,r&&n()){if(r.b===0){if(e.place)return e.placeEnd(t.shiftKey);if(r.box)e.boxSelect(r.x,r.y,t.clientX,t.clientY,t.shiftKey);else if(e.mode===`amove`){let n=e.v.ground(t.clientX,t.clientY);e.mode=``,n&&e.order(n.x,n.z,{ctrlKey:!0,shiftKey:t.shiftKey})}else e.click(t.clientX,t.clientY,t.shiftKey,r.ctrl)}else if(r.b===2){if(e.place)return e.unplace();if(e.mode){e.mode=``;return}r.line?e.formLine(r.g,r.line,t):e.orderAt(t.clientX,t.clientY,t)}}}),t.addEventListener(`pointercancel`,e=>{this.pt.delete(e.pointerId),this.d=null,r2(`box`).hidden=!0}),document.addEventListener(`pointerleave`,()=>{this.m.on=!1}),addEventListener(`blur`,()=>{this.keys.clear(),this.m.on=!1}),addEventListener(`wheel`,r=>{if(!n()||r.target!==t)return;r.preventDefault();let i=Math.exp(Math.max(-60,Math.min(60,r.deltaY*(r.deltaMode?30:1)))*.0024);if(r.ctrlKey&&Math.abs(r.deltaY)<30){e.v.cam.td*=Math.exp(r.deltaY*.01);return}let a=e.v.ground(r.clientX,r.clientY);e.v.cam.td,e.v.cam.td*=i,a&&i<1&&(e.v.cam.tx+=(a.x-e.v.cam.tx)*(1-i),e.v.cam.tz+=(a.z-e.v.cam.tz)*(1-i))},{passive:!1}),addEventListener(`keydown`,t=>{if(!e.s)return;if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||``)){t.code===`Escape`&&document.activeElement.blur();return}if(t.code===`Escape`){e.place?e.unplace():e.mode?e.mode=``:r2(`modal`).hidden?e.sel.length||e.node!==null?e.select([]):e.ui.menu():e.ui.closeModal();return}if(!n())return;if(t.code===`Enter`||t.code===`NumpadEnter`){t.preventDefault(),e.ui.openChat();return}this.keys.add(t.code);let r=/^Digit([0-9])$/.exec(t.code);if(r){if(t.preventDefault(),t.ctrlKey||t.metaKey)this.groups[r[1]]=[...e.sel],e.hud.say(`קבוצה ${r[1]} נשמרה`);else{let n=(this.groups[r[1]]||[]).filter(t=>e.w.get(t));n.length&&(this.lg===r[1]&&performance.now()-this.lt<400?e.center(n):e.select(t.shiftKey?[...new Set([...e.sel,...n])]:n),this.lg=r[1],this.lt=performance.now())}}else if(!(t.ctrlKey||t.metaKey||t.altKey)&&(!t.repeat||t.code.startsWith(`Key`))){if(t.code===`Space`)t.preventDefault(),e.alert?(e.v.cam.tx=e.alert[0],e.v.cam.tz=e.alert[1]):e.center(e.sel);else if(t.code===`KeyH`)e.home();else if(t.code===`Period`)e.act(`idle`);else if(t.code===`Comma`)e.act(`army`);else if(t.code===`Delete`||t.code===`Backspace`)e.act(`del`);else if(t.code===`KeyP`||t.code===`Pause`)e.act(`pause`);else if(t.code===`KeyM`)e.ui.toggle(`on`);else if(t.code===`KeyN`)e.act(`tags`);else if(t.code===`BracketLeft`)e.v.cam.tyaw+=.4;else if(t.code===`BracketRight`)e.v.cam.tyaw-=.4;else if(t.code===`F1`)t.preventDefault(),e.ui.help();else{let n=e.hud.acts.get(t.code);n&&(t.preventDefault(),!t.repeat||n[0].startsWith(`train:u`))&&e.act(n[0],t.shiftKey,n[1])}}}),addEventListener(`keyup`,t=>{this.keys.delete(t.code),(t.code===`ShiftLeft`||t.code===`ShiftRight`)&&e.place&&e.placed&&e.unplace()})}box(e,t,n,r){let i=r2(`box`).style;r2(`box`).hidden=!1,i.left=Math.min(e,n)+`px`,i.top=Math.min(t,r)+`px`,i.width=Math.abs(n-e)+`px`,i.height=Math.abs(r-t)+`px`}tdown(e){if(this.g.touch=!0,this.pt.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:performance.now(),mv:0}),this.g.place&&(this.m.x=e.clientX,this.m.y=e.clientY-(this.pt.size,0),this.g.placeStart()),this.pt.size===2){let[e,t]=[...this.pt.values()];this.pz={d:Math.hypot(e.x-t.x,e.y-t.y),a:Math.atan2(t.y-e.y,t.x-e.x),td:this.g.v.cam.td,yw:this.g.v.cam.tyaw,x:(e.x+t.x)/2,y:(e.y+t.y)/2},e.mv=t.mv=99,r2(`box`).hidden=!0}}tmove(e){let t=this.pt.get(e.pointerId);if(!t)return;let n=t.x,r=t.y;t.x=e.clientX,t.y=e.clientY,t.mv=Math.max(t.mv,Math.hypot(t.x-t.x0,t.y-t.y0));let i=this.g;if(this.pt.size===2&&this.pz){let[e,t]=[...this.pt.values()],n=this.pz,r=Math.hypot(e.x-t.x,e.y-t.y),a=Math.atan2(t.y-e.y,t.x-e.x),o=(e.x+t.x)/2,s=(e.y+t.y)/2;i.v.cam.td=n.td*n.d/Math.max(20,r);let c=a-n.a;c-=Math.round(c/Math.PI/2)*Math.PI*2,Math.abs(c)>.18&&(i.v.cam.tyaw=n.yw+c-Math.sign(c)*.18),this.drag(o-n.x,s-n.y),n.x=o,n.y=s}else this.pt.size===1&&(i.place?(this.m.x=e.clientX,this.m.y=e.clientY):this.boxMode?t.mv>8&&this.box(t.x0,t.y0,t.x,t.y):t.mv>9&&this.drag(t.x-n,t.y-r))}drag(e,t){let n=this.g.v,r=n.cam,i=r.dist*Math.tan(n.camera.fov*Math.PI/360)*2/n.H,a=-e*i,o=-t*i*1.35;r.tx+=Math.cos(r.yaw)*a+Math.sin(r.yaw)*o,r.tz+=-Math.sin(r.yaw)*a+Math.cos(r.yaw)*o,r.x+=Math.cos(r.yaw)*a+Math.sin(r.yaw)*o,r.z+=-Math.sin(r.yaw)*a+Math.cos(r.yaw)*o}tup(e){let t=this.pt.get(e.pointerId),n=this.g;if(this.pt.delete(e.pointerId),this.pt.size<2&&(this.pz=null),r2(`box`).hidden=!0,!t||!n.s)return;if(n.place){this.pt.size===0&&n.placeEnd(B[n.place.t].wall&&!B[n.place.t].gate);return}if(this.boxMode&&t.mv>12){this.boxMode=!1,n.boxSelect(t.x0,t.y0,t.x,t.y,!1);return}if(t.mv>11||performance.now()-t.t>600)return;let r=performance.now(),i=this.tl&&r-this.tl.t<320&&Math.hypot(this.tl.x-t.x,this.tl.y-t.y)<30;this.tl={t:r,x:t.x,y:t.y},n.tap(t.x,t.y,i)}frame(e){let t=this.g,n=this.keys,r=t.v.cam,i=+!!n.has(`ArrowRight`)-!!n.has(`ArrowLeft`),a=+!!n.has(`ArrowDown`)-!!n.has(`ArrowUp`);if(!t.touch&&this.m.on&&!this.d&&document.hasFocus()&&t.opt.edge&&(this.m.x<5?i=-1:this.m.x>innerWidth-5&&(i=1),this.m.y<5?a=-1:this.m.y>innerHeight-5&&(a=1)),i||a){let t=r.dist*.95*e;r.tx+=(Math.cos(r.yaw)*i+Math.sin(r.yaw)*a)*t,r.tz+=(-Math.sin(r.yaw)*i+Math.cos(r.yaw)*a)*t}}},a2=e=>document.getElementById(e),o2=e=>new M(e),s2=o2(`#7dff8a`),c2=o2(`#ff5340`),l2=o2(`#ffd24a`),u2=o2(`#ffffff`),d2=o2(`#6fb7ff`),f2=class{constructor(e,t,n,r){this.v=e,this.audio=t,this.ui=n,this.opt=r,this.sel=[],this.pings=[],this.marks=[],this.mode=``,this.touch=matchMedia(`(pointer: coarse)`).matches,this.hud=new t2(this),this.in=new i2(this)}get w(){return this.s.w}start(e,t){this.stop(),this.s=e,this.me=t,this.sel=[],this.node=null,this.pings=[],this.marks=[],this.mode=``,this.place=null,this.ended=!1,this.alert=null,this.la={},this.un={},this.v.reveal=!1,this.v.maxDist=115,this.v.open(e.w,t),this.hud.open(),this.home(),this.hc=0,this.mc=0,e.on.tick=(e,t)=>this.tick(e,t),e.on.chat=(e,t,n)=>this.chat(e,t,n),e.on.state=(e,t)=>{e!==void 0&&this.w.P[e]&&this.hud.say(t?`${this.w.P[e].name} מחובר`:`${this.w.P[e].name} התנתק`,`sys`),this.hud.wait()},e.on.ping=e=>this.ping(e.x,e.z,ea[this.w.P[e.p].color][1]),e.on.world=e=>{let t={...this.v.cam};this.v.open(e,this.me),Object.assign(this.v.cam,t),this.hud.base(),this.node=null,this.hud.tags.open()},a2(`hud`).hidden=!1,this.hud.refresh(),this.audio.era=this.w.P[t].era}stop(){this.s&&(this.s.close(),this.s=null,this.v.close()),a2(`hud`).hidden=!0,a2(`box`).hidden=!0}issue(e){this.s.issue(e)}selected(){let e=[];for(let t of this.sel){let n=this.w.get(t);n&&!n.gar&&(n.k===`b`||this.v.sees(n))&&e.push(n)}return e.length!==this.sel.length&&(this.sel=e.map(e=>e.id)),e}mine(){return this.selected().filter(e=>e.p===this.me&&e.k===`u`)}tick(e,t){let n=this.w,r=this.me,i=e=>this.audio.ui(e);this.v.tick(e),n.t%300==0&&this.hud.nodes();let a=0;for(let t of e)if(t.e===`born`&&t.p===r){let e=z[t.t];e.cls!==`wrk`&&this.hud.say(`${e.n} מוכנים`)}else if(t.e===`built`&&t.p===r)B[t.t].wall||this.hud.say(`${fr(B[t.t],n.P[r].era)}: הבנייה הושלמה`);else if(t.e===`tech`&&t.p===r)this.hud.say(`פותח: ${ai[t.id].n}`,`good`),i(`built`);else if(t.e===`era`)t.p===r?(this.hud.say(`הגעתם ל${pr[t.era].n}!`,`good big`),i(`era`),this.audio.era=t.era,this.v.portraits.clear(),this.hud.html={}):this.hud.say(`${n.P[t.p].name} עבר ל${pr[t.era].n}`);else if(t.e===`defeat`)this.hud.say(`${n.P[t.p].name} הובס`,`bad big`),i(`horn`);else if(t.e===`wonder`)this.hud.say(`${n.P[t.p].name} השלים פלא!`,`bad big`),i(`horn`);else if(t.e===`rout`){let e=n.get(t.id);e&&e.p===r&&this.say1(`rout`,`יחידה נשברה ובורחת לאחור`,`bad`,e.x,e.z,7)}else if(t.e===`vet`){let e=n.get(t.id);e&&e.p===r&&this.say1(`vet`,`${z[e.t].n} צברו ניסיון קרבי`,`good`,e.x,e.z,6)}else t.e===`full`&&t.p===r?this.say1(`full`,t.k<0?`השדה מלא: עד 3 אזרחים בשדה`:`אין מקום ל${t.n>1?`-${t.n} אזרחים`:`עוד אזרח`} כאן: עד ${mr[t.k].max} על כל ${mr[t.k].n}`,`bad`,null,null,4):t.e===`dry`&&t.p===r?this.say1(`dry`,`השדה נגמר, וחסרים 40 עץ לזריעה`,`bad`,t.x,t.z,25):t.e===`gift`&&t.p===r?this.hud.say(`${n.P[t.from].name} שלח לך 90 ${sr[t.a]}`,`good`):(t.e===`shot`||t.e===`hit`)&&a++;if(this.heat=(this.heat||0)*.97+Math.min(4,a)*.03,n.t%5==0&&!t)for(let e of n.list){if(e.p!==r||e.hit<n.t-5)continue;let t=n.get(e.by);if(t&&n.P[t.p].team!==n.P[r].team){if(e.k===`b`||e.t===`wrk`){this.say1(`atk`,e.k===`b`?`תוקפים את ה${fr(B[e.t],n.P[r].era)}!`:`תוקפים את האזרחים!`,`bad`,e.x,e.z,14,`alarm`);break}if(Math.hypot(e.x-this.v.cam.x,e.z-this.v.cam.z)>this.v.cam.dist){this.say1(`army`,`הכוחות שלך בקרב`,`bad`,e.x,e.z,18);break}}}if(n.t%50==0){for(let e of n.list)if(e.p===r&&e.k===`u`&&e.sup<=0&&z[e.t].atk){this.say1(`sup`,`ל${z[e.t].n} נגמרה האספקה`,`bad`,e.x,e.z,30);break}let e=n.P[r];e.pop>=e.cap&&e.cap<(n.set.pop||120)&&n.list.some(e=>e.p===r&&e.wait)&&this.say1(`cap`,`אין מקום לעוד אנשים. בונים בית?`,`bad`,null,null,40)}n.over&&!this.ended?(this.ended=!0,setTimeout(()=>this.ui.end(),2200)):!n.P[r].alive&&!this.dead1&&(this.dead1=!0,this.v.reveal=!0,setTimeout(()=>!this.ended&&this.ui.out(),1500)),n.P[r].alive&&(this.dead1=!1),n.t%600==0&&this.ui.autosave()}say1(e,t,n,r,i,a,o){let s=this.w.t;this.la[e]&&s-this.la[e]<a*10||(this.la[e]=s,this.hud.say(t,n),r!=null&&(this.alert=[r,i],this.ping(r,i,`#ff5340`)),o&&this.audio.ui(o))}ping(e,t,n){this.pings.push({x:e,z:t,t:performance.now(),c:n}),this.marks.push({x:e,z:t,t:performance.now(),c:o2(n),big:1})}chat(e,t,n){let r=this.w.P[e];r&&(this.hud.say(`<b style="color:${ea[r.color][1]}">${fy(r.name)}</b>${n?` (לצוות)`:``}: ${fy(t)}`,`chat`,!0),this.audio.ui(`click`))}frame(e){this.s&&(this.s.pump(),this.s&&(this.in.frame(e),this.v.frame(e,this.s.al,e=>this.draw(e)),this.v.adapt(e*1e3),this.hc+=e,this.mc+=e,this.hc>.18&&(this.hc=0,this.hud.refresh()),this.mc>.12&&(this.mc=0,this.hud.map()),this.hud.tags.frame(),this.audio.mood(this.v.night,this.v.rain,this.v.cam.dist),this.audio.tense+=(Math.min(1,(this.heat||0)*2.2)-this.audio.tense)*.01))}draw(e){let t=this.w,n=performance.now(),r=e.marks,i=new Set,a=this.place||this.touch?null:this.pick(this.in.m.x,this.in.m.y);this.hover=a,document.getElementById(`c`).style.cursor=this.place?`copy`:this.mode===`amove`||a?.e&&a.e.p!==this.me&&t.P[a.e.p].team!==t.P[this.me].team&&this.sel.length?`crosshair`:`default`;let o=(n,a)=>{let o=n.p===this.me?s2:t.P[n.p].team===t.P[this.me].team?d2:c2;if(n.k===`u`){let t=e.army.u.get(n.id);if(!t||!t.vis||t.cx===void 0)return;let s=z[n.t].rad+.35;r.circle(t.cx,t.cz,s,.16,o,a),i.add(n.id)}else r.circle(n.x,n.z,Math.max(n.w,n.h)*1.05+.4,.26,o,a*.9),i.add(n.id)};for(let e of this.sel){let n=t.get(e);n&&o(n,.95)}a?.e&&o(a.e,.45),a?.n&&r.circle(a.n.x*2+1,a.n.y*2+1,1.5,.14,l2,.7),this.node!==null&&t.nodes[this.node].a>0&&r.circle(t.nodes[this.node].x*2+1,t.nodes[this.node].y*2+1,1.6,.2,l2,.95);let s=(i,a)=>{let o=t.get(i);if(o){if(o.k===`u`){let t=e.army.u.get(i);if(!t||!t.vis||t.cx===void 0||!e.inView(t.cx,t.cz,2))return;let s=z[o.t],c=dh[t.L.rig]?3.4:t.L.rig===`man`?2.7:3.5,l=s.men>1?2.6:dh[t.L.rig]?2.8:1.3,u=(t.top||0)+c;o.rt>0&&Math.floor(n/220)%2&&r.circle(t.cx,t.cz,1.9,.22,u2,.9),r.hp(t.cx,u,t.cz,l,o.hp/s.hp),a&&o.p===this.me&&o.sup<60&&s.atk&&o.t!==`wrk`&&o.t!==`sct`&&r.hp(t.cx,u-.42,t.cz,l,o.sup/100,1)}else{let t=e.town.known.get(i);if(!t)return;let n=e.A.models[e.town.key(o.t,t.era)].hi[1];r.hp(o.x,t.y+n+1,o.z,Math.max(3,o.w*1.1),t.f)}}};for(let e of i)s(e,!0);for(let t of e.army.u.values())!i.has(t.id)&&t.vis&&(e.now-(t.hurt??-9)<3||t.s?.rt>0)&&s(t.id);for(let e of t.list)e.k===`b`&&!i.has(e.id)&&e.hp>0&&(t.t-e.hit<40||e.pr<1&&e.p===this.me)&&s(e.id);for(let t of this.selected())t.k===`b`&&t.p===this.me&&t.ral&&(r.circle(t.ral.x,t.ral.z,.5+n/700%1*.5,.2,s2,.9),r.tracer(e.time,t.x,e.ter.at(t.x,t.z)+1,t.z,t.ral.x,e.ter.at(t.ral.x,t.ral.z)+.4,t.ral.z,99999,99999,.05,.16,.06));for(let e of this.sel.slice(0,40)){let n=t.get(e);if(n&&n.k===`u`&&n.p===this.me)for(let e of[n.o,...n.q])e.x!==void 0&&(e.t===`move`||e.t===`amove`)&&r.circle(e.x,e.z,.3,.13,e.t===`amove`?c2:s2,.5)}this.marks=this.marks.filter(e=>n-e.t<(e.big?3200:650));for(let e of this.marks){let t=e.big?(n-e.t)/800%1:(n-e.t)/650;r.circle(e.x,e.z,e.big?1+t*6:1.7*(1-t)+.25,.2,e.c,1-t)}let c=this.in.d;if(c?.line){let e=Math.hypot(c.line.x-c.g.x,c.line.z-c.g.z),t=Math.min(30,Math.round(e/2.4));for(let e=0;e<=t;e++)r.circle(c.g.x+(c.line.x-c.g.x)*e/t,c.g.z+(c.line.z-c.g.z)*e/t,.35,.16,s2,.8)}this.plan()}pick(e,t){let n=this.v,r=this.w,i=null,a=1e9;for(let r of n.army.u.values()){if(!r.vis||r.cx===void 0||!r.s||r.s.hp<=0)continue;let o=r.d,s=dh[r.L.rig]?1.3:1.1,[c,l,u]=n.project(r.cx,(r.top||0)+s,r.cz);if(u>1)continue;let d=Math.max(this.touch?26:13,(o.men>1?1.9:o.rad+.5)*n.H/(n.cam.dist*.62)),f=Math.hypot(c-e,l-t);f<d&&f/d<a&&(a=f/d,i=r.s)}if(i)return{e:i};let o=n.camera.position,s=n.ray(e,t),c=1e9,l=null;for(let e of n.town.known.values()){let t=r.get(e.id);if(!t)continue;let i=B[e.t].flat?.6:Math.min(9,n.A.models[n.town.key(e.t,e.era)].hi[1]*.8)*Math.max(.25,e.pr),a=e.w-.3,u=e.h-.3,d=0,f=1e9;for(let[t,n,r,c]of[[o.x,s.x,e.x-a,e.x+a],[o.y,s.y,e.y-.5,e.y+i],[o.z,s.z,e.z-u,e.z+u]]){let e=(r-t)/n,i=(c-t)/n;d=Math.max(d,Math.min(e,i)),f=Math.min(f,Math.max(e,i))}d<=f&&d<c&&(c=d,l=t)}let u=n.ground(e,t);if(l&&(!u||c<Math.hypot(u.x-o.x,u.y-o.y,u.z-o.z)+2))return{e:l,g:u};if(!u)return null;let d=null,f=1e9,p=Math.floor(u.x/2),m=Math.floor(u.z/2);for(let i=m-2;i<=m+5;i++)for(let a=p-3;a<=p+3;a++){if(a<0||i<0||a>=r.N||i>=r.N)continue;let o=r.nodeAt[i*r.N+a];if(o<0||!r.vis[n.team][i*r.N+a])continue;let s=r.nodes[o],c=n.project(s.x*2+1,n.ter.at(s.x*2+1,s.y*2+1)+(s.k===0?3:.7),s.y*2+1),l=(s.k===0?2.3:1.5)*n.H/(n.cam.dist*.62),u=Math.hypot(c[0]-e,c[1]-t);u<l&&u/l<f&&(f=u/l,d=s)}return{n:d,g:u}}select(e,t){this.sel=e.slice(0,200),this.node=null,this.hud.page=``,this.mode=``,e.length&&!t&&this.audio.ui(`sel`),this.hud.refresh()}click(e,t,n,r){let i=this.pick(e,t),a=performance.now(),o=this.lc&&a-this.lc[0]<330&&Math.hypot(this.lc[1]-e,this.lc[2]-t)<8;if(this.lc=[a,e,t],!i?.e)n||(this.select([]),i?.n&&this.info(i.n));else{if((o||r)&&i.e.p===this.me)return this.kind(i.e);this.select(n?this.sel.includes(i.e.id)?this.sel.filter(e=>e!==i.e.id):[...this.sel,i.e.id]:[i.e.id])}}info(e){this.node=e.i,this.audio.ui(`click`),this.hud.refresh()}kind(e){let t=[];for(let n of this.w.list)if(n.p===this.me&&n.k===e.k&&n.t===e.t&&n.hp>0&&!n.gar){let[e,r,i]=this.v.project(n.x,this.v.ter.at(n.x,n.z),n.z);i<1&&e>0&&r>0&&e<this.v.W&&r<this.v.H&&t.push(n.id)}this.select(t)}boxSelect(e,t,n,r,i){let a=Math.min(e,n),o=Math.max(e,n),s=Math.min(t,r),c=Math.max(t,r),l=[],u=[],d=[];for(let e of this.v.army.u.values()){if(e.p!==this.me||e.cx===void 0||!e.s||e.s.hp<=0)continue;let[t,n,r]=this.v.project(e.cx,(e.top||0)+1,e.cz);r<1&&t>a&&t<o&&n>s&&n<c&&(e.t===`wrk`?u:e.t===`sct`?d:l).push(e.id)}let f=l.length?[...l,...d]:u.length?u:d;if(!f.length){for(let e of this.w.list)if(e.k===`b`&&e.p===this.me&&!B[e.t].wall){let[t,n,r]=this.v.project(e.x,this.v.ter.at(e.x,e.z)+1,e.z);if(r<1&&t>a&&t<o&&n>s&&n<c){f=[e.id];break}}}this.select(i?[...new Set([...this.sel,...f])]:f)}tap(e,t,n){let r=this.pick(e,t);if(this.mode===`amove`){this.mode=``,(r?.g||r?.e)&&this.order(r.e?.x??r.g.x,r.e?.z??r.g.z,{ctrlKey:!0});return}if(n&&r?.e?.p===this.me)return this.kind(r.e);let i=this.mine(),a=r?.e;if(i.length&&a&&a.p===this.me&&a.k===`b`&&(a.pr<1||a.t===`frm`||a.hp<this.w.bmax(a))&&i.some(e=>e.t===`wrk`))return this.orderAt(e,t,{});if(a&&(a.p===this.me||!i.length))return this.select([a.id]);if(r?.n&&!i.length&&!this.selected().length)return this.info(r.n);(i.length||this.selected().some(e=>e.k===`b`&&e.p===this.me&&B[e.t].lines))&&this.orderAt(e,t,{})}orderAt(e,t,n){let r=this.pick(e,t);if(!r)return;let i=r.g||r.e&&{x:r.e.x,z:r.e.z};i&&this.order(i.x,i.z,n,r)}order(e,t,n,r){let i=this.w,a=this.selected().filter(e=>e.p===this.me),o=a.filter(e=>e.k===`u`),s=!!n.shiftKey,c=o.map(e=>e.id),l=r?.e,u=(n,r=e,i=t)=>this.marks.push({x:r,z:i,t:performance.now(),c:n});if(!o.length){let n=a.filter(e=>e.k===`b`&&B[e.t].lines);n.length&&(this.issue({c:`rally`,ids:n.map(e=>e.id),x:e,z:t,n:r?.n?r.n.i:-1,id:l&&l.p===this.me?l.id:0}),u(s2),this.audio.ui(`click`));return}if(this.audio.ui(`go`),l&&i.P[l.p].team!==i.P[this.me].team&&!n.ctrlKey){this.issue({c:`atk`,ids:c,id:l.id,q:s}),u(c2,l.x,l.z);return}let d=o.filter(e=>e.t===`wrk`).map(e=>e.id),f=o.filter(e=>e.t!==`wrk`).map(e=>e.id);if(r?.n&&d.length&&!n.ctrlKey){if(r.n.k===5){this.hud.say(`על מאגר נפט בונים קידוח, מהעידן התעשייתי`,``);return}this.issue({c:`gath`,ids:d,n:r.n.i,q:s}),u(l2,r.n.x*2+1,r.n.y*2+1),f.length&&this.issue({c:`move`,ids:f,x:e,z:t,q:s})}else{if(l&&l.k===`b`&&l.p===this.me){if(d.length&&(l.pr<1||l.t===`frm`||l.hp<i.bmax(l)*.995)){this.issue({c:`work`,ids:d,id:l.id,q:s}),u(s2,l.x,l.z),f.length&&this.issue({c:`move`,ids:f,x:e,z:t,q:s});return}if(B[l.t].gar&&l.pr>=1&&(l.t===`twr`||n.altKey)){this.issue({c:`garr`,ids:c,id:l.id,q:s}),u(s2,l.x,l.z);return}if(d.length&&B[l.t].drop&&o.some(e=>e.ca>0)){let e=o.filter(e=>e.ca>0);for(let t of e){let e=[1,0,3,4][t.cr],n=e!==void 0&&i.findNode(t,e,Math.floor(t.x/2),Math.floor(t.z/2),20);n&&this.issue({c:`gath`,ids:[t.id],n:n.i})}}}this.issue({c:n.ctrlKey||n.metaKey?`amove`:`move`,ids:c,x:e,z:t,q:s}),u(n.ctrlKey?c2:s2)}}formLine(e,t,n){let r=this.mine().map(e=>e.id);if(!r.length)return;let i=t.x-e.x,a=t.z-e.z,o=(e.x+t.x)/2,s=(e.z+t.z)/2;this.issue({c:n.ctrlKey?`amove`:`move`,ids:r,x:o,z:s,q:!!n.shiftKey,w:Math.hypot(i,a),yaw:Math.atan2(a,-i)}),this.audio.ui(`go`),this.marks.push({x:o,z:s,t:performance.now(),c:s2})}act(e,t,n){let[r,i,a]=e.split(`:`),o=this.w,s=this.selected().filter(e=>e.p===this.me),c=s.filter(e=>e.k===`u`).map(e=>e.id),l=s.filter(e=>e.k===`b`);if(n)this.audio.ui(`no`),typeof n==`string`&&n!==`1`&&this.hud.say(n,`bad`);else{switch(r!==`train`&&this.audio.ui(`click`),r){case`build`:this.begin(i);break;case`unplace`:this.unplace();break;case`page`:this.hud.page=i,this.hud.refresh();break;case`amove`:this.mode=this.mode===`amove`?``:`amove`;break;case`stop`:this.issue({c:`stop`,ids:c});break;case`stance`:this.issue({c:`stance`,ids:c,v:+i});break;case`up`:this.issue({c:`up`,ids:c});break;case`bell`:this.issue({c:`bell`}),this.audio.ui(`alarm`);break;case`eject`:this.issue({c:`eject`,ids:l.map(e=>e.id)});break;case`train`:{let e=l[0]?.t;if(!e)break;let n=l.filter(t=>t.t===e&&t.pr>=1);if(i===`u`){let e=n[0];for(let t of n)t.q.length<e.q.length&&(e=t);if(t&&n.length>1)for(let e=0;e<5;e++)this.issue({c:`train`,id:n[e%n.length].id,k:`u`,t:a});else this.issue({c:`train`,id:e.id,k:`u`,t:a,n:t?5:1})}else this.issue({c:`train`,id:n[0].id,k:i,t:a});this.audio.ui(`click`);break}case`cancel`:this.issue({c:`cancel`,id:+i,i:+a});break;case`only`:this.select(this.selected().filter(e=>e.k===i&&e.t===a).map(e=>e.id));break;case`none`:this.select([]);break;case`boxmode`:this.in.boxMode=!this.in.boxMode,this.hud.refresh();break;case`del`:{let e=performance.now();if(!s.length)break;this.dl&&e-this.dl<900?(this.issue({c:`kill`,ids:s.map(e=>e.id)}),this.dl=0):(this.dl=e,this.hud.say(`עוד לחיצה כדי לפרק`,`bad`));break}case`idle`:{let e=o.list.filter(e=>e.k===`u`&&e.p===this.me&&e.t===`wrk`&&e.o.t===`idle`&&!e.gar&&e.hp>0);e.length?(this.ii=((this.ii??-1)+1)%e.length,this.select([e[this.ii].id]),this.center(this.sel)):this.hud.say(`כל האזרחים עובדים`);break}case`army`:this.select(o.list.filter(e=>e.k===`u`&&e.p===this.me&&z[e.t].cls!==`wrk`&&e.t!==`sct`&&e.hp>0&&!e.gar).map(e=>e.id));break;case`sell`:this.hud.tr[0]=+i,this.hud.refresh();break;case`buy`:this.issue({c:`trade`,a:this.hud.tr[0],b:+i});break;case`pause`:this.s.setPause(!this.s.paused),this.hud.refresh();break;case`skiptodo`:this.hud.todo=null,this.hud.set(`todo`,``),e2(1);break;case`menu`:this.ui.menu();break;case`tags`:this.ui.tags(!this.opt.tags);break;case`chat`:this.ui.openChat();break;case`sound`:this.ui.toggle(`on`)}this.hud.hc=1}}center(e){let t=e.map(e=>this.w.get(e)).filter(Boolean);t.length&&(this.v.cam.tx=t.reduce((e,t)=>e+t.x,0)/t.length,this.v.cam.tz=t.reduce((e,t)=>e+t.z,0)/t.length)}home(){let e=this.w.list.find(e=>e.k===`b`&&e.p===this.me&&e.t===`tc`)||this.w.list.find(e=>e.p===this.me&&e.k===`b`);e&&(this.v.cam.tx=e.x,this.v.cam.tz=e.z+3,this.la&&this.s&&(this.w.t>5?this.select([e.id],!0):(this.v.cam.x=e.x,this.v.cam.z=e.z+3)))}begin(e){let t=this.mine().filter(e=>e.t===`wrk`);t.length&&(this.place={t:e,r:0,ids:t.map(e=>e.id)},this.placed=!1,this.hud.refresh(),this.touch&&(this.in.m.x=innerWidth/2,this.in.m.y=innerHeight*.42,this.hud.say(`הקישו על המקום, או גררו כדי לכוון`,``)))}unplace(){this.place=null,this.v.town.plan(null,0,[]),this.hud.refresh()}spots(){let e=this.place,t=this.w,n=this.v.ground(this.in.m.x,this.in.m.y);if(!n)return[];let r=(n,r,i)=>{let[a,o]=t.size(e.t,i);return[Math.round(n/2-a/2),Math.round(r/2-o/2),i]},i=B[e.t];if(i.wall&&!i.gate&&e.a){let t=[Math.floor(e.a.x/2),Math.floor(e.a.z/2)],r=[Math.floor(n.x/2),Math.floor(n.z/2)],i=[],a=Math.abs(r[0]-t[0]),o=Math.abs(r[1]-t[1]),s=Math.sign(r[0]-t[0]),c=Math.sign(r[1]-t[1]),[l,u]=t,d=0,f=0;for(i.push([l,u,0]);(d<a||f<o)&&i.length<60;)(1+2*d)*o<(1+2*f)*a?(l+=s,d++):(u+=c,f++),i.push([l,u,0]);return i}if(i.wall&&!i.gate)return[[Math.floor(n.x/2),Math.floor(n.z/2),0]];if(i.gate){let e=Math.floor(n.x/2),i=Math.floor(n.z/2),a=(e,n)=>{let r=t.get(t.bldAt[n*t.N+e]);return r&&r.t===`wal`?1:0},o=a(e-1,i)+a(e+1,i)+a(e-2,i)+a(e+2,i),s=a(e,i-1)+a(e,i+1)+a(e,i-2)+a(e,i+2);return[r(e*2+1,i*2+1,+(s>o))]}if(i.on===5){let e=null,r=9;for(let i of t.nodes)if(i.k===5&&i.a>0){let t=Math.hypot(i.x*2+1-n.x,i.y*2+1-n.z);t<r&&(r=t,e=i)}if(e)return[[e.x-1,e.y-1,0]]}return[r(n.x,n.z,0)]}plan(){if(!this.place)return;let e=this.place,t=this.w,n=this.spots(),r=t.P[this.me],i=B[e.t],a=Math.min(...i.cost.map((e,t)=>e?Math.floor(r.res[t]/e):999));this.v.town.plan(e.t,Math.max(r.era,i.era),n.map(([n,r,o])=>{let[s,c]=t.size(e.t,o),l=n*2+s,u=r*2+c,d=t.canPlace(e.t,n,r,o,this.me)&&a-->0,f=0;if(i.wall)f=this.v.ter.at(l,u);else for(let[e,t]of[[0,0],[1,0],[0,1],[1,1],[.5,.5]])f+=this.v.ter.at((n+s*e)*2,(r+c*t)*2)/5;return[l,u,f+.08,this.v.town.yaw({t:e.t,tx:n,tz:r,r:o}),d]}))}placeStart(){let e=this.place,t=B[e.t];t.wall&&!t.gate&&(e.a=this.v.ground(this.in.m.x,this.in.m.y))}placeEnd(e){let t=this.place,n=this.w;if(!t)return;let r=this.spots().filter(([e,r,i])=>n.canPlace(t.t,e,r,i,this.me));if(t.a=null,!r.length)this.audio.ui(`no`),this.hud.say(B[t.t].on===5?`קידוח בונים רק על מאגר נפט`:`אי אפשר לבנות כאן`,`bad`);else{if(!n.can(n.P[this.me],B[t.t].cost))return this.audio.ui(`no`),this.hud.say(`חסרים משאבים`,`bad`),this.unplace();this.issue({c:`place`,t:t.t,at:r,ids:t.ids,q:e&&this.placed}),this.audio.ui(`hammer`),e?this.placed=!0:this.unplace()}}},p2=Math.random,m2=Math.PI*2,h2=class{constructor(){this.on=!0,this.music=!0,this.vol=.8,this.buf={},this.last={},this.era=0,this.tense=0}start(){if(this.c){this.c.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.out=t.createGain(),this.out.gain.value=this.on?this.vol:0;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,this.out.connect(n).connect(t.destination),this.mus=t.createGain(),this.mus.gain.value=this.music?.34:0;let r=t.createConvolver();r.buffer=this.make(2.6,2,(e,t,n)=>(p2()*2-1)*(1-e/2.6)**2.6*.5),this.rv=t.createGain(),this.rv.gain.value=.5,this.mus.connect(this.out),this.mus.connect(r),this.wet=t.createGain(),this.wet.gain.value=.22,this.wet.connect(r),r.connect(this.rv).connect(this.out),this.bake(),this.wind(),this.next=t.currentTime+1.5,this.beat=0,this.iv=setInterval(()=>this.score(),200)}make(e,t,n){let r=this.c,i=r.sampleRate,a=Math.floor(e*i),o=r.createBuffer(t,a,i);for(let e=0;e<t;e++){let t=o.getChannelData(e),r={a:0,b:0,c:0,p:p2()*9};for(let e=0;e<a;e++)t[e]=n(e/i,e,r)}return o}bake(){let e=()=>p2()*2-1,t=(e,t,n)=>e<t?e/t:Math.exp(-(e-t)/n),n=(e,t,n,r=`a`)=>e[r]+=(t-e[r])*n,r=(e,t,n,r)=>{this.buf[e]=Array.from({length:t},(e,t)=>this.make(n,1,(e,n,i)=>Math.max(-1,Math.min(1,r(e,i,t,n)))))},i=(e,t,n)=>t.reduce((t,[r,i,a])=>t+Math.sin(m2*r*e)*i*Math.exp(-e/(n*(a||1))),0);r(`clash`,5,.5,(n,r,a)=>{let o=1500+a*260;return t(n,.001,.012)*e()*.7+i(n,[[o,.22],[o*1.47,.16,.7],[o*2.09,.12,.5],[o*2.76,.09,.35]],.13)*.9}),r(`club`,3,.25,(r,i,a)=>n(i,e(),.12)*t(r,.002,.05)*2.4+Math.sin(m2*(120-a*10)*r)*t(r,.002,.05)*.5),r(`ram`,2,.9,(r,i)=>Math.sin(m2*(70-r*30)*r)*t(r,.003,.18)*.9+n(i,e(),.2)*t(r,.002,.07)*1.7),r(`s_arrow`,4,.34,(r,i,a)=>n(i,e(),.35-r*.5)*t(r,.012,.07)*.9+Math.sin(m2*(210+a*20)*r)*t(r,.002,.035)*.35),this.buf.s_bolt=this.buf.s_arrow,r(`s_jav`,2,.35,(t,r)=>n(r,e(),.18)*Math.sin(Math.min(1,t/.3)*Math.PI)*.7),r(`s_boulder`,2,1,(r,i)=>n(i,e(),.1)*t(r,.01,.12)*2+Math.sin(m2*(95+function(e){return Math.sin(e)}(r*30)*12)*r)*t(r,.01,.2)*.5),r(`s_grenade`,1,.2,(r,i)=>n(i,e(),.2)*t(r,.02,.06)),r(`s_ball`,5,.55,(r,i,a)=>n(i,e(),.5-Math.min(.42,r*3))*t(r,6e-4,.05+a*.008)*2.2+n(i,e(),.04,`b`)*t(r,.002,.16)*2),r(`s_flak`,2,.4,(r,i)=>n(i,e(),.3)*t(r,.001,.06)*1.7+Math.sin(m2*110*r)*t(r,.001,.05)*.6),r(`s_shot`,2,1.6,(r,i)=>n(i,e(),Math.max(.02,.35-r*2))*t(r,.001,.22)*2.4+Math.sin(m2*(62-r*18)*r)*t(r,.002,.25)),r(`s_shell`,3,1.5,(r,i,a)=>n(i,e(),Math.max(.02,.5-r*4))*t(r,8e-4,.16)*2.4+Math.sin(m2*(74-a*6-r*24)*r)*t(r,.002,.22)),r(`s_rocket`,2,1.2,(r,i)=>n(i,e(),.3)*t(r,.03,.32)*1.4),this.buf.s_missile=this.buf.s_rocket,r(`s_bomb`,1,1,e=>Math.sin(m2*(900-e*420)*e)*.16*Math.sin(Math.min(1,e)*Math.PI)),r(`i_boom`,4,2.6,(r,i,a)=>n(i,e(),Math.max(.012,.4-r*2.4))*t(r,.002,.3)*3+Math.sin(m2*(52-a*4-r*9)*r)*t(r,.003,.42)*.9+n(i,e(),.03,`b`)*t(r,.2,.7)*1.5),r(`i_boulder`,3,.9,(r,i)=>n(i,e(),.12)*t(r,.002,.11)*3+Math.sin(m2*58*r)*t(r,.002,.12)*.8+(p2()<.002?e():0)*t(r,.1,.3)),r(`i_shot`,2,.5,(r,i)=>n(i,e(),.2)*t(r,.001,.08)*2.2),r(`crash`,2,3.2,(r,i)=>(p2()<.004*Math.exp(-r)&&(i.c=1),i.c*=.9985,n(i,e(),.09)*(t(r,.03,.9)*2+i.c*.8)+Math.sin(m2*44*r)*t(r,.01,.5)*.5)),r(`wood`,2,.8,(r,i)=>(p2()<.003&&(i.c=1),i.c*=.992,n(i,e(),.16)*(i.c*1.4+t(r,.002,.1))*1.6)),r(`die`,5,.55,(r,i,a)=>{let o=150-a*9-r*70;return(Math.sin(m2*o*r+Math.sin(m2*o*2*r)*1.1)*.34+n(i,e(),.12)*.5)*t(r,.03,.12)*.8}),r(`chop`,4,.24,(r,i,a)=>n(i,e(),.3)*t(r,8e-4,.016)*2+Math.sin(m2*(330+a*42)*r)*t(r,.001,.035)*.5),r(`mine`,4,.35,(r,a,o)=>i(r,[[2100+o*190,.2],[3300+o*210,.12,.6]],.06)+n(a,e(),.4)*t(r,6e-4,.014)),r(`hammer`,4,.2,(r,i,a)=>n(i,e(),.35)*t(r,6e-4,.012)*1.5+Math.sin(m2*(520+a*60)*r)*t(r,8e-4,.025)*.45),r(`tree`,2,2.2,(r,i)=>(p2()<.0025*(r<1.1)&&(i.c=1),i.c*=.99,n(i,e(),.25)*i.c*.8+(r>1.2?n(i,e(),.07,`b`)*t(r-1.2,.01,.16)*3:0))),r(`built`,1,.9,e=>[523,659,784].reduce((t,n,r)=>t+(e>r*.09?Math.sin(m2*n*e)*Math.exp(-(e-r*.09)/.18)*.17:0),0)),r(`click`,1,.06,e=>Math.sin(m2*900*e)*t(e,.001,.012)*.4),r(`sel`,3,.12,(r,i,a)=>n(i,e(),.2)*t(r,.002,.02)*.7+Math.sin(m2*(240+a*30)*r)*t(r,.003,.03)*.25),r(`go`,3,.2,(r,i,a)=>n(i,e(),.15)*t(r,.004,.04)*.9+Math.sin(m2*(180+a*22)*r)*t(r,.004,.05)*.3),r(`no`,1,.22,e=>(Math.sin(m2*150*e)>0?.16:-.16)*t(e,.004,.08)),r(`horn`,1,2,e=>{let t=e<.5?196:294,n=0;for(let r=1;r<7;r++)n+=Math.sin(m2*t*r*e)/r*(r%2?1:.6);return n*.2*Math.min(1,e*12)*Math.min(1,(2-e)*2.4)}),r(`alarm`,1,1.5,e=>i(e%.5,[[740,.3],[1110,.2],[1880,.1]],.2)),r(`era`,1,4,e=>[196,246.9,293.7,392,493.9].reduce((t,n,r)=>{let i=e-r*.22;if(i<0)return t;let a=0;for(let t=1;t<6;t++)a+=Math.sin(m2*n*t*e)/(t*t);return t+a*.12*Math.min(1,i*9)*Math.exp(-i/1.1)},0)),this.mix={s_ball:.5,clash:.5,chop:.32,mine:.2,hammer:.28,die:.4,s_arrow:.4,sel:.5,go:.5,tree:.5,i_boom:.9,built:.6,s_flak:.4,horn:.7,alarm:.55,era:.8}}at(e,t=1,n=0){let r=this.c,i=this.buf[e];if(!r||!i||!this.on||r.state!==`running`)return;let a=r.currentTime,o=e.startsWith(`s_ball`)||e===`clash`?.045:.07;if(a-(this.last[e]||0)<o)return;this.last[e]=a;let s=r.createBufferSource(),c=r.createGain();s.buffer=i[Math.floor(p2()*i.length)],s.playbackRate.value=.92+p2()*.16,c.gain.value=t*(this.mix[e]??.7);let l=c;r.createStereoPanner&&(l=r.createStereoPanner(),l.pan.value=n*.8,c.connect(l)),s.connect(c),l.connect(this.out),t>.3&&l.connect(this.wet),s.start()}ui(e){this.last[e]=0,this.at(e,1)}wind(){let e=this.c,t=this.make(7,2,(e,t,n)=>(n.a+=(p2()*2-1-n.a)*.03,n.a*(1+.6*Math.sin(m2*e/7))*.8)),n=e.createBufferSource();n.buffer=t,n.loop=!0,this.wg=e.createGain(),this.wg.gain.value=.05,n.connect(this.wg).connect(this.out),n.start();let r=this.make(3,2,(e,t,n)=>(n.a+=(p2()*2-1-n.a)*.6,n.a*.5*(.8+.2*p2()))),i=e.createBufferSource();i.buffer=r,i.loop=!0,this.rg=e.createGain(),this.rg.gain.value=0,i.connect(this.rg).connect(this.out),i.start()}mood(e,t,n){if(!this.c)return;let r=this.c.currentTime;this.rg.gain.setTargetAtTime(t*.13,r,.8),this.wg.gain.setTargetAtTime(.03+n*8e-4,r,.8),!e&&!t&&p2()<.006?this.bird():e>.6&&p2()<.02&&this.cricket()}bird(){let e=this.c,t=e.currentTime,n=e.createOscillator(),r=e.createGain(),i=2300+p2()*1700,a=2+Math.floor(p2()*4);r.gain.value=0;for(let e=0;e<a;e++){let a=t+e*.13;n.frequency.setValueAtTime(i*(1+p2()*.2),a),n.frequency.exponentialRampToValueAtTime(i*(.75+p2()*.5),a+.08),r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(.018,a+.02),r.gain.linearRampToValueAtTime(0,a+.09)}n.connect(r).connect(this.wet),r.connect(this.out),n.start(t),n.stop(t+a*.13+.1)}cricket(){let e=this.c,t=e.currentTime,n=e.createOscillator(),r=e.createGain();n.frequency.value=4200+p2()*300,r.gain.value=0;for(let e=0;e<5;e++)r.gain.setValueAtTime(.007,t+e*.05),r.gain.setValueAtTime(0,t+e*.05+.025);n.connect(r).connect(this.out),n.start(t),n.stop(t+.3)}pluck(e,t,n,r){let i=this.c,a=`${Math.round(e)}|${r}`,o=(this.pl||={})[a];if(!o){let t=i.sampleRate,n=Math.round(t/e),s=new Float32Array(n).map(()=>p2()*2-1),c=0,l=0;o=this.pl[a]=this.make(2.4,1,()=>{let e=s[c],t=s[(c+1)%n];return s[c]=(e+t)*.5*.9965,c=(c+1)%n,l+=(e-l)*r})}let s=i.createBufferSource(),c=i.createGain();s.buffer=o,c.gain.value=n,s.connect(c).connect(this.mus),s.start(t)}pad(e,t,n,r,i){let a=this.c,o=a.createOscillator(),s=a.createOscillator(),c=a.createGain(),l=a.createBiquadFilter();l.type=`lowpass`,l.frequency.value=i===`sawtooth`?520+this.tense*500:900,o.type=s.type=i,o.frequency.value=e,s.frequency.value=e*1.004,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(r,t+n*.35),c.gain.linearRampToValueAtTime(0,t+n),o.connect(l),s.connect(l),l.connect(c).connect(this.mus),o.start(t),s.start(t),o.stop(t+n),s.stop(t+n)}drum(e,t,n){let r=this.c,i=r.createOscillator(),a=r.createGain();i.frequency.setValueAtTime(n*1.7,e),i.frequency.exponentialRampToValueAtTime(n,e+.08),a.gain.setValueAtTime(t,e),a.gain.exponentialRampToValueAtTime(.001,e+.42),i.connect(a).connect(this.mus),i.start(e),i.stop(e+.45)}score(){let e=this.c;if(!e||e.state!==`running`||!this.music||!this.on){e&&(this.next=Math.max(this.next,e.currentTime+.3));return}let t=this.era,n=[[0,3,5,7,10],[0,2,3,7,8],[0,1,4,5,7,8,10],[0,2,3,5,7,9,10],[0,2,4,5,7,9,11],[0,2,3,5,7,8,10],[0,2,3,7,9,10]][t],r=[110,98,103.8,98,110,92.5,87.3][t],i=[.42,.36,.34,.36,.3,.34,.31][t]*(1-this.tense*.18);for(;this.next<e.currentTime+.6;){let e=this.next,a=this.beat++,o=a%16,s=Math.floor(a/16)%8;this.pos??=4;let c=e=>r*2**(Math.floor(e/n.length)+n[(e%n.length+n.length)%n.length]/12),l=s===3||s===7;if(o===0){let n=[0,0,3,4,0,2,3,0][s];this.ch=n,this.pad(c(n)*(t>4?.5:1),e,i*17,.05,t<3?`triangle`:`sawtooth`),this.pad(c(n+2),e,i*17,.028,t<3?`sine`:`sawtooth`),t>=3&&this.pad(c(n+4),e,i*17,.024,`sawtooth`)}!l&&(o%4==0||p2()<[.3,.36,.4,.42,.46,.3,.34][t])&&(this.pos=Math.max(2,Math.min(13,this.pos+Math.floor(p2()*5)-2)),o%8==0&&(this.pos=this.ch+5),this.pluck(c(this.pos),e+p2()*.012,(.13+p2()*.07)*(t<5?1:.6),t<2?.55:.8),p2()<.16&&this.pluck(c(this.pos+2),e+i*.5,.07,.7)),(this.tense>.25||t===0)&&(o%8==0||this.tense>.25&&(o%8==3||o%8==6)||this.tense>.6&&p2()<.4)&&this.drum(e,.2+this.tense*.3,t>4?48:64),this.next+=i}}set(e,t){if(this[e]=t,!this.c)return;let n=this.c.currentTime;this.out.gain.setTargetAtTime(this.on?this.vol:0,n,.05),this.mus.gain.setTargetAtTime(this.music?.34:0,n,.1)}},g2=async e=>{let t=new Blob([JSON.stringify(e)]).stream().pipeThrough(new CompressionStream(`gzip`)),n=new Uint8Array(await new Response(t).arrayBuffer()),r=``;for(let e=0;e<n.length;e+=8192)r+=String.fromCharCode(...n.subarray(e,e+8192));return btoa(r)},_2=async e=>{let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<n.length;e++)n[e]=t.charCodeAt(e);return e4(JSON.parse(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).text()))},e4=e=>{if(typeof e==`string`)return e.replace(/[<>&"'`]/g,``);if(Array.isArray(e)){for(let t=0;t<e.length;t++)(typeof e[t]==`string`||e[t]&&typeof e[t]==`object`)&&(e[t]=e4(e[t]));return e}if(e&&typeof e==`object`)for(let t of Object.keys(e))(typeof e[t]==`string`||e[t]&&typeof e[t]==`object`)&&(e[t]=e4(e[t]));return e},t4=50,n4=class{constructor({net:e,me:t,world:n,who:r,speed:i=1}){Object.assign(this,{net:e,me:t,w:n,who:r||new Map,speed:i}),this.host=!e||e.host,this.pend=[],this.fr=new Map,this.top=n.t,this.acc=0,this.last=performance.now(),this.hash=new Map,this.peer=new Map,this.paused=!1,this.wait=``,this.seq=0,this.un=[],this.hist=[],this.away=new Map,this.desync=0,this.on={tick(){},chat(){},state(){},lost(){}},this.ping=0;for(let e of this.who.keys())this.peer.set(e,{t:n.t,at:performance.now(),s:0});this.dead=!1;let a=URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),50)`],{type:`text/javascript`}));try{this.timer=new Worker(a),this.timer.onmessage=()=>this.pump()}catch{this.iv=setInterval(()=>this.pump(),50)}}get ms(){return 100/this.speed}get al(){return this.paused||this.wait?1:Math.min(1,this.acc/this.ms)}issue(e){if(!this.dead){if(this.host)this.pend.push({...e,p:this.me});else{let t={k:`cmd`,s:++this.seq,c:e};this.un.push([t,performance.now()]),this.net.send(null,t)}}}chat(e,t){(e=String(e).slice(0,200)).trim()&&(this.host?this.say(this.me,e,t):this.net.send(null,{k:`chat`,t:e,team:t}))}say(e,t,n){for(let[r,i]of this.who)n&&this.w.P[i].team!==this.w.P[e].team||this.net?.send(r,{k:`chat`,p:e,t,team:n});n&&this.w.P[e].team!==this.w.P[this.me].team||this.on.chat(e,t,n)}setPause(e){this.host?(this.paused=e,this.by=this.me,this.net?.send(null,{k:`pause`,v:e,p:this.me}),this.on.state()):this.net.send(null,{k:`pause`,v:e})}pump(){if(this.dead)return;let e=performance.now(),t=Math.min(1e3,e-this.last),n=e-this.last>4e3;if(this.last=e,this.net&&e-(this.hb||0)>2e3&&(this.hb=e,this.net.send(null,{k:`hb`})),this.host&&n){for(let t of this.peer.values())t.at=Math.max(t.at,e);for(let[t,n]of this.away)n&&this.away.set(t,e)}if(this.host||(n||!this.heard?this.heard=e:e-this.heard>9e3&&!this.gone&&(this.gone=!0,this.on.lost())),this.host)this.watch(e);else{for(let t of this.un)e-t[1]>1500&&(t[1]=e,this.net.send(null,t[0]));this.gapAt&&e-this.gapAt>700&&(this.gapAt=e,this.net.send(null,{k:`need`,t:this.w.t+1}))}if(this.paused||this.wait)this.acc=Math.min(this.acc,this.ms);else if(this.host){this.acc+=t;let e=0;for(;this.acc>=this.ms&&e++<12;){this.acc-=this.ms;let e=this.w.t+1,t=this.pend;this.pend=[],this.net&&(this.hist.push([e,t]),this.hist.length>900&&this.hist.shift(),this.net.send(null,{k:`f`,t:e,c:t,a:this.acks()})),this.step(t)}e>=12&&(this.acc=0)}else{let n=this.top-this.w.t;this.acc+=t*(n>40?30:1+Math.max(-.2,Math.min(2,(n-2)*.1)));let r=0;for(;this.acc>=this.ms&&r++<40;){let t=this.fr.get(this.w.t+1);if(!t){this.acc=this.ms,n>0&&!this.gapAt&&(this.gapAt=e);break}this.gapAt=0,this.acc-=this.ms,this.fr.delete(this.w.t+1),this.step(t,n>40)}}}acks(){let e={};for(let[t,n]of this.peer)this.who.has(t)&&(e[this.who.get(t)]=n.s);return e}step(e,t){let n=this.w;for(let t of e)if(t.c===`ping`){let e=n.P[t.p];e&&e.team===n.P[this.me]?.team&&this.on.ping?.(t)}else n.apply(t);if(n.tick(),n.t%t4===0){let e=n.sum();this.host?(this.hash.set(n.t,e),this.hash.delete(n.t-1500)):this.net.send(null,{k:`ack`,t:n.t,h:e})}else!this.host&&n.t%10==0&&this.net.send(null,{k:`ack`,t:n.t});this.on.tick(n.ev,t)}watch(e){if(!this.net)return;let t=``;for(let[n,r]of this.who){let i=this.peer.get(n);i&&!this.away.has(r)&&this.w.P[r].alive&&(this.w.t-i.t>(this.wait?25:80)&&(t=this.w.P[r].name),e-i.at>12e3&&(this.net.kick(n),this.left(n)))}t!==this.wait&&(this.wait=t,this.net.send(null,{k:`wait`,v:t}),this.on.state());for(let[t,n]of this.away)n&&e-n>2e4&&(this.away.set(t,0),this.pend.push({c:`ai`,v:1,p:t}),this.say(t,`— מתנתק, והמחשב ממשיך במקומו —`))}left(e){let t=this.who.get(e);t!==void 0&&(this.who.delete(e),this.peer.delete(e),this.away.set(t,performance.now()),this.on.state(t,!1))}async join(e,t){this.who.set(e,t),this.peer.set(e,{t:this.w.t,at:performance.now(),s:0});let n=this.away.get(t);this.away.delete(t),n===0&&this.pend.push({c:`ai`,v:0,p:t});let r=this.w.t,i=await g2(this.w.save());this.net.send(e,{k:`start`,me:t,snap:i,speed:this.speed});for(let[t,n]of this.hist)t>r&&this.net.send(e,{k:`f`,t,c:n,a:{}});this.paused&&this.net.send(e,{k:`pause`,v:!0,p:this.me}),this.peer.get(e)&&(this.peer.get(e).at=performance.now()+15e3),this.on.state(t,!0)}msg(e,t){if(this.host||(this.heard=performance.now(),this.gone&&(this.gone=!1,this.on.found?.())),this.host){let n=this.who.get(e),r=this.peer.get(e);if(n===void 0)return!1;if(r&&(r.at=Math.max(r.at,performance.now())),t.k===`hb`)return!0;if(t.k===`cmd`)return Number.isInteger(t.s)&&t.s===r.s+1&&t.c&&typeof t.c==`object`&&(r.s=t.s,t.c.c!==`ai`&&this.pend.length<400&&this.pend.push({...t.c,p:n})),!0;if(t.k===`ack`)return t.t>r.t&&(r.t=t.t),t.h!==void 0&&this.hash.has(t.t)&&this.hash.get(t.t)!==t.h&&performance.now()-(r.fix||-1e9)>6e3&&(r.fix=performance.now(),this.desync++,console.warn(`resync`,n,t.t),this.resync(e)),!0;if(t.k===`need`){let n=this.hist.filter(([e])=>e>=t.t);if(n.length&&n[0][0]===t.t)for(let[t,r]of n)this.net.send(e,{k:`f`,t,c:r,a:{}});else this.w.t>=t.t&&this.resync(e);return!0}return t.k===`chat`?(this.say(n,String(t.t).slice(0,200),!!t.team),!0):t.k===`pause`&&(this.paused=!!t.v,this.by=n,this.net.send(null,{k:`pause`,v:this.paused,p:n}),this.on.state(),!0)}if(t.k===`hb`)return!0;if(t.k===`f`){t.t>this.w.t&&Array.isArray(t.c)&&(this.fr.set(t.t,t.c),this.top=Math.max(this.top,t.t));let e=t.a?.[this.me];if(e){let t=this.un.find(t=>t[0].s===e);t&&(this.ping=performance.now()-t[1]),this.un=this.un.filter(t=>t[0].s>e)}return!0}return t.k===`sync`?(this.fix(t.snap),!0):t.k===`chat`?(this.on.chat(t.p,String(t.t),t.team),!0):t.k===`pause`?(this.paused=!!t.v,this.by=t.p,this.on.state(),!0):t.k===`wait`&&(this.wait=String(t.v||``),this.on.state(),!0)}async resync(e){let t=this.w.t,n=await g2(this.w.save());this.net.send(e,{k:`sync`,snap:n});for(let[n,r]of this.hist)n>t&&this.net.send(e,{k:`f`,t:n,c:r,a:{}})}async fix(e){let t=ty.load(await _2(e));if(!this.dead){for(let e of this.fr.keys())e<=t.t&&this.fr.delete(e);this.w=t,this.top=Math.max(this.top,t.t),this.on.world?.(t)}}solo(){this.net?.close(),this.net=null,this.host=!0,this.wait=``,this.paused=!1,this.fr.clear(),this.w.P.forEach((e,t)=>{t!==this.me&&e.alive&&!e.ai&&this.pend.push({c:`ai`,v:1,p:t})})}close(){this.dead=!0,this.timer?.terminate(),clearInterval(this.iv),this.net?.close()}},r4=`even-lepelada-1-`,i4=11e3,a4=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(e=>`ABCDEFGHJKMNPQRSTUVWXYZ23456789`[e%31]).join(``),o4=class{constructor(e=i4){this.part=new Map,this.max=e}out(e,t){let n=JSON.stringify(e),r=this.max<9e3&&/[^\x00-\x7f]/.test(n)?1100:this.max;if(n.length<=r)return t(n);let i=Math.random().toString(36).slice(2,8),a=Math.ceil(n.length/r);for(let e=0;e<a;e++)t(`~${i}|${e}|${a}|`+n.slice(e*r,(e+1)*r))}in(e,t){if(typeof e!=`string`)return;if(e[0]!==`~`){let n;try{n=JSON.parse(e)}catch{return}return n&&typeof n==`object`&&t(n)}let n=e.match(/^~(\w+)\|(\d+)\|(\d+)\|/);if(!n||+n[3]>2e3)return;let r=this.part.get(n[1]);if(r||(this.part.size>8&&this.part.clear(),this.part.set(n[1],r=[])),r[+n[2]]=e.slice(n[0].length),Object.keys(r).length===+n[3]){this.part.delete(n[1]);let e;try{e=JSON.parse(r.join(``))}catch{return}t(e)}}},s4=()=>({onmsg(){},onjoin(){},onleave(){},onerr(){}});async function c4(){let e=new URLSearchParams(location.search),t={debug:0,config:{iceServers:[{urls:[`stun:stun.l.google.com:19302`,`stun:stun.cloudflare.com:3478`]},{urls:[`turn:eu-0.turn.peerjs.com:3478`,`turn:us-0.turn.peerjs.com:3478`],username:`peerjs`,credential:`peerjsp`}],sdpSemantics:`unified-plan`}};if(e.get(`peer`)){let n=new URL(e.get(`peer`));Object.assign(t,{host:n.hostname,port:+n.port||(n.protocol===`https:`?443:80),path:n.pathname,secure:n.protocol===`https:`})}return t}var l4={"browser-incompatible":`הדפדפן הזה לא תומך בחיבור ישיר בין שחקנים.`,"peer-unavailable":`לא נמצא משחק עם הקוד הזה. אולי המארח סגר אותו.`,network:`אין חיבור לשרת ההיכרות. בודקים שוב את האינטרנט.`,"server-error":`שרת ההיכרות לא עונה כרגע. כדאי לנסות שוב בעוד דקה.`,"socket-error":`החיבור לשרת ההיכרות נפל.`,"socket-closed":`החיבור לשרת ההיכרות נסגר.`,webrtc:`החיבור הישיר נכשל. ייתכן שהרשת חוסמת אותו, למשל רשת של עבודה או בית ספר.`};async function u4(e,{key:t}={}){let{Peer:n}=await mt(async()=>{let{Peer:e}=await import(`./bundler-BlI0jpU4.js`);return{Peer:e}},__vite__mapDeps([0,1]),import.meta.url),r=s4(),i=new Map,a=await c4();t&&(a.token=t);let o,s=!1;r.onup=()=>{},await new Promise((t,i)=>{let c=l=>{o=new n(r4+e,a);let u=setTimeout(()=>{o.destroy(),i(Error(l4.network))},15e3);o.on(`open`,()=>{clearTimeout(u),s=r.up=!0,r.onup(!0),t()}),o.on(`error`,e=>{s||r.ready||(clearTimeout(u),o.destroy(),e.type===`unavailable-id`&&l<5?setTimeout(()=>c(l+1),2500):i(Error(e.type===`unavailable-id`?`הקוד הזה כבר פתוח בחלון אחר.`:l4[e.type]||e.message)))})};c(0)}),r.ready=!0;let c=0,l=0,u=()=>{if(!(r.dead||r.block||o.destroyed))try{o.disconnected?(c=Date.now(),o.reconnect()):!o.open&&Date.now()-c>9e3&&o.disconnect()}catch{}};o.on(`disconnected`,()=>{s=r.up=!1,r.dead||r.onup(!1)});let d=setInterval(u,2e3),f=()=>{document.hidden?l=Date.now():(l&&Date.now()-l>15e3&&o.open&&o.disconnect(),l=0,u())};return document.addEventListener(`visibilitychange`,f),addEventListener(`online`,u),o.on(`connection`,e=>{let t=new o4;e.on(`open`,()=>{i.set(e.peer,{c:e,fr:t}),r.onjoin(e.peer)}),e.on(`data`,n=>t.in(n,t=>r.onmsg(e.peer,t)));let n=()=>{i.get(e.peer)?.c===e&&(i.delete(e.peer),r.onleave(e.peer))};e.on(`close`,n),e.on(`error`,n),e.on(`iceStateChanged`,t=>{if(t===`failed`||t===`closed`){n();try{e.close()}catch{}}})}),Object.assign(r,{host:!0,code:e,kind:`peer`,send(e,t){for(let[n,r]of i)(e===null||e===n)&&r.fr.out(t,e=>{try{r.c.send(e)}catch{}})},kick(e){i.get(e)?.c.close()},away(e){r.block=e,e?o.disconnect():u()},close(){r.dead=!0,clearInterval(d),document.removeEventListener(`visibilitychange`,f),removeEventListener(`online`,u);for(let e of i.values())e.c.close();o.destroy()}})}async function d4(e,t={}){let{Peer:n}=await mt(async()=>{let{Peer:e}=await import(`./bundler-BlI0jpU4.js`);return{Peer:e}},__vite__mapDeps([0,1]),import.meta.url),r=s4(),i=new o4,a=new n(void 0,await c4()),o=Date.now(),s=t.limit||18e4,c,l=0;await new Promise((n,r)=>{let i,u=!1,d=e=>{u||(u=!0,clearTimeout(i),clearInterval(f),e?r(e):n())},f=setInterval(()=>{if(t.stop)d(Error(`stop`));else if(a.disconnected&&!a.destroyed)try{a.reconnect()}catch{}},1e3),p=()=>Date.now()-o>s&&(d(Error(`המארח לא חזר למשחק. בקשו ממנו לפתוח את הדף של המשחק, ונסו שוב.`)),!0),m=e=>{u||p()||(t.wait?.(),clearTimeout(i),i=setTimeout(h,e))},h=()=>{if(u||p())return;if(!a.open)return m(1500);let t=c;c=a.connect(r4+e,{reliable:!0,serialization:`json`});let n=c;try{t?.close()}catch{}clearTimeout(i),i=setTimeout(()=>m(0),12e3),n.on(`open`,()=>{n===c&&d()}),n.on(`iceStateChanged`,e=>{e===`failed`&&n===c&&!n.open&&(++l>2?d(Error(l4.webrtc)):m(1e3))})};i=setTimeout(()=>d(Error(l4.network)),16e3),a.on(`open`,()=>{c||h()}),setTimeout(()=>{u||t.wait?.()},5e3),a.on(`error`,e=>{u||c?.open||(e.type===`peer-unavailable`?m(2500):!c||e.type===`browser-incompatible`?d(Error(l4[e.type]||e.message)):m(2500))})}).catch(e=>{throw a.destroy(),e});let u=!1,d=()=>{!u&&!r.dead&&(u=!0,r.onleave(`host`))};return c.on(`data`,e=>i.in(e,e=>r.onmsg(`host`,e))),c.on(`close`,d),c.on(`error`,d),c.on(`iceStateChanged`,e=>(e===`failed`||e===`closed`)&&d()),Object.assign(r,{host:!1,code:e,kind:`peer`,send(e,t){i.out(t,e=>{try{c.send(e)}catch{}})},close(){r.dead=!0,c.close(),a.destroy()}})}function f4(e,t,n,r,i){let a=s4(),o=t?`host`:Math.random().toString(36).slice(2,10),s=new Map,c=new Map,l=new o4(i===`room`?2600:i4),u=Date.now();r(n=>{if(n&&n.r===e&&n.f!==o&&(n.to===o||n.to===`*`&&!t)&&(t||n.f===`host`)){if(u=Date.now(),t){if(n.s===`!bye`){c.delete(n.f)&&a.onleave(n.f);return}c.has(n.f)||(c.set(n.f,0),a.onjoin(n.f)),c.set(n.f,Date.now())}else if(n.s===`!bye`){a.onleave(`host`);return}n.s!==`!`&&(s.has(n.f)||s.set(n.f,new o4),s.get(n.f).in(n.s,e=>a.onmsg(n.f,e)))}});let d=(t,r)=>n({r:e,f:o,to:t,s:r}),f=setInterval(()=>{d(t?`*`:`host`,`!`);let e=Date.now();if(t)for(let[t,n]of c)e-n>12e3&&(c.delete(t),a.onleave(t));else e-u>12e3&&!a.dead&&(u=e,a.onleave(`host`))},2500);return Object.assign(a,{host:t,code:e,kind:i,send(e,n){l.out(n,n=>d(t?e||`*`:`host`,n))},kick(){},close(){a.dead=!0,clearInterval(f),d(t?`*`:`host`,`!bye`)}})}var p4,m4=()=>p4||=(async()=>{try{return window.claude?.use?await window.claude.use(`room`):null}catch{return null}})();async function h4(e,t){let n=await m4();if(!n)throw Error(`אין חדר משותף בדף הזה.`);let r=[];return setInterval(()=>{let e=r.shift();e&&Promise.resolve(n.emit(`m`,e)).catch(()=>{})},32),f4(e,t,e=>{r.push(e)},e=>n.on(`m`,t=>e(t?.data)),`room`)}var g4=()=>!!window.claude?.use;async function _4(e,t,n){return new URLSearchParams(location.search).get(`net`)===`tabs`?function(e,t){let n=new BroadcastChannel(`even-lepelada`);return f4(e,t,e=>n.postMessage(e),e=>{n.onmessage=t=>e(t.data)},`tabs`)}(e,t):g4()?h4(e,t):t?u4(e,n):d4(e,n)}var X=e=>document.getElementById(e),e3={get(e,t){try{return JSON.parse(localStorage.getItem(`elp-`+e))??t}catch{return t}},set(e,t){try{localStorage.setItem(`elp-`+e,JSON.stringify(t))}catch{}},del(e){try{localStorage.removeItem(`elp-`+e)}catch{}}},t3=matchMedia(`(pointer: coarse)`).matches,n3=new URLSearchParams(location.search),r3=[`קל`,`רגיל`,`קשה`],i3=[[1,`רגילה`],[1.5,`מהירה`],[2,`מהירה מאוד`]],a3=[`מעט`,`בינוני`,`הרבה`],o3=+n3.get(`eco`)||0,s3={q:n3.get(`q`)||e3.get(`q`,``)||(t3?`low`:(navigator.hardwareConcurrency||4)>=8?`high`:`mid`),edge:e3.get(`edge`,!0),tags:e3.get(`tags`,!0)},c3=e3.get(`token`,``);c3||(c3=Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2),e3.set(`token`,c3)),n3.has(`token`)&&(c3=n3.get(`token`));var l3=new h2;l3.on=e3.get(`on`,!0),l3.music=e3.get(`music`,!0),l3.vol=e3.get(`vol`,.8);var u3,Z,Q=null,$=null,d3=0,f3=null,p3=performance.now(),m3=!1,h3=()=>(e3.get(`name`,``)||`שחקן`).slice(0,16),g3={closeModal(){X(`modal`).hidden=!0,X(`dlg`).innerHTML=``,this.resume&&=!1},dialog(e,t=``){X(`dlg`).className=t,X(`dlg`).innerHTML=e,X(`modal`).hidden=!1,X(`dlg`).querySelector(`button`)?.focus({preventScroll:!0})},toggle(e){l3.start(),l3.set(e,!l3[e]),e3.set(e,l3[e]),this.icons()},tags(e){s3.tags=e,e3.set(`tags`,e),Z.s&&(Z.hud.tags.on=e,Z.hud.tags.count())},icons(){X(`bsound`).innerHTML=Y(l3.on?`sound`:`mute`),X(`bmenu`).innerHTML=Y(`menu`),X(`bchat`).innerHTML=Y(`chat`)},menu(){let e=Z.s,t=!!e.net;this.dialog(`<h2>תפריט</h2><div class="col"><button data-d="back" class="main">חזרה למשחק</button><button data-d="pause">${e.paused?`להמשיך את הזמן`:`השהיה`}</button>${t&&e.host?`<button data-d="copy">העתקת קישור ההזמנה</button>`:``}<button data-d="help">איך משחקים</button></div>${this.settings()}<div class="col"><button data-d="resign" class="bad">כניעה</button><button data-d="leave">יציאה למסך הראשי${t?``:` (המשחק נשמר)`}</button></div>`)},settings(){return`<fieldset><label>גרפיקה<select data-s="q">${[[`low`,`קלה`],[`mid`,`בינונית`],[`high`,`גבוהה`]].map(([e,t])=>`<option value="${e}" ${s3.q===e?`selected`:``}>${t}</option>`).join(``)}</select></label><label>עוצמת קול<input type="range" data-s="vol" min="0" max="1" step=".05" value="${l3.vol}"></label><label class="ck"><input type="checkbox" data-s="music" ${l3.music?`checked`:``}>מוזיקה</label><label class="ck"><input type="checkbox" data-s="tags" ${s3.tags?`checked`:``}>שמות וכמויות מעל משאבים${t3?``:` (N)`}</label>${t3?``:`<label class="ck"><input type="checkbox" data-s="edge" ${s3.edge?`checked`:``}>גלילה בקצה המסך</label>`}</fieldset>`},help(){let e=Z.touch||t3;this.dialog(`<h2>איך משחקים</h2><div class="help"><section><h3>המטרה</h3><p>להפיל את כל המבנים המייצרים של היריב, או להחזיק בפלא שמונה דקות.</p></section><section><h3>שליטה</h3>${e?`<p>אצבע אחת מזיזה את המפה, שתיים מקרבות ומסובבות. הקשה בוחרת, והקשה נוספת על קרקע, משאב או אויב נותנת פקודה. הקשה כפולה בוחרת את כל היחידות מאותו סוג. לחיצה ארוכה על כפתור מסבירה אותו.</p>`:`<dl><dt>גרירה</dt><dd>בחירת יחידות</dd><dt>לחיצה ימנית</dt><dd>הליכה, תקיפה, איסוף או בנייה</dd><dt>גרירה ימנית</dt><dd>פריסת הכוח בקו, ברוחב ובכיוון שגוררים</dd><dt>A ואז לחיצה</dt><dd>התקדמות תוך כדי קרב</dd><dt>גלגלת, או חיצים</dt><dd>קירוב והזזה. גלגלת לחוצה מסובבת</dd><dt>Ctrl+1 עד 9</dt><dd>שמירת קבוצה. המספר לבדו בוחר אותה</dd><dt>Shift</dt><dd>תור פקודות, או כמה מבנים ברצף</dd><dt>. , H רווח</dt><dd>אזרח מובטל, כל הצבא, מרכז היישוב, ההתראה האחרונה</dd><dt>N</dt><dd>שמות וכמויות מעל המשאבים</dd><dt>Alt ולחיצה במפה</dt><dd>סימון מקום לחברי הצוות</dd></dl>`}</section><section><h3>משאבים</h3><p>הכול נגמר. על עץ עובדים עד 2 אזרחים, על שיח או צבי עד 3, ועל סלע אבן או מתכת עד 4. מי שאין לו מקום עובר לשכן הקרוב. בשדה עובדים עד 3, וכל זריעה נותנת 600 מזון. בלחיצה על משאב רואים כמה נשאר בו.</p></section><section><h3>מה ריאליסטי כאן</h3><ul><li><b>שטח:</b> מגבעה רואים ויורים רחוק יותר, וגבעות חוסמות ירי ישיר. יער נותן מחסה.</li><li><b>אספקה:</b> רחוק מהבית התחמושת והאוכל נגמרים. מצרפים עגלת אספקה.</li><li><b>מורל:</b> אבדות, איגוף וכיתור שוברים יחידה, והיא בורחת.</li><li><b>כיוון:</b> פגיעה מהצד או מאחור חזקה יותר, ובמיוחד בטנקים.</li><li><b>בליסטיקה:</b> חיצים, אבנים ופגזים עפים בזמן אמת, ומי שזז יכול לחמוק.</li><li><b>לילה וגשם:</b> רואים פחות, ומוסקטים נרטבים.</li><li><b>אש:</b> מבנה שנפגע קשה ממשיך להישרף עד שמתקנים אותו.</li></ul></section></div><div class="col"><button data-d="back" class="main">הבנתי</button></div>`,`wide`)},end(){if(!Z.s)return;let e=Z.w,t=e.P[Z.me],n=e.over&&e.over.team===t.team;e3.del(`save`),l3.ui(n?`era`:`horn`),this.stats(n?`ניצחון!`:e.over?.team===-1?`תיקו`:`תבוסה`,e.over?.why===`wonder`?n?`הפלא שלכם עמד עד הסוף.`:`היריב החזיק בפלא שמונה דקות.`:n?`כל היריבים הובסו.`:`היישוב שלכם נפל.`)},out(){this.dialog(`<h2>היישוב נפל</h2><p>אפשר להישאר ולצפות עד הסוף: כל המפה גלויה.</p><div class="col"><button data-d="back" class="main">לצפות</button><button data-d="leave">יציאה</button></div>`)},stats(e,t){let n=Z.w,r=n.P;this.dialog(`<h2>${e}</h2><p>${t} המשחק נמשך ${hy(n.t)}.</p><div class="scroll"><table><thead><tr><th>שחקן</th><th>עידן</th><th>משאבים</th><th>הפלות</th><th>אבדות</th><th>מבנים שנהרסו</th></tr></thead><tbody>${r.map(e=>`<tr><td><i style="background:${ea[e.color][1]}"></i>${fy(e.name)}</td><td>${pr[e.era].s}</td><td>${Math.round(e.st.g.reduce((e,t)=>e+t,0)).toLocaleString(`he`)}</td><td>${e.st.k}</td><td>${e.st.l}</td><td>${e.st.b}</td></tr>`).join(``)}</tbody></table></div><figure><figcaption>כוח הצבא לאורך המשחק</figcaption><svg id="gr" viewBox="0 0 600 150" preserveAspectRatio="none">${(()=>{let e=Math.max(1,...r.flatMap(e=>e.st.hist.map(e=>e[0]))),t=Math.max(2,...r.map(e=>e.st.hist.length));return r.map(n=>`<polyline fill="none" stroke="${ea[n.color][1]}" stroke-width="2.5" vector-effect="non-scaling-stroke" points="${n.st.hist.map((n,r)=>`${(r/(t-1)*600).toFixed(1)},${(146-n[0]/e*140).toFixed(1)}`).join(` `)}"/>`).join(``)})()}</svg></figure><div class="col"><button data-d="leave" class="main">למסך הראשי</button><button data-d="back">להישאר במפה</button></div>`,`wide`)},lost(){this.dialog(`<h2>המארח התנתק</h2><p>מחכים לו ומנסים להתחבר שוב. ברגע שיחזור, המשחק ימשיך מאותו מקום.</p><p>אפשר גם להמשיך עכשיו לבד, והמחשב ינהל את שאר השחקנים.</p><div class="col"><button data-d="solo">להמשיך מול המחשב</button><button data-d="leave">יציאה</button></div>`)},openChat(){Z.s?.net?(X(`chat`).hidden=!1,X(`chatin`).focus()):Z.hud.say(`אין עם מי לדבר: זה משחק מול המחשב`)},async autosave(e){let t=Z.s;!t||t.net||Z.ended||!e&&Z.w.t%600||e3.set(`save`,{me:Z.me,speed:t.speed,at:Date.now(),t:Z.w.t,era:Z.w.P[Z.me].era,d:await g2(Z.w.save())})}};function _3(e){X(`front`).hidden=!e,document.body.classList.toggle(`playing`,!e)}function e6(){t3&&s3.q===`low`&&innerWidth;let e=new ty({size:0,type:0,seed:21,era:3,res:2,pop:90,players:[{name:`א`,color:1,team:0,ai:!0,lvl:2},{name:`ב`,color:0,team:1,ai:!0,lvl:2}]}),t=e.map.starts,n=e.N,r=e.N,i=[n,r];for(let i=0;i<2;i++){let a=t[i],o=n/2-a[0],s=r/2-a[1],c=Math.hypot(o,s),l=n-o/c*26,u=r-s/c*26;[`maa`,`maa`,`pik`,`xbw`,`xbw`,`kng`,`maa`,`pik`,`xbw`,`kng`,`trb`].forEach((t,n)=>{let r=e.openTile(l+(n%4-1.5)*6*s/c-o/c*(n>>2)*5,u-(n%4-1.5)*6*o/c-s/c*(n>>2)*5,i),a=e.addUnit(t,i,r[0],r[1]);a.yaw=Math.atan2(o,s)}),e.apply({c:`amove`,p:i,ids:e.list.filter(e=>e.p===i&&e.k===`u`&&z[e.t].cls!==`wrk`).map(e=>e.id),x:n,z:r})}for(let t=0;t<25;t++)e.tick();u3.open(e,0),u3.reveal=!0,f3={w:e,acc:0,a:.6,c:i}}function t6(e){let t=f3,n=t.w;for(t.acc+=e;t.acc>.1;)t.acc-=.1,n.tick(),u3.tick(n.ev);let r=0,i=0,a=0;for(let e of n.list)e.k===`u`&&e.hp>0&&n.t-e.hit<60&&(r+=e.x,i+=e.z,a++);if(a>2)t.c[0]+=(r/a-t.c[0])*e*.25,t.c[1]+=(i/a-t.c[1])*e*.25;else if(n.t>600){let r=n.list.find(e=>e.t===`tc`);r&&(t.c[0]+=(r.x-t.c[0])*e*.05,t.c[1]+=(r.z-t.c[1])*e*.05)}let o=u3.cam;t.a+=e*.035,o.tx=t.c[0],o.tz=t.c[1],o.td=40,o.tyaw=t.a,o.pitch=.46,u3.frame(e,t.acc*10),u3.adapt(e*1e3),n.t>5200&&e6()}var n6={get(){try{let e=JSON.parse(sessionStorage.getItem(`elp-host`));return e&&Date.now()-e.at<108e5?e:null}catch{return null}},set(e){try{sessionStorage.setItem(`elp-host`,JSON.stringify({...e,at:Date.now()}))}catch{}},del(){try{sessionStorage.removeItem(`elp-host`)}catch{}}},r6=``,i6=null,a6=e=>({...e,slots:e.slots.map(({pid:e,...t})=>t)});function o6(e){Q?.host&&$&&n6.set({code:$.code,key:r6,lob:a6($),game:e||null})}function s6(){if(i6&&(i6.stop=!0),n6.del(),Q?.host&&$&&!Z.s){let e=Q;Q=null,e.send(null,{k:`no`,t:`המארח סגר את המשחק.`}),setTimeout(()=>e.close(),400)}$=null,Q&&=(Q.close(),null);try{history.replaceState(null,``,location.pathname+location.search)}catch{location.hash=``}X(`lobby`).hidden=!0,X(`title`).hidden=!1,_3(!0);let e=e3.get(`save`);X(`start`).innerHTML=`${e?`<button data-h="cont" class="main">להמשיך את המשחק<small>${pr[e.era].n}, דקה ${Math.floor(e.t/600)}</small></button>`:``}<button data-h="solo" class="${e?``:`main`}">משחק מול המחשב</button><button data-h="host">להזמין חברים</button><form id="jf"><input id="jc" maxlength="6" placeholder="קוד משחק" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="קוד משחק"><button>להצטרף</button></form><div class="row"><button data-h="help">איך משחקים</button><button data-h="set">הגדרות</button></div>`,X(`start`).hidden=!1,X(`load`).hidden=!0,f3||e6()}var c6=e=>({solo:e,code:``,set:{size:+!t3,type:0,era:0,res:0,pop:120,speed:1,seed:Math.floor(Math.random()*1e6)},slots:[{kind:`human`,name:h3(),color:1,team:0,token:c3},{kind:e?`ai`:`open`,name:``,color:0,team:1,lvl:1}]}),l6=[`דרור`,`אלמוג`,`ברקן`,`שקמה`,`גלעד`,`רותם`];async function u6(e){e=e?.code?e:null,$=e?e.lob:c6(!1),e||($.code=a4()),r6=e?e.key:a4()+a4(),d3=0,X(`title`).hidden=!0,X(`lobby`).hidden=!1,X(`lobby`).innerHTML=`<p class="wait">${e?`חוזרים למשחק שפתחת…`:`פותחים משחק…`}</p>`;let t=$;try{Q=await _4($.code,!0,{key:r6})}catch(t){return p6(t.message,()=>u6(e))}if($=t,e&&$.slots.forEach((t,n)=>{n&&t.kind===`human`&&!e.game&&(t.kind=`open`,t.name=``)}),m6(),location.hash=$.code,e?.game){let t=ty.load(await _2(e.game.snap));db(t,0,new Map,e.game.speed),t.P.forEach((e,t)=>{t&&e.alive&&$.slots[t]?.kind===`human`&&!e.ai&&Z.s.away.set(t,performance.now())}),Z.hud.say(`חזרת למשחק. מחכים לשאר השחקנים`,`good`)}else cb()}async function d6(e,t){if((e=e.trim().toUpperCase().replace(/[^A-Z0-9]/g,``)).length!==6){X(`jc`)?.focus();return}_3(!0),X(`title`).hidden=!0,X(`lobby`).hidden=!1;let n=t=>{X(`lobby`).innerHTML=`<div class="fail"><h2>${t}</h2><p>קוד המשחק: <b dir="ltr">${e}</b></p><button id="fb">ביטול</button></div>`,X(`fb`).onclick=s6};n(t||`מתחברים למשחק…`),i6&&(i6.stop=!0);let r=i6={wait(){r.w||(r.w=1,n(`מחכים למארח`),X(`lobby`).querySelector(`p`).insertAdjacentHTML(`afterend`,`<p>הוא לא בדף המשחק כרגע, אולי הוא עוד שולח הזמנות. ברגע שיחזור תיכנסו לבד.</p>`))}},i;try{i=await _4(e,!1,r)}catch(t){r.stop||p6(t.message,()=>d6(e));return}if(r.stop)return i.close();i6=null,f6(i,e)}function f6(e,t){Q?.close(),Q=e,$=null,m6(),location.hash=t,Q.send(null,{k:`hi`,name:h3(),token:c3,v:`aae3cd51a9`}),clearTimeout(d6.t),d6.t=setTimeout(()=>{!$&&!Z.s&&Q===e&&p6(`המארח לא עונה. אולי המשחק כבר נסגר.`,()=>d6(t))},12e3)}function p6(e,t){clearTimeout(d6.t),Q?.close(),Q=null,X(`title`).hidden=!0,X(`lobby`).hidden=!1,_3(!0),X(`lobby`).innerHTML=`<div class="fail"><h2>לא הצלחנו להתחבר</h2><p>${fy(e)}</p><div class="row"><button class="main" id="fa">לנסות שוב</button><button id="fb">חזרה</button></div></div>`,X(`fa`).onclick=t,X(`fb`).onclick=s6}function m6(){Q.onup=_6,Q.onerr=e=>Z.s?Z.hud.say(e,`bad`):mb(e),Q.onjoin=()=>{};let e=e=>String(e||`שחקן`).replace(/[\u0000-\u001f]/g,``).trim().slice(0,16)||`שחקן`;Q.onleave=e=>{if(Z.s){Q.host?Z.s.left(e):h6();return}if(!Q.host){let e=Q.code;return Q.kind===`peer`?d6(e,`החיבור למארח נפל. מתחברים שוב…`):p6(`המארח סגר את המשחק.`,s6)}let t=$.slots.find(t=>t.pid===e);t&&(Object.assign(t,{kind:`open`,name:``,pid:null}),nb())},Q.onmsg=async(t,n)=>{if(n.k!==`chat`&&n.k!==`lchat`&&(n=e4(n)),!(Z.s&&n.k!==`hi`&&n.k!==`start`&&Z.s.msg(t,n))){if(Q.host){if(n.k===`hi`&&n.v!==`aae3cd51a9`){Q.send(t,{k:`no`,t:`אצלך ואצל המארח פתוחות גרסאות שונות של המשחק. שניכם צריכים לרענן את הדף, והמארח יפתח משחק חדש.`});return}if(n.k===`hi`){let r=String(n.token||``).slice(0,40);if(Z.s){let e=$.slots.filter(e=>e.kind!==`open`).findIndex(e=>e.token&&e.token===r);if(e>0&&Z.w.P[e].alive){let n=[...Z.s.who].find(([,t])=>t===e);n&&n[0]!==t&&(Z.s.who.delete(n[0]),Z.s.peer.delete(n[0])),Z.s.join(t,e)}else Q.send(t,{k:`no`,t:`המשחק הזה כבר התחיל.`});return}let i=$.slots.find((e,t)=>t&&e.token===r&&e.kind!==`ai`)||$.slots.find(e=>e.kind===`open`)||($.slots.length<6?(ob(`open`),$.slots.at(-1)):null);if(!i){Q.send(t,{k:`no`,t:`המשחק מלא.`});return}Object.assign(i,{kind:`human`,name:e(n.name),pid:t,token:r}),nb(),l3.ui(`built`)}else if(n.k===`me`&&!Z.s){let r=$.slots.find(e=>e.pid===t);if(!r)return;Number.isInteger(n.color)&&ea[n.color]&&!$.slots.some(e=>e!==r&&e.kind!==`open`&&e.color===n.color)&&(r.color=n.color),Number.isInteger(n.team)&&n.team>=0&&n.team<6&&(r.team=n.team),n.name&&(r.name=e(n.name)),nb()}else if(n.k===`chat`&&!Z.s){let e=$.slots.find(e=>e.pid===t);e&&rb(e.name,String(n.t).slice(0,200))}}else n.k===`lobby`?(clearTimeout(d6.t),$=function(e){if(!e?.set||!Array.isArray(e.slots))return null;let t=e.set;return{solo:!1,code:Q.code,set:{size:eb(t.size,3),type:eb(t.type,4),era:eb(t.era,7),res:eb(t.res,3),pop:[80,120,160,200].includes(t.pop)?t.pop:120,speed:[1,1.5,2].includes(t.speed)?t.speed:1,seed:eb(t.seed,1e6)},slots:e.slots.slice(0,6).map(e=>({kind:[`human`,`ai`,`open`].includes(e.kind)?e.kind:`open`,name:String(e.name||``).slice(0,16),color:eb(e.color,6),team:eb(e.team,6),lvl:eb(e.lvl,3)}))}}(n.l),d3=n.you|0,$&&cb()):n.k===`no`?p6(String(n.t),s6):n.k===`lchat`?ib(n.n,n.t):n.k===`start`&&(clearTimeout(d6.t),X(`modal`).hidden=!0,db(ty.load(await _2(n.snap)),n.me,new Map,n.speed))}}}function h6(){if(!Z.s||Z.ended||Z.s.host||Z.s.gone2||(Z.s.gone2=!0,Z.s.paused=!0,g3.lost(),Q?.kind!==`peer`))return;let e=Q.code,t=Z.s,n=i6={};_4(e,!1,n).then(r=>{if(n.stop||Z.s!==t||!t.gone2)return r.close();Z.stop(),g3.closeModal(),Q=null,f6(r,e)},()=>{})}function g6(){Z.s?.gone2&&(i6&&(i6.stop=!0),Z.s.gone2=!1,Z.s.paused=!1,g3.closeModal(),Z.hud.say(`המארח חזר`,`good`))}function _6(e){let t=X(`st`);t&&(t.className=e?``:`off`,t.textContent=e?`המשחק פתוח. חברים יכולים להצטרף.`:`החיבור נפל לרגע, מתחברים מחדש…`)}var eb=(e,t)=>Number.isInteger(e)&&e>=0&&e<t?e:0,tb=e=>({...e,slots:e.slots.map(({pid:e,token:t,...n})=>n)});function nb(){cb(),Q?.host&&!Z.s&&o6(),Q?.host&&$.slots.forEach((e,t)=>e.pid&&Q.send(e.pid,{k:`lobby`,l:tb($),you:t}))}function rb(e,t){ib(e,t),Q?.send(null,{k:`lchat`,n:e,t})}function ib(e,t){let n=X(`lc`);if(!n)return;let r=document.createElement(`div`),i=document.createElement(`b`);i.textContent=e+`: `,r.append(i,String(t)),n.append(r),n.scrollTop=1e6}var ab=()=>ea.findIndex((e,t)=>!$.slots.some(e=>e.color===t));function ob(e){let t=Math.max(...$.slots.map(e=>e.team))+1;$.slots.push({kind:e,name:``,color:Math.max(0,ab()),team:Math.min(5,t),lvl:1})}var sb=()=>location.origin+location.pathname+location.search+`#`+$.code;function cb(){let e=$.solo||Q?.host,t=$.set,n=(t,n,r)=>`<select data-o="${t}" ${e?``:`disabled`}>${n.map(([e,t])=>`<option value="${e}" ${String(e)===String(r)?`selected`:``}>${t}</option>`).join(``)}</select>`,r=X(`lc`)?.innerHTML||``,i=X(`lci`)?.value||``,a=document.activeElement?.id;$.slots.filter(e=>e.kind===`human`).length;let o=$.slots.filter(e=>e.kind!==`open`).length>1&&new Set($.slots.filter(e=>e.kind!==`open`).map(e=>e.team)).size>1,s=(t,n)=>{let r=n===d3,i=r||e&&t.kind===`ai`;return`<li class="${t.kind}"><span class="sw"><select data-c="${n}" ${i?``:`disabled`} style="--c:${ea[t.color][1]}" aria-label="צבע">${ea.map((e,r)=>`<option value="${r}" ${t.color===r?`selected`:``} ${$.slots.some((e,t)=>t!==n&&e.color===r)?`disabled`:``}>${e[0]}</option>`).join(``)}</select></span>${t.kind===`open`?`<span class="nm open">מחכים לשחקן…</span>`:r?`<input id="nm" class="nm" maxlength="16" value="${fy(t.name)}" aria-label="השם שלך">`:`<span class="nm">${fy(t.kind===`ai`?l6[n]+` (מחשב)`:t.name)}${n===0&&!$.solo?` <small>מארח</small>`:``}</span>`}${t.kind===`ai`?`<select data-l="${n}" ${e?``:`disabled`} aria-label="רמה">${r3.map((e,n)=>`<option value="${n}" ${t.lvl===n?`selected`:``}>${e}</option>`).join(``)}</select>`:``}<select data-t="${n}" ${i||e?``:`disabled`} aria-label="צוות">${[0,1,2,3,4,5].map(e=>`<option value="${e}" ${t.team===e?`selected`:``}>צוות ${e+1}</option>`).join(``)}</select>${e&&n?`<button data-x="${n}" title="${t.kind===`human`?`הוצאה מהמשחק`:`הסרה`}">${Y(`cancel`)}</button>`:`<span></span>`}</li>`};X(`lobby`).innerHTML=`<header><h2>${$.solo?`משחק מול המחשב`:`משחק עם חברים`}</h2><button id="bk">${Y(`back`)}חזרה</button></header>${$.solo?``:`<div class="invite"><div><span>קוד המשחק</span><b dir="ltr">${$.code}</b></div>${g4()?`<p>מי שפותח את הדף הזה עכשיו יכול להצטרף עם הקוד.</p>`:`<div class="row"><button id="cp" class="main">${Y(`link`)}העתקת קישור</button><a id="wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`בואו לשחק איתי "מאבן לפלדה": `+sb())}">שליחה בוואטסאפ</a></div>`}${e?`<p id="st"></p>`:``}</div>`}
  <div class="cols"><section><h3>שחקנים</h3><ul id="pl">${$.slots.map(s).join(``)}</ul>${e&&$.slots.length<6?`<div class="row"><button id="aai">להוסיף מחשב</button>${$.solo?``:`<button id="aop">להוסיף מקום לחבר</button>`}</div>`:``}${$.solo?``:`<div id="lc" aria-live="polite">${r}</div><form id="lf"><input id="lci" maxlength="160" placeholder="לכתוב לכולם" autocomplete="off" value="${fy(i)}"></form>`}</section>
  <section><h3>המפה</h3><div class="maps">${gi.map((n,r)=>`<button data-m="${r}" class="${t.type===r?`on`:``}" ${e?``:`disabled`}><canvas width="96" height="96" data-pv="${r}"></canvas><b>${n.n}</b></button>`).join(``)}</div><p class="d">${gi[t.type].d}</p><div class="opts"><label>גודל${n(`size`,dr.map((e,t)=>[t,e.n]),t.size)}</label><label>עידן פתיחה${n(`era`,pr.map((e,t)=>[t,e.s]),t.era)}</label><label>משאבים${n(`res`,a3.map((e,t)=>[t,e]),t.res)}</label><label>אוכלוסייה${n(`pop`,[[80,80],[120,120],[160,160],[200,200]],t.pop)}</label><label>מהירות${n(`speed`,i3,t.speed)}</label></div></section></div>
  <footer>${e?`<button id="go" class="main" ${o?``:`disabled`}>להתחיל</button>${o?``:`<span>${$.slots.filter(e=>e.kind!==`open`).length<2?`מחכים לעוד שחקן, או מוסיפים מחשב`:`צריך לפחות שני צוותים`}</span>`}`:`<span>המארח יתחיל את המשחק</span>`}</footer>`,a&&X(a)&&(X(a).focus(),X(a).setSelectionRange&&X(a).setSelectionRange(99,99)),ub(),e&&!$.solo&&(_6(Q.up!==!1),Z.s||o6());let c=()=>Q?nb():cb(),l=e=>X(`lobby`).querySelectorAll(e);X(`bk`).onclick=s6,X(`cp`)&&(X(`cp`).onclick=async()=>{let e=sb();try{await navigator.clipboard.writeText(e),mb(`הקישור הועתק`)}catch{g3.dialog(`<h2>הקישור להזמנה</h2><p><input readonly dir="ltr" style="width:100%" value="${fy(e)}" onfocus="this.select()"></p><div class="col"><button data-d="back" class="main">סגירה</button></div>`)}}),X(`aai`)&&(X(`aai`).onclick=()=>{let e=$.slots.find(e=>e.kind===`open`);e&&!$.solo?e.kind=`ai`:ob(`ai`),c()}),X(`aop`)&&(X(`aop`).onclick=()=>{ob(`open`),c()});for(let e of l(`[data-x]`))e.onclick=()=>{let t=$.slots[+e.dataset.x];t.pid&&(Q.send(t.pid,{k:`no`,t:`המארח הוציא אותך מהמשחק.`}),setTimeout(()=>Q?.kick(t.pid),300)),$.slots.splice(+e.dataset.x,1),c()};for(let t of l(`[data-c]`))t.onchange=()=>{let n=+t.dataset.c;e?($.slots[n].color=+t.value,c()):Q.send(null,{k:`me`,color:+t.value})};for(let t of l(`[data-t]`))t.onchange=()=>{let n=+t.dataset.t;e?($.slots[n].team=+t.value,c()):Q.send(null,{k:`me`,team:+t.value})};for(let e of l(`[data-l]`))e.onchange=()=>{$.slots[+e.dataset.l].lvl=+e.value,c()};for(let e of l(`[data-o]`))e.onchange=()=>{t[e.dataset.o]=+e.value,c()};for(let e of l(`[data-m]`))e.onclick=()=>{t.type===+e.dataset.m&&(t.seed=Math.floor(Math.random()*1e6)),t.type=+e.dataset.m,c()};let u=X(`nm`);u&&(u.onchange=()=>{e3.set(`name`,u.value.trim()),e?($.slots[d3].name=u.value.trim()||`שחקן`,Q&&nb()):Q.send(null,{k:`me`,name:u.value})}),X(`lf`)&&(X(`lf`).onsubmit=t=>{t.preventDefault();let n=X(`lci`).value.trim();X(`lci`).value=``,n&&(e?rb($.slots[0].name,n):Q.send(null,{k:`chat`,t:n}))}),X(`go`)&&(X(`go`).onclick=()=>{u?.onchange(),function(){let e=$.slots.filter(e=>e.kind!==`open`);$.slots=e;let t={...$.set,players:e.map((e,t)=>({name:e.kind===`ai`?l6[t]:e.name||`שחקן`,color:e.color,team:e.team,ai:e.kind===`ai`,lvl:e.lvl??1}))},n=[...new Set(t.players.map(e=>e.team))];t.players.forEach(e=>{e.team=n.indexOf(e.team)});let r=new ty(t),i=new Map;e.forEach((e,t)=>e.pid&&i.set(e.pid,t)),db(r,0,new Map,t.speed);for(let[e,t]of i)Z.s.join(e,t)}()})}var lb=new Map;async function ub(){let e=$.set;for(let t of document.querySelectorAll(`[data-pv]`)){let n=+t.dataset.pv,r=n===e.type?e.seed:e.seed+n,i=`${n}|${r}|${e.size}|${$.slots.length}`,a=lb.get(i);if(!a){if(await new Promise(e=>setTimeout(e,15)),!$)return;let{genMap:t}=await mt(async()=>{let{genMap:e}=await import(`./map-3iJH3pP2.js`);return{genMap:e}},__vite__mapDeps([2,3]),import.meta.url),o=t({size:[144,184,224][e.size],type:gi[n].id,seed:r,slots:Math.max(2,$.slots.length)});a=new ImageData(96,96);for(let e=0;e<96;e++)for(let t=0;t<96;t++){let n=Math.floor(t/96*o.N),r=Math.floor(e/96*o.N),i=o.H[r*o.V+n],s=o.H[Math.max(0,r-2)*o.V+Math.max(0,n-2)],c=o.nodeAt[r*o.N+n],l=1+(i-s)*.09,u=i<0?[52,92,110]:[112+i*6,122+i*4,72+i*6];c>=0&&o.nodes[c].k===0&&(u=[62,84,46]);let d=(e*96+t)*4;for(let e=0;e<3;e++)a.data[d+e]=u[e]*l;a.data[d+3]=255}a.st=o.starts.map(e=>[e[0]/o.N*96,e[1]/o.N*96]),lb.size>24&&lb.clear(),lb.set(i,a)}if(!t.isConnected)return;let o=t.getContext(`2d`);o.putImageData(a,0,0),a.st.forEach((e,t)=>{o.fillStyle=ea[$.slots[t]?.color??2][1],o.strokeStyle=`#fff`,o.lineWidth=1.5,o.beginPath(),o.arc(e[0],e[1],4,0,7),o.fill(),o.stroke()})}}function db(e,t,n,r){f3=null,l3.start(),u3.cam.pitch=void 0,_3(!1);let i=new n4({net:Q,me:t,world:e,who:n,speed:r||1});Z.start(i,t),i.on.lost=h6,i.on.found=g6,Q?.host&&fb(),Z.hud.say(`${gi[e.set.type].n}. ${e.t>50?`ממשיכים מאיפה שעצרנו`:`היישוב מחכה להוראות`}`,`big`),e.t<50&&l3.ui(`horn`);for(let n of e.P)n.i!==t&&e.t;t3&&document.documentElement.requestFullscreen?.().catch(()=>{})}async function fb(){let e=Z.s;e&&Q?.host&&!Z.ended&&o6({snap:await g2(e.w.save()),speed:e.speed})}setInterval(()=>{Z?.s&&Q?.host&&(Z.ended?n6.del():fb())},15e3);var pb;function mb(e){let t=X(`toast`);t||(t=document.createElement(`div`),t.id=`toast`,document.body.append(t)),t.textContent=e,t.className=`on`,clearTimeout(pb),pb=setTimeout(()=>{t.className=``},2600)}X(`start`).addEventListener(`click`,async e=>{let t=e.target.closest(`[data-h]`);if(!t)return;l3.start();let n=t.dataset.h;if(n===`solo`)$=c6(!0),d3=0,X(`title`).hidden=!0,X(`lobby`).hidden=!1,cb();else if(n===`host`)u6();else if(n===`help`)g3.help();else if(n===`set`)g3.dialog(`<h2>הגדרות</h2>${g3.settings()}<div class="col"><button data-d="back" class="main">סגירה</button></div>`);else if(n===`cont`){let e=e3.get(`save`);try{db(ty.load(await _2(e.d)),e.me,new Map,e.speed)}catch(e){console.error(e),e3.del(`save`),mb(`השמירה לא נפתחה`),s6()}}}),X(`start`).addEventListener(`submit`,e=>{e.preventDefault(),l3.start(),d6(X(`jc`).value)}),X(`dlg`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-d]`)?.dataset.d;if(!t)return;let n=Z.s;t===`back`?g3.closeModal():t===`pause`?(n.setPause(!n.paused),g3.closeModal()):t===`help`?g3.help():t===`leave`?function(){let e=Z.s&&!Z.s.net&&!Z.ended,t=()=>{i6&&(i6.stop=!0),n6.del(),Z.stop(),Q=null,g3.closeModal(),f3=null,s6()};e?g3.autosave(!0).then(t,t):t()}():t===`resign`?(n.issue({c:`resign`}),n.paused&&n.host&&n.setPause(!1),g3.closeModal()):t===`copy`?(navigator.clipboard?.writeText(sb()),mb(`הקישור הועתק`)):t===`solo`&&(i6&&(i6.stop=!0),n.gone2=!1,n.solo(),Q=null,g3.closeModal())}),X(`dlg`).addEventListener(`input`,e=>{let t=e.target.dataset.s;t&&(t===`vol`?(l3.set(`vol`,+e.target.value),e3.set(`vol`,l3.vol)):t===`music`?(l3.set(`music`,e.target.checked),e3.set(`music`,l3.music)):t===`tags`?g3.tags(e.target.checked):t===`edge`?(s3.edge=e.target.checked,e3.set(`edge`,s3.edge)):t===`q`&&(e3.set(`q`,e.target.value),s3.q=e.target.value,mb(`האיכות תתחלף בטעינה הבאה`)))}),X(`modal`).addEventListener(`click`,e=>{e.target===X(`modal`)&&!Z.ended&&g3.closeModal()}),X(`chat`).addEventListener(`submit`,e=>{e.preventDefault();let t=X(`chatin`).value;X(`chatin`).value=``,X(`chat`).hidden=!0,X(`chatin`).blur(),Z.s?.chat(t,X(`chatteam`).dataset.t===`1`)}),X(`chatteam`).onclick=()=>{let e=X(`chatteam`),t=e.dataset.t===`1`?`0`:`1`;e.dataset.t=t,e.textContent=t===`1`?`לצוות`:`לכולם`,X(`chatin`).placeholder=t===`1`?`הודעה לצוות`:`הודעה לכולם`,X(`chatin`).focus()},X(`chatin`).addEventListener(`keydown`,e=>{e.key===`Escape`&&(X(`chat`).hidden=!0)}),addEventListener(`resize`,()=>u3?.resize()),addEventListener(`hashchange`,()=>{let e=location.hash.slice(1);/^[A-Za-z0-9]{6}$/.test(e)&&!Z?.s&&!Q&&d6(e)}),addEventListener(`beforeunload`,e=>{Z?.s?.net&&!Z.ended&&e.preventDefault()}),addEventListener(`pagehide`,()=>Q?.close()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Z?.s&&(Z.s.net?fb():g3.autosave(!0))});function hb(e){requestAnimationFrame(hb);let t=Math.min(.1,(e-p3)/1e3);if(p3=e,m3){if(o3&&(window.G.hold||e-(hb.p||0)<o3))Z.s?.pump();else{hb.p=e;try{Z.s?Z.frame(t):f3&&!X(`front`).hidden&&t6(t)}catch(e){hb.er||(hb.er=1,console.error(e))}}}}try{let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)throw Error(`webgl2`);e.getExtension(`WEBGL_lose_context`)?.loseContext();let t=await gh(s3.q===`low`,e=>{X(`load`).querySelector(`s`).style.width=Math.round(e*100)+`%`});await document.fonts?.ready,u3=new sy(X(`c`),t,s3.q,l3),o3&&(u3.fixed=!0,u3.scale=.35,u3.resize()),Z=new f2(u3,l3,g3,s3),g3.icons(),window.G={game:Z,view:u3,audio:l3,ui:g3,LS:e3,World:ty,get net(){return Q},get lob(){return $},drawLobby:cb,share:nb},m3=!0;let n=location.hash.slice(1),r=n6.get();s6(),/^[A-Za-z0-9]{6}$/.test(n)&&(X(`start`).hidden=!0,r&&r.code===n&&!g4()?u6(r):d6(n)),requestAnimationFrame(hb),document.body.dataset.ready=1}catch(e){console.error(e),X(`load`).innerHTML=`<p>${e.message===`webgl2`?`הדפדפן הזה לא תומך ב-WebGL 2. נסו כרום, אדג׳, פיירפוקס או ספארי עדכניים.`:`הטעינה נכשלה. בודקים את החיבור ומרעננים את הדף.`}</p>`}