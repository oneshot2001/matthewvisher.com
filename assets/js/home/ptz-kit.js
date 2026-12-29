/*! Includes three.js r188. Copyright 2010-2026 three.js authors. MIT License: https://github.com/mrdoob/three.js/blob/r188/LICENSE */
(()=>{var u5=Object.defineProperty;var c5=(J,Q)=>{for(var $ in Q)u5(J,$,{get:Q[$],enumerable:!0,configurable:!0,set:(Z)=>Q[$]=()=>Z})};var _W={};c5(_W,{warnOnce:()=>gJ,warn:()=>O0,setConsoleFunction:()=>zG,log:()=>m7,getConsoleFunction:()=>IG,error:()=>j0,createCanvasElement:()=>FH,ZeroStencilOp:()=>dU,ZeroSlopeEnding:()=>wU,ZeroFactor:()=>CK,ZeroCurvatureEnding:()=>CU,WrapAroundEnding:()=>TU,WireframeGeometry:()=>cZ,WebXRController:()=>t7,WebGPUCoordinateSystem:()=>OG,WebGLUtils:()=>C5,WebGLRenderer:()=>AW,WebGLRenderTarget:()=>tJ,WebGLCubeRenderTarget:()=>PQ,WebGLCoordinateSystem:()=>wZ,WebGLArrayRenderTarget:()=>LH,WebGL3DRenderTarget:()=>kH,VideoTexture:()=>xZ,VideoFrameTexture:()=>PH,VectorKeyframeTrack:()=>LQ,Vector4:()=>NJ,Vector3:()=>C,Vector2:()=>J0,VSMShadowMap:()=>W7,UnsignedShortType:()=>s7,UnsignedShort5551Type:()=>l$,UnsignedShort4444Type:()=>m$,UnsignedIntType:()=>N8,UnsignedInt5999Type:()=>ZH,UnsignedInt248Type:()=>T8,UnsignedInt101111Type:()=>WH,UnsignedByteType:()=>M9,UniformsUtils:()=>vH,UniformsLib:()=>M0,UniformsGroup:()=>JX,Uniform:()=>MW,Uint8ClampedBufferAttribute:()=>zH,Uint8BufferAttribute:()=>BH,Uint32BufferAttribute:()=>a6,Uint16BufferAttribute:()=>o6,UVMapping:()=>OU,TubeGeometry:()=>qQ,TrianglesDrawMode:()=>yU,TriangleStripDrawMode:()=>vU,TriangleFanDrawMode:()=>fU,Triangle:()=>q9,TorusKnotGeometry:()=>EQ,TorusGeometry:()=>a9,TimestampQuery:()=>DG,Timer:()=>qW,TextureUtils:()=>IX,TextureSource:()=>F9,TextureLoader:()=>mH,Texture:()=>kJ,TetrahedronGeometry:()=>NQ,TangentSpaceNormalMap:()=>BZ,TOUCH:()=>UU,SubtractiveBlending:()=>T$,SubtractEquation:()=>IK,StringKeyframeTrack:()=>D8,StreamReadUsage:()=>GG,StreamDrawUsage:()=>XG,StreamCopyUsage:()=>qG,StereoCamera:()=>cH,StaticReadUsage:()=>YG,StaticDrawUsage:()=>KG,StaticCopyUsage:()=>NG,SrcColorFactor:()=>TK,SrcAlphaSaturateFactor:()=>xK,SrcAlphaFactor:()=>jK,SpriteMaterial:()=>r6,Sprite:()=>jZ,SpotLightHelper:()=>YX,SpotLight:()=>WW,SplineCurve:()=>UQ,SphericalHarmonics3:()=>VQ,Spherical:()=>WX,SphereGeometry:()=>h9,Sphere:()=>yJ,Source:()=>RH,SkinnedMesh:()=>vZ,SkeletonHelper:()=>UX,Skeleton:()=>e6,ShortType:()=>$H,ShapeUtils:()=>O9,ShapePath:()=>VX,ShapeGeometry:()=>F7,Shape:()=>i9,ShadowMaterial:()=>nZ,ShaderMaterial:()=>x9,ShaderLib:()=>g9,ShaderChunk:()=>QJ,Scene:()=>U7,SRGBTransfer:()=>OJ,SRGBColorSpace:()=>i7,SIGNED_RG11_EAC_Format:()=>QZ,SIGNED_RED_RGTC1_Format:()=>kZ,SIGNED_RED_GREEN_RGTC2_Format:()=>VZ,SIGNED_R11_EAC_Format:()=>JZ,RingGeometry:()=>q7,ReverseSubtractEquation:()=>AK,ReplaceStencilOp:()=>cU,RepeatWrapping:()=>b6,RenderTarget3D:()=>eH,RenderTarget:()=>n6,RenderObjectRefreshType:()=>kG,ReinhardToneMapping:()=>v$,RedIntegerFormat:()=>d$,RedFormat:()=>XH,RectAreaLight:()=>XW,Raycaster:()=>$X,Ray:()=>v8,RawShaderMaterial:()=>FQ,RGIntegerFormat:()=>u$,RGFormat:()=>j8,RGDepthPacking:()=>gU,RGB_S3TC_DXT1_Format:()=>g6,RGB_PVRTC_4BPPV1_Format:()=>n$,RGB_PVRTC_2BPPV1_Format:()=>s$,RGB_ETC2_Format:()=>r$,RGB_ETC1_Format:()=>a$,RGB_BPTC_UNSIGNED_Format:()=>RZ,RGB_BPTC_SIGNED_Format:()=>MZ,RGBIntegerFormat:()=>kU,RGBFormat:()=>HH,RGBDepthPacking:()=>xU,RGBA_S3TC_DXT5_Format:()=>l6,RGBA_S3TC_DXT3_Format:()=>m6,RGBA_S3TC_DXT1_Format:()=>p6,RGBA_PVRTC_4BPPV1_Format:()=>i$,RGBA_PVRTC_2BPPV1_Format:()=>o$,RGBA_ETC2_EAC_Format:()=>t$,RGBA_BPTC_Format:()=>DZ,RGBA_ASTC_8x8_Format:()=>UZ,RGBA_ASTC_8x6_Format:()=>YZ,RGBA_ASTC_8x5_Format:()=>XZ,RGBA_ASTC_6x6_Format:()=>HZ,RGBA_ASTC_6x5_Format:()=>KZ,RGBA_ASTC_5x5_Format:()=>WZ,RGBA_ASTC_5x4_Format:()=>ZZ,RGBA_ASTC_4x4_Format:()=>$Z,RGBA_ASTC_12x12_Format:()=>OZ,RGBA_ASTC_12x10_Format:()=>FZ,RGBA_ASTC_10x8_Format:()=>EZ,RGBA_ASTC_10x6_Format:()=>NZ,RGBA_ASTC_10x5_Format:()=>GZ,RGBA_ASTC_10x10_Format:()=>qZ,RGBAIntegerFormat:()=>c$,RGBAFormat:()=>n9,RGBADepthPacking:()=>hU,RG11_EAC_Format:()=>d6,REVISION:()=>LK,RED_RGTC1_Format:()=>LZ,RED_GREEN_RGTC2_Format:()=>u6,R11_EAC_Format:()=>e$,QuaternionLinearInterpolant:()=>$W,QuaternionKeyframeTrack:()=>X6,Quaternion:()=>jJ,QuadraticBezierCurve3:()=>YQ,QuadraticBezierCurve:()=>XQ,PropertyMixer:()=>OW,PropertyBinding:()=>YJ,PositionalAudio:()=>sH,PolyhedronGeometry:()=>q8,PolarGridHelper:()=>qX,PointsMaterial:()=>JQ,Points:()=>hZ,PointLightHelper:()=>GX,PointLight:()=>KW,PlaneHelper:()=>RX,PlaneGeometry:()=>o9,Plane:()=>C9,PerspectiveCamera:()=>TJ,Path:()=>S9,PMREMGenerator:()=>D7,PCFSoftShadowMap:()=>BK,PCFShadowMap:()=>P8,OrthographicCamera:()=>G6,OneMinusSrcColorFactor:()=>SK,OneMinusSrcAlphaFactor:()=>yK,OneMinusDstColorFactor:()=>hK,OneMinusDstAlphaFactor:()=>fK,OneMinusConstantColorFactor:()=>pK,OneMinusConstantAlphaFactor:()=>lK,OneFactor:()=>wK,OctahedronGeometry:()=>K6,ObjectSpaceNormalMap:()=>YH,ObjectLoader:()=>lH,Object3D:()=>qJ,NumberKeyframeTrack:()=>H6,NotEqualStencilFunc:()=>$G,NotEqualDepth:()=>oK,NotEqualCompare:()=>qH,NormalRGPacking:()=>mU,NormalGAPacking:()=>lU,NormalBlending:()=>d7,NormalAnimationBlendMode:()=>SU,NoToneMapping:()=>v9,NoNormalPacking:()=>pU,NoColorSpace:()=>y8,NoBlending:()=>C8,NeverStencilFunc:()=>rU,NeverDepth:()=>dK,NeverCompare:()=>UH,NeutralToneMapping:()=>u7,NearestMipmapNearestFilter:()=>x6,NearestMipmapLinearFilter:()=>g$,NearestMipMapNearestFilter:()=>DU,NearestMipMapLinearFilter:()=>MU,NearestFilter:()=>Q9,MultiplyOperation:()=>aK,MultiplyBlending:()=>S$,MixOperation:()=>rK,MirroredRepeatWrapping:()=>eK,MinEquation:()=>_K,MeshToonMaterial:()=>iZ,MeshStandardMaterial:()=>sJ,MeshPhysicalMaterial:()=>r9,MeshPhongMaterial:()=>sZ,MeshNormalMaterial:()=>oZ,MeshMatcapMaterial:()=>rZ,MeshLambertMaterial:()=>aZ,MeshDistanceMaterial:()=>DQ,MeshDepthMaterial:()=>OQ,MeshBasicMaterial:()=>Y9,Mesh:()=>VJ,MaxEquation:()=>PK,Matrix4:()=>c0,Matrix3:()=>i0,Matrix2:()=>HX,MathUtils:()=>Y7,MaterialLoader:()=>BQ,MaterialBlending:()=>EU,Material:()=>vJ,MOUSE:()=>YU,LoopRepeat:()=>BU,LoopPingPong:()=>zU,LoopOnce:()=>VU,LoadingManager:()=>kQ,LoaderUtils:()=>f6,Loader:()=>iJ,LinearTransfer:()=>IZ,LinearToneMapping:()=>y$,LinearSRGBColorSpace:()=>zZ,LinearMipmapNearestFilter:()=>JH,LinearMipmapLinearFilter:()=>X7,LinearMipMapNearestFilter:()=>RU,LinearMipMapLinearFilter:()=>LU,LinearInterpolant:()=>MQ,LinearFilter:()=>H9,LineSegments:()=>L9,LineLoop:()=>bZ,LineDashedMaterial:()=>tZ,LineCurve3:()=>dZ,LineCurve:()=>HQ,LineBasicMaterial:()=>pJ,Line3:()=>XX,Line:()=>c9,LightShadow:()=>Y6,LightProbe:()=>YW,Light:()=>t9,LessStencilFunc:()=>tU,LessEqualStencilFunc:()=>JG,LessEqualDepth:()=>j$,LessEqualCompare:()=>AZ,LessDepth:()=>cK,LessCompare:()=>GH,Layers:()=>r7,LatheGeometry:()=>F8,LOD:()=>yZ,KeyframeTrack:()=>$9,KeepStencilOp:()=>uU,InvertStencilOp:()=>aU,InterpolationSamplingType:()=>MG,InterpolationSamplingMode:()=>RG,InterpolateSmooth:()=>_U,InterpolateLinear:()=>AU,InterpolateDiscrete:()=>IU,InterpolateBezier:()=>PU,Interpolant:()=>b8,InterleavedBufferAttribute:()=>A8,InterleavedBuffer:()=>e7,IntType:()=>p$,Int8BufferAttribute:()=>VH,Int32BufferAttribute:()=>AH,Int16BufferAttribute:()=>IH,InstancedMesh:()=>J6,InstancedInterleavedBuffer:()=>GW,InstancedBufferGeometry:()=>UW,InstancedBufferAttribute:()=>_8,IncrementWrapStencilOp:()=>iU,IncrementStencilOp:()=>nU,ImageUtils:()=>SZ,ImageLoader:()=>Z7,ImageBitmapLoader:()=>dH,IcosahedronGeometry:()=>GQ,HemisphereLightHelper:()=>NX,HemisphereLight:()=>ZW,HalfFloatType:()=>b9,HTMLTexture:()=>SH,Group:()=>K9,GridHelper:()=>EX,GreaterStencilFunc:()=>QG,GreaterEqualStencilFunc:()=>ZG,GreaterEqualDepth:()=>sK,GreaterEqualCompare:()=>_Z,GreaterDepth:()=>iK,GreaterCompare:()=>EH,GLSL3:()=>CZ,GLSL1:()=>FG,GLBufferAttribute:()=>QX,FrustumArray:()=>Q6,Frustum:()=>U8,FrontSide:()=>K7,FramebufferTexture:()=>CH,FogExp2:()=>s6,Fog:()=>i6,FloatType:()=>f9,Float32BufferAttribute:()=>A0,Float16BufferAttribute:()=>_H,FileLoader:()=>j9,ExtrudeGeometry:()=>E7,ExternalTexture:()=>$Q,EventDispatcher:()=>X9,Euler:()=>D9,EquirectangularRefractionMapping:()=>n7,EquirectangularReflectionMapping:()=>c7,EqualStencilFunc:()=>eU,EqualDepth:()=>nK,EqualCompare:()=>NH,EllipseCurve:()=>W6,EdgesGeometry:()=>gZ,DynamicReadUsage:()=>UG,DynamicDrawUsage:()=>HG,DynamicCopyUsage:()=>EG,DstColorFactor:()=>bK,DstAlphaFactor:()=>vK,DoubleSide:()=>y9,DodecahedronGeometry:()=>WQ,DiscreteInterpolant:()=>JW,DirectionalLightHelper:()=>FX,DirectionalLight:()=>N6,DetachedBindMode:()=>FU,DepthTexture:()=>E8,DepthStencilFormat:()=>s9,DepthFormat:()=>S8,DefaultLoadingManager:()=>bH,DecrementWrapStencilOp:()=>oU,DecrementStencilOp:()=>sU,DataUtils:()=>zX,DataTextureLoader:()=>pH,DataTexture:()=>J9,DataArrayTexture:()=>o7,Data3DTexture:()=>a7,Cylindrical:()=>KX,CylinderGeometry:()=>U9,CustomToneMapping:()=>h$,CustomBlending:()=>zK,CurvePath:()=>uZ,Curve:()=>G9,CullFaceNone:()=>kK,CullFaceFrontBack:()=>GU,CullFaceFront:()=>VK,CullFaceBack:()=>C$,CubicInterpolant:()=>eZ,CubicBezierCurve3:()=>lZ,CubicBezierCurve:()=>KQ,CubeTextureLoader:()=>gH,CubeTexture:()=>G7,CubeRefractionMapping:()=>G8,CubeReflectionMapping:()=>w8,CubeDepthTexture:()=>QQ,CubeCamera:()=>E6,Controls:()=>BX,ConstantColorFactor:()=>gK,ConstantAlphaFactor:()=>mK,ConeGeometry:()=>Z6,CompressedTextureLoader:()=>xH,CompressedTexture:()=>$6,CompressedCubeTexture:()=>TH,CompressedArrayTexture:()=>wH,Compatibility:()=>LG,ColorManagement:()=>KJ,ColorKeyframeTrack:()=>RQ,Color:()=>D0,Clock:()=>ZX,ClampToEdgeWrapping:()=>h6,CircleGeometry:()=>N7,CineonToneMapping:()=>f$,CatmullRomCurve3:()=>mZ,CapsuleGeometry:()=>ZQ,CanvasTexture:()=>f8,CameraHelper:()=>OX,Camera:()=>U6,Cache:()=>T9,ByteType:()=>QH,BufferGeometryLoader:()=>NW,BufferGeometry:()=>o0,BufferAttribute:()=>FJ,BoxHelper:()=>DX,BoxGeometry:()=>k9,Box3Helper:()=>MX,Box3:()=>xJ,Box2:()=>RW,BooleanKeyframeTrack:()=>O8,Bone:()=>t6,BezierInterpolant:()=>QW,BatchedMesh:()=>fZ,BasicShadowMap:()=>NU,BasicDepthPacking:()=>bU,BackSide:()=>rJ,AxesHelper:()=>kX,AudioLoader:()=>uH,AudioListener:()=>nH,AudioContext:()=>zQ,AudioAnalyser:()=>iH,Audio:()=>FW,AttachedBindMode:()=>qU,ArrowHelper:()=>LX,ArrayCamera:()=>EW,ArcCurve:()=>pZ,AnimationUtils:()=>fH,AnimationObjectGroup:()=>rH,AnimationMixer:()=>tH,AnimationLoader:()=>hH,AnimationClip:()=>$7,AnimationAction:()=>DW,AmbientLight:()=>HW,AlwaysStencilFunc:()=>WG,AlwaysDepth:()=>uK,AlwaysCompare:()=>PZ,AlphaFormat:()=>KH,AgXToneMapping:()=>x$,AdditiveBlending:()=>w$,AdditiveAnimationBlendMode:()=>jU,AddOperation:()=>tK,AddEquation:()=>H7,ACESFilmicToneMapping:()=>b$});var LK="188",YU={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},UU={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kK=0,C$=1,VK=2,GU=3,NU=0,P8=1,BK=2,W7=3,K7=0,rJ=1,y9=2,C8=0,d7=1,w$=2,T$=3,S$=4,zK=5,EU=6,H7=100,IK=101,AK=102,_K=103,PK=104,CK=200,wK=201,TK=202,SK=203,jK=204,yK=205,vK=206,fK=207,bK=208,hK=209,xK=210,gK=211,pK=212,mK=213,lK=214,dK=0,uK=1,cK=2,j$=3,nK=4,sK=5,iK=6,oK=7,aK=0,rK=1,tK=2,v9=0,y$=1,v$=2,f$=3,b$=4,h$=5,x$=6,u7=7,qU="attached",FU="detached",OU=300,w8=301,G8=302,c7=303,n7=304,b6=1000,h6=1001,eK=1002,Q9=1003,x6=1004,DU=1004,g$=1005,MU=1005,H9=1006,JH=1007,RU=1007,X7=1008,LU=1008,M9=1009,QH=1010,$H=1011,s7=1012,p$=1013,N8=1014,f9=1015,b9=1016,m$=1017,l$=1018,T8=1020,ZH=35902,WH=35899,KH=1021,HH=1022,n9=1023,S8=1026,s9=1027,XH=1028,d$=1029,j8=1030,u$=1031,kU=1032,c$=1033,g6=33776,p6=33777,m6=33778,l6=33779,n$=35840,s$=35841,i$=35842,o$=35843,a$=36196,r$=37492,t$=37496,e$=37488,JZ=37489,d6=37490,QZ=37491,$Z=37808,ZZ=37809,WZ=37810,KZ=37811,HZ=37812,XZ=37813,YZ=37814,UZ=37815,GZ=37816,NZ=37817,EZ=37818,qZ=37819,FZ=37820,OZ=37821,DZ=36492,MZ=36494,RZ=36495,LZ=36283,kZ=36284,u6=36285,VZ=36286,VU=2200,BU=2201,zU=2202,IU=2300,AU=2301,_U=2302,PU=2303,CU=2400,wU=2401,TU=2402,SU=2500,jU=2501,yU=0,vU=1,fU=2,bU=3200,hU=3201,xU=3202,gU=3203,BZ=0,YH=1,y8="",i7="srgb",zZ="srgb-linear",IZ="linear",OJ="srgb",pU="",mU="rg",lU="ga",dU=0,uU=7680,cU=7681,nU=7682,sU=7683,iU=34055,oU=34056,aU=5386,rU=512,tU=513,eU=514,JG=515,QG=516,$G=517,ZG=518,WG=519,UH=512,GH=513,NH=514,AZ=515,EH=516,qH=517,_Z=518,PZ=519,KG=35044,HG=35048,XG=35040,YG=35045,UG=35049,GG=35041,NG=35046,EG=35050,qG=35042,FG="100",CZ="300 es",wZ=2000,OG=2001,DG={COMPUTE:"compute",RENDER:"render"},MG={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},RG={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},LG={TEXTURE_COMPARE:"depthTextureCompare"},kG={NONE:0,SHARED:1,FULL:2};function n5(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function dX(J,Q){let $=J.length;J.push(Q);while($>0){let Z=$-1>>1;if(J[Z]<=Q)break;J[$]=J[Z],$=Z}J[$]=Q}function uX(J){let Q=J[0],$=J.pop(),Z=J.length;if(Z===0)return Q;let W=0,K;while((K=2*W+1)<Z){if(K+1<Z&&J[K+1]<J[K])K++;if(J[K]>=$)break;J[W]=J[K],W=K}return J[W]=$,Q}var VG={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")VG.Float16Array=Float16Array;function h7(J,Q){return new VG[J](Q)}function BG(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function p7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function FH(){let J=p7("canvas");return J.style.display="block",J}var cX={},I8=null;function zG(J){I8=J}function IG(){return I8}function m7(...J){let Q="THREE."+J.shift();if(I8)I8("log",Q,...J);else console.log(Q,...J)}function AG(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function O0(...J){J=AG(J);let Q="THREE."+J.shift();if(I8)I8("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function j0(...J){J=AG(J);let Q="THREE."+J.shift();if(I8)I8("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function gJ(...J){let Q=J.join(" ");if(Q in cX)return;cX[Q]=!0,O0(...J)}function _G(J,Q,$){return new Promise(function(Z,W){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:Z()}}setTimeout(K,$)})}var PG={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class X9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let W=Z.indexOf(Q);if(W!==-1)Z.splice(W,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let W=0,K=Z.length;W<K;W++)Z[W].call(this,J);J.target=null}}}var dJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nX=1234567,e8=Math.PI/180,J7=180/Math.PI;function R9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(dJ[J&255]+dJ[J>>8&255]+dJ[J>>16&255]+dJ[J>>24&255]+"-"+dJ[Q&255]+dJ[Q>>8&255]+"-"+dJ[Q>>16&15|64]+dJ[Q>>24&255]+"-"+dJ[$&63|128]+dJ[$>>8&255]+"-"+dJ[$>>16&255]+dJ[$>>24&255]+dJ[Z&255]+dJ[Z>>8&255]+dJ[Z>>16&255]+dJ[Z>>24&255]).toLowerCase()}function d0(J,Q,$){return Math.max(Q,Math.min($,J))}function OH(J,Q){return(J%Q+Q)%Q}function s5(J,Q,$,Z,W){return Z+(J-Q)*(W-Z)/($-Q)}function i5(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function w6(J,Q,$){return(1-$)*J+$*Q}function o5(J,Q,$,Z){return w6(J,Q,1-Math.exp(-$*Z))}function a5(J,Q=1){return Q-Math.abs(OH(J,Q*2)-Q)}function r5(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function t5(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function e5(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function JN(J,Q){return J+Math.random()*(Q-J)}function QN(J){return J*(0.5-Math.random())}function $N(J){if(J!==void 0)nX=J;let Q=nX+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function ZN(J){return J*e8}function WN(J){return J*J7}function KN(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function HN(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function c6(J){return Math.pow(2,Math.floor(Math.log2(J)))}function XN(J,Q,$,Z,W){let{cos:K,sin:H}=Math,X=K($/2),Y=H($/2),U=K((Q+Z)/2),G=H((Q+Z)/2),E=K((Q-Z)/2),N=H((Q-Z)/2),q=K((Z-Q)/2),F=H((Z-Q)/2);switch(W){case"XYX":J.set(X*G,Y*E,Y*N,X*U);break;case"YZY":J.set(Y*N,X*G,Y*E,X*U);break;case"ZXZ":J.set(Y*E,Y*N,X*G,X*U);break;case"XZX":J.set(X*G,Y*F,Y*q,X*U);break;case"YXY":J.set(Y*q,X*G,Y*F,X*U);break;case"ZYZ":J.set(Y*F,Y*q,X*G,X*U);break;default:O0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function TZ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function DH(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=TZ(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function MH(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=TZ(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var Y7={DEG2RAD:e8,RAD2DEG:J7,generateUUID:R9,clamp:d0,euclideanModulo:OH,mapLinear:s5,inverseLerp:i5,lerp:w6,damp:o5,pingpong:a5,smoothstep:r5,smootherstep:t5,randInt:e5,randFloat:JN,randFloatSpread:QN,seededRandom:$N,degToRad:ZN,radToDeg:WN,isPowerOfTwo:KN,ceilPowerOfTwo:HN,floorPowerOfTwo:c6,setQuaternionFromProperEuler:XN,normalize:MH,denormalize:DH};class J0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=d0(this.x,J.x,Q.x),this.y=d0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=d0(this.x,J,Q),this.y=d0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(d0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(d0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=this.x-J.x,K=this.y-J.y;return this.x=W*$-K*Z+J.x,this.y=W*Z+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jJ{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,W,K,H){let X=$[Z+0],Y=$[Z+1],U=$[Z+2],G=$[Z+3],E=W[K+0],N=W[K+1],q=W[K+2],F=W[K+3];if(G!==F||X!==E||Y!==N||U!==q){let R=X*E+Y*N+U*q+G*F;if(R<0)E=-E,N=-N,q=-q,F=-F,R=-R;let D=1-H;if(R<0.9995){let O=Math.acos(R),V=Math.sin(O);D=Math.sin(D*O)/V,H=Math.sin(H*O)/V,X=X*D+E*H,Y=Y*D+N*H,U=U*D+q*H,G=G*D+F*H}else{X=X*D+E*H,Y=Y*D+N*H,U=U*D+q*H,G=G*D+F*H;let O=1/Math.sqrt(X*X+Y*Y+U*U+G*G);X*=O,Y*=O,U*=O,G*=O}}J[Q]=X,J[Q+1]=Y,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,Z,W,K){let H=$[Z],X=$[Z+1],Y=$[Z+2],U=$[Z+3],G=W[K],E=W[K+1],N=W[K+2],q=W[K+3];return J[Q]=H*q+U*G+X*N-Y*E,J[Q+1]=X*q+U*E+Y*G-H*N,J[Q+2]=Y*q+U*N+H*E-X*G,J[Q+3]=U*q-H*G-X*E-Y*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:W,_order:K}=J,H=Math.cos,X=Math.sin,Y=H($/2),U=H(Z/2),G=H(W/2),E=X($/2),N=X(Z/2),q=X(W/2);switch(K){case"XYZ":this._x=E*U*G+Y*N*q,this._y=Y*N*G-E*U*q,this._z=Y*U*q+E*N*G,this._w=Y*U*G-E*N*q;break;case"YXZ":this._x=E*U*G+Y*N*q,this._y=Y*N*G-E*U*q,this._z=Y*U*q-E*N*G,this._w=Y*U*G+E*N*q;break;case"ZXY":this._x=E*U*G-Y*N*q,this._y=Y*N*G+E*U*q,this._z=Y*U*q+E*N*G,this._w=Y*U*G-E*N*q;break;case"ZYX":this._x=E*U*G-Y*N*q,this._y=Y*N*G+E*U*q,this._z=Y*U*q-E*N*G,this._w=Y*U*G+E*N*q;break;case"YZX":this._x=E*U*G+Y*N*q,this._y=Y*N*G+E*U*q,this._z=Y*U*q-E*N*G,this._w=Y*U*G-E*N*q;break;case"XZY":this._x=E*U*G-Y*N*q,this._y=Y*N*G-E*U*q,this._z=Y*U*q+E*N*G,this._w=Y*U*G+E*N*q;break;default:O0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],W=Q[8],K=Q[1],H=Q[5],X=Q[9],Y=Q[2],U=Q[6],G=Q[10],E=$+H+G;if(E>0){let N=0.5/Math.sqrt(E+1);this._w=0.25/N,this._x=(U-X)*N,this._y=(W-Y)*N,this._z=(K-Z)*N}else if($>H&&$>G){let N=2*Math.sqrt(1+$-H-G);this._w=(U-X)/N,this._x=0.25*N,this._y=(Z+K)/N,this._z=(W+Y)/N}else if(H>G){let N=2*Math.sqrt(1+H-$-G);this._w=(W-Y)/N,this._x=(Z+K)/N,this._y=0.25*N,this._z=(X+U)/N}else{let N=2*Math.sqrt(1+G-$-H);this._w=(K-Z)/N,this._x=(W+Y)/N,this._y=(X+U)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(d0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:W,_w:K}=J,H=Q._x,X=Q._y,Y=Q._z,U=Q._w;return this._x=$*U+K*H+Z*Y-W*X,this._y=Z*U+K*X+W*H-$*Y,this._z=W*U+K*Y+$*X-Z*H,this._w=K*U-$*H-Z*X-W*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:W,_w:K}=J,H=this.dot(J);if(H<0)$=-$,Z=-Z,W=-W,K=-K,H=-H;let X=1-Q;if(H<0.9995){let Y=Math.acos(H),U=Math.sin(Y);X=Math.sin(X*Y)/U,Q=Math.sin(Q*Y)/U,this._x=this._x*X+$*Q,this._y=this._y*X+Z*Q,this._z=this._z*X+W*Q,this._w=this._w*X+K*Q,this._onChangeCallback()}else this._x=this._x*X+$*Q,this._y=this._y*X+Z*Q,this._z=this._z*X+W*Q,this._w=this._w*X+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),W=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(sX.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(sX.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6]*Z,this.y=W[1]*Q+W[4]*$+W[7]*Z,this.z=W[2]*Q+W[5]*$+W[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements,K=1/(W[3]*Q+W[7]*$+W[11]*Z+W[15]);return this.x=(W[0]*Q+W[4]*$+W[8]*Z+W[12])*K,this.y=(W[1]*Q+W[5]*$+W[9]*Z+W[13])*K,this.z=(W[2]*Q+W[6]*$+W[10]*Z+W[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,W=J.x,K=J.y,H=J.z,X=J.w,Y=2*(K*Z-H*$),U=2*(H*Q-W*Z),G=2*(W*$-K*Q);return this.x=Q+X*Y+K*G-H*U,this.y=$+X*U+H*Y-W*G,this.z=Z+X*G+W*U-K*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z,this.y=W[1]*Q+W[5]*$+W[9]*Z,this.z=W[2]*Q+W[6]*$+W[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=d0(this.x,J.x,Q.x),this.y=d0(this.y,J.y,Q.y),this.z=d0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=d0(this.x,J,Q),this.y=d0(this.y,J,Q),this.z=d0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(d0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:W}=J,K=Q.x,H=Q.y,X=Q.z;return this.x=Z*X-W*H,this.y=W*K-$*X,this.z=$*H-Z*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return TW.copy(this).projectOnVector(J),this.sub(TW)}reflect(J){return this.sub(TW.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(d0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var TW=new C,sX=new jJ;class i0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,W,K,H,X,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,K,H,X,Y)}set(J,Q,$,Z,W,K,H,X,Y){let U=this.elements;return U[0]=J,U[1]=Z,U[2]=H,U[3]=Q,U[4]=W,U[5]=X,U[6]=$,U[7]=K,U[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,K=$[0],H=$[3],X=$[6],Y=$[1],U=$[4],G=$[7],E=$[2],N=$[5],q=$[8],F=Z[0],R=Z[3],D=Z[6],O=Z[1],V=Z[4],B=Z[7],I=Z[2],_=Z[5],P=Z[8];return W[0]=K*F+H*O+X*I,W[3]=K*R+H*V+X*_,W[6]=K*D+H*B+X*P,W[1]=Y*F+U*O+G*I,W[4]=Y*R+U*V+G*_,W[7]=Y*D+U*B+G*P,W[2]=E*F+N*O+q*I,W[5]=E*R+N*V+q*_,W[8]=E*D+N*B+q*P,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],H=J[5],X=J[6],Y=J[7],U=J[8];return Q*K*U-Q*H*Y-$*W*U+$*H*X+Z*W*Y-Z*K*X}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],H=J[5],X=J[6],Y=J[7],U=J[8],G=U*K-H*Y,E=H*X-U*W,N=Y*W-K*X,q=Q*G+$*E+Z*N;if(q===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/q;return J[0]=G*F,J[1]=(Z*Y-U*$)*F,J[2]=(H*$-Z*K)*F,J[3]=E*F,J[4]=(U*Q-Z*X)*F,J[5]=(Z*W-H*Q)*F,J[6]=N*F,J[7]=($*X-Y*Q)*F,J[8]=(K*Q-$*W)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,W,K,H){let X=Math.cos(W),Y=Math.sin(W);return this.set($*X,$*Y,-$*(X*K+Y*H)+K+J,-Z*Y,Z*X,-Z*(-Y*K+X*H)+H+Q,0,0,1),this}scale(J,Q){return gJ("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(SW.makeScale(J,Q)),this}rotate(J){return gJ("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(SW.makeRotation(-J)),this}translate(J,Q){return gJ("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(SW.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var SW=new i0,iX=new i0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),oX=new i0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function YN(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,K,H){if(this.enabled===!1||K===H||!K||!H)return W;if(this.spaces[K].transfer==="srgb")W.r=Y8(W.r),W.g=Y8(W.g),W.b=Y8(W.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)W.applyMatrix3(this.spaces[K].toXYZ),W.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")W.r=g7(W.r),W.g=g7(W.g),W.b=g7(W.b);return W},workingToColorSpace:function(W,K){return this.convert(W,this.workingColorSpace,K)},colorSpaceToWorking:function(W,K){return this.convert(W,K,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getToneMappingMode:function(W){return this.spaces[W].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(W,K=this.workingColorSpace){return W.fromArray(this.spaces[K].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,K,H){return W.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:iX,fromXYZ:oX,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:iX,fromXYZ:oX,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var KJ=YN();function Y8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function g7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var M7;class SZ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(M7===void 0)M7=p7("canvas");M7.width=J.width,M7.height=J.height;let Z=M7.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=M7}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=p7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),W=Z.data;for(let K=0;K<W.length;K++)W[K]=Y8(W[K]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(Y8(Q[$]/255)*255);else Q[$]=Y8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return O0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var UN=0;class F9{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:UN++}),this.uuid=R9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let W;if(Array.isArray(Z)){W=[];for(let K=0,H=Z.length;K<H;K++)if(Z[K].isDataTexture)W.push(jW(Z[K].image));else W.push(jW(Z[K]))}else W=jW(Z);$.url=W}if(!Q)J.images[this.uuid]=$;return $}}function jW(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return SZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return O0("Texture: Unable to serialize Texture."),{}}class RH extends F9{constructor(J=null){gJ('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.');super(J);this.isSource=!0}}var GN=0,yW=new C;class kJ extends X9{constructor(J=kJ.DEFAULT_IMAGE,Q=kJ.DEFAULT_MAPPING,$=1001,Z=1001,W=1006,K=1008,H=1023,X=1009,Y=kJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:GN++}),this.uuid=R9(),this.name="",this.source=new F9(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=W,this.minFilter=K,this.anisotropy=Y,this.format=H,this.internalFormat=null,this.type=X,this.offset=new J0(0,0),this.repeat=new J0(1,1),this.center=new J0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new i0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yW).x}get height(){return this.source.getSize(yW).y}get depth(){return this.source.getSize(yW).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){O0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){O0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}kJ.DEFAULT_IMAGE=null;kJ.DEFAULT_MAPPING=300;kJ.DEFAULT_ANISOTROPY=1;class NJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z+K[12]*W,this.y=K[1]*Q+K[5]*$+K[9]*Z+K[13]*W,this.z=K[2]*Q+K[6]*$+K[10]*Z+K[14]*W,this.w=K[3]*Q+K[7]*$+K[11]*Z+K[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=d0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,W,K=0.01,H=0.1,X=J.elements,Y=X[0],U=X[4],G=X[8],E=X[1],N=X[5],q=X[9],F=X[2],R=X[6],D=X[10];if(Math.abs(U-E)<0.01&&Math.abs(G-F)<0.01&&Math.abs(q-R)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(G+F)<0.1&&Math.abs(q+R)<0.1&&Math.abs(Y+N+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let V=(Y+1)/2,B=(N+1)/2,I=(D+1)/2,_=(U+E)/4,P=(G+F)/4,M=(q+R)/4;if(V>B&&V>I)if(V<0.01)$=0,Z=0.707106781,W=0.707106781;else $=Math.sqrt(V),Z=_/$,W=P/$;else if(B>I)if(B<0.01)$=0.707106781,Z=0,W=0.707106781;else Z=Math.sqrt(B),$=_/Z,W=M/Z;else if(I<0.01)$=0.707106781,Z=0.707106781,W=0;else W=Math.sqrt(I),$=P/W,Z=M/W;return this.set($,Z,W,Q),this}let O=Math.sqrt((R-q)*(R-q)+(G-F)*(G-F)+(E-U)*(E-U));if(Math.abs(O)<0.001)O=1;return this.x=(R-q)/O,this.y=(G-F)/O,this.z=(E-U)/O,this.w=Math.acos((Y+N+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=d0(this.x,J.x,Q.x),this.y=d0(this.y,J.y,Q.y),this.z=d0(this.z,J.z,Q.z),this.w=d0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=d0(this.x,J,Q),this.y=d0(this.y,J,Q),this.z=d0(this.z,J,Q),this.w=d0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(d0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class n6 extends X9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new NJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new NJ(0,0,J,Q),this.textures=[];let Z=$.count;for(let W=0;W<Z;W++)this.textures[W]=new kJ({width:J,height:Q,depth:$.depth}),this.textures[W].isRenderTargetTexture=!0,this.textures[W].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,K=this.textures.length;W<K;W++){let H=this.textures[W],X=H.images?H.images[0]:H.image;if(X.width=J,X.height=Q,X.depth=$,H.isData3DTexture!==!0)H.isArrayTexture=X.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new F9(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tJ extends n6{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class o7 extends kJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class LH extends tJ{constructor(J=1,Q=1,$=1,Z={}){super(J,Q,Z);this.isWebGLArrayRenderTarget=!0,this.depth=$,this.texture=new o7(null,J,Q,$),this._setTextureOptions(Z),this.texture.isRenderTargetTexture=!0}}class a7 extends kJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class kH extends tJ{constructor(J=1,Q=1,$=1,Z={}){super(J,Q,Z);this.isWebGL3DRenderTarget=!0,this.depth=$,this.texture=new a7(null,J,Q,$),this._setTextureOptions(Z),this.texture.isRenderTargetTexture=!0}}class c0{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,W,K,H,X,Y,U,G,E,N,q,F,R){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,K,H,X,Y,U,G,E,N,q,F,R)}set(J,Q,$,Z,W,K,H,X,Y,U,G,E,N,q,F,R){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=Z,D[1]=W,D[5]=K,D[9]=H,D[13]=X,D[2]=Y,D[6]=U,D[10]=G,D[14]=E,D[3]=N,D[7]=q,D[11]=F,D[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/R7.setFromMatrixColumn(J,0).length(),W=1/R7.setFromMatrixColumn(J,1).length(),K=1/R7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*W,Q[5]=$[5]*W,Q[6]=$[6]*W,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z,K=Math.cos($),H=Math.sin($),X=Math.cos(Z),Y=Math.sin(Z),U=Math.cos(W),G=Math.sin(W);if(J.order==="XYZ"){let E=K*U,N=K*G,q=H*U,F=H*G;Q[0]=X*U,Q[4]=-X*G,Q[8]=Y,Q[1]=N+q*Y,Q[5]=E-F*Y,Q[9]=-H*X,Q[2]=F-E*Y,Q[6]=q+N*Y,Q[10]=K*X}else if(J.order==="YXZ"){let E=X*U,N=X*G,q=Y*U,F=Y*G;Q[0]=E+F*H,Q[4]=q*H-N,Q[8]=K*Y,Q[1]=K*G,Q[5]=K*U,Q[9]=-H,Q[2]=N*H-q,Q[6]=F+E*H,Q[10]=K*X}else if(J.order==="ZXY"){let E=X*U,N=X*G,q=Y*U,F=Y*G;Q[0]=E-F*H,Q[4]=-K*G,Q[8]=q+N*H,Q[1]=N+q*H,Q[5]=K*U,Q[9]=F-E*H,Q[2]=-K*Y,Q[6]=H,Q[10]=K*X}else if(J.order==="ZYX"){let E=K*U,N=K*G,q=H*U,F=H*G;Q[0]=X*U,Q[4]=q*Y-N,Q[8]=E*Y+F,Q[1]=X*G,Q[5]=F*Y+E,Q[9]=N*Y-q,Q[2]=-Y,Q[6]=H*X,Q[10]=K*X}else if(J.order==="YZX"){let E=K*X,N=K*Y,q=H*X,F=H*Y;Q[0]=X*U,Q[4]=F-E*G,Q[8]=q*G+N,Q[1]=G,Q[5]=K*U,Q[9]=-H*U,Q[2]=-Y*U,Q[6]=N*G+q,Q[10]=E-F*G}else if(J.order==="XZY"){let E=K*X,N=K*Y,q=H*X,F=H*Y;Q[0]=X*U,Q[4]=-G,Q[8]=Y*U,Q[1]=E*G+F,Q[5]=K*U,Q[9]=N*G-q,Q[2]=q*G-N,Q[6]=H*U,Q[10]=F*G+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(NN,J,EN)}lookAt(J,Q,$){let Z=this.elements;if(Z9.subVectors(J,Q),Z9.lengthSq()===0)Z9.z=1;if(Z9.normalize(),L8.crossVectors($,Z9),L8.lengthSq()===0){if(Math.abs($.z)===1)Z9.x+=0.0001;else Z9.z+=0.0001;Z9.normalize(),L8.crossVectors($,Z9)}return L8.normalize(),SQ.crossVectors(Z9,L8),Z[0]=L8.x,Z[4]=SQ.x,Z[8]=Z9.x,Z[1]=L8.y,Z[5]=SQ.y,Z[9]=Z9.y,Z[2]=L8.z,Z[6]=SQ.z,Z[10]=Z9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,K=$[0],H=$[4],X=$[8],Y=$[12],U=$[1],G=$[5],E=$[9],N=$[13],q=$[2],F=$[6],R=$[10],D=$[14],O=$[3],V=$[7],B=$[11],I=$[15],_=Z[0],P=Z[4],M=Z[8],z=Z[12],w=Z[1],y=Z[5],j=Z[9],p=Z[13],h=Z[2],b=Z[6],n=Z[10],i=Z[14],x=Z[3],W0=Z[7],s=Z[11],t=Z[15];return W[0]=K*_+H*w+X*h+Y*x,W[4]=K*P+H*y+X*b+Y*W0,W[8]=K*M+H*j+X*n+Y*s,W[12]=K*z+H*p+X*i+Y*t,W[1]=U*_+G*w+E*h+N*x,W[5]=U*P+G*y+E*b+N*W0,W[9]=U*M+G*j+E*n+N*s,W[13]=U*z+G*p+E*i+N*t,W[2]=q*_+F*w+R*h+D*x,W[6]=q*P+F*y+R*b+D*W0,W[10]=q*M+F*j+R*n+D*s,W[14]=q*z+F*p+R*i+D*t,W[3]=O*_+V*w+B*h+I*x,W[7]=O*P+V*y+B*b+I*W0,W[11]=O*M+V*j+B*n+I*s,W[15]=O*z+V*p+B*i+I*t,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],W=J[12],K=J[1],H=J[5],X=J[9],Y=J[13],U=J[2],G=J[6],E=J[10],N=J[14],q=J[3],F=J[7],R=J[11],D=J[15],O=X*N-Y*E,V=H*N-Y*G,B=H*E-X*G,I=K*N-Y*U,_=K*E-X*U,P=K*G-H*U;return Q*(F*O-R*V+D*B)-$*(q*O-R*I+D*_)+Z*(q*V-F*I+D*P)-W*(q*B-F*_+R*P)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],W=J[1],K=J[5],H=J[9],X=J[2],Y=J[6],U=J[10];return Q*(K*U-H*Y)-$*(W*U-H*X)+Z*(W*Y-K*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],H=J[5],X=J[6],Y=J[7],U=J[8],G=J[9],E=J[10],N=J[11],q=J[12],F=J[13],R=J[14],D=J[15],O=Q*H-$*K,V=Q*X-Z*K,B=Q*Y-W*K,I=$*X-Z*H,_=$*Y-W*H,P=Z*Y-W*X,M=U*F-G*q,z=U*R-E*q,w=U*D-N*q,y=G*R-E*F,j=G*D-N*F,p=E*D-N*R,h=O*p-V*j+B*y+I*w-_*z+P*M;if(h===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/h;return J[0]=(H*p-X*j+Y*y)*b,J[1]=(Z*j-$*p-W*y)*b,J[2]=(F*P-R*_+D*I)*b,J[3]=(E*_-G*P-N*I)*b,J[4]=(X*w-K*p-Y*z)*b,J[5]=(Q*p-Z*w+W*z)*b,J[6]=(R*B-q*P-D*V)*b,J[7]=(U*P-E*B+N*V)*b,J[8]=(K*j-H*w+Y*M)*b,J[9]=($*w-Q*j-W*M)*b,J[10]=(q*_-F*B+D*O)*b,J[11]=(G*B-U*_-N*O)*b,J[12]=(H*z-K*y-X*M)*b,J[13]=(Q*y-$*z+Z*M)*b,J[14]=(F*V-q*I-R*O)*b,J[15]=(U*I-G*V+E*O)*b,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=W,Q[1]*=$,Q[5]*=Z,Q[9]*=W,Q[2]*=$,Q[6]*=Z,Q[10]*=W,Q[3]*=$,Q[7]*=Z,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=1-$,K=J.x,H=J.y,X=J.z,Y=W*K,U=W*H;return this.set(Y*K+$,Y*H-Z*X,Y*X+Z*H,0,Y*H+Z*X,U*H+$,U*X-Z*K,0,Y*X-Z*H,U*X+Z*K,W*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,W,K){return this.set(1,$,W,0,J,1,K,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,W=Q._x,K=Q._y,H=Q._z,X=Q._w,Y=W+W,U=K+K,G=H+H,E=W*Y,N=W*U,q=W*G,F=K*U,R=K*G,D=H*G,O=X*Y,V=X*U,B=X*G,I=$.x,_=$.y,P=$.z;return Z[0]=(1-(F+D))*I,Z[1]=(N+B)*I,Z[2]=(q-V)*I,Z[3]=0,Z[4]=(N-B)*_,Z[5]=(1-(E+D))*_,Z[6]=(R+O)*_,Z[7]=0,Z[8]=(q+V)*P,Z[9]=(R-O)*P,Z[10]=(1-(E+F))*P,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let W=this.determinantAffine();if(W===0)return $.set(1,1,1),Q.identity(),this;let K=R7.set(Z[0],Z[1],Z[2]).length(),H=R7.set(Z[4],Z[5],Z[6]).length(),X=R7.set(Z[8],Z[9],Z[10]).length();if(W<0)K=-K;I9.copy(this);let Y=1/K,U=1/H,G=1/X;return I9.elements[0]*=Y,I9.elements[1]*=Y,I9.elements[2]*=Y,I9.elements[4]*=U,I9.elements[5]*=U,I9.elements[6]*=U,I9.elements[8]*=G,I9.elements[9]*=G,I9.elements[10]*=G,Q.setFromRotationMatrix(I9),$.x=K,$.y=H,$.z=X,this}makePerspective(J,Q,$,Z,W,K,H=2000,X=!1){let Y=this.elements,U=2*W/(Q-J),G=2*W/($-Z),E=(Q+J)/(Q-J),N=($+Z)/($-Z),q,F;if(X)q=W/(K-W),F=K*W/(K-W);else if(H===2000)q=-(K+W)/(K-W),F=-2*K*W/(K-W);else if(H===2001)q=-K/(K-W),F=-K*W/(K-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return Y[0]=U,Y[4]=0,Y[8]=E,Y[12]=0,Y[1]=0,Y[5]=G,Y[9]=N,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=q,Y[14]=F,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,Z,W,K,H=2000,X=!1){let Y=this.elements,U=2/(Q-J),G=2/($-Z),E=-(Q+J)/(Q-J),N=-($+Z)/($-Z),q,F;if(X)q=1/(K-W),F=K/(K-W);else if(H===2000)q=-2/(K-W),F=-(K+W)/(K-W);else if(H===2001)q=-1/(K-W),F=-W/(K-W);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return Y[0]=U,Y[4]=0,Y[8]=0,Y[12]=E,Y[1]=0,Y[5]=G,Y[9]=0,Y[13]=N,Y[2]=0,Y[6]=0,Y[10]=q,Y[14]=F,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var R7=new C,I9=new c0,NN=new C(0,0,0),EN=new C(1,1,1),L8=new C,SQ=new C,Z9=new C,aX=new c0,rX=new jJ;class D9{constructor(J=0,Q=0,$=0,Z=D9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,W=Z[0],K=Z[4],H=Z[8],X=Z[1],Y=Z[5],U=Z[9],G=Z[2],E=Z[6],N=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(d0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,N),this._z=Math.atan2(-K,W);else this._x=Math.atan2(E,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-d0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,N),this._z=Math.atan2(X,Y);else this._y=Math.atan2(-G,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(d0(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-G,N),this._z=Math.atan2(-K,Y);else this._y=0,this._z=Math.atan2(X,W);break;case"ZYX":if(this._y=Math.asin(-d0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(E,N),this._z=Math.atan2(X,W);else this._x=0,this._z=Math.atan2(-K,Y);break;case"YZX":if(this._z=Math.asin(d0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,Y),this._y=Math.atan2(-G,W);else this._x=0,this._y=Math.atan2(H,N);break;case"XZY":if(this._z=Math.asin(-d0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(E,Y),this._y=Math.atan2(H,W);else this._x=Math.atan2(-U,N),this._y=0;break;default:O0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return aX.makeRotationFromQuaternion(J),this.setFromRotationMatrix(aX,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return rX.setFromEuler(this),this.setFromQuaternion(rX,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}D9.DEFAULT_ORDER="XYZ";class r7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var qN=0,tX=new C,L7=new jJ,Q8=new c0,jQ=new C,D6=new C,FN=new C,ON=new jJ,eX=new C(1,0,0),JY=new C(0,1,0),QY=new C(0,0,1),$Y={type:"added"},DN={type:"removed"},k7={type:"childadded",child:null},vW={type:"childremoved",child:null},fW=!0,bW=!0;class qJ extends X9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:qN++}),this.uuid=R9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qJ.DEFAULT_UP.clone();let J=new C,Q=new D9,$=new jJ,Z=new C(1,1,1);function W(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(W),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new c0},normalMatrix:{value:new i0}}),this.matrix=new c0,this.matrixWorld=new c0,this.matrixAutoUpdate=fW,this.matrixWorldAutoUpdate=bW,this.matrixWorldNeedsUpdate=!1,this.layers=new r7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return L7.setFromAxisAngle(J,Q),this.quaternion.multiply(L7),this}rotateOnWorldAxis(J,Q){return L7.setFromAxisAngle(J,Q),this.quaternion.premultiply(L7),this}rotateX(J){return this.rotateOnAxis(eX,J)}rotateY(J){return this.rotateOnAxis(JY,J)}rotateZ(J){return this.rotateOnAxis(QY,J)}translateOnAxis(J,Q){return tX.copy(J).applyQuaternion(this.quaternion),this.position.add(tX.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(eX,J)}translateY(J){return this.translateOnAxis(JY,J)}translateZ(J){return this.translateOnAxis(QY,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(Q8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)jQ.copy(J);else jQ.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),D6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Q8.lookAt(D6,jQ,this.up);else Q8.lookAt(jQ,D6,this.up);if(this.quaternion.setFromRotationMatrix(Q8),Z)Q8.extractRotation(Z.matrixWorld),L7.setFromRotationMatrix(Q8),this.quaternion.premultiply(L7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return j0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent($Y),k7.child=J,this.dispatchEvent(k7),k7.child=null;else j0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(DN),vW.child=J,this.dispatchEvent(vW),vW.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),Q8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),Q8.multiply(J.parent.matrixWorld);return J.applyMatrix4(Q8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent($Y),k7.child=J,this.dispatchEvent(k7),k7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let W=0,K=Z.length;W<K;W++)Z[W].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(D6,J,FN),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(D6,ON,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,W=this.matrix.elements;W[12]+=Q-W[0]*Q-W[4]*$-W[8]*Z,W[13]+=$-W[1]*Q-W[5]*$-W[9]*Z,W[14]+=Z-W[2]*Q-W[6]*$-W[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let W=this.children;for(let K=0,H=W.length;K<H;K++)W[K].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((H)=>({...H})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function W(H,X){if(H[X.uuid]===void 0)H[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=W(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let X=H.shapes;if(Array.isArray(X))for(let Y=0,U=X.length;Y<U;Y++){let G=X[Y];W(J.shapes,G)}else W(J.shapes,X)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let X=0,Y=this.material.length;X<Y;X++)H.push(W(J.materials,this.material[X]));Z.material=H}else Z.material=W(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let H=0;H<this.children.length;H++)Z.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let H=0;H<this.animations.length;H++){let X=this.animations[H];Z.animations.push(W(J.animations,X))}}if(Q){let H=K(J.geometries),X=K(J.materials),Y=K(J.textures),U=K(J.images),G=K(J.shapes),E=K(J.skeletons),N=K(J.animations),q=K(J.nodes);if(H.length>0)$.geometries=H;if(X.length>0)$.materials=X;if(Y.length>0)$.textures=Y;if(U.length>0)$.images=U;if(G.length>0)$.shapes=G;if(E.length>0)$.skeletons=E;if(N.length>0)$.animations=N;if(q.length>0)$.nodes=q}return $.object=Z,$;function K(H){let X=[];for(let Y in H){let U=H[Y];delete U.metadata,X.push(U)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gJ('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fW}static set DEFAULT_MATRIX_AUTO_UPDATE(J){gJ('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fW=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gJ('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bW}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){gJ('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bW=J}}qJ.DEFAULT_UP=new C(0,1,0);class K9 extends qJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var MN={type:"move"};class t7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new K9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new K9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new K9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,W=null,K=null,H=this._targetRay,X=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){K=!0;for(let F of J.hand.values()){let R=Q.getJointPose(F,$),D=this._getHandJoint(Y,F);if(R!==null)D.matrix.fromArray(R.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=R.radius;D.visible=R!==null}let U=Y.joints["index-finger-tip"],G=Y.joints["thumb-tip"],E=U.position.distanceTo(G.position),N=0.02,q=0.005;if(Y.inputState.pinching&&E>N+q)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&E<=N-q)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(W=Q.getPose(J.gripSpace,$),W!==null){if(X.matrix.fromArray(W.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,W.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(W.linearVelocity);else X.hasLinearVelocity=!1;if(W.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(W.angularVelocity);else X.hasAngularVelocity=!1;if(X.eventsEnabled)X.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&W!==null)Z=W;if(Z!==null){if(H.matrix.fromArray(Z.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,Z.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(Z.linearVelocity);else H.hasLinearVelocity=!1;if(Z.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(Z.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(MN)}}}if(H!==null)H.visible=Z!==null;if(X!==null)X.visible=W!==null;if(Y!==null)Y.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new K9;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var CG={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},A9={h:0,s:0,l:0},l8={h:0,s:0,l:0};function hW(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class D0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,KJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=KJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,KJ.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=KJ.workingColorSpace){if(J=OH(J,1),Q=d0(Q,0,1),$=d0($,0,1),Q===0)this.r=this.g=this.b=$;else{let W=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-W;this.r=hW(K,W,J+0.3333333333333333),this.g=hW(K,W,J),this.b=hW(K,W,J-0.3333333333333333)}return KJ.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(W){if(W===void 0)return;if(parseFloat(W)<1)O0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,K=Z[1],H=Z[2];switch(K){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(W[4]),this.setRGB(Math.min(100,parseFloat(W[1]))/100,Math.min(100,parseFloat(W[2]))/100,Math.min(100,parseFloat(W[3]))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:O0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=Z[1],K=W.length;if(K===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(W,16),Q);else O0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=CG[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else O0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=Y8(J.r),this.g=Y8(J.g),this.b=Y8(J.b),this}copyLinearToSRGB(J){return this.r=g7(J.r),this.g=g7(J.g),this.b=g7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return KJ.workingToColorSpace(uJ.copy(this),J),Math.round(d0(uJ.r*255,0,255))*65536+Math.round(d0(uJ.g*255,0,255))*256+Math.round(d0(uJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=KJ.workingColorSpace){KJ.workingToColorSpace(uJ.copy(this),Q);let{r:$,g:Z,b:W}=uJ,K=Math.max($,Z,W),H=Math.min($,Z,W),X,Y,U=(H+K)/2;if(H===K)X=0,Y=0;else{let G=K-H;switch(Y=U<=0.5?G/(K+H):G/(2-K-H),K){case $:X=(Z-W)/G+(Z<W?6:0);break;case Z:X=(W-$)/G+2;break;case W:X=($-Z)/G+4;break}X/=6}return J.h=X,J.s=Y,J.l=U,J}getRGB(J,Q=KJ.workingColorSpace){return KJ.workingToColorSpace(uJ.copy(this),Q),J.r=uJ.r,J.g=uJ.g,J.b=uJ.b,J}getStyle(J="srgb"){KJ.workingToColorSpace(uJ.copy(this),J);let{r:Q,g:$,b:Z}=uJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(A9),this.setHSL(A9.h+J,A9.s+Q,A9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(A9),J.getHSL(l8),A9.s===0)A9.h=l8.h;if(l8.s===0)l8.h=A9.h;let $=w6(A9.h,l8.h,Q),Z=w6(A9.s,l8.s,Q),W=w6(A9.l,l8.l,Q);return this.setHSL($,Z,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*$+W[6]*Z,this.g=W[1]*Q+W[4]*$+W[7]*Z,this.b=W[2]*Q+W[5]*$+W[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var uJ=new D0;D0.NAMES=CG;class s6{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new D0(J),this.density=Q}clone(){return new s6(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class i6{constructor(J,Q=1,$=1000){this.isFog=!0,this.name="",this.color=new D0(J),this.near=Q,this.far=$}clone(){return new i6(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class U7 extends qJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new D9,this.environmentIntensity=1,this.environmentRotation=new D9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var _9=new C,$8=new C,xW=new C,Z8=new C,V7=new C,B7=new C,ZY=new C,gW=new C,pW=new C,mW=new C,lW=new NJ,dW=new NJ,uW=new NJ;class q9{constructor(J=new C,Q=new C,$=new C){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),_9.subVectors(J,Q),Z.cross(_9);let W=Z.lengthSq();if(W>0)return Z.multiplyScalar(1/Math.sqrt(W));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,W){_9.subVectors(Z,Q),$8.subVectors($,Q),xW.subVectors(J,Q);let K=_9.dot(_9),H=_9.dot($8),X=_9.dot(xW),Y=$8.dot($8),U=$8.dot(xW),G=K*Y-H*H;if(G===0)return W.set(0,0,0),null;let E=1/G,N=(Y*X-H*U)*E,q=(K*U-H*X)*E;return W.set(1-N-q,q,N)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,Z8)===null)return!1;return Z8.x>=0&&Z8.y>=0&&Z8.x+Z8.y<=1}static getInterpolation(J,Q,$,Z,W,K,H,X){if(this.getBarycoord(J,Q,$,Z,Z8)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(W,Z8.x),X.addScaledVector(K,Z8.y),X.addScaledVector(H,Z8.z),X}static getInterpolatedAttribute(J,Q,$,Z,W,K){return lW.setScalar(0),dW.setScalar(0),uW.setScalar(0),lW.fromBufferAttribute(J,Q),dW.fromBufferAttribute(J,$),uW.fromBufferAttribute(J,Z),K.setScalar(0),K.addScaledVector(lW,W.x),K.addScaledVector(dW,W.y),K.addScaledVector(uW,W.z),K}static isFrontFacing(J,Q,$,Z){return _9.subVectors($,Q),$8.subVectors(J,Q),_9.cross($8).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return _9.subVectors(this.c,this.b),$8.subVectors(this.a,this.b),_9.cross($8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return q9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return q9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,W){return q9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,W)}containsPoint(J){return q9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return q9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,W=this.c,K,H;V7.subVectors(Z,$),B7.subVectors(W,$),gW.subVectors(J,$);let X=V7.dot(gW),Y=B7.dot(gW);if(X<=0&&Y<=0)return Q.copy($);pW.subVectors(J,Z);let U=V7.dot(pW),G=B7.dot(pW);if(U>=0&&G<=U)return Q.copy(Z);let E=X*G-U*Y;if(E<=0&&X>=0&&U<=0&&X-U>0)return K=X/(X-U),Q.copy($).addScaledVector(V7,K);mW.subVectors(J,W);let N=V7.dot(mW),q=B7.dot(mW);if(q>=0&&N<=q)return Q.copy(W);let F=N*Y-X*q;if(F<=0&&Y>=0&&q<=0)return H=Y/(Y-q),Q.copy($).addScaledVector(B7,H);let R=U*q-N*G;if(R<=0&&G-U>=0&&N-q>=0)return ZY.subVectors(W,Z),H=(G-U)/(G-U+(N-q)),Q.copy(Z).addScaledVector(ZY,H);let D=1/(R+F+E);return K=F*D,H=E*D,Q.copy($).addScaledVector(V7,K).addScaledVector(B7,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class xJ{constructor(J=new C(1/0,1/0,1/0),Q=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(P9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(P9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=P9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let W=$.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=W.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,P9);else P9.fromBufferAttribute(W,K);P9.applyMatrix4(J.matrixWorld),this.expandByPoint(P9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();yQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();yQ.copy($.boundingBox)}yQ.applyMatrix4(J.matrixWorld),this.union(yQ)}}let Z=J.children;for(let W=0,K=Z.length;W<K;W++)this.expandByObject(Z[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,P9),P9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(M6),vQ.subVectors(this.max,M6),z7.subVectors(J.a,M6),I7.subVectors(J.b,M6),A7.subVectors(J.c,M6),!cW(RN,z7,I7,A7,vQ))return!1;k8.subVectors(I7,z7),V8.subVectors(A7,I7),d8.subVectors(z7,A7);let Q=[0,-k8.z,k8.y,0,-V8.z,V8.y,0,-d8.z,d8.y,k8.z,0,-k8.x,V8.z,0,-V8.x,d8.z,0,-d8.x,-k8.y,k8.x,0,-V8.y,V8.x,0,-d8.y,d8.x,0];if(!cW(Q,z7,I7,A7,vQ))return!1;return fQ.crossVectors(k8,V8),Q=[fQ.x,fQ.y,fQ.z],cW(Q,z7,I7,A7,vQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,P9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(P9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return W8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),W8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),W8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),W8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),W8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),W8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),W8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),W8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(W8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var W8=[new C,new C,new C,new C,new C,new C,new C,new C],P9=new C,yQ=new xJ,z7=new C,I7=new C,A7=new C,k8=new C,V8=new C,d8=new C,M6=new C,vQ=new C,fQ=new C,u8=new C,RN=[1,0,0,0,1,0,0,0,1];function cW(J,Q,$,Z,W){for(let K=0,H=J.length-3;K<=H;K+=3){u8.fromArray(J,K);let X=W.x*Math.abs(u8.x)+W.y*Math.abs(u8.y)+W.z*Math.abs(u8.z),Y=Q.dot(u8),U=$.dot(u8),G=Z.dot(u8);if(Math.max(-Math.max(Y,U,G),Math.min(Y,U,G))>X)return!1}return!0}var wJ=new C,bQ=new J0,LN=0;class FJ extends X9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:LN++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?TZ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,W=this.itemSize;Z<W;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)bQ.fromBufferAttribute(this,Q),bQ.applyMatrix3(J),this.setXY(Q,bQ.x,bQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)wJ.fromBufferAttribute(this,Q),wJ.applyMatrix3(J),this.setXYZ(Q,wJ.x,wJ.y,wJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)wJ.fromBufferAttribute(this,Q),wJ.applyMatrix4(J),this.setXYZ(Q,wJ.x,wJ.y,wJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)wJ.fromBufferAttribute(this,Q),wJ.applyNormalMatrix(J),this.setXYZ(Q,wJ.x,wJ.y,wJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)wJ.fromBufferAttribute(this,Q),wJ.transformDirection(J),this.setXYZ(Q,wJ.x,wJ.y,wJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):DH(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):MH(J,this.array)}}class VH extends FJ{constructor(J,Q,$){super(new Int8Array(J),Q,$)}}class BH extends FJ{constructor(J,Q,$){super(new Uint8Array(J),Q,$)}}class zH extends FJ{constructor(J,Q,$){super(new Uint8ClampedArray(J),Q,$)}}class IH extends FJ{constructor(J,Q,$){super(new Int16Array(J),Q,$)}}class o6 extends FJ{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class AH extends FJ{constructor(J,Q,$){super(new Int32Array(J),Q,$)}}class a6 extends FJ{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class _H extends FJ{constructor(J,Q,$){if(typeof Float16Array<"u")super(new Float16Array(J),Q,$);else{gJ("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array.");super(new Float32Array(J),Q,$)}this.isFloat16BufferAttribute=!0}}class A0 extends FJ{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var kN=new xJ,R6=new C,nW=new C;class yJ{constructor(J=new C,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else kN.setFromPoints(J).getCenter($);let Z=0;for(let W=0,K=J.length;W<K;W++)Z=Math.max(Z,$.distanceToSquared(J[W]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;R6.subVectors(J,this.center);let Q=R6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(R6,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else nW.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(R6.copy(J.center).add(nW)),this.expandByPoint(R6.copy(J.center).sub(nW));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var VN=0,E9=new c0,sW=new qJ,_7=new C,W9=new xJ,L6=new xJ,m9=new C,hQ=new C,xQ=new C;class o0 extends X9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:VN++}),this.uuid=R9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((n5(J))?a6:o6)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let W=new i0().getNormalMatrix(J);$.applyNormalMatrix(W),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return E9.makeRotationFromQuaternion(J),this.applyMatrix4(E9),this}rotateX(J){return E9.makeRotationX(J),this.applyMatrix4(E9),this}rotateY(J){return E9.makeRotationY(J),this.applyMatrix4(E9),this}rotateZ(J){return E9.makeRotationZ(J),this.applyMatrix4(E9),this}translate(J,Q,$){return E9.makeTranslation(J,Q,$),this.applyMatrix4(E9),this}scale(J,Q,$){return E9.makeScale(J,Q,$),this.applyMatrix4(E9),this}lookAt(J){return sW.lookAt(J),sW.updateMatrix(),this.applyMatrix4(sW.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_7).negate(),this.translate(_7.x,_7.y,_7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,W=J.length;Z<W;Z++){let K=J[Z];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new A0($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let W=J[Z];Q.setXYZ(Z,W.x,W.y,W.z||0)}if(J.length>Q.count)O0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new xJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){j0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let W=Q[$];if(W9.setFromBufferAttribute(W),this.morphTargetsRelative)hQ.addVectors(this.boundingBox.min,W9.min),xQ.addVectors(this.boundingBox.max,W9.max),this.boundingBox.expandByPoint(hQ),this.boundingBox.expandByPoint(xQ);else this.boundingBox.expandByPoint(W9.min),this.boundingBox.expandByPoint(W9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))j0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new yJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){j0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(J){let $=this.boundingSphere.center;if(W9.setFromBufferAttribute(J),Q)for(let W=0,K=Q.length;W<K;W++){let H=Q[W];if(L6.setFromBufferAttribute(H),this.morphTargetsRelative)hQ.addVectors(W9.min,L6.min),xQ.addVectors(W9.max,L6.max),W9.expandByPoint(hQ),W9.expandByPoint(xQ);else W9.expandByPoint(L6.min),W9.expandByPoint(L6.max)}W9.getCenter($);let Z=0;for(let W=0,K=J.count;W<K;W++)m9.fromBufferAttribute(J,W),Z=Math.max(Z,$.distanceToSquared(m9));if(Q)for(let W=0,K=Q.length;W<K;W++){let H=Q[W],X=this.morphTargetsRelative;for(let Y=0,U=H.count;Y<U;Y++){if(m9.fromBufferAttribute(H,Y),X)_7.fromBufferAttribute(J,Y),m9.add(_7);Z=Math.max(Z,$.distanceToSquared(m9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))j0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){j0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:W}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new FJ(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let H=[],X=[],Y=new Uint8Array($.count);for(let z=0;z<$.count;z++)H[z]=new C,X[z]=new C;let U=new C,G=new C,E=new C,N=new J0,q=new J0,F=new J0,R=new C,D=new C;function O(z,w,y){Y[z]=Y[w]=Y[y]=1,U.fromBufferAttribute($,z),G.fromBufferAttribute($,w),E.fromBufferAttribute($,y),N.fromBufferAttribute(W,z),q.fromBufferAttribute(W,w),F.fromBufferAttribute(W,y),G.sub(U),E.sub(U),q.sub(N),F.sub(N);let j=1/(q.x*F.y-F.x*q.y);if(!isFinite(j))return;R.copy(G).multiplyScalar(F.y).addScaledVector(E,-q.y).multiplyScalar(j),D.copy(E).multiplyScalar(q.x).addScaledVector(G,-F.x).multiplyScalar(j),H[z].add(R),H[w].add(R),H[y].add(R),X[z].add(D),X[w].add(D),X[y].add(D)}let V=this.groups;if(V.length===0)V=[{start:0,count:J.count}];for(let z=0,w=V.length;z<w;++z){let y=V[z],j=y.start,p=y.count;for(let h=j,b=Math.min(J.count,j+p);h<b;h+=3)O(J.getX(h+0),J.getX(h+1),J.getX(h+2))}let B=new C,I=new C,_=new C,P=new C;function M(z){_.fromBufferAttribute(Z,z),P.copy(_);let w=H[z];if(B.copy(w),B.sub(_.multiplyScalar(_.dot(w))).normalize(),B.lengthSq()===0){if(Math.abs(P.x)<0.9)B.set(1,0,0);else B.set(0,1,0);B.crossVectors(P,B).normalize()}I.crossVectors(P,w);let j=I.dot(X[z])<0?-1:1;K.setXYZW(z,B.x,B.y,B.z,j)}for(let z=0,w=$.count;z<w;++z)if(Y[z])M(z);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new FJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let E=0,N=$.count;E<N;E++)$.setXYZ(E,0,0,0);let Z=new C,W=new C,K=new C,H=new C,X=new C,Y=new C,U=new C,G=new C;if(J)for(let E=0,N=J.count;E<N;E+=3){let q=J.getX(E+0),F=J.getX(E+1),R=J.getX(E+2);Z.fromBufferAttribute(Q,q),W.fromBufferAttribute(Q,F),K.fromBufferAttribute(Q,R),U.subVectors(K,W),G.subVectors(Z,W),U.cross(G),H.fromBufferAttribute($,q),X.fromBufferAttribute($,F),Y.fromBufferAttribute($,R),H.add(U),X.add(U),Y.add(U),$.setXYZ(q,H.x,H.y,H.z),$.setXYZ(F,X.x,X.y,X.z),$.setXYZ(R,Y.x,Y.y,Y.z)}else for(let E=0,N=Q.count;E<N;E+=3)Z.fromBufferAttribute(Q,E+0),W.fromBufferAttribute(Q,E+1),K.fromBufferAttribute(Q,E+2),U.subVectors(K,W),G.subVectors(Z,W),U.cross(G),$.setXYZ(E+0,U.x,U.y,U.z),$.setXYZ(E+1,U.x,U.y,U.z),$.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)m9.fromBufferAttribute(J,Q),m9.normalize(),J.setXYZ(Q,m9.x,m9.y,m9.z)}toNonIndexed(){function J(H,X){let{array:Y,itemSize:U,normalized:G}=H,E=new Y.constructor(X.length*U),N=0,q=0;for(let F=0,R=X.length;F<R;F++){if(H.isInterleavedBufferAttribute)N=X[F]*H.data.stride+H.offset;else N=X[F]*U;for(let D=0;D<U;D++)E[q++]=Y[N++]}return new FJ(E,U,G)}if(this.index===null)return O0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new o0,$=this.index.array,Z=this.attributes;for(let H in Z){let X=Z[H],Y=J(X,$);Q.setAttribute(H,Y)}let W=this.morphAttributes;for(let H in W){let X=[],Y=W[H];for(let U=0,G=Y.length;U<G;U++){let E=Y[U],N=J(E,$);X.push(N)}Q.morphAttributes[H]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,X=K.length;H<X;H++){let Y=K[H];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let X=this.parameters;for(let Y in X)if(X[Y]!==void 0)J[Y]=X[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let Y=$[X];J.data.attributes[X]=Y.toJSON(J.data)}let Z={},W=!1;for(let X in this.morphAttributes){let Y=this.morphAttributes[X],U=[];for(let G=0,E=Y.length;G<E;G++){let N=Y[G];U.push(N.toJSON(J.data))}if(U.length>0)Z[X]=U,W=!0}if(W)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let Y in Z){let U=Z[Y];this.setAttribute(Y,U.clone(Q))}let W=J.morphAttributes;for(let Y in W){let U=[],G=W[Y];for(let E=0,N=G.length;E<N;E++)U.push(G[E].clone(Q));this.morphAttributes[Y]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let Y=0,U=K.length;Y<U;Y++){let G=K[Y];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class e7{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=R9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let Z=0,W=this.stride;Z<W;Z++)this.array[J+Z]=Q.array[$+Z];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=WY(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),Z=new this.constructor($,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=WY(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function WY(J){if(J.buffer._uuid===void 0)J.buffer._uuid=R9();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var aJ=new C;class A8{constructor(J,Q,$,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=Z,this._normalizationScale=J!==void 0?TZ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)aJ.fromBufferAttribute(this,Q),aJ.applyMatrix4(J),this.setXYZ(Q,aJ.x,aJ.y,aJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)aJ.fromBufferAttribute(this,Q),aJ.applyNormalMatrix(J),this.setXYZ(Q,aJ.x,aJ.y,aJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)aJ.fromBufferAttribute(this,Q),aJ.transformDirection(J),this.setXYZ(Q,aJ.x,aJ.y,aJ.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this}setXYZW(J,Q,$,Z,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this.data.array[J+3]=W,this}clone(J){if(J===void 0){m7("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[Z+W])}return new FJ(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new A8(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){m7("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[Z+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):DH(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):MH(J,this.data.array)}}var iW=new C,BN=new C,zN=new i0;class C9{constructor(J=new C(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=iW.subVectors($,Q).cross(BN.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(iW),W=this.normal.dot(Z);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/W;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(Z,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||zN.getNormalMatrix(J),Z=this.coplanarPoint(iW).applyMatrix4(J),W=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var IN=0;class vJ extends X9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:IN++}),this.uuid=R9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new D0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){O0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){O0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((W)=>W.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(W){let K=[];for(let H in W){let X=W[H];delete X.metadata,K.push(X)}return K}if(Q){let W=Z(J.textures),K=Z(J.images);if(W.length>0)$.textures=W;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new D0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new C9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new J0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new J0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=Array(Z);for(let W=0;W!==Z;++W)$[W]=Q[W].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class r6 extends vJ{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new D0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var P7,k6=new C,C7=new C,w7=new C,T7=new J0,V6=new J0,wG=new c0,gQ=new C,B6=new C,pQ=new C,KY=new J0,oW=new J0,HY=new J0;class jZ extends qJ{constructor(J=new r6){super();if(this.isSprite=!0,this.type="Sprite",P7===void 0){P7=new o0;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new e7(Q,5);P7.setIndex([0,1,2,0,2,3]),P7.setAttribute("position",new A8($,3,0,!1)),P7.setAttribute("uv",new A8($,2,3,!1))}this.geometry=P7,this.material=J,this.center=new J0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)j0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(C7.setFromMatrixScale(this.matrixWorld),wG.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),w7.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)C7.multiplyScalar(-w7.z);let $=this.material.rotation,Z,W;if($!==0)W=Math.cos($),Z=Math.sin($);let K=this.center;mQ(gQ.set(-0.5,-0.5,0),w7,K,C7,Z,W),mQ(B6.set(0.5,-0.5,0),w7,K,C7,Z,W),mQ(pQ.set(0.5,0.5,0),w7,K,C7,Z,W),KY.set(0,0),oW.set(1,0),HY.set(1,1);let H=J.ray.intersectTriangle(gQ,B6,pQ,!1,k6);if(H===null){if(mQ(B6.set(-0.5,0.5,0),w7,K,C7,Z,W),oW.set(0,1),H=J.ray.intersectTriangle(gQ,pQ,B6,!1,k6),H===null)return}let X=J.ray.origin.distanceTo(k6);if(X<J.near||X>J.far)return;Q.push({distance:X,point:k6.clone(),uv:q9.getInterpolation(k6,gQ,B6,pQ,KY,oW,HY,new J0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function mQ(J,Q,$,Z,W,K){if(T7.subVectors(J,$).addScalar(0.5).multiply(Z),W!==void 0)V6.x=K*T7.x-W*T7.y,V6.y=W*T7.x+K*T7.y;else V6.copy(T7);J.copy(Q),J.x+=V6.x,J.y+=V6.y,J.applyMatrix4(wG)}var lQ=new C,XY=new C;class yZ extends qJ{constructor(){super();this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(J){super.copy(J,!1);let Q=J.levels;for(let $=0,Z=Q.length;$<Z;$++){let W=Q[$];this.addLevel(W.object.clone(),W.distance,W.hysteresis)}return this.autoUpdate=J.autoUpdate,this.transition=J.transition,this}addLevel(J,Q=0,$=0){Q=Math.abs(Q);let Z=this.levels,W;for(W=0;W<Z.length;W++)if(Q<Z[W].distance)break;return Z.splice(W,0,{distance:Q,hysteresis:$,object:J}),this.add(J),this}removeLevel(J){let Q=this.levels;for(let $=0;$<Q.length;$++)if(Q[$].distance===J){let Z=Q.splice($,1);return this.remove(Z[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(J){let Q=this.levels;if(Q.length>0){let $,Z;for($=1,Z=Q.length;$<Z;$++){let W=Q[$].distance;if(Q[$].object.visible&&this.transition===!1)W-=W*Q[$].hysteresis;if(J<W)break}return Q[$-1].object}return null}raycast(J,Q){if(this.levels.length>0){lQ.setFromMatrixPosition(this.matrixWorld);let Z=J.ray.origin.distanceTo(lQ);this.getObjectForDistance(Z).raycast(J,Q)}}update(J){let Q=this.levels;if(Q.length>1){lQ.setFromMatrixPosition(J.matrixWorld),XY.setFromMatrixPosition(this.matrixWorld);let $=lQ.distanceTo(XY)/J.zoom;Q[0].object.visible=!0;let Z,W;for(Z=1,W=Q.length;Z<W;Z++){let K=Q[Z].distance;if(Q[Z].object.visible&&this.transition===!1)K-=K*Q[Z].hysteresis;if($>=K)Q[Z-1].object.visible=!1,Q[Z].object.visible=!0;else break}if(this._currentLevel=Z-1,this._transitionProgress=0,this.transition===!0&&Z<W&&Q[Z].hysteresis>0){let K=Q[Z].distance,H=K*(1-Math.min(Q[Z].hysteresis,1));if($>H)Q[Z].object.visible=!0,this._transitionProgress=($-H)/(K-H),Z++}for(;Z<W;Z++)Q[Z].object.visible=!1}}toJSON(J){let Q=super.toJSON(J);Q.object.autoUpdate=this.autoUpdate,Q.object.transition=this.transition,Q.object.levels=[];let $=this.levels;for(let Z=0,W=$.length;Z<W;Z++){let K=$[Z];Q.object.levels.push({object:K.object.uuid,distance:K.distance,hysteresis:K.hysteresis})}return Q}}var K8=new C,aW=new C,dQ=new C,uQ=new C;class v8{constructor(J=new C,Q=new C(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,K8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=K8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return K8.copy(this.origin).addScaledVector(this.direction,Q),K8.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){aW.copy(J).add(Q).multiplyScalar(0.5),dQ.copy(Q).sub(J).normalize(),uQ.copy(this.origin).sub(aW);let W=J.distanceTo(Q)*0.5,K=-this.direction.dot(dQ),H=uQ.dot(this.direction),X=-uQ.dot(dQ),Y=uQ.lengthSq(),U=Math.abs(1-K*K),G,E,N,q;if(U>0)if(G=K*X-H,E=K*H-X,q=W*U,G>=0)if(E>=-q)if(E<=q){let F=1/U;G*=F,E*=F,N=G*(G+K*E+2*H)+E*(K*G+E+2*X)+Y}else E=W,G=Math.max(0,-(K*E+H)),N=-G*G+E*(E+2*X)+Y;else E=-W,G=Math.max(0,-(K*E+H)),N=-G*G+E*(E+2*X)+Y;else if(E<=-q)G=Math.max(0,-(-K*W+H)),E=G>0?-W:Math.min(Math.max(-W,-X),W),N=-G*G+E*(E+2*X)+Y;else if(E<=q)G=0,E=Math.min(Math.max(-W,-X),W),N=E*(E+2*X)+Y;else G=Math.max(0,-(K*W+H)),E=G>0?W:Math.min(Math.max(-W,-X),W),N=-G*G+E*(E+2*X)+Y;else E=K>0?-W:W,G=Math.max(0,-(K*E+H)),N=-G*G+E*(E+2*X)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(Z)Z.copy(aW).addScaledVector(dQ,E);return N}intersectSphere(J,Q){if(J.radius<0)return null;K8.subVectors(J.center,this.origin);let $=K8.dot(this.direction),Z=K8.dot(K8)-$*$,W=J.radius*J.radius;if(Z>W)return null;let K=Math.sqrt(W-Z),H=$-K,X=$+K;if(X<0)return null;if(H<0)return this.at(X,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,W,K,H,X,Y=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,E=this.origin;if(Y>=0)$=(J.min.x-E.x)*Y,Z=(J.max.x-E.x)*Y;else $=(J.max.x-E.x)*Y,Z=(J.min.x-E.x)*Y;if(U>=0)W=(J.min.y-E.y)*U,K=(J.max.y-E.y)*U;else W=(J.max.y-E.y)*U,K=(J.min.y-E.y)*U;if($>K||W>Z)return null;if(W>$||isNaN($))$=W;if(K<Z||isNaN(Z))Z=K;if(G>=0)H=(J.min.z-E.z)*G,X=(J.max.z-E.z)*G;else H=(J.max.z-E.z)*G,X=(J.min.z-E.z)*G;if($>X||H>Z)return null;if(H>$||$!==$)$=H;if(X<Z||Z!==Z)Z=X;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,K8)!==null}intersectTriangle(J,Q,$,Z,W){let K=this.origin,H=this.direction,X=H.x,Y=H.y,U=H.z,G=J.x-K.x,E=J.y-K.y,N=J.z-K.z,q=Q.x-K.x,F=Q.y-K.y,R=Q.z-K.z,D=$.x-K.x,O=$.y-K.y,V=$.z-K.z,B=Math.abs(X),I=Math.abs(Y),_=Math.abs(U),P,M,z,w,y,j,p,h,b,n,i,x;if(B>=I&&B>=_)if(z=X,j=G,b=q,x=D,X>=0)P=Y,M=U,w=E,y=N,p=F,h=R,n=O,i=V;else P=U,M=Y,w=N,y=E,p=R,h=F,n=V,i=O;else if(I>=_)if(z=Y,j=E,b=F,x=O,Y>=0)P=U,M=X,w=N,y=G,p=R,h=q,n=V,i=D;else P=X,M=U,w=G,y=N,p=q,h=R,n=D,i=V;else if(z=U,j=N,b=R,x=V,U>=0)P=X,M=Y,w=G,y=E,p=q,h=F,n=D,i=O;else P=Y,M=X,w=E,y=G,p=F,h=q,n=O,i=D;if(z===0)return null;let W0=P/z,s=M/z,t=1/z,P0=w-W0*j,R0=y-s*j,e=p-W0*b,X0=h-s*b,w0=n-W0*x,h0=i-s*x,x0=w0*X0-h0*e,B0=P0*h0-R0*w0,t0=e*R0-X0*P0;if(Z){if(x0<0||B0<0||t0<0)return null}else if((x0<0||B0<0||t0<0)&&(x0>0||B0>0||t0>0))return null;let e0=x0+B0+t0;if(e0===0)return null;let m0=t*(x0*j+B0*b+t0*x);if(e0>0?m0<0:m0>0)return null;return this.at(m0/e0,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Y9 extends vJ{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new D0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new D9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var YY=new c0,c8=new v8,cQ=new yJ,UY=new C,nQ=new C,sQ=new C,iQ=new C,GY=new C,NY=new C,EY=new C,oQ=new J0,aQ=new J0,rQ=new J0,rW=new NJ,tQ=new NJ,qY=new C,eQ=new C;class VJ extends qJ{constructor(J=new o0,Q=new Y9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=Z.length;W<K;W++){let H=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=W}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,W=Z.attributes[J],K=Z.morphAttributes[J],H=Z.morphTargetsRelative;$.fromBufferAttribute(W,Q);let X=this.morphTargetInfluences;if(K&&X){tQ.setScalar(0);for(let Y=0,U=K.length;Y<U;Y++){let G=X[Y];if(G===0)continue;if(rW.fromBufferAttribute(K[Y],Q),H)tQ.addScaledVector(rW,G);else tQ.addScaledVector(rW.sub($),G)}$.add(tQ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,W=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(cQ.copy($.boundingSphere),cQ.applyMatrix4(W),c8.copy(J.ray).recast(J.near),cQ.containsPoint(c8.origin)===!1){if(c8.intersectSphere(cQ,UY)===null)return;if(c8.origin.distanceToSquared(UY)>(J.far-J.near)**2)return}if(YY.copy(W).invert(),c8.copy(J.ray).applyMatrix4(YY),$.boundingBox!==null){if(c8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,c8)}_computeIntersections(J,Q,$){let Z,W=this.geometry,K=this.material,H=W.index,X=W.attributes.position,Y=W.attributes.uv,U=W.attributes.uv1,G=W.attributes.normal,E=W.groups,N=W.drawRange;if(H!==null)if(Array.isArray(K))for(let q=0,F=E.length;q<F;q++){let R=E[q],D=K[R.materialIndex],O=Math.max(R.start,N.start),V=Math.min(H.count,Math.min(R.start+R.count,N.start+N.count));for(let B=O,I=V;B<I;B+=3){let _=H.getX(B),P=H.getX(B+1),M=H.getX(B+2);if(Z=J$(this,D,J,$,Y,U,G,_,P,M),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let q=Math.max(0,N.start),F=Math.min(H.count,N.start+N.count);for(let R=q,D=F;R<D;R+=3){let O=H.getX(R),V=H.getX(R+1),B=H.getX(R+2);if(Z=J$(this,K,J,$,Y,U,G,O,V,B),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}else if(X!==void 0)if(Array.isArray(K))for(let q=0,F=E.length;q<F;q++){let R=E[q],D=K[R.materialIndex],O=Math.max(R.start,N.start),V=Math.min(X.count,Math.min(R.start+R.count,N.start+N.count));for(let B=O,I=V;B<I;B+=3){let _=B,P=B+1,M=B+2;if(Z=J$(this,D,J,$,Y,U,G,_,P,M),Z)Z.faceIndex=Math.floor(B/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let q=Math.max(0,N.start),F=Math.min(X.count,N.start+N.count);for(let R=q,D=F;R<D;R+=3){let O=R,V=R+1,B=R+2;if(Z=J$(this,K,J,$,Y,U,G,O,V,B),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}}}function AN(J,Q,$,Z,W,K,H,X){let Y;if(Q.side===1)Y=Z.intersectTriangle(H,K,W,!0,X);else Y=Z.intersectTriangle(W,K,H,Q.side===0,X);if(Y===null)return null;eQ.copy(X),eQ.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(eQ);if(U<$.near||U>$.far)return null;return{distance:U,point:eQ.clone(),object:J}}function J$(J,Q,$,Z,W,K,H,X,Y,U){J.getVertexAttribute("position",X,nQ),J.getVertexAttribute("position",Y,sQ),J.getVertexAttribute("position",U,iQ);let G=AN(J,Q,$,Z,nQ,sQ,iQ,qY);if(G){let E=new C;if(q9.getBarycoord(qY,nQ,sQ,iQ,E),W)J.getVertexAttribute("uv",X,oQ),J.getVertexAttribute("uv",Y,aQ),J.getVertexAttribute("uv",U,rQ),G.uv=new J0().addScaledVector(oQ,E.x).addScaledVector(aQ,E.y).addScaledVector(rQ,E.z);if(K)J.getVertexAttribute("uv1",X,oQ),J.getVertexAttribute("uv1",Y,aQ),J.getVertexAttribute("uv1",U,rQ),G.uv1=new J0().addScaledVector(oQ,E.x).addScaledVector(aQ,E.y).addScaledVector(rQ,E.z);if(H){if(J.getVertexAttribute("normal",X,GY),J.getVertexAttribute("normal",Y,NY),J.getVertexAttribute("normal",U,EY),G.normal=new C().addScaledVector(GY,E.x).addScaledVector(NY,E.y).addScaledVector(EY,E.z),G.normal.dot(Z.direction)>0)G.normal.multiplyScalar(-1)}let N={a:X,b:Y,c:U,normal:new C,materialIndex:0};q9.getNormal(nQ,sQ,iQ,N.normal),G.face=N,G.barycoord=E}return G}var z6=new NJ,FY=new NJ,OY=new NJ,DY=new NJ,I6=new NJ,Q$=new C,tW=new yJ,MY=new c0,eW=new v8;class vZ extends VJ{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new c0,this.bindMatrixInverse=new c0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new xJ;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,Q$),this.boundingBox.expandByPoint(Q$)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new yJ;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,Q$),this.boundingSphere.expandByPoint(Q$)}copy(J,Q){return super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}raycast(J,Q){let $=this.material,Z=this.matrixWorld;if($===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(tW.copy(this.boundingSphere),tW.applyMatrix4(Z),J.ray.intersectsSphere(tW)===!1)return;if(MY.copy(Z).invert(),eW.copy(J.ray).applyMatrix4(MY),this.boundingBox!==null){if(eW.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,eW)}getVertexAttribute(J,Q,$){if(super.getVertexAttribute(J,Q,$),J==="position")this.applyBoneTransform(Q,$);else if(J==="normal"||J==="tangent")I6.set($.x,$.y,$.z,0),this.applyBoneTransform(Q,I6),$.x=I6.x,$.y=I6.y,$.z=I6.z;return $}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new NJ,Q=this.geometry.attributes.skinWeight;for(let $=0,Z=Q.count;$<Z;$++){J.fromBufferAttribute(Q,$);let W=1/J.manhattanLength();if(W!==1/0)J.multiplyScalar(W);else J.set(1,0,0,0);Q.setXYZW($,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else O0("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let $=this.skeleton,Z=this.geometry;if(FY.fromBufferAttribute(Z.attributes.skinIndex,J),OY.fromBufferAttribute(Z.attributes.skinWeight,J),Q.isVector4)z6.copy(Q),Q.set(0,0,0,0);else z6.set(Q.x,Q.y,Q.z,1),Q.set(0,0,0);z6.applyMatrix4(this.bindMatrix);for(let W=0;W<4;W++){let K=OY.getComponent(W);if(K!==0){let H=FY.getComponent(W);DY.copy(z6).applyMatrix4($.boneInverses[H]).applyMatrix4($.bones[H].matrixWorld),Q.addScaledVector(DY,K)}}if(Q.isVector4)Q.w=z6.w;return Q.applyMatrix4(this.bindMatrixInverse)}}class t6 extends qJ{constructor(){super();this.isBone=!0,this.type="Bone"}}class J9 extends kJ{constructor(J=null,Q=1,$=1,Z,W,K,H,X,Y=1003,U=1003,G,E){super(null,K,H,X,Y,U,Z,W,G,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var RY=new c0,_N=new c0;class e6{constructor(J=[],Q=[]){this.uuid=R9(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){O0("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let $=0,Z=this.bones.length;$<Z;$++)this.boneInverses.push(new c0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let $=new c0;if(this.bones[J])$.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push($)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($)$.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($){if($.parent&&$.parent.isBone)$.matrix.copy($.parent.matrixWorld).invert(),$.matrix.multiply($.matrixWorld);else $.matrix.copy($.matrixWorld);$.matrix.decompose($.position,$.quaternion,$.scale)}}}update(){let J=this.bones,Q=this.boneInverses,$=this.boneMatrices,Z=this.boneTexture;for(let W=0,K=J.length;W<K;W++){let H=J[W]?J[W].matrixWorld:_N;RY.multiplyMatrices(H,Q[W]),RY.toArray($,W*16)}if(Z!==null)Z.needsUpdate=!0}clone(){return new e6(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let $=new J9(Q,J,J,1023,1015);return $.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=$,this}getBoneByName(J){for(let Q=0,$=this.bones.length;Q<$;Q++){let Z=this.bones[Q];if(Z.name===J)return Z}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let $=0,Z=J.bones.length;$<Z;$++){let W=J.bones[$],K=Q[W];if(K===void 0)O0("Skeleton: No bone found with UUID:",W),K=new t6;this.bones.push(K),this.boneInverses.push(new c0().fromArray(J.boneInverses[$]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,$=this.boneInverses;for(let Z=0,W=Q.length;Z<W;Z++){let K=Q[Z];J.bones.push(K.uuid);let H=$[Z];J.boneInverses.push(H.toArray())}return J}}class _8 extends FJ{constructor(J,Q,$,Z=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var S7=new c0,LY=new c0,$$=[],kY=new xJ,PN=new c0,A6=new VJ,_6=new yJ;class J6 extends VJ{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new _8(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<$;Z++)this.setMatrixAt(Z,PN)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new xJ;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,S7),kY.copy(J.boundingBox).applyMatrix4(S7),this.boundingBox.union(kY)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new yJ;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,S7),_6.copy(J.boundingSphere).applyMatrix4(S7),this.boundingSphere.union(_6)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=this.morphTexture.source.data.data,W=$.length+1,K=J*W+1;for(let H=0;H<$.length;H++)$[H]=Z[K+H]}raycast(J,Q){let $=this.matrixWorld,Z=this.count;if(A6.geometry=this.geometry,A6.material=this.material,A6.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(_6.copy(this.boundingSphere),_6.applyMatrix4($),J.ray.intersectsSphere(_6)===!1)return;for(let W=0;W<Z;W++){this.getMatrixAt(W,S7),LY.multiplyMatrices($,S7),A6.matrixWorld=LY,A6.raycast(J,$$);for(let K=0,H=$$.length;K<H;K++){let X=$$[K];X.instanceId=W,X.object=this,Q.push(X)}$$.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new _8(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=$.length+1;if(this.morphTexture===null)this.morphTexture=new J9(new Float32Array(Z*this.count),Z,this.count,1028,1015);let W=this.morphTexture.source.data.data,K=0;for(let Y=0;Y<$.length;Y++)K+=$[Y];let H=this.geometry.morphTargetsRelative?1:1-K,X=Z*J;return W[X]=H,W.set($,X+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var n8=new yJ,CN=new J0(0.5,0.5),Z$=new C;class U8{constructor(J=new C9,Q=new C9,$=new C9,Z=new C9,W=new C9,K=new C9){this.planes=[J,Q,$,Z,W,K]}set(J,Q,$,Z,W,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(Z),H[4].copy(W),H[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,W=J.elements,K=W[0],H=W[1],X=W[2],Y=W[3],U=W[4],G=W[5],E=W[6],N=W[7],q=W[8],F=W[9],R=W[10],D=W[11],O=W[12],V=W[13],B=W[14],I=W[15];if(Z[0].setComponents(Y-K,N-U,D-q,I-O).normalize(),Z[1].setComponents(Y+K,N+U,D+q,I+O).normalize(),Z[2].setComponents(Y+H,N+G,D+F,I+V).normalize(),Z[3].setComponents(Y-H,N-G,D-F,I-V).normalize(),$)Z[4].setComponents(X,E,R,B).normalize(),Z[5].setComponents(Y-X,N-E,D-R,I-B).normalize();else if(Z[4].setComponents(Y-X,N-E,D-R,I-B).normalize(),Q===2000)Z[5].setComponents(Y+X,N+E,D+R,I+B).normalize();else if(Q===2001)Z[5].setComponents(X,E,R,B).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();n8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();n8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(n8)}intersectsSprite(J){n8.center.set(0,0,0);let Q=CN.distanceTo(J.center);return n8.radius=0.7071067811865476+Q,n8.applyMatrix4(J.matrixWorld),this.intersectsSphere(n8)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let W=0;W<6;W++)if(Q[W].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(Z$.x=Z.normal.x>0?J.max.x:J.min.x,Z$.y=Z.normal.y>0?J.max.y:J.min.y,Z$.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(Z$)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var VY=new c0;class Q6{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let W=Q[Z];if(VY.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$[Z]===void 0)$[Z]=new U8;$[Z].setFromProjectionMatrix(VY,W.coordinateSystem,W.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new U8;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new Q6().copy(this)}}function wN(J,Q){return J-Q}function TN(J,Q){return J.z-Q.z}function SN(J,Q){return Q.z-J.z}class TG{constructor(){this.index=0,this.pool=[],this.list=[]}push(J,Q,$,Z){let W=this.pool,K=this.list;if(this.index>=W.length)W.push({start:-1,count:-1,z:-1,index:-1});let H=W[this.index];K.push(H),this.index++,H.start=J,H.count=Q,H.z=$,H.index=Z}reset(){this.list.length=0,this.index=0}}var eJ=new c0,jN=new D0(1,1,1),yN=new U8,vN=new Q6,W$=new xJ,l9=new yJ,JK=new C,BY=new C,zY=new C,fN=new C,QK=new TG,cJ=new VJ,K$=[];function bN(J,Q,$=0){let Z=Q.itemSize;if(J.isInterleavedBufferAttribute||J.array.constructor!==Q.array.constructor){let W=J.count;for(let K=0;K<W;K++)for(let H=0;H<Z;H++)Q.setComponent(K+$,H,J.getComponent(K,H))}else Q.array.set(J.array,$*Z);Q.needsUpdate=!0}function d9(J,Q){if(J.constructor!==Q.constructor){let $=Math.min(J.length,Q.length);for(let Z=0;Z<$;Z++)Q[Z]=J[Z]}else{let $=Math.min(J.length,Q.length);Q.set(new J.constructor(J.buffer,0,$))}}class fZ extends VJ{constructor(J,Q,$=Q*2,Z){super(new o0,Z);this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=J,this._maxVertexCount=Q,this._maxIndexCount=$,this._multiDrawCounts=new Int32Array(J),this._multiDrawStarts=new Int32Array(J),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(J),this._mergedDrawStarts=new Int32Array(J),this._mergedDrawInstanceCounts=new Int32Array(J),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(J){if(J===0)return this._indirectTexture;let Q=this._indirectTextures,$=Q[J-1];if($===void 0)$=this._createIndirectTexture(),Q[J-1]=$;return $}_createIndirectTexture(){let J=Math.sqrt(this._maxInstanceCount);J=Math.ceil(J);let Q=new Uint32Array(J*J);return new J9(Q,J,J,1029,1014)}_initMatricesTexture(){let J=Math.sqrt(this._maxInstanceCount*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4),$=new J9(Q,J,J,1023,1015);this._matricesTexture=$}_initColorsTexture(){let J=Math.sqrt(this._maxInstanceCount);J=Math.ceil(J);let Q=new Float32Array(J*J*4).fill(1),$=new J9(Q,J,J,1023,1015);$.colorSpace=KJ.workingColorSpace,this._colorsTexture=$}_initializeGeometry(J){let Q=this.geometry,$=this._maxVertexCount,Z=this._maxIndexCount;if(this._geometryInitialized===!1){for(let W in J.attributes){let K=J.getAttribute(W),{array:H,itemSize:X,normalized:Y}=K,U=new H.constructor($*X),G=new FJ(U,X,Y);Q.setAttribute(W,G)}if(J.getIndex()!==null){let W=$>65535?new Uint32Array(Z):new Uint16Array(Z);Q.setIndex(new FJ(W,1))}this._geometryInitialized=!0}}_validateGeometry(J){let Q=this.geometry;if(Boolean(J.getIndex())!==Boolean(Q.getIndex()))throw Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let $ in Q.attributes){if(!J.hasAttribute($))throw Error(`THREE.BatchedMesh: Added geometry missing "${$}". All geometries must have consistent attributes.`);let Z=J.getAttribute($),W=Q.getAttribute($);if(Z.itemSize!==W.itemSize||Z.normalized!==W.normalized)throw Error(`THREE.BatchedMesh: Added geometry attribute "${$}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(J){let Q=this._instanceInfo;if(J<0||J>=Q.length||Q[J].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${J}. Instance is either out of range or has been deleted.`)}validateGeometryId(J){let Q=this._geometryInfo;if(J<0||J>=Q.length||Q[J].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${J}. Geometry is either out of range or has been deleted.`)}setCustomSort(J){return this.customSort=J,this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new xJ;let J=this.boundingBox,Q=this._instanceInfo;J.makeEmpty();for(let $=0,Z=Q.length;$<Z;$++){if(Q[$].active===!1)continue;let W=Q[$].geometryIndex;this.getMatrixAt($,eJ),this.getBoundingBoxAt(W,W$).applyMatrix4(eJ),J.union(W$)}}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new yJ;let J=this.boundingSphere,Q=this._instanceInfo;J.makeEmpty();for(let $=0,Z=Q.length;$<Z;$++){if(Q[$].active===!1)continue;let W=Q[$].geometryIndex;this.getMatrixAt($,eJ),this.getBoundingSphereAt(W,l9).applyMatrix4(eJ),J.union(l9)}}addInstance(J){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error("THREE.BatchedMesh: Maximum item count reached.");let $={visible:!0,active:!0,geometryIndex:J},Z=null;if(this._availableInstanceIds.length>0)Z=uX(this._availableInstanceIds),this._instanceInfo[Z]=$;else Z=this._instanceInfo.length,this._instanceInfo.push($);let W=this._matricesTexture;eJ.identity().toArray(W.image.data,Z*16),W.needsUpdate=!0;let K=this._colorsTexture;if(K)jN.toArray(K.image.data,Z*4),K.needsUpdate=!0;return this._visibilityChanged=!0,Z}addGeometry(J,Q=-1,$=-1){this._initializeGeometry(J),this._validateGeometry(J);let Z={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},W=this._geometryInfo;Z.vertexStart=this._nextVertexStart,Z.reservedVertexCount=Q===-1?J.getAttribute("position").count:Q;let K=J.getIndex();if(K!==null)Z.indexStart=this._nextIndexStart,Z.reservedIndexCount=$===-1?K.count:$;if(Z.indexStart!==-1&&Z.indexStart+Z.reservedIndexCount>this._maxIndexCount||Z.vertexStart+Z.reservedVertexCount>this._maxVertexCount)throw Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let X;if(this._availableGeometryIds.length>0)X=uX(this._availableGeometryIds),W[X]=Z;else X=this._geometryCount,this._geometryCount++,W.push(Z);return this.setGeometryAt(X,J),this._nextIndexStart=Z.indexStart+Z.reservedIndexCount,this._nextVertexStart=Z.vertexStart+Z.reservedVertexCount,X}setGeometryAt(J,Q){if(J>=this._geometryCount)throw Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(Q);let $=this.geometry,Z=$.getIndex()!==null,W=$.getIndex(),K=Q.getIndex(),H=this._geometryInfo[J];if(Z&&K.count>H.reservedIndexCount||Q.attributes.position.count>H.reservedVertexCount)throw Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let{vertexStart:X,reservedVertexCount:Y}=H;H.vertexCount=Q.getAttribute("position").count;for(let U in $.attributes){let G=Q.getAttribute(U),E=$.getAttribute(U);bN(G,E,X);let N=G.itemSize;for(let q=G.count,F=Y;q<F;q++){let R=X+q;for(let D=0;D<N;D++)E.setComponent(R,D,0)}E.needsUpdate=!0,E.addUpdateRange(X*N,Y*N)}if(Z){let{indexStart:U,reservedIndexCount:G}=H;H.indexCount=Q.getIndex().count;for(let E=0;E<K.count;E++)W.setX(U+E,X+K.getX(E));for(let E=K.count,N=G;E<N;E++)W.setX(U+E,X);W.needsUpdate=!0,W.addUpdateRange(U,H.reservedIndexCount)}if(H.start=Z?H.indexStart:H.vertexStart,H.count=Z?H.indexCount:H.vertexCount,H.boundingBox=null,Q.boundingBox!==null)H.boundingBox=Q.boundingBox.clone();if(H.boundingSphere=null,Q.boundingSphere!==null)H.boundingSphere=Q.boundingSphere.clone();return this._visibilityChanged=!0,J}deleteGeometry(J){let Q=this._geometryInfo;if(J>=Q.length||Q[J].active===!1)return this;let $=this._instanceInfo;for(let Z=0,W=$.length;Z<W;Z++)if($[Z].active&&$[Z].geometryIndex===J)this.deleteInstance(Z);return Q[J].active=!1,dX(this._availableGeometryIds,J),this._visibilityChanged=!0,this}deleteInstance(J){return this.validateInstanceId(J),this._instanceInfo[J].active=!1,dX(this._availableInstanceIds,J),this._visibilityChanged=!0,this}optimize(){let J=0,Q=0,$=this._geometryInfo,Z=$.map((K,H)=>H).sort((K,H)=>{return $[K].vertexStart-$[H].vertexStart}),W=this.geometry;for(let K=0,H=$.length;K<H;K++){let X=Z[K],Y=$[X];if(Y.active===!1)continue;if(W.index!==null){if(Y.indexStart!==Q){let{indexStart:U,vertexStart:G,reservedIndexCount:E}=Y,N=W.index,q=N.array,F=J-G;for(let R=U;R<U+E;R++)q[R]=q[R]+F;N.array.copyWithin(Q,U,U+E),N.addUpdateRange(Q,E),N.needsUpdate=!0,Y.indexStart=Q}Q+=Y.reservedIndexCount}if(Y.vertexStart!==J){let{vertexStart:U,reservedVertexCount:G}=Y,E=W.attributes;for(let N in E){let q=E[N],{array:F,itemSize:R}=q;F.copyWithin(J*R,U*R,(U+G)*R),q.addUpdateRange(J*R,G*R),q.needsUpdate=!0}Y.vertexStart=J}J+=Y.reservedVertexCount,Y.start=W.index?Y.indexStart:Y.vertexStart}return this._nextIndexStart=Q,this._nextVertexStart=J,this._visibilityChanged=!0,this}getBoundingBoxAt(J,Q){if(J>=this._geometryCount)return null;let $=this.geometry,Z=this._geometryInfo[J];if(Z.boundingBox===null){let W=new xJ,K=$.index,H=$.attributes.position;for(let X=Z.start,Y=Z.start+Z.count;X<Y;X++){let U=X;if(K)U=K.getX(U);W.expandByPoint(JK.fromBufferAttribute(H,U))}Z.boundingBox=W}return Q.copy(Z.boundingBox),Q}getBoundingSphereAt(J,Q){if(J>=this._geometryCount)return null;let $=this.geometry,Z=this._geometryInfo[J];if(Z.boundingSphere===null){let W=new yJ;this.getBoundingBoxAt(J,W$),W$.getCenter(W.center);let K=$.index,H=$.attributes.position,X=0;for(let Y=Z.start,U=Z.start+Z.count;Y<U;Y++){let G=Y;if(K)G=K.getX(G);JK.fromBufferAttribute(H,G),X=Math.max(X,W.center.distanceToSquared(JK))}W.radius=Math.sqrt(X),Z.boundingSphere=W}return Q.copy(Z.boundingSphere),Q}setMatrixAt(J,Q){this.validateInstanceId(J);let $=this._matricesTexture,Z=this._matricesTexture.image.data;return Q.toArray(Z,J*16),$.needsUpdate=!0,this}getMatrixAt(J,Q){return this.validateInstanceId(J),Q.fromArray(this._matricesTexture.image.data,J*16)}setColorAt(J,Q){if(this.validateInstanceId(J),this._colorsTexture===null)this._initColorsTexture();return Q.toArray(this._colorsTexture.image.data,J*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(J,Q){if(this.validateInstanceId(J),this._colorsTexture===null)if(Q.isVector4)return Q.set(1,1,1,1);else return Q.setRGB(1,1,1);else return Q.fromArray(this._colorsTexture.image.data,J*4)}setVisibleAt(J,Q){if(this.validateInstanceId(J),this._instanceInfo[J].visible===Q)return this;return this._instanceInfo[J].visible=Q,this._visibilityChanged=!0,this}getVisibleAt(J){return this.validateInstanceId(J),this._instanceInfo[J].visible}setGeometryIdAt(J,Q){return this.validateInstanceId(J),this.validateGeometryId(Q),this._instanceInfo[J].geometryIndex=Q,this._visibilityChanged=!0,this}getGeometryIdAt(J){return this.validateInstanceId(J),this._instanceInfo[J].geometryIndex}getGeometryRangeAt(J,Q={}){this.validateGeometryId(J);let $=this._geometryInfo[J];return Q.vertexStart=$.vertexStart,Q.vertexCount=$.vertexCount,Q.reservedVertexCount=$.reservedVertexCount,Q.indexStart=$.indexStart,Q.indexCount=$.indexCount,Q.reservedIndexCount=$.reservedIndexCount,Q.start=$.start,Q.count=$.count,Q}setInstanceCount(J){let Q=this._availableInstanceIds,$=this._instanceInfo;Q.sort(wN);while(Q[Q.length-1]===$.length-1)$.pop(),Q.pop();if(J<$.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${J} are being used. Cannot shrink instance count.`);let Z=new Int32Array(J),W=new Int32Array(J);d9(this._multiDrawCounts,Z),d9(this._multiDrawStarts,W),this._multiDrawCounts=Z,this._multiDrawStarts=W;let K=new Int32Array(J),H=new Int32Array(J),X=new Int32Array(J);d9(this._mergedDrawCounts,K),d9(this._mergedDrawStarts,H),d9(this._mergedDrawInstanceCounts,X),this._mergedDrawCounts=K,this._mergedDrawStarts=H,this._mergedDrawInstanceCounts=X,this._maxInstanceCount=J;let Y=this._indirectTexture,U=this._matricesTexture,G=this._colorsTexture;if(Y.dispose(),this._indirectTexture=this._createIndirectTexture(),d9(Y.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),U.dispose(),this._initMatricesTexture(),d9(U.image.data,this._matricesTexture.image.data),G)G.dispose(),this._initColorsTexture(),d9(G.image.data,this._colorsTexture.image.data);if(this._previousMatricesTexture!==null)this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null}setGeometrySize(J,Q){let $=[...this._geometryInfo].filter((H)=>H.active);if(Math.max(...$.map((H)=>H.vertexStart+H.reservedVertexCount))>J)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${J}. Cannot shrink further.`);if(this.geometry.index){if(Math.max(...$.map((X)=>X.indexStart+X.reservedIndexCount))>Q)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${Q}. Cannot shrink further.`)}let W=this.geometry;if(W.dispose(),this._maxVertexCount=J,this._maxIndexCount=Q,this._geometryInitialized)this._geometryInitialized=!1,this.geometry=new o0,this._initializeGeometry(W);let K=this.geometry;if(W.index)d9(W.index.array,K.index.array);for(let H in W.attributes)d9(W.attributes[H].array,K.attributes[H].array);this._visibilityChanged=!0}raycast(J,Q){let $=this._instanceInfo,Z=this._geometryInfo,W=this.matrixWorld,K=this.geometry;if(this.boundingSphere===null)this.computeBoundingSphere();if(l9.copy(this.boundingSphere),l9.applyMatrix4(W),J.ray.intersectsSphere(l9)===!1)return;if(cJ.material=this.material,cJ.geometry.index=K.index,cJ.geometry.attributes=K.attributes,cJ.geometry.boundingBox===null)cJ.geometry.boundingBox=new xJ;if(cJ.geometry.boundingSphere===null)cJ.geometry.boundingSphere=new yJ;for(let H=0,X=$.length;H<X;H++){if(!$[H].visible||!$[H].active)continue;let Y=$[H].geometryIndex,U=Z[Y];cJ.geometry.setDrawRange(U.start,U.count),this.getMatrixAt(H,cJ.matrixWorld).premultiply(W),this.getBoundingBoxAt(Y,cJ.geometry.boundingBox),this.getBoundingSphereAt(Y,cJ.geometry.boundingSphere),cJ.raycast(J,K$);for(let G=0,E=K$.length;G<E;G++){let N=K$[G];N.object=this,N.batchId=H,Q.push(N)}K$.length=0}cJ.material=null,cJ.geometry.index=null,cJ.geometry.attributes={},cJ.geometry.setDrawRange(0,1/0)}copy(J,Q){if(super.copy(J,Q),this.geometry=J.geometry.clone(),this.perObjectFrustumCulled=J.perObjectFrustumCulled,this.sortObjects=J.sortObjects,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this.customSort=J.customSort,this._geometryInfo=J._geometryInfo.map(($)=>({...$,boundingBox:$.boundingBox!==null?$.boundingBox.clone():null,boundingSphere:$.boundingSphere!==null?$.boundingSphere.clone():null})),this._instanceInfo=J._instanceInfo.map(($)=>({...$})),this._availableInstanceIds=J._availableInstanceIds.slice(),this._availableGeometryIds=J._availableGeometryIds.slice(),this._nextIndexStart=J._nextIndexStart,this._nextVertexStart=J._nextVertexStart,this._geometryCount=J._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=J._maxInstanceCount,this._maxVertexCount=J._maxVertexCount,this._maxIndexCount=J._maxIndexCount,this._geometryInitialized=J._geometryInitialized,this._multiDrawCounts=J._multiDrawCounts.slice(),this._multiDrawStarts=J._multiDrawStarts.slice(),this._multiDrawBytesPerElement=J._multiDrawBytesPerElement,this._mergedDrawCounts=J._mergedDrawCounts.slice(),this._mergedDrawStarts=J._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=J._mergedDrawInstanceCounts.slice(),this._multiDrawCount=J._multiDrawCount,this._mergedDrawCount=J._mergedDrawCount,this._indirectTexture=J._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=J._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),J._colorsTexture!==null)this._colorsTexture=J._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice();else this._colorsTexture=null;return this}dispose(){if(super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null)this._colorsTexture.dispose(),this._colorsTexture=null;if(this._previousMatricesTexture!==null)this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null;this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let J of this._indirectTextures)if(J!==void 0)J.dispose();this._indirectTextures=[]}_updateDrawParameters(J,Q,$,Z="multiDraw",W=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let K=Q.getIndex(),H=K===null?1:K.array.BYTES_PER_ELEMENT,X=1;if($.wireframe)X=2,H=Q.attributes.position.count>65535?4:2;let Y=this._instanceInfo,U=this._multiDrawStarts,G=this._multiDrawCounts,E=this._mergedDrawStarts,N=this._mergedDrawCounts,q=this._mergedDrawInstanceCounts,F=this._geometryInfo,R=this.perObjectFrustumCulled,D=W.image.data,O=J.isArrayCamera?vN:yN;if(R)if(J.isArrayCamera)O.setFromArrayCamera(J);else eJ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse).multiply(this.matrixWorld),O.setFromProjectionMatrix(eJ,J.coordinateSystem,J.reversedDepth);let V=0,B=0;if(this.sortObjects){eJ.copy(this.matrixWorld).invert(),BY.setFromMatrixPosition(J.matrixWorld).applyMatrix4(eJ),zY.set(0,0,-1).transformDirection(J.matrixWorld).transformDirection(eJ);for(let P=0,M=Y.length;P<M;P++)if(Y[P].visible&&Y[P].active){let z=Y[P].geometryIndex;this.getMatrixAt(P,eJ),this.getBoundingSphereAt(z,l9).applyMatrix4(eJ);let w=!1;if(R)w=!O.intersectsSphere(l9);if(!w){let y=F[z],j=fN.subVectors(l9.center,BY).dot(zY);QK.push(y.start,y.count,j,P)}}let I=QK.list,_=this.customSort;if(_===null)I.sort($.transparent?SN:TN);else _.call(this,I,J);for(let P=0,M=I.length;P<M;P++){let z=I[P],w=z.start*H*X,y=z.count*X;if(Z==="merged")if(B>0&&E[B-1]===w&&N[B-1]===y)q[B-1]++;else E[B]=w,N[B]=y,q[B]=1,B++;else U[V]=w,G[V]=y;D[V]=z.index,V++}QK.reset()}else for(let I=0,_=Y.length;I<_;I++)if(Y[I].visible&&Y[I].active){let P=Y[I].geometryIndex,M=!1;if(R)this.getMatrixAt(I,eJ),this.getBoundingSphereAt(P,l9).applyMatrix4(eJ),M=!O.intersectsSphere(l9);if(!M){let z=F[P],w=z.start*H*X,y=z.count*X;if(Z==="merged")if(B>0&&E[B-1]===w&&N[B-1]===y)q[B-1]++;else E[B]=w,N[B]=y,q[B]=1,B++;else U[V]=w,G[V]=y;D[V]=I,V++}}W.needsUpdate=!0,this._multiDrawCount=V,this._mergedDrawCount=B,this._multiDrawBytesPerElement=H,this._visibilityChanged=!1}onBeforeRender(J,Q,$,Z,W){if(J.isWebGPURenderer===!0){if(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)this._indirectTexture.needsUpdate=!0}else this._updateDrawParameters($,Z,W)}onBeforeShadow(J,Q,$,Z,W,K){if(J.isWebGPURenderer!==!0)this._updateDrawParameters(Z,W,K)}}class pJ extends vJ{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new D0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var A$=new C,_$=new C,IY=new c0,P6=new v8,H$=new yJ,$K=new C,AY=new C;class c9 extends qJ{constructor(J=new o0,Q=new pJ){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let Z=1,W=Q.count;Z<W;Z++)A$.fromBufferAttribute(Q,Z-1),_$.fromBufferAttribute(Q,Z),$[Z]=$[Z-1],$[Z]+=A$.distanceTo(_$);J.setAttribute("lineDistance",new A0($,1))}else O0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,W=J.params.Line.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(H$.copy($.boundingSphere),H$.applyMatrix4(Z),H$.radius+=W,J.ray.intersectsSphere(H$)===!1)return;IY.copy(Z).invert(),P6.copy(J.ray).applyMatrix4(IY);let H=W/Z.getMaxScaleOnAxis(),X=H*H,Y=this.isLineSegments?2:1,U=$.index,E=$.attributes.position;if(U!==null){let N=Math.max(0,K.start),q=Math.min(U.count,K.start+K.count);for(let F=N,R=q-1;F<R;F+=Y){let D=U.getX(F),O=U.getX(F+1),V=X$(this,J,P6,X,D,O,F);if(V)Q.push(V)}if(this.isLineLoop){let F=U.getX(q-1),R=U.getX(N),D=X$(this,J,P6,X,F,R,q-1);if(D)Q.push(D)}}else{let N=Math.max(0,K.start),q=Math.min(E.count,K.start+K.count);for(let F=N,R=q-1;F<R;F+=Y){let D=X$(this,J,P6,X,F,F+1,F);if(D)Q.push(D)}if(this.isLineLoop){let F=X$(this,J,P6,X,q-1,N,q-1);if(F)Q.push(F)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=Z.length;W<K;W++){let H=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=W}}}}}function X$(J,Q,$,Z,W,K,H){let X=J.geometry.attributes.position;if(A$.fromBufferAttribute(X,W),_$.fromBufferAttribute(X,K),$.distanceSqToSegment(A$,_$,$K,AY)>Z)return;$K.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo($K);if(U<Q.near||U>Q.far)return;return{distance:U,point:AY.clone().applyMatrix4(J.matrixWorld),index:H,face:null,faceIndex:null,barycoord:null,object:J}}var _Y=new C,PY=new C;class L9 extends c9{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let Z=0,W=Q.count;Z<W;Z+=2)_Y.fromBufferAttribute(Q,Z),PY.fromBufferAttribute(Q,Z+1),$[Z]=Z===0?0:$[Z-1],$[Z+1]=$[Z]+_Y.distanceTo(PY);J.setAttribute("lineDistance",new A0($,1))}else O0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bZ extends c9{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class JQ extends vJ{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new D0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var CY=new c0,FK=new v8,Y$=new yJ,U$=new C;class hZ extends qJ{constructor(J=new o0,Q=new JQ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,W=J.params.Points.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(Y$.copy($.boundingSphere),Y$.applyMatrix4(Z),Y$.radius+=W,J.ray.intersectsSphere(Y$)===!1)return;CY.copy(Z).invert(),FK.copy(J.ray).applyMatrix4(CY);let H=W/Z.getMaxScaleOnAxis(),X=H*H,Y=$.index,G=$.attributes.position;if(Y!==null){let E=Math.max(0,K.start),N=Math.min(Y.count,K.start+K.count);for(let q=E,F=N;q<F;q++){let R=Y.getX(q);U$.fromBufferAttribute(G,R),wY(U$,R,X,Z,J,Q,this)}}else{let E=Math.max(0,K.start),N=Math.min(G.count,K.start+K.count);for(let q=E,F=N;q<F;q++)U$.fromBufferAttribute(G,q),wY(U$,q,X,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=Z.length;W<K;W++){let H=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=W}}}}}function wY(J,Q,$,Z,W,K,H){let X=FK.distanceSqToPoint(J);if(X<$){let Y=new C;FK.closestPointToPoint(J,Y),Y.applyMatrix4(Z);let U=W.ray.origin.distanceTo(Y);if(U<W.near||U>W.far)return;K.push({distance:U,distanceToRay:Math.sqrt(X),point:Y,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class xZ extends kJ{constructor(J,Q,$,Z,W=1006,K=1006,H,X,Y){super(J,Q,$,Z,W,K,H,X,Y);this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let U=this;function G(){U.needsUpdate=!0,U._requestVideoFrameCallbackId=J.requestVideoFrameCallback(G)}if("requestVideoFrameCallback"in J)this._requestVideoFrameCallbackId=J.requestVideoFrameCallback(G)}clone(){return new this.constructor(this.image).copy(this)}update(){let J=this.image;if("requestVideoFrameCallback"in J===!1&&J.readyState>=J.HAVE_CURRENT_DATA)this.needsUpdate=!0}dispose(){if(this._requestVideoFrameCallbackId!==0)this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0;super.dispose()}}class PH extends xZ{constructor(J,Q,$,Z,W,K,H,X){super({},J,Q,$,Z,W,K,H,X);this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(J){this.image=J,this.needsUpdate=!0}}class CH extends kJ{constructor(J,Q){super({width:J,height:Q});this.isFramebufferTexture=!0,this.magFilter=1003,this.minFilter=1003,this.generateMipmaps=!1,this.needsUpdate=!0}copy(J){return super.copy(J),this.source=new F9(Object.assign({},J.image)),this}}class $6 extends kJ{constructor(J=[],Q,$,Z,W,K,H,X,Y,U,G,E){super(null,K,H,X,Y,U,Z,W,G,E);this.isCompressedTexture=!0,this.image={width:Q,height:$},this.mipmaps=J,this.flipY=!1,this.generateMipmaps=!1}}class wH extends $6{constructor(J,Q,$,Z,W,K){super(J,Q,$,W,K);this.isCompressedArrayTexture=!0,this.image.depth=Z,this.wrapR=1001,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class TH extends $6{constructor(J,Q,$){super(void 0,J[0].width,J[0].height,Q,$,301);this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=J}}class G7 extends kJ{constructor(J=[],Q=301,$,Z,W,K,H,X,Y,U){super(J,Q,$,Z,W,K,H,X,Y,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class f8 extends kJ{constructor(J,Q,$,Z,W,K,H,X,Y){super(J,Q,$,Z,W,K,H,X,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class SH extends kJ{constructor(J,Q,$,Z,W,K,H,X,Y){super(J,Q,$,Z,W,K,H,X,Y);this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let U=J?J.parentNode:null;if(U!==null&&"requestPaint"in U)U.onpaint=()=>{this.needsUpdate=!0},U.requestPaint()}dispose(){let J=this.image?this.image.parentNode:null;if(J!==null&&"onpaint"in J)J.onpaint=null;super.dispose()}}class E8 extends kJ{constructor(J,Q,$=1014,Z,W,K,H=1003,X=1003,Y,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:G};super(E,Z,W,K,H,X,U,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new F9(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class QQ extends E8{constructor(J,Q=1014,$=301,Z,W,K=1003,H=1003,X,Y=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Q,$,Z,W,K,H,X,Y);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class $Q extends kJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class k9 extends o0{constructor(J=1,Q=1,$=1,Z=1,W=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:W,depthSegments:K};let H=this;Z=Math.floor(Z),W=Math.floor(W),K=Math.floor(K);let X=[],Y=[],U=[],G=[],E=0,N=0;q("z","y","x",-1,-1,$,Q,J,K,W,0),q("z","y","x",1,-1,$,Q,-J,K,W,1),q("x","z","y",1,1,J,$,Q,Z,K,2),q("x","z","y",1,-1,J,$,-Q,Z,K,3),q("x","y","z",1,-1,J,Q,$,Z,W,4),q("x","y","z",-1,-1,J,Q,-$,Z,W,5),this.setIndex(X),this.setAttribute("position",new A0(Y,3)),this.setAttribute("normal",new A0(U,3)),this.setAttribute("uv",new A0(G,2));function q(F,R,D,O,V,B,I,_,P,M,z){let w=B/P,y=I/M,j=B/2,p=I/2,h=_/2,b=P+1,n=M+1,i=0,x=0,W0=new C;for(let s=0;s<n;s++){let t=s*y-p;for(let P0=0;P0<b;P0++){let R0=P0*w-j;W0[F]=R0*O,W0[R]=t*V,W0[D]=h,Y.push(W0.x,W0.y,W0.z),W0[F]=0,W0[R]=0,W0[D]=_>0?1:-1,U.push(W0.x,W0.y,W0.z),G.push(P0/P),G.push(1-s/M),i+=1}}for(let s=0;s<M;s++)for(let t=0;t<P;t++){let P0=E+t+b*s,R0=E+t+b*(s+1),e=E+(t+1)+b*(s+1),X0=E+(t+1)+b*s;X.push(P0,R0,X0),X.push(R0,e,X0),x+=6}H.addGroup(N,x,z),N+=x,E+=i}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new k9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class ZQ extends o0{constructor(J=1,Q=1,$=4,Z=8,W=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:$,radialSegments:Z,heightSegments:W},Q=Math.max(0,Q),$=Math.max(1,Math.floor($)),Z=Math.max(3,Math.floor(Z)),W=Math.max(1,Math.floor(W));let K=[],H=[],X=[],Y=[],U=Q/2,G=Math.PI/2*J,E=Q,N=2*G+E,q=$*2+W,F=Z+1,R=new C,D=new C;for(let O=0;O<=q;O++){let V=0,B=0,I=0,_=0;if(O<=$){let z=O/$,w=z*Math.PI/2;B=-U-J*Math.cos(w),I=J*Math.sin(w),_=-J*Math.cos(w),V=z*G}else if(O<=$+W){let z=(O-$)/W;B=-U+z*Q,I=J,_=0,V=G+z*E}else{let z=(O-$-W)/$,w=z*Math.PI/2;B=U+J*Math.sin(w),I=J*Math.cos(w),_=J*Math.sin(w),V=G+E+z*G}let P=Math.max(0,Math.min(1,V/N)),M=0;if(O===0)M=-0.5/Z;else if(O===q)M=0.5/Z;for(let z=0;z<=Z;z++){let w=z/Z,y=w*Math.PI*2,j=Math.sin(y),p=Math.cos(y);D.x=-I*p,D.y=B,D.z=I*j,H.push(D.x,D.y,D.z),R.set(-I*p,_,I*j),R.normalize(),X.push(R.x,R.y,R.z),Y.push(w+M,P)}if(O>0){let z=(O-1)*F;for(let w=0;w<Z;w++){let y=z+w,j=z+w+1,p=O*F+w,h=O*F+w+1;K.push(y,j,p),K.push(j,h,p)}}}this.setIndex(K),this.setAttribute("position",new A0(H,3)),this.setAttribute("normal",new A0(X,3)),this.setAttribute("uv",new A0(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new ZQ(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class N7 extends o0{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let W=[],K=[],H=[],X=[],Y=new C,U=new J0;K.push(0,0,0),H.push(0,0,1),X.push(0.5,0.5);for(let G=0,E=3;G<=Q;G++,E+=3){let N=$+G/Q*Z;Y.x=J*Math.cos(N),Y.y=J*Math.sin(N),K.push(Y.x,Y.y,Y.z),H.push(0,0,1),U.x=(K[E]/J+1)/2,U.y=(K[E+1]/J+1)/2,X.push(U.x,U.y)}for(let G=1;G<=Q;G++)W.push(G,G+1,0);this.setIndex(W),this.setAttribute("position",new A0(K,3)),this.setAttribute("normal",new A0(H,3)),this.setAttribute("uv",new A0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N7(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class U9 extends o0{constructor(J=1,Q=1,$=1,Z=32,W=1,K=!1,H=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:W,openEnded:K,thetaStart:H,thetaLength:X};let Y=this;Z=Math.floor(Z),W=Math.floor(W);let U=[],G=[],E=[],N=[],q=0,F=[],R=$/2,D=0;if(O(),K===!1){if(J>0)V(!0);if(Q>0)V(!1)}this.setIndex(U),this.setAttribute("position",new A0(G,3)),this.setAttribute("normal",new A0(E,3)),this.setAttribute("uv",new A0(N,2));function O(){let B=new C,I=new C,_=0,P=(Q-J)/$;for(let M=0;M<=W;M++){let z=[],w=M/W,y=w*(Q-J)+J;for(let j=0;j<=Z;j++){let p=j/Z,h=p*X+H,b=Math.sin(h),n=Math.cos(h);I.x=y*b,I.y=-w*$+R,I.z=y*n,G.push(I.x,I.y,I.z),B.set(b,P,n).normalize(),E.push(B.x,B.y,B.z),N.push(p,1-w),z.push(q++)}F.push(z)}for(let M=0;M<Z;M++)for(let z=0;z<W;z++){let w=F[z][M],y=F[z+1][M],j=F[z+1][M+1],p=F[z][M+1];if(J>0||z!==0)U.push(w,y,p),_+=3;if(Q>0||z!==W-1)U.push(y,j,p),_+=3}Y.addGroup(D,_,0),D+=_}function V(B){let I=q,_=new J0,P=new C,M=0,z=B===!0?J:Q,w=B===!0?1:-1;for(let j=1;j<=Z;j++)G.push(0,R*w,0),E.push(0,w,0),N.push(0.5,0.5),q++;let y=q;for(let j=0;j<=Z;j++){let h=j/Z*X+H,b=Math.cos(h),n=Math.sin(h);P.x=z*n,P.y=R*w,P.z=z*b,G.push(P.x,P.y,P.z),E.push(0,w,0),_.x=b*0.5+0.5,_.y=n*0.5*w+0.5,N.push(_.x,_.y),q++}for(let j=0;j<Z;j++){let p=I+j,h=y+j;if(B===!0)U.push(h,h+1,p);else U.push(h+1,h,p);M+=3}Y.addGroup(D,M,B===!0?1:2),D+=M}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new U9(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class Z6 extends U9{constructor(J=1,Q=1,$=32,Z=1,W=!1,K=0,H=Math.PI*2){super(0,J,Q,$,Z,W,K,H);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:W,thetaStart:K,thetaLength:H}}static fromJSON(J){return new Z6(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class q8 extends o0{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let W=[],K=[];if(H(Z),Y($),U(),this.setAttribute("position",new A0(W,3)),this.setAttribute("normal",new A0(W.slice(),3)),this.setAttribute("uv",new A0(K,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function H(O){let V=new C,B=new C,I=new C;for(let _=0;_<Q.length;_+=3)N(Q[_+0],V),N(Q[_+1],B),N(Q[_+2],I),X(V,B,I,O)}function X(O,V,B,I){let _=I+1,P=[];for(let M=0;M<=_;M++){P[M]=[];let z=O.clone().lerp(B,M/_),w=V.clone().lerp(B,M/_),y=_-M;for(let j=0;j<=y;j++)if(j===0&&M===_)P[M][j]=z;else P[M][j]=z.clone().lerp(w,j/y)}for(let M=0;M<_;M++)for(let z=0;z<2*(_-M)-1;z++){let w=Math.floor(z/2);if(z%2===0)E(P[M][w+1]),E(P[M+1][w]),E(P[M][w]);else E(P[M][w+1]),E(P[M+1][w+1]),E(P[M+1][w])}}function Y(O){let V=new C;for(let B=0;B<W.length;B+=3)V.x=W[B+0],V.y=W[B+1],V.z=W[B+2],V.normalize().multiplyScalar(O),W[B+0]=V.x,W[B+1]=V.y,W[B+2]=V.z}function U(){let O=new C;for(let V=0;V<W.length;V+=3){O.x=W[V+0],O.y=W[V+1],O.z=W[V+2];let B=R(O)/2/Math.PI+0.5,I=D(O)/Math.PI+0.5;K.push(B,1-I)}q(),G()}function G(){for(let O=0;O<K.length;O+=6){let V=K[O+0],B=K[O+2],I=K[O+4],_=Math.max(V,B,I),P=Math.min(V,B,I);if(_>0.9&&P<0.1){if(V<0.2)K[O+0]+=1;if(B<0.2)K[O+2]+=1;if(I<0.2)K[O+4]+=1}}}function E(O){W.push(O.x,O.y,O.z)}function N(O,V){let B=O*3;V.x=J[B+0],V.y=J[B+1],V.z=J[B+2]}function q(){let O=new C,V=new C,B=new C,I=new C,_=new J0,P=new J0,M=new J0;for(let z=0,w=0;z<W.length;z+=9,w+=6){O.set(W[z+0],W[z+1],W[z+2]),V.set(W[z+3],W[z+4],W[z+5]),B.set(W[z+6],W[z+7],W[z+8]),_.set(K[w+0],K[w+1]),P.set(K[w+2],K[w+3]),M.set(K[w+4],K[w+5]),I.copy(O).add(V).add(B).divideScalar(3);let y=R(I);F(_,w+0,O,y),F(P,w+2,V,y),F(M,w+4,B,y)}}function F(O,V,B,I){if(I<0&&O.x===1)K[V]=O.x-1;if(B.x===0&&B.z===0)K[V]=I/2/Math.PI+0.5}function R(O){return Math.atan2(O.z,-O.x)}function D(O){return Math.atan2(-O.y,Math.sqrt(O.x*O.x+O.z*O.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new q8(J.vertices,J.indices,J.radius,J.detail)}}class WQ extends q8{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=1/$,W=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-Z,-$,0,-Z,$,0,Z,-$,0,Z,$,-Z,-$,0,-Z,$,0,Z,-$,0,Z,$,0,-$,0,-Z,$,0,-Z,-$,0,Z,$,0,Z],K=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(W,K,J,Q);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new WQ(J.radius,J.detail)}}var G$=new C,N$=new C,ZK=new C,E$=new q9;class gZ extends o0{constructor(J=null,Q=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:J,thresholdAngle:Q},J!==null){let Z=Math.pow(10,4),W=Math.cos(e8*Q),K=J.getIndex(),H=J.getAttribute("position"),X=K?K.count:H.count,Y=[0,0,0],U=["a","b","c"],G=[,,,],E=new Map,N=[];for(let q=0;q<X;q+=3){if(K)Y[0]=K.getX(q),Y[1]=K.getX(q+1),Y[2]=K.getX(q+2);else Y[0]=q,Y[1]=q+1,Y[2]=q+2;let{a:F,b:R,c:D}=E$;if(F.fromBufferAttribute(H,Y[0]),R.fromBufferAttribute(H,Y[1]),D.fromBufferAttribute(H,Y[2]),E$.getNormal(ZK),G[0]=`${Math.round(F.x*Z)},${Math.round(F.y*Z)},${Math.round(F.z*Z)}`,G[1]=`${Math.round(R.x*Z)},${Math.round(R.y*Z)},${Math.round(R.z*Z)}`,G[2]=`${Math.round(D.x*Z)},${Math.round(D.y*Z)},${Math.round(D.z*Z)}`,G[0]===G[1]||G[1]===G[2]||G[2]===G[0])continue;for(let O=0;O<3;O++){let V=(O+1)%3,B=G[O],I=G[V],_=E$[U[O]],P=E$[U[V]],M=`${B}_${I}`,z=`${I}_${B}`,w=E.get(z);if(w){if(ZK.dot(w.normal)<=W)N.push(_.x,_.y,_.z),N.push(P.x,P.y,P.z);E.set(z,null)}else if(!E.has(M))E.set(M,{index0:Y[O],index1:Y[V],normal:ZK.clone()})}}for(let q of E.values())if(q){let{index0:F,index1:R}=q;G$.fromBufferAttribute(H,F),N$.fromBufferAttribute(H,R),N.push(G$.x,G$.y,G$.z),N.push(N$.x,N$.y,N$.z)}this.setAttribute("position",new A0(N,3))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}}class G9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){O0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),W=0;Q.push(0);for(let K=1;K<=J;K++)$=this.getPoint(K/J),W+=$.distanceTo(Z),Q.push(W),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,W=$.length,K;if(Q)K=Q;else K=J*$[W-1];let H=0,X=W-1,Y;while(H<=X)if(Z=Math.floor(H+(X-H)/2),Y=$[Z]-K,Y<0)H=Z+1;else if(Y>0)X=Z-1;else{X=Z;break}if(Z=X,$[Z]===K)return Z/(W-1);let U=$[Z],E=$[Z+1]-U,N=(K-U)/E;return(Z+N)/(W-1)}getTangent(J,Q){let Z=J-0.0001,W=J+0.0001;if(Z<0)Z=0;if(W>1)W=1;let K=this.getPoint(Z),H=this.getPoint(W),X=Q||(K.isVector2?new J0:new C);return X.copy(H).sub(K).normalize(),X}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new C,Z=[],W=[],K=[],H=new C,X=new c0;for(let N=0;N<=J;N++){let q=N/J;Z[N]=this.getTangentAt(q,new C)}W[0]=new C,K[0]=new C;let Y=Number.MAX_VALUE,U=Math.abs(Z[0].x),G=Math.abs(Z[0].y),E=Math.abs(Z[0].z);if(U<=Y)Y=U,$.set(1,0,0);if(G<=Y)Y=G,$.set(0,1,0);if(E<=Y)$.set(0,0,1);H.crossVectors(Z[0],$).normalize(),W[0].crossVectors(Z[0],H),K[0].crossVectors(Z[0],W[0]);for(let N=1;N<=J;N++){if(W[N]=W[N-1].clone(),K[N]=K[N-1].clone(),H.crossVectors(Z[N-1],Z[N]),H.length()>Number.EPSILON){H.normalize();let q=Math.acos(d0(Z[N-1].dot(Z[N]),-1,1));W[N].applyMatrix4(X.makeRotationAxis(H,q))}K[N].crossVectors(Z[N],W[N])}if(Q===!0){let N=Math.acos(d0(W[0].dot(W[J]),-1,1));if(N/=J,Z[0].dot(H.crossVectors(W[0],W[J]))>0)N=-N;for(let q=1;q<=J;q++)W[q].applyMatrix4(X.makeRotationAxis(Z[q],N*q)),K[q].crossVectors(Z[q],W[q])}return{tangents:Z,normals:W,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class W6 extends G9{constructor(J=0,Q=0,$=1,Z=1,W=0,K=Math.PI*2,H=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=W,this.aEndAngle=K,this.aClockwise=H,this.aRotation=X}getPoint(J,Q=new J0){let $=Q,Z=Math.PI*2,W=this.aEndAngle-this.aStartAngle,K=Math.abs(W)<Number.EPSILON;while(W<0)W+=Z;while(W>Z)W-=Z;if(W<Number.EPSILON)if(K)W=0;else W=Z;if(this.aClockwise===!0&&!K)if(W===Z)W=-Z;else W=W-Z;let H=this.aStartAngle+J*W,X=this.aX+this.xRadius*Math.cos(H),Y=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),E=X-this.aX,N=Y-this.aY;X=E*U-N*G+this.aX,Y=E*G+N*U+this.aY}return $.set(X,Y)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class pZ extends W6{constructor(J,Q,$,Z,W,K){super(J,Q,$,$,Z,W,K);this.isArcCurve=!0,this.type="ArcCurve"}}function jH(){let J=0,Q=0,$=0,Z=0;function W(K,H,X,Y){J=K,Q=X,$=-3*K+3*H-2*X-Y,Z=2*K-2*H+X+Y}return{initCatmullRom:function(K,H,X,Y,U){W(H,X,U*(X-K),U*(Y-H))},initNonuniformCatmullRom:function(K,H,X,Y,U,G,E){let N=(H-K)/U-(X-K)/(U+G)+(X-H)/G,q=(X-H)/G-(Y-H)/(G+E)+(Y-X)/E;N*=G,q*=G,W(H,X,N,q)},calc:function(K){let H=K*K,X=H*K;return J+Q*K+$*H+Z*X}}}var TY=new C,SY=new C,WK=new jH,KK=new jH,HK=new jH;class mZ extends G9{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new C){let $=Q,Z=this.points,W=Z.length,K=(W-(this.closed?0:1))*J,H=Math.floor(K),X=K-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/W)+1)*W;else if(X===0&&H===W-1)H=W-2,X=1;let Y,U;if(this.closed||H>0)Y=Z[(H-1)%W];else SY.subVectors(Z[0],Z[1]).add(Z[0]),Y=SY;let G=Z[H%W],E=Z[(H+1)%W];if(this.closed||H+2<W)U=Z[(H+2)%W];else TY.subVectors(Z[W-1],Z[W-2]).add(Z[W-1]),U=TY;if(this.curveType==="centripetal"||this.curveType==="chordal"){let N=this.curveType==="chordal"?0.5:0.25,q=Math.pow(Y.distanceToSquared(G),N),F=Math.pow(G.distanceToSquared(E),N),R=Math.pow(E.distanceToSquared(U),N);if(F<0.0001)F=1;if(q<0.0001)q=F;if(R<0.0001)R=F;WK.initNonuniformCatmullRom(Y.x,G.x,E.x,U.x,q,F,R),KK.initNonuniformCatmullRom(Y.y,G.y,E.y,U.y,q,F,R),HK.initNonuniformCatmullRom(Y.z,G.z,E.z,U.z,q,F,R)}else if(this.curveType==="catmullrom")WK.initCatmullRom(Y.x,G.x,E.x,U.x,this.tension),KK.initCatmullRom(Y.y,G.y,E.y,U.y,this.tension),HK.initCatmullRom(Y.z,G.z,E.z,U.z,this.tension);return $.set(WK.calc(X),KK.calc(X),HK.calc(X)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new C().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function jY(J,Q,$,Z,W){let K=(Z-Q)*0.5,H=(W-$)*0.5,X=J*J,Y=J*X;return(2*$-2*Z+K+H)*Y+(-3*$+3*Z-2*K-H)*X+K*J+$}function hN(J,Q){let $=1-J;return $*$*Q}function xN(J,Q){return 2*(1-J)*J*Q}function gN(J,Q){return J*J*Q}function T6(J,Q,$,Z){return hN(J,Q)+xN(J,$)+gN(J,Z)}function pN(J,Q){let $=1-J;return $*$*$*Q}function mN(J,Q){let $=1-J;return 3*$*$*J*Q}function lN(J,Q){return 3*(1-J)*J*J*Q}function dN(J,Q){return J*J*J*Q}function S6(J,Q,$,Z,W){return pN(J,Q)+mN(J,$)+lN(J,Z)+dN(J,W)}class KQ extends G9{constructor(J=new J0,Q=new J0,$=new J0,Z=new J0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new J0){let $=Q,Z=this.v0,W=this.v1,K=this.v2,H=this.v3;return $.set(S6(J,Z.x,W.x,K.x,H.x),S6(J,Z.y,W.y,K.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class lZ extends G9{constructor(J=new C,Q=new C,$=new C,Z=new C){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new C){let $=Q,Z=this.v0,W=this.v1,K=this.v2,H=this.v3;return $.set(S6(J,Z.x,W.x,K.x,H.x),S6(J,Z.y,W.y,K.y,H.y),S6(J,Z.z,W.z,K.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class HQ extends G9{constructor(J=new J0,Q=new J0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new J0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new J0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class dZ extends G9{constructor(J=new C,Q=new C){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new C){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new C){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class XQ extends G9{constructor(J=new J0,Q=new J0,$=new J0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new J0){let $=Q,Z=this.v0,W=this.v1,K=this.v2;return $.set(T6(J,Z.x,W.x,K.x),T6(J,Z.y,W.y,K.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class YQ extends G9{constructor(J=new C,Q=new C,$=new C){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new C){let $=Q,Z=this.v0,W=this.v1,K=this.v2;return $.set(T6(J,Z.x,W.x,K.x),T6(J,Z.y,W.y,K.y),T6(J,Z.z,W.z,K.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class UQ extends G9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new J0){let $=Q,Z=this.points,W=(Z.length-1)*J,K=Math.floor(W),H=W-K,X=Z[K===0?K:K-1],Y=Z[K],U=Z[K>Z.length-2?Z.length-1:K+1],G=Z[K>Z.length-3?Z.length-1:K+2];return $.set(jY(H,X.x,Y.x,U.x,G.x),jY(H,X.y,Y.y,U.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new J0().fromArray(Z))}return this}}var P$=Object.freeze({__proto__:null,ArcCurve:pZ,CatmullRomCurve3:mZ,CubicBezierCurve:KQ,CubicBezierCurve3:lZ,EllipseCurve:W6,LineCurve:HQ,LineCurve3:dZ,QuadraticBezierCurve:XQ,QuadraticBezierCurve3:YQ,SplineCurve:UQ});class uZ extends G9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new P$[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),W=0;while(W<Z.length){if(Z[W]>=$){let K=Z[W]-$,H=this.curves[W],X=H.getLength(),Y=X===0?0:1-K/X;return H.getPointAt(Y,Q)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,W=this.curves;Z<W.length;Z++){let K=W[Z],H=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,X=K.getPoints(H);for(let Y=0;Y<X.length;Y++){let U=X[Y];if($&&$.equals(U))continue;Q.push(U),$=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new P$[Z.type]().fromJSON(Z))}return this.cacheLengths=null,this}}class S9 extends uZ{constructor(J){super();if(this.type="Path",this.currentPoint=new J0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new HQ(this.currentPoint.clone(),new J0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let W=new XQ(this.currentPoint.clone(),new J0(J,Q),new J0($,Z));return this.curves.push(W),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,W,K){let H=new KQ(this.currentPoint.clone(),new J0(J,Q),new J0($,Z),new J0(W,K));return this.curves.push(H),this.currentPoint.set(W,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new UQ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,W,K){let H=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+H,Q+X,$,Z,W,K),this}absarc(J,Q,$,Z,W,K){return this.absellipse(J,Q,$,$,Z,W,K),this}ellipse(J,Q,$,Z,W,K,H,X){let Y=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+Y,Q+U,$,Z,W,K,H,X),this}absellipse(J,Q,$,Z,W,K,H,X){let Y=new W6(J,Q,$,Z,W,K,H,X);if(this.curves.length>0){let G=Y.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(Y);let U=Y.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class i9 extends S9{constructor(J){super(J);this.uuid=R9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new S9().fromJSON(Z))}return this}}function uN(J,Q,$=2){let Z=Q&&Q.length,W=Z?Q[0]*$:J.length,K=SG(J,0,W,$,!0),H=[];if(!K||K.next===K.prev)return H;let X,Y,U;if(Z)K=oN(J,Q,K,$);if(J.length>80*$){X=J[0],Y=J[1];let G=X,E=Y;for(let N=$;N<W;N+=$){let q=J[N],F=J[N+1];if(q<X)X=q;if(F<Y)Y=F;if(q>G)G=q;if(F>E)E=F}U=Math.max(G-X,E-Y),U=U!==0?32767/U:0}return j6(K,H,$,X,Y,U,0),H}function SG(J,Q,$,Z,W){let K;if(W===HE(J,Q,$,Z)>0)for(let H=Q;H<$;H+=Z)K=yY(H/Z|0,J[H],J[H+1],K);else for(let H=$-Z;H>=Q;H-=Z)K=yY(H/Z|0,J[H],J[H+1],K);if(K&&l7(K,K.next))v6(K),K=K.next;return K}function Q7(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(l7($,$.next)||BJ($.prev,$,$.next)===0)){if(v6($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function j6(J,Q,$,Z,W,K,H){if(!J)return;if(!H&&K)JE(J,Z,W,K);let X=J;while(J.prev!==J.next){let{prev:Y,next:U}=J;if(K?nN(J,Z,W,K):cN(J)){Q.push(Y.i,J.i,U.i),v6(J),J=U.next,X=U.next;continue}if(J=U,J===X){if(!H)j6(Q7(J),Q,$,Z,W,K,1);else if(H===1)J=sN(Q7(J),Q),j6(J,Q,$,Z,W,K,2);else if(H===2)iN(J,Q,$,Z,W,K);break}}}function cN(J){let Q=J.prev,$=J,Z=J.next;if(BJ(Q,$,Z)>=0)return!1;let W=Q.x,K=$.x,H=Z.x,X=Q.y,Y=$.y,U=Z.y,G=Math.min(W,K,H),E=Math.min(X,Y,U),N=Math.max(W,K,H),q=Math.max(X,Y,U),F=Z.next;while(F!==Q){if(F.x>=G&&F.x<=N&&F.y>=E&&F.y<=q&&C6(W,X,K,Y,H,U,F.x,F.y)&&BJ(F.prev,F,F.next)>=0)return!1;F=F.next}return!0}function nN(J,Q,$,Z){let W=J.prev,K=J,H=J.next;if(BJ(W,K,H)>=0)return!1;let X=W.x,Y=K.x,U=H.x,G=W.y,E=K.y,N=H.y,q=Math.min(X,Y,U),F=Math.min(G,E,N),R=Math.max(X,Y,U),D=Math.max(G,E,N),O=OK(q,F,Q,$,Z),V=OK(R,D,Q,$,Z),B=J.prevZ,I=J.nextZ;while(B&&B.z>=O&&I&&I.z<=V){if(B.x>=q&&B.x<=R&&B.y>=F&&B.y<=D&&B!==W&&B!==H&&C6(X,G,Y,E,U,N,B.x,B.y)&&BJ(B.prev,B,B.next)>=0)return!1;if(B=B.prevZ,I.x>=q&&I.x<=R&&I.y>=F&&I.y<=D&&I!==W&&I!==H&&C6(X,G,Y,E,U,N,I.x,I.y)&&BJ(I.prev,I,I.next)>=0)return!1;I=I.nextZ}while(B&&B.z>=O){if(B.x>=q&&B.x<=R&&B.y>=F&&B.y<=D&&B!==W&&B!==H&&C6(X,G,Y,E,U,N,B.x,B.y)&&BJ(B.prev,B,B.next)>=0)return!1;B=B.prevZ}while(I&&I.z<=V){if(I.x>=q&&I.x<=R&&I.y>=F&&I.y<=D&&I!==W&&I!==H&&C6(X,G,Y,E,U,N,I.x,I.y)&&BJ(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function sN(J,Q){let $=J;do{let Z=$.prev,W=$.next.next;if(!l7(Z,W)&&yG(Z,$,$.next,W)&&y6(Z,W)&&y6(W,Z))Q.push(Z.i,$.i,W.i),v6($),v6($.next),$=J=W;$=$.next}while($!==J);return Q7($)}function iN(J,Q,$,Z,W,K){let H=J;do{let X=H.next.next;while(X!==H.prev){if(H.i!==X.i&&ZE(H,X)){let Y=vG(H,X);H=Q7(H,H.next),Y=Q7(Y,Y.next),j6(H,Q,$,Z,W,K,0),j6(Y,Q,$,Z,W,K,0);return}X=X.next}H=H.next}while(H!==J)}function oN(J,Q,$,Z){let W=[];for(let K=0,H=Q.length;K<H;K++){let X=Q[K]*Z,Y=K<H-1?Q[K+1]*Z:J.length,U=SG(J,X,Y,Z,!1);if(U===U.next)U.steiner=!0;W.push($E(U))}W.sort(aN);for(let K=0;K<W.length;K++)$=rN(W[K],$);return $}function aN(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),W=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-W}}return $}function rN(J,Q){let $=tN(J,Q);if(!$)return Q;let Z=vG($,J);return Q7(Z,Z.next),Q7($,$.next)}function tN(J,Q){let $=Q,Z=J.x,W=J.y,K=-1/0,H;if(l7(J,$))return $;do{if(l7(J,$.next))return $.next;else if(W<=$.y&&W>=$.next.y&&$.next.y!==$.y){let E=$.x+(W-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=Z&&E>K){if(K=E,H=$.x<$.next.x?$:$.next,E===Z)return H}}$=$.next}while($!==Q);if(!H)return null;let X=H,Y=H.x,U=H.y,G=1/0;$=H;do{if(Z>=$.x&&$.x>=Y&&Z!==$.x&&jG(W<U?Z:K,W,Y,U,W<U?K:Z,W,$.x,$.y)){let E=Math.abs(W-$.y)/(Z-$.x);if(y6($,J)&&(E<G||E===G&&($.x>H.x||$.x===H.x&&eN(H,$))))H=$,G=E}$=$.next}while($!==X);return H}function eN(J,Q){return BJ(J.prev,J,Q.prev)<0&&BJ(Q.next,J,J.next)<0}function JE(J,Q,$,Z){let W=J;do{if(W.z===0)W.z=OK(W.x,W.y,Q,$,Z);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,QE(W)}function QE(J){let Q,$=1;do{let Z=J,W;J=null;let K=null;Q=0;while(Z){Q++;let H=Z,X=0;for(let U=0;U<$;U++)if(X++,H=H.nextZ,!H)break;let Y=$;while(X>0||Y>0&&H){if(X!==0&&(Y===0||!H||Z.z<=H.z))W=Z,Z=Z.nextZ,X--;else W=H,H=H.nextZ,Y--;if(K)K.nextZ=W;else J=W;W.prevZ=K,K=W}Z=H}K.nextZ=null,$*=2}while(Q>1);return J}function OK(J,Q,$,Z,W){return J=(J-$)*W|0,Q=(Q-Z)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function $E(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function jG(J,Q,$,Z,W,K,H,X){return(W-H)*(Q-X)>=(J-H)*(K-X)&&(J-H)*(Z-X)>=($-H)*(Q-X)&&($-H)*(K-X)>=(W-H)*(Z-X)}function C6(J,Q,$,Z,W,K,H,X){return!(J===H&&Q===X)&&jG(J,Q,$,Z,W,K,H,X)}function ZE(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!WE(J,Q)&&(y6(J,Q)&&y6(Q,J)&&KE(J,Q)&&(BJ(J.prev,J,Q.prev)||BJ(J,Q.prev,Q))||l7(J,Q)&&BJ(J.prev,J,J.next)>0&&BJ(Q.prev,Q,Q.next)>0)}function BJ(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function l7(J,Q){return J.x===Q.x&&J.y===Q.y}function yG(J,Q,$,Z){let W=F$(BJ(J,Q,$)),K=F$(BJ(J,Q,Z)),H=F$(BJ($,Z,J)),X=F$(BJ($,Z,Q));if(W!==K&&H!==X)return!0;if(W===0&&q$(J,$,Q))return!0;if(K===0&&q$(J,Z,Q))return!0;if(H===0&&q$($,J,Z))return!0;if(X===0&&q$($,Q,Z))return!0;return!1}function q$(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function F$(J){return J>0?1:J<0?-1:0}function WE(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&yG($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function y6(J,Q){return BJ(J.prev,J,J.next)<0?BJ(J,Q,J.next)>=0&&BJ(J,J.prev,Q)>=0:BJ(J,Q,J.prev)<0||BJ(J,J.next,Q)<0}function KE(J,Q){let $=J,Z=!1,W=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if($.y>K!==$.next.y>K&&$.next.y!==$.y&&W<($.next.x-$.x)*(K-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function vG(J,Q){let $=DK(J.i,J.x,J.y),Z=DK(Q.i,Q.x,Q.y),W=J.next,K=Q.prev;return J.next=Q,Q.prev=J,$.next=W,W.prev=$,Z.next=$,$.prev=Z,K.next=Z,Z.prev=K,Z}function yY(J,Q,$,Z){let W=DK(J,Q,$);if(!Z)W.prev=W,W.next=W;else W.next=Z.next,W.prev=Z,Z.next.prev=W,Z.next=W;return W}function v6(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function DK(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function HE(J,Q,$,Z){let W=0;for(let K=Q,H=$-Z;K<$;K+=Z)W+=(J[H]-J[K])*(J[K+1]+J[H+1]),H=K;return W}class fG{static triangulate(J,Q,$=2){return uN(J,Q,$)}}class O9{static area(J){let Q=J.length,$=0;for(let Z=Q-1,W=0;W<Q;Z=W++)$+=J[Z].x*J[W].y-J[W].x*J[Z].y;return $*0.5}static isClockWise(J){return O9.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],W=[];vY(J),fY($,J);let K=J.length;Q.forEach(vY);for(let X=0;X<Q.length;X++)Z.push(K),K+=Q[X].length,fY($,Q[X]);let H=fG.triangulate($,Z);for(let X=0;X<H.length;X+=3)W.push(H.slice(X,X+3));return W}}function vY(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function fY(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class E7 extends o0{constructor(J=new i9([new J0(0.5,0.5),new J0(-0.5,0.5),new J0(-0.5,-0.5),new J0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],W=[];for(let H=0,X=J.length;H<X;H++){let Y=J[H];K(Y)}this.setAttribute("position",new A0(Z,3)),this.setAttribute("uv",new A0(W,2)),this.computeVertexNormals();function K(H){let X=[],Y=Q.curveSegments!==void 0?Q.curveSegments:12,U=Q.steps!==void 0?Q.steps:1,G=Q.depth!==void 0?Q.depth:1,E=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,N=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,q=Q.bevelSize!==void 0?Q.bevelSize:N-0.1,F=Q.bevelOffset!==void 0?Q.bevelOffset:0,R=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,O=Q.UVGenerator!==void 0?Q.UVGenerator:XE,V,B=!1,I,_,P,M;if(D){V=D.getSpacedPoints(U),B=!0,E=!1;let Z0=D.isCatmullRomCurve3?D.closed:!1;I=D.computeFrenetFrames(U,Z0),_=new C,P=new C,M=new C}if(!E)R=0,N=0,q=0,F=0;let z=H.extractPoints(Y),w=z.shape,y=z.holes;if(!O9.isClockWise(w))w=w.reverse();for(let Z0=0,Y0=y.length;Z0<Y0;Z0++){let U0=y[Z0];if(O9.isClockWise(U0))y[Z0]=U0.reverse()}function p(Z0){let z0=Z0[0];for(let _0=1;_0<=Z0.length;_0++){let b0=_0%Z0.length,v0=Z0[b0],n0=v0.x-z0.x,$J=v0.y-z0.y,GJ=n0*n0+$J*$J,v=Math.max(Math.abs(v0.x),Math.abs(v0.y),Math.abs(z0.x),Math.abs(z0.y)),PJ=0.000000000000000000010000000000000001*v*v;if(GJ<=PJ){Z0.splice(b0,1),_0--;continue}z0=v0}}p(w),y.forEach(p);let h=y.length,b=w;for(let Z0=0;Z0<h;Z0++){let Y0=y[Z0];w=w.concat(Y0)}function n(Z0,Y0,U0){if(!Y0)j0("ExtrudeGeometry: vec does not exist");return Z0.clone().addScaledVector(Y0,U0)}let i=w.length;function x(Z0,Y0,U0){let z0,_0,b0,v0=Z0.x-Y0.x,n0=Z0.y-Y0.y,$J=U0.x-Z0.x,GJ=U0.y-Z0.y,v=v0*v0+n0*n0,PJ=v0*GJ-n0*$J;if(Math.abs(PJ)>Number.EPSILON){let a0=Math.sqrt(v),zJ=Math.sqrt($J*$J+GJ*GJ),$0=Y0.x-n0/a0,HJ=Y0.y+v0/a0,l0=U0.x-GJ/zJ,u0=U0.y+$J/zJ,RJ=((l0-$0)*GJ-(u0-HJ)*$J)/(v0*GJ-n0*$J);z0=$0+v0*RJ-Z0.x,_0=HJ+n0*RJ-Z0.y;let k=z0*z0+_0*_0;if(k<=2)return new J0(z0,_0);else b0=Math.sqrt(k/2)}else{let a0=!1;if(v0>Number.EPSILON){if($J>Number.EPSILON)a0=!0}else if(v0<-Number.EPSILON){if($J<-Number.EPSILON)a0=!0}else if(Math.sign(n0)===Math.sign(GJ))a0=!0;if(a0)z0=-n0,_0=v0,b0=Math.sqrt(v);else z0=v0,_0=n0,b0=Math.sqrt(v/2)}return new J0(z0/b0,_0/b0)}let W0=[];for(let Z0=0,Y0=b.length,U0=Y0-1,z0=Z0+1;Z0<Y0;Z0++,U0++,z0++){if(U0===Y0)U0=0;if(z0===Y0)z0=0;W0[Z0]=x(b[Z0],b[U0],b[z0])}let s=[],t,P0=W0.concat();for(let Z0=0,Y0=h;Z0<Y0;Z0++){let U0=y[Z0];t=[];for(let z0=0,_0=U0.length,b0=_0-1,v0=z0+1;z0<_0;z0++,b0++,v0++){if(b0===_0)b0=0;if(v0===_0)v0=0;t[z0]=x(U0[z0],U0[b0],U0[v0])}s.push(t),P0=P0.concat(t)}let R0;if(R===0)R0=O9.triangulateShape(b,y);else{let Z0=[],Y0=[];for(let U0=0;U0<R;U0++){let z0=U0/R,_0=N*Math.cos(z0*Math.PI/2),b0=q*Math.sin(z0*Math.PI/2)+F;for(let v0=0,n0=b.length;v0<n0;v0++){let $J=n(b[v0],W0[v0],b0);if(B0($J.x,$J.y,-_0),z0===0)Z0.push($J)}for(let v0=0,n0=h;v0<n0;v0++){let $J=y[v0];t=s[v0];let GJ=[];for(let v=0,PJ=$J.length;v<PJ;v++){let a0=n($J[v],t[v],b0);if(B0(a0.x,a0.y,-_0),z0===0)GJ.push(a0)}if(z0===0)Y0.push(GJ)}}R0=O9.triangulateShape(Z0,Y0)}let e=R0.length,X0=q+F;for(let Z0=0;Z0<i;Z0++){let Y0=E?n(w[Z0],P0[Z0],X0):w[Z0];if(!B)B0(Y0.x,Y0.y,0);else P.copy(I.normals[0]).multiplyScalar(Y0.x),_.copy(I.binormals[0]).multiplyScalar(Y0.y),M.copy(V[0]).add(P).add(_),B0(M.x,M.y,M.z)}for(let Z0=1;Z0<=U;Z0++)for(let Y0=0;Y0<i;Y0++){let U0=E?n(w[Y0],P0[Y0],X0):w[Y0];if(!B)B0(U0.x,U0.y,G/U*Z0);else P.copy(I.normals[Z0]).multiplyScalar(U0.x),_.copy(I.binormals[Z0]).multiplyScalar(U0.y),M.copy(V[Z0]).add(P).add(_),B0(M.x,M.y,M.z)}for(let Z0=R-1;Z0>=0;Z0--){let Y0=Z0/R,U0=N*Math.cos(Y0*Math.PI/2),z0=q*Math.sin(Y0*Math.PI/2)+F;for(let _0=0,b0=b.length;_0<b0;_0++){let v0=n(b[_0],W0[_0],z0);B0(v0.x,v0.y,G+U0)}for(let _0=0,b0=y.length;_0<b0;_0++){let v0=y[_0];t=s[_0];for(let n0=0,$J=v0.length;n0<$J;n0++){let GJ=n(v0[n0],t[n0],z0);if(!B)B0(GJ.x,GJ.y,G+U0);else B0(GJ.x,GJ.y+V[U-1].y,V[U-1].x+U0)}}}w0(),h0();function w0(){let Z0=Z.length/3;if(E){let Y0=0,U0=i*Y0;for(let z0=0;z0<e;z0++){let _0=R0[z0];t0(_0[2]+U0,_0[1]+U0,_0[0]+U0)}Y0=U+R*2,U0=i*Y0;for(let z0=0;z0<e;z0++){let _0=R0[z0];t0(_0[0]+U0,_0[1]+U0,_0[2]+U0)}}else{for(let Y0=0;Y0<e;Y0++){let U0=R0[Y0];t0(U0[2],U0[1],U0[0])}for(let Y0=0;Y0<e;Y0++){let U0=R0[Y0];t0(U0[0]+i*U,U0[1]+i*U,U0[2]+i*U)}}$.addGroup(Z0,Z.length/3-Z0,0)}function h0(){let Z0=Z.length/3,Y0=0;x0(b,Y0),Y0+=b.length;for(let U0=0,z0=y.length;U0<z0;U0++){let _0=y[U0];x0(_0,Y0),Y0+=_0.length}$.addGroup(Z0,Z.length/3-Z0,1)}function x0(Z0,Y0){let U0=Z0.length;while(--U0>=0){let z0=U0,_0=U0-1;if(_0<0)_0=Z0.length-1;for(let b0=0,v0=U+R*2;b0<v0;b0++){let n0=i*b0,$J=i*(b0+1),GJ=Y0+z0+n0,v=Y0+_0+n0,PJ=Y0+_0+$J,a0=Y0+z0+$J;e0(GJ,v,PJ,a0)}}}function B0(Z0,Y0,U0){X.push(Z0),X.push(Y0),X.push(U0)}function t0(Z0,Y0,U0){m0(Z0),m0(Y0),m0(U0);let z0=Z.length/3,_0=O.generateTopUV($,Z,z0-3,z0-2,z0-1);r0(_0[0]),r0(_0[1]),r0(_0[2])}function e0(Z0,Y0,U0,z0){m0(Z0),m0(Y0),m0(z0),m0(Y0),m0(U0),m0(z0);let _0=Z.length/3,b0=O.generateSideWallUV($,Z,_0-6,_0-3,_0-2,_0-1);r0(b0[0]),r0(b0[1]),r0(b0[3]),r0(b0[1]),r0(b0[2]),r0(b0[3])}function m0(Z0){Z.push(X[Z0*3+0]),Z.push(X[Z0*3+1]),Z.push(X[Z0*3+2])}function r0(Z0){W.push(Z0.x),W.push(Z0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return YE(Q,$,J)}static fromJSON(J,Q){let $=[];for(let W=0,K=J.shapes.length;W<K;W++){let H=Q[J.shapes[W]];$.push(H)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new P$[Z.type]().fromJSON(Z);return new E7($,J.options)}}var XE={generateTopUV:function(J,Q,$,Z,W){let K=Q[$*3],H=Q[$*3+1],X=Q[Z*3],Y=Q[Z*3+1],U=Q[W*3],G=Q[W*3+1];return[new J0(K,H),new J0(X,Y),new J0(U,G)]},generateSideWallUV:function(J,Q,$,Z,W,K){let H=Q[$*3],X=Q[$*3+1],Y=Q[$*3+2],U=Q[Z*3],G=Q[Z*3+1],E=Q[Z*3+2],N=Q[W*3],q=Q[W*3+1],F=Q[W*3+2],R=Q[K*3],D=Q[K*3+1],O=Q[K*3+2];if(Math.abs(X-G)<Math.abs(H-U))return[new J0(H,1-Y),new J0(U,1-E),new J0(N,1-F),new J0(R,1-O)];else return[new J0(X,1-Y),new J0(G,1-E),new J0(q,1-F),new J0(D,1-O)]}};function YE(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,W=J.length;Z<W;Z++){let K=J[Z];$.shapes.push(K.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class GQ extends q8{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],W=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Z,W,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new GQ(J.radius,J.detail)}}class F8 extends o0{constructor(J=[new J0(0,-0.5),new J0(0.5,0),new J0(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=d0(Z,0,Math.PI*2);let W=[],K=[],H=[],X=[],Y=[],U=1/Q,G=new C,E=new J0,N=new C,q=new C,F=new C,R=0,D=0;for(let O=0;O<=J.length-1;O++)switch(O){case 0:R=J[O+1].x-J[O].x,D=J[O+1].y-J[O].y,N.x=D*1,N.y=-R,N.z=D*0,F.copy(N),N.normalize(),X.push(N.x,N.y,N.z);break;case J.length-1:F.normalize(),X.push(F.x,F.y,F.z);break;default:R=J[O+1].x-J[O].x,D=J[O+1].y-J[O].y,N.x=D*1,N.y=-R,N.z=D*0,q.copy(N),N.x+=F.x,N.y+=F.y,N.z+=F.z,N.normalize(),X.push(N.x,N.y,N.z),F.copy(q)}for(let O=0;O<=Q;O++){let V=$+O*U*Z,B=Math.sin(V),I=Math.cos(V);for(let _=0;_<=J.length-1;_++){G.x=J[_].x*B,G.y=J[_].y,G.z=J[_].x*I,K.push(G.x,G.y,G.z),E.x=O/Q,E.y=_/(J.length-1),H.push(E.x,E.y);let P=X[3*_+0]*B,M=X[3*_+1],z=X[3*_+0]*I;Y.push(P,M,z)}}for(let O=0;O<Q;O++)for(let V=0;V<J.length-1;V++){let B=V+O*J.length,I=B,_=B+J.length,P=B+J.length+1,M=B+1;W.push(I,_,M),W.push(P,M,_)}this.setIndex(W),this.setAttribute("position",new A0(K,3)),this.setAttribute("uv",new A0(H,2)),this.setAttribute("normal",new A0(Y,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new F8(J.points,J.segments,J.phiStart,J.phiLength)}}class K6 extends q8{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new K6(J.radius,J.detail)}}class o9 extends o0{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let W=J/2,K=Q/2,H=Math.floor($),X=Math.floor(Z),Y=H+1,U=X+1,G=J/H,E=Q/X,N=[],q=[],F=[],R=[];for(let D=0;D<U;D++){let O=D*E-K;for(let V=0;V<Y;V++){let B=V*G-W;q.push(B,-O,0),F.push(0,0,1),R.push(V/H),R.push(1-D/X)}}for(let D=0;D<X;D++)for(let O=0;O<H;O++){let V=O+Y*D,B=O+Y*(D+1),I=O+1+Y*(D+1),_=O+1+Y*D;N.push(V,B,_),N.push(B,I,_)}this.setIndex(N),this.setAttribute("position",new A0(q,3)),this.setAttribute("normal",new A0(F,3)),this.setAttribute("uv",new A0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new o9(J.width,J.height,J.widthSegments,J.heightSegments)}}class q7 extends o0{constructor(J=0.5,Q=1,$=32,Z=1,W=0,K=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:W,thetaLength:K},$=Math.max(3,$),Z=Math.max(1,Z);let H=[],X=[],Y=[],U=[],G=J,E=(Q-J)/Z,N=new C,q=new J0;for(let F=0;F<=Z;F++){for(let R=0;R<=$;R++){let D=W+R/$*K;N.x=G*Math.cos(D),N.y=G*Math.sin(D),X.push(N.x,N.y,N.z),Y.push(0,0,1),q.x=(N.x/Q+1)/2,q.y=(N.y/Q+1)/2,U.push(q.x,q.y)}G+=E}for(let F=0;F<Z;F++){let R=F*($+1);for(let D=0;D<$;D++){let O=D+R,V=O,B=O+$+1,I=O+$+2,_=O+1;H.push(V,B,_),H.push(B,I,_)}}this.setIndex(H),this.setAttribute("position",new A0(X,3)),this.setAttribute("normal",new A0(Y,3)),this.setAttribute("uv",new A0(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new q7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class F7 extends o0{constructor(J=new i9([new J0(0,0.5),new J0(-0.5,-0.5),new J0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],Z=[],W=[],K=[],H=0,X=0;if(Array.isArray(J)===!1)Y(J);else for(let U=0;U<J.length;U++)Y(J[U]),this.addGroup(H,X,U),H+=X,X=0;this.setIndex($),this.setAttribute("position",new A0(Z,3)),this.setAttribute("normal",new A0(W,3)),this.setAttribute("uv",new A0(K,2));function Y(U){let G=Z.length/3,E=U.extractPoints(Q),N=E.shape,q=E.holes;if(O9.isClockWise(N)===!1)N=N.reverse();for(let R=0,D=q.length;R<D;R++){let O=q[R];if(O9.isClockWise(O)===!0)q[R]=O.reverse()}let F=O9.triangulateShape(N,q);for(let R=0,D=q.length;R<D;R++){let O=q[R];N=N.concat(O)}for(let R=0,D=N.length;R<D;R++){let O=N[R];Z.push(O.x,O.y,0),W.push(0,0,1),K.push(O.x,O.y)}for(let R=0,D=F.length;R<D;R++){let O=F[R],V=O[0]+G,B=O[1]+G,I=O[2]+G;$.push(V,B,I),X+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return UE(Q,J)}static fromJSON(J,Q){let $=[];for(let Z=0,W=J.shapes.length;Z<W;Z++){let K=Q[J.shapes[Z]];$.push(K)}return new F7($,J.curveSegments)}}function UE(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,Z=J.length;$<Z;$++){let W=J[$];Q.shapes.push(W.uuid)}else Q.shapes.push(J.uuid);return Q}class h9 extends o0{constructor(J=1,Q=32,$=16,Z=0,W=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:W,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let X=Math.min(K+H,Math.PI),Y=0,U=[],G=new C,E=new C,N=[],q=[],F=[],R=[];for(let D=0;D<=$;D++){let O=[],V=D/$,B=K+V*H,I=J*Math.cos(B),_=Math.sqrt(J*J-I*I),P=0;if(D===0&&K===0)P=0.5/Q;else if(D===$&&X===Math.PI)P=-0.5/Q;for(let M=0;M<=Q;M++){let z=M/Q,w=Z+z*W;G.x=-_*Math.cos(w),G.y=I,G.z=_*Math.sin(w),q.push(G.x,G.y,G.z),E.copy(G).normalize(),F.push(E.x,E.y,E.z),R.push(z+P,1-V),O.push(Y++)}U.push(O)}for(let D=0;D<$;D++)for(let O=0;O<Q;O++){let V=U[D][O+1],B=U[D][O],I=U[D+1][O],_=U[D+1][O+1];if(D!==0||K>0)N.push(V,B,_);if(D!==$-1||X<Math.PI)N.push(B,I,_)}this.setIndex(N),this.setAttribute("position",new A0(q,3)),this.setAttribute("normal",new A0(F,3)),this.setAttribute("uv",new A0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new h9(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class NQ extends q8{constructor(J=1,Q=0){let $=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],Z=[2,1,0,0,3,2,1,3,0,2,3,1];super($,Z,J,Q);this.type="TetrahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new NQ(J.radius,J.detail)}}class a9 extends o0{constructor(J=1,Q=0.4,$=12,Z=48,W=Math.PI*2,K=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:W,thetaStart:K,thetaLength:H},$=Math.floor($),Z=Math.floor(Z);let X=[],Y=[],U=[],G=[],E=new C,N=new C,q=new C;for(let F=0;F<=$;F++){let R=K+F/$*H;for(let D=0;D<=Z;D++){let O=D/Z*W;N.x=(J+Q*Math.cos(R))*Math.cos(O),N.y=(J+Q*Math.cos(R))*Math.sin(O),N.z=Q*Math.sin(R),Y.push(N.x,N.y,N.z),E.x=J*Math.cos(O),E.y=J*Math.sin(O),q.subVectors(N,E).normalize(),U.push(q.x,q.y,q.z),G.push(D/Z),G.push(F/$)}}for(let F=1;F<=$;F++)for(let R=1;R<=Z;R++){let D=(Z+1)*F+R-1,O=(Z+1)*(F-1)+R-1,V=(Z+1)*(F-1)+R,B=(Z+1)*F+R;X.push(D,O,B),X.push(O,V,B)}this.setIndex(X),this.setAttribute("position",new A0(Y,3)),this.setAttribute("normal",new A0(U,3)),this.setAttribute("uv",new A0(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class EQ extends o0{constructor(J=1,Q=0.4,$=64,Z=8,W=2,K=3){super();this.type="TorusKnotGeometry",this.parameters={radius:J,tube:Q,tubularSegments:$,radialSegments:Z,p:W,q:K},$=Math.floor($),Z=Math.floor(Z);let H=[],X=[],Y=[],U=[],G=new C,E=new C,N=new C,q=new C,F=new C,R=new C,D=new C;for(let V=0;V<=$;++V){let B=V/$*W*Math.PI*2;O(B,W,K,J,N),O(B+0.01,W,K,J,q),R.subVectors(q,N),D.addVectors(q,N),F.crossVectors(R,D),D.crossVectors(F,R),F.normalize(),D.normalize();for(let I=0;I<=Z;++I){let _=I/Z*Math.PI*2,P=-Q*Math.cos(_),M=Q*Math.sin(_);G.x=N.x+(P*D.x+M*F.x),G.y=N.y+(P*D.y+M*F.y),G.z=N.z+(P*D.z+M*F.z),X.push(G.x,G.y,G.z),E.subVectors(G,N).normalize(),Y.push(E.x,E.y,E.z),U.push(V/$),U.push(I/Z)}}for(let V=1;V<=$;V++)for(let B=1;B<=Z;B++){let I=(Z+1)*(V-1)+(B-1),_=(Z+1)*V+(B-1),P=(Z+1)*V+B,M=(Z+1)*(V-1)+B;H.push(I,_,M),H.push(_,P,M)}this.setIndex(H),this.setAttribute("position",new A0(X,3)),this.setAttribute("normal",new A0(Y,3)),this.setAttribute("uv",new A0(U,2));function O(V,B,I,_,P){let M=Math.cos(V),z=Math.sin(V),w=I/B*V,y=Math.cos(w);P.x=_*(2+y)*0.5*M,P.y=_*(2+y)*z*0.5,P.z=_*Math.sin(w)*0.5}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new EQ(J.radius,J.tube,J.tubularSegments,J.radialSegments,J.p,J.q)}}class qQ extends o0{constructor(J=new YQ(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),Q=64,$=1,Z=8,W=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:W};let K=J.computeFrenetFrames(Q,W);this.tangents=K.tangents,this.normals=K.normals,this.binormals=K.binormals;let H=new C,X=new C,Y=new J0,U=new C,G=[],E=[],N=[],q=[];F(),this.setIndex(q),this.setAttribute("position",new A0(G,3)),this.setAttribute("normal",new A0(E,3)),this.setAttribute("uv",new A0(N,2));function F(){for(let V=0;V<Q;V++)R(V);R(W===!1?Q:0),O(),D()}function R(V){U=J.getPointAt(V/Q,U);let B=K.normals[V],I=K.binormals[V];for(let _=0;_<=Z;_++){let P=_/Z*Math.PI*2,M=Math.sin(P),z=-Math.cos(P);X.x=z*B.x+M*I.x,X.y=z*B.y+M*I.y,X.z=z*B.z+M*I.z,X.normalize(),E.push(X.x,X.y,X.z),H.x=U.x+$*X.x,H.y=U.y+$*X.y,H.z=U.z+$*X.z,G.push(H.x,H.y,H.z)}}function D(){for(let V=1;V<=Q;V++)for(let B=1;B<=Z;B++){let I=(Z+1)*(V-1)+(B-1),_=(Z+1)*V+(B-1),P=(Z+1)*V+B,M=(Z+1)*(V-1)+B;q.push(I,_,M),q.push(_,P,M)}}function O(){for(let V=0;V<=Q;V++)for(let B=0;B<=Z;B++)Y.x=V/Q,Y.y=B/Z,N.push(Y.x,Y.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this.tangents=J.tangents,this.normals=J.normals,this.binormals=J.binormals,this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new qQ(new P$[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class cZ extends o0{constructor(J=null){super();if(this.type="WireframeGeometry",this.parameters={geometry:J},J!==null){let Q=[],$=new Set,Z=new C,W=new C;if(J.index!==null){let K=J.attributes.position,H=J.index,X=J.groups;if(X.length===0)X=[{start:0,count:H.count,materialIndex:0}];for(let Y=0,U=X.length;Y<U;++Y){let G=X[Y],E=G.start,N=G.count;for(let q=E,F=Math.min(H.count,E+N);q<F;q+=3)for(let R=0;R<3;R++){let D=H.getX(q+R),O=H.getX(q+(R+1)%3);if(Z.fromBufferAttribute(K,D),W.fromBufferAttribute(K,O),bY(Z,W,$)===!0)Q.push(Z.x,Z.y,Z.z),Q.push(W.x,W.y,W.z)}}}else{let K=J.attributes.position;for(let H=0,X=K.count/3;H<X;H++)for(let Y=0;Y<3;Y++){let U=3*H+Y,G=3*H+(Y+1)%3;if(Z.fromBufferAttribute(K,U),W.fromBufferAttribute(K,G),bY(Z,W,$)===!0)Q.push(Z.x,Z.y,Z.z),Q.push(W.x,W.y,W.z)}}this.setAttribute("position",new A0(Q,3))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}}function bY(J,Q,$){let Z=`${J.x},${J.y},${J.z}-${Q.x},${Q.y},${Q.z}`,W=`${Q.x},${Q.y},${Q.z}-${J.x},${J.y},${J.z}`;if($.has(Z)===!0||$.has(W)===!0)return!1;else return $.add(Z),$.add(W),!0}var hY=Object.freeze({__proto__:null,BoxGeometry:k9,CapsuleGeometry:ZQ,CircleGeometry:N7,ConeGeometry:Z6,CylinderGeometry:U9,DodecahedronGeometry:WQ,EdgesGeometry:gZ,ExtrudeGeometry:E7,IcosahedronGeometry:GQ,LatheGeometry:F8,OctahedronGeometry:K6,PlaneGeometry:o9,PolyhedronGeometry:q8,RingGeometry:q7,ShapeGeometry:F7,SphereGeometry:h9,TetrahedronGeometry:NQ,TorusGeometry:a9,TorusKnotGeometry:EQ,TubeGeometry:qQ,WireframeGeometry:cZ});class nZ extends vJ{constructor(J){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new D0(0),this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.fog=J.fog,this}}function O7(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let W=J[$][Z];if(xY(W))if(W.isRenderTargetTexture)O0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=W.clone();else if(Array.isArray(W))if(xY(W[0])){let K=[];for(let H=0,X=W.length;H<X;H++)K[H]=W[H].clone();Q[$][Z]=K}else Q[$][Z]=W.slice();else Q[$][Z]=W}}return Q}function nJ(J){let Q={};for(let $=0;$<J.length;$++){let Z=O7(J[$]);for(let W in Z)Q[W]=Z[W]}return Q}function xY(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function GE(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function yH(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return KJ.workingColorSpace}var vH={clone:O7,merge:nJ},NE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,EE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class x9 extends vJ{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NE,this.fragmentShader=EE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=O7(J.uniforms),this.uniformsGroups=GE(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let K=this.uniforms[Z].value;if(K&&K.isTexture)Q.uniforms[Z]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[Z]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[Z]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[Z]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[Z]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[Z]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[Z]={type:"m4",value:K.toArray()};else Q.uniforms[Z]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new D0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new J0().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new C().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new NJ().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new i0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new c0().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class FQ extends x9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sJ extends vJ{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new D0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new D0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new D9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class r9 extends sJ{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new J0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new D0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new D0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new D0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get reflectivity(){return d0(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(J){this.ior=(1+0.4*J)/(1-0.4*J)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return gJ('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){gJ('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class sZ extends vJ{constructor(J){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new D0(16777215),this.specular=new D0(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new D0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new D9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.specular.copy(J.specular),this.shininess=J.shininess,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class iZ extends vJ{constructor(J){super();this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new D0(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new D0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.gradientMap=J.gradientMap,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.alphaMap=J.alphaMap,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}class oZ extends vJ{constructor(J){super();this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(J)}copy(J){return super.copy(J),this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.flatShading=J.flatShading,this}}class aZ extends vJ{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new D0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new D0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new D9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class OQ extends vJ{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class DQ extends vJ{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}class rZ extends vJ{constructor(J){super();this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new D0(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={MATCAP:""},this.color.copy(J.color),this.matcap=J.matcap,this.map=J.map,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.alphaMap=J.alphaMap,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.flatShading=J.flatShading,this.fog=J.fog,this}}class tZ extends pJ{constructor(J){super();this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(J)}copy(J){return super.copy(J),this.scale=J.scale,this.dashSize=J.dashSize,this.gapSize=J.gapSize,this}}function w9(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function x7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}function bG(J){function Q(W,K){return J[W]-J[K]}let $=J.length,Z=Array($);for(let W=0;W!==$;++W)Z[W]=W;return Z.sort(Q),Z}function MK(J,Q,$){let Z=J.length,W=new J.constructor(Z);for(let K=0,H=0;H!==Z;++K){let X=$[K]*Q;for(let Y=0;Y!==Q;++Y)W[H++]=J[X+Y]}return W}function hG(J,Q,$,Z){let W=1,K=J[0];while(K!==void 0&&K[Z]===void 0)K=J[W++];if(K===void 0)return;let H=K[Z];if(H===void 0)return;if(Array.isArray(H))do{if(H=K[Z],H!==void 0)Q.push(K.time),$.push(...H);K=J[W++]}while(K!==void 0);else if(H.toArray!==void 0)do{if(H=K[Z],H!==void 0)Q.push(K.time),H.toArray($,$.length);K=J[W++]}while(K!==void 0);else do{if(H=K[Z],H!==void 0)Q.push(K.time),$.push(H);K=J[W++]}while(K!==void 0)}function qE(J,Q,$,Z,W=30){let K=J.clone();K.name=Q;let H=[];for(let Y=0;Y<K.tracks.length;++Y){let U=K.tracks[Y],G=U.getValueSize(),E=[],N=[];for(let q=0;q<U.times.length;++q){let F=U.times[q]*W;if(F<$||F>=Z)continue;E.push(U.times[q]);for(let R=0;R<G;++R)N.push(U.values[q*G+R])}if(E.length===0)continue;U.times=w9(E,U.times.constructor),U.values=w9(N,U.values.constructor),H.push(U)}K.tracks=H;let X=1/0;for(let Y=0;Y<K.tracks.length;++Y)if(X>K.tracks[Y].times[0])X=K.tracks[Y].times[0];for(let Y=0;Y<K.tracks.length;++Y)K.tracks[Y].shift(-1*X);return K.resetDuration(),K}function FE(J,Q=0,$=J,Z=30){if(Z<=0)Z=30;let W=$.tracks.length,K=Q/Z;for(let H=0;H<W;++H){let X=$.tracks[H],Y=X.ValueTypeName;if(Y==="bool"||Y==="string")continue;let U=J.tracks.find(function(O){return O.name===X.name&&O.ValueTypeName===Y});if(U===void 0)continue;let G=0,E=X.getValueSize();if(X.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)G=E/3;let N=0,q=U.getValueSize();if(U.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)N=q/3;let F=X.times.length-1,R;if(K<=X.times[0]){let O=G,V=E-G;R=X.values.slice(O,V)}else if(K>=X.times[F]){let O=F*E+G,V=O+E-G;R=X.values.slice(O,V)}else{let O=X.createInterpolant();O.evaluate(K),R=O.resultBuffer.slice()}if(Y==="quaternion")new jJ().fromArray(R).normalize().conjugate().toArray(R);let D=U.times.length;for(let O=0;O<D;++O)if(Y==="quaternion")for(let V=0;V<q;V+=4){let B=O*q+V;jJ.multiplyQuaternionsFlat(U.values,B,R,0,U.values,B)}else{let V=O*q+N,B=q-N*2;for(let I=0;I<B;++I)U.values[V+I]-=R[I]}}return J.blendMode=2501,J}class fH{static convertArray(J,Q){return w9(J,Q)}static isTypedArray(J){return BG(J)}static hasTangents(J){return x7(J)}static getKeyframeOrder(J){return bG(J)}static sortedArray(J,Q,$){return MK(J,Q,$)}static flattenJSON(J,Q,$,Z){hG(J,Q,$,Z)}static subclip(J,Q,$,Z,W=30){return qE(J,Q,$,Z,W)}static makeClipAdditive(J,Q=0,$=J,Z=30){return FE(J,Q,$,Z)}}class b8{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],W=Q[$-1];J:{Q:{let K;$:{Z:if(!(J<Z)){for(let H=$+2;;){if(Z===void 0){if(J<W)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(W=Z,Z=Q[++$],J<Z)break Q}K=Q.length;break $}if(!(J>=W)){let H=Q[1];if(J<H)$=2,W=H;for(let X=$-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(Z=W,W=Q[--$-1],J>=W)break Q}K=$,$=0;break $}break J}while($<K){let H=$+K>>>1;if(J<Q[H])K=H;else $=H+1}if(Z=Q[$],W=Q[$-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,W,Z)}return this.interpolate_($,W,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,W=J*Z;for(let K=0;K!==Z;++K)Q[K]=$[W+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class eZ extends b8{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,W=J-2,K=J+1,H=Z[W],X=Z[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,H=2*Q-$;break;case 2402:W=Z.length-2,H=Q+Z[W]-Z[W+1];break;default:W=J,H=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,X=2*$-Q;break;case 2402:K=1,X=$+Z[1]-Z[0];break;default:K=J-1,X=Q}let Y=($-Q)*0.5,U=this.valueSize;this._weightPrev=Y/(Q-H),this._weightNext=Y/(X-$),this._offsetPrev=W*U,this._offsetNext=K*U}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=J*H,Y=X-H,U=this._offsetPrev,G=this._offsetNext,E=this._weightPrev,N=this._weightNext,q=($-Q)/(Z-Q),F=q*q,R=F*q,D=-E*R+2*E*F-E*q,O=(1+E)*R+(-1.5-2*E)*F+(-0.5+E)*q+1,V=(-1-N)*R+(1.5+N)*F+0.5*q,B=N*R-N*F;for(let I=0;I!==H;++I)W[I]=D*K[U+I]+O*K[Y+I]+V*K[X+I]+B*K[G+I];return W}}class MQ extends b8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=J*H,Y=X-H,U=($-Q)/(Z-Q),G=1-U;for(let E=0;E!==H;++E)W[E]=K[Y+E]*G+K[X+E]*U;return W}}class JW extends b8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class QW extends b8{interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=J*H,Y=X-H,U=this.inTangents,G=this.outTangents;if(!U||!G){let q=($-Q)/(Z-Q),F=1-q;for(let R=0;R!==H;++R)W[R]=K[Y+R]*F+K[X+R]*q;return W}let E=H*2,N=J-1;for(let q=0;q!==H;++q){let F=K[Y+q],R=K[X+q],D=N*E+q*2,O=G[D],V=G[D+1],B=J*E+q*2,I=U[B],_=U[B+1],P=DE($,Q,O,I,Z);W[q]=xG(P,F,V,_,R)}return W}}function xG(J,Q,$,Z,W){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*Z+J*J*J*W}function OE(J,Q,$,Z,W){let K=1-J;return 3*K*K*($-Q)+6*K*J*(Z-$)+3*J*J*(W-Z)}function DE(J,Q,$,Z,W){let K=(J-Q)/(W-Q);for(let H=0;H<8;H++){let X=xG(K,Q,$,Z,W)-J;if(Math.abs(X)<0.0000000001)break;let Y=OE(K,Q,$,Z,W);if(Math.abs(Y)<0.0000000001)break;K=Math.max(0,Math.min(1,K-X/Y))}return K}class $9{constructor(J,Q,$,Z){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=w9(Q,this.TimeBufferType),this.values=w9($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:w9(J.times,Array),values:w9(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(x7(J.settings))$.settings={inTangents:w9(J.settings.inTangents,Array),outTangents:w9(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new JW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new MQ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new eZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new QW(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return O0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(x7(this.settings))gY(this.settings.inTangents,J),gY(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(x7(this.settings))pY(this.settings.inTangents,J),pY(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,W=0,K=Z-1;while(W!==Z&&$[W]<J)++W;while(K!==-1&&$[K]>Q)--K;if(++K,W!==0||K!==Z){if(W>=K)K=Math.max(K,1),W=K-1;let H=this.getValueSize();this.times=$.slice(W,K),this.values=this.values.slice(W*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)j0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,W=$.length;if(W===0)j0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==W;H++){let X=$[H];if(typeof X==="number"&&isNaN(X)){j0("KeyframeTrack: Time is not a valid number.",this,H,X),J=!1;break}if(K!==null&&K>X){j0("KeyframeTrack: Out of order keys.",this,H,X,K),J=!1;break}K=X}if(Z!==void 0){if(BG(Z))for(let H=0,X=Z.length;H!==X;++H){let Y=Z[H];if(isNaN(Y)){j0("KeyframeTrack: Value is not a valid number.",this,H,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,W=J.length-1,K=1;for(let H=1;H<W;++H){let X=!1,Y=J[H],U=J[H+1];if(Y!==U&&(H!==1||Y!==J[0]))if(!Z){let G=H*$,E=G-$,N=G+$;for(let q=0;q!==$;++q){let F=Q[G+q];if(F!==Q[E+q]||F!==Q[N+q]){X=!0;break}}}else X=!0;if(X){if(H!==K){J[K]=J[H];let G=H*$,E=K*$;for(let N=0;N!==$;++N)Q[E+N]=Q[G+N]}++K}}if(W>0){J[K]=J[W];for(let H=W*$,X=K*$,Y=0;Y!==$;++Y)Q[X+Y]=Q[H+Y];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,x7(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function gY(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function pY(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}$9.prototype.ValueTypeName="";$9.prototype.TimeBufferType=Float32Array;$9.prototype.ValueBufferType=Float32Array;$9.prototype.DefaultInterpolation=2301;class O8 extends $9{constructor(J,Q,$){super(J,Q,$)}}O8.prototype.ValueTypeName="bool";O8.prototype.ValueBufferType=Array;O8.prototype.DefaultInterpolation=2300;O8.prototype.InterpolantFactoryMethodLinear=void 0;O8.prototype.InterpolantFactoryMethodSmooth=void 0;class RQ extends $9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}RQ.prototype.ValueTypeName="color";class H6 extends $9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}H6.prototype.ValueTypeName="number";class $W extends b8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=($-Q)/(Z-Q),Y=J*H;for(let U=Y+H;Y!==U;Y+=4)jJ.slerpFlat(W,0,K,Y-H,K,Y,X);return W}}class X6 extends $9{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new $W(this.times,this.values,this.getValueSize(),J)}}X6.prototype.ValueTypeName="quaternion";X6.prototype.InterpolantFactoryMethodSmooth=void 0;class D8 extends $9{constructor(J,Q,$){super(J,Q,$)}}D8.prototype.ValueTypeName="string";D8.prototype.ValueBufferType=Array;D8.prototype.DefaultInterpolation=2300;D8.prototype.InterpolantFactoryMethodLinear=void 0;D8.prototype.InterpolantFactoryMethodSmooth=void 0;class LQ extends $9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}LQ.prototype.ValueTypeName="vector";class $7{constructor(J="",Q=-1,$=[],Z=2500){if(this.name=J,this.tracks=$,this.duration=Q,this.blendMode=Z,this.uuid=R9(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],$=J.tracks,Z=1/(J.fps||1);for(let K=0,H=$.length;K!==H;++K)Q.push(RE($[K]).scale(Z));let W=new this(J.name,J.duration,Q,J.blendMode);return W.uuid=J.uuid,W.userData=JSON.parse(J.userData||"{}"),W}static toJSON(J){let Q=[],$=J.tracks,Z={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let W=0,K=$.length;W!==K;++W)Q.push($9.toJSON($[W]));return Z}static CreateFromMorphTargetSequence(J,Q,$,Z){let W=Q.length,K=[];for(let H=0;H<W;H++){let X=[],Y=[];X.push((H+W-1)%W,H,(H+1)%W),Y.push(0,1,0);let U=bG(X);if(X=MK(X,1,U),Y=MK(Y,1,U),!Z&&X[0]===0)X.push(W),Y.push(Y[0]);K.push(new H6(".morphTargetInfluences["+Q[H].name+"]",X,Y).scale(1/$))}return new this(J,-1,K)}static findByName(J,Q){let $=J;if(!Array.isArray(J)){let Z=J;$=Z.geometry&&Z.geometry.animations||Z.animations}for(let Z=0;Z<$.length;Z++)if($[Z].name===Q)return $[Z];return null}static CreateClipsFromMorphTargetSequences(J,Q,$){let Z={},W=/^([\w-]*?)([\d]+)$/;for(let H=0,X=J.length;H<X;H++){let Y=J[H],U=Y.name.match(W);if(U&&U.length>1){let G=U[1],E=Z[G];if(!E)Z[G]=E=[];E.push(Y)}}let K=[];for(let H in Z)K.push(this.CreateFromMorphTargetSequence(H,Z[H],Q,$));return K}resetDuration(){let J=this.tracks,Q=0;for(let $=0,Z=J.length;$!==Z;++$){let W=this.tracks[$];Q=Math.max(Q,W.times[W.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let $=0;$<this.tracks.length;$++)J.push(this.tracks[$].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function ME(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return H6;case"vector":case"vector2":case"vector3":case"vector4":return LQ;case"color":return RQ;case"quaternion":return X6;case"bool":case"boolean":return O8;case"string":return D8}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function RE(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=ME(J.type);if(J.times===void 0){let Z=[],W=[];hG(J.keys,Z,W,"value"),J.times=Z,J.values=W}let $;if(Q.parse!==void 0)$=Q.parse(J);else $=new Q(J.name,J.times,J.values,J.interpolation);if(x7(J.settings))$.settings={inTangents:w9(J.settings.inTangents,Float32Array),outTangents:w9(J.settings.outTangents,Float32Array)};return $}var T9={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(mY(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(mY(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function mY(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class kQ{constructor(J,Q,$){let Z=this,W=!1,K=0,H=0,X=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,W===!1){if(Z.onStart!==void 0)Z.onStart(U,K,H)}W=!0},this.itemEnd=function(U){if(K++,Z.onProgress!==void 0)Z.onProgress(U,K,H);if(K===H){if(W=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(U){if(Z.onError!==void 0)Z.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),X)return X(U);return U},this.setURLModifier=function(U){return X=U,this},this.addHandler=function(U,G){return Y.push(U,G),this},this.removeHandler=function(U){let G=Y.indexOf(U);if(G!==-1)Y.splice(G,2);return this},this.getHandler=function(U){for(let G=0,E=Y.length;G<E;G+=2){let N=Y[G],q=Y[G+1];if(N.global)N.lastIndex=0;if(N.test(U))return q}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var bH=new kQ;class iJ{constructor(J){if(this.manager=J!==void 0?J:bH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,W){$.load(J,Z,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}iJ.DEFAULT_MATERIAL_NAME="__DEFAULT";var H8={};class gG extends Error{constructor(J,Q){super(J);this.response=Q}}class j9 extends iJ{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,$,Z){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=T9.get(`file:${J}`);if(W!==void 0){this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(W);this.manager.itemEnd(J)},0);return}if(H8[J]!==void 0){H8[J].push({onLoad:Q,onProgress:$,onError:Z});return}H8[J]=[],H8[J].push({onLoad:Q,onProgress:$,onError:Z});let K=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),H=this.mimeType,X=this.responseType;fetch(K).then((Y)=>{if(Y.status===200||Y.status===0){if(Y.status===0)O0("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||Y.body===void 0||Y.body.getReader===void 0)return Y;let U=H8[J],G=Y.body.getReader(),E=Y.headers.get("X-File-Size")||Y.headers.get("Content-Length"),N=E?parseInt(E):0,q=N!==0,F=0,R=new ReadableStream({start(D){O();function O(){G.read().then(({done:V,value:B})=>{if(V)D.close();else{F+=B.byteLength;let I=new ProgressEvent("progress",{lengthComputable:q,loaded:F,total:N});for(let _=0,P=U.length;_<P;_++){let M=U[_];if(M.onProgress)M.onProgress(I)}D.enqueue(B),O()}},(V)=>{D.error(V)})}}});return new Response(R)}else throw new gG(`fetch for "${Y.url}" responded with ${Y.status}: ${Y.statusText}`,Y)}).then((Y)=>{switch(X){case"arraybuffer":return Y.arrayBuffer();case"blob":return Y.blob();case"document":return Y.text().then((U)=>{return new DOMParser().parseFromString(U,H)});case"json":return Y.json();default:if(H==="")return Y.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(H),E=G&&G[1]?G[1].toLowerCase():void 0,N=new TextDecoder(E);return Y.arrayBuffer().then((q)=>N.decode(q))}}}).then((Y)=>{T9.add(`file:${J}`,Y);let U=H8[J];delete H8[J];for(let G=0,E=U.length;G<E;G++){let N=U[G];if(N.onLoad)N.onLoad(Y)}}).catch((Y)=>{let U=H8[J];if(U===void 0)throw this.manager.itemError(J),Y;delete H8[J];for(let G=0,E=U.length;G<E;G++){let N=U[G];if(N.onError)N.onError(Y)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class hH extends iJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,K=new j9(this.manager);K.setPriority(this.priority),K.setCache(this.cache),K.setPath(this.path),K.setRequestHeader(this.requestHeader),K.setWithCredentials(this.withCredentials),K.load(J,function(H){try{Q(W.parse(JSON.parse(H)))}catch(X){if(Z)Z(X);else j0(X);W.manager.itemError(J)}},$,Z)}parse(J){let Q=[];for(let $=0;$<J.length;$++){let Z=$7.parse(J[$]);Q.push(Z)}return Q}}class xH extends iJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,K=[],H=new $6,X=new j9(this.manager);X.setPriority(this.priority),X.setCache(this.cache),X.setPath(this.path),X.setResponseType("arraybuffer"),X.setRequestHeader(this.requestHeader),X.setWithCredentials(W.withCredentials);let Y=0;function U(G){X.load(J[G],function(E){let N=W.parse(E,!0);if(K[G]={width:N.width,height:N.height,format:N.format,mipmaps:N.mipmaps},Y+=1,Y===6){if(N.mipmapCount===1)H.minFilter=1006;if(H.image=K,H.format=N.format,H.needsUpdate=!0,Q)Q(H)}},$,Z)}if(Array.isArray(J))for(let G=0,E=J.length;G<E;++G)U(G);else X.load(J,function(G){let E=W.parse(G,!0);if(E.isCubemap){let N=E.mipmaps.length/E.mipmapCount;for(let q=0;q<N;q++){K[q]={mipmaps:[]};for(let F=0;F<E.mipmapCount;F++)K[q].mipmaps.push(E.mipmaps[q*E.mipmapCount+F]),K[q].format=E.format,K[q].width=E.width,K[q].height=E.height}H.image=K}else H.image.width=E.width,H.image.height=E.height,H.mipmaps=E.mipmaps;if(E.mipmapCount===1)H.minFilter=1006;if(H.format=E.format,H.needsUpdate=!0,Q)Q(H)},$,Z);return H}}var j7=new WeakMap;class Z7 extends iJ{constructor(J){super(J)}load(J,Q,$,Z){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=this,K=T9.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)W.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);W.manager.itemEnd(J)},0);else{let G=j7.get(K);if(G===void 0)G=[],j7.set(K,G);G.push({onLoad:Q,onError:Z})}return K}let H=p7("img");function X(){if(U(),Q)Q(this);let G=j7.get(this)||[];for(let E=0;E<G.length;E++){let N=G[E];if(N.onLoad)N.onLoad(this)}j7.delete(this),W.manager.itemEnd(J)}function Y(G){if(U(),Z)Z(G);T9.remove(`image:${J}`);let E=j7.get(this)||[];for(let N=0;N<E.length;N++){let q=E[N];if(q.onError)q.onError(G)}j7.delete(this),W.manager.itemError(J),W.manager.itemEnd(J)}function U(){H.removeEventListener("load",X,!1),H.removeEventListener("error",Y,!1)}if(H.addEventListener("load",X,!1),H.addEventListener("error",Y,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return T9.add(`image:${J}`,H),W.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class gH extends iJ{constructor(J){super(J)}load(J,Q,$,Z){let W=new G7;W.colorSpace="srgb";let K=new Z7(this.manager);K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path);let H=0;function X(Y){K.load(J[Y],function(U){if(W.images[Y]=U,H++,H===6){if(W.needsUpdate=!0,Q)Q(W)}},void 0,Z)}for(let Y=0;Y<J.length;++Y)X(Y);return W}}class pH extends iJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,K=new J9,H=new j9(this.manager);return H.setPriority(this.priority),H.setCache(this.cache),H.setResponseType("arraybuffer"),H.setRequestHeader(this.requestHeader),H.setPath(this.path),H.setWithCredentials(W.withCredentials),H.load(J,function(X){let Y;try{Y=W.parse(X)}catch(U){if(Z!==void 0)Z(U);else j0(U);return}if(W._applyTexData(K,Y),Q)Q(K,Y)},$,Z),K}createDataTexture(J){let Q=new J9;return this._applyTexData(Q,this.parse(J)),Q}_applyTexData(J,Q){if(Q.image!==void 0)J.image=Q.image;else if(Q.data!==void 0)J.image.width=Q.width,J.image.height=Q.height,J.image.data=Q.data;if(J.wrapS=Q.wrapS!==void 0?Q.wrapS:1001,J.wrapT=Q.wrapT!==void 0?Q.wrapT:1001,J.magFilter=Q.magFilter!==void 0?Q.magFilter:1006,J.minFilter=Q.minFilter!==void 0?Q.minFilter:1006,J.anisotropy=Q.anisotropy!==void 0?Q.anisotropy:1,Q.colorSpace!==void 0)J.colorSpace=Q.colorSpace;if(Q.flipY!==void 0)J.flipY=Q.flipY;if(Q.format!==void 0)J.format=Q.format;if(Q.type!==void 0)J.type=Q.type;if(Q.mipmaps!==void 0)J.mipmaps=Q.mipmaps,J.minFilter=1008;if(Q.mipmapCount===1)J.minFilter=1006;if(Q.generateMipmaps!==void 0)J.generateMipmaps=Q.generateMipmaps;J.needsUpdate=!0}}class mH extends iJ{constructor(J){super(J)}load(J,Q,$,Z){let W=new kJ,K=new Z7(this.manager);return K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(H){if(W.image=H,W.needsUpdate=!0,Q!==void 0)Q(W)},$,Z),W}}class t9 extends qJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new D0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class ZW extends t9{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new D0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var XK=new c0,lY=new C,dY=new C;class Y6{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new c0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new U8,this._frameExtents=new J0(1,1),this._viewportCount=1,this._viewports=[new NJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;lY.setFromMatrixPosition(J.matrixWorld),Q.position.copy(lY),dY.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(dY),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){XK.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(XK,J.coordinateSystem,J.reversedDepth);let W=this._frameExtents,K=Z?Z.z/W.x:1,H=Z?Z.w/W.y:1,X=Z?Z.x/W.x:0,Y=Z?Z.y/W.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+X,0,0.5*H,0,0.5*H+Y,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+X,0,0.5*H,0,0.5*H+Y,0,0,0.5,0.5,0,0,0,1);Q.multiply(XK)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var O$=new C,D$=new jJ,u9=new C;class U6 extends qJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new c0,this.projectionMatrix=new c0,this.projectionMatrixInverse=new c0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(O$,D$,u9),u9.x===1&&u9.y===1&&u9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(O$,D$,u9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(O$,D$,u9),u9.x===1&&u9.y===1&&u9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(O$,D$,u9.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var B8=new C,uY=new J0,cY=new J0;class TJ extends U6{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=J7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(e8*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return J7*2*Math.atan(Math.tan(e8*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){B8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(B8.x,B8.y).multiplyScalar(-J/B8.z),B8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(B8.x,B8.y).multiplyScalar(-J/B8.z)}getViewSize(J,Q){return this.getViewBounds(J,uY,cY),Q.subVectors(cY,uY)}setViewOffset(J,Q,$,Z,W,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(e8*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,W=-0.5*Z,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:Y}=K;W+=K.offsetX*Z/X,Q-=K.offsetY*$/Y,Z*=K.width/X,$*=K.height/Y}let H=this.filmOffset;if(H!==0)W+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class pG extends Y6{constructor(){super(new TJ(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=J7*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height*this.aspect,W=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||W!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=W,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class WW extends t9{constructor(J,Q,$=0,Z=Math.PI/3,W=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qJ.DEFAULT_UP),this.updateMatrix(),this.target=new qJ,this.distance=$,this.angle=Z,this.penumbra=W,this.decay=K,this.map=null,this.shadow=new pG}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class mG extends Y6{constructor(){super(new TJ(90,1,0.5,500));this.isPointLightShadow=!0}}class KW extends t9{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new mG}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class G6 extends U6{constructor(J=-1,Q=1,$=1,Z=-1,W=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=W,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,W,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,W=$-J,K=$+J,H=Z+Q,X=Z-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=Y*this.view.offsetX,K=W+Y*this.view.width,H-=U*this.view.offsetY,X=H-U*this.view.height}this.projectionMatrix.makeOrthographic(W,K,H,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class lG extends Y6{constructor(){super(new G6(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class N6 extends t9{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qJ.DEFAULT_UP),this.updateMatrix(),this.target=new qJ,this.shadow=new lG}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class HW extends t9{constructor(J,Q){super(J,Q);this.isAmbientLight=!0,this.type="AmbientLight"}}class XW extends t9{constructor(J,Q,$=10,Z=10){super(J,Q);this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=$,this.height=Z}get power(){return this.intensity*this.width*this.height*Math.PI}set power(J){this.intensity=J/(this.width*this.height*Math.PI)}copy(J,Q){return super.copy(J,Q),this.width=J.width,this.height=J.height,this}toJSON(J){let Q=super.toJSON(J);return Q.object.width=this.width,Q.object.height=this.height,Q}}class VQ{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let J=0;J<9;J++)this.coefficients.push(new C)}set(J){for(let Q=0;Q<9;Q++)this.coefficients[Q].copy(J[Q]);return this}zero(){for(let J=0;J<9;J++)this.coefficients[J].set(0,0,0);return this}getAt(J,Q){let{x:$,y:Z,z:W}=J,K=this.coefficients;return Q.copy(K[0]).multiplyScalar(0.282095),Q.addScaledVector(K[1],0.488603*Z),Q.addScaledVector(K[2],0.488603*W),Q.addScaledVector(K[3],0.488603*$),Q.addScaledVector(K[4],1.092548*($*Z)),Q.addScaledVector(K[5],1.092548*(Z*W)),Q.addScaledVector(K[6],0.315392*(3*W*W-1)),Q.addScaledVector(K[7],1.092548*($*W)),Q.addScaledVector(K[8],0.546274*($*$-Z*Z)),Q}getIrradianceAt(J,Q){let{x:$,y:Z,z:W}=J,K=this.coefficients;return Q.copy(K[0]).multiplyScalar(0.886227),Q.addScaledVector(K[1],1.023328*Z),Q.addScaledVector(K[2],1.023328*W),Q.addScaledVector(K[3],1.023328*$),Q.addScaledVector(K[4],0.858086*$*Z),Q.addScaledVector(K[5],0.858086*Z*W),Q.addScaledVector(K[6],0.743125*W*W-0.247708),Q.addScaledVector(K[7],0.858086*$*W),Q.addScaledVector(K[8],0.429043*($*$-Z*Z)),Q}add(J){for(let Q=0;Q<9;Q++)this.coefficients[Q].add(J.coefficients[Q]);return this}addScaledSH(J,Q){for(let $=0;$<9;$++)this.coefficients[$].addScaledVector(J.coefficients[$],Q);return this}scale(J){for(let Q=0;Q<9;Q++)this.coefficients[Q].multiplyScalar(J);return this}lerp(J,Q){for(let $=0;$<9;$++)this.coefficients[$].lerp(J.coefficients[$],Q);return this}equals(J){for(let Q=0;Q<9;Q++)if(!this.coefficients[Q].equals(J.coefficients[Q]))return!1;return!0}copy(J){return this.set(J.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(J,Q=0){let $=this.coefficients;for(let Z=0;Z<9;Z++)$[Z].fromArray(J,Q+Z*3);return this}toArray(J=[],Q=0){let $=this.coefficients;for(let Z=0;Z<9;Z++)$[Z].toArray(J,Q+Z*3);return J}static getBasisAt(J,Q){let{x:$,y:Z,z:W}=J;Q[0]=0.282095,Q[1]=0.488603*Z,Q[2]=0.488603*W,Q[3]=0.488603*$,Q[4]=1.092548*$*Z,Q[5]=1.092548*Z*W,Q[6]=0.315392*(3*W*W-1),Q[7]=1.092548*$*W,Q[8]=0.546274*($*$-Z*Z)}}class YW extends t9{constructor(J=new VQ,Q=1){super(void 0,Q);gJ('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=J}copy(J,Q){return super.copy(J,Q),this.sh.copy(J.sh),this}toJSON(J){let Q=super.toJSON(J);return Q.object.sh=this.sh.toArray(),Q}}var nY={};class BQ extends iJ{constructor(J){super(J);this.textures={}}load(J,Q,$,Z){let W=this,K=new j9(W.manager);K.setPriority(W.priority),K.setCache(W.cache),K.setPath(W.path),K.setRequestHeader(W.requestHeader),K.setWithCredentials(W.withCredentials),K.load(J,function(H){try{Q(W.parse(JSON.parse(H)))}catch(X){if(Z)Z(X);else j0(X);W.manager.itemError(J)}},$,Z)}parse(J){let Q=this.createMaterialFromType(J.type);return Q.fromJSON(J,this.textures),Q}setTextures(J){return this.textures=J,this}createMaterialFromType(J){return BQ.createMaterialFromType(J)}static createMaterialFromType(J){let $={ShadowMaterial:nZ,SpriteMaterial:r6,RawShaderMaterial:FQ,ShaderMaterial:x9,PointsMaterial:JQ,MeshPhysicalMaterial:r9,MeshStandardMaterial:sJ,MeshPhongMaterial:sZ,MeshToonMaterial:iZ,MeshNormalMaterial:oZ,MeshLambertMaterial:aZ,MeshDepthMaterial:OQ,MeshDistanceMaterial:DQ,MeshBasicMaterial:Y9,MeshMatcapMaterial:rZ,LineDashedMaterial:tZ,LineBasicMaterial:pJ,Material:vJ,...nY}[J],Z;if($===void 0)gJ(`MaterialLoader: Unknown material type "${J}". Use .registerMaterial() before starting the deserialization process.`),Z=new vJ;else Z=new $;return Z}static registerMaterial(J,Q){nY[J]=Q}}class f6{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}class UW extends o0{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(J){return super.copy(J),this.instanceCount=J.instanceCount,this}toJSON(){let J=super.toJSON();return J.instanceCount=this.instanceCount,J.isInstancedBufferGeometry=!0,J}}class GW extends e7{constructor(J,Q,$=1){super(J,Q);this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}clone(J){let Q=super.clone(J);return Q.meshPerAttribute=this.meshPerAttribute,Q}toJSON(J){let Q=super.toJSON(J);return Q.isInstancedInterleavedBuffer=!0,Q.meshPerAttribute=this.meshPerAttribute,Q}}class NW extends iJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,K=new j9(W.manager);K.setPriority(W.priority),K.setCache(W.cache),K.setPath(W.path),K.setRequestHeader(W.requestHeader),K.setWithCredentials(W.withCredentials),K.load(J,function(H){try{Q(W.parse(JSON.parse(H)))}catch(X){if(Z)Z(X);else j0(X);W.manager.itemError(J)}},$,Z)}parse(J){let Q={},$={};function Z(N,q){if(Q[q]!==void 0)return Q[q];let R=N.interleavedBuffers[q],D=W(N,R.buffer),O=h7(R.type,D),V;if(R.isInstancedInterleavedBuffer)V=new GW(O,R.stride,R.meshPerAttribute);else V=new e7(O,R.stride);if(V.uuid=R.uuid,R.usage!==void 0)V.setUsage(R.usage);return Q[q]=V,V}function W(N,q){if($[q]!==void 0)return $[q];let R=N.arrayBuffers[q],D=new Uint32Array(R).buffer;return $[q]=D,D}let K=J.isInstancedBufferGeometry?new UW:new o0;if(J.isInstancedBufferGeometry&&typeof J.instanceCount==="number")K.instanceCount=J.instanceCount;let H=J.data.index;if(H!==void 0){let N=h7(H.type,H.array);K.setIndex(new FJ(N,1))}let X=J.data.attributes;for(let N in X){let q=X[N],F;if(q.isInterleavedBufferAttribute){let R=Z(J.data,q.data);F=new A8(R,q.itemSize,q.offset,q.normalized)}else{let R=h7(q.type,q.array);if(q.isInstancedBufferAttribute)F=new _8(R,q.itemSize,q.normalized,q.meshPerAttribute);else F=new FJ(R,q.itemSize,q.normalized)}if(q.name!==void 0)F.name=q.name;if(q.usage!==void 0)F.setUsage(q.usage);if(q.gpuType!==void 0)F.gpuType=q.gpuType;K.setAttribute(N,F)}let Y=J.data.morphAttributes;if(Y)for(let N in Y){let q=Y[N],F=[];for(let R=0,D=q.length;R<D;R++){let O=q[R],V;if(O.isInterleavedBufferAttribute){let B=Z(J.data,O.data);V=new A8(B,O.itemSize,O.offset,O.normalized)}else{let B=h7(O.type,O.array);V=new FJ(B,O.itemSize,O.normalized)}if(O.name!==void 0)V.name=O.name;if(O.usage!==void 0)V.setUsage(O.usage);if(O.gpuType!==void 0)V.gpuType=O.gpuType;F.push(V)}K.morphAttributes[N]=F}if(J.data.morphTargetsRelative)K.morphTargetsRelative=!0;let G=J.data.groups||J.data.drawcalls||J.data.offsets;if(G!==void 0)for(let N=0,q=G.length;N!==q;++N){let F=G[N],R=F.count===null?1/0:F.count;K.addGroup(F.start,R,F.materialIndex)}let E=J.data.boundingSphere;if(E!==void 0)K.boundingSphere=new yJ().fromJSON(E);if(J.name)K.name=J.name;if(J.userData)K.userData=J.userData;return K}}var YK={};class lH extends iJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,K=this.path===""?f6.extractUrlBase(J):this.path;this.resourcePath=this.resourcePath||K;let H=new j9(this.manager);H.setPriority(this.priority),H.setCache(this.cache),H.setPath(this.path),H.setRequestHeader(this.requestHeader),H.setWithCredentials(this.withCredentials),H.load(J,function(X){let Y=null;try{Y=JSON.parse(X)}catch(G){if(Z!==void 0)Z(G);j0("ObjectLoader: Can't parse "+J+".",G.message);return}let U=Y.metadata;if(U===void 0||U.type===void 0||U.type.toLowerCase()==="geometry"){if(Z!==void 0)Z(Error("THREE.ObjectLoader: Can't load "+J));j0("ObjectLoader: Can't load "+J);return}W.parse(Y,Q)},$,Z)}async loadAsync(J,Q){let $=this,Z=this.path===""?f6.extractUrlBase(J):this.path;this.resourcePath=this.resourcePath||Z;let W=new j9(this.manager);W.setPriority(this.priority),W.setCache(this.cache),W.setPath(this.path),W.setRequestHeader(this.requestHeader),W.setWithCredentials(this.withCredentials);let K=await W.loadAsync(J,Q),H;try{H=JSON.parse(K)}catch(Y){throw Error("THREE.ObjectLoader: Can't parse "+J+". "+Y.message)}let X=H.metadata;if(X===void 0||X.type===void 0||X.type.toLowerCase()==="geometry")throw Error("THREE.ObjectLoader: Can't load "+J);return await $.parseAsync(H)}parse(J,Q){let $=this.parseAnimations(J.animations),Z=this.parseShapes(J.shapes),W=this.parseGeometries(J.geometries,Z),K=this.parseImages(J.images,function(){if(Q!==void 0)Q(Y)}),H=this.parseTextures(J.textures,K),X=this.parseMaterials(J.materials,H),Y=this.parseObject(J.object,W,X,H,$),U=this.parseSkeletons(J.skeletons,Y);if(this.bindSkeletons(Y,U),this.bindLightTargets(Y),Q!==void 0){let G=!1;for(let E in K)if(K[E].data instanceof HTMLImageElement){G=!0;break}if(G===!1)Q(Y)}return Y}async parseAsync(J){let Q=this.parseAnimations(J.animations),$=this.parseShapes(J.shapes),Z=this.parseGeometries(J.geometries,$),W=await this.parseImagesAsync(J.images),K=this.parseTextures(J.textures,W),H=this.parseMaterials(J.materials,K),X=this.parseObject(J.object,Z,H,K,Q),Y=this.parseSkeletons(J.skeletons,X);return this.bindSkeletons(X,Y),this.bindLightTargets(X),X}static registerGeometry(J,Q){YK[J]=Q}parseShapes(J){let Q={};if(J!==void 0)for(let $=0,Z=J.length;$<Z;$++){let W=new i9().fromJSON(J[$]);Q[W.uuid]=W}return Q}parseSkeletons(J,Q){let $={},Z={};if(Q.traverse(function(W){if(W.isBone)Z[W.uuid]=W}),J!==void 0)for(let W=0,K=J.length;W<K;W++){let H=new e6().fromJSON(J[W],Z);$[H.uuid]=H}return $}parseGeometries(J,Q){let $={};if(J!==void 0){let Z=new NW;for(let W=0,K=J.length;W<K;W++){let H,X=J[W];switch(X.type){case"BufferGeometry":case"InstancedBufferGeometry":H=Z.parse(X);break;default:if(X.type in hY)H=hY[X.type].fromJSON(X,Q);else if(X.type in YK)H=YK[X.type].fromJSON(X,Q);else O0(`ObjectLoader: Unknown geometry type "${X.type}". Use .registerGeometry() before starting the deserialization process.`)}if(H.uuid=X.uuid,X.name!==void 0)H.name=X.name;if(X.userData!==void 0)H.userData=X.userData;$[X.uuid]=H}}return $}parseMaterials(J,Q){let $={},Z={};if(J!==void 0){let W=new BQ;W.setTextures(Q);for(let K=0,H=J.length;K<H;K++){let X=J[K];if($[X.uuid]===void 0)$[X.uuid]=W.parse(X);Z[X.uuid]=$[X.uuid]}}return Z}parseAnimations(J){let Q={};if(J!==void 0)for(let $=0;$<J.length;$++){let Z=J[$],W=$7.parse(Z);Q[W.uuid]=W}return Q}parseImages(J,Q){let $=this,Z={},W;function K(X){return X=$.manager.resolveURL(X),$.manager.itemStart(X),W.load(X,function(){$.manager.itemEnd(X)},void 0,function(){$.manager.itemError(X),$.manager.itemEnd(X)})}function H(X){if(typeof X==="string"){let Y=X,U=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(Y)?Y:$.resourcePath+Y;return K(U)}else if(X.data)return{data:h7(X.type,X.data),width:X.width,height:X.height};else return null}if(J!==void 0&&J.length>0){let X=new kQ(Q);W=new Z7(X),W.setPriority(this.priority),W.setCache(this.cache),W.setCrossOrigin(this.crossOrigin);for(let Y=0,U=J.length;Y<U;Y++){let G=J[Y],E=G.url;if(Array.isArray(E)){let N=[];for(let q=0,F=E.length;q<F;q++){let R=E[q],D=H(R);if(D!==null)if(D instanceof HTMLImageElement)N.push(D);else N.push(new J9(D.data,D.width,D.height))}Z[G.uuid]=new F9(N)}else{let N=H(G.url);Z[G.uuid]=new F9(N)}}}return Z}async parseImagesAsync(J){let Q=this,$={},Z;async function W(K){if(typeof K==="string"){let H=K,X=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(H)?H:Q.resourcePath+H;return await Z.loadAsync(X)}else if(K.data)return{data:h7(K.type,K.data),width:K.width,height:K.height};else return null}if(J!==void 0&&J.length>0){Z=new Z7(this.manager),Z.setPriority(this.priority),Z.setCache(this.cache),Z.setCrossOrigin(this.crossOrigin);for(let K=0,H=J.length;K<H;K++){let X=J[K],Y=X.url;if(Array.isArray(Y)){let U=[];for(let G=0,E=Y.length;G<E;G++){let N=Y[G],q=await W(N);if(q!==null)if(q instanceof HTMLImageElement)U.push(q);else U.push(new J9(q.data,q.width,q.height))}$[X.uuid]=new F9(U)}else{let U=await W(X.url);$[X.uuid]=new F9(U)}}}return $}parseTextures(J,Q){function $(W,K){if(typeof W==="number")return W;return O0("ObjectLoader.parseTexture: Constant should be in numeric form.",W),K[W]}let Z={};if(J!==void 0)for(let W=0,K=J.length;W<K;W++){let H=J[W];if(H.image===void 0)O0('ObjectLoader: No "image" specified for',H.uuid);if(Q[H.image]===void 0)O0("ObjectLoader: Undefined image",H.image);let X=Q[H.image],Y=X.data,U;if(Array.isArray(Y)){if(U=new G7,Y.length===6)U.needsUpdate=!0}else{if(Y&&Y.data)U=new J9;else U=new kJ;if(Y)U.needsUpdate=!0}if(U.source=X,U.uuid=H.uuid,H.name!==void 0)U.name=H.name;if(H.mapping!==void 0)U.mapping=$(H.mapping,LE);if(H.channel!==void 0)U.channel=H.channel;if(H.offset!==void 0)U.offset.fromArray(H.offset);if(H.repeat!==void 0)U.repeat.fromArray(H.repeat);if(H.center!==void 0)U.center.fromArray(H.center);if(H.rotation!==void 0)U.rotation=H.rotation;if(H.wrap!==void 0)U.wrapS=$(H.wrap[0],sY),U.wrapT=$(H.wrap[1],sY);if(H.format!==void 0)U.format=H.format;if(H.internalFormat!==void 0)U.internalFormat=H.internalFormat;if(H.type!==void 0)U.type=H.type;if(H.colorSpace!==void 0)U.colorSpace=H.colorSpace;if(H.minFilter!==void 0)U.minFilter=$(H.minFilter,iY);if(H.magFilter!==void 0)U.magFilter=$(H.magFilter,iY);if(H.anisotropy!==void 0)U.anisotropy=H.anisotropy;if(H.flipY!==void 0)U.flipY=H.flipY;if(H.generateMipmaps!==void 0)U.generateMipmaps=H.generateMipmaps;if(H.mipmapsAutoUpdate!==void 0)U.mipmapsAutoUpdate=H.mipmapsAutoUpdate;if(H.premultiplyAlpha!==void 0)U.premultiplyAlpha=H.premultiplyAlpha;if(H.unpackAlignment!==void 0)U.unpackAlignment=H.unpackAlignment;if(H.compareFunction!==void 0)U.compareFunction=H.compareFunction;if(H.normalized!==void 0)U.normalized=H.normalized;if(H.userData!==void 0)U.userData=H.userData;Z[H.uuid]=U}return Z}parseObject(J,Q,$,Z,W){let K;function H(E){if(Q[E]===void 0)O0("ObjectLoader: Undefined geometry",E);return Q[E]}function X(E){if(E===void 0)return;if(Array.isArray(E)){let N=[];for(let q=0,F=E.length;q<F;q++){let R=E[q];if($[R]===void 0)O0("ObjectLoader: Undefined material",R);N.push($[R])}return N}if($[E]===void 0)O0("ObjectLoader: Undefined material",E);return $[E]}function Y(E){if(Z[E]===void 0)O0("ObjectLoader: Undefined texture",E);return Z[E]}let U,G;switch(J.type){case"Scene":if(K=new U7,J.background!==void 0)if(Number.isInteger(J.background))K.background=new D0(J.background);else K.background=Y(J.background);if(J.environment!==void 0)K.environment=Y(J.environment);if(J.fog!==void 0){if(J.fog.type==="Fog")K.fog=new i6(J.fog.color,J.fog.near,J.fog.far);else if(J.fog.type==="FogExp2")K.fog=new s6(J.fog.color,J.fog.density);if(J.fog.name!=="")K.fog.name=J.fog.name}if(J.backgroundBlurriness!==void 0)K.backgroundBlurriness=J.backgroundBlurriness;if(J.backgroundIntensity!==void 0)K.backgroundIntensity=J.backgroundIntensity;if(J.backgroundRotation!==void 0)K.backgroundRotation.fromArray(J.backgroundRotation);if(J.environmentIntensity!==void 0)K.environmentIntensity=J.environmentIntensity;if(J.environmentRotation!==void 0)K.environmentRotation.fromArray(J.environmentRotation);break;case"PerspectiveCamera":if(K=new TJ(J.fov,J.aspect,J.near,J.far),J.focus!==void 0)K.focus=J.focus;if(J.zoom!==void 0)K.zoom=J.zoom;if(J.filmGauge!==void 0)K.filmGauge=J.filmGauge;if(J.filmOffset!==void 0)K.filmOffset=J.filmOffset;if(J.view!==void 0)K.view=Object.assign({},J.view);K.updateProjectionMatrix();break;case"OrthographicCamera":if(K=new G6(J.left,J.right,J.top,J.bottom,J.near,J.far),J.zoom!==void 0)K.zoom=J.zoom;if(J.view!==void 0)K.view=Object.assign({},J.view);K.updateProjectionMatrix();break;case"AmbientLight":K=new HW(J.color,J.intensity);break;case"DirectionalLight":K=new N6(J.color,J.intensity),K.target=J.target||"";break;case"PointLight":K=new KW(J.color,J.intensity,J.distance,J.decay);break;case"RectAreaLight":K=new XW(J.color,J.intensity,J.width,J.height);break;case"SpotLight":if(K=new WW(J.color,J.intensity,J.distance,J.angle,J.penumbra,J.decay),K.target=J.target||"",J.map!==void 0)K.map=Y(J.map);break;case"HemisphereLight":K=new ZW(J.color,J.groundColor,J.intensity);break;case"LightProbe":let E=new VQ().fromArray(J.sh);K=new YW(E,J.intensity);break;case"SkinnedMesh":if(U=H(J.geometry),G=X(J.material),K=new vZ(U,G),J.bindMode!==void 0)K.bindMode=J.bindMode;if(J.bindMatrix!==void 0)K.bindMatrix.fromArray(J.bindMatrix);if(J.skeleton!==void 0)K.skeleton=J.skeleton;break;case"Mesh":U=H(J.geometry),G=X(J.material),K=new VJ(U,G);break;case"InstancedMesh":U=H(J.geometry),G=X(J.material);let{count:N,instanceMatrix:q,instanceColor:F}=J;if(K=new J6(U,G,N),K.instanceMatrix=new _8(new Float32Array(q.array),16),F!==void 0)K.instanceColor=new _8(new Float32Array(F.array),F.itemSize);if(J.morphTexture!==void 0)K.morphTexture=Y(J.morphTexture.uuid);break;case"BatchedMesh":if(U=H(J.geometry),G=X(J.material),K=new fZ(J.maxInstanceCount,J.maxVertexCount,J.maxIndexCount,G),K.geometry=U,K.perObjectFrustumCulled=J.perObjectFrustumCulled,K.sortObjects=J.sortObjects,K._drawRanges=J.drawRanges,K._reservedRanges=J.reservedRanges,K._geometryInfo=J.geometryInfo.map((R)=>{let D=null,O=null;if(R.boundingBox!==void 0)D=new xJ().fromJSON(R.boundingBox);if(R.boundingSphere!==void 0)O=new yJ().fromJSON(R.boundingSphere);return{...R,boundingBox:D,boundingSphere:O}}),K._instanceInfo=J.instanceInfo,K._availableInstanceIds=J.availableInstanceIds.slice().sort((R,D)=>R-D),K._availableGeometryIds=J.availableGeometryIds.slice().sort((R,D)=>R-D),K._nextIndexStart=J.nextIndexStart,K._nextVertexStart=J.nextVertexStart,K._geometryCount=J.geometryCount,K._maxInstanceCount=J.maxInstanceCount,K._maxVertexCount=J.maxVertexCount,K._maxIndexCount=J.maxIndexCount,K._geometryInitialized=J.geometryInitialized,K._matricesTexture=Y(J.matricesTexture.uuid),K._indirectTexture=Y(J.indirectTexture.uuid),J.colorsTexture!==void 0)K._colorsTexture=Y(J.colorsTexture.uuid);if(J.boundingSphere!==void 0)K.boundingSphere=new yJ().fromJSON(J.boundingSphere);if(J.boundingBox!==void 0)K.boundingBox=new xJ().fromJSON(J.boundingBox);break;case"LOD":K=new yZ;break;case"Line":K=new c9(H(J.geometry),X(J.material));break;case"LineLoop":K=new bZ(H(J.geometry),X(J.material));break;case"LineSegments":K=new L9(H(J.geometry),X(J.material));break;case"PointCloud":case"Points":K=new hZ(H(J.geometry),X(J.material));break;case"Sprite":if(K=new jZ(X(J.material)),J.center!==void 0)K.center.fromArray(J.center);break;case"Group":K=new K9;break;case"Bone":K=new t6;break;default:K=new qJ}if(K.uuid=J.uuid,J.name!==void 0)K.name=J.name;if(J.pivot!==void 0)K.pivot=new C().fromArray(J.pivot);if(J.matrix!==void 0){if(K.matrix.fromArray(J.matrix),J.matrixAutoUpdate!==void 0)K.matrixAutoUpdate=J.matrixAutoUpdate;if(K.matrixAutoUpdate){if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.pivot!==null)K.position.copy(K.pivot).applyMatrix4(K.matrix).sub(K.pivot)}}else{if(J.position!==void 0)K.position.fromArray(J.position);if(J.rotation!==void 0)K.rotation.fromArray(J.rotation);if(J.quaternion!==void 0)K.quaternion.fromArray(J.quaternion);if(J.scale!==void 0)K.scale.fromArray(J.scale)}if(J.matrixWorldAutoUpdate!==void 0)K.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate;if(J.up!==void 0)K.up.fromArray(J.up);if(J.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);if(J.morphTargetInfluences!==void 0)K.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.castShadow!==void 0)K.castShadow=J.castShadow;if(J.receiveShadow!==void 0)K.receiveShadow=J.receiveShadow;if(J.shadow){if(J.shadow.intensity!==void 0)K.shadow.intensity=J.shadow.intensity;if(J.shadow.bias!==void 0)K.shadow.bias=J.shadow.bias;if(J.shadow.normalBias!==void 0)K.shadow.normalBias=J.shadow.normalBias;if(J.shadow.radius!==void 0)K.shadow.radius=J.shadow.radius;if(J.shadow.autoUpdate!==void 0)K.shadow.autoUpdate=J.shadow.autoUpdate;if(J.shadow.blurSamples!==void 0)K.shadow.blurSamples=J.shadow.blurSamples;if(J.shadow.focus!==void 0)K.shadow.focus=J.shadow.focus;if(J.shadow.aspect!==void 0)K.shadow.aspect=J.shadow.aspect;if(J.shadow.mapSize!==void 0)K.shadow.mapSize.fromArray(J.shadow.mapSize);if(J.shadow.mapType!==void 0)K.shadow.mapType=J.shadow.mapType;if(J.shadow.camera!==void 0)K.shadow.camera=this.parseObject(J.shadow.camera)}if(J.visible!==void 0)K.visible=J.visible;if(J.frustumCulled!==void 0)K.frustumCulled=J.frustumCulled;if(J.renderOrder!==void 0)K.renderOrder=J.renderOrder;if(J.static!==void 0)K.static=J.static;if(J.count!==void 0)K.count=J.count;if(J.userData!==void 0)K.userData=J.userData;if(J.layers!==void 0)K.layers.mask=J.layers;if(J.children!==void 0){let E=J.children;for(let N=0;N<E.length;N++)K.add(this.parseObject(E[N],Q,$,Z,W))}if(J.animations!==void 0){let E=J.animations;for(let N=0;N<E.length;N++){let q=E[N];K.animations.push(W[q])}}if(J.type==="LOD"){if(J.autoUpdate!==void 0)K.autoUpdate=J.autoUpdate;if(J.transition!==void 0)K.transition=J.transition;let E=J.levels;for(let N=0;N<E.length;N++){let q=E[N],F=K.getObjectByProperty("uuid",q.object);if(F!==void 0)K.addLevel(F,q.distance,q.hysteresis)}}return K}bindSkeletons(J,Q){if(Object.keys(Q).length===0)return;J.traverse(function($){if($.isSkinnedMesh===!0&&$.skeleton!==void 0){let Z=Q[$.skeleton];if(Z===void 0)O0("ObjectLoader: No skeleton found with UUID:",$.skeleton);else $.bind(Z,$.bindMatrix)}})}bindLightTargets(J){J.traverse(function(Q){if(Q.isDirectionalLight||Q.isSpotLight){let $=Q.target,Z=J.getObjectByProperty("uuid",$);if(Z!==void 0)Q.target=Z;else Q.target=new qJ}})}}var LE={UVMapping:300,CubeReflectionMapping:301,CubeRefractionMapping:302,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304},sY={RepeatWrapping:1000,ClampToEdgeWrapping:1001,MirroredRepeatWrapping:1002},iY={NearestFilter:1003,NearestMipmapNearestFilter:1004,NearestMipmapLinearFilter:1005,LinearFilter:1006,LinearMipmapNearestFilter:1007,LinearMipmapLinearFilter:1008},UK=new WeakMap;class dH extends iJ{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")O0("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")O0("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,$,Z){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=this,K=T9.get(`image-bitmap:${J}`);if(K!==void 0){if(W.manager.itemStart(J),K.then){K.then((Y)=>{if(UK.has(K)===!0){if(Z)Z(UK.get(K));W.manager.itemError(J),W.manager.itemEnd(J)}else{if(Q)Q(Y);W.manager.itemEnd(J)}});return}setTimeout(function(){if(Q)Q(K);W.manager.itemEnd(J)},0);return}let H={};H.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",H.headers=this.requestHeader,H.priority=this.priority,H.cache=this.cache,H.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let X=fetch(J,H).then(function(Y){return Y.blob()}).then(function(Y){return createImageBitmap(Y,Object.assign({},W.options,{colorSpaceConversion:"none"}))}).then(function(Y){if(T9.add(`image-bitmap:${J}`,Y),Q)Q(Y);return W.manager.itemEnd(J),Y}).catch(function(Y){if(Z)Z(Y);UK.set(X,Y),T9.remove(`image-bitmap:${J}`),W.manager.itemError(J),W.manager.itemEnd(J)});T9.add(`image-bitmap:${J}`,X),W.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var M$;class zQ{static getContext(){if(M$===void 0)M$=new(window.AudioContext||window.webkitAudioContext);return M$}static setContext(J){M$=J}}class uH extends iJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,K=new j9(this.manager);K.setPriority(this.priority),K.setCache(this.cache),K.setResponseType("arraybuffer"),K.setPath(this.path),K.setRequestHeader(this.requestHeader),K.setWithCredentials(this.withCredentials),K.load(J,function(X){try{let Y=X.slice(0),U=zQ.getContext(),G=J+"#decode";W.manager.itemStart(G),U.decodeAudioData(Y,function(E){Q(E),W.manager.itemEnd(G)}).catch(function(E){H(E),W.manager.itemEnd(G)})}catch(Y){H(Y)}},$,Z);function H(X){if(Z)Z(X);else j0(X);W.manager.itemError(J)}}}var oY=new c0,aY=new c0,s8=new c0;class cH{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=0.064,this.cameraL=new TJ,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new TJ,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(J){let Q=this._cache;if(Q.focus!==J.focus||Q.fov!==J.fov||Q.aspect!==J.aspect*this.aspect||Q.near!==J.near||Q.far!==J.far||Q.zoom!==J.zoom||Q.eyeSep!==this.eyeSep){Q.focus=J.focus,Q.fov=J.fov,Q.aspect=J.aspect*this.aspect,Q.near=J.near,Q.far=J.far,Q.zoom=J.zoom,Q.eyeSep=this.eyeSep,s8.copy(J.projectionMatrix);let Z=Q.eyeSep/2,W=Z*Q.near/Q.focus,K=Q.near*Math.tan(e8*Q.fov*0.5)/Q.zoom,H,X;aY.elements[12]=-Z,oY.elements[12]=Z,H=-K*Q.aspect+W,X=K*Q.aspect+W,s8.elements[0]=2*Q.near/(X-H),s8.elements[8]=(X+H)/(X-H),this.cameraL.projectionMatrix.copy(s8),H=-K*Q.aspect-W,X=K*Q.aspect-W,s8.elements[0]=2*Q.near/(X-H),s8.elements[8]=(X+H)/(X-H),this.cameraR.projectionMatrix.copy(s8)}this.cameraL.matrix.copy(J.matrixWorld).multiply(aY),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(J.matrixWorld).multiply(oY),this.cameraR.matrixWorldNeedsUpdate=!0}}var y7=-90,v7=1;class E6 extends qJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new TJ(y7,v7,J,Q);Z.layers=this.layers,this.add(Z);let W=new TJ(y7,v7,J,Q);W.layers=this.layers,this.add(W);let K=new TJ(y7,v7,J,Q);K.layers=this.layers,this.add(K);let H=new TJ(y7,v7,J,Q);H.layers=this.layers,this.add(H);let X=new TJ(y7,v7,J,Q);X.layers=this.layers,this.add(X);let Y=new TJ(y7,v7,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,W,K,H,X]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,K,H,X,Y,U]=this.children,G=J.getRenderTarget(),E=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),q=J.xr.enabled;J.xr.enabled=!1;let F=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let R=!1;if(J.isWebGLRenderer===!0)R=J.state.buffers.depth.getReversed();else R=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),R&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,1,Z),R&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,Z),R&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,Z),R&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,4,Z),R&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.mipmapsAutoUpdate=F,J.setRenderTarget($,5,Z),R&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(G,E,N),J.xr.enabled=q,$.texture.needsPMREMUpdate=!0}}class EW extends TJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}class qW{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(J){if(this._document=J,J.hidden!==void 0)this._pageVisibilityHandler=kE.bind(this),J.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(J){return this._timescale=J,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(J){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(J!==void 0?J:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function kE(){if(this._document.hidden===!1)this.reset()}var i8=new C,GK=new jJ,VE=new C,o8=new C,a8=new C;class nH extends qJ{constructor(){super();this.type="AudioListener",this.context=zQ.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new qW}getInput(){return this.gain}removeFilter(){if(this.filter!==null)this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null;return this}getFilter(){return this.filter}setFilter(J){if(this.filter!==null)this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination);else this.gain.disconnect(this.context.destination);return this.filter=J,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(J){return this.gain.gain.setTargetAtTime(J,this.context.currentTime,0.01),this}updateMatrixWorld(J){super.updateMatrixWorld(J),this._timer.update();let Q=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(i8,GK,VE),o8.set(0,0,-1).applyQuaternion(GK),a8.set(0,1,0).applyQuaternion(GK),Q.positionX){let $=this.context.currentTime+this.timeDelta;Q.positionX.linearRampToValueAtTime(i8.x,$),Q.positionY.linearRampToValueAtTime(i8.y,$),Q.positionZ.linearRampToValueAtTime(i8.z,$),Q.forwardX.linearRampToValueAtTime(o8.x,$),Q.forwardY.linearRampToValueAtTime(o8.y,$),Q.forwardZ.linearRampToValueAtTime(o8.z,$),Q.upX.linearRampToValueAtTime(a8.x,$),Q.upY.linearRampToValueAtTime(a8.y,$),Q.upZ.linearRampToValueAtTime(a8.z,$)}else Q.setPosition(i8.x,i8.y,i8.z),Q.setOrientation(o8.x,o8.y,o8.z,a8.x,a8.y,a8.z)}}class FW extends qJ{constructor(J){super();this.type="Audio",this.listener=J,this.context=J.context,this.gain=this.context.createGain(),this.gain.connect(J.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(J){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=J,this.connect(),this}setMediaElementSource(J){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(J),this.connect(),this}setMediaStreamSource(J){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(J),this.connect(),this}setBuffer(J){if(this.buffer=J,this.sourceType="buffer",this.autoplay)this.play();return this}play(J=0){if(this.isPlaying===!0){O0("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){O0("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+J;let Q=this.context.createBufferSource();return Q.buffer=this.buffer,Q.loop=this.loop,Q.loopStart=this.loopStart,Q.loopEnd=this.loopEnd,Q.onended=this.onEnded.bind(this),Q.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=Q,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){O0("Audio: this Audio has no playback control.");return}if(this.isPlaying===!0){if(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0)this._progress=this._progress%(this.duration||this.buffer.duration);this.source.stop(),this.source.onended=null,this.isPlaying=!1}return this}stop(J=0){if(this.hasPlaybackControl===!1){O0("Audio: this Audio has no playback control.");return}if(this._progress=0,this.source!==null)this.source.stop(this.context.currentTime+J),this.source.onended=null;return this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let J=1,Q=this.filters.length;J<Q;J++)this.filters[J-1].connect(this.filters[J]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected===!1)return;if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let J=1,Q=this.filters.length;J<Q;J++)this.filters[J-1].disconnect(this.filters[J]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(J){if(!J)J=[];if(this._connected===!0)this.disconnect(),this.filters=J.slice(),this.connect();else this.filters=J.slice();return this}setDetune(J){if(this.detune=J,this.isPlaying===!0&&this.source.detune!==void 0)this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,0.01);return this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(J){return this.setFilters(J?[J]:[])}setPlaybackRate(J){if(this.hasPlaybackControl===!1){O0("Audio: this Audio has no playback control.");return}if(this.playbackRate=J,this.isPlaying===!0)this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,0.01);return this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){if(this.hasPlaybackControl===!1)return O0("Audio: this Audio has no playback control."),!1;return this.loop}setLoop(J){if(this.hasPlaybackControl===!1){O0("Audio: this Audio has no playback control.");return}if(this.loop=J,this.isPlaying===!0)this.source.loop=this.loop;return this}setLoopStart(J){return this.loopStart=J,this}setLoopEnd(J){return this.loopEnd=J,this}getVolume(){return this.gain.gain.value}setVolume(J){return this.gain.gain.setTargetAtTime(J,this.context.currentTime,0.01),this}copy(J,Q){if(super.copy(J,Q),J.sourceType!=="buffer")return O0("Audio: Audio source type cannot be copied."),this;return this.autoplay=J.autoplay,this.buffer=J.buffer,this.detune=J.detune,this.loop=J.loop,this.loopStart=J.loopStart,this.loopEnd=J.loopEnd,this.offset=J.offset,this.duration=J.duration,this.playbackRate=J.playbackRate,this.hasPlaybackControl=J.hasPlaybackControl,this.sourceType=J.sourceType,this.filters=J.filters.slice(),this}clone(J){return new this.constructor(this.listener).copy(this,J)}}var r8=new C,rY=new jJ,BE=new C,t8=new C;class sH extends FW{constructor(J){super(J);this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(J){return this.panner.refDistance=J,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(J){return this.panner.rolloffFactor=J,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(J){return this.panner.distanceModel=J,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(J){return this.panner.maxDistance=J,this}setDirectionalCone(J,Q,$){return this.panner.coneInnerAngle=J,this.panner.coneOuterAngle=Q,this.panner.coneOuterGain=$,this}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(r8,rY,BE),t8.set(0,0,1).applyQuaternion(rY);let Q=this.panner;if(Q.positionX){let $=this.context.currentTime+this.listener.timeDelta;Q.positionX.linearRampToValueAtTime(r8.x,$),Q.positionY.linearRampToValueAtTime(r8.y,$),Q.positionZ.linearRampToValueAtTime(r8.z,$),Q.orientationX.linearRampToValueAtTime(t8.x,$),Q.orientationY.linearRampToValueAtTime(t8.y,$),Q.orientationZ.linearRampToValueAtTime(t8.z,$)}else Q.setPosition(r8.x,r8.y,r8.z),Q.setOrientation(t8.x,t8.y,t8.z)}}class iH{constructor(J,Q=2048){this.analyser=J.context.createAnalyser(),this.analyser.fftSize=Q,this.data=new Uint8Array(this.analyser.frequencyBinCount),J.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let J=0,Q=this.getFrequencyData();for(let $=0;$<Q.length;$++)J+=Q[$];return J/Q.length}}class OW{constructor(J,Q,$){this.binding=J,this.valueSize=$;let Z,W,K;switch(Q){case"quaternion":Z=this._slerp,W=this._slerpAdditive,K=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array($*6),this._workIndex=5;break;case"string":case"bool":Z=this._select,W=this._select,K=this._setAdditiveIdentityOther,this.buffer=Array($*5);break;default:Z=this._lerp,W=this._lerpAdditive,K=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array($*5)}this._mixBufferRegion=Z,this._mixBufferRegionAdditive=W,this._setIdentity=K,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(J,Q){let $=this.buffer,Z=this.valueSize,W=J*Z+Z,K=this.cumulativeWeight;if(K===0){for(let H=0;H!==Z;++H)$[W+H]=$[H];K=Q}else{K+=Q;let H=Q/K;this._mixBufferRegion($,W,0,H,Z)}this.cumulativeWeight=K}accumulateAdditive(J){let Q=this.buffer,$=this.valueSize,Z=$*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(Q,Z,0,J,$),this.cumulativeWeightAdditive+=J}apply(J){let Q=this.valueSize,$=this.buffer,Z=J*Q+Q,W=this.cumulativeWeight,K=this.cumulativeWeightAdditive,H=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,W<1){let X=Q*this._origIndex;this._mixBufferRegion($,Z,X,1-W,Q)}if(K>0)this._mixBufferRegionAdditive($,Z,this._addIndex*Q,1,Q);for(let X=Q,Y=Q+Q;X!==Y;++X)if($[X]!==$[X+Q]){H.setValue($,Z);break}}saveOriginalState(){let J=this.binding,Q=this.buffer,$=this.valueSize,Z=$*this._origIndex;J.getValue(Q,Z);for(let W=$,K=Z;W!==K;++W)Q[W]=Q[Z+W%$];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let J=this.valueSize*3;this.binding.setValue(this.buffer,J)}_setAdditiveIdentityNumeric(){let J=this._addIndex*this.valueSize,Q=J+this.valueSize;for(let $=J;$<Q;$++)this.buffer[$]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let J=this._origIndex*this.valueSize,Q=this._addIndex*this.valueSize;for(let $=0;$<this.valueSize;$++)this.buffer[Q+$]=this.buffer[J+$]}_select(J,Q,$,Z,W){if(Z>=0.5)for(let K=0;K!==W;++K)J[Q+K]=J[$+K]}_slerp(J,Q,$,Z){jJ.slerpFlat(J,Q,J,Q,J,$,Z)}_slerpAdditive(J,Q,$,Z,W){let K=this._workIndex*W;jJ.multiplyQuaternionsFlat(J,K,J,Q,J,$),jJ.slerpFlat(J,Q,J,Q,J,K,Z)}_lerp(J,Q,$,Z,W){let K=1-Z;for(let H=0;H!==W;++H){let X=Q+H;J[X]=J[X]*K+J[$+H]*Z}}_lerpAdditive(J,Q,$,Z,W){for(let K=0;K!==W;++K){let H=Q+K;J[H]=J[H]+J[$+K]*Z}}}var oH="\\[\\]\\.:\\/",zE=new RegExp("["+oH+"]","g"),aH="[^"+oH+"]",IE="[^"+oH.replace("\\.","")+"]",AE=/((?:WC+[\/:])*)/.source.replace("WC",aH),_E=/(WCOD+)?/.source.replace("WCOD",IE),PE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",aH),CE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",aH),wE=new RegExp("^"+AE+_E+PE+CE+"$"),TE=["material","materials","bones","map"],R$=["__proto__","constructor","prototype"];class dG{constructor(J,Q,$){let Z=$||YJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,W=$.length;Z!==W;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class YJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||YJ.parseTrackName(Q),this.node=YJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new YJ(J,Q,$);else return new YJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(zE,"")}static parseTrackName(J){let Q=wE.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let W=$.nodeName.substring(Z+1);if(TE.indexOf(W)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=W}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(W){for(let K=0;K<W.length;K++){let H=W[K];if(H.name===Q||H.uuid===Q)return H;let X=$(H.children);if(X)return X}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,W=Q.propertyIndex;if(!J)J=YJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){O0("PropertyBinding: No target node found for track: "+this.path+".");return}if(R$.includes($)||R$.includes(Q.objectIndex)||R$.includes(Z)||R$.includes(W)){j0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){j0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){j0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){j0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===Y){Y=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){j0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){j0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){j0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){j0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let K=J[Z];if(K===void 0){let Y=Q.nodeName;j0("PropertyBinding: Trying to update property for track: "+Y+"."+Z+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(W!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){j0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){j0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}if(K[W]===void 0){j0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}X=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=W}else if(K.fromArray!==void 0&&K.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))X=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=Z;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}YJ.Composite=dG;YJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};YJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};YJ.prototype.GetterByBindingType=[YJ.prototype._getValue_direct,YJ.prototype._getValue_array,YJ.prototype._getValue_arrayElement,YJ.prototype._getValue_toArray];YJ.prototype.SetterByBindingTypeAndVersioning=[[YJ.prototype._setValue_direct,YJ.prototype._setValue_direct_setNeedsUpdate,YJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_array,YJ.prototype._setValue_array_setNeedsUpdate,YJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_arrayElement,YJ.prototype._setValue_arrayElement_setNeedsUpdate,YJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_fromArray,YJ.prototype._setValue_fromArray_setNeedsUpdate,YJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class rH{constructor(){this.isAnimationObjectGroup=!0,this.uuid=R9(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let J={};this._indicesByUUID=J;for(let $=0,Z=arguments.length;$!==Z;++$)J[arguments[$].uuid]=$;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let Q=this;this.stats={objects:{get total(){return Q._objects.length},get inUse(){return this.total-Q.nCachedObjects_}},get bindingsPerObject(){return Q._bindings.length}}}add(){let J=this._objects,Q=this._indicesByUUID,$=this._paths,Z=this._parsedPaths,W=this._bindings,K=W.length,H=void 0,X=J.length,Y=this.nCachedObjects_;for(let U=0,G=arguments.length;U!==G;++U){let E=arguments[U],N=E.uuid,q=Q[N];if(q===void 0){q=X++,Q[N]=q,J.push(E);for(let F=0,R=K;F!==R;++F)W[F].push(new YJ(E,$[F],Z[F]))}else if(q<Y){H=J[q];let F=--Y,R=J[F];Q[R.uuid]=q,J[q]=R,Q[N]=F,J[F]=E;for(let D=0,O=K;D!==O;++D){let V=W[D],B=V[F],I=V[q];if(V[q]=B,I===void 0)I=new YJ(E,$[D],Z[D]);V[F]=I}}else if(J[q]!==H)j0("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=Y}remove(){let J=this._objects,Q=this._indicesByUUID,$=this._bindings,Z=$.length,W=this.nCachedObjects_;for(let K=0,H=arguments.length;K!==H;++K){let X=arguments[K],Y=X.uuid,U=Q[Y];if(U!==void 0&&U>=W){let G=W++,E=J[G];Q[E.uuid]=U,J[U]=E,Q[Y]=G,J[G]=X;for(let N=0,q=Z;N!==q;++N){let F=$[N],R=F[G],D=F[U];F[U]=R,F[G]=D}}}this.nCachedObjects_=W}uncache(){let J=this._objects,Q=this._indicesByUUID,$=this._bindings,Z=$.length,W=this.nCachedObjects_,K=J.length;for(let H=0,X=arguments.length;H!==X;++H){let Y=arguments[H],U=Y.uuid,G=Q[U];if(G!==void 0)if(delete Q[U],G<W){let E=--W,N=J[E],q=--K,F=J[q];if(G!==E)Q[N.uuid]=G;if(J[G]=N,E!==q)Q[F.uuid]=E;J[E]=F,J.pop();for(let R=0,D=Z;R!==D;++R){let O=$[R],V=O[E],B=O[q];O[G]=V,O[E]=B,O.pop()}}else{let E=--K,N=J[E];if(G!==E)Q[N.uuid]=G;J[G]=N,J.pop();for(let q=0,F=Z;q!==F;++q){let R=$[q];R[G]=R[E],R.pop()}}}this.nCachedObjects_=W}subscribe_(J,Q){let $=this._bindingsIndicesByPath,Z=$[J],W=this._bindings;if(Z!==void 0)return W[Z];let K=this._paths,H=this._parsedPaths,X=this._objects,Y=X.length,U=this.nCachedObjects_,G=Array(Y);Z=W.length,$[J]=Z,K.push(J),H.push(Q),W.push(G);for(let E=U,N=X.length;E!==N;++E){let q=X[E];G[E]=new YJ(q,J,Q)}return G}unsubscribe_(J){let Q=this._bindingsIndicesByPath,$=Q[J];if($!==void 0){let Z=this._paths,W=this._parsedPaths,K=this._bindings,H=K.length-1,X=K[H],Y=Z[H];Q[Y]=$,K[$]=X,K.pop(),W[$]=W[H],W.pop(),Z[$]=Z[H],Z.pop()}}}class DW{constructor(J,Q,$=null,Z=Q.blendMode){this._mixer=J,this._clip=Q,this._localRoot=$,this.blendMode=Z;let W=Q.tracks,K=W.length,H=Array(K),X={endingStart:2400,endingEnd:2400};for(let Y=0;Y!==K;++Y){let U=W[Y].createInterpolant(null);H[Y]=U,U.settings=X}this._interpolantSettings=X,this._interpolants=H,this._propertyBindings=Array(K),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(J){return this._startTime=J,this}setLoop(J,Q){return this.loop=J,this.repetitions=Q,this}setEffectiveWeight(J){return this.weight=J,this._effectiveWeight=this.enabled?J:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(J){return this._scheduleFading(J,0,1)}fadeOut(J){return this._scheduleFading(J,1,0)}crossFadeFrom(J,Q,$=!1){if(J.fadeOut(Q),this.fadeIn(Q),$===!0){let Z=this._clip.duration,W=J._clip.duration,K=W/Z,H=Z/W;J._restoreTimeScale=J.timeScale,this._restoreTimeScale=this.timeScale,J.warp(1,K,Q),this.warp(H,1,Q)}return this}crossFadeTo(J,Q,$=!1){return J.crossFadeFrom(this,Q,$)}stopFading(){let J=this._weightInterpolant;if(J!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}setEffectiveTimeScale(J){return this.timeScale=J,this._effectiveTimeScale=this.paused?0:J,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(J){return this.timeScale=this._clip.duration/J,this.stopWarping()}syncWith(J){return this.time=J.time,this.timeScale=J.timeScale,this.stopWarping()}halt(J){return this.warp(this._effectiveTimeScale,0,J)}warp(J,Q,$){let Z=this._mixer,W=Z.time,K=this.timeScale,H=this._timeScaleInterpolant;if(H===null)H=Z._lendControlInterpolant(),this._timeScaleInterpolant=H;let{parameterPositions:X,sampleValues:Y}=H;return X[0]=W,X[1]=W+$,Y[0]=J/K,Y[1]=Q/K,this}stopWarping(){let J=this._timeScaleInterpolant;if(J!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(J,Q,$,Z){if(!this.enabled){this._updateWeight(J);return}let W=this._startTime;if(W!==null){let X=(J-W)*$;if(X<0||$===0)Q=0;else this._startTime=null,Q=$*X}Q*=this._updateTimeScale(J);let K=this._updateTime(Q),H=this._updateWeight(J);if(H>0){let X=this._interpolants,Y=this._propertyBindings;switch(this.blendMode){case 2501:for(let U=0,G=X.length;U!==G;++U)X[U].evaluate(K),Y[U].accumulateAdditive(H);break;case 2500:default:for(let U=0,G=X.length;U!==G;++U)X[U].evaluate(K),Y[U].accumulate(Z,H)}}}_updateWeight(J){let Q=0;if(this.enabled){Q=this.weight;let $=this._weightInterpolant;if($!==null){let Z=$.evaluate(J)[0];if(Q*=Z,J>$.parameterPositions[1]){if(this.stopFading(),Z===0)this.enabled=!1}}}return this._effectiveWeight=Q,Q}_updateTimeScale(J){let Q=0;if(!this.paused){Q=this.timeScale;let $=this._timeScaleInterpolant;if($!==null){let Z=$.evaluate(J)[0];if(Q*=Z,J>$.parameterPositions[1]){if(Q===0)this.paused=!0;else{if(this._restoreTimeScale!==null)Q=this._restoreTimeScale;this.timeScale=Q}this.stopWarping()}}}return this._effectiveTimeScale=Q,Q}_updateTime(J){let Q=this._clip.duration,$=this.loop,Z=this.time+J,W=this._loopCount,K=$===2202;if(J===0){if(W===-1)return Z;return K&&(W&1)===1?Q-Z:Z}if($===2200){if(W===-1)this._loopCount=0,this._setEndings(!0,!0,!1);J:{if(Z>=Q)Z=Q;else if(Z<0)Z=0;else{this.time=Z;break J}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=Z,this._mixer.dispatchEvent({type:"finished",action:this,direction:J<0?-1:1})}}else{if(W===-1)if(J>=0)W=0,this._setEndings(!0,this.repetitions===0,K);else this._setEndings(this.repetitions===0,!0,K);if(Z>=Q||Z<0){let H=Math.floor(Z/Q);Z-=Q*H,W+=Math.abs(H);let X=this.repetitions-W;if(X<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;Z=J>0?Q:0,this.time=Z,this._mixer.dispatchEvent({type:"finished",action:this,direction:J>0?1:-1})}else{if(X===1){let Y=J<0;this._setEndings(Y,!Y,K)}else this._setEndings(!1,!1,K);this._loopCount=W,this.time=Z,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:H})}}else this._loopCount=W,this.time=Z;if(K&&(W&1)===1)return Q-Z}return Z}_setEndings(J,Q,$){let Z=this._interpolantSettings,W=Z.endingStart,K=Z.endingEnd;if($)Z.endingStart=2401,Z.endingEnd=2401;else{if(J)Z.endingStart=this.zeroSlopeAtStart?2401:2400;else Z.endingStart=2402;if(Q)Z.endingEnd=this.zeroSlopeAtEnd?2401:2400;else Z.endingEnd=2402}if(Z.endingStart!==W||Z.endingEnd!==K){let H=this._interpolants;for(let X=0,Y=H.length;X!==Y;++X)H[X]._cachedIndex=0}}_scheduleFading(J,Q,$){let Z=this._mixer,W=Z.time,K=this._weightInterpolant;if(K===null)K=Z._lendControlInterpolant(),this._weightInterpolant=K;let{parameterPositions:H,sampleValues:X}=K;return H[0]=W,X[0]=Q,H[1]=W+J,X[1]=$,this}}var SE=new Float32Array(1);class tH extends X9{constructor(J){super();if(this._root=J,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(J,Q){let $=J._localRoot||this._root,Z=J._clip.tracks,W=Z.length,K=J._propertyBindings,H=J._interpolants,X=$.uuid,Y=this._bindingsByRootAndName,U=Y.get(X);if(U===void 0)U=new Map,Y.set(X,U);for(let G=0;G!==W;++G){let E=Z[G],N=E.name,q=U.get(N);if(q!==void 0)++q.referenceCount,K[G]=q;else{if(q=K[G],q!==void 0){if(q._cacheIndex===null)++q.referenceCount,this._addInactiveBinding(q,X,N);continue}let F=Q&&Q._propertyBindings[G].binding.parsedPath;q=new OW(YJ.create($,N,F),E.ValueTypeName,E.getValueSize()),++q.referenceCount,this._addInactiveBinding(q,X,N),K[G]=q}H[G].resultBuffer=q.buffer}}_activateAction(J){if(!this._isActiveAction(J)){if(J._cacheIndex===null){let $=(J._localRoot||this._root).uuid,Z=J._clip.uuid,W=this._actionsByClip.get(Z);this._bindAction(J,W&&W.knownActions[0]),this._addInactiveAction(J,Z,$)}let Q=J._propertyBindings;for(let $=0,Z=Q.length;$!==Z;++$){let W=Q[$];if(W.useCount++===0)this._lendBinding(W),W.saveOriginalState()}this._lendAction(J)}}_deactivateAction(J){if(this._isActiveAction(J)){let Q=J._propertyBindings;for(let $=0,Z=Q.length;$!==Z;++$){let W=Q[$];if(--W.useCount===0)W.restoreOriginalState(),this._takeBackBinding(W)}this._takeBackAction(J)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let J=this;this.stats={actions:{get total(){return J._actions.length},get inUse(){return J._nActiveActions}},bindings:{get total(){return J._bindings.length},get inUse(){return J._nActiveBindings}},controlInterpolants:{get total(){return J._controlInterpolants.length},get inUse(){return J._nActiveControlInterpolants}}}}_isActiveAction(J){let Q=J._cacheIndex;return Q!==null&&Q<this._nActiveActions}_addInactiveAction(J,Q,$){let Z=this._actions,W=this._actionsByClip,K=W.get(Q);if(K===void 0)K={knownActions:[J],actionByRoot:new Map},J._byClipCacheIndex=0,W.set(Q,K);else{let H=K.knownActions;J._byClipCacheIndex=H.length,H.push(J)}J._cacheIndex=Z.length,Z.push(J),K.actionByRoot.set($,J)}_removeInactiveAction(J){let Q=this._actions,$=Q[Q.length-1],Z=J._cacheIndex;$._cacheIndex=Z,Q[Z]=$,Q.pop(),J._cacheIndex=null;let W=J._clip.uuid,K=this._actionsByClip,H=K.get(W),X=H.knownActions,Y=X[X.length-1],U=J._byClipCacheIndex;Y._byClipCacheIndex=U,X[U]=Y,X.pop(),J._byClipCacheIndex=null;let G=H.actionByRoot,E=(J._localRoot||this._root).uuid;if(G.delete(E),X.length===0)K.delete(W);this._removeInactiveBindingsForAction(J)}_removeInactiveBindingsForAction(J){let Q=J._propertyBindings;for(let $=0,Z=Q.length;$!==Z;++$){let W=Q[$];if(--W.referenceCount===0)this._removeInactiveBinding(W)}}_lendAction(J){let Q=this._actions,$=J._cacheIndex,Z=this._nActiveActions++,W=Q[Z];J._cacheIndex=Z,Q[Z]=J,W._cacheIndex=$,Q[$]=W}_takeBackAction(J){let Q=this._actions,$=J._cacheIndex,Z=--this._nActiveActions,W=Q[Z];J._cacheIndex=Z,Q[Z]=J,W._cacheIndex=$,Q[$]=W}_addInactiveBinding(J,Q,$){let Z=this._bindingsByRootAndName,W=this._bindings,K=Z.get(Q);if(K===void 0)K=new Map,Z.set(Q,K);K.set($,J),J._cacheIndex=W.length,W.push(J)}_removeInactiveBinding(J){let Q=this._bindings,$=J.binding,Z=$.rootNode.uuid,W=$.path,K=this._bindingsByRootAndName,H=K.get(Z),X=Q[Q.length-1],Y=J._cacheIndex;if(X._cacheIndex=Y,Q[Y]=X,Q.pop(),H.delete(W),H.size===0)K.delete(Z)}_lendBinding(J){let Q=this._bindings,$=J._cacheIndex,Z=this._nActiveBindings++,W=Q[Z];J._cacheIndex=Z,Q[Z]=J,W._cacheIndex=$,Q[$]=W}_takeBackBinding(J){let Q=this._bindings,$=J._cacheIndex,Z=--this._nActiveBindings,W=Q[Z];J._cacheIndex=Z,Q[Z]=J,W._cacheIndex=$,Q[$]=W}_lendControlInterpolant(){let J=this._controlInterpolants,Q=this._nActiveControlInterpolants++,$=J[Q];if($===void 0)$=new MQ(new Float32Array(2),new Float32Array(2),1,SE),$.__cacheIndex=Q,J[Q]=$;return $}_takeBackControlInterpolant(J){let Q=this._controlInterpolants,$=J.__cacheIndex,Z=--this._nActiveControlInterpolants,W=Q[Z];J.__cacheIndex=Z,Q[Z]=J,W.__cacheIndex=$,Q[$]=W}clipAction(J,Q,$){let Z=Q||this._root,W=Z.uuid,K=typeof J==="string"?$7.findByName(Z,J):J,H=K!==null?K.uuid:J,X=this._actionsByClip.get(H),Y=null;if($===void 0)if(K!==null)$=K.blendMode;else $=2500;if(X!==void 0){let G=X.actionByRoot.get(W);if(G!==void 0&&G.blendMode===$)return G;if(Y=X.knownActions[0],K===null)K=Y._clip}if(K===null)return null;let U=new DW(this,K,Q,$);return this._bindAction(U,Y),this._addInactiveAction(U,H,W),U}existingAction(J,Q){let $=Q||this._root,Z=$.uuid,W=typeof J==="string"?$7.findByName($,J):J,K=W?W.uuid:J,H=this._actionsByClip.get(K);if(H!==void 0)return H.actionByRoot.get(Z)||null;return null}stopAllAction(){let J=this._actions,Q=this._nActiveActions;for(let $=Q-1;$>=0;--$)J[$].stop();return this}update(J){J*=this.timeScale;let Q=this._actions,$=this._nActiveActions,Z=this.time+=J,W=Math.sign(J),K=this._accuIndex^=1;for(let Y=0;Y!==$;++Y)Q[Y]._update(Z,J,W,K);let H=this._bindings,X=this._nActiveBindings;for(let Y=0;Y!==X;++Y)H[Y].apply(K);return this}setTime(J){this.time=0;for(let Q=0;Q<this._actions.length;Q++)this._actions[Q].time=0,this._actions[Q]._loopCount=-1;return this.update(J)}getRoot(){return this._root}uncacheClip(J){let Q=this._actions,$=J.uuid,Z=this._actionsByClip,W=Z.get($);if(W!==void 0){let K=W.knownActions;for(let H=0,X=K.length;H!==X;++H){let Y=K[H];this._deactivateAction(Y);let U=Y._cacheIndex,G=Q[Q.length-1];Y._cacheIndex=null,Y._byClipCacheIndex=null,G._cacheIndex=U,Q[U]=G,Q.pop(),this._removeInactiveBindingsForAction(Y)}Z.delete($)}}uncacheRoot(J){let Q=J.uuid,$=this._actionsByClip;for(let K of $.values()){let H=K.actionByRoot.get(Q);if(H!==void 0)this._deactivateAction(H),this._removeInactiveAction(H)}let Z=this._bindingsByRootAndName,W=Z.get(Q);if(W!==void 0)for(let K of W.values())K.restoreOriginalState(),this._removeInactiveBinding(K)}uncacheAction(J,Q){let $=this.existingAction(J,Q);if($!==null)this._deactivateAction($),this._removeInactiveAction($)}}class eH extends n6{constructor(J=1,Q=1,$=1,Z={}){super(J,Q,Z);this.isRenderTarget3D=!0,this.depth=$;for(let W=0;W<this.textures.length;W++){let K=new a7(null,J,Q,$);K.isRenderTargetTexture=!0,K.renderTarget=this,this.textures[W]=K}this._setTextureOptions(Z)}}class MW{constructor(J){this.value=J}clone(){return new MW(this.value.clone===void 0?this.value:this.value.clone())}}var jE=0;class JX extends X9{constructor(){super();this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:jE++}),this.name="",this.usage=35044,this.uniforms=[]}add(J){return this.uniforms.push(J),this}remove(J){let Q=this.uniforms.indexOf(J);if(Q!==-1)this.uniforms.splice(Q,1);return this}setName(J){return this.name=J,this}setUsage(J){return this.usage=J,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(J){this.name=J.name,this.usage=J.usage;let Q=J.uniforms;this.uniforms.length=0;for(let $=0,Z=Q.length;$<Z;$++){let W=Q[$];if(Array.isArray(W))this.uniforms.push(W.map((K)=>K.clone()));else this.uniforms.push(W.clone())}return this}clone(){return new this.constructor().copy(this)}}class QX{constructor(J,Q,$,Z,W,K=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=J,this.type=Q,this.itemSize=$,this.elementSize=Z,this.count=W,this.normalized=K,this.version=0}set needsUpdate(J){if(J===!0)this.version++}setBuffer(J){return this.buffer=J,this}setType(J,Q){return this.type=J,this.elementSize=Q,this}setItemSize(J){return this.itemSize=J,this}setCount(J){return this.count=J,this}}var tY=new c0;class $X{constructor(J,Q,$=0,Z=1/0){this.ray=new v8(J,Q),this.near=$,this.far=Z,this.camera=null,this.layers=new r7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else j0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return tY.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tY),this}intersectObject(J,Q=!0,$=[]){return RK(J,this,$,Q),$.sort(eY),$}intersectObjects(J,Q=!0,$=[]){for(let Z=0,W=J.length;Z<W;Z++)RK(J[Z],this,$,Q);return $.sort(eY),$}}function eY(J,Q){return J.distance-Q.distance}function RK(J,Q,$,Z){let W=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)W=!1}if(W===!0&&Z===!0){let K=J.children;for(let H=0,X=K.length;H<X;H++)RK(K[H],Q,$,!0)}}class ZX{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,O0("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=performance.now();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}class WX{constructor(J=1,Q=0,$=0){this.radius=J,this.phi=Q,this.theta=$}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=d0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(d0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class KX{constructor(J=1,Q=0,$=0){this.radius=J,this.theta=Q,this.y=$}set(J,Q,$){return this.radius=J,this.theta=Q,this.y=$,this}copy(J){return this.radius=J.radius,this.theta=J.theta,this.y=J.y,this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){return this.radius=Math.sqrt(J*J+$*$),this.theta=Math.atan2(J,$),this.y=Q,this}clone(){return new this.constructor().copy(this)}}class HX{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let W=this.elements;return W[0]=J,W[2]=Q,W[1]=$,W[3]=Z,this}}var JU=new J0;class RW{constructor(J=new J0(1/0,1/0),Q=new J0(-1/0,-1/0)){this.isBox2=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=JU.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(J){return this.isEmpty()?J.set(0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,JU).distanceTo(J)}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var QU=new C,L$=new C,f7=new C,b7=new C,NK=new C,yE=new C,vE=new C;class XX{constructor(J=new C,Q=new C){this.start=J,this.end=Q}set(J,Q){return this.start.copy(J),this.end.copy(Q),this}copy(J){return this.start.copy(J.start),this.end.copy(J.end),this}getCenter(J){return J.addVectors(this.start,this.end).multiplyScalar(0.5)}delta(J){return J.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(J,Q){return this.delta(Q).multiplyScalar(J).add(this.start)}closestPointToPointParameter(J,Q){QU.subVectors(J,this.start),L$.subVectors(this.end,this.start);let $=L$.dot(L$);if($===0)return 0;let W=L$.dot(QU)/$;if(Q)W=d0(W,0,1);return W}closestPointToPoint(J,Q,$){let Z=this.closestPointToPointParameter(J,Q);return this.delta($).multiplyScalar(Z).add(this.start)}distanceSqToLine3(J,Q=yE,$=vE){let W,K,H=this.start,X=J.start,Y=this.end,U=J.end;f7.subVectors(Y,H),b7.subVectors(U,X),NK.subVectors(H,X);let G=f7.dot(f7),E=b7.dot(b7),N=b7.dot(NK);if(G<=0.00000000000000010000000000000001&&E<=0.00000000000000010000000000000001)return Q.copy(H),$.copy(X),Q.distanceToSquared($);if(G<=0.00000000000000010000000000000001)W=0,K=N/E,K=d0(K,0,1);else{let q=f7.dot(NK);if(E<=0.00000000000000010000000000000001)K=0,W=d0(-q/G,0,1);else{let F=f7.dot(b7),R=G*E-F*F;if(R!==0)W=d0((F*N-q*E)/R,0,1);else W=0;if(K=(F*W+N)/E,K<0)K=0,W=d0(-q/G,0,1);else if(K>1)K=1,W=d0((F-q)/G,0,1)}}return Q.copy(H).addScaledVector(f7,W),$.copy(X).addScaledVector(b7,K),Q.distanceToSquared($)}applyMatrix4(J){return this.start.applyMatrix4(J),this.end.applyMatrix4(J),this}equals(J){return J.start.equals(this.start)&&J.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}var $U=new C;class YX extends qJ{constructor(J,Q){super();this.light=J,this.matrixAutoUpdate=!1,this.color=Q,this.type="SpotLightHelper";let $=new o0,Z=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let K=0,H=1,X=32;K<X;K++,H++){let Y=K/X*Math.PI*2,U=H/X*Math.PI*2;Z.push(Math.cos(Y),Math.sin(Y),1,Math.cos(U),Math.sin(U),1)}$.setAttribute("position",new A0(Z,3));let W=new pJ({fog:!1,toneMapped:!1});this.cone=new L9($,W),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){if(this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent)this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld);else this.matrix.copy(this.light.matrixWorld);this.matrixWorldNeedsUpdate=!0;let J=this.light.distance?this.light.distance:1000,Q=J*Math.tan(this.light.angle);if(this.cone.scale.set(Q,Q,J),$U.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt($U),this.color!==void 0)this.cone.material.color.set(this.color);else this.cone.material.color.copy(this.light.color)}}var z8=new C,k$=new c0,EK=new c0;class UX extends L9{constructor(J){let Q=uG(J),$=new o0,Z=[],W=[];for(let Y=0;Y<Q.length;Y++){let U=Q[Y];if(U.parent&&U.parent.isBone)Z.push(0,0,0),Z.push(0,0,0),W.push(0,0,0),W.push(0,0,0)}$.setAttribute("position",new A0(Z,3)),$.setAttribute("color",new A0(W,3));let K=new pJ({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super($,K);this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=J,this.bones=Q,this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1;let H=new D0(255),X=new D0(65280);this.setColors(H,X)}updateMatrixWorld(J){let Q=this.bones,$=this.geometry,Z=$.getAttribute("position");EK.copy(this.root.matrixWorld).invert();for(let W=0,K=0;W<Q.length;W++){let H=Q[W];if(H.parent&&H.parent.isBone)k$.multiplyMatrices(EK,H.matrixWorld),z8.setFromMatrixPosition(k$),Z.setXYZ(K,z8.x,z8.y,z8.z),k$.multiplyMatrices(EK,H.parent.matrixWorld),z8.setFromMatrixPosition(k$),Z.setXYZ(K+1,z8.x,z8.y,z8.z),K+=2}$.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(J)}setColors(J,Q){let Z=this.geometry.getAttribute("color");for(let W=0;W<Z.count;W+=2)Z.setXYZ(W,J.r,J.g,J.b),Z.setXYZ(W+1,Q.r,Q.g,Q.b);return Z.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function uG(J){let Q=[];if(J.isBone===!0)Q.push(J);for(let $=0;$<J.children.length;$++)Q.push(...uG(J.children[$]));return Q}class GX extends VJ{constructor(J,Q,$){let Z=new h9(Q,4,2),W=new Y9({wireframe:!0,fog:!1,toneMapped:!1});super(Z,W);this.light=J,this.color=$,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){if(this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0)this.material.color.set(this.color);else this.material.color.copy(this.light.color)}}var fE=new C,ZU=new D0,WU=new D0;class NX extends qJ{constructor(J,Q,$){super();this.light=J,this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1,this.color=$,this.type="HemisphereLightHelper";let Z=new K6(Q);if(Z.rotateY(Math.PI*0.5),this.material=new Y9({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0)this.material.vertexColors=!0;let W=Z.getAttribute("position"),K=new Float32Array(W.count*3);Z.setAttribute("color",new FJ(K,3)),this.add(new VJ(Z,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let J=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let Q=J.geometry.getAttribute("color");ZU.copy(this.light.color),WU.copy(this.light.groundColor);for(let $=0,Z=Q.count;$<Z;$++){let W=$<Z/2?ZU:WU;Q.setXYZ($,W.r,W.g,W.b)}Q.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),J.lookAt(fE.setFromMatrixPosition(this.light.matrixWorld).negate())}}class EX extends L9{constructor(J=10,Q=10,$=4473924,Z=8947848){$=new D0($),Z=new D0(Z);let W=Q/2,K=J/Q,H=J/2,X=[],Y=[];for(let E=0,N=0,q=-H;E<=Q;E++,q+=K){X.push(-H,0,q,H,0,q),X.push(q,0,-H,q,0,H);let F=E===W?$:Z;F.toArray(Y,N),N+=3,F.toArray(Y,N),N+=3,F.toArray(Y,N),N+=3,F.toArray(Y,N),N+=3}let U=new o0;U.setAttribute("position",new A0(X,3)),U.setAttribute("color",new A0(Y,3));let G=new pJ({vertexColors:!0,toneMapped:!1});super(U,G);this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class qX extends L9{constructor(J=10,Q=16,$=8,Z=64,W=4473924,K=8947848){W=new D0(W),K=new D0(K);let H=[],X=[];if(Q>1)for(let G=0;G<Q;G++){let E=G/Q*(Math.PI*2),N=Math.sin(E)*J,q=Math.cos(E)*J;H.push(0,0,0),H.push(N,0,q);let F=G&1?W:K;X.push(F.r,F.g,F.b),X.push(F.r,F.g,F.b)}for(let G=0;G<$;G++){let E=G&1?W:K,N=J-J/$*G;for(let q=0;q<Z;q++){let F=q/Z*(Math.PI*2),R=Math.sin(F)*N,D=Math.cos(F)*N;H.push(R,0,D),X.push(E.r,E.g,E.b),F=(q+1)/Z*(Math.PI*2),R=Math.sin(F)*N,D=Math.cos(F)*N,H.push(R,0,D),X.push(E.r,E.g,E.b)}}let Y=new o0;Y.setAttribute("position",new A0(H,3)),Y.setAttribute("color",new A0(X,3));let U=new pJ({vertexColors:!0,toneMapped:!1});super(Y,U);this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}var KU=new C,V$=new C,HU=new C;class FX extends qJ{constructor(J,Q,$){super();if(this.light=J,this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1,this.color=$,this.type="DirectionalLightHelper",Q===void 0)Q=1;let Z=new o0;Z.setAttribute("position",new A0([-Q,Q,0,Q,Q,0,Q,-Q,0,-Q,-Q,0,-Q,Q,0],3));let W=new pJ({fog:!1,toneMapped:!1});this.lightPlane=new c9(Z,W),this.add(this.lightPlane),Z=new o0,Z.setAttribute("position",new A0([0,0,0,0,0,1],3)),this.targetLine=new c9(Z,W),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){if(this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),KU.setFromMatrixPosition(this.light.matrixWorld),V$.setFromMatrixPosition(this.light.target.matrixWorld),HU.subVectors(V$,KU),this.lightPlane.lookAt(V$),this.color!==void 0)this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color);else this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color);this.targetLine.lookAt(V$),this.targetLine.scale.z=HU.length()}}var B$=new C,AJ=new U6;class OX extends L9{constructor(J){let Q=new o0,$=new pJ({color:16777215,vertexColors:!0,toneMapped:!1}),Z=[],W=[],K={};H("n1","n2"),H("n2","n4"),H("n4","n3"),H("n3","n1"),H("f1","f2"),H("f2","f4"),H("f4","f3"),H("f3","f1"),H("n1","f1"),H("n2","f2"),H("n3","f3"),H("n4","f4"),H("p","n1"),H("p","n2"),H("p","n3"),H("p","n4"),H("u1","u2"),H("u2","u3"),H("u3","u1"),H("c","t"),H("p","c"),H("cn1","cn2"),H("cn3","cn4"),H("cf1","cf2"),H("cf3","cf4");function H(q,F){X(q),X(F)}function X(q){if(Z.push(0,0,0),W.push(0,0,0),K[q]===void 0)K[q]=[];K[q].push(Z.length/3-1)}Q.setAttribute("position",new A0(Z,3)),Q.setAttribute("color",new A0(W,3));super(Q,$);if(this.type="CameraHelper",this.camera=J,this.camera.updateProjectionMatrix)this.camera.updateProjectionMatrix();this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=K,this.update();let Y=new D0(16755200),U=new D0(16711680),G=new D0(43775),E=new D0(16777215),N=new D0(3355443);this.setColors(Y,U,G,E,N)}setColors(J,Q,$,Z,W){let H=this.geometry.getAttribute("color");return H.setXYZ(0,J.r,J.g,J.b),H.setXYZ(1,J.r,J.g,J.b),H.setXYZ(2,J.r,J.g,J.b),H.setXYZ(3,J.r,J.g,J.b),H.setXYZ(4,J.r,J.g,J.b),H.setXYZ(5,J.r,J.g,J.b),H.setXYZ(6,J.r,J.g,J.b),H.setXYZ(7,J.r,J.g,J.b),H.setXYZ(8,J.r,J.g,J.b),H.setXYZ(9,J.r,J.g,J.b),H.setXYZ(10,J.r,J.g,J.b),H.setXYZ(11,J.r,J.g,J.b),H.setXYZ(12,J.r,J.g,J.b),H.setXYZ(13,J.r,J.g,J.b),H.setXYZ(14,J.r,J.g,J.b),H.setXYZ(15,J.r,J.g,J.b),H.setXYZ(16,J.r,J.g,J.b),H.setXYZ(17,J.r,J.g,J.b),H.setXYZ(18,J.r,J.g,J.b),H.setXYZ(19,J.r,J.g,J.b),H.setXYZ(20,J.r,J.g,J.b),H.setXYZ(21,J.r,J.g,J.b),H.setXYZ(22,J.r,J.g,J.b),H.setXYZ(23,J.r,J.g,J.b),H.setXYZ(24,Q.r,Q.g,Q.b),H.setXYZ(25,Q.r,Q.g,Q.b),H.setXYZ(26,Q.r,Q.g,Q.b),H.setXYZ(27,Q.r,Q.g,Q.b),H.setXYZ(28,Q.r,Q.g,Q.b),H.setXYZ(29,Q.r,Q.g,Q.b),H.setXYZ(30,Q.r,Q.g,Q.b),H.setXYZ(31,Q.r,Q.g,Q.b),H.setXYZ(32,$.r,$.g,$.b),H.setXYZ(33,$.r,$.g,$.b),H.setXYZ(34,$.r,$.g,$.b),H.setXYZ(35,$.r,$.g,$.b),H.setXYZ(36,$.r,$.g,$.b),H.setXYZ(37,$.r,$.g,$.b),H.setXYZ(38,Z.r,Z.g,Z.b),H.setXYZ(39,Z.r,Z.g,Z.b),H.setXYZ(40,W.r,W.g,W.b),H.setXYZ(41,W.r,W.g,W.b),H.setXYZ(42,W.r,W.g,W.b),H.setXYZ(43,W.r,W.g,W.b),H.setXYZ(44,W.r,W.g,W.b),H.setXYZ(45,W.r,W.g,W.b),H.setXYZ(46,W.r,W.g,W.b),H.setXYZ(47,W.r,W.g,W.b),H.setXYZ(48,W.r,W.g,W.b),H.setXYZ(49,W.r,W.g,W.b),H.needsUpdate=!0,this}update(){let J=this.geometry,Q=this.pointMap,$=1,Z=1,W,K;if(AJ.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)W=1,K=0;else if(this.camera.coordinateSystem===2000)W=-1,K=1;else if(this.camera.coordinateSystem===2001)W=0,K=1;else throw Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);_J("c",Q,J,AJ,0,0,W),_J("t",Q,J,AJ,0,0,K),_J("n1",Q,J,AJ,-1,-1,W),_J("n2",Q,J,AJ,1,-1,W),_J("n3",Q,J,AJ,-1,1,W),_J("n4",Q,J,AJ,1,1,W),_J("f1",Q,J,AJ,-1,-1,K),_J("f2",Q,J,AJ,1,-1,K),_J("f3",Q,J,AJ,-1,1,K),_J("f4",Q,J,AJ,1,1,K),_J("u1",Q,J,AJ,0.7,1.1,W),_J("u2",Q,J,AJ,-0.7,1.1,W),_J("u3",Q,J,AJ,0,2,W),_J("cf1",Q,J,AJ,-1,0,K),_J("cf2",Q,J,AJ,1,0,K),_J("cf3",Q,J,AJ,0,-1,K),_J("cf4",Q,J,AJ,0,1,K),_J("cn1",Q,J,AJ,-1,0,W),_J("cn2",Q,J,AJ,1,0,W),_J("cn3",Q,J,AJ,0,-1,W),_J("cn4",Q,J,AJ,0,1,W),J.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function _J(J,Q,$,Z,W,K,H){B$.set(W,K,H).unproject(Z);let X=Q[J];if(X!==void 0){let Y=$.getAttribute("position");for(let U=0,G=X.length;U<G;U++)Y.setXYZ(X[U],B$.x,B$.y,B$.z)}}var z$=new xJ;class DX extends L9{constructor(J,Q=16776960){let $=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),Z=new Float32Array(24),W=new o0;W.setIndex(new FJ($,1)),W.setAttribute("position",new FJ(Z,3));super(W,new pJ({color:Q,toneMapped:!1}));this.object=J,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0)z$.setFromObject(this.object);if(z$.isEmpty())return;let{min:J,max:Q}=z$,$=this.geometry.attributes.position,Z=$.array;Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=J.x,Z[4]=Q.y,Z[5]=Q.z,Z[6]=J.x,Z[7]=J.y,Z[8]=Q.z,Z[9]=Q.x,Z[10]=J.y,Z[11]=Q.z,Z[12]=Q.x,Z[13]=Q.y,Z[14]=J.z,Z[15]=J.x,Z[16]=Q.y,Z[17]=J.z,Z[18]=J.x,Z[19]=J.y,Z[20]=J.z,Z[21]=Q.x,Z[22]=J.y,Z[23]=J.z,$.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(J){return this.object=J,this.update(),this}copy(J,Q){return super.copy(J,Q),this.object=J.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class MX extends L9{constructor(J,Q=16776960){let $=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),Z=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],W=new o0;W.setIndex(new FJ($,1)),W.setAttribute("position",new A0(Z,3));super(W,new pJ({color:Q,toneMapped:!1}));this.box=J,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(J){let Q=this.box;if(Q.isEmpty())return;Q.getCenter(this.position),Q.getSize(this.scale),this.scale.multiplyScalar(0.5),super.updateMatrixWorld(J)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class RX extends c9{constructor(J,Q=1,$=16776960){let Z=$,W=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],K=new o0;K.setAttribute("position",new A0(W,3)),K.computeBoundingSphere();super(K,new pJ({color:Z,toneMapped:!1}));this.type="PlaneHelper",this.plane=J,this.size=Q;let H=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],X=new o0;X.setAttribute("position",new A0(H,3)),X.computeBoundingSphere(),this.add(new VJ(X,new Y9({color:Z,opacity:0.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(J){this.position.set(0,0,0),this.scale.set(0.5*this.size,0.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(J)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}var XU=new C,I$,qK;class LX extends qJ{constructor(J=new C(0,0,1),Q=new C(0,0,0),$=1,Z=16776960,W=$*0.2,K=W*0.2){super();if(this.type="ArrowHelper",I$===void 0)I$=new o0,I$.setAttribute("position",new A0([0,0,0,0,1,0],3)),qK=new Z6(0.5,1,5,1),qK.translate(0,-0.5,0);this.position.copy(Q),this.line=new c9(I$,new pJ({color:Z,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new VJ(qK,new Y9({color:Z,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(J),this.setLength($,W,K)}setDirection(J){if(J.y>0.99999)this.quaternion.set(0,0,0,1);else if(J.y<-0.99999)this.quaternion.set(1,0,0,0);else{XU.set(J.z,0,-J.x).normalize();let Q=Math.acos(J.y);this.quaternion.setFromAxisAngle(XU,Q)}}setLength(J,Q=J*0.2,$=Q*0.2){this.line.scale.set(1,Math.max(0.0001,J-Q),1),this.line.updateMatrix(),this.cone.scale.set($,Q,$),this.cone.position.y=J,this.cone.updateMatrix()}setColor(J){this.line.material.color.set(J),this.cone.material.color.set(J)}copy(J){return super.copy(J,!1),this.line.copy(J.line),this.cone.copy(J.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class kX extends L9{constructor(J=1){let Q=[0,0,0,J,0,0,0,0,0,0,J,0,0,0,0,0,0,J],$=[1,0,0,1,0.6,0,0,1,0,0.6,1,0,0,0,1,0,0.6,1],Z=new o0;Z.setAttribute("position",new A0(Q,3)),Z.setAttribute("color",new A0($,3));let W=new pJ({vertexColors:!0,toneMapped:!1});super(Z,W);this.type="AxesHelper"}setColors(J,Q,$){let Z=new D0,W=this.geometry.attributes.color.array;return Z.set(J),Z.toArray(W,0),Z.toArray(W,3),Z.set(Q),Z.toArray(W,6),Z.toArray(W,9),Z.set($),Z.toArray(W,12),Z.toArray(W,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class VX{constructor(){this.type="ShapePath",this.color=new D0,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(J,Q){return this.currentPath=new S9,this.subPaths.push(this.currentPath),this.currentPath.moveTo(J,Q),this}lineTo(J,Q){return this.currentPath.lineTo(J,Q),this}quadraticCurveTo(J,Q,$,Z){return this.currentPath.quadraticCurveTo(J,Q,$,Z),this}bezierCurveTo(J,Q,$,Z,W,K){return this.currentPath.bezierCurveTo(J,Q,$,Z,W,K),this}splineThru(J){return this.currentPath.splineThru(J),this}toShapes(){function J(X,Y){let U=!1,G=Y.length;for(let E=0,N=G-1;E<G;N=E++){let q=Y[E],F=Y[N];if(q.y>X.y!==F.y>X.y&&X.x<(F.x-q.x)*(X.y-q.y)/(F.y-q.y)+q.x)U=!U}return U}function Q(X,Y){let U=Y.getCenter(new J0);if(J(U,X))return U;let G=U.y,E=[],N=X.length;for(let q=0;q<N;q++){let F=X[q],R=X[(q+1)%N];if(F.y>G!==R.y>G){let D=F.x+(G-F.y)*(R.x-F.x)/(R.y-F.y);E.push(D)}}if(E.length>1)E.sort((q,F)=>q-F),U.x=(E[0]+E[1])/2;return U}let $=this.userData.style&&this.userData.style.fillRule||"nonzero";if($!=="nonzero"&&$!=="evenodd")O0('Fill-rule "'+$+'" is not supported, falling back to "nonzero".'),$="nonzero";let Z=$==="nonzero"?(X)=>X!==0:(X)=>(X&1)!==0,W=[];for(let X of this.subPaths){let Y=X.getPoints();if(Y.length<3)continue;let U=O9.area(Y);if(U===0)continue;let G=new RW;for(let E=0;E<Y.length;E++)G.expandByPoint(Y[E]);W.push({subPath:X,points:Y,boundingBox:G,interiorPoint:Q(Y,G),absArea:Math.abs(U),winding:U<0?-1:1,container:null,exclude:!1,role:null})}W.sort((X,Y)=>Y.absArea-X.absArea);for(let X=0;X<W.length;X++){let Y=W[X],U=0;for(let G=X-1;G>=0;G--){let E=W[G];if(!E.boundingBox.containsBox(Y.boundingBox))continue;if(!J(Y.interiorPoint,E.points))continue;Y.container=E.exclude?E.container:E,U=E.winding,Y.winding+=U;break}if(Z(Y.winding)===Z(U))Y.exclude=!0}for(let X of W){if(X.exclude)continue;X.role=X.container===null||X.container.role==="hole"?"outer":"hole"}let K=[],H=new Map;for(let X of W){if(X.exclude||X.role!=="outer")continue;let Y=new i9;Y.curves=X.subPath.curves,K.push(Y),H.set(X,Y)}for(let X of W){if(X.exclude||X.role!=="hole")continue;let Y=H.get(X.container);if(!Y)continue;let U=new S9;U.curves=X.subPath.curves,Y.holes.push(U)}return K}}class BX extends X9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}var X8=bE();function bE(){let J=new ArrayBuffer(4),Q=new Float32Array(J),$=new Uint32Array(J),Z=new Uint32Array(512),W=new Uint32Array(512);for(let Y=0;Y<256;++Y){let U=Y-127;if(U<-27)Z[Y]=0,Z[Y|256]=32768,W[Y]=24,W[Y|256]=24;else if(U<-14)Z[Y]=1024>>-U-14,Z[Y|256]=1024>>-U-14|32768,W[Y]=-U-1,W[Y|256]=-U-1;else if(U<=15)Z[Y]=U+15<<10,Z[Y|256]=U+15<<10|32768,W[Y]=13,W[Y|256]=13;else if(U<128)Z[Y]=31744,Z[Y|256]=64512,W[Y]=24,W[Y|256]=24;else Z[Y]=31744,Z[Y|256]=64512,W[Y]=13,W[Y|256]=13}let K=new Uint32Array(2048),H=new Uint32Array(64),X=new Uint32Array(64);for(let Y=1;Y<1024;++Y){let U=Y<<13,G=0;while((U&8388608)===0)U<<=1,G-=8388608;U&=-8388609,G+=947912704,K[Y]=U|G}for(let Y=1024;Y<2048;++Y)K[Y]=939524096+(Y-1024<<13);for(let Y=1;Y<31;++Y)H[Y]=Y<<23;H[31]=1199570944,H[32]=2147483648;for(let Y=33;Y<63;++Y)H[Y]=2147483648+(Y-32<<23);H[63]=3347054592;for(let Y=1;Y<64;++Y)if(Y!==32)X[Y]=1024;return{floatView:Q,uint32View:$,baseTable:Z,shiftTable:W,mantissaTable:K,exponentTable:H,offsetTable:X}}function hE(J){if(Math.abs(J)>65504)O0("DataUtils.toHalfFloat(): Value out of range.");J=d0(J,-65504,65504),X8.floatView[0]=J;let Q=X8.uint32View[0],$=Q>>23&511;return X8.baseTable[$]+((Q&8388607)>>X8.shiftTable[$])}function xE(J){let Q=J>>10;return X8.uint32View[0]=X8.mantissaTable[X8.offsetTable[Q]+(J&1023)]+X8.exponentTable[Q],X8.floatView[0]}class zX{static toHalfFloat(J){return hE(J)}static fromHalfFloat(J){return xE(J)}}function gE(J,Q){let $=J.image&&J.image.width?J.image.width/J.image.height:1;if($>Q)J.repeat.x=1,J.repeat.y=$/Q,J.offset.x=0,J.offset.y=(1-J.repeat.y)/2;else J.repeat.x=Q/$,J.repeat.y=1,J.offset.x=(1-J.repeat.x)/2,J.offset.y=0;return J}function pE(J,Q){let $=J.image&&J.image.width?J.image.width/J.image.height:1;if($>Q)J.repeat.x=Q/$,J.repeat.y=1,J.offset.x=(1-J.repeat.x)/2,J.offset.y=0;else J.repeat.x=1,J.repeat.y=$/Q,J.offset.x=0,J.offset.y=(1-J.repeat.y)/2;return J}function mE(J){return J.repeat.x=1,J.repeat.y=1,J.offset.x=0,J.offset.y=0,J}function LW(J,Q,$,Z){let W=lE(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/W.components*W.byteLength;case 1029:return J*Q/W.components*W.byteLength;case 1030:return J*Q*2/W.components*W.byteLength;case 1031:return J*Q*2/W.components*W.byteLength;case 1022:return J*Q*3/W.components*W.byteLength;case 1023:return J*Q*4/W.components*W.byteLength;case 1033:return J*Q*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function lE(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}class IX{static contain(J,Q){return gE(J,Q)}static cover(J,Q){return pE(J,Q)}static fill(J){return mE(J)}static getByteLength(J,Q,$,Z){return LW(J,Q,$,Z)}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)O0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function E5(){let J=null,Q=!1,$=null,Z=null;function W(K,H){Z=J.requestAnimationFrame(W),$(K,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(W),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function dE(J){let Q=new WeakMap;function $(Y,U){let{array:G,usage:E}=Y,N=G.byteLength,q=J.createBuffer();J.bindBuffer(U,q),J.bufferData(U,G,E),Y.onUploadCallback();let F;if(G instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array<"u"&&G instanceof Float16Array)F=J.HALF_FLOAT;else if(G instanceof Uint16Array)F=J.UNSIGNED_SHORT;else if(G instanceof Int16Array)F=J.SHORT;else if(G instanceof Uint32Array)F=J.UNSIGNED_INT;else if(G instanceof Int32Array)F=J.INT;else if(G instanceof Int8Array)F=J.BYTE;else if(G instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(G instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+G);return{buffer:q,type:F,bytesPerElement:G.BYTES_PER_ELEMENT,version:Y.version,size:N}}function Z(Y,U,G){let{array:E,updateRanges:N}=U;if(J.bindBuffer(G,Y),N.length===0)J.bufferSubData(G,0,E);else{N.sort(W);let q=0;for(let F=1;F<N.length;F++){let R=N[q],D=N[F];if(D.start<=R.start+R.count+1)R.count=Math.max(R.count,D.start+D.count-R.start);else++q,N[q]=D}N.length=q+1;for(let F=0,R=N.length;F<R;F++){let D=N[F];J.bufferSubData(G,D.start*E.BYTES_PER_ELEMENT,E,D.start,D.count)}U.clearUpdateRanges()}U.onUploadCallback()}function W(Y,U){return Y.start-U.start}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function H(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let U=Q.get(Y);if(U)J.deleteBuffer(U.buffer),Q.delete(Y)}function X(Y,U){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let E=Q.get(Y);if(!E||E.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let G=Q.get(Y);if(G===void 0)Q.set(Y,$(Y,U));else if(G.version<Y.version){if(G.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(G.buffer,Y,U),G.version=Y.version}}return{get:K,remove:H,update:X}}var uE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cE=`#ifdef USE_ALPHAHASH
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
#endif`,nE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aE=`#ifdef USE_AOMAP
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
#endif`,rE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tE=`#ifdef USE_BATCHING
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
#endif`,eE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jq=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qq=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$q=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zq=`#ifdef USE_IRIDESCENCE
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
#endif`,Wq=`#ifdef USE_BUMPMAP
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
#endif`,Kq=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hq=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xq=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yq=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eq=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qq=`#define PI 3.141592653589793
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
} // validated`,Fq=`vec3 transformedNormal = objectNormal;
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
#endif`,Oq=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dq=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mq=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rq=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lq="gl_FragColor = linearToOutputTexel( gl_FragColor );",kq=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vq=`#ifdef USE_ENVMAP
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
#endif`,Bq=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zq=`#ifdef USE_ENVMAP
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
#endif`,Iq=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Aq=`#ifdef USE_ENVMAP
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
#endif`,_q=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pq=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cq=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wq=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tq=`#ifdef USE_GRADIENTMAP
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
}`,Sq=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jq=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yq=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vq=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fq=`#ifdef USE_ANISOTROPY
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
#endif`,bq=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hq=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xq=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gq=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pq=`PhysicalMaterial material;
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
#endif`,mq=`uniform sampler2D dfgLUT;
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
}`,lq=`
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
#endif`,dq=`#if defined( RE_IndirectDiffuse )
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
#endif`,uq=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cq=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nq=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sq=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iq=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oq=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aq=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rq=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tq=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eq=`#if defined( USE_POINTS_UV )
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
#endif`,JF=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QF=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$F=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ZF=`#if defined( USE_MORPHCOLORS )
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
#endif`,WF=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KF=`#ifdef USE_MORPHTARGETS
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
#endif`,HF=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XF=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YF=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,UF=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GF=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NF=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,EF=`#ifdef USE_NORMALMAP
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
#endif`,qF=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,FF=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OF=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,DF=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MF=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RF=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LF=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kF=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VF=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,BF=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zF=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IF=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AF=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_F=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PF=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CF=`float getShadowMask() {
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
}`,wF=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,TF=`#ifdef USE_SKINNING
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
#endif`,SF=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jF=`#ifdef USE_SKINNING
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
#endif`,yF=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vF=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fF=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bF=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hF=`#ifdef USE_TRANSMISSION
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
#endif`,xF=`#ifdef USE_TRANSMISSION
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
#endif`,gF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lF=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dF=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uF=`uniform sampler2D t2D;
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
}`,cF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nF=`uniform float backgroundBlurriness;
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
}`,sF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iF=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oF=`#include <common>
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
}`,aF=`#if DEPTH_PACKING == 3200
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
}`,rF=`#define DISTANCE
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
}`,tF=`#define DISTANCE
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
}`,eF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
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
}`,$1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,K1=`#define LAMBERT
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
}`,H1=`#define LAMBERT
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
}`,X1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,U1=`#define NORMAL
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
}`,G1=`#define NORMAL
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
}`,N1=`#define PHONG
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
}`,E1=`#define PHONG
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
}`,q1=`#define STANDARD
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
}`,F1=`#define STANDARD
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
}`,O1=`#define TOON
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
}`,D1=`#define TOON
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
}`,M1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,V1=`uniform float rotation;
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
}`,B1=`uniform vec3 diffuse;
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
}`,QJ={alphahash_fragment:uE,alphahash_pars_fragment:cE,alphamap_fragment:nE,alphamap_pars_fragment:sE,alphatest_fragment:iE,alphatest_pars_fragment:oE,aomap_fragment:aE,aomap_pars_fragment:rE,batching_pars_vertex:tE,batching_vertex:eE,begin_vertex:Jq,beginnormal_vertex:Qq,bsdfs:$q,iridescence_fragment:Zq,bumpmap_pars_fragment:Wq,clipping_planes_fragment:Kq,clipping_planes_pars_fragment:Hq,clipping_planes_pars_vertex:Xq,clipping_planes_vertex:Yq,color_fragment:Uq,color_pars_fragment:Gq,color_pars_vertex:Nq,color_vertex:Eq,common:qq,defaultnormal_vertex:Fq,displacementmap_pars_vertex:Oq,displacementmap_vertex:Dq,emissivemap_fragment:Mq,emissivemap_pars_fragment:Rq,colorspace_fragment:Lq,colorspace_pars_fragment:kq,envmap_fragment:Vq,envmap_common_pars_fragment:Bq,envmap_pars_fragment:zq,envmap_pars_vertex:Iq,envmap_physical_pars_fragment:fq,envmap_vertex:Aq,fog_vertex:_q,fog_pars_vertex:Pq,fog_fragment:Cq,fog_pars_fragment:wq,gradientmap_pars_fragment:Tq,lightmap_pars_fragment:Sq,lights_lambert_fragment:jq,lights_lambert_pars_fragment:yq,lights_pars_begin:vq,lights_toon_fragment:bq,lights_toon_pars_fragment:hq,lights_phong_fragment:xq,lights_phong_pars_fragment:gq,lights_physical_fragment:pq,lights_physical_pars_fragment:mq,lights_fragment_begin:lq,lights_fragment_maps:dq,lights_fragment_end:uq,lightprobes_pars_fragment:cq,logdepthbuf_fragment:nq,logdepthbuf_pars_fragment:sq,logdepthbuf_pars_vertex:iq,logdepthbuf_vertex:oq,map_fragment:aq,map_pars_fragment:rq,map_particle_fragment:tq,map_particle_pars_fragment:eq,metalnessmap_fragment:JF,metalnessmap_pars_fragment:QF,morphinstance_vertex:$F,morphcolor_vertex:ZF,morphnormal_vertex:WF,morphtarget_pars_vertex:KF,morphtarget_vertex:HF,normal_fragment_begin:XF,normal_fragment_maps:YF,normal_pars_fragment:UF,normal_pars_vertex:GF,normal_vertex:NF,normalmap_pars_fragment:EF,clearcoat_normal_fragment_begin:qF,clearcoat_normal_fragment_maps:FF,clearcoat_pars_fragment:OF,iridescence_pars_fragment:DF,opaque_fragment:MF,packing:RF,premultiplied_alpha_fragment:LF,project_vertex:kF,dithering_fragment:VF,dithering_pars_fragment:BF,roughnessmap_fragment:zF,roughnessmap_pars_fragment:IF,shadowmap_pars_fragment:AF,shadowmap_pars_vertex:_F,shadowmap_vertex:PF,shadowmask_pars_fragment:CF,skinbase_vertex:wF,skinning_pars_vertex:TF,skinning_vertex:SF,skinnormal_vertex:jF,specularmap_fragment:yF,specularmap_pars_fragment:vF,tonemapping_fragment:fF,tonemapping_pars_fragment:bF,transmission_fragment:hF,transmission_pars_fragment:xF,uv_pars_fragment:gF,uv_pars_vertex:pF,uv_vertex:mF,worldpos_vertex:lF,background_vert:dF,background_frag:uF,backgroundCube_vert:cF,backgroundCube_frag:nF,cube_vert:sF,cube_frag:iF,depth_vert:oF,depth_frag:aF,distance_vert:rF,distance_frag:tF,equirect_vert:eF,equirect_frag:J1,linedashed_vert:Q1,linedashed_frag:$1,meshbasic_vert:Z1,meshbasic_frag:W1,meshlambert_vert:K1,meshlambert_frag:H1,meshmatcap_vert:X1,meshmatcap_frag:Y1,meshnormal_vert:U1,meshnormal_frag:G1,meshphong_vert:N1,meshphong_frag:E1,meshphysical_vert:q1,meshphysical_frag:F1,meshtoon_vert:O1,meshtoon_frag:D1,points_vert:M1,points_frag:R1,shadow_vert:L1,shadow_frag:k1,sprite_vert:V1,sprite_frag:B1};class PQ extends tJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new G7(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new k9(5,5,5),W=new x9({name:"CubemapFromEquirect",uniforms:O7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:rJ,blending:C8});W.uniforms.tEquirect.value=Q;let K=new VJ(Z,W),H=Q.minFilter;if(Q.minFilter===X7)Q.minFilter=H9;return new E6(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let W=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,Z);J.setRenderTarget(W)}}class CX{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new E6(1,10,null),this._boxMesh=new VJ(new k9(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===w8||J.mapping===G8){if(this._cubemapMaterial===null)this._cubemapMaterial=nG(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=cG(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,W=this._cubeCamera;Z.material=$,W.renderTarget=J,W.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),W.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=nG(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=cG(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function BW(J,Q,$){return new PQ(J,{minFilter:X7,generateMipmaps:Q,type:b9,colorSpace:zZ,depthBuffer:$})}function q6(J,Q,$){return new x9({name:J,uniforms:Q,vertexShader:QJ.cube_vert,fragmentShader:$,side:rJ,blending:C8,depthTest:!1,depthWrite:!1})}function cG(J){return q6(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nG(J){return q6(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z1=256,sG=256,I1=512;class q5{constructor(J){this._cubeMapGenerator=new CX(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,W=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,K=Math.min(Math.max(c6(6/W),16),z1),H=Math.min(2*K,sG),X=2/H,Y=2/K,U=Math.max(Math.sqrt(Math.max(W*W-Y*Y/3-X*X/6,0)),0.25*Y);if($!==null&&$.width!==K)$.dispose(),$=null;if($===null)$=BW(K,!1,!1),$.texture.minFilter=H9;let G=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=A1();let E=this._blurMaterial.uniforms;return E.envMap.value=G.texture,E.falloff.value=-0.5/(U*U),E.level.value=Math.log2(G.width/H),E.sourceSize.value=H,E.radius.value=K>16?Math.ceil(4*U/X):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===w8||J.mapping===G8?Q[0].width||Q[0].image.width:Q.width/8,W=Math.min(Math.max(c6(Z),sG),I1);if(this._sourceTarget!==null&&this._sourceTarget.width!==W)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=BW(W,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function A1(){return q6("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var M0={common:{diffuse:{value:new D0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i0},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i0}},envmap:{envMap:{value:null},envMapRotation:{value:new i0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i0},normalScale:{value:new J0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new D0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new D0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0},uvTransform:{value:new i0}},sprite:{diffuse:{value:new D0(16777215)},opacity:{value:1},center:{value:new J0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i0},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0}}},g9={basic:{uniforms:nJ([M0.common,M0.specularmap,M0.envmap,M0.aomap,M0.lightmap,M0.fog]),vertexShader:QJ.meshbasic_vert,fragmentShader:QJ.meshbasic_frag},lambert:{uniforms:nJ([M0.common,M0.specularmap,M0.envmap,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.fog,M0.lights,{emissive:{value:new D0(0)},envMapIntensity:{value:1}}]),vertexShader:QJ.meshlambert_vert,fragmentShader:QJ.meshlambert_frag},phong:{uniforms:nJ([M0.common,M0.specularmap,M0.envmap,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.fog,M0.lights,{emissive:{value:new D0(0)},specular:{value:new D0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:QJ.meshphong_vert,fragmentShader:QJ.meshphong_frag},standard:{uniforms:nJ([M0.common,M0.envmap,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.roughnessmap,M0.metalnessmap,M0.fog,M0.lights,{emissive:{value:new D0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:QJ.meshphysical_vert,fragmentShader:QJ.meshphysical_frag},toon:{uniforms:nJ([M0.common,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.gradientmap,M0.fog,M0.lights,{emissive:{value:new D0(0)}}]),vertexShader:QJ.meshtoon_vert,fragmentShader:QJ.meshtoon_frag},matcap:{uniforms:nJ([M0.common,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.fog,{matcap:{value:null}}]),vertexShader:QJ.meshmatcap_vert,fragmentShader:QJ.meshmatcap_frag},points:{uniforms:nJ([M0.points,M0.fog]),vertexShader:QJ.points_vert,fragmentShader:QJ.points_frag},dashed:{uniforms:nJ([M0.common,M0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:QJ.linedashed_vert,fragmentShader:QJ.linedashed_frag},depth:{uniforms:nJ([M0.common,M0.displacementmap]),vertexShader:QJ.depth_vert,fragmentShader:QJ.depth_frag},normal:{uniforms:nJ([M0.common,M0.bumpmap,M0.normalmap,M0.displacementmap,{opacity:{value:1}}]),vertexShader:QJ.meshnormal_vert,fragmentShader:QJ.meshnormal_frag},sprite:{uniforms:nJ([M0.sprite,M0.fog]),vertexShader:QJ.sprite_vert,fragmentShader:QJ.sprite_frag},background:{uniforms:{uvTransform:{value:new i0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:QJ.background_vert,fragmentShader:QJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i0}},vertexShader:QJ.backgroundCube_vert,fragmentShader:QJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:QJ.cube_vert,fragmentShader:QJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:QJ.equirect_vert,fragmentShader:QJ.equirect_frag},distance:{uniforms:nJ([M0.common,M0.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:QJ.distance_vert,fragmentShader:QJ.distance_frag},shadow:{uniforms:nJ([M0.lights,M0.fog,{color:{value:new D0(0)},opacity:{value:1}}]),vertexShader:QJ.shadow_vert,fragmentShader:QJ.shadow_frag}};g9.physical={uniforms:nJ([g9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i0},clearcoatNormalScale:{value:new J0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new i0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i0},sheen:{value:0},sheenColor:{value:new D0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i0},transmissionSamplerSize:{value:new J0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i0},attenuationDistance:{value:0},attenuationColor:{value:new D0(0)},specularColor:{value:new D0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i0},anisotropyVector:{value:new J0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i0}}]),vertexShader:QJ.meshphysical_vert,fragmentShader:QJ.meshphysical_frag};var kW={r:0,b:0,g:0},_1=new c0,F5=new i0;F5.set(-1,0,0,0,1,0,0,0,1);function P1(J,Q,$,Z,W,K){let H=new D0(0),X=W===!0?0:1,Y,U,G=null,E=0,N=null,q=new WeakMap,F=null;function R(_){let P=_.isScene===!0?_.background:null;if(P&&P.isTexture){let M=P.mapping;if((M===w8||M===G8||M===c7||M===n7)&&_.backgroundBlurriness>0&&P.isPMREMTexture===!1)P=D(_);else P=Q.get(P)}return P}function D(_){let P=_.background,M=q.get(_);if(M===void 0)M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},q.set(_,M);let z=_.backgroundBlurriness;if(M.texture!==P||M.version!==P.pmremVersion||M.blurriness!==z){let w=P.image;if(!(w&&(P.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;if(F===null)F=new q5(J);if(M.renderTarget=F.fromTexture(P,z,M.renderTarget),M.texture!==P){if(M.texture!==null)M.texture.removeEventListener("dispose",M.onTextureDispose);P.addEventListener("dispose",M.onTextureDispose),M.texture=P}M.version=P.pmremVersion,M.blurriness=z}return M.renderTarget.texture}function O(_){let P=!1,M=R(_);if(M===null)B(H,X);else if(M&&M.isColor)B(M,1),P=!0;let z=J.xr.getEnvironmentBlendMode();if(z==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(z==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||P)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function V(_,P){let M=R(P);if(M&&M.isCubeTexture){if(U===void 0)U=new VJ(new k9(1,1,1),new x9({name:"BackgroundCubeMaterial",uniforms:O7(g9.backgroundCube.uniforms),vertexShader:g9.backgroundCube.vertexShader,fragmentShader:g9.backgroundCube.fragmentShader,side:rJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(z,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(U);if(U.material.uniforms.envMap.value=M,U.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(F5);if(U.material.toneMapped=KJ.getTransfer(M.colorSpace)!==OJ,G!==M||E!==M.version||N!==J.toneMapping)U.material.needsUpdate=!0,G=M,E=M.version,N=J.toneMapping;U.layers.enableAll(),_.unshift(U,U.geometry,U.material,0,0,null)}else if(M&&M.isTexture){if(Y===void 0)Y=new VJ(new o9(2,2),new x9({name:"BackgroundMaterial",uniforms:O7(g9.background.uniforms),vertexShader:g9.background.vertexShader,fragmentShader:g9.background.fragmentShader,side:K7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(Y);if(Y.material.uniforms.t2D.value=M,Y.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,Y.material.toneMapped=KJ.getTransfer(M.colorSpace)!==OJ,M.matrixAutoUpdate===!0)M.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(M.matrix),G!==M||E!==M.version||N!==J.toneMapping)Y.material.needsUpdate=!0,G=M,E=M.version,N=J.toneMapping;Y.layers.enableAll(),_.unshift(Y,Y.geometry,Y.material,0,0,null)}}function B(_,P){_.getRGB(kW,yH(J)),$.buffers.color.setClear(kW.r,kW.g,kW.b,P,K)}function I(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(q=new WeakMap,F!==null)F.dispose(),F=null}return{getClearColor:function(){return H},setClearColor:function(_,P=1){H.set(_),X=P,B(H,X)},getClearAlpha:function(){return X},setClearAlpha:function(_){X=_,B(H,X)},render:O,addToRenderList:V,dispose:I}}function C1(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},W=N(null),K=W,H=!1;function X(j,p,h,b,n){let i=!1,x=E(j,b,h,p);if(K!==x)K=x,U(K.object);if(i=q(j,b,h,n),i)F(j,b,h,n);if(n!==null)Q.update(n,J.ELEMENT_ARRAY_BUFFER);if(i||H){if(H=!1,I(j,p,h,b),n!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(n).buffer)}}function Y(){return J.createVertexArray()}function U(j){return J.bindVertexArray(j)}function G(j){return J.deleteVertexArray(j)}function E(j,p,h,b){let n=b.wireframe===!0,i=Z[p.id];if(i===void 0)i={},Z[p.id]=i;let x=j.isInstancedMesh===!0?j.id:0,W0=i[x];if(W0===void 0)W0={},i[x]=W0;let s=W0[h.id];if(s===void 0)s={},W0[h.id]=s;let t=s[n];if(t===void 0)t=N(Y()),s[n]=t;return t}function N(j){let p=[],h=[],b=[];for(let n=0;n<$;n++)p[n]=0,h[n]=0,b[n]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:p,enabledAttributes:h,attributeDivisors:b,object:j,attributes:{},index:null}}function q(j,p,h,b){let n=K.attributes,i=p.attributes,x=0,W0=h.getAttributes();for(let s in W0)if(W0[s].location>=0){let P0=n[s],R0=i[s];if(R0===void 0){if(s==="instanceMatrix"&&j.instanceMatrix)R0=j.instanceMatrix;if(s==="instanceColor"&&j.instanceColor)R0=j.instanceColor}if(P0===void 0)return!0;if(P0.attribute!==R0)return!0;if(R0&&P0.data!==R0.data)return!0;x++}if(K.attributesNum!==x)return!0;if(K.index!==b)return!0;return!1}function F(j,p,h,b){let n={},i=p.attributes,x=0,W0=h.getAttributes();for(let s in W0)if(W0[s].location>=0){let P0=i[s];if(P0===void 0){if(s==="instanceMatrix"&&j.instanceMatrix)P0=j.instanceMatrix;if(s==="instanceColor"&&j.instanceColor)P0=j.instanceColor}let R0={};if(R0.attribute=P0,P0&&P0.data)R0.data=P0.data;n[s]=R0,x++}K.attributes=n,K.attributesNum=x,K.index=b}function R(){let j=K.newAttributes;for(let p=0,h=j.length;p<h;p++)j[p]=0}function D(j){O(j,0)}function O(j,p){let{newAttributes:h,enabledAttributes:b,attributeDivisors:n}=K;if(h[j]=1,b[j]===0)J.enableVertexAttribArray(j),b[j]=1;if(n[j]!==p)J.vertexAttribDivisor(j,p),n[j]=p}function V(){let{newAttributes:j,enabledAttributes:p}=K;for(let h=0,b=p.length;h<b;h++)if(p[h]!==j[h])J.disableVertexAttribArray(h),p[h]=0}function B(j,p,h,b,n,i,x){if(x===!0)J.vertexAttribIPointer(j,p,h,n,i);else J.vertexAttribPointer(j,p,h,b,n,i)}function I(j,p,h,b){R();let n=b.attributes,i=h.getAttributes(),x=p.defaultAttributeValues;for(let W0 in i){let s=i[W0];if(s.location>=0){let t=n[W0];if(t===void 0){if(W0==="instanceMatrix"&&j.instanceMatrix)t=j.instanceMatrix;if(W0==="instanceColor"&&j.instanceColor)t=j.instanceColor}if(t!==void 0){let{normalized:P0,itemSize:R0}=t,e=Q.get(t);if(e===void 0)continue;let{buffer:X0,type:w0,bytesPerElement:h0}=e,x0=w0===J.INT||w0===J.UNSIGNED_INT||t.gpuType===p$;if(t.isInterleavedBufferAttribute){let B0=t.data,t0=B0.isInterleavedBuffer===!0?B0.stride:B0.itemSize,e0=t.offset;if(B0.isInstancedInterleavedBuffer||B0.isInstancedBufferAttribute){for(let m0=0;m0<s.locationSize;m0++)O(s.location+m0,B0.meshPerAttribute);if(j.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=B0.meshPerAttribute*B0.count}else for(let m0=0;m0<s.locationSize;m0++)D(s.location+m0);J.bindBuffer(J.ARRAY_BUFFER,X0);for(let m0=0;m0<s.locationSize;m0++)B(s.location+m0,R0/s.locationSize,w0,P0,t0*h0,(e0+R0/s.locationSize*m0)*h0,x0)}else{if(t.isInstancedBufferAttribute){for(let B0=0;B0<s.locationSize;B0++)O(s.location+B0,t.meshPerAttribute);if(j.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=t.meshPerAttribute*t.count}else for(let B0=0;B0<s.locationSize;B0++)D(s.location+B0);J.bindBuffer(J.ARRAY_BUFFER,X0);for(let B0=0;B0<s.locationSize;B0++)B(s.location+B0,R0/s.locationSize,w0,P0,R0*h0,R0/s.locationSize*B0*h0,x0)}}else if(x!==void 0){let P0=x[W0];if(P0!==void 0)switch(P0.length){case 2:J.vertexAttrib2fv(s.location,P0);break;case 3:J.vertexAttrib3fv(s.location,P0);break;case 4:J.vertexAttrib4fv(s.location,P0);break;default:J.vertexAttrib1fv(s.location,P0)}}}}V()}function _(){w();for(let j in Z){let p=Z[j];for(let h in p){let b=p[h];for(let n in b){let i=b[n];for(let x in i)G(i[x].object),delete i[x];delete b[n]}}delete Z[j]}}function P(j){if(Z[j.id]===void 0)return;let p=Z[j.id];for(let h in p){let b=p[h];for(let n in b){let i=b[n];for(let x in i)G(i[x].object),delete i[x];delete b[n]}}delete Z[j.id]}function M(j){for(let p in Z){let h=Z[p];for(let b in h){let n=h[b];if(n[j.id]===void 0)continue;let i=n[j.id];for(let x in i)G(i[x].object),delete i[x];delete n[j.id]}}}function z(j){for(let p in Z){let h=Z[p],b=j.isInstancedMesh===!0?j.id:0,n=h[b];if(n===void 0)continue;for(let i in n){let x=n[i];for(let W0 in x)G(x[W0].object),delete x[W0];delete n[i]}if(delete h[b],Object.keys(h).length===0)delete Z[p]}}function w(){if(y(),H=!0,K===W)return;K=W,U(K.object)}function y(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:X,reset:w,resetDefaultState:y,dispose:_,releaseStatesOfGeometry:P,releaseStatesOfObject:z,releaseStatesOfProgram:M,initAttributes:R,enableAttribute:D,disableUnusedAttributes:V}}function w1(J,Q,$){let Z;function W(Y){Z=Y}function K(Y,U){J.drawArrays(Z,Y,U),$.update(U,Z,1)}function H(Y,U,G){if(G===0)return;J.drawArraysInstanced(Z,Y,U,G),$.update(U,Z,G)}function X(Y,U,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,Y,0,U,0,G);let N=0;for(let q=0;q<G;q++)N+=U[q];$.update(N,Z,1)}this.setMode=W,this.render=K,this.renderInstances=H,this.renderMultiDraw=X}function T1(J,Q,$,Z){let W;function K(){if(W!==void 0)return W;if(Q.has("EXT_texture_filter_anisotropic")===!0){let M=Q.get("EXT_texture_filter_anisotropic");W=J.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function H(M){if(M!==n9&&Z.convert(M)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(M){let z=M===b9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(M!==M9&&M!==f9&&!z&&Z.convert(M)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(M){if(M==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";M="mediump"}if(M==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",G=Y(U);if(G!==U)O0("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let E=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),N=$.logarithmicDepthBuffer===!0&&E===!1;if($.reversedDepthBuffer===!0&&E===!1)O0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&E===!0)O0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let q=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),V=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=J.getParameter(J.MAX_SAMPLES),P=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:Y,textureFormatReadable:H,textureTypeReadable:X,precision:U,logarithmicDepthBuffer:N,reversedDepthBuffer:E,maxTextures:q,maxVertexTextures:F,maxTextureSize:R,maxCubemapSize:D,maxAttributes:O,maxVertexUniforms:V,maxVaryings:B,maxFragmentUniforms:I,maxSamples:_,samples:P}}function S1(J){let Q=this,$=null,Z=0,W=!1,K=!1,H=new C9,X=new i0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(E,N){let q=E.length!==0||N||Z!==0||W;return W=N,Z=E.length,q},this.beginShadows=function(){K=!0,G(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(E,N){$=G(E,N,0)},this.setState=function(E,N,q){let{clippingPlanes:F,clipIntersection:R,clipShadows:D}=E,O=J.get(E);if(!W||F===null||F.length===0||K&&!D)if(K)G(null);else U();else{let V=K?0:Z,B=V*4,I=O.clippingState||null;Y.value=I,I=G(F,N,B,q);for(let _=0;_!==B;++_)I[_]=$[_];O.clippingState=I,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=V}};function U(){if(Y.value!==$)Y.value=$,Y.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function G(E,N,q,F){let R=E!==null?E.length:0,D=null;if(R!==0){if(D=Y.value,F!==!0||D===null){let O=q+R*4,V=N.matrixWorldInverse;if(X.getNormalMatrix(V),D===null||D.length<O)D=new Float32Array(O);for(let B=0,I=q;B!==R;++B,I+=4)H.copy(E[B]).applyMatrix4(V,X),H.normal.toArray(D,I),D[I+3]=H.constant}Y.value=D,Y.needsUpdate=!0}return Q.numPlanes=R,Q.numIntersection=0,D}}var iG=256,j1=3,y1=20,O5=256,D5=16,v1=3,f1=new C,b1=new D0;class D7{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new CX(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,W={}){let{size:K=256,position:H=f1}=W,X=this._renderer;this._setSize(K);let Y=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:E,autoClearDepth:N,autoClearStencil:q}=X,F=J.background;if(X.autoClear=!0,X.autoClearColor=!0,X.autoClearDepth=!0,X.autoClearStencil=!0,F===null)J.background=X.getClearColor(b1);let R=new E6($,Z,U);if(R.position.copy(H),R.update(X,J),X.autoClear=G,X.autoClearColor=E,X.autoClearDepth=N,X.autoClearStencil=q,J.background=F,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(iG,c6(J))}_fromTexture(J,Q){if(J.mapping===w8||J.mapping===G8)this._setSize(J.image.length===0?iG:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=BW(J,!1,!1),$=Math.log2(J)-j1;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=BW(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=h1(),this._integrationMaterial=x1();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let W=this._integrationMaterial.uniforms;W.envMap.value=this._sourceTarget.texture,W.sourceLod.value=Math.log2(Q/D5);for(let K=0;K<=$;K++){let H=D7.lodToRoughness(K,$);if(K>$-v1)W.roughness.value=H,this._cubeMapGenerator.render(J,K,this._integrationMaterial);else{let X=H>0?Math.log2(Q)+0.5*Math.log2(6/(O5*Math.pow(H,4)))+0.5:0;Z.roughness.value=H,Z.lodBias.value=X,this._cubeMapGenerator.render(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=g1();let $=this._blurMaterial,Z=$.uniforms,W=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=W.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(W,0,$)}}function h1(){return q6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${O5}u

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
	`)}function x1(){return q6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:D5}},`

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
	`)}function g1(){return q6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y1}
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
	`)}function p1(J){let Q=new WeakMap,$=new WeakMap,Z=null;function W(N,q=!1){if(N===null||N===void 0)return null;if(q)return H(N);return K(N)}function K(N){if(N&&N.isTexture){let q=N.mapping;if(q===c7||q===n7)if(Q.has(N)){let F=Q.get(N).texture;return X(F,N.mapping)}else{let F=N.image;if(F&&F.height>0){let R=new PQ(F.height);return R.fromEquirectangularTexture(J,N),Q.set(N,R),N.addEventListener("dispose",U),X(R.texture,N.mapping)}else return null}}return N}function H(N){if(N&&N.isTexture&&N.isPMREMTexture!==!0){let q=N.mapping,F=q===c7||q===n7,R=q===w8||q===G8;if(F||R){let D=$.get(N),O=D!==void 0?D.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==O){if(Z===null)Z=new D7(J);return D=F?Z.fromEquirectangular(N,D):Z.fromCubemap(N,D),D.texture.pmremVersion=N.pmremVersion,$.set(N,D),D.texture}else if(D!==void 0)return D.texture;else{let V=N.image;if(F&&V&&V.height>0||R&&V&&Y(V)){if(Z===null)Z=new D7(J);return D=F?Z.fromEquirectangular(N):Z.fromCubemap(N),D.texture.pmremVersion=N.pmremVersion,$.set(N,D),N.addEventListener("dispose",G),D.texture}else return null}}}return N}function X(N,q){if(q===c7)N.mapping=w8;else if(q===n7)N.mapping=G8;return N}function Y(N){let q=0,F=6;for(let R=0;R<F;R++)if(N[R]!==void 0)q++;return q===F}function U(N){let q=N.target;q.removeEventListener("dispose",U);let F=Q.get(q);if(F!==void 0)Q.delete(q),F.dispose()}function G(N){let q=N.target;q.removeEventListener("dispose",G);let F=$.get(q);if(F!==void 0)$.delete(q),F.dispose()}function E(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:W,dispose:E}}function m1(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let W=J.getExtension(Z);return Q[Z]=W,W}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let W=$(Z);if(W===null)gJ("WebGLRenderer: "+Z+" extension not supported.");return W}}}function l1(J,Q,$,Z){let W={},K=new WeakMap,H=new FinalizationRegistry((F)=>delete W[F]);function X(F){Y(F.target)}function Y(F){if(F.index!==null)Q.remove(F.index);for(let D in F.attributes)Q.remove(F.attributes[D]);F.removeEventListener("dispose",X),delete W[F.id],H.unregister(F);let R=K.get(F);if(R)Q.remove(R),K.delete(F);if(Z.releaseStatesOfGeometry(F),F.isInstancedBufferGeometry===!0)delete F._maxInstanceCount;$.memory.geometries--}function U(F,R){if(W[R.id]!==void 0)return R;return R.addEventListener("dispose",X),W[R.id]=new WeakRef(R),H.register(R,R.id,R),$.memory.geometries++,R}function G(F){let R=F.attributes;for(let D in R)Q.update(R[D],J.ARRAY_BUFFER)}function E(F){let R=F.index,D=F.attributes.position,O=0;if(D===void 0)return;let V=R!==null?R.count:D.count-1,I=new(D.count>=65535?a6:o6)(Math.ceil(V/3)*6,1),_=I.array;if(R!==null){let M=R.array;O=R.version;for(let z=0,w=0;z<V;z+=3){let y=M[z+0],j=M[z+1],p=M[z+2];_[w++]=y,_[w++]=j,_[w++]=j,_[w++]=p,_[w++]=p,_[w++]=y}}else{O=D.version;for(let M=0,z=0;M<V;M+=3){let w=M+0,y=M+1,j=M+2;_[z++]=w,_[z++]=y,_[z++]=y,_[z++]=j,_[z++]=j,_[z++]=w}}I.version=O;let P=K.get(F);if(P)Q.remove(P);K.set(F,I)}function N(F){let R=K.get(F);if(R){let D=F.index;if(D!==null){if(R.version<D.version)E(F)}}else E(F);return K.get(F)}function q(){for(let F in W){let R=W[F].deref();if(R!==void 0)Y(R)}}return{get:U,update:G,getWireframeAttribute:N,dispose:q}}function d1(J,Q,$){let Z;function W(E){Z=E}let K,H;function X(E){K=E.type,H=E.bytesPerElement}function Y(E,N){J.drawElements(Z,N,K,E*H),$.update(N,Z,1)}function U(E,N,q){if(q===0)return;J.drawElementsInstanced(Z,N,K,E*H,q),$.update(N,Z,q)}function G(E,N,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,N,0,K,E,0,q);let R=0;for(let D=0;D<q;D++)R+=N[D];$.update(R,Z,1)}this.setMode=W,this.setIndex=X,this.render=Y,this.renderInstances=U,this.renderMultiDraw=G}function u1(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(K,H,X){switch($.calls++,H){case J.TRIANGLES:$.triangles+=X*(K/3);break;case J.LINES:$.lines+=X*(K/2);break;case J.LINE_STRIP:$.lines+=X*(K-1);break;case J.LINE_LOOP:$.lines+=X*K;break;case J.POINTS:$.points+=X*K;break;default:j0("WebGLInfo: Unknown draw mode:",H);break}}function W(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:W,update:Z}}function c1(J,Q,$){let Z=new WeakMap,W=new NJ;function K(H,X,Y){let U=H.morphTargetInfluences,G=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,E=G!==void 0?G.length:0,N=Z.get(X);if(N===void 0||N.count!==E){let w=function(){M.dispose(),Z.delete(X),X.removeEventListener("dispose",w)};if(N!==void 0)N.texture.dispose();let q=X.morphAttributes.position!==void 0,F=X.morphAttributes.normal!==void 0,R=X.morphAttributes.color!==void 0,D=X.morphAttributes.position||[],O=X.morphAttributes.normal||[],V=X.morphAttributes.color||[],B=0;if(q===!0)B=1;if(F===!0)B=2;if(R===!0)B=3;let I=X.attributes.position.count*B,_=1;if(I>Q.maxTextureSize)_=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let P=new Float32Array(I*_*4*E),M=new o7(P,I,_,E);M.type=f9,M.needsUpdate=!0;let z=B*4;for(let y=0;y<E;y++){let j=D[y],p=O[y],h=V[y],b=I*_*4*y;for(let n=0;n<j.count;n++){let i=n*z;if(q===!0)W.fromBufferAttribute(j,n),P[b+i+0]=W.x,P[b+i+1]=W.y,P[b+i+2]=W.z,P[b+i+3]=0;if(F===!0)W.fromBufferAttribute(p,n),P[b+i+4]=W.x,P[b+i+5]=W.y,P[b+i+6]=W.z,P[b+i+7]=0;if(R===!0)W.fromBufferAttribute(h,n),P[b+i+8]=W.x,P[b+i+9]=W.y,P[b+i+10]=W.z,P[b+i+11]=h.itemSize===4?W.w:1}}N={count:E,texture:M,size:new J0(I,_)},Z.set(X,N),X.addEventListener("dispose",w)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let q=0;for(let R=0;R<U.length;R++)q+=U[R];let F=X.morphTargetsRelative?1:1-q;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",F),Y.getUniforms().setValue(J,"morphTargetInfluences",U)}Y.getUniforms().setValue(J,"morphTargetsTexture",N.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:K}}function n1(J,Q,$,Z,W){let K=new WeakMap;function H(U){let G=W.render.frame,E=U.geometry,N=Q.get(U,E);if(K.get(N)!==G)Q.update(N),K.set(N,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",Y)===!1)U.addEventListener("dispose",Y);if(K.get(U)!==G){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,G)}}if(U.isSkinnedMesh){let q=U.skeleton;if(K.get(q)!==G)q.update(),K.set(q,G)}return N}function X(){K=new WeakMap}function Y(U){let G=U.target;if(G.removeEventListener("dispose",Y),Z.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:H,dispose:X}}var s1={[y$]:"LINEAR_TONE_MAPPING",[v$]:"REINHARD_TONE_MAPPING",[f$]:"CINEON_TONE_MAPPING",[b$]:"ACES_FILMIC_TONE_MAPPING",[x$]:"AGX_TONE_MAPPING",[u7]:"NEUTRAL_TONE_MAPPING",[h$]:"CUSTOM_TONE_MAPPING"};function i1(J,Q,$,Z,W,K){let H=new tJ(Q,$,{type:J,depthBuffer:W,stencilBuffer:K,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),X=null,Y=null,U=null,G=new o0;G.setAttribute("position",new A0([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new A0([0,2,0,0,2,0],2));let E=new FQ({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),N=new VJ(G,E),q=new G6(-1,1,1,-1,0,1),F=null,R=null,D=!1,O,V=null,B=[],I=!1,_=performance.now();this.setSize=function(P,M){if(H.setSize(P,M),X!==null)X.setSize(P,M);if(Y!==null)Y.setSize(P,M);for(let z=0;z<B.length;z++){let w=B[z];if(w.setSize)w.setSize(P,M)}},this.setEffects=function(P){B=P,I=B.length>0&&B[0].isRenderPass===!0;let{width:M,height:z}=H;if(B.length>0&&X===null)X=new tJ(M,z,{type:b9,depthBuffer:!1,stencilBuffer:!1}),Y=new tJ(M,z,{type:b9,depthBuffer:!1,stencilBuffer:!1});let w=W===!0&&B.some((y)=>y.needsDepthTexture===!0);if(w!==(H.depthTexture!==null)){if(w===!0&&U===null){if(U=new E8(M,z),K===!0)U.format=s9,U.type=T8}H.dispose(),H.depthTexture=w?U:null,H.resolveDepthBuffer=w,H.storeMultisampledDepthBuffer=w}for(let y=0;y<B.length;y++){let j=B[y];if(j.setSize)j.setSize(M,z);if(w&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(U)}},this.begin=function(P,M){if(D)return!1;if(P.toneMapping===v9&&B.length===0)return!1;if(V=M,M!==null){let{width:z,height:w}=M;if(H.width!==z||H.height!==w)this.setSize(z,w)}if(I===!1)P.setRenderTarget(H);return O=P.toneMapping,P.toneMapping=v9,!0},this.hasRenderPass=function(){return I},this.end=function(P){P.toneMapping=O,D=!0;let M=performance.now(),z=(M-_)/1000;_=M;let w=H,y=X;for(let j=0;j<B.length;j++){let p=B[j];if(p.enabled===!1)continue;if(p.render(P,y,w,z),p.needsSwap!==!1)w=y,y=y===X?Y:X}if(F!==P.outputColorSpace||R!==P.toneMapping){if(F=P.outputColorSpace,R=P.toneMapping,E.defines={},KJ.getTransfer(F)===OJ)E.defines.SRGB_TRANSFER="";let j=s1[R];if(j)E.defines[j]="";E.needsUpdate=!0}E.uniforms.tDiffuse.value=w.texture,P.setRenderTarget(V),P.render(N,q),V=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){if(H.dispose(),X!==null)X.dispose();if(Y!==null)Y.dispose();if(U!==null)U.dispose();G.dispose(),E.dispose()}}var M5=new kJ,R5=new E8(1,1),L5=new QQ(1),k5=new o7,V5=new a7,B5=new G7,oG=[],aG=[],rG=new Float32Array(16),tG=new Float32Array(9),eG=new Float32Array(4);function F6(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let W=Q*$,K=oG[W];if(K===void 0)K=new Float32Array(W),oG[W]=K;if(Q!==0){Z.toArray(K,0);for(let H=1,X=0;H!==Q;++H)X+=$,J[H].toArray(K,X)}return K}function fJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function bJ(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function zW(J,Q){let $=aG[Q];if($===void 0)$=new Int32Array(Q),aG[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function o1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function a1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(fJ($,Q))return;J.uniform2fv(this.addr,Q),bJ($,Q)}}function r1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(fJ($,Q))return;J.uniform3fv(this.addr,Q),bJ($,Q)}}function t1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(fJ($,Q))return;J.uniform4fv(this.addr,Q),bJ($,Q)}}function e1(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(fJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),bJ($,Q)}else{if(fJ($,Z))return;eG.set(Z),J.uniformMatrix2fv(this.addr,!1,eG),bJ($,Z)}}function JO(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(fJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),bJ($,Q)}else{if(fJ($,Z))return;tG.set(Z),J.uniformMatrix3fv(this.addr,!1,tG),bJ($,Z)}}function QO(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(fJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),bJ($,Q)}else{if(fJ($,Z))return;rG.set(Z),J.uniformMatrix4fv(this.addr,!1,rG),bJ($,Z)}}function $O(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function ZO(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(fJ($,Q))return;J.uniform2iv(this.addr,Q),bJ($,Q)}}function WO(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(fJ($,Q))return;J.uniform3iv(this.addr,Q),bJ($,Q)}}function KO(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(fJ($,Q))return;J.uniform4iv(this.addr,Q),bJ($,Q)}}function HO(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function XO(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(fJ($,Q))return;J.uniform2uiv(this.addr,Q),bJ($,Q)}}function YO(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(fJ($,Q))return;J.uniform3uiv(this.addr,Q),bJ($,Q)}}function UO(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(fJ($,Q))return;J.uniform4uiv(this.addr,Q),bJ($,Q)}}function IW(J){if(J.version===0)J.compareFunction=PZ,J.needsUpdate=!0;return J}function GO(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=IW(R5);else K=M5;$.setTexture2D(Q||K,W)}function NO(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTexture3D(Q||V5,W)}function EO(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=IW(L5);else K=B5;$.setTextureCube(Q||K,W)}function qO(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTexture2DArray(Q||k5,W)}function FO(J){switch(J){case 5126:return o1;case 35664:return a1;case 35665:return r1;case 35666:return t1;case 35674:return e1;case 35675:return JO;case 35676:return QO;case 5124:case 35670:return $O;case 35667:case 35671:return ZO;case 35668:case 35672:return WO;case 35669:case 35673:return KO;case 5125:return HO;case 36294:return XO;case 36295:return YO;case 36296:return UO;case 35678:case 36198:case 36298:case 36306:case 35682:return GO;case 35679:case 36299:case 36307:return NO;case 35680:case 36300:case 36308:case 36293:return EO;case 36289:case 36303:case 36311:case 36292:return qO}}function OO(J,Q){J.uniform1fv(this.addr,Q)}function DO(J,Q){let $=F6(Q,this.size,2);J.uniform2fv(this.addr,$)}function MO(J,Q){let $=F6(Q,this.size,3);J.uniform3fv(this.addr,$)}function RO(J,Q){let $=F6(Q,this.size,4);J.uniform4fv(this.addr,$)}function LO(J,Q){let $=F6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function kO(J,Q){let $=F6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function VO(J,Q){let $=F6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function BO(J,Q){J.uniform1iv(this.addr,Q)}function zO(J,Q){J.uniform2iv(this.addr,Q)}function IO(J,Q){J.uniform3iv(this.addr,Q)}function AO(J,Q){J.uniform4iv(this.addr,Q)}function _O(J,Q){J.uniform1uiv(this.addr,Q)}function PO(J,Q){J.uniform2uiv(this.addr,Q)}function CO(J,Q){J.uniform3uiv(this.addr,Q)}function wO(J,Q){J.uniform4uiv(this.addr,Q)}function TO(J,Q,$){let Z=this.cache,W=Q.length,K=zW($,W);if(!fJ(Z,K))J.uniform1iv(this.addr,K),bJ(Z,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=IW(R5);else H=M5;for(let X=0;X!==W;++X)$.setTexture2D(Q[X]||H,K[X])}function SO(J,Q,$){let Z=this.cache,W=Q.length,K=zW($,W);if(!fJ(Z,K))J.uniform1iv(this.addr,K),bJ(Z,K);for(let H=0;H!==W;++H)$.setTexture3D(Q[H]||V5,K[H])}function jO(J,Q,$){let Z=this.cache,W=Q.length,K=zW($,W);if(!fJ(Z,K))J.uniform1iv(this.addr,K),bJ(Z,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=IW(L5);else H=B5;for(let X=0;X!==W;++X)$.setTextureCube(Q[X]||H,K[X])}function yO(J,Q,$){let Z=this.cache,W=Q.length,K=zW($,W);if(!fJ(Z,K))J.uniform1iv(this.addr,K),bJ(Z,K);for(let H=0;H!==W;++H)$.setTexture2DArray(Q[H]||k5,K[H])}function vO(J){switch(J){case 5126:return OO;case 35664:return DO;case 35665:return MO;case 35666:return RO;case 35674:return LO;case 35675:return kO;case 35676:return VO;case 5124:case 35670:return BO;case 35667:case 35671:return zO;case 35668:case 35672:return IO;case 35669:case 35673:return AO;case 5125:return _O;case 36294:return PO;case 36295:return CO;case 36296:return wO;case 35678:case 36198:case 36298:case 36306:case 35682:return TO;case 35679:case 36299:case 36307:return SO;case 35680:case 36300:case 36308:case 36293:return jO;case 36289:case 36303:case 36311:case 36292:return yO}}class z5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=FO(Q.type)}}class I5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=vO(Q.type)}}class A5{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let W=0,K=Z.length;W!==K;++W){let H=Z[W];H.setValue(J,Q[H.id],$)}}}var AX=/(\w+)(\])?(\[|\.)?/g;function J5(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function fO(J,Q,$){let Z=J.name,W=Z.length;AX.lastIndex=0;while(!0){let K=AX.exec(Z),H=AX.lastIndex,X=K[1],Y=K[2]==="]",U=K[3];if(Y)X=X|0;if(U===void 0||U==="["&&H+2===W){J5($,U===void 0?new z5(X,J,Q):new I5(X,J,Q));break}else{let E=$.map[X];if(E===void 0)E=new A5(X),J5($,E);$=E}}}class _Q{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let H=J.getActiveUniform(Q,K),X=J.getUniformLocation(Q,H.name);fO(H,X,this)}let Z=[],W=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(K);else W.push(K);if(Z.length>0)this.seq=Z.concat(W)}setValue(J,Q,$,Z){let W=this.map[Q];if(W!==void 0)W.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let W=0,K=Q.length;W!==K;++W){let H=Q[W],X=$[H.id];if(X.needsUpdate!==!1)H.setValue(J,X.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,W=J.length;Z!==W;++Z){let K=J[Z];if(K.id in Q)$.push(K)}return $}}function Q5(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var bO=37297,hO=0;function xO(J,Q){let $=J.split(`
`),Z=[],W=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let H=W;H<K;H++){let X=H+1;Z.push(`${X===Q?">":" "} ${X}: ${$[H]}`)}return Z.join(`
`)}var $5=new i0;function gO(J){KJ._getMatrix($5,KJ.workingColorSpace,J);let Q=`mat3( ${$5.elements.map(($)=>$.toFixed(4))} )`;switch(KJ.getTransfer(J)){case IZ:return[Q,"LinearTransferOETF"];case OJ:return[Q,"sRGBTransferOETF"];default:return O0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function Z5(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(Z&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let X=parseInt(H[1]);return $.toUpperCase()+`

`+K+`

`+xO(J.getShaderSource(Q),X)}else return K}function pO(J,Q){let $=gO(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mO={[y$]:"Linear",[v$]:"Reinhard",[f$]:"Cineon",[b$]:"ACESFilmic",[x$]:"AgX",[u7]:"Neutral",[h$]:"Custom"};function lO(J,Q){let $=mO[Q];if($===void 0)return O0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var VW=new C;function dO(){KJ.getLuminanceCoefficients(VW);let J=VW.x.toFixed(4),Q=VW.y.toFixed(4),$=VW.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function uO(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(AQ).join(`
`)}function cO(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function nO(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let W=0;W<Z;W++){let K=J.getActiveAttrib(Q,W),H=K.name,X=1;if(K.type===J.FLOAT_MAT2)X=2;if(K.type===J.FLOAT_MAT3)X=3;if(K.type===J.FLOAT_MAT4)X=4;$[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:X}}return $}function AQ(J){return J!==""}function W5(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function K5(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var sO=/^[ \t]*#include +<([\w\d./]+)>/gm;function PX(J){return J.replace(sO,iO)}function iO(J,Q){let $=QJ[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return PX($)}var oO=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H5(J){return J.replace(oO,aO)}function aO(J,Q,$,Z){let W="";for(let K=parseInt(Q);K<parseInt($);K++)W+=Z.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return W}function X5(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var rO={[P8]:"SHADOWMAP_TYPE_PCF",[W7]:"SHADOWMAP_TYPE_VSM"};function tO(J){return rO[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eO={[G8]:"ENVMAP_MODE_REFRACTION"};function JD(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return eO[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QD={[aK]:"ENVMAP_BLENDING_MULTIPLY",[rK]:"ENVMAP_BLENDING_MIX",[tK]:"ENVMAP_BLENDING_ADD"};function $D(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return QD[J.combine]||"ENVMAP_BLENDING_NONE"}function ZD(J,Q,$,Z){let W=J.getContext(),K=$.defines,H=$.vertexShader,X=$.fragmentShader,Y=tO($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=JD($),E=$D($),N=uO($),q=cO(K),F=W.createProgram(),R,D,O=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(R=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q].filter(AQ).join(`
`),R.length>0)R+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q].filter(AQ).join(`
`),D.length>0)D+=`
`}else R=[X5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(AQ).join(`
`),D=[X5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+G:"",$.envMap?"#define "+E:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==v9?"#define TONE_MAPPING":"",$.toneMapping!==v9?QJ.tonemapping_pars_fragment:"",$.toneMapping!==v9?lO("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",QJ.colorspace_pars_fragment,pO("linearToOutputTexel",$.outputColorSpace),dO(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(AQ).join(`
`);if(H=PX(H),H=W5(H,$),H=K5(H,$),X=PX(X),X=W5(X,$),X=K5(X,$),H=H5(H),X=H5(X),$.isRawShaderMaterial!==!0)O=`#version 300 es
`,R=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,D=["#define varying in",$.glslVersion===CZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===CZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let V=O+R+H,B=O+D+X,I=Q5(W,W.VERTEX_SHADER,V),_=Q5(W,W.FRAGMENT_SHADER,B);if(W.attachShader(F,I),W.attachShader(F,_),$.index0AttributeName!==void 0)W.bindAttribLocation(F,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)W.bindAttribLocation(F,0,"position");W.linkProgram(F);function P(y){if(J.debug.checkShaderErrors){let j=W.getProgramInfoLog(F)||"",p=W.getShaderInfoLog(I)||"",h=W.getShaderInfoLog(_)||"",b=j.trim(),n=p.trim(),i=h.trim(),x=!0,W0=!0;if(W.getProgramParameter(F,W.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,F,I,_);else{let s=Z5(W,I,"vertex"),t=Z5(W,_,"fragment");j0("WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(F,W.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+b+`
`+s+`
`+t)}else if(b!=="")O0("WebGLProgram: Program Info Log:",b);else if(n===""||i==="")W0=!1;if(W0)y.diagnostics={runnable:x,programLog:b,vertexShader:{log:n,prefix:R},fragmentShader:{log:i,prefix:D}}}W.deleteShader(I),W.deleteShader(_),M=new _Q(W,F),z=nO(W,F)}let M;this.getUniforms=function(){if(M===void 0)P(this);return M};let z;this.getAttributes=function(){if(z===void 0)P(this);return z};let w=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=W.getProgramParameter(F,bO);return w},this.destroy=function(){Z.releaseStatesOfProgram(this),W.deleteProgram(F),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=hO++,this.cacheKey=Q,this.usedTimes=1,this.program=F,this.vertexShader=I,this.fragmentShader=_,this}var WD=0;class _5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new P5(J),Q.set(J,$);return $}}class P5{constructor(J){this.id=WD++,this.code=J,this.usedTimes=0}}function KD(J){return J===j8||J===d6||J===u6}function HD(J,Q,$,Z,W,K){let H=new r7,X=new _5,Y=new Set,U=[],G=new Map,E=Z.logarithmicDepthBuffer,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function q(M){if(Y.add(M),M===0)return"uv";return`uv${M}`}function F(M,z,w,y,j,p){let h=y.fog,b=j.geometry,n=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?y.environment:null,i=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,x=Q.get(M.envMap||n,i),W0=N[M.type],s=Z.precision;if(M.precision!==null){if(s=Z.getMaxPrecision(M.precision),s!==M.precision)O0("WebGLProgram.getParameters:",M.precision,"not supported, using",s,"instead.")}let t=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,P0=t!==void 0?t.length:0,R0=0;if(b.morphAttributes.position!==void 0)R0=1;if(b.morphAttributes.normal!==void 0)R0=2;if(b.morphAttributes.color!==void 0)R0=3;let e,X0,w0,h0;if(W0){let k0=g9[W0];e=k0.vertexShader,X0=k0.fragmentShader}else{e=M.vertexShader,X0=M.fragmentShader;let k0=X.getVertexShaderStage(M),ZJ=X.getFragmentShaderStage(M);X.update(M,k0,ZJ),w0=k0.id,h0=ZJ.id}let x0=J.getRenderTarget(),B0=J.state.buffers.depth.getReversed(),t0=j.isInstancedMesh===!0,e0=j.isBatchedMesh===!0,m0=!!M.map,r0=!!M.matcap,Z0=!!x,Y0=Z0&&x.isPMREMTexture===!0,U0=!!M.aoMap,z0=!!M.lightMap,_0=!!M.bumpMap&&M.wireframe===!1,b0=!!M.normalMap,v0=!!M.displacementMap,n0=!!M.emissiveMap,$J=!!M.metalnessMap,GJ=!!M.roughnessMap,v=M.anisotropy>0,PJ=M.clearcoat>0,a0=M.diffuseRoughness>0,zJ=M.dispersion>0,$0=M.retroreflectivity>0,HJ=M.iridescence>0,l0=M.sheen>0,u0=M.transmission>0,RJ=v&&!!M.anisotropyMap,k=PJ&&!!M.clearcoatMap,L=PJ&&!!M.clearcoatNormalMap,S=PJ&&!!M.clearcoatRoughnessMap,d=a0&&!!M.diffuseRoughnessMap,l=HJ&&!!M.iridescenceMap,Q0=HJ&&!!M.iridescenceThicknessMap,H0=l0&&!!M.sheenColorMap,c=l0&&!!M.sheenRoughnessMap,a=!!M.specularMap,G0=!!M.specularColorMap,g0=!!M.specularIntensityMap,T=u0&&!!M.transmissionMap,o=u0&&!!M.thicknessMap,K0=!!M.gradientMap,N0=!!M.alphaMap,L0=M.alphaTest>0,V0=!!M.alphaHash,C0=!!M.extensions,E0=v9;if(M.toneMapped){if(x0===null||x0.isXRRenderTarget===!0)E0=J.toneMapping}let JJ=Y0?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,f0={shaderID:W0,shaderType:M.type,shaderName:M.name,vertexShader:e,fragmentShader:X0,defines:M.defines,customVertexShaderID:w0,customFragmentShaderID:h0,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:s,batching:e0,batchingColor:e0&&j._colorsTexture!==null,instancing:t0,instancingColor:t0&&j.instanceColor!==null,instancingMorph:t0&&j.morphTexture!==null,outputColorSpace:x0===null?J.outputColorSpace:x0.isXRRenderTarget===!0?x0.texture.colorSpace:KJ.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:m0,matcap:r0,envMap:Z0,envMapMode:Z0&&x.mapping,envMapPMREM:Y0,envMapMaxLod:Y0?JJ.length-1:null,envMapSize:Y0?JJ[0].width:null,aoMap:U0,lightMap:z0,bumpMap:_0,normalMap:b0,displacementMap:v0,emissiveMap:n0,normalMapObjectSpace:b0&&M.normalMapType===YH,normalMapTangentSpace:b0&&M.normalMapType===BZ,packedNormalMap:b0&&M.normalMapType===BZ&&KD(M.normalMap.format),metalnessMap:$J,roughnessMap:GJ,anisotropy:v,anisotropyMap:RJ,clearcoat:PJ,clearcoatMap:k,clearcoatNormalMap:L,clearcoatRoughnessMap:S,diffuseRoughness:a0,diffuseRoughnessMap:d,dispersion:zJ,retroreflection:$0,iridescence:HJ,iridescenceMap:l,iridescenceThicknessMap:Q0,sheen:l0,sheenColorMap:H0,sheenRoughnessMap:c,specularMap:a,specularColorMap:G0,specularIntensityMap:g0,transmission:u0,transmissionMap:T,thicknessMap:o,gradientMap:K0,opaque:M.transparent===!1&&M.blending===d7&&M.alphaToCoverage===!1,alphaMap:N0,alphaTest:L0,alphaHash:V0,combine:M.combine,mapUv:m0&&q(M.map.channel),aoMapUv:U0&&q(M.aoMap.channel),lightMapUv:z0&&q(M.lightMap.channel),bumpMapUv:_0&&q(M.bumpMap.channel),normalMapUv:b0&&q(M.normalMap.channel),displacementMapUv:v0&&q(M.displacementMap.channel),emissiveMapUv:n0&&q(M.emissiveMap.channel),metalnessMapUv:$J&&q(M.metalnessMap.channel),roughnessMapUv:GJ&&q(M.roughnessMap.channel),anisotropyMapUv:RJ&&q(M.anisotropyMap.channel),clearcoatMapUv:k&&q(M.clearcoatMap.channel),clearcoatNormalMapUv:L&&q(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:S&&q(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:d&&q(M.diffuseRoughnessMap.channel),iridescenceMapUv:l&&q(M.iridescenceMap.channel),iridescenceThicknessMapUv:Q0&&q(M.iridescenceThicknessMap.channel),sheenColorMapUv:H0&&q(M.sheenColorMap.channel),sheenRoughnessMapUv:c&&q(M.sheenRoughnessMap.channel),specularMapUv:a&&q(M.specularMap.channel),specularColorMapUv:G0&&q(M.specularColorMap.channel),specularIntensityMapUv:g0&&q(M.specularIntensityMap.channel),transmissionMapUv:T&&q(M.transmissionMap.channel),thicknessMapUv:o&&q(M.thicknessMap.channel),alphaMapUv:N0&&q(M.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(b0||v),vertexNormals:!!b.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!b.attributes.uv&&(m0||N0),fog:!!h,useFog:M.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||b.attributes.normal===void 0&&b0===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:B0,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:P0,morphTextureStride:R0,numSunLights:z.sun.length,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numSunLightShadows:z.sunShadowMap.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbeGrids:p.filter((k0)=>k0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:M.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:E0,decodeVideoTexture:m0&&M.map.isVideoTexture===!0&&KJ.getTransfer(M.map.colorSpace)===OJ,decodeVideoTextureEmissive:n0&&M.emissiveMap.isVideoTexture===!0&&KJ.getTransfer(M.emissiveMap.colorSpace)===OJ,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===y9,flipSided:M.side===rJ,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:C0&&M.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(C0&&M.extensions.multiDraw===!0||e0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return f0.vertexUv1s=Y.has(1),f0.vertexUv2s=Y.has(2),f0.vertexUv3s=Y.has(3),Y.clear(),f0}function R(M){let z=[];if(M.shaderID)z.push(M.shaderID);else z.push(M.customVertexShaderID),z.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let w in M.defines)z.push(w),z.push(M.defines[w]);if(M.isRawShaderMaterial===!1)D(z,M),O(z,M);return z.push(M.customProgramCacheKey),z.join()}function D(M,z){M.push(z.precision),M.push(z.outputColorSpace),M.push(z.envMapMode),M.push(z.envMapPMREM),M.push(z.envMapMaxLod),M.push(z.envMapSize),M.push(z.mapUv),M.push(z.alphaMapUv),M.push(z.lightMapUv),M.push(z.aoMapUv),M.push(z.bumpMapUv),M.push(z.normalMapUv),M.push(z.displacementMapUv),M.push(z.emissiveMapUv),M.push(z.metalnessMapUv),M.push(z.roughnessMapUv),M.push(z.anisotropyMapUv),M.push(z.clearcoatMapUv),M.push(z.clearcoatNormalMapUv),M.push(z.clearcoatRoughnessMapUv),M.push(z.diffuseRoughnessMapUv),M.push(z.iridescenceMapUv),M.push(z.iridescenceThicknessMapUv),M.push(z.sheenColorMapUv),M.push(z.sheenRoughnessMapUv),M.push(z.specularMapUv),M.push(z.specularColorMapUv),M.push(z.specularIntensityMapUv),M.push(z.transmissionMapUv),M.push(z.thicknessMapUv),M.push(z.combine),M.push(z.fogExp2),M.push(z.sizeAttenuation),M.push(z.morphTargetsCount),M.push(z.numSunLights),M.push(z.numDirLights),M.push(z.numPointLights),M.push(z.numSpotLights),M.push(z.numSpotLightMaps),M.push(z.numHemiLights),M.push(z.numRectAreaLights),M.push(z.numSunLightShadows),M.push(z.numDirLightShadows),M.push(z.numPointLightShadows),M.push(z.numSpotLightShadows),M.push(z.numSpotLightShadowsWithMaps),M.push(z.numLightProbeGrids),M.push(z.shadowMapType),M.push(z.toneMapping),M.push(z.numClippingPlanes),M.push(z.numClipIntersection),M.push(z.depthPacking)}function O(M,z){if(H.disableAll(),z.instancing)H.enable(0);if(z.instancingColor)H.enable(1);if(z.instancingMorph)H.enable(2);if(z.matcap)H.enable(3);if(z.envMap)H.enable(4);if(z.normalMapObjectSpace)H.enable(5);if(z.normalMapTangentSpace)H.enable(6);if(z.clearcoat)H.enable(7);if(z.iridescence)H.enable(8);if(z.alphaTest)H.enable(9);if(z.vertexColors)H.enable(10);if(z.vertexAlphas)H.enable(11);if(z.vertexUv1s)H.enable(12);if(z.vertexUv2s)H.enable(13);if(z.vertexUv3s)H.enable(14);if(z.vertexTangents)H.enable(15);if(z.anisotropy)H.enable(16);if(z.alphaHash)H.enable(17);if(z.batching)H.enable(18);if(z.dispersion)H.enable(19);if(z.retroreflection)H.enable(24);if(z.diffuseRoughness)H.enable(25);if(z.batchingColor)H.enable(20);if(z.gradientMap)H.enable(21);if(z.packedNormalMap)H.enable(22);if(z.vertexNormals)H.enable(23);if(M.push(H.mask),H.disableAll(),z.fog)H.enable(0);if(z.useFog)H.enable(1);if(z.flatShading)H.enable(2);if(z.logarithmicDepthBuffer)H.enable(3);if(z.reversedDepthBuffer)H.enable(4);if(z.skinning)H.enable(5);if(z.morphTargets)H.enable(6);if(z.morphNormals)H.enable(7);if(z.morphColors)H.enable(8);if(z.premultipliedAlpha)H.enable(9);if(z.shadowMapEnabled)H.enable(10);if(z.doubleSided)H.enable(11);if(z.flipSided)H.enable(12);if(z.useDepthPacking)H.enable(13);if(z.dithering)H.enable(14);if(z.transmission)H.enable(15);if(z.sheen)H.enable(16);if(z.opaque)H.enable(17);if(z.pointsUvs)H.enable(18);if(z.decodeVideoTexture)H.enable(19);if(z.decodeVideoTextureEmissive)H.enable(20);if(z.alphaToCoverage)H.enable(21);if(z.numLightProbeGrids>0)H.enable(22);if(z.hasPositionAttribute)H.enable(23);M.push(H.mask)}function V(M){let z=N[M.type],w;if(z){let y=g9[z];w=vH.clone(y.uniforms)}else w=M.uniforms;return w}function B(M,z){let w=G.get(z);if(w!==void 0)++w.usedTimes;else w=new ZD(J,z,M,W),U.push(w),G.set(z,w);return w}function I(M){if(--M.usedTimes===0){let z=U.indexOf(M);U[z]=U[U.length-1],U.pop(),G.delete(M.cacheKey),M.destroy()}}function _(M){X.remove(M)}function P(){X.dispose()}return{getParameters:F,getProgramCacheKey:R,getUniforms:V,acquireProgram:B,releaseProgram:I,releaseShaderCache:_,programs:U,dispose:P}}function XD(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let X=J.get(H);if(X===void 0)X={},J.set(H,X);return X}function Z(H){J.delete(H)}function W(H,X,Y){J.get(H)[X]=Y}function K(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:W,dispose:K}}function YD(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function Y5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function U5(){let J=[],Q=0,$=[],Z=[],W=[];function K(){Q=0,$.length=0,Z.length=0,W.length=0}function H(N){let q=0;if(N.isInstancedMesh)q+=2;if(N.isSkinnedMesh)q+=1;return q}function X(N,q,F,R,D,O){let V=J[Q];if(V===void 0)V={id:N.id,object:N,geometry:q,material:F,materialVariant:H(N),groupOrder:R,renderOrder:N.renderOrder,z:D,group:O},J[Q]=V;else V.id=N.id,V.object=N,V.geometry=q,V.material=F,V.materialVariant=H(N),V.groupOrder=R,V.renderOrder=N.renderOrder,V.z=D,V.group=O;return Q++,V}function Y(N,q,F,R,D,O,V){if(V.reversedDepth===!0)D=-D;let B=X(N,q,F,R,D,O);if(F.transmission>0)Z.push(B);else if(F.transparent===!0)W.push(B);else $.push(B)}function U(N,q,F,R,D,O){let V=X(N,q,F,R,D,O);if(F.transmission>0)Z.unshift(V);else if(F.transparent===!0)W.unshift(V);else $.unshift(V)}function G(N,q){if($.length>1)$.sort(N||YD);if(Z.length>1)Z.sort(q||Y5);if(W.length>1)W.sort(q||Y5)}function E(){for(let N=Q,q=J.length;N<q;N++){let F=J[N];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:$,transmissive:Z,transparent:W,init:K,push:Y,unshift:U,finish:E,sort:G}}function UD(){let J=new WeakMap;function Q(Z,W){let K=J.get(Z),H;if(K===void 0)H=new U5,J.set(Z,[H]);else if(W>=K.length)H=new U5,K.push(H);else H=K[W];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function GD(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new C,color:new D0};break;case"SpotLight":$={position:new C,direction:new C,color:new D0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new C,color:new D0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new C,skyColor:new D0,groundColor:new D0};break;case"RectAreaLight":$={color:new D0,position:new C,halfWidth:new C,halfHeight:new C};break}return J[Q.id]=$,$}}}function ND(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var ED=0;function qD(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function FD(J){let Q=new GD,$=ND(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},W=new C,K=new c0,H=new c0;function X(U){let G=0,E=0,N=0,q=0,F=0,R=0,D=0,O=0,V=0,B=0,I=0,_=0,P=0,M=0,z=0,w=0;U.sort(qD);for(let j=0,p=U.length;j<p;j++){let h=U[j],b=h.color,n=h.intensity,i=h.distance,x=null;if(h.shadow&&h.shadow.map)if(h.shadow.map.texture.format===j8)x=h.shadow.map.texture;else x=h.shadow.map.depthTexture||h.shadow.map.texture;if(h.isAmbientLight)G+=b.r*n,E+=b.g*n,N+=b.b*n;else if(h.isSunLight){let W0=Q.get(h);if(W0.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let s=h.shadow,t=$.get(h);t.shadowIntensity=s.intensity,t.shadowBias=s.bias,t.shadowNormalBias=s.normalBias,t.shadowRadius=s.radius,t.shadowMapSize.copy(s.mapSize).multiply(s.getFrameExtents()),Z.sunShadow[F]=t,Z.sunShadowMap[F]=x;let P0=s.getViewportCount();for(let R0=0;R0<P0;R0++)Z.sunShadowMatrix[R+R0]=s.getMatrix(R0),Z.sunShadowCascade[R+R0]=s._cascadeData[R0];R+=P0,F++}Z.sun[q]=W0,q++}else if(h.isDirectionalLight){let W0=Q.get(h);if(W0.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let s=h.shadow,t=$.get(h);t.shadowIntensity=s.intensity,t.shadowBias=s.bias,t.shadowNormalBias=s.normalBias,t.shadowRadius=s.radius,t.shadowMapSize=s.mapSize,Z.directionalShadow[D]=t,Z.directionalShadowMap[D]=x,Z.directionalShadowMatrix[D]=h.shadow.matrix,_++}Z.directional[D]=W0,D++}else if(h.isSpotLight){let W0=Q.get(h);W0.position.setFromMatrixPosition(h.matrixWorld),W0.color.copy(b).multiplyScalar(n),W0.distance=i,W0.coneCos=Math.cos(h.angle),W0.penumbraCos=Math.cos(h.angle*(1-h.penumbra)),W0.decay=h.decay,Z.spot[V]=W0;let s=h.shadow;if(h.map){if(Z.spotLightMap[z]=h.map,z++,s.updateMatrices(h),h.castShadow)w++}if(Z.spotLightMatrix[V]=s.matrix,h.castShadow){let t=$.get(h);t.shadowIntensity=s.intensity,t.shadowBias=s.bias,t.shadowNormalBias=s.normalBias,t.shadowRadius=s.radius,t.shadowMapSize=s.mapSize,Z.spotShadow[V]=t,Z.spotShadowMap[V]=x,M++}V++}else if(h.isRectAreaLight){let W0=Q.get(h);W0.color.copy(b).multiplyScalar(n),W0.halfWidth.set(h.width*0.5,0,0),W0.halfHeight.set(0,h.height*0.5,0),Z.rectArea[B]=W0,B++}else if(h.isPointLight){let W0=Q.get(h);if(W0.color.copy(h.color).multiplyScalar(h.intensity),W0.distance=h.distance,W0.decay=h.decay,h.castShadow){let s=h.shadow,t=$.get(h);t.shadowIntensity=s.intensity,t.shadowBias=s.bias,t.shadowNormalBias=s.normalBias,t.shadowRadius=s.radius,t.shadowMapSize=s.mapSize,t.shadowCameraNear=s.camera.near,t.shadowCameraFar=s.camera.far,Z.pointShadow[O]=t,Z.pointShadowMap[O]=x,Z.pointShadowMatrix[O]=h.shadow.matrix,P++}Z.point[O]=W0,O++}else if(h.isHemisphereLight){let W0=Q.get(h);W0.skyColor.copy(h.color).multiplyScalar(n),W0.groundColor.copy(h.groundColor).multiplyScalar(n),Z.hemi[I]=W0,I++}}if(B>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=M0.LTC_FLOAT_1,Z.rectAreaLTC2=M0.LTC_FLOAT_2;else Z.rectAreaLTC1=M0.LTC_HALF_1,Z.rectAreaLTC2=M0.LTC_HALF_2;Z.ambient[0]=G,Z.ambient[1]=E,Z.ambient[2]=N;let y=Z.hash;if(y.sunLength!==q||y.directionalLength!==D||y.pointLength!==O||y.spotLength!==V||y.rectAreaLength!==B||y.hemiLength!==I||y.numSunShadows!==F||y.numDirectionalShadows!==_||y.numPointShadows!==P||y.numSpotShadows!==M||y.numSpotMaps!==z)Z.sun.length=q,Z.directional.length=D,Z.spot.length=V,Z.rectArea.length=B,Z.point.length=O,Z.hemi.length=I,Z.sunShadow.length=F,Z.sunShadowMap.length=F,Z.sunShadowMatrix.length=R,Z.sunShadowCascade.length=R,Z.directionalShadow.length=_,Z.directionalShadowMap.length=_,Z.directionalShadowMatrix.length=_,Z.pointShadow.length=P,Z.pointShadowMap.length=P,Z.pointShadowMatrix.length=P,Z.spotShadow.length=M,Z.spotShadowMap.length=M,Z.spotLightMatrix.length=M+z-w,Z.spotLightMap.length=z,Z.numSpotLightShadowsWithMaps=w,y.sunLength=q,y.directionalLength=D,y.pointLength=O,y.spotLength=V,y.rectAreaLength=B,y.hemiLength=I,y.numSunShadows=F,y.numDirectionalShadows=_,y.numPointShadows=P,y.numSpotShadows=M,y.numSpotMaps=z,Z.version=ED++}function Y(U,G){let E=0,N=0,q=0,F=0,R=0,D=0,O=G.matrixWorldInverse;for(let V=0,B=U.length;V<B;V++){let I=U[V];if(I.isSunLight){let _=Z.sun[E];_.direction.setFromMatrixPosition(I.matrixWorld),_.direction.transformDirection(O),E++}else if(I.isDirectionalLight){let _=Z.directional[N];_.direction.setFromMatrixPosition(I.matrixWorld),W.setFromMatrixPosition(I.target.matrixWorld),_.direction.sub(W),_.direction.transformDirection(O),N++}else if(I.isSpotLight){let _=Z.spot[F];_.position.setFromMatrixPosition(I.matrixWorld),_.position.applyMatrix4(O),_.direction.setFromMatrixPosition(I.matrixWorld),W.setFromMatrixPosition(I.target.matrixWorld),_.direction.sub(W),_.direction.transformDirection(O),F++}else if(I.isRectAreaLight){let _=Z.rectArea[R];_.position.setFromMatrixPosition(I.matrixWorld),_.position.applyMatrix4(O),H.identity(),K.copy(I.matrixWorld),K.premultiply(O),H.extractRotation(K),_.halfWidth.set(I.width*0.5,0,0),_.halfHeight.set(0,I.height*0.5,0),_.halfWidth.applyMatrix4(H),_.halfHeight.applyMatrix4(H),R++}else if(I.isPointLight){let _=Z.point[q];_.position.setFromMatrixPosition(I.matrixWorld),_.position.applyMatrix4(O),q++}else if(I.isHemisphereLight){let _=Z.hemi[D];_.direction.setFromMatrixPosition(I.matrixWorld),_.direction.transformDirection(O),D++}}}return{setup:X,setupView:Y,state:Z}}function G5(J){let Q=new FD(J),$=[],Z=[],W=[];function K(E){G.camera=E,$.length=0,Z.length=0,W.length=0}function H(E){if(E.isLightProbeGrid)W.push(E);else $.push(E)}function X(E){Z.push(E)}function Y(){Q.setup($),W.sort((E,N)=>E.priority-N.priority||E.id-N.id)}function U(E){Q.setupView($,E)}let G={lightsArray:$,shadowsArray:Z,lightProbeGridArray:W,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:G,setupLights:Y,setupLightsView:U,pushLight:H,pushShadow:X}}function OD(J){let Q=new WeakMap;function $(W,K=0){let H=Q.get(W),X;if(H===void 0)X=new G5(J),Q.set(W,[X]);else if(K>=H.length)X=new G5(J),H.push(X);else X=H[K];return X}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var DD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MD=`uniform sampler2D shadow_pass;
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
}`,RD=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],LD=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],N5=new c0,IQ=new C,_X=new C;function kD(J,Q,$){let Z=new U8,W=new J0,K=new J0,H=new NJ,X=new OQ,Y=new DQ,U={},G=$.maxTextureSize,E={[K7]:rJ,[rJ]:K7,[y9]:y9},N=new x9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J0},radius:{value:4}},vertexShader:DD,fragmentShader:MD}),q=N.clone();q.defines.HORIZONTAL_PASS=1;let F=new o0;F.setAttribute("position",new FJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new VJ(F,N),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=P8;let O=this.type;this.render=function(P,M,z){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(P.length===0)return;if(this.type===BK)O0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=P8;let w=J.getRenderTarget(),y=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),p=J.state;if(p.setBlending(C8),p.buffers.depth.getReversed()===!0)p.buffers.color.setClear(0,0,0,0);else p.buffers.color.setClear(1,1,1,1);p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=O!==this.type;if(h)M.traverse(function(b){if(b.material)if(Array.isArray(b.material))b.material.forEach((n)=>n.needsUpdate=!0);else b.material.needsUpdate=!0});for(let b=0,n=P.length;b<n;b++){let i=P[b],x=i.shadow;if(x===void 0){O0("WebGLShadowMap:",i,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;W.copy(x.mapSize);let W0=x.getFrameExtents();if(W.multiply(W0),K.copy(x.mapSize),W.x>G||W.y>G){if(W.x>G)K.x=Math.floor(G/W0.x),W.x=K.x*W0.x,x.mapSize.x=K.x;if(W.y>G)K.y=Math.floor(G/W0.y),W.y=K.y*W0.y,x.mapSize.y=K.y}let s=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=s,x.map===null||h===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===W7){if(i.isPointLight){O0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new tJ(W.x,W.y,{format:j8,type:b9,minFilter:H9,magFilter:H9,generateMipmaps:!1}),x.map.texture.name=i.name+".shadowMap",x.map.depthTexture=new E8(W.x,W.y,f9),x.map.depthTexture.name=i.name+".shadowMapDepth",x.map.depthTexture.format=S8,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=Q9,x.map.depthTexture.magFilter=Q9}else{if(i.isPointLight)x.map=new PQ(W.x),x.map.depthTexture=new QQ(W.x,N8);else x.map=new tJ(W.x,W.y),x.map.depthTexture=new E8(W.x,W.y,N8);if(x.map.depthTexture.name=i.name+".shadowMap",x.map.depthTexture.format=S8,this.type===P8)x.map.depthTexture.compareFunction=s?_Z:AZ,x.map.depthTexture.minFilter=H9,x.map.depthTexture.magFilter=H9;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=Q9,x.map.depthTexture.magFilter=Q9}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==W.x||x.map.height!==W.y))x.map.setSize(W.x,W.y);let t=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(i.isPointLight!==!0)x.updateMatrices(i,z);let P0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:z.layers;for(let R0=0;R0<t;R0++){let e=x.getCamera(R0);if(i.isPointLight){let{camera:X0,matrix:w0}=x,h0=i.distance||X0.far;if(h0!==X0.far)X0.far=h0,X0.updateProjectionMatrix();IQ.setFromMatrixPosition(i.matrixWorld),X0.position.copy(IQ),_X.copy(X0.position),_X.add(RD[R0]),X0.up.copy(LD[R0]),X0.lookAt(_X),X0.updateMatrixWorld(),w0.makeTranslation(-IQ.x,-IQ.y,-IQ.z),N5.multiplyMatrices(X0.projectionMatrix,X0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(N5,X0.coordinateSystem,X0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,R0),J.clear();else{if(R0===0)J.setRenderTarget(x.map),J.clear();let X0=x.getViewport(R0);H.set(K.x*X0.x,K.y*X0.y,K.x*X0.z,K.y*X0.w),p.viewport(H)}Z=x.getFrustum(R0),I(M,z,e,i,P0,this.type)}if(x.isPointLightShadow!==!0&&this.type===W7)V(x,z);x.needsUpdate=!1}O=this.type,D.needsUpdate=!1,J.setRenderTarget(w,y,j)};function V(P,M){let z=Q.update(R);if(N.defines.VSM_SAMPLES!==P.blurSamples)N.defines.VSM_SAMPLES=P.blurSamples,q.defines.VSM_SAMPLES=P.blurSamples,N.needsUpdate=!0,q.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new tJ(W.x,W.y,{format:j8,type:b9});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);N.uniforms.shadow_pass.value=P.map.depthTexture,N.uniforms.resolution.value.set(P.map.width,P.map.height),N.uniforms.radius.value=P.radius,J.setRenderTarget(P.mapPass),J.clear(),J.renderBufferDirect(M,null,z,N,R,null),q.uniforms.shadow_pass.value=P.mapPass.texture,q.uniforms.resolution.value.set(P.map.width,P.map.height),q.uniforms.radius.value=P.radius,J.setRenderTarget(P.map),J.clear(),J.renderBufferDirect(M,null,z,q,R,null)}function B(P,M,z,w){let y=null,j=z.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(j!==void 0)y=j;else if(y=z.isPointLight===!0?Y:X,J.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let p=y.uuid,h=M.uuid,b=U[p];if(b===void 0)b={},U[p]=b;let n=b[h];if(n===void 0)n=y.clone(),b[h]=n,M.addEventListener("dispose",_);y=n}if(y.visible=M.visible,y.wireframe=M.wireframe,w===W7)y.side=M.shadowSide!==null?M.shadowSide:M.side;else y.side=M.shadowSide!==null?M.shadowSide:E[M.side];if(y.alphaMap=M.alphaMap,y.alphaTest=M.alphaToCoverage===!0?0.5:M.alphaTest,y.map=M.map,y.clipShadows=M.clipShadows,y.clippingPlanes=M.clippingPlanes,y.clipIntersection=M.clipIntersection,y.displacementMap=M.displacementMap,y.displacementScale=M.displacementScale,y.displacementBias=M.displacementBias,y.wireframeLinewidth=M.wireframeLinewidth,y.linewidth=M.linewidth,z.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let p=J.properties.get(y);p.light=z}return y}function I(P,M,z,w,y,j){if(P.visible===!1)return;if(P.layers.test(y)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&j===W7)&&(!P.frustumCulled||P.intersectsFrustum(Z))){P.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,P.matrixWorld);let b=Q.update(P),n=P.material;if(Array.isArray(n)){let i=b.groups;for(let x=0,W0=i.length;x<W0;x++){let s=i[x],t=n[s.materialIndex];if(t&&t.visible){let P0=B(P,t,w,j);P.onBeforeShadow(J,P,M,z,b,P0,s),J.renderBufferDirect(z,null,b,P0,P,s),P.onAfterShadow(J,P,M,z,b,P0,s)}}}else if(n.visible){let i=B(P,n,w,j);P.onBeforeShadow(J,P,M,z,b,i,null),J.renderBufferDirect(z,null,b,i,P,null),P.onAfterShadow(J,P,M,z,b,i,null)}}}let h=P.children;for(let b=0,n=h.length;b<n;b++)I(h[b],M,z,w,y,j)}function _(P){P.target.removeEventListener("dispose",_);for(let z in U){let w=U[z],y=P.target.uuid;if(y in w)w[y].dispose(),delete w[y]}}}function VD(J,Q){function $(){let T=!1,o=new NJ,K0=null,N0=new NJ(0,0,0,0);return{setMask:function(L0){if(K0!==L0&&!T)J.colorMask(L0,L0,L0,L0),K0=L0},setLocked:function(L0){T=L0},setClear:function(L0,V0,C0,E0,JJ){if(JJ===!0)L0*=E0,V0*=E0,C0*=E0;if(o.set(L0,V0,C0,E0),N0.equals(o)===!1)J.clearColor(L0,V0,C0,E0),N0.copy(o)},reset:function(){T=!1,K0=null,N0.set(-1,0,0,0)}}}function Z(){let T=!1,o=!1,K0=null,N0=null,L0=null;return{setReversed:function(V0){if(o!==V0){let C0=Q.get("EXT_clip_control");if(V0)C0.clipControlEXT(C0.LOWER_LEFT_EXT,C0.ZERO_TO_ONE_EXT);else C0.clipControlEXT(C0.LOWER_LEFT_EXT,C0.NEGATIVE_ONE_TO_ONE_EXT);o=V0;let E0=L0;L0=null,this.setClear(E0)}},getReversed:function(){return o},setTest:function(V0){if(V0)B0(J.DEPTH_TEST);else t0(J.DEPTH_TEST)},setMask:function(V0){if(K0!==V0&&!T)J.depthMask(V0),K0=V0},setFunc:function(V0){if(o)V0=PG[V0];if(N0!==V0){switch(V0){case dK:J.depthFunc(J.NEVER);break;case uK:J.depthFunc(J.ALWAYS);break;case cK:J.depthFunc(J.LESS);break;case j$:J.depthFunc(J.LEQUAL);break;case nK:J.depthFunc(J.EQUAL);break;case sK:J.depthFunc(J.GEQUAL);break;case iK:J.depthFunc(J.GREATER);break;case oK:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}N0=V0}},setLocked:function(V0){T=V0},setClear:function(V0){if(L0!==V0){if(L0=V0,o)V0=1-V0;J.clearDepth(V0)}},reset:function(){T=!1,K0=null,N0=null,L0=null,o=!1}}}function W(){let T=!1,o=null,K0=null,N0=null,L0=null,V0=null,C0=null,E0=null,JJ=null;return{setTest:function(f0){if(!T)if(f0)B0(J.STENCIL_TEST);else t0(J.STENCIL_TEST)},setMask:function(f0){if(o!==f0&&!T)J.stencilMask(f0),o=f0},setFunc:function(f0,k0,ZJ){if(K0!==f0||N0!==k0||L0!==ZJ)J.stencilFunc(f0,k0,ZJ),K0=f0,N0=k0,L0=ZJ},setOp:function(f0,k0,ZJ){if(V0!==f0||C0!==k0||E0!==ZJ)J.stencilOp(f0,k0,ZJ),V0=f0,C0=k0,E0=ZJ},setLocked:function(f0){T=f0},setClear:function(f0){if(JJ!==f0)J.clearStencil(f0),JJ=f0},reset:function(){T=!1,o=null,K0=null,N0=null,L0=null,V0=null,C0=null,E0=null,JJ=null}}}let K=new $,H=new Z,X=new W,Y={},U=new WeakMap,G={},E={},N={},q=new WeakMap,F=[],R=null,D=!1,O=null,V=null,B=null,I=null,_=null,P=null,M=null,z=new D0(0,0,0),w=0,y=!1,j=null,p=null,h=null,b=null,n=null,i=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,W0=0,s=J.getParameter(J.VERSION);if(s.indexOf("WebGL")!==-1)W0=parseFloat(/^WebGL (\d)/.exec(s)[1]),x=W0>=1;else if(s.indexOf("OpenGL ES")!==-1)W0=parseFloat(/^OpenGL ES (\d)/.exec(s)[1]),x=W0>=2;let t=null,P0={},R0=J.getParameter(J.SCISSOR_BOX),e=J.getParameter(J.VIEWPORT),X0=new NJ().fromArray(R0),w0=new NJ().fromArray(e);function h0(T,o,K0,N0){let L0=new Uint8Array(4),V0=J.createTexture();J.bindTexture(T,V0),J.texParameteri(T,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(T,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let C0=0;C0<K0;C0++)if(T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texImage3D(o,0,J.RGBA,1,1,N0,0,J.RGBA,J.UNSIGNED_BYTE,L0);else J.texImage2D(o+C0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,L0);return V0}let x0={};x0[J.TEXTURE_2D]=h0(J.TEXTURE_2D,J.TEXTURE_2D,1),x0[J.TEXTURE_CUBE_MAP]=h0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),x0[J.TEXTURE_2D_ARRAY]=h0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),x0[J.TEXTURE_3D]=h0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),X.setClear(0),B0(J.DEPTH_TEST),H.setFunc(j$),b0(!1),v0(C$),B0(J.CULL_FACE),z0(C8);function B0(T){if(G[T]!==!0)J.enable(T),G[T]=!0}function t0(T){if(G[T]!==!1)J.disable(T),G[T]=!1}function e0(T,o){if(T===J.FRAMEBUFFER){if(N[J.DRAW_FRAMEBUFFER]===o&&N[J.READ_FRAMEBUFFER]===o)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,o),N[J.DRAW_FRAMEBUFFER]=o,N[J.READ_FRAMEBUFFER]=o,!0}if(N[T]===o)return!1;return J.bindFramebuffer(T,o),N[T]=o,!0}function m0(T){if(T===J.FRAMEBUFFER)T=J.DRAW_FRAMEBUFFER;return N[T]||null}function r0(T,o){let K0=F,N0=!1;if(T){if(K0=q.get(o),K0===void 0)K0=[],q.set(o,K0);let L0=T.textures;if(K0.length!==L0.length||K0[0]!==J.COLOR_ATTACHMENT0){for(let V0=0,C0=L0.length;V0<C0;V0++)K0[V0]=J.COLOR_ATTACHMENT0+V0;K0.length=L0.length,N0=!0}}else if(K0[0]!==J.BACK)K0[0]=J.BACK,N0=!0;if(N0)J.drawBuffers(K0)}function Z0(T){if(R!==T)return J.useProgram(T),R=T,!0;return!1}let Y0={[H7]:J.FUNC_ADD,[IK]:J.FUNC_SUBTRACT,[AK]:J.FUNC_REVERSE_SUBTRACT};Y0[_K]=J.MIN,Y0[PK]=J.MAX;let U0={[CK]:J.ZERO,[wK]:J.ONE,[TK]:J.SRC_COLOR,[jK]:J.SRC_ALPHA,[xK]:J.SRC_ALPHA_SATURATE,[bK]:J.DST_COLOR,[vK]:J.DST_ALPHA,[SK]:J.ONE_MINUS_SRC_COLOR,[yK]:J.ONE_MINUS_SRC_ALPHA,[hK]:J.ONE_MINUS_DST_COLOR,[fK]:J.ONE_MINUS_DST_ALPHA,[gK]:J.CONSTANT_COLOR,[pK]:J.ONE_MINUS_CONSTANT_COLOR,[mK]:J.CONSTANT_ALPHA,[lK]:J.ONE_MINUS_CONSTANT_ALPHA};function z0(T,o,K0,N0,L0,V0,C0,E0,JJ,f0){if(T===C8){if(D===!0)t0(J.BLEND),D=!1;return}if(D===!1)B0(J.BLEND),D=!0;if(T!==zK){if(T!==O||f0!==y){if(V!==H7||_!==H7)J.blendEquation(J.FUNC_ADD),V=H7,_=H7;if(f0)switch(T){case d7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case w$:J.blendFunc(J.ONE,J.ONE);break;case T$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case S$:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:j0("WebGLState: Invalid blending: ",T);break}else switch(T){case d7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case w$:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case T$:j0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case S$:j0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:j0("WebGLState: Invalid blending: ",T);break}B=null,I=null,P=null,M=null,z.set(0,0,0),w=0,O=T,y=f0}return}if(L0=L0||o,V0=V0||K0,C0=C0||N0,o!==V||L0!==_)J.blendEquationSeparate(Y0[o],Y0[L0]),V=o,_=L0;if(K0!==B||N0!==I||V0!==P||C0!==M)J.blendFuncSeparate(U0[K0],U0[N0],U0[V0],U0[C0]),B=K0,I=N0,P=V0,M=C0;if(E0.equals(z)===!1||JJ!==w)J.blendColor(E0.r,E0.g,E0.b,JJ),z.copy(E0),w=JJ;O=T,y=!1}function _0(T,o){T.side===y9?t0(J.CULL_FACE):B0(J.CULL_FACE);let K0=T.side===rJ;if(o)K0=!K0;b0(K0),T.blending===d7&&T.transparent===!1?z0(C8):z0(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),H.setFunc(T.depthFunc),H.setTest(T.depthTest),H.setMask(T.depthWrite),K.setMask(T.colorWrite);let N0=T.stencilWrite;if(X.setTest(N0),N0)X.setMask(T.stencilWriteMask),X.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),X.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass);$J(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?B0(J.SAMPLE_ALPHA_TO_COVERAGE):t0(J.SAMPLE_ALPHA_TO_COVERAGE)}function b0(T){if(j!==T){if(T)J.frontFace(J.CW);else J.frontFace(J.CCW);j=T}}function v0(T){if(T!==kK){if(B0(J.CULL_FACE),T!==p)if(T===C$)J.cullFace(J.BACK);else if(T===VK)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else t0(J.CULL_FACE);p=T}function n0(T){if(T!==h){if(x)J.lineWidth(T);h=T}}function $J(T,o,K0){if(T){if(B0(J.POLYGON_OFFSET_FILL),b!==o||n!==K0){if(b=o,n=K0,H.getReversed())o=-o,K0=-K0;J.polygonOffset(o,K0)}}else t0(J.POLYGON_OFFSET_FILL)}function GJ(T){if(T)B0(J.SCISSOR_TEST);else t0(J.SCISSOR_TEST)}function v(T){if(T===void 0)T=J.TEXTURE0+i-1;if(t!==T)J.activeTexture(T),t=T}function PJ(T,o,K0){if(K0===void 0)if(t===null)K0=J.TEXTURE0+i-1;else K0=t;let N0=P0[K0];if(N0===void 0)N0={type:void 0,texture:void 0},P0[K0]=N0;if(N0.type!==T||N0.texture!==o){if(t!==K0)J.activeTexture(K0),t=K0;J.bindTexture(T,o||x0[T]),N0.type=T,N0.texture=o}}function a0(){let T=P0[t];if(T!==void 0&&T.type!==void 0)J.bindTexture(T.type,null),T.type=void 0,T.texture=void 0}function zJ(){try{J.compressedTexImage2D(...arguments)}catch(T){j0("WebGLState:",T)}}function $0(){try{J.compressedTexImage3D(...arguments)}catch(T){j0("WebGLState:",T)}}function HJ(){try{J.texSubImage2D(...arguments)}catch(T){j0("WebGLState:",T)}}function l0(){try{J.texSubImage3D(...arguments)}catch(T){j0("WebGLState:",T)}}function u0(){try{J.compressedTexSubImage2D(...arguments)}catch(T){j0("WebGLState:",T)}}function RJ(){try{J.compressedTexSubImage3D(...arguments)}catch(T){j0("WebGLState:",T)}}function k(){try{J.texStorage2D(...arguments)}catch(T){j0("WebGLState:",T)}}function L(){try{J.texStorage3D(...arguments)}catch(T){j0("WebGLState:",T)}}function S(){try{J.texImage2D(...arguments)}catch(T){j0("WebGLState:",T)}}function d(){try{J.texImage3D(...arguments)}catch(T){j0("WebGLState:",T)}}function l(T){if(E[T]!==void 0)return E[T];else return J.getParameter(T)}function Q0(T,o){if(E[T]!==o)J.pixelStorei(T,o),E[T]=o}function H0(T){if(X0.equals(T)===!1)J.scissor(T.x,T.y,T.z,T.w),X0.copy(T)}function c(T){if(w0.equals(T)===!1)J.viewport(T.x,T.y,T.z,T.w),w0.copy(T)}function a(T,o){let K0=U.get(o);if(K0===void 0)K0=new WeakMap,U.set(o,K0);let N0=K0.get(T);if(N0===void 0)N0=J.getUniformBlockIndex(o,T.name),J.uniformBlockBinding(o,N0,N0),K0.set(T,N0)}function G0(T,o,K0){let L0=U.get(o).get(T);if(Y[L0]!==K0)J.bindBufferBase(J.UNIFORM_BUFFER,L0,K0),Y[L0]=K0}function g0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},E={},t=null,P0={},N={},Y={},q=new WeakMap,F=[],R=null,D=!1,O=null,V=null,B=null,I=null,_=null,P=null,M=null,z=new D0(0,0,0),w=0,y=!1,j=null,p=null,h=null,b=null,n=null,X0.set(0,0,J.canvas.width,J.canvas.height),w0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),X.reset()}return{buffers:{color:K,depth:H,stencil:X},enable:B0,disable:t0,bindFramebuffer:e0,getBoundFramebuffer:m0,drawBuffers:r0,useProgram:Z0,setBlending:z0,setMaterial:_0,setFlipSided:b0,setCullFace:v0,setLineWidth:n0,setPolygonOffset:$J,setScissorTest:GJ,activeTexture:v,bindTexture:PJ,unbindTexture:a0,compressedTexImage2D:zJ,compressedTexImage3D:$0,texImage2D:S,texImage3D:d,pixelStorei:Q0,getParameter:l,updateUBOMapping:a,uniformBlockBinding:G0,texStorage2D:k,texStorage3D:L,texSubImage2D:HJ,texSubImage3D:l0,compressedTexSubImage2D:u0,compressedTexSubImage3D:RJ,scissor:H0,viewport:c,reset:g0}}function BD(J,Q,$,Z,W,K,H){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new J0,G=new WeakMap,E=new Set,N,q=new WeakMap,F=new Set,R=new FinalizationRegistry((k)=>F.delete(k)),D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(k){}function O(k,L){return D?new OffscreenCanvas(k,L):p7("canvas")}function V(k,L,S){let d=1,l=RJ(k);if(l.width>S||l.height>S)d=S/Math.max(l.width,l.height);if(d<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Q0=Math.floor(d*l.width),H0=Math.floor(d*l.height);if(N===void 0)N=O(Q0,H0);let c=L?O(Q0,H0):N;return c.width=Q0,c.height=H0,c.getContext("2d").drawImage(k,0,0,Q0,H0),O0("WebGLRenderer: Texture has been resized from ("+l.width+"x"+l.height+") to ("+Q0+"x"+H0+")."),c}else{if("data"in k)O0("WebGLRenderer: Image in DataTexture is too big ("+l.width+"x"+l.height+").");return k}return k}function B(k){if(k.type===f9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return k.generateMipmaps}function I(k){J.generateMipmap(k)}function _(k){if(k.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(k.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function P(k,L,S,d,l,Q0=!1){if(k!==null){if(J[k]!==void 0)return J[k];O0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let H0;if(d){if(H0=Q.get("EXT_texture_norm16"),!H0)O0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let c=L;if(L===J.RED){if(S===J.FLOAT)c=J.R32F;if(S===J.HALF_FLOAT)c=J.R16F;if(S===J.UNSIGNED_BYTE)c=J.R8;if(S===J.UNSIGNED_SHORT&&H0)c=H0.R16_EXT;if(S===J.SHORT&&H0)c=H0.R16_SNORM_EXT}if(L===J.RED_INTEGER){if(S===J.UNSIGNED_BYTE)c=J.R8UI;if(S===J.UNSIGNED_SHORT)c=J.R16UI;if(S===J.UNSIGNED_INT)c=J.R32UI;if(S===J.BYTE)c=J.R8I;if(S===J.SHORT)c=J.R16I;if(S===J.INT)c=J.R32I}if(L===J.RG){if(S===J.FLOAT)c=J.RG32F;if(S===J.HALF_FLOAT)c=J.RG16F;if(S===J.UNSIGNED_BYTE)c=J.RG8;if(S===J.UNSIGNED_SHORT&&H0)c=H0.RG16_EXT;if(S===J.SHORT&&H0)c=H0.RG16_SNORM_EXT}if(L===J.RG_INTEGER){if(S===J.UNSIGNED_BYTE)c=J.RG8UI;if(S===J.UNSIGNED_SHORT)c=J.RG16UI;if(S===J.UNSIGNED_INT)c=J.RG32UI;if(S===J.BYTE)c=J.RG8I;if(S===J.SHORT)c=J.RG16I;if(S===J.INT)c=J.RG32I}if(L===J.RGB_INTEGER){if(S===J.UNSIGNED_BYTE)c=J.RGB8UI;if(S===J.UNSIGNED_SHORT)c=J.RGB16UI;if(S===J.UNSIGNED_INT)c=J.RGB32UI;if(S===J.BYTE)c=J.RGB8I;if(S===J.SHORT)c=J.RGB16I;if(S===J.INT)c=J.RGB32I}if(L===J.RGBA_INTEGER){if(S===J.UNSIGNED_BYTE)c=J.RGBA8UI;if(S===J.UNSIGNED_SHORT)c=J.RGBA16UI;if(S===J.UNSIGNED_INT)c=J.RGBA32UI;if(S===J.BYTE)c=J.RGBA8I;if(S===J.SHORT)c=J.RGBA16I;if(S===J.INT)c=J.RGBA32I}if(L===J.RGB){if(S===J.UNSIGNED_SHORT&&H0)c=H0.RGB16_EXT;if(S===J.SHORT&&H0)c=H0.RGB16_SNORM_EXT;if(S===J.UNSIGNED_INT_5_9_9_9_REV)c=J.RGB9_E5;if(S===J.UNSIGNED_INT_10F_11F_11F_REV)c=J.R11F_G11F_B10F}if(L===J.RGBA){let a=Q0?IZ:KJ.getTransfer(l);if(S===J.FLOAT)c=J.RGBA32F;if(S===J.HALF_FLOAT)c=J.RGBA16F;if(S===J.UNSIGNED_BYTE)c=a===OJ?J.SRGB8_ALPHA8:J.RGBA8;if(S===J.UNSIGNED_SHORT&&H0)c=H0.RGBA16_EXT;if(S===J.SHORT&&H0)c=H0.RGBA16_SNORM_EXT;if(S===J.UNSIGNED_SHORT_4_4_4_4)c=J.RGBA4;if(S===J.UNSIGNED_SHORT_5_5_5_1)c=J.RGB5_A1}if(c===J.R16F||c===J.R32F||c===J.RG16F||c===J.RG32F||c===J.RGBA16F||c===J.RGBA32F)Q.get("EXT_color_buffer_float");return c}function M(k,L){let S;if(k){if(L===null||L===N8||L===T8)S=J.DEPTH24_STENCIL8;else if(L===f9)S=J.DEPTH32F_STENCIL8;else if(L===s7)S=J.DEPTH24_STENCIL8,O0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(L===null||L===N8||L===T8)S=J.DEPTH_COMPONENT24;else if(L===f9)S=J.DEPTH_COMPONENT32F;else if(L===s7)S=J.DEPTH_COMPONENT16;return S}function z(k,L){if(B(k)===!0||k.isFramebufferTexture&&k.minFilter!==Q9&&k.minFilter!==H9)return Math.log2(Math.max(L.width,L.height))+1;else if(k.mipmaps.length>0)return k.mipmaps.length;else if(k.isCompressedTexture&&Array.isArray(k.image))return L.mipmaps.length;else return 1}function w(k){let L=new WeakRef(k);Z.get(k).__ref=L,F.add(L),R.register(k,L,L)}function y(k){let L=Z.get(k).__ref;if(L===void 0)return;F.delete(L),R.unregister(L)}function j(k){h(k.target)}function p(k){b(k.target)}function h(k){if(k.removeEventListener("dispose",j),y(k),i(k),k.isVideoTexture)G.delete(k);if(k.isHTMLTexture)E.delete(k)}function b(k){k.removeEventListener("dispose",p),y(k),W0(k)}function n(){for(let k of F){let L=k.deref();if(L===void 0)continue;if(L.isRenderTarget===!0)b(L);else h(L)}F.clear(),E.clear()}function i(k){let L=Z.get(k);if(L.__webglInit===void 0)return;let S=k.source,d=q.get(S);if(d){let l=d[L.__cacheKey];if(l.usedTimes--,l.usedTimes===0)x(k);if(Object.keys(d).length===0)q.delete(S)}Z.remove(k)}function x(k){let L=Z.get(k);J.deleteTexture(L.__webglTexture);let S=k.source,d=q.get(S);delete d[L.__cacheKey],H.memory.textures--}function W0(k){let L=Z.get(k);if(L.__depthDisposeCallback)L.__depthDisposeCallback();let S=k.depthTexture;if(S&&S.renderTarget===k)h(S);if(k.isWebGLCubeRenderTarget)for(let l=0;l<6;l++){if(Array.isArray(L.__webglFramebuffer[l]))for(let Q0=0;Q0<L.__webglFramebuffer[l].length;Q0++)J.deleteFramebuffer(L.__webglFramebuffer[l][Q0]);else J.deleteFramebuffer(L.__webglFramebuffer[l]);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer[l])}else{if(Array.isArray(L.__webglFramebuffer))for(let l=0;l<L.__webglFramebuffer.length;l++)J.deleteFramebuffer(L.__webglFramebuffer[l]);else J.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer);if(L.__webglMultisampledFramebuffer)J.deleteFramebuffer(L.__webglMultisampledFramebuffer);if(L.__webglColorRenderbuffer){for(let l=0;l<L.__webglColorRenderbuffer.length;l++)if(L.__webglColorRenderbuffer[l])J.deleteRenderbuffer(L.__webglColorRenderbuffer[l])}if(L.__webglDepthRenderbuffer)J.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let d=k.textures;for(let l=0,Q0=d.length;l<Q0;l++){let H0=Z.get(d[l]);if(H0.__webglTexture)J.deleteTexture(H0.__webglTexture),H.memory.textures--;Z.remove(d[l])}Z.remove(k)}let s=0;function t(){s=0}function P0(){return s}function R0(k){s=k}function e(){let k=s;if(k>=W.maxTextures)O0("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+W.maxTextures);return s+=1,k}function X0(k){let L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.mipmapsAutoUpdate),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()}function w0(k,L){let S=Z.get(k);if(k.isVideoTexture)l0(k);if(k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&S.__version!==k.version){let d=k.image;if(d===null)O0("WebGLRenderer: Texture marked for update but no image data found.");else if(d.complete===!1)O0("WebGLRenderer: Texture marked for update but image is incomplete");else{z0(S,k,L);return}}else if(k.isExternalTexture)S.__webglTexture=k.sourceTexture?k.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,S.__webglTexture,J.TEXTURE0+L)}function h0(k,L){let S=Z.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&S.__version!==k.version){z0(S,k,L);return}else if(k.isExternalTexture)S.__webglTexture=k.sourceTexture?k.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,S.__webglTexture,J.TEXTURE0+L)}function x0(k,L){let S=Z.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&S.__version!==k.version){z0(S,k,L);return}$.bindTexture(J.TEXTURE_3D,S.__webglTexture,J.TEXTURE0+L)}function B0(k,L){let S=Z.get(k);if(k.version>0&&S.__version!==k.version){_0(S,k,L);return}$.bindTexture(J.TEXTURE_CUBE_MAP,S.__webglTexture,J.TEXTURE0+L)}let t0={[b6]:J.REPEAT,[h6]:J.CLAMP_TO_EDGE,[eK]:J.MIRRORED_REPEAT},e0={[Q9]:J.NEAREST,[x6]:J.NEAREST_MIPMAP_NEAREST,[g$]:J.NEAREST_MIPMAP_LINEAR,[H9]:J.LINEAR,[JH]:J.LINEAR_MIPMAP_NEAREST,[X7]:J.LINEAR_MIPMAP_LINEAR},m0={[UH]:J.NEVER,[PZ]:J.ALWAYS,[GH]:J.LESS,[AZ]:J.LEQUAL,[NH]:J.EQUAL,[_Z]:J.GEQUAL,[EH]:J.GREATER,[qH]:J.NOTEQUAL};function r0(k,L){let{magFilter:S,minFilter:d}=L;if(L.type===f9&&L.format!==S8&&L.format!==s9&&Q.has("OES_texture_float_linear")===!1){if(S!==Q9||d!==Q9&&d!==x6)gJ("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");S=Q9,d=d!==Q9&&d!==H9&&L.mipmaps.length>0?x6:Q9}if(J.texParameteri(k,J.TEXTURE_WRAP_S,t0[L.wrapS]),J.texParameteri(k,J.TEXTURE_WRAP_T,t0[L.wrapT]),k===J.TEXTURE_3D||k===J.TEXTURE_2D_ARRAY)J.texParameteri(k,J.TEXTURE_WRAP_R,t0[L.wrapR]);if(J.texParameteri(k,J.TEXTURE_MAG_FILTER,e0[S]),J.texParameteri(k,J.TEXTURE_MIN_FILTER,e0[d]),L.compareFunction)J.texParameteri(k,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(k,J.TEXTURE_COMPARE_FUNC,m0[L.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Q9)return;if(L.minFilter!==g$&&L.minFilter!==X7)return;if(L.type===f9&&Q.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||Z.get(L).__currentAnisotropy){let l=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(k,l.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,W.getMaxAnisotropy())),Z.get(L).__currentAnisotropy=L.anisotropy}}}function Z0(k,L){let S=!1;if(k.__webglInit===void 0)k.__webglInit=!0,L.addEventListener("dispose",j),w(L);let d=L.source,l=q.get(d);if(l===void 0)l={},q.set(d,l);let Q0=X0(L);if(Q0!==k.__cacheKey){if(l[Q0]===void 0)l[Q0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,S=!0;l[Q0].usedTimes++;let H0=l[k.__cacheKey];if(H0!==void 0){if(l[k.__cacheKey].usedTimes--,H0.usedTimes===0)x(L)}k.__cacheKey=Q0,k.__webglTexture=l[Q0].texture}return S}function Y0(k,L,S){return Math.floor(Math.floor(k/S)/L)}function U0(k,L,S,d){let Q0=k.updateRanges;if(Q0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,L.width,L.height,S,d,L.data);else{Q0.sort((g0,T)=>g0.start-T.start);let H0=0;for(let g0=1;g0<Q0.length;g0++){let T=Q0[H0],o=Q0[g0],K0=T.start+T.count,N0=Y0(o.start,L.width,4),L0=Y0(T.start,L.width,4);if(o.start<=K0+1&&N0===L0&&Y0(o.start+o.count-1,L.width,4)===N0)T.count=Math.max(T.count,o.start+o.count-T.start);else++H0,Q0[H0]=o}Q0.length=H0+1;let c=$.getParameter(J.UNPACK_ROW_LENGTH),a=$.getParameter(J.UNPACK_SKIP_PIXELS),G0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,L.width);for(let g0=0,T=Q0.length;g0<T;g0++){let o=Q0[g0],K0=Math.floor(o.start/4),N0=Math.ceil(o.count/4),L0=K0%L.width,V0=Math.floor(K0/L.width),C0=N0,E0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,L0),$.pixelStorei(J.UNPACK_SKIP_ROWS,V0),$.texSubImage2D(J.TEXTURE_2D,0,L0,V0,C0,1,S,d,L.data)}k.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,c),$.pixelStorei(J.UNPACK_SKIP_PIXELS,a),$.pixelStorei(J.UNPACK_SKIP_ROWS,G0)}}function z0(k,L,S){let d=J.TEXTURE_2D;if(L.isDataArrayTexture||L.isCompressedArrayTexture)d=J.TEXTURE_2D_ARRAY;if(L.isData3DTexture)d=J.TEXTURE_3D;let l=Z0(k,L),Q0=L.source;$.bindTexture(d,k.__webglTexture,J.TEXTURE0+S);let H0=Z.get(Q0);if(Q0.version!==H0.__version||l===!0){if($.activeTexture(J.TEXTURE0+S),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let E0=KJ.getPrimaries(KJ.workingColorSpace),JJ=L.colorSpace===y8?null:KJ.getPrimaries(L.colorSpace),f0=L.colorSpace===y8||E0===JJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,f0)}$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment);let a=V(L.image,!1,W.maxTextureSize);a=u0(L,a);let G0=K.convert(L.format,L.colorSpace),g0=K.convert(L.type),T=P(L.internalFormat,G0,g0,L.normalized,L.colorSpace,L.isVideoTexture);r0(d,L);let o,K0=L.mipmaps,N0=L.isVideoTexture!==!0,L0=H0.__version===void 0||l===!0,V0=Q0.dataReady,C0=z(L,a);if(L.isDepthTexture){if(T=M(L.format===s9,L.type),L0)if(N0)$.texStorage2D(J.TEXTURE_2D,1,T,a.width,a.height);else $.texImage2D(J.TEXTURE_2D,0,T,a.width,a.height,0,G0,g0,null)}else if(L.isDataTexture)if(K0.length>0){if(N0&&L0)$.texStorage2D(J.TEXTURE_2D,C0,T,K0[0].width,K0[0].height);for(let E0=0,JJ=K0.length;E0<JJ;E0++)if(o=K0[E0],N0){if(V0)$.texSubImage2D(J.TEXTURE_2D,E0,0,0,o.width,o.height,G0,g0,o.data)}else $.texImage2D(J.TEXTURE_2D,E0,T,o.width,o.height,0,G0,g0,o.data);L.generateMipmaps=!1}else if(N0){if(L0)$.texStorage2D(J.TEXTURE_2D,C0,T,a.width,a.height);if(V0)U0(L,a,G0,g0)}else $.texImage2D(J.TEXTURE_2D,0,T,a.width,a.height,0,G0,g0,a.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){if(N0&&L0)$.texStorage3D(J.TEXTURE_2D_ARRAY,C0,T,K0[0].width,K0[0].height,a.depth);for(let E0=0,JJ=K0.length;E0<JJ;E0++)if(o=K0[E0],L.format!==n9)if(G0!==null)if(N0){if(V0)if(L.layerUpdates.size>0){let f0=LW(o.width,o.height,L.format,L.type);for(let k0 of L.layerUpdates){let ZJ=o.data.subarray(k0*f0/o.data.BYTES_PER_ELEMENT,(k0+1)*f0/o.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,E0,0,0,k0,o.width,o.height,1,G0,ZJ)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,E0,0,0,0,o.width,o.height,a.depth,G0,o.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,E0,T,o.width,o.height,a.depth,0,o.data,0,0);else O0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(N0){if(V0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,E0,0,0,0,o.width,o.height,a.depth,G0,g0,o.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,E0,T,o.width,o.height,a.depth,0,G0,g0,o.data);if(L.layerUpdates.size>0)L.clearLayerUpdates()}else{if(N0&&L0)$.texStorage2D(J.TEXTURE_2D,C0,T,K0[0].width,K0[0].height);for(let E0=0,JJ=K0.length;E0<JJ;E0++)if(o=K0[E0],L.format!==n9)if(G0!==null)if(N0){if(V0)$.compressedTexSubImage2D(J.TEXTURE_2D,E0,0,0,o.width,o.height,G0,o.data)}else $.compressedTexImage2D(J.TEXTURE_2D,E0,T,o.width,o.height,0,o.data);else O0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(N0){if(V0)$.texSubImage2D(J.TEXTURE_2D,E0,0,0,o.width,o.height,G0,g0,o.data)}else $.texImage2D(J.TEXTURE_2D,E0,T,o.width,o.height,0,G0,g0,o.data)}else if(L.isDataArrayTexture)if(N0){if(L0)$.texStorage3D(J.TEXTURE_2D_ARRAY,C0,T,a.width,a.height,a.depth);if(V0)if(L.layerUpdates.size>0){let E0=LW(a.width,a.height,L.format,L.type);for(let JJ of L.layerUpdates){let f0=a.data.subarray(JJ*E0/a.data.BYTES_PER_ELEMENT,(JJ+1)*E0/a.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,JJ,a.width,a.height,1,G0,g0,f0)}L.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,a.width,a.height,a.depth,G0,g0,a.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,T,a.width,a.height,a.depth,0,G0,g0,a.data);else if(L.isData3DTexture)if(N0){if(L0)$.texStorage3D(J.TEXTURE_3D,C0,T,a.width,a.height,a.depth);if(V0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,a.width,a.height,a.depth,G0,g0,a.data)}else $.texImage3D(J.TEXTURE_3D,0,T,a.width,a.height,a.depth,0,G0,g0,a.data);else if(L.isFramebufferTexture){if(L0)if(N0)$.texStorage2D(J.TEXTURE_2D,C0,T,a.width,a.height);else{let{width:E0,height:JJ}=a;for(let f0=0;f0<C0;f0++)$.texImage2D(J.TEXTURE_2D,f0,T,E0,JJ,0,G0,g0,null),E0>>=1,JJ>>=1}}else if(L.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let E0=J.canvas;if(E0.getAttribute("content")!=="drawable")E0.setAttribute("content","drawable");if(!a.hasAttribute("drawable"))a.setAttribute("drawable","");if(a.parentNode!==E0){E0.appendChild(a),E.add(L),E0.onpaint=(ZJ)=>{let CJ=ZJ.changedElements;for(let N9 of E)if(CJ.includes(N9.image))N9.needsUpdate=!0},E0.requestPaint();return}let JJ;try{JJ=E0.getElementImageDefaultSize(a)}catch(ZJ){if(ZJ.name!=="InvalidStateError")throw ZJ;E0.requestPaint();return}let f0=Math.ceil(JJ.width),k0=Math.ceil(JJ.height);if(f0===0||k0===0)return;if(L0||k.__width!==f0||k.__height!==k0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,f0,k0,0,J.RGBA,J.UNSIGNED_BYTE,null),k.__width=f0,k.__height=k0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,a,{width:f0,height:k0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(K0.length>0){if(N0&&L0){let E0=RJ(K0[0]);$.texStorage2D(J.TEXTURE_2D,C0,T,E0.width,E0.height)}for(let E0=0,JJ=K0.length;E0<JJ;E0++)if(o=K0[E0],N0){if(V0)$.texSubImage2D(J.TEXTURE_2D,E0,0,0,G0,g0,o)}else $.texImage2D(J.TEXTURE_2D,E0,T,G0,g0,o);L.generateMipmaps=!1}else if(N0){if(L0){let E0=RJ(a);$.texStorage2D(J.TEXTURE_2D,C0,T,E0.width,E0.height)}if(V0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,G0,g0,a)}else $.texImage2D(J.TEXTURE_2D,0,T,G0,g0,a);if(B(L)&&L.mipmapsAutoUpdate===!0)I(d);if(H0.__version=Q0.version,L.onUpdate)L.onUpdate(L)}k.__version=L.version}function _0(k,L,S){if(L.image.length!==6)return;let d=Z0(k,L),l=L.source;$.bindTexture(J.TEXTURE_CUBE_MAP,k.__webglTexture,J.TEXTURE0+S);let Q0=Z.get(l);if(l.version!==Q0.__version||d===!0){$.activeTexture(J.TEXTURE0+S);let H0=KJ.getPrimaries(KJ.workingColorSpace),c=L.colorSpace===y8?null:KJ.getPrimaries(L.colorSpace),a=L.colorSpace===y8||H0===c?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,a);let G0=L.isCompressedTexture||L.image[0].isCompressedTexture,g0=L.image[0]&&L.image[0].isDataTexture,T=[];for(let k0=0;k0<6;k0++){if(!G0&&!g0)T[k0]=V(L.image[k0],!0,W.maxCubemapSize);else T[k0]=g0?L.image[k0].image:L.image[k0];T[k0]=u0(L,T[k0])}let o=T[0],K0=K.convert(L.format,L.colorSpace),N0=K.convert(L.type),L0=P(L.internalFormat,K0,N0,L.normalized,L.colorSpace),V0=L.isVideoTexture!==!0,C0=Q0.__version===void 0||d===!0,E0=l.dataReady,JJ=z(L,o);r0(J.TEXTURE_CUBE_MAP,L);let f0;if(L.isDepthTexture){if(L0=M(L.format===s9,L.type),C0)if(V0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,L0,o.width,o.height);else for(let k0=0;k0<6;k0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,0,L0,o.width,o.height,0,K0,N0,null)}else if(G0){if(V0&&C0)$.texStorage2D(J.TEXTURE_CUBE_MAP,JJ,L0,o.width,o.height);for(let k0=0;k0<6;k0++){f0=T[k0].mipmaps;for(let ZJ=0;ZJ<f0.length;ZJ++){let CJ=f0[ZJ];if(L.format!==n9)if(K0!==null)if(V0){if(E0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,ZJ,0,0,CJ.width,CJ.height,K0,CJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,ZJ,L0,CJ.width,CJ.height,0,CJ.data);else O0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(V0){if(E0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,ZJ,0,0,CJ.width,CJ.height,K0,N0,CJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,ZJ,L0,CJ.width,CJ.height,0,K0,N0,CJ.data)}}}else{if(f0=L.mipmaps,V0&&C0){if(f0.length>0)JJ++;let k0=RJ(T[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,JJ,L0,k0.width,k0.height)}for(let k0=0;k0<6;k0++)if(g0){if(V0){if(E0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,0,0,0,T[k0].width,T[k0].height,K0,N0,T[k0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,0,L0,T[k0].width,T[k0].height,0,K0,N0,T[k0].data);for(let ZJ=0;ZJ<f0.length;ZJ++){let N9=f0[ZJ].image[k0].image;if(V0){if(E0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,ZJ+1,0,0,N9.width,N9.height,K0,N0,N9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,ZJ+1,L0,N9.width,N9.height,0,K0,N0,N9.data)}}else{if(V0){if(E0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,0,0,0,K0,N0,T[k0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,0,L0,K0,N0,T[k0]);for(let ZJ=0;ZJ<f0.length;ZJ++){let CJ=f0[ZJ];if(V0){if(E0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,ZJ+1,0,0,K0,N0,CJ.image[k0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+k0,ZJ+1,L0,K0,N0,CJ.image[k0])}}}if(B(L)&&L.mipmapsAutoUpdate===!0)I(J.TEXTURE_CUBE_MAP);if(Q0.__version=l.version,L.onUpdate)L.onUpdate(L)}k.__version=L.version}function b0(k,L,S,d,l,Q0){let H0=K.convert(S.format,S.colorSpace),c=K.convert(S.type),a=P(S.internalFormat,H0,c,S.normalized,S.colorSpace),G0=Z.get(L),g0=Z.get(S);if(g0.__renderTarget=L,!G0.__hasExternalTextures){let T=Math.max(1,L.width>>Q0),o=Math.max(1,L.height>>Q0);if(l===J.TEXTURE_3D||l===J.TEXTURE_2D_ARRAY)$.texImage3D(l,Q0,a,T,o,L.depth,0,H0,c,null);else $.texImage2D(l,Q0,a,T,o,0,H0,c,null)}if($.bindFramebuffer(J.FRAMEBUFFER,k),HJ(L))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,d,l,g0.__webglTexture,0,$0(L));else if(l===J.TEXTURE_2D||l>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,d,l,g0.__webglTexture,Q0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function v0(k,L,S){if(J.bindRenderbuffer(J.RENDERBUFFER,k),L.depthBuffer){let d=L.depthTexture,l=d&&d.isDepthTexture?d.type:null,Q0=M(L.stencilBuffer,l),H0=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(HJ(L))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,$0(L),Q0,L.width,L.height);else if(S)J.renderbufferStorageMultisample(J.RENDERBUFFER,$0(L),Q0,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,Q0,L.width,L.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,H0,J.RENDERBUFFER,k)}else{let d=L.textures;for(let l=0;l<d.length;l++){let Q0=d[l],H0=K.convert(Q0.format,Q0.colorSpace),c=K.convert(Q0.type),a=P(Q0.internalFormat,H0,c,Q0.normalized,Q0.colorSpace);if(HJ(L))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,$0(L),a,L.width,L.height);else if(S)J.renderbufferStorageMultisample(J.RENDERBUFFER,$0(L),a,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,a,L.width,L.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function n0(k,L,S){let d=L.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,k),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let l=Z.get(L.depthTexture);l.__renderTarget=L;let Q0=d?L.depthTexture.image[0]:L.depthTexture.image;if(!l.__webglTexture||Q0.width!==L.width||Q0.height!==L.height)Q0.width=L.width,Q0.height=L.height,L.depthTexture.needsUpdate=!0;if(d)B0(L.depthTexture,0);else w0(L.depthTexture,0);let H0=l.__webglTexture,c=$0(L),a=d?J.TEXTURE_CUBE_MAP_POSITIVE_X+S:J.TEXTURE_2D,G0=L.depthTexture.format===s9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(L.depthTexture.format===S8)if(HJ(L))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,a,H0,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,G0,a,H0,0);else if(L.depthTexture.format===s9)if(HJ(L))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,a,H0,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,G0,a,H0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $J(k){let L=Z.get(k),S=k.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==k.depthTexture){let d=k.depthTexture;if(L.__depthDisposeCallback)L.__depthDisposeCallback();if(d){let l=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,d.removeEventListener("dispose",l)};d.addEventListener("dispose",l),L.__depthDisposeCallback=l}L.__boundDepthTexture=d}if(k.depthTexture&&!L.__autoAllocateDepthBuffer)if(S)for(let d=0;d<6;d++)n0(L.__webglFramebuffer[d],k,d);else if(k.texture.mipmaps.length>0)n0(L.__webglFramebuffer[0],k,0);else n0(L.__webglFramebuffer,k,0);else if(S){L.__webglDepthbuffer=[];for(let d=0;d<6;d++)if($.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[d]),L.__webglDepthbuffer[d]===void 0)L.__webglDepthbuffer[d]=J.createRenderbuffer(),v0(L.__webglDepthbuffer[d],k,!1);else{let l=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Q0=L.__webglDepthbuffer[d];J.bindRenderbuffer(J.RENDERBUFFER,Q0),J.framebufferRenderbuffer(J.FRAMEBUFFER,l,J.RENDERBUFFER,Q0)}}else{if(k.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer);if(L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=J.createRenderbuffer(),v0(L.__webglDepthbuffer,k,!1);else{let l=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Q0=L.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Q0),J.framebufferRenderbuffer(J.FRAMEBUFFER,l,J.RENDERBUFFER,Q0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function GJ(k,L,S){let d=Z.get(k);if(L!==void 0)b0(d.__webglFramebuffer,k,k.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(S!==void 0)$J(k)}function v(k){let L=k.texture,S=Z.get(k),d=Z.get(L);k.addEventListener("dispose",p),w(k);let l=k.textures,Q0=k.isWebGLCubeRenderTarget===!0,H0=l.length>1;if(!H0){if(d.__webglTexture===void 0)d.__webglTexture=J.createTexture();d.__version=L.version,H.memory.textures++}if(Q0){S.__webglFramebuffer=[];for(let c=0;c<6;c++)if(L.mipmaps.length>0){S.__webglFramebuffer[c]=[];for(let a=0;a<L.mipmaps.length;a++)S.__webglFramebuffer[c][a]=J.createFramebuffer()}else S.__webglFramebuffer[c]=J.createFramebuffer()}else{if(L.mipmaps.length>0){S.__webglFramebuffer=[];for(let c=0;c<L.mipmaps.length;c++)S.__webglFramebuffer[c]=J.createFramebuffer()}else S.__webglFramebuffer=J.createFramebuffer();if(H0)for(let c=0,a=l.length;c<a;c++){let G0=Z.get(l[c]);if(G0.__webglTexture===void 0)G0.__webglTexture=J.createTexture(),H.memory.textures++}if(k.samples>0&&HJ(k)===!1){S.__webglMultisampledFramebuffer=J.createFramebuffer(),S.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,S.__webglMultisampledFramebuffer);for(let c=0;c<l.length;c++){let a=l[c];S.__webglColorRenderbuffer[c]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,S.__webglColorRenderbuffer[c]);let G0=K.convert(a.format,a.colorSpace),g0=K.convert(a.type),T=P(a.internalFormat,G0,g0,a.normalized,a.colorSpace,k.isXRRenderTarget===!0),o=$0(k);J.renderbufferStorageMultisample(J.RENDERBUFFER,o,T,k.width,k.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+c,J.RENDERBUFFER,S.__webglColorRenderbuffer[c])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),k.depthBuffer)S.__webglDepthRenderbuffer=J.createRenderbuffer(),v0(S.__webglDepthRenderbuffer,k,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(Q0){$.bindTexture(J.TEXTURE_CUBE_MAP,d.__webglTexture),r0(J.TEXTURE_CUBE_MAP,L);for(let c=0;c<6;c++)if(L.mipmaps.length>0)for(let a=0;a<L.mipmaps.length;a++)b0(S.__webglFramebuffer[c][a],k,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+c,a);else b0(S.__webglFramebuffer[c],k,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+c,0);if(B(L))I(J.TEXTURE_CUBE_MAP);else if(L.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}else if(H0){for(let c=0,a=l.length;c<a;c++){let G0=l[c],g0=Z.get(G0),T=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)T=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(T,g0.__webglTexture),r0(T,G0),b0(S.__webglFramebuffer,k,G0,J.COLOR_ATTACHMENT0+c,T,0),B(G0))I(T)}$.unbindTexture()}else{let c=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)c=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(c,d.__webglTexture),r0(c,L),L.mipmaps.length>0)for(let a=0;a<L.mipmaps.length;a++)b0(S.__webglFramebuffer[a],k,L,J.COLOR_ATTACHMENT0,c,a);else b0(S.__webglFramebuffer,k,L,J.COLOR_ATTACHMENT0,c,0);if(B(L))I(c);else if(L.mipmaps.length>0)J.texParameteri(c,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}if(k.depthBuffer)$J(k)}function PJ(k){let L=k.textures;for(let S=0,d=L.length;S<d;S++){let l=L[S];if(B(l)&&l.mipmapsAutoUpdate===!0){let Q0=_(k),H0=Z.get(l).__webglTexture;$.bindTexture(Q0,H0),I(Q0),$.unbindTexture()}}}let a0=[];function zJ(k){if(k.samples>0){if(HJ(k)===!1){let{textures:L,width:S,height:d}=k,l=J.COLOR_BUFFER_BIT,Q0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=Z.get(k),c=L.length>1;if(c)for(let G0=0;G0<L.length;G0++)$.bindFramebuffer(J.FRAMEBUFFER,H0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,H0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,H0.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,H0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,H0.__webglFramebuffer);for(let G0=0;G0<L.length;G0++){if(k.resolveDepthBuffer){if(k.depthBuffer)l|=J.DEPTH_BUFFER_BIT;if(k.stencilBuffer&&k.resolveStencilBuffer)l|=J.STENCIL_BUFFER_BIT}if(c){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,H0.__webglColorRenderbuffer[G0]);let g0=Z.get(L[G0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,g0,0)}if(J.blitFramebuffer(0,0,S,d,0,0,S,d,l,J.NEAREST),Y===!0){if(a0.length=0,a0.push(J.COLOR_ATTACHMENT0+G0),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1)a0.push(Q0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,a0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),c)for(let G0=0;G0<L.length;G0++){$.bindFramebuffer(J.FRAMEBUFFER,H0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,H0.__webglColorRenderbuffer[G0]);let g0=Z.get(L[G0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,H0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,g0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,H0.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Y){let L=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[L])}}}function $0(k){return Math.min(W.maxSamples,k.samples)}function HJ(k){let L=Z.get(k);return k.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function l0(k){let L=H.render.frame;if(G.get(k)!==L)G.set(k,L),k.update()}function u0(k,L){let{colorSpace:S,format:d,type:l}=k;if(k.isCompressedTexture===!0||k.isVideoTexture===!0)return L;if(S!==zZ&&S!==y8)if(KJ.getTransfer(S)===OJ){if(d!==n9||l!==M9)O0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else j0("WebGLTextures: Unsupported texture color space:",S);return L}function RJ(k){if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement)U.width=k.naturalWidth||k.width,U.height=k.naturalHeight||k.height;else if(typeof VideoFrame<"u"&&k instanceof VideoFrame)U.width=k.displayWidth,U.height=k.displayHeight;else U.width=k.width,U.height=k.height;return U}this.allocateTextureUnit=e,this.resetTextureUnits=t,this.getTextureUnits=P0,this.setTextureUnits=R0,this.setTexture2D=w0,this.setTexture2DArray=h0,this.setTexture3D=x0,this.setTextureCube=B0,this.rebindTextures=GJ,this.setupRenderTarget=v,this.updateRenderTargetMipmap=PJ,this.updateMultisampleRenderTarget=zJ,this.setupDepthRenderbuffer=$J,this.setupFrameBufferTexture=b0,this.useMultisampledRTT=HJ,this.dispose=n}function C5(J,Q){function $(Z,W=y8){let K,H=KJ.getTransfer(W);if(Z===M9)return J.UNSIGNED_BYTE;if(Z===m$)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===l$)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===ZH)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===WH)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===QH)return J.BYTE;if(Z===$H)return J.SHORT;if(Z===s7)return J.UNSIGNED_SHORT;if(Z===p$)return J.INT;if(Z===N8)return J.UNSIGNED_INT;if(Z===f9)return J.FLOAT;if(Z===b9)return J.HALF_FLOAT;if(Z===KH)return J.ALPHA;if(Z===HH)return J.RGB;if(Z===n9)return J.RGBA;if(Z===S8)return J.DEPTH_COMPONENT;if(Z===s9)return J.DEPTH_STENCIL;if(Z===XH)return J.RED;if(Z===d$)return J.RED_INTEGER;if(Z===j8)return J.RG;if(Z===u$)return J.RG_INTEGER;if(Z===c$)return J.RGBA_INTEGER;if(Z===g6||Z===p6||Z===m6||Z===l6)if(H===OJ)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(Z===g6)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===p6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===m6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===l6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(Z===g6)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===p6)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===m6)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===l6)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===n$||Z===s$||Z===i$||Z===o$)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(Z===n$)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===s$)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===i$)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===o$)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===a$||Z===r$||Z===t$||Z===e$||Z===JZ||Z===d6||Z===QZ)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(Z===a$||Z===r$)return H===OJ?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(Z===t$)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(Z===e$)return K.COMPRESSED_R11_EAC;if(Z===JZ)return K.COMPRESSED_SIGNED_R11_EAC;if(Z===d6)return K.COMPRESSED_RG11_EAC;if(Z===QZ)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===$Z||Z===ZZ||Z===WZ||Z===KZ||Z===HZ||Z===XZ||Z===YZ||Z===UZ||Z===GZ||Z===NZ||Z===EZ||Z===qZ||Z===FZ||Z===OZ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(Z===$Z)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===ZZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===WZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===KZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===HZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===XZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===YZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===UZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===GZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===NZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===EZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===qZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===FZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===OZ)return H===OJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===DZ||Z===MZ||Z===RZ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(Z===DZ)return H===OJ?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===MZ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===RZ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===LZ||Z===kZ||Z===u6||Z===VZ)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(Z===LZ)return K.COMPRESSED_RED_RGTC1_EXT;if(Z===kZ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===u6)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===VZ)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===T8)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var zD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ID=`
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

}`;class w5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new $Q(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new x9({vertexShader:zD,fragmentShader:ID,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new VJ(new o9(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T5 extends X9{constructor(J,Q){super();let $=this,Z=null,W=1,K=null,H="local-floor",X=1,Y=null,U=null,G=null,E=null,N=null,q=null,F=typeof XRWebGLBinding<"u",R=new w5,D={},O=Q.getContextAttributes(),V=null,B=null,I=[],_=[],P=new J0,M=null,z=null,w=new TJ;w.viewport=new NJ;let y=new TJ;y.viewport=new NJ;let j=[w,y],p=new EW,h=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let X0=I[e];if(X0===void 0)X0=new t7,I[e]=X0;return X0.getTargetRaySpace()},this.getControllerGrip=function(e){let X0=I[e];if(X0===void 0)X0=new t7,I[e]=X0;return X0.getGripSpace()},this.getHand=function(e){let X0=I[e];if(X0===void 0)X0=new t7,I[e]=X0;return X0.getHandSpace()};function n(e){let X0=_.indexOf(e.inputSource);if(X0===-1)return;let w0=I[X0];if(w0!==void 0)w0.update(e.inputSource,e.frame,Y||K),w0.dispatchEvent({type:e.type,data:e.inputSource})}function i(){Z.removeEventListener("select",n),Z.removeEventListener("selectstart",n),Z.removeEventListener("selectend",n),Z.removeEventListener("squeeze",n),Z.removeEventListener("squeezestart",n),Z.removeEventListener("squeezeend",n),Z.removeEventListener("end",i),Z.removeEventListener("inputsourceschange",x);for(let e=0;e<I.length;e++){let X0=_[e];if(X0===null)continue;_[e]=null,I[e].disconnect(X0)}h=null,b=null,R.reset();for(let e in D)delete D[e];if(J.setRenderTarget(V),N=null,E=null,G=null,Z=null,B=null,R0.stop(),$.isPresenting=!1,J.setPixelRatio(M),J.setSize(P.width,P.height,!1),z!==null){let e=z.camera;e.fov=z.fov,e.zoom=z.zoom,e.updateProjectionMatrix(),z=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(e){if(W=e,$.isPresenting===!0)O0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(e){if(H=e,$.isPresenting===!0)O0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||K},this.setReferenceSpace=function(e){Y=e},this.getBaseLayer=function(){return E!==null?E:N},this.getBinding=function(){if(G===null&&F)G=new XRWebGLBinding(Z,Q);return G},this.getFrame=function(){return q},this.getSession=function(){return Z},this.setSession=async function(e){if(Z=e,Z!==null){if(V=J.getRenderTarget(),Z.addEventListener("select",n),Z.addEventListener("selectstart",n),Z.addEventListener("selectend",n),Z.addEventListener("squeeze",n),Z.addEventListener("squeezestart",n),Z.addEventListener("squeezeend",n),Z.addEventListener("end",i),Z.addEventListener("inputsourceschange",x),O.xrCompatible!==!0)await Q.makeXRCompatible();if(M=J.getPixelRatio(),J.getSize(P),!(F&&("createProjectionLayer"in XRWebGLBinding.prototype))){let w0={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:W};N=new XRWebGLLayer(Z,Q,w0),Z.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),B=new tJ(N.framebufferWidth,N.framebufferHeight,{format:n9,type:M9,colorSpace:J.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}else{let w0=null,h0=null,x0=null;if(O.depth)x0=O.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,w0=O.stencil?s9:S8,h0=O.stencil?T8:N8;let B0={colorFormat:Q.RGBA8,depthFormat:x0,scaleFactor:W};G=this.getBinding(),E=G.createProjectionLayer(B0),Z.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),B=new tJ(E.textureWidth,E.textureHeight,{format:n9,type:M9,depthTexture:new E8(E.textureWidth,E.textureHeight,h0,void 0,void 0,void 0,void 0,void 0,void 0,w0),stencilBuffer:O.stencil,colorSpace:J.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(X),Y=null,K=await Z.requestReferenceSpace(H),R0.setContext(Z),R0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function x(e){for(let X0=0;X0<e.removed.length;X0++){let w0=e.removed[X0],h0=_.indexOf(w0);if(h0>=0)_[h0]=null,I[h0].disconnect(w0)}for(let X0=0;X0<e.added.length;X0++){let w0=e.added[X0],h0=_.indexOf(w0);if(h0===-1){for(let B0=0;B0<I.length;B0++)if(B0>=_.length){_.push(w0),h0=B0;break}else if(_[B0]===null){_[B0]=w0,h0=B0;break}if(h0===-1)break}let x0=I[h0];if(x0)x0.connect(w0)}}function W0(e,X0){if(X0===null)e.matrixWorld.copy(e.matrix);else e.matrixWorld.multiplyMatrices(X0.matrixWorld,e.matrix);e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(Z===null)return;let{near:X0,far:w0}=e;if(R.texture!==null){if(R.depthNear>0)X0=R.depthNear;if(R.depthFar>0)w0=R.depthFar}if(p.near=y.near=w.near=X0,p.far=y.far=w.far=w0,h!==p.near||b!==p.far)Z.updateRenderState({depthNear:p.near,depthFar:p.far}),h=p.near,b=p.far;p.layers.mask=e.layers.mask|6,w.layers.mask=p.layers.mask&-5,y.layers.mask=p.layers.mask&-3;let h0=e.parent,x0=p.cameras;W0(p,h0);for(let B0=0;B0<x0.length;B0++)W0(x0[B0],h0);if(p.projectionMatrix.copy(w.projectionMatrix),p.projectionMatrixInverse.copy(w.projectionMatrixInverse),z===null&&e.isPerspectiveCamera)z={camera:e,fov:e.fov,zoom:e.zoom};s(e,p,h0)};function s(e,X0,w0){if(w0===null)e.matrix.copy(X0.matrixWorld);else e.matrix.copy(w0.matrixWorld),e.matrix.invert(),e.matrix.multiply(X0.matrixWorld);if(e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(X0.projectionMatrix),e.projectionMatrixInverse.copy(X0.projectionMatrixInverse),e.isPerspectiveCamera)e.fov=J7*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1}this.getCamera=function(){return p},this.getFoveation=function(){if(E===null&&N===null)return;return X},this.setFoveation=function(e){if(X=e,E!==null)E.fixedFoveation=e;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=e},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(p)},this.getCameraTexture=function(e){return D[e]};let t=null;function P0(e,X0){if(U=X0.getViewerPose(Y||K),q=X0,U!==null){let w0=U.views;if(N!==null)J.setRenderTargetFramebuffer(B,N.framebuffer),J.setRenderTarget(B);let h0=!1;if(w0.length!==p.cameras.length)p.cameras.length=0,h0=!0;for(let e0=0;e0<w0.length;e0++){let m0=w0[e0],r0=null;if(N!==null)r0=N.getViewport(m0);else{let Y0=G.getViewSubImage(E,m0);if(r0=Y0.viewport,e0===0)J.setRenderTargetTextures(B,Y0.colorTexture,Y0.depthStencilTexture),J.setRenderTarget(B)}let Z0=j[e0];if(Z0===void 0)Z0=new TJ,Z0.layers.enable(e0),Z0.viewport=new NJ,j[e0]=Z0;if(Z0.matrix.fromArray(m0.transform.matrix),Z0.matrix.decompose(Z0.position,Z0.quaternion,Z0.scale),Z0.projectionMatrix.fromArray(m0.projectionMatrix),Z0.projectionMatrixInverse.copy(Z0.projectionMatrix).invert(),Z0.viewport.set(r0.x,r0.y,r0.width,r0.height),e0===0)p.matrix.copy(Z0.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale);if(h0===!0)p.cameras.push(Z0)}let x0=Z.enabledFeatures;if(x0&&x0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&F){G=$.getBinding();let e0=G.getDepthInformation(w0[0]);if(e0&&e0.isValid&&e0.texture)R.init(e0,Z.renderState)}if(x0&&x0.includes("camera-access")&&F){J.state.unbindTexture(),G=$.getBinding();for(let e0=0;e0<w0.length;e0++){let m0=w0[e0].camera;if(m0){let r0=D[m0];if(!r0)r0=new $Q,D[m0]=r0;let Z0=G.getCameraImage(m0);r0.sourceTexture=Z0}}}}for(let w0=0;w0<I.length;w0++){let h0=_[w0],x0=I[w0];if(h0!==null&&x0!==void 0)x0.update(h0,X0,Y||K)}if(t)t(e,X0);if(X0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:X0});q=null}let R0=new E5;R0.setAnimationLoop(P0),this.setAnimationLoop=function(e){t=e},this.dispose=function(){}}}var AD=new c0,S5=new i0;S5.set(-1,0,0,0,1,0,0,0,1);function _D(J,Q){function $(D,O){if(D.matrixAutoUpdate===!0)D.updateMatrix();O.value.copy(D.matrix)}function Z(D,O){if(O.color.getRGB(D.fogColor.value,yH(J)),O.isFog)D.fogNear.value=O.near,D.fogFar.value=O.far;else if(O.isFogExp2)D.fogDensity.value=O.density}function W(D,O,V,B,I){if(O.isNodeMaterial)O.uniformsNeedUpdate=!1;else if(O.isMeshBasicMaterial)K(D,O);else if(O.isMeshLambertMaterial){if(K(D,O),O.envMap)D.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshToonMaterial)K(D,O),E(D,O);else if(O.isMeshPhongMaterial){if(K(D,O),G(D,O),O.envMap)D.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshStandardMaterial){if(K(D,O),N(D,O),O.isMeshPhysicalMaterial)q(D,O,I)}else if(O.isMeshMatcapMaterial)K(D,O),F(D,O);else if(O.isMeshDepthMaterial)K(D,O);else if(O.isMeshDistanceMaterial)K(D,O),R(D,O);else if(O.isMeshNormalMaterial)K(D,O);else if(O.isLineBasicMaterial){if(H(D,O),O.isLineDashedMaterial)X(D,O)}else if(O.isPointsMaterial)Y(D,O,V,B);else if(O.isSpriteMaterial)U(D,O);else if(O.isShadowMaterial)D.color.value.copy(O.color),D.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function K(D,O){if(D.opacity.value=O.opacity,O.color)D.diffuse.value.copy(O.color);if(O.emissive)D.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)D.map.value=O.map,$(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.bumpMap){if(D.bumpMap.value=O.bumpMap,$(O.bumpMap,D.bumpMapTransform),D.bumpScale.value=O.bumpScale,O.side===rJ)D.bumpScale.value*=-1}if(O.normalMap){if(D.normalMap.value=O.normalMap,$(O.normalMap,D.normalMapTransform),D.normalScale.value.copy(O.normalScale),O.side===rJ)D.normalScale.value.negate()}if(O.displacementMap)D.displacementMap.value=O.displacementMap,$(O.displacementMap,D.displacementMapTransform),D.displacementScale.value=O.displacementScale,D.displacementBias.value=O.displacementBias;if(O.emissiveMap)D.emissiveMap.value=O.emissiveMap,$(O.emissiveMap,D.emissiveMapTransform);if(O.specularMap)D.specularMap.value=O.specularMap,$(O.specularMap,D.specularMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest;let V=Q.get(O),B=V.envMap,I=V.envMapRotation;if(B){if(D.envMap.value=B,D.envMapRotation.value.setFromMatrix4(AD.makeRotationFromEuler(I)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(S5);D.reflectivity.value=O.reflectivity,D.ior.value=O.ior,D.refractionRatio.value=O.refractionRatio}if(O.lightMap)D.lightMap.value=O.lightMap,D.lightMapIntensity.value=O.lightMapIntensity,$(O.lightMap,D.lightMapTransform);if(O.aoMap)D.aoMap.value=O.aoMap,D.aoMapIntensity.value=O.aoMapIntensity,$(O.aoMap,D.aoMapTransform)}function H(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,O.map)D.map.value=O.map,$(O.map,D.mapTransform)}function X(D,O){D.dashSize.value=O.dashSize,D.totalSize.value=O.dashSize+O.gapSize,D.scale.value=O.scale}function Y(D,O,V,B){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.size.value=O.size*V,D.scale.value=B*0.5,O.map)D.map.value=O.map,$(O.map,D.uvTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function U(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.rotation.value=O.rotation,O.map)D.map.value=O.map,$(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function G(D,O){D.specular.value.copy(O.specular),D.shininess.value=Math.max(O.shininess,0.0001)}function E(D,O){if(O.gradientMap)D.gradientMap.value=O.gradientMap}function N(D,O){if(D.metalness.value=O.metalness,O.metalnessMap)D.metalnessMap.value=O.metalnessMap,$(O.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=O.roughness,O.roughnessMap)D.roughnessMap.value=O.roughnessMap,$(O.roughnessMap,D.roughnessMapTransform);if(O.envMap)D.envMapIntensity.value=O.envMapIntensity}function q(D,O,V){if(D.ior.value=O.ior,O.diffuseRoughness>0){if(D.diffuseRoughness.value=O.diffuseRoughness,O.diffuseRoughnessMap)D.diffuseRoughnessMap.value=O.diffuseRoughnessMap,$(O.diffuseRoughnessMap,D.diffuseRoughnessMapTransform)}if(O.sheen>0){if(D.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),D.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)D.sheenColorMap.value=O.sheenColorMap,$(O.sheenColorMap,D.sheenColorMapTransform);if(O.sheenRoughnessMap)D.sheenRoughnessMap.value=O.sheenRoughnessMap,$(O.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(D.clearcoat.value=O.clearcoat,D.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)D.clearcoatMap.value=O.clearcoatMap,$(O.clearcoatMap,D.clearcoatMapTransform);if(O.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,$(O.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(D.clearcoatNormalMap.value=O.clearcoatNormalMap,$(O.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===rJ)D.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)D.dispersion.value=O.dispersion;if(O.retroreflectivity>0)D.retroreflectivity.value=O.retroreflectivity;if(O.iridescence>0){if(D.iridescence.value=O.iridescence,D.iridescenceIOR.value=O.iridescenceIOR,D.iridescenceThicknessMinimum.value=O.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=O.iridescenceThicknessMaximum,O.iridescenceMap)D.iridescenceMap.value=O.iridescenceMap,$(O.iridescenceMap,D.iridescenceMapTransform);if(O.iridescenceThicknessMap)D.iridescenceThicknessMap.value=O.iridescenceThicknessMap,$(O.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(O.transmission>0){if(D.transmission.value=O.transmission,D.transmissionSamplerMap.value=V.texture,D.transmissionSamplerSize.value.set(V.width,V.height),O.transmissionMap)D.transmissionMap.value=O.transmissionMap,$(O.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=O.thickness,O.thicknessMap)D.thicknessMap.value=O.thicknessMap,$(O.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=O.attenuationDistance,D.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(D.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)D.anisotropyMap.value=O.anisotropyMap,$(O.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=O.specularIntensity,D.specularColor.value.copy(O.specularColor),O.specularColorMap)D.specularColorMap.value=O.specularColorMap,$(O.specularColorMap,D.specularColorMapTransform);if(O.specularIntensityMap)D.specularIntensityMap.value=O.specularIntensityMap,$(O.specularIntensityMap,D.specularIntensityMapTransform)}function F(D,O){if(O.matcap)D.matcap.value=O.matcap}function R(D,O){let V=Q.get(O).light;D.referencePosition.value.setFromMatrixPosition(V.matrixWorld),D.nearDistance.value=V.shadow.camera.near,D.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:W}}function PD(J,Q,$,Z){let W={},K={};function H(V,B){let I=B.program;Z.uniformBlockBinding(V,I,W[V.id])}function X(V,B){let I=W[V.id];if(I===void 0)F(V),I=Y(V),W[V.id]=I,V.addEventListener("dispose",D);let _=B.program;Z.updateUBOMapping(V,_);let P=Q.render.frame;if(K[V.id]!==P)U(V),K[V.id]=P}function Y(V){let B=J.createBuffer(),I=V.__size,_=V.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,I,_),J.bindBuffer(J.UNIFORM_BUFFER,null),B}function U(V){let B=W[V.id],I=V.uniforms,_=V.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let P=0,M=I.length;P<M;P++){let z=I[P];if(Array.isArray(z))for(let w=0,y=z.length;w<y;w++)G(z[w],P,w,_);else G(z,P,0,_)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(V,B,I,_){if(N(V,B,I,_)===!0){let{__offset:P,value:M}=V;if(Array.isArray(M)){let z=0;for(let w=0;w<M.length;w++){let y=M[w],j=R(y,!0);E(y,V.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else E(M,V.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,P,V.__data)}}function E(V,B,I){if(typeof V==="number"||typeof V==="boolean")B[I]=V;else if(V.isMatrix3)B[I]=V.elements[0],B[I+1]=V.elements[1],B[I+2]=V.elements[2],B[I+3]=0,B[I+4]=V.elements[3],B[I+5]=V.elements[4],B[I+6]=V.elements[5],B[I+7]=0,B[I+8]=V.elements[6],B[I+9]=V.elements[7],B[I+10]=V.elements[8],B[I+11]=0;else if(ArrayBuffer.isView(V))B.set(V.subarray(0,B.length-I),I);else V.toArray(B,I)}function N(V,B,I,_){let P=V.value,M=B+"_"+I;if(Array.isArray(P)){if(_[M]===void 0)_[M]=[];let z=_[M],w=!1;for(let y=0;y<P.length;y++)if(q(P[y],z,y)===!0)w=!0;return w}return q(P,_,M)}function q(V,B,I){if(B[I]===void 0){if(typeof V==="number"||typeof V==="boolean")B[I]=V;else if(ArrayBuffer.isView(V))B[I]=V.slice();else B[I]=V.clone();return!0}else{let _=B[I];if(typeof V==="number"||typeof V==="boolean"){if(_!==V)return B[I]=V,!0}else if(ArrayBuffer.isView(V))return!0;else if(_.equals(V)===!1)return _.copy(V),!0}return!1}function F(V){let B=V.uniforms,I=0,_=16;for(let M=0,z=B.length;M<z;M++){let w=Array.isArray(B[M])?B[M]:[B[M]];for(let y=0,j=w.length;y<j;y++){let p=w[y],h=Array.isArray(p.value)?p.value:[p.value],b=Array.isArray(B[M])||Array.isArray(p.value),n=I;for(let x=0,W0=h.length;x<W0;x++){let s=h[x],t=R(s,b),P0=I%_,R0=P0%t.boundary,e=P0+R0;if(I+=R0,e!==0&&_-e<t.storage)I+=_-e;if(x===0)n=I;I+=t.storage}let i=p.type==="int"?Int32Array:p.type==="uint"?Uint32Array:Float32Array;p.__data=new i((I-n)/Float32Array.BYTES_PER_ELEMENT),p.__offset=n}}let P=I%_;if(P>0)I+=_-P;return V.__size=I,V.__cache={},this}function R(V,B){let I={boundary:0,storage:0};if(typeof V==="number"||typeof V==="boolean")I.boundary=4,I.storage=4;else if(V.isVector2)I.boundary=8,I.storage=8;else if(V.isVector3||V.isColor)I.boundary=16,I.storage=12;else if(V.isVector4)I.boundary=16,I.storage=16;else if(V.isMatrix3)I.boundary=16,I.storage=48;else if(V.isMatrix4)I.boundary=16,I.storage=64;else if(V.isTexture)O0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(V))I.boundary=16,I.storage=V.byteLength;else O0("WebGLRenderer: Unsupported uniform value type.",V);if(B===!0)I.boundary=16,I.storage=Math.ceil(I.storage/16)*16;return I}function D(V){let B=V.target;B.removeEventListener("dispose",D),J.deleteBuffer(W[B.id]),delete W[B.id],delete K[B.id]}function O(){for(let V in W)J.deleteBuffer(W[V]);W={},K={}}return{bind:H,update:X,dispose:O}}var CD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e9=null;function wD(){if(e9===null)e9=new J9(CD,16,16,j8,b9),e9.name="DFG_LUT",e9.minFilter=H9,e9.magFilter=H9,e9.wrapS=h6,e9.wrapT=h6,e9.generateMipmaps=!1,e9.needsUpdate=!0;return e9}class AW{constructor(J={}){let{canvas:Q=FH(),context:$=null,depth:Z=!0,stencil:W=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:Y=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:E=!1,outputBufferType:N=M9}=J;this.isWebGLRenderer=!0;let q;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");q=$.getContextAttributes().alpha}else q=K;let F=N,R=new Set([c$,u$,d$]),D=new Set([M9,N8,s7,T8,m$,l$]),O=new Uint32Array(4),V=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,_=null,P=[],M=[],z=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=v9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,y=!1,j=null,p=null,h=null,b=null;this._outputColorSpace=i7;let n=0,i=0,x=null,W0=-1,s=null,t=new NJ,P0=new NJ,R0=null,e=new D0(0),X0=0,w0=Q.width,h0=Q.height,x0=1,B0=null,t0=null,e0=new NJ(0,0,w0,h0),m0=new NJ(0,0,w0,h0),r0=!1,Z0=new U8,Y0=new Q6,U0=!1,z0=!1,_0=new c0,b0=new C,v0=new NJ,n0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$J=!1;function GJ(){return x===null?x0:1}let v=$;function PJ(A,f){return Q.getContext(A,f)}let a0,zJ,$0,HJ,l0,u0,RJ,k,L,S,d,l,Q0,H0,c,a,G0,g0,T,o,K0,N0,L0;try{let A={alpha:!0,depth:Z,stencil:W,antialias:H,premultipliedAlpha:X,preserveDrawingBuffer:Y,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${LK}`);if(Q.addEventListener("webglcontextlost",E0,!1),Q.addEventListener("webglcontextrestored",JJ,!1),Q.addEventListener("webglcontextcreationerror",f0,!1),v===null){if(v=PJ("webgl2",A),v===null)if(PJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}V0()}catch(A){throw Q.removeEventListener("webglcontextlost",E0,!1),Q.removeEventListener("webglcontextrestored",JJ,!1),Q.removeEventListener("webglcontextcreationerror",f0,!1),j0("WebGLRenderer: "+A.message),A}function V0(){if(a0=new m1(v),a0.init(),K0=new C5(v,a0),zJ=new T1(v,a0,J,K0),$0=new VD(v,a0),zJ.reversedDepthBuffer&&E)$0.buffers.depth.setReversed(!0);p=v.createFramebuffer(),h=v.createFramebuffer(),b=v.createFramebuffer(),HJ=new u1(v),l0=new XD,u0=new BD(v,a0,$0,l0,zJ,K0,HJ),RJ=new p1(w),k=new dE(v),N0=new C1(v,k),L=new l1(v,k,HJ,N0),S=new n1(v,L,k,N0,HJ),g0=new c1(v,zJ,u0),c=new S1(l0),d=new HD(w,RJ,a0,zJ,N0,c),l=new _D(w,l0),Q0=new UD,H0=new OD(a0),G0=new P1(w,RJ,$0,S,q,X),a=new kD(w,S,zJ),L0=new PD(v,HJ,zJ,$0),T=new w1(v,a0,HJ),o=new d1(v,a0,HJ),HJ.programs=d.programs,w.capabilities=zJ,w.extensions=a0,w.properties=l0,w.renderLists=Q0,w.shadowMap=a,w.state=$0,w.info=HJ}if(F!==M9)z=new i1(F,Q.width,Q.height,H,Z,W);let C0=new T5(w,v);this.xr=C0,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let A=a0.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=a0.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return x0},this.setPixelRatio=function(A){if(A===void 0||A===x0)return;x0=A,this.setSize(w0,h0,!1)},this.getSize=function(A){return A.set(w0,h0)},this.setSize=function(A,f,u=!0){if(C0.isPresenting){O0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(w0=A,h0=f,Q.width=Math.floor(A*x0),Q.height=Math.floor(f*x0),u===!0)Q.style.width=A+"px",Q.style.height=f+"px";if(z!==null)z.setSize(Q.width,Q.height);this.setViewport(0,0,A,f)},this.getDrawingBufferSize=function(A){return A.set(w0*x0,h0*x0).floor()},this.setDrawingBufferSize=function(A,f,u){if(w0=A,h0=f,x0=u,Q.width=Math.floor(A*u),Q.height=Math.floor(f*u),z!==null)z.setSize(Q.width,Q.height);this.setViewport(0,0,A,f)},this.setEffects=function(A){if(F===M9){j0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let f=0;f<A.length;f++)if(A[f].isOutputPass===!0){O0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(t)},this.getViewport=function(A){return A.copy(e0)},this.setViewport=function(A,f,u,g){if(A.isVector4)e0.set(A.x,A.y,A.z,A.w);else e0.set(A,f,u,g);$0.viewport(t.copy(e0).multiplyScalar(GJ()).round())},this.getScissor=function(A){return A.copy(m0)},this.setScissor=function(A,f,u,g){if(A.isVector4)m0.set(A.x,A.y,A.z,A.w);else m0.set(A,f,u,g);$0.scissor(P0.copy(m0).multiplyScalar(GJ()).round())},this.getScissorTest=function(){return r0},this.setScissorTest=function(A){$0.setScissorTest(r0=A)},this.setOpaqueSort=function(A){B0=A},this.setTransparentSort=function(A){t0=A},this.getClearColor=function(A){return A.copy(G0.getClearColor())},this.setClearColor=function(){G0.setClearColor(...arguments)},this.getClearAlpha=function(){return G0.getClearAlpha()},this.setClearAlpha=function(){G0.setClearAlpha(...arguments)},this.clear=function(A=!0,f=!0,u=!0){let g=0;if(A){let m=!1;if(x!==null){let q0=x.texture.format;m=R.has(q0)}if(m){let q0=x.texture.type,T0=D.has(q0),F0=G0.getClearColor(),I0=G0.getClearAlpha(),p0=F0.r,s0=F0.g,XJ=F0.b;if(T0)O[0]=p0,O[1]=s0,O[2]=XJ,O[3]=I0,v.clearBufferuiv(v.COLOR,0,O);else V[0]=p0,V[1]=s0,V[2]=XJ,V[3]=I0,v.clearBufferiv(v.COLOR,0,V)}else g|=v.COLOR_BUFFER_BIT}if(f)g|=v.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(u)g|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(g!==0)v.clear(g)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),j=A},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",E0,!1),Q.removeEventListener("webglcontextrestored",JJ,!1),Q.removeEventListener("webglcontextcreationerror",f0,!1),z!==null)z.dispose();G0.dispose(),Q0.dispose(),H0.dispose(),u0.dispose(),l0.dispose(),RJ.dispose(),S.dispose(),L.dispose(),N0.dispose(),L0.dispose(),d.dispose(),C0.dispose(),C0.removeEventListener("sessionstart",yX),C0.removeEventListener("sessionend",vX),g8.stop()};function E0(A){A.preventDefault(),m7("WebGLRenderer: Context Lost."),y=!0}function JJ(){m7("WebGLRenderer: Context Restored."),y=!1;let A=HJ.autoReset,f=a.enabled,u=a.autoUpdate,g=a.needsUpdate,m=a.type;V0(),HJ.autoReset=A,a.enabled=f,a.autoUpdate=u,a.needsUpdate=g,a.type=m}function f0(A){j0("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function k0(A){let f=A.target;f.removeEventListener("dispose",k0),ZJ(f)}function ZJ(A){CJ(A),l0.remove(A)}function CJ(A){let f=l0.get(A).programs;if(f!==void 0){if(f.forEach(function(u){d.releaseProgram(u)}),A.isShaderMaterial||A.isNodeMaterial)d.releaseShaderCache(A)}}this.renderBufferDirect=function(A,f,u,g,m,q0){if(f===null)f=n0;let T0=m.isMesh&&m.matrixWorld.determinantAffine()<0,F0=m5(A,f,u,g,m);$0.setMaterial(g,T0);let I0=u.index,p0=1;if(g.wireframe===!0){if(I0=L.getWireframeAttribute(u),I0===void 0)return;p0=2}let s0=u.drawRange,XJ=u.attributes.position,y0=s0.start*p0,WJ=(s0.start+s0.count)*p0;if(q0!==null)y0=Math.max(y0,q0.start*p0),WJ=Math.min(WJ,(q0.start+q0.count)*p0);if(I0!==null)y0=Math.max(y0,0),WJ=Math.min(WJ,I0.count);else if(XJ!==void 0&&XJ!==null)y0=Math.max(y0,0),WJ=Math.min(WJ,XJ.count);let IJ=WJ-y0;if(IJ<0||IJ===1/0)return;N0.setup(m,g,F0,u,I0);let MJ,DJ=T;if(I0!==null)MJ=k.get(I0),DJ=o,DJ.setIndex(MJ);if(m.isMesh)if(g.wireframe===!0)$0.setLineWidth(g.wireframeLinewidth*GJ()),DJ.setMode(v.LINES);else DJ.setMode(v.TRIANGLES);else if(m.isLine){let mJ=g.linewidth;if(mJ===void 0)mJ=1;if($0.setLineWidth(mJ*GJ()),m.isLineSegments)DJ.setMode(v.LINES);else if(m.isLineLoop)DJ.setMode(v.LINE_LOOP);else DJ.setMode(v.LINE_STRIP)}else if(m.isPoints)DJ.setMode(v.POINTS);else if(m.isSprite)DJ.setMode(v.TRIANGLES);if(m.isBatchedMesh)if(!a0.get("WEBGL_multi_draw")){let{_multiDrawStarts:mJ,_multiDrawCounts:S0,_multiDrawCount:oJ}=m,EJ=I0?k.get(I0).bytesPerElement:1,p8=l0.get(g).currentProgram.getUniforms();for(let lJ=0;lJ<oJ;lJ++)p8.setValue(v,"_gl_DrawID",lJ),DJ.render(mJ[lJ]/EJ,S0[lJ])}else DJ.renderMultiDraw(m._multiDrawStarts,m._multiDrawCounts,m._multiDrawCount);else if(m.isInstancedMesh)DJ.renderInstances(y0,IJ,m.count);else if(u.isInstancedBufferGeometry){let mJ=u._maxInstanceCount!==void 0?u._maxInstanceCount:1/0,S0=Math.min(u.instanceCount,mJ);DJ.renderInstances(y0,IJ,S0)}else DJ.render(y0,IJ)};function N9(A,f,u,g){if(j!==null&&A.isNodeMaterial)j.setObject(g,A);if(U0===!0)c.setState(A,u,!1);if(A.transparent===!0&&A.side===y9&&A.forceSinglePass===!1)A.side=rJ,A.needsUpdate=!0,O6(A,f,g),A.side=K7,A.needsUpdate=!0,O6(A,f,g),A.side=y9;else O6(A,f,g)}this.compile=function(A,f,u=null){if(u===null)u=A;if(j!==null)j.renderStart(A,f,u);if(_=H0.get(u),_.init(f),M.push(_),u.traverseVisible(function(m){if(m.isLight&&m.layers.test(f.layers)){if(_.pushLight(m),m.castShadow)_.pushShadow(m)}}),A!==u)A.traverseVisible(function(m){if(m.isLight&&m.layers.test(f.layers)){if(_.pushLight(m),m.castShadow)_.pushShadow(m)}});if(_.setupLights(),j!==null)j.updateLights(_.state.lightsArray);if(z0=this.localClippingEnabled,U0=c.init(this.clippingPlanes,z0),U0===!0)c.setGlobalState(this.clippingPlanes,f);if(j!==null)a.render(_.state.shadowsArray,u,f);let g=new Set;if(A.traverse(function(m){if(!(m.isMesh||m.isPoints||m.isLine||m.isSprite))return;let q0=m.material;if(q0)if(Array.isArray(q0))for(let T0=0;T0<q0.length;T0++){let F0=q0[T0];N9(F0,u,f,m),g.add(F0)}else N9(q0,u,f,m),g.add(q0)}),_=M.pop(),j!==null)j.renderEnd();return g},this.compileAsync=function(A,f,u=null){let g=this.compile(A,f,u);return new Promise((m)=>{function q0(){if(g.forEach(function(T0){let I0=l0.get(T0).currentProgram;if(I0===void 0||I0.isReady())g.delete(T0)}),g.size===0){m(A);return}setTimeout(q0,10)}if(a0.get("KHR_parallel_shader_compile")!==null)q0();else setTimeout(q0,10)})};let CW=null;function g5(A){if(CW)CW(A)}function yX(){g8.stop()}function vX(){g8.start()}let g8=new E5;if(g8.setAnimationLoop(g5),typeof self<"u")g8.setContext(self);this.setAnimationLoop=function(A){CW=A,C0.setAnimationLoop(A),A===null?g8.stop():g8.start()},C0.addEventListener("sessionstart",yX),C0.addEventListener("sessionend",vX),this.render=function(A,f){if(f!==void 0&&f.isCamera!==!0){j0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(j!==null)j.renderStart(A,f);let u=C0.enabled===!0&&C0.isPresenting===!0,g=z!==null&&(x===null||u)&&z.begin(w,x);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(f.parent===null&&f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(C0.enabled===!0&&C0.isPresenting===!0&&(z===null||z.isCompositing()===!1)){if(C0.cameraAutoUpdate===!0)C0.updateCamera(f);f=C0.getCamera()}if(A.isScene===!0)A.onBeforeRender(w,A,f,x);if(_=H0.get(A,M.length),_.init(f),_.state.textureUnits=u0.getTextureUnits(),M.push(_),_0.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),f.isArrayCamera)Y0.setFromArrayCamera(f);else Z0.setFromProjectionMatrix(_0,wZ,f.reversedDepth);if(z0=this.localClippingEnabled,U0=c.init(this.clippingPlanes,z0),I=Q0.get(A,P.length),I.init(),P.push(I),this.info.render.frame++,C0.enabled===!0&&C0.isPresenting===!0){let T0=w.xr.getDepthSensingMesh();if(T0!==null)wW(T0,f,-1/0,w.sortObjects)}if(wW(A,f,0,w.sortObjects),I.finish(),j!==null)j.updateLights(_.state.lightsArray);if(w.sortObjects===!0)I.sort(B0,t0);if($J=C0.enabled===!1||C0.isPresenting===!1||C0.hasDepthSensing()===!1,$J)G0.addToRenderList(I,A);if(this.info.autoReset===!0)this.info.reset();if(U0===!0)c.beginShadows();let m=_.state.shadowsArray;if(a.render(m,A,f),U0===!0)c.endShadows();if((g&&z.hasRenderPass())===!1){let{opaque:T0,transmissive:F0}=I;if(_.setupLights(),f.isArrayCamera){let I0=f.cameras;if(F0.length>0)for(let p0=0,s0=I0.length;p0<s0;p0++){let XJ=I0[p0];bX(T0,F0,A,XJ)}if($J)G0.render(A);for(let p0=0,s0=I0.length;p0<s0;p0++){let XJ=I0[p0];fX(I,A,XJ,XJ.viewport)}}else{if(F0.length>0)bX(T0,F0,A,f);if($J)G0.render(A);fX(I,A,f)}}if(x!==null&&i===0)u0.updateMultisampleRenderTarget(x),u0.updateRenderTargetMipmap(x);if(g)z.end(w);if(A.isScene===!0)A.onAfterRender(w,A,f);if(N0.resetDefaultState(),W0=-1,s=null,M.pop(),M.length>0){if(_=M[M.length-1],u0.setTextureUnits(_.state.textureUnits),U0===!0)c.setGlobalState(w.clippingPlanes,_.state.camera)}else _=null;if(P.pop(),P.length>0)I=P[P.length-1];else I=null;if(j!==null)j.renderEnd()};function wW(A,f,u,g){if(A.visible===!1)return;if(A.layers.test(f.layers)){if(A.isGroup)u=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(f)}else if(A.isLight){if(_.pushLight(A),A.castShadow)_.pushShadow(A)}else if(A.isSprite){let T0=f.isArrayCamera?Y0:Z0;if(!A.frustumCulled||A.intersectsFrustum(T0)){if(g)v0.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_0);let F0=S.update(A),I0=A.material;if(I0.visible)I.push(A,F0,I0,u,v0.z,null,f)}}else if(A.isMesh||A.isLine||A.isPoints){let T0=f.isArrayCamera?Y0:Z0;if(!A.frustumCulled||A.intersectsFrustum(T0)){let F0=S.update(A),I0=A.material;if(g){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();v0.copy(A.boundingSphere.center)}else{if(F0.boundingSphere===null)F0.computeBoundingSphere();v0.copy(F0.boundingSphere.center)}v0.applyMatrix4(A.matrixWorld).applyMatrix4(_0)}if(Array.isArray(I0)){let p0=F0.groups;for(let s0=0,XJ=p0.length;s0<XJ;s0++){let y0=p0[s0],WJ=I0[y0.materialIndex];if(WJ&&WJ.visible)I.push(A,F0,WJ,u,v0.z,y0,f)}}else if(I0.visible)I.push(A,F0,I0,u,v0.z,null,f)}}}let q0=A.children;for(let T0=0,F0=q0.length;T0<F0;T0++)wW(q0[T0],f,u,g)}function fX(A,f,u,g){let{opaque:m,transmissive:q0,transparent:T0}=A;if(_.setupLightsView(u),U0===!0)c.setGlobalState(w.clippingPlanes,u);if(g)$0.viewport(t.copy(g));if(m.length>0)wQ(m,f,u);if(q0.length>0)wQ(q0,f,u);if(T0.length>0)wQ(T0,f,u);$0.buffers.depth.setTest(!0),$0.buffers.depth.setMask(!0),$0.buffers.color.setMask(!0),$0.setPolygonOffset(!1)}function bX(A,f,u,g){if((u.isScene===!0?u.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[g.id]===void 0){let y0=a0.has("EXT_color_buffer_half_float")||a0.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[g.id]=new tJ(1,1,{generateMipmaps:!0,type:y0?b9:M9,minFilter:X7,samples:Math.max(4,zJ.samples),stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:KJ.workingColorSpace})}let q0=_.state.transmissionRenderTarget[g.id],T0=g.viewport||t;q0.setSize(T0.z*w.transmissionResolutionScale,T0.w*w.transmissionResolutionScale);let F0=w.getRenderTarget(),I0=w.getActiveCubeFace(),p0=w.getActiveMipmapLevel();if(w.setRenderTarget(q0),w.getClearColor(e),X0=w.getClearAlpha(),X0<1)w.setClearColor(16777215,0.5);if(w.clear(),$J)G0.render(u);let s0=w.toneMapping;w.toneMapping=v9;let XJ=g.viewport;if(g.viewport!==void 0)g.viewport=void 0;if(_.setupLightsView(g),U0===!0)c.setGlobalState(w.clippingPlanes,g);if(wQ(A,u,g),u0.updateMultisampleRenderTarget(q0),u0.updateRenderTargetMipmap(q0),a0.has("WEBGL_multisampled_render_to_texture")===!1){let y0=!1;for(let WJ=0,IJ=f.length;WJ<IJ;WJ++){let MJ=f[WJ],{object:DJ,geometry:mJ,material:S0,group:oJ}=MJ;if(S0.side===y9&&DJ.layers.test(g.layers)){let EJ=S0.side;S0.side=rJ,S0.needsUpdate=!0,hX(DJ,u,g,mJ,S0,oJ),S0.side=EJ,S0.needsUpdate=!0,y0=!0}}if(y0===!0)u0.updateMultisampleRenderTarget(q0),u0.updateRenderTargetMipmap(q0)}if(w.setRenderTarget(F0,I0,p0),w.setClearColor(e,X0),XJ!==void 0)g.viewport=XJ;w.toneMapping=s0}function wQ(A,f,u){let g=f.isScene===!0?f.overrideMaterial:null;for(let m=0,q0=A.length;m<q0;m++){let T0=A[m],{object:F0,geometry:I0,group:p0}=T0,s0=T0.material;if(s0.allowOverride===!0&&g!==null)s0=g;if(F0.layers.test(u.layers))hX(F0,f,u,I0,s0,p0)}}function hX(A,f,u,g,m,q0){if(j!==null&&m.isNodeMaterial)j.setObject(A,m);if(A.onBeforeRender(w,f,u,g,m,q0),A.modelViewMatrix.multiplyMatrices(u.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),m.onBeforeRender(w,f,u,g,A,q0),m.transparent===!0&&m.side===y9&&m.forceSinglePass===!1)m.side=rJ,m.needsUpdate=!0,w.renderBufferDirect(u,f,g,m,A,q0),m.side=K7,m.needsUpdate=!0,w.renderBufferDirect(u,f,g,m,A,q0),m.side=y9;else w.renderBufferDirect(u,f,g,m,A,q0);A.onAfterRender(w,f,u,g,m,q0)}function xX(A){let f=0;for(let u of A)if(u.texture!==null)f++;return f}function O6(A,f,u){if(f.isScene!==!0)f=n0;let g=l0.get(A),m=_.state.lights,q0=_.state.shadowsArray,T0=m.state.version,F0=d.getParameters(A,m.state,q0,f,u,_.state.lightProbeGridArray),I0=d.getProgramCacheKey(F0),p0=g.programs;g.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?f.environment:null,g.fog=f.fog;let s0=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(g.envMap=RJ.get(A.envMap||g.environment,s0),g.envMapRotation=g.environment!==null&&A.envMap===null?f.environmentRotation:A.envMapRotation,p0===void 0)A.addEventListener("dispose",k0),p0=new Map,g.programs=p0,g.programVariants=new Map;let XJ=p0.get(I0);if(XJ!==void 0){if(g.currentProgram===XJ&&g.lightsStateVersion===T0)return pX(A,F0),XJ}else{if(F0.uniforms=d.getUniforms(A),j!==null&&A.isNodeMaterial)j.build(A,u,F0);A.onBeforeCompile(F0,w),XJ=d.acquireProgram(F0,I0),p0.set(I0,XJ),g.uniforms=F0.uniforms}let y0=g.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)y0.clippingPlanes=c.uniform;if(pX(A,F0),g.needsLights=d5(A),g.lightsStateVersion=T0,g.needsLights)y0.ambientLightColor.value=m.state.ambient,y0.sunLights.value=m.state.sun,y0.sunLightShadows.value=m.state.sunShadow,y0.directionalLights.value=m.state.directional,y0.directionalLightShadows.value=m.state.directionalShadow,y0.spotLights.value=m.state.spot,y0.spotLightShadows.value=m.state.spotShadow,y0.rectAreaLights.value=m.state.rectArea,y0.ltc_1.value=m.state.rectAreaLTC1,y0.ltc_2.value=m.state.rectAreaLTC2,y0.pointLights.value=m.state.point,y0.pointLightShadows.value=m.state.pointShadow,y0.hemisphereLights.value=m.state.hemi,y0.sunShadowMatrix.value=m.state.sunShadowMatrix,y0.sunShadowCascade.value=m.state.sunShadowCascade,y0.directionalShadowMatrix.value=m.state.directionalShadowMatrix,y0.spotLightMatrix.value=m.state.spotLightMatrix,y0.spotLightMap.value=m.state.spotLightMap,y0.pointShadowMatrix.value=m.state.pointShadowMatrix;return g.numLightProbeGrids=xX(_.state.lightProbeGridArray),g.currentProgram=XJ,g.uniformsList=null,XJ}function p5(A,f,u,g,m){let q0=l0.get(A),T0=q0.currentProgram.id+","+g+","+m,F0=q0.programVariants.get(T0);if(F0===void 0)F0=O6(A,f,u),q0.programVariants.set(T0,F0);else q0.currentProgram=F0,q0.uniformsList=null,q0.outputColorSpace=g,q0.toneMapping=m;return F0}function gX(A){if(A.uniformsList===null){let f=A.currentProgram.getUniforms();A.uniformsList=_Q.seqWithValue(f.seq,A.uniforms)}return A.uniformsList}function pX(A,f){let u=l0.get(A);u.outputColorSpace=f.outputColorSpace,u.batching=f.batching,u.batchingColor=f.batchingColor,u.instancing=f.instancing,u.instancingColor=f.instancingColor,u.instancingMorph=f.instancingMorph,u.skinning=f.skinning,u.morphTargets=f.morphTargets,u.morphNormals=f.morphNormals,u.morphColors=f.morphColors,u.morphTargetsCount=f.morphTargetsCount,u.numClippingPlanes=f.numClippingPlanes,u.numIntersection=f.numClipIntersection,u.vertexAlphas=f.vertexAlphas,u.vertexTangents=f.vertexTangents,u.toneMapping=f.toneMapping}function m5(A,f,u,g,m){if(f.isScene!==!0)f=n0;u0.resetTextureUnits();let q0=f.fog,T0=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?f.environment:null,F0=x===null?w.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:KJ.workingColorSpace,I0=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,p0=RJ.get(g.envMap||T0,I0),s0=g.vertexColors===!0&&!!u.attributes.color&&u.attributes.color.itemSize===4,XJ=!!u.attributes.tangent&&(!!g.normalMap||g.anisotropy>0),y0=!!u.morphAttributes.position,WJ=!!u.morphAttributes.normal,IJ=!!u.morphAttributes.color,MJ=v9;if(g.toneMapped){if(x===null||x.isXRRenderTarget===!0)MJ=w.toneMapping}let DJ=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,mJ=DJ!==void 0?DJ.length:0,S0=l0.get(g),oJ=_.state.lights;if(U0===!0){if(z0===!0||A!==s){let LJ=A===s&&g.id===W0;c.setState(g,A,LJ)}}let EJ=!1,p8=!1;if(g.version===S0.__version){if(S0.needsLights&&S0.lightsStateVersion!==oJ.state.version)EJ=!0;else if(m.isBatchedMesh&&S0.batching===!1)EJ=!0;else if(!m.isBatchedMesh&&S0.batching===!0)EJ=!0;else if(m.isBatchedMesh&&S0.batchingColor===!0&&m._colorsTexture===null)EJ=!0;else if(m.isBatchedMesh&&S0.batchingColor===!1&&m._colorsTexture!==null)EJ=!0;else if(m.isInstancedMesh&&S0.instancing===!1)EJ=!0;else if(!m.isInstancedMesh&&S0.instancing===!0)EJ=!0;else if(m.isSkinnedMesh&&S0.skinning===!1)EJ=!0;else if(!m.isSkinnedMesh&&S0.skinning===!0)EJ=!0;else if(m.isInstancedMesh&&S0.instancingColor===!0&&m.instanceColor===null)EJ=!0;else if(m.isInstancedMesh&&S0.instancingColor===!1&&m.instanceColor!==null)EJ=!0;else if(m.isInstancedMesh&&S0.instancingMorph===!0&&m.morphTexture===null)EJ=!0;else if(m.isInstancedMesh&&S0.instancingMorph===!1&&m.morphTexture!==null)EJ=!0;else if(S0.envMap!==p0)EJ=!0;else if(g.fog===!0&&S0.fog!==q0)EJ=!0;else if(S0.numClippingPlanes!==void 0&&(S0.numClippingPlanes!==c.numPlanes||S0.numIntersection!==c.numIntersection))EJ=!0;else if(S0.vertexAlphas!==s0)EJ=!0;else if(S0.vertexTangents!==XJ)EJ=!0;else if(S0.morphTargets!==y0)EJ=!0;else if(S0.morphNormals!==WJ)EJ=!0;else if(S0.morphColors!==IJ)EJ=!0;else if(S0.morphTargetsCount!==mJ)EJ=!0;else if(S0.numLightProbeGrids!==xX(_.state.lightProbeGridArray))EJ=!0;else if(S0.outputColorSpace!==F0||S0.toneMapping!==MJ)p8=!0}else EJ=!0,S0.__version=g.version;let lJ=S0.currentProgram;if(EJ===!0||p8===!0){if(lJ=p8===!0?p5(g,f,m,F0,MJ):O6(g,f,m),j&&g.isNodeMaterial)j.onUpdateProgram(g,lJ,S0)}let TQ=!1,R8=!1,m8=!1,UJ=lJ.getUniforms(),hJ=S0.uniforms;if($0.useProgram(lJ.program))TQ=!0,R8=!0,m8=!0;if(g.id!==W0)W0=g.id,R8=!0;if(TQ||s!==A){if($0.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();UJ.setValue(v,"projectionMatrix",A.projectionMatrix),UJ.setValue(v,"viewMatrix",A.matrixWorldInverse);let SJ=UJ.map.cameraPosition;if(SJ!==void 0)SJ.setValue(v,b0.setFromMatrixPosition(A.matrixWorld));if(zJ.logarithmicDepthBuffer)UJ.setValue(v,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(g.isMeshPhongMaterial||g.isMeshToonMaterial||g.isMeshLambertMaterial||g.isMeshBasicMaterial||g.isMeshStandardMaterial||g.isShaderMaterial)UJ.setValue(v,"isOrthographic",A.isOrthographicCamera===!0);if(s!==A)s=A,R8=!0,m8=!0}if(S0.needsLights){if(oJ.state.sunShadowMap.length>0)UJ.setValue(v,"sunShadowMap",oJ.state.sunShadowMap,u0);if(oJ.state.directionalShadowMap.length>0)UJ.setValue(v,"directionalShadowMap",oJ.state.directionalShadowMap,u0);if(oJ.state.spotShadowMap.length>0)UJ.setValue(v,"spotShadowMap",oJ.state.spotShadowMap,u0);if(oJ.state.pointShadowMap.length>0)UJ.setValue(v,"pointShadowMap",oJ.state.pointShadowMap,u0)}if(m.isSkinnedMesh){UJ.setOptional(v,m,"bindMatrix"),UJ.setOptional(v,m,"bindMatrixInverse");let LJ=m.skeleton;if(LJ){if(LJ.boneTexture===null)LJ.computeBoneTexture();UJ.setValue(v,"boneTexture",LJ.boneTexture,u0)}}if(m.isBatchedMesh){if(UJ.setOptional(v,m,"batchingTexture"),UJ.setValue(v,"batchingTexture",m._matricesTexture,u0),UJ.setOptional(v,m,"batchingIdTexture"),UJ.setValue(v,"batchingIdTexture",m._indirectTexture,u0),UJ.setOptional(v,m,"batchingColorTexture"),m._colorsTexture!==null)UJ.setValue(v,"batchingColorTexture",m._colorsTexture,u0)}let z9=u.morphAttributes;if(z9.position!==void 0||z9.normal!==void 0||z9.color!==void 0)g0.update(m,u,lJ);if(R8||S0.receiveShadow!==m.receiveShadow)S0.receiveShadow=m.receiveShadow,UJ.setValue(v,"receiveShadow",m.receiveShadow);if((g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial)&&g.envMap===null&&f.environment!==null)hJ.envMapIntensity.value=f.environmentIntensity;if(hJ.dfgLUT!==void 0)hJ.dfgLUT.value=wD();if(R8){if(UJ.setValue(v,"toneMappingExposure",w.toneMappingExposure),S0.needsLights)l5(hJ,m8);if(q0&&g.fog===!0)l.refreshFogUniforms(hJ,q0);if(l.refreshMaterialUniforms(hJ,g,x0,h0,_.state.transmissionRenderTarget[A.id]),S0.needsLights&&S0.numLightProbeGrids>0){let LJ=B,SJ=0;for(let p9 of _.state.lightProbeGridArray){if(p9.texture===null)continue;LJ.textures[SJ]=p9.texture,LJ.min[SJ]=p9.boundingBox.min,LJ.max[SJ]=p9.boundingBox.max,LJ.resolution[SJ]=p9.resolution,LJ.intensity[SJ]=p9.intensity,SJ++}for(let p9 in LJ)LJ[p9].length=SJ;hJ.probesSH.value=LJ.textures,hJ.probesMin.value=LJ.min,hJ.probesMax.value=LJ.max,hJ.probesResolution.value=LJ.resolution,hJ.probesIntensity.value=LJ.intensity}_Q.upload(v,gX(S0),hJ,u0)}if(g.isShaderMaterial&&g.uniformsNeedUpdate===!0)_Q.upload(v,gX(S0),hJ,u0),g.uniformsNeedUpdate=!1;if(g.isSpriteMaterial)UJ.setValue(v,"center",m.center);if(UJ.setValue(v,"modelViewMatrix",m.modelViewMatrix),UJ.setValue(v,"normalMatrix",m.normalMatrix),UJ.setValue(v,"modelMatrix",m.matrixWorld),g.uniformsGroups!==void 0){let LJ=g.uniformsGroups;for(let SJ=0,p9=LJ.length;SJ<p9;SJ++){let lX=LJ[SJ];L0.update(lX,lJ),L0.bind(lX,lJ)}}return lJ}function l5(A,f){A.ambientLightColor.needsUpdate=f,A.sunLights.needsUpdate=f,A.sunLightShadows.needsUpdate=f,A.directionalLights.needsUpdate=f,A.directionalLightShadows.needsUpdate=f,A.pointLights.needsUpdate=f,A.pointLightShadows.needsUpdate=f,A.spotLights.needsUpdate=f,A.spotLightShadows.needsUpdate=f,A.rectAreaLights.needsUpdate=f,A.hemisphereLights.needsUpdate=f}function d5(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return n},this.getActiveMipmapLevel=function(){return i},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(A,f,u){let g=l0.get(A);if(g.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,g.__autoAllocateDepthBuffer===!1)g.__useRenderToTexture=!1;l0.get(A.texture).__webglTexture=f,l0.get(A.depthTexture).__webglTexture=g.__autoAllocateDepthBuffer?void 0:u,g.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,f){let u=l0.get(A);u.__webglFramebuffer=f,u.__useDefaultFramebuffer=f===void 0},this.setRenderTarget=function(A,f=0,u=0){x=A,n=f,i=u;let g=null,m=!1,q0=!1;if(A){let F0=l0.get(A);if(F0.__useDefaultFramebuffer!==void 0){$0.bindFramebuffer(v.FRAMEBUFFER,F0.__webglFramebuffer),t.copy(A.viewport),P0.copy(A.scissor),R0=A.scissorTest,$0.viewport(t),$0.scissor(P0),$0.setScissorTest(R0),W0=-1;return}else if(F0.__webglFramebuffer===void 0)u0.setupRenderTarget(A);else if(F0.__hasExternalTextures)u0.rebindTextures(A,l0.get(A.texture).__webglTexture,l0.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let s0=A.depthTexture;if(F0.__boundDepthTexture!==s0){if(s0!==null&&l0.has(s0)&&(A.width!==s0.image.width||A.height!==s0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");u0.setupDepthRenderbuffer(A)}}let I0=A.texture;if(I0.isData3DTexture||I0.isDataArrayTexture||I0.isCompressedArrayTexture)q0=!0;let p0=l0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(p0[f]))g=p0[f][u];else g=p0[f];m=!0}else if(A.samples>0&&u0.useMultisampledRTT(A)===!1)g=l0.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(p0))g=p0[u];else g=p0;t.copy(A.viewport),P0.copy(A.scissor),R0=A.scissorTest}else t.copy(e0).multiplyScalar(x0).round(),P0.copy(m0).multiplyScalar(x0).round(),R0=r0;if(u!==0)g=p;if($0.bindFramebuffer(v.FRAMEBUFFER,g))$0.drawBuffers(A,g);if($0.viewport(t),$0.scissor(P0),$0.setScissorTest(R0),m){let F0=l0.get(A.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+f,F0.__webglTexture,u)}else if(q0){let F0=f;for(let I0=0;I0<A.textures.length;I0++){let p0=l0.get(A.textures[I0]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+I0,p0.__webglTexture,u,F0)}}else if(A!==null&&u!==0){let F0=l0.get(A.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,F0.__webglTexture,u)}W0=-1};function mX(A){let f=l0.get(A);if(f.__readFormat!==A.format||f.__readType!==A.type)f.__readFormat=A.format,f.__readType=A.type,f.__formatReadable=zJ.textureFormatReadable(A.format),f.__typeReadable=zJ.textureTypeReadable(A.type);return f}if(this.readRenderTargetPixels=function(A,f,u,g,m,q0,T0,F0=0){if(!(A&&A.isWebGLRenderTarget)){j0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let I0=l0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&T0!==void 0)I0=I0[T0];if(Array.isArray(I0))I0=I0[0];if(I0){let p0=$0.getBoundFramebuffer(v.READ_FRAMEBUFFER);$0.bindFramebuffer(v.READ_FRAMEBUFFER,I0);try{let s0=A.textures[F0],XJ=s0.format,y0=s0.type;if(A.textures.length>1)v.readBuffer(v.COLOR_ATTACHMENT0+F0);let WJ=mX(s0);if(WJ.__formatReadable===!1){j0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(WJ.__typeReadable===!1){j0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(f>=0&&f<=A.width-g&&(u>=0&&u<=A.height-m))v.readPixels(f,u,g,m,K0.convert(XJ),K0.convert(y0),q0)}finally{$0.bindFramebuffer(v.READ_FRAMEBUFFER,p0)}}},this.readRenderTargetPixelsAsync=async function(A,f,u,g,m,q0,T0,F0=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let I0=l0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&T0!==void 0)I0=I0[T0];if(Array.isArray(I0))I0=I0[0];if(I0)if(f>=0&&f<=A.width-g&&(u>=0&&u<=A.height-m)){let p0=$0.getBoundFramebuffer(v.READ_FRAMEBUFFER);$0.bindFramebuffer(v.READ_FRAMEBUFFER,I0);let s0=A.textures[F0],XJ=s0.format,y0=s0.type;if(A.textures.length>1)v.readBuffer(v.COLOR_ATTACHMENT0+F0);let WJ=mX(s0);if(WJ.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(WJ.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let IJ=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,IJ),v.bufferData(v.PIXEL_PACK_BUFFER,q0.byteLength,v.STREAM_READ),v.readPixels(f,u,g,m,K0.convert(XJ),K0.convert(y0),0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),$0.bindFramebuffer(v.READ_FRAMEBUFFER,p0);let MJ=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await _G(v,MJ,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,IJ),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,q0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),v.deleteBuffer(IJ),v.deleteSync(MJ),q0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,f=null,u=0){let g=Math.pow(2,-u),m=Math.floor(A.image.width*g),q0=Math.floor(A.image.height*g),T0=f!==null?f.x:0,F0=f!==null?f.y:0;u0.setTexture2D(A,0),$0.activeTexture(v.TEXTURE0),v.copyTexSubImage2D(v.TEXTURE_2D,u,0,0,T0,F0,m,q0),$0.unbindTexture()},this.copyTextureToTexture=function(A,f,u=null,g=null,m=0,q0=0){let T0,F0,I0,p0,s0,XJ,y0,WJ,IJ,MJ=A.isCompressedTexture?A.mipmaps[q0]:A.image;if(u!==null)T0=u.max.x-u.min.x,F0=u.max.y-u.min.y,I0=u.isBox3?u.max.z-u.min.z:1,p0=u.min.x,s0=u.min.y,XJ=u.isBox3?u.min.z:0;else{let UJ=Math.pow(2,-m);if(T0=Math.floor(A.width*UJ),F0=Math.floor(A.height*UJ),A.isDataArrayTexture)I0=MJ.depth;else if(A.isData3DTexture)I0=Math.floor(MJ.depth*UJ);else I0=1;p0=0,s0=0,XJ=0}if(g!==null)y0=g.x,WJ=g.y,IJ=g.z;else y0=0,WJ=0,IJ=0;let DJ=K0.convert(f.format),mJ=K0.convert(f.type),S0;if(f.isData3DTexture)u0.setTexture3D(f,0),S0=v.TEXTURE_3D;else if(f.isDataArrayTexture||f.isCompressedArrayTexture)u0.setTexture2DArray(f,0),S0=v.TEXTURE_2D_ARRAY;else u0.setTexture2D(f,0),S0=v.TEXTURE_2D;$0.activeTexture(v.TEXTURE0),$0.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,f.flipY),$0.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),$0.pixelStorei(v.UNPACK_ALIGNMENT,f.unpackAlignment);let oJ=$0.getParameter(v.UNPACK_ROW_LENGTH),EJ=$0.getParameter(v.UNPACK_IMAGE_HEIGHT),p8=$0.getParameter(v.UNPACK_SKIP_PIXELS),lJ=$0.getParameter(v.UNPACK_SKIP_ROWS),TQ=$0.getParameter(v.UNPACK_SKIP_IMAGES);$0.pixelStorei(v.UNPACK_ROW_LENGTH,MJ.width),$0.pixelStorei(v.UNPACK_IMAGE_HEIGHT,MJ.height),$0.pixelStorei(v.UNPACK_SKIP_PIXELS,p0),$0.pixelStorei(v.UNPACK_SKIP_ROWS,s0),$0.pixelStorei(v.UNPACK_SKIP_IMAGES,XJ);let R8=A.isDataArrayTexture||A.isData3DTexture,m8=f.isDataArrayTexture||f.isData3DTexture;if(A.isDepthTexture){let UJ=l0.get(A),hJ=l0.get(f),z9=l0.get(UJ.__renderTarget),LJ=l0.get(hJ.__renderTarget);$0.bindFramebuffer(v.READ_FRAMEBUFFER,z9.__webglFramebuffer),$0.bindFramebuffer(v.DRAW_FRAMEBUFFER,LJ.__webglFramebuffer);for(let SJ=0;SJ<I0;SJ++){if(R8)v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,l0.get(A).__webglTexture,m,XJ+SJ),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,l0.get(f).__webglTexture,q0,IJ+SJ);v.blitFramebuffer(p0,s0,p0+T0,s0+F0,y0,WJ,y0+T0,WJ+F0,v.DEPTH_BUFFER_BIT,v.NEAREST)}$0.bindFramebuffer(v.READ_FRAMEBUFFER,null),$0.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(m!==0||A.isRenderTargetTexture||l0.has(A)){let UJ=l0.get(A),hJ=l0.get(f);$0.bindFramebuffer(v.READ_FRAMEBUFFER,h),$0.bindFramebuffer(v.DRAW_FRAMEBUFFER,b);for(let z9=0;z9<I0;z9++){if(R8)v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,UJ.__webglTexture,m,XJ+z9);else v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,UJ.__webglTexture,m);if(m8)v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,hJ.__webglTexture,q0,IJ+z9);else v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,hJ.__webglTexture,q0);if(m!==0)v.blitFramebuffer(p0,s0,p0+T0,s0+F0,y0,WJ,y0+T0,WJ+F0,v.COLOR_BUFFER_BIT,v.NEAREST);else if(m8)v.copyTexSubImage3D(S0,q0,y0,WJ,IJ+z9,p0,s0,T0,F0);else v.copyTexSubImage2D(S0,q0,y0,WJ,p0,s0,T0,F0)}$0.bindFramebuffer(v.READ_FRAMEBUFFER,null),$0.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(m8)if(A.isDataTexture||A.isData3DTexture)v.texSubImage3D(S0,q0,y0,WJ,IJ,T0,F0,I0,DJ,mJ,MJ.data);else if(f.isCompressedArrayTexture)v.compressedTexSubImage3D(S0,q0,y0,WJ,IJ,MJ.width,MJ.height,I0,DJ,MJ.data);else v.texSubImage3D(S0,q0,y0,WJ,IJ,T0,F0,I0,DJ,mJ,MJ);else if(A.isDataTexture)v.texSubImage2D(v.TEXTURE_2D,q0,y0,WJ,T0,F0,DJ,mJ,MJ.data);else if(A.isCompressedTexture)v.compressedTexSubImage2D(v.TEXTURE_2D,q0,y0,WJ,MJ.width,MJ.height,DJ,MJ.data);else v.texSubImage2D(v.TEXTURE_2D,q0,y0,WJ,T0,F0,DJ,mJ,MJ);if($0.pixelStorei(v.UNPACK_ROW_LENGTH,oJ),$0.pixelStorei(v.UNPACK_IMAGE_HEIGHT,EJ),$0.pixelStorei(v.UNPACK_SKIP_PIXELS,p8),$0.pixelStorei(v.UNPACK_SKIP_ROWS,lJ),$0.pixelStorei(v.UNPACK_SKIP_IMAGES,TQ),q0===0&&f.generateMipmaps===!0&&f.mipmapsAutoUpdate===!0)v.generateMipmap(S0);$0.unbindTexture()},this.initRenderTarget=function(A){if(l0.get(A).__webglFramebuffer===void 0)u0.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)u0.setTextureCube(A,0);else if(A.isData3DTexture)u0.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)u0.setTexture2DArray(A,0);else u0.setTexture2D(A,0);$0.unbindTexture()},this.resetState=function(){n=0,i=0,x=null,$0.reset(),N0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wZ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=KJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=KJ._getUnpackColorSpace()}}var CQ=new C;function V9(J,Q,$,Z,W,K){let H=2*Math.PI*W/4,X=Math.max(K-2*W,0),Y=Math.PI/4;CQ.copy(Q),CQ[Z]=0,CQ.normalize();let U=0.5*H/(H+X),G=1-CQ.angleTo(J)/Y;if(Math.sign(CQ[$])===1)return G*U;else return X/(H+X)+U+U*(1-G)}class M8 extends k9{constructor(J=1,Q=1,$=1,Z=2,W=0.1){let K=Z*2+1;W=Math.min(J/2,Q/2,$/2,W);super(1,1,1,K,K,K);if(this.type="RoundedBoxGeometry",this.parameters={width:J,height:Q,depth:$,segments:Z,radius:W},K===1)return;let H=this.toNonIndexed();this.index=null,this.attributes.position=H.attributes.position,this.attributes.normal=H.attributes.normal,this.attributes.uv=H.attributes.uv;let X=new C,Y=new C,U=new C(J,Q,$).divideScalar(2).subScalar(W),G=this.attributes.position.array,E=this.attributes.normal.array,N=this.attributes.uv.array,q=G.length/6,F=new C,R=0.5/K;for(let D=0,O=0;D<G.length;D+=3,O+=2)switch(X.fromArray(G,D),Y.copy(X),Y.x-=Math.sign(Y.x)*R,Y.y-=Math.sign(Y.y)*R,Y.z-=Math.sign(Y.z)*R,Y.normalize(),G[D+0]=U.x*Math.sign(X.x)+Y.x*W,G[D+1]=U.y*Math.sign(X.y)+Y.y*W,G[D+2]=U.z*Math.sign(X.z)+Y.z*W,E[D+0]=Y.x,E[D+1]=Y.y,E[D+2]=Y.z,Math.floor(D/q)){case 0:F.set(1,0,0),N[O+0]=V9(F,Y,"z","y",W,$),N[O+1]=1-V9(F,Y,"y","z",W,Q);break;case 1:F.set(-1,0,0),N[O+0]=1-V9(F,Y,"z","y",W,$),N[O+1]=1-V9(F,Y,"y","z",W,Q);break;case 2:F.set(0,1,0),N[O+0]=1-V9(F,Y,"x","z",W,J),N[O+1]=V9(F,Y,"z","x",W,$);break;case 3:F.set(0,-1,0),N[O+0]=1-V9(F,Y,"x","z",W,J),N[O+1]=1-V9(F,Y,"z","x",W,$);break;case 4:F.set(0,0,1),N[O+0]=1-V9(F,Y,"x","y",W,J),N[O+1]=1-V9(F,Y,"y","x",W,Q);break;case 5:F.set(0,0,-1),N[O+0]=V9(F,Y,"x","y",W,J),N[O+1]=1-V9(F,Y,"y","x",W,Q);break}}static fromJSON(J){return new M8(J.width,J.height,J.depth,J.segments,J.radius)}}var f5=0.0017241379310344827,B9=(J)=>(945-J)*f5,r=(J)=>J*f5,J8=Math.PI*2,x8=(J,Q,$)=>{return $=Math.min(1,Math.max(0,($-J)/(Q-J))),$*$*(3-2*$)},b5=(J)=>{let Q=Math.PI/2,$=(J%Q+Q)%Q;return Math.min($,Q-$)},SX=0.206,jX=0.228,wX=(J)=>1-x8(SX,jX,b5(J)),j5=(()=>{let J=new Set;for(let Q=0;Q<=160;Q++)J.add(Q/160*J8);for(let Q=0;Q<=4;Q++)for(let $ of[-1,1])for(let Z=0;Z<=14;Z++){let W=Q*Math.PI/2+$*(SX-0.008+(jX-SX+0.016)*Z/14);if(W>0&&W<J8)J.add(W)}return[...J].sort((Q,$)=>Q-$)})(),PW=(J)=>Array.from({length:J+1},(Q,$)=>$/J*J8);function h8(J,Q=PW(128),$,Z){let W=[],K=[],H=[],X=[],Y=Q.length-1,U=(N,q)=>{let[F,R]=J[q];if($)[F,R]=$(N,q/(J.length-1),F,R);return[F,R]};for(let N=0;N<J.length;N++)for(let q of Q){let[F,R]=U(q,N),D=Z?Z(q,F,R):1;W.push(r(F)*Math.sin(q),B9(R),r(F)*Math.cos(q)),H.push(q*6/J8*2,R/190),X.push(D,D,D)}for(let N=0;N<J.length-1;N++)for(let q=0;q<Y;q++){let F=N*(Y+1)+q,R=F+Y+1;K.push(F,R,F+1,R,R+1,F+1)}let G=new o0;G.setAttribute("position",new A0(W,3)),G.setAttribute("uv",new A0(H,2)),G.setAttribute("color",new A0(X,3)),G.setIndex(K),G.computeVertexNormals();let E=G.attributes.normal;for(let N=0;N<J.length;N++){let q=N*(Y+1),F=q+Y,R=new C(E.getX(q)+E.getX(F),E.getY(q)+E.getY(F),E.getZ(q)+E.getZ(F)).normalize();E.setXYZ(q,R.x,R.y,R.z),E.setXYZ(F,R.x,R.y,R.z)}return G}function y5(J){let Q=document.createElement("canvas");Q.width=Q.height=256;let Z=Q.getContext("2d"),W=Z.createImageData(256,256),K=7,H=new Float32Array(65536);for(let Y=0;Y<65536;Y++)K=K*16807%2147483647,H[Y]=K/2147483647;for(let Y=0;Y<256;Y++)for(let U=0;U<256;U++){let G=0;for(let N=-1;N<=1;N++)for(let q=-1;q<=1;q++)G+=H[(Y+N+256)%256*256+(U+q+256)%256];G=G/9*255;let E=(Y*256+U)*4;W.data[E]=W.data[E+1]=W.data[E+2]=G,W.data[E+3]=255}Z.putImageData(W,0,0);let X=new f8(Q);return X.wrapS=X.wrapT=b6,X.repeat.set(J,J),X.anisotropy=8,X}function TD(){let J=document.createElement("canvas");J.width=J.height=256;let Q=J.getContext("2d"),$=Q.createRadialGradient(118,108,6,128,128,128);$.addColorStop(0,"#6f86a8"),$.addColorStop(0.35,"#33456a"),$.addColorStop(0.75,"#121a30"),$.addColorStop(1,"#05070d"),Q.fillStyle=$,Q.fillRect(0,0,256,256);let Z=new f8(J);return Z.colorSpace=i7,Z}function SD(){let J=document.createElement("canvas");J.width=512,J.height=128;let Q=J.getContext("2d");Q.fillStyle="#e4e6e8",Q.font="500 92px Arial,Helvetica,sans-serif",Q.textAlign="center",Q.fillText("IR LED",256,96);let $=new f8(J);return $.colorSpace=i7,$.anisotropy=8,$}function TX(J,{base:Q=0.05,edge:$=0.6,power:Z=3.2}={}){let W=new r9({transparent:!0,depthWrite:!1,roughness:0.03,metalness:0,...J});return W.userData.u={uB:{value:Q},uE:{value:$},uP:{value:Z}},W.onBeforeCompile=(K)=>{Object.assign(K.uniforms,W.userData.u),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
uniform float uB,uE,uP;`).replace("#include <opaque_fragment>","float fz=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),uP);float body=saturate(uB+uE*fz);vec3 sp=outgoingLight-totalDiffuse;float hi=saturate(max(sp.r,max(sp.g,sp.b)));float al=body+hi*(1.-body);gl_FragColor=vec4((totalDiffuse*body+sp)/max(al,.001),al);")},W}function h5({mount:J="none",color:Q="#c4c8ca",dark:$=null}={}){let Z=new K9,W={};Z.name="ptz";let K=(k,L=Z)=>{let S=new K9;return S.name=k,L.add(S),W[k]=S,S},H=(k,L,S,d=!0)=>{let l=new VJ(L,S);return l.castShadow=d,l.receiveShadow=!0,k.add(l),l},X=y5(5),Y=y5(3),U={shell:new r9({color:Q,roughness:0.46,clearcoat:0.22,clearcoatRoughness:0.32,bumpMap:X,bumpScale:0.35,vertexColors:!0,side:2}),black:new sJ({color:"#0b0c0d",roughness:0.62,bumpMap:Y,bumpScale:0.5,side:2}),head:new r9({color:"#15171a",roughness:0.36,clearcoat:0.35,clearcoatRoughness:0.22,side:2}),face:new r9({color:"#141517",roughness:0.5,envMapIntensity:0.7,bumpMap:Y,bumpScale:0.4}),pit:new sJ({color:"#030304",roughness:0.8,side:2}),gloss:new r9({color:"#050506",roughness:0.12,clearcoat:1,clearcoatRoughness:0.05}),rim:new sJ({color:"#1b1c1e",roughness:0.34,metalness:0.55,side:2}),steel:new sJ({color:"#b9bcbe",metalness:1,roughness:0.24}),dome:TX({color:"#17191c",roughness:0.025,envMapIntensity:1.5,ior:1.58,specularIntensity:1},{base:0.08,edge:0.62,power:4}),domeIn:TX({color:"#17191c",roughness:0.06,envMapIntensity:0.55,side:1},{base:0,edge:0.12,power:2}),glass:TX({color:"#0b1220",roughness:0.02,envMapIntensity:1.1,iridescence:0.7,iridescenceIOR:1.6,iridescenceThicknessMinimum:300,iridescenceThicknessMaximum:300},{base:0.06,edge:0.5,power:3}),ir:new sJ({color:"#040304",envMapIntensity:0.25,emissive:"#ff2a12",emissiveIntensity:0,roughness:0.25}),pcb:new sJ({color:"#12352a",roughness:0.6}),chip:new sJ({color:"#101112",roughness:0.35}),secure:new sJ({color:"#ffd60a",roughness:0.35,emissive:"#ffd60a",emissiveIntensity:0.15})};if($)for(let k of["head","face","pit","gloss","glass","black","ir","rim"])U[k].envMap=$;let G=K("housing"),E=[];for(let k=216;k<=520;k+=8)E.push([413+(k-216)*0.142,k]);H(G,h8([...[[0,109],[225,110],[250,112],[262,117],[269,126],[275,139],[282,153],[288,161],[296,165],[330,169],[372,177],[394,184],[405,192],[411,203]],...E],j5,(k,L,S,d)=>[S+(d>200?wX(k)*x8(196,262,d)*(3+(d-200)*0.055):0),d],(k,L,S)=>{let d=b5(k),l=S>210?1-0.3*Math.exp(-Math.pow((d-jX-0.008)/0.02,2))*x8(210,330,S):1,Q0=478+wX(k)*30;return l*(1-0.55*x8(Q0-22,Q0,S))*(1-0.16*Math.exp(-Math.pow((S-163)/7,2)))}),U.shell);let q=K("shield"),R=[[-16,10],[-9,2],[-3,0],[1,1],[4,4]].map((k)=>[k[0],k[1],0]);for(let k=1;k<=16;k++)R.push([0,0,k/16]);R.push([-3,5,1],[-10,6,1],[-22,0,1]),H(q,h8(R.map(()=>[0,0]),j5,(k,L)=>{let[S,d,l]=R[Math.round(L*(R.length-1))],Q0=478+wX(k)*30,H0=Q0+4+(624-Q0)*l;return[455+(H0-478)*0.825+S,H0+d-(l?0:4)]},(k,L,S)=>1-0.1*x8(560,628,S)),U.shell);let D=K("ring");H(D,h8([[430,560],[556,626],[568,631],[579,634],[581,637],[580,642],[575,645],[392,646],[388,648],[386,656],[380,663],[362,666],[330,666]],PW(160)),U.black);let O=new J6(new k9(r(5),r(7),r(14)),U.black,44),V=new c0,B=new jJ,I=new C(0,1,0),_=new C(1,1,1);for(let k=0;k<44;k++){let L=k/44*J8;O.setMatrixAt(k,V.compose(new C(r(566)*Math.sin(L),B9(629),r(566)*Math.cos(L)),B.setFromAxisAngle(I,L),_))}D.add(O);let P=K("board"),M=H(P,new U9(r(300),r(300),r(10),64),U.pcb);M.position.y=B9(420);let z=(k,L,S,d,l,Q0)=>{let H0=H(P,new M8(r(k),r(L),r(S),3,r(4)),Q0);return H0.position.set(r(d),B9(420-L/2-5),r(l)),H0};z(130,22,130,-60,40,U.chip),W.secureChip=z(64,24,64,110,90,U.secure);for(let[k,L,S]of[[50,90,-70],[50,160,-20],[36,-190,10],[36,-180,90],[60,-40,-150],[30,40,-160]])z(k,16,k*0.7,L,S,U.chip);let w=K("pan"),y=K("dome",w),j=(k,L,S)=>{let d=[];for(let Q0=0;Q0<=72;Q0++){let H0=-0.925+(Math.PI/2+0.925)*Q0/72;d.push([Math.max(0,k*Math.cos(H0)),945+k*Math.sin(H0)])}let l=H(y,h8(d),L,!1);return l.renderOrder=S,l.receiveShadow=!1,l.userData.dome=!0,l};j(446,U.domeIn,5),j(454,U.dome,6),H(y,h8([[356,667],[380,696],[402,731],[413,758],[416,770],[408,776],[372,778]],PW(128),(k,L,S,d)=>[S+6,d+(L>0.55?12*Math.cos(k):0)]),U.gloss,!1);let p=K("cheeks",w);for(let k of[-1,1]){let L=new K9;p.add(L);let S=Math.asin(0.4423963133640553),d=[new J0(0,r(183)),new J0(r(380),r(183)),new J0(r(386),r(184.5)),new J0(r(389),r(188))];for(let a=0;a<=48;a++){let G0=S+(Math.PI/2-S)*a/48;d.push(new J0(Math.max(0,r(434*Math.cos(G0))),r(434*Math.sin(G0))))}let l=H(L,new F8(d,128),U.head);l.rotation.z=k>0?-Math.PI/2:Math.PI/2;let Q0=new K9;Q0.position.set(k*r(418),r(30),r(-112)),Q0.lookAt(Q0.position.clone().multiplyScalar(2)),L.add(Q0),H(Q0,new a9(r(34),r(3),8,48),U.black,!1).position.z=0;let H0=H(Q0,new U9(r(29),r(30),r(8),48),U.face,!1);H0.rotation.x=Math.PI/2;let c=H(Q0,new M8(r(8),r(38),r(6),2,r(2)),U.pit,!1);c.position.z=r(4)}let h=K("tilt",w),b=U.head.clone();b.onBeforeCompile=(k)=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vL.z>0.&&length(vL.xy)<${r(172).toFixed(4)})discard;`)};let n=new U9(r(385),r(385),r(360),128,1,!1).rotateZ(Math.PI/2);H(h,n,b);let i=K("eye",h);i.position.z=r(352);let x=r(45),W0=(k)=>{let L=new i9;return L.absarc(0,0,k,0,J8),L},s=(k)=>{let L=new k,S=r(97),d=r(156),l=Math.asin(S/d);return L.absarc(0,0,d,-l,l),L.absarc(0,0,d,Math.PI-l,Math.PI+l),L.closePath(),L},t=W0(r(176));t.holes.push(s(S9));let P0=(k,L,S,d,l)=>{let Q0=new S9,H0=Math.cos(l),c=Math.sin(l);[[-S,-d],[S,-d],[S,d],[-S,d]].forEach(([a,G0],g0)=>Q0[g0?"lineTo":"moveTo"](r(k+a*H0-G0*c),r(L+a*c+G0*H0))),Q0.closePath(),t.holes.push(Q0)};for(let k=212;k<=328;k+=4.6){let L=k*Math.PI/180;if(Math.abs(Math.cos(L)*160)>118||Math.abs(Math.sin(L)*160)>118)P0(Math.cos(L)*160,Math.sin(L)*160,3.6,8.5,L-Math.PI/2)}for(let k=-8;k<=8;k++)P0(k*11.5,123,3.4,11,0);let R0=new E7(t,{depth:r(16),bevelEnabled:!0,bevelSize:r(1.3),bevelThickness:r(1.6),bevelSegments:2,curveSegments:72}),e=R0.attributes.uv;for(let k=0;k<e.count;k++)e.setXY(k,e.getX(k)*4,e.getY(k)*4);H(i,R0,U.face).position.z=x-r(18);let X0=H(i,new U9(r(177),r(177),r(70),128,1,!0),U.face);X0.rotation.x=Math.PI/2,X0.position.z=x-r(50);let w0=H(i,new a9(r(175),r(2.2),8,128),U.rim,!1);w0.position.z=x-r(2);let h0=H(i,new q7(r(112),r(174),96),U.pit,!1);h0.position.z=x-r(34),H(i,new M8(r(214),r(9),r(10),3,r(3)),U.face,!1).position.set(0,r(143),x+r(2)),H(i,new o9(r(62),r(15.5)),new sJ({map:SD(),transparent:!0,roughness:0.6}),!1).position.set(0,-r(128),x+r(1.2));for(let k of[-131,131])for(let L of[-42,0,42]){let S=H(i,new h9(r(10),24,12),U.ir,!1);S.position.set(r(k),r(L),x-r(33)),S.scale.z=0.3}let t0=K("lens",i);t0.position.z=x;let m0=H(t0,new F8([[116,24],[116,-2],[113,-5],[104,-5],[101,-8],[100,-20],[92,-21],[90,-24],[89,-36],[80,-38],[78,-42],[72,-62],[66,-63],[58,-84],[52,-85],[46,-104],[30,-106]].map(([k,L])=>new J0(r(k),r(L-22))),128),U.pit,!1);m0.rotation.x=Math.PI/2;let r0=(k,L,S=1.5,d=U.rim)=>{let l=H(t0,new a9(r(k),r(S),10,128),d,!1);return l.position.z=r(L),l};r0(114,-25,2.4),r0(101,-30,1.4),r0(90,-46,1.6),r0(79,-62,1.2),r0(67,-84,1.2),r0(53,-106,1);let Z0=(k,L,S,d)=>{let l=new h9(r(L),64,32,0,J8,0,Math.asin(k/L)).rotateX(Math.PI/2).translate(0,0,-r(L)),Q0=H(t0,l,d,!1);return Q0.position.z=r(S),Q0.receiveShadow=!1,Q0},Y0=U.glass.clone();Y0.onBeforeCompile=U.glass.onBeforeCompile,Y0.userData=U.glass.userData,Y0.iridescenceThicknessMinimum=Y0.iridescenceThicknessMaximum=430,Y0.envMapIntensity=0.7,Z0(56,90,-88,Y0).renderOrder=1,Z0(89,150,-30,U.glass).renderOrder=2;let U0=K("iris",t0);U0.position.z=r(-124);let z0=new sJ({color:"#0a0b0d",roughness:0.45,metalness:0.4}),_0=new i9;_0.absarc(0,0,r(50),0,J8);let b0=new S9;for(let k=0;k<9;k++)b0[k?"lineTo":"moveTo"](r(20)*Math.cos(k/9*J8),r(20)*Math.sin(k/9*J8));_0.holes.push(b0),H(U0,new F7(_0,48),z0,!1),U.pupil=new Y9({map:TD(),toneMapped:!1});let v0=H(U0,new N7(r(24),40),U.pupil,!1);v0.position.z=-r(3);let n0=K("top");for(let k of[-150,152])H(n0,new F8([[13,-20],[13,28],[15,30],[22,38],[22,48],[16,60],[0,61]].map(([S,d])=>new J0(r(S),r(d))),40),U.steel).position.set(r(k),B9(110),0);if(H(n0,new M8(r(94),r(50),r(76),3,r(4)),U.black).position.set(0,B9(68),-r(20)),H(n0,new M8(r(100),r(16),r(84),3,r(3)),U.black).position.set(0,B9(101),-r(20)),H(n0,new a9(r(15),r(4),10,32,Math.PI),U.steel).position.set(0,B9(30),-r(20)),H(n0,new M8(r(38),r(30),r(8),2,r(3)),U.steel).position.set(0,B9(32),-r(26)),H(n0,new U9(r(19),r(20),r(34),32),U.steel).position.set(r(92),B9(94),-r(10)),H(n0,new h9(r(13),24,16),U.steel).position.set(r(92),B9(68),-r(10)),J==="pendant"){n0.visible=!1;let k=K("mount");H(k,h8([[0,60],[150,60],[205,62],[224,68],[231,78],[232,92],[228,99],[216,101],[0,101]]),U.shell),H(k,h8([[208,98],[208,112]]),U.black),H(k,h8([[96,-3000],[96,40],[100,50],[116,58],[132,62]],PW(96),null,(L,S,d)=>1-0.3*x8(20,60,d)),U.shell,!1);for(let L of[0.6,2.7,4.8])H(k,new U9(r(9),r(9),r(8),24),U.steel).position.set(r(172)*Math.sin(L),B9(60),r(172)*Math.cos(L))}let $0={pan:0,tilt:0,tp:0,tt:0,vp:0,vt:0,ex:0,tex:0,ir:0,zoom:0,tz:0},HJ=new C,l0=(k)=>Math.max(-90,Math.min(20,k)),u0={group:Z,parts:W,materials:U,state:$0,setPanTilt(k,L,S=!1){if($0.tp=k,$0.tt=l0(L),S)$0.pan=k,$0.tilt=$0.tt,$0.vp=$0.vt=0,RJ()},lookAt(k,L=!1){Z.updateWorldMatrix(!0,!1),HJ.copy(k),Z.worldToLocal(HJ);let S=Y7.radToDeg(Math.atan2(HJ.x,HJ.z));while(S-$0.pan>180)S-=360;while(S-$0.pan<-180)S+=360;u0.setPanTilt(S,Y7.radToDeg(Math.atan2(HJ.y,Math.hypot(HJ.x,HJ.z))),L)},setExplode(k,L=!1){if($0.tex=k,L)$0.ex=k,RJ()},setIR(k){$0.ir=k,U.ir.emissiveIntensity=k*6},setZoom(k,L=!1){if($0.tz=k,L)$0.zoom=k,RJ()},lensPosition(k=new C){return i.updateWorldMatrix(!0,!1),k.set(0,0,r(110)).applyMatrix4(i.matrixWorld)},irisPosition(k=new C){return U0.updateWorldMatrix(!0,!1),k.setFromMatrixPosition(U0.matrixWorld)},aim(k=new C){return i.updateWorldMatrix(!0,!1),k.set(0,0,1).transformDirection(i.matrixWorld)},update(k){k=Math.min(k,0.05);let L=60,S=13;for(let[l,Q0,H0]of[["pan","tp","vp"],["tilt","tt","vt"]])$0[H0]+=(($0[Q0]-$0[l])*L-$0[H0]*S)*k,$0[l]+=$0[H0]*k;let d=1-Math.exp(-k*5);$0.ex+=($0.tex-$0.ex)*d,$0.zoom+=($0.tz-$0.zoom)*d,RJ()}};function RJ(){w.rotation.y=Y7.degToRad($0.pan),h.rotation.x=-Y7.degToRad($0.tilt),U0.scale.setScalar(1+$0.zoom*0.35);let k=$0.ex;if(G.position.y=1.25*k,n0.position.y=1.55*k,W.mount)W.mount.position.y=1.9*k;q.position.y=0.55*k,P.position.y=0.67*k,D.position.y=0.22*k,y.position.y=-1.05*k,p.children[0].position.x=-0.42*k,p.children[1].position.x=0.42*k,i.position.z=r(352)+0.55*k,t0.position.z=x+0.3*k}return RJ(),u0}function v5(J,{bounce:Q="#ffffff",wall:$="#8d9298",level:Z=1}={}){let W=new U7,K=new D0,H=new h9(20,48,32),X=H.attributes.position,Y=new Float32Array(X.count*3),U=new D0($),G=new D0(Q);for(let O=0;O<X.count;O++){let V=X.getY(O)/20;K.copy(U).multiplyScalar(0.35+0.5*x8(-0.1,0.9,V)),K.lerp(G,x8(0.05,-0.6,V)*0.62).toArray(Y,O*3)}H.setAttribute("color",new FJ(Y,3)),W.add(new VJ(H,new Y9({vertexColors:!0,side:1})));let E=document.createElement("canvas");E.width=E.height=128;let N=E.getContext("2d");N.filter="blur(7px)",N.fillStyle="#fff",N.fillRect(12,12,104,104);let q=new f8(E),F=(O,V,B,I)=>{let _=new VJ(new o9(O,V),new Y9({color:new D0(I,I,I),alphaMap:q,map:q,transparent:!0,side:2,toneMapped:!1}));_.position.set(...B),_.lookAt(0,0,0),W.add(_)};F(9,11,[-11,6,8],9*Z),F(3,13,[13,2,4],8*Z),F(12,8,[0,14,2],5*Z),F(2,9,[-13,1,-7],7*Z),F(5,3,[5,5,13],2.2*Z);let R=new D7(J),D=R.fromScene(W,0,0.1,100,{size:512}).texture;return R.dispose(),D}function x5(J,{fov:Q=28,pcf:$=5,background:Z=null,exposure:W=1,env:K=0.82,shadows:H=!0,bounce:X,wall:Y,level:U}={}){let G=new AW({canvas:J,antialias:!0,alpha:Z===null,powerPreference:"high-performance"});G.toneMapping=u7,G.toneMappingExposure=W,G.shadowMap.enabled=H,G.shadowMap.type=P8;let E=new U7;if(Z!==null)E.background=new D0(Z);E.environment=v5(G,{bounce:X,wall:Y,level:U}),E.environmentIntensity=K;let N=X?v5(G,{bounce:new D0(X).multiplyScalar(0.22),wall:Y,level:U}):null,q=new TJ(Q,1,0.1,200);q.position.set(0,0,6.5);let F=new N6("#fff",1.35);F.position.set(-4,6,5),F.castShadow=H,F.shadow.mapSize.set(2048,2048),F.shadow.radius=$,F.shadow.bias=-0.0004,F.shadow.normalBias=0.012,Object.assign(F.shadow.camera,{left:-2,right:2,top:2,bottom:-2}),E.add(F);let R=()=>{let D=J.clientWidth||innerWidth,O=J.clientHeight||innerHeight;G.setPixelRatio(Math.min(devicePixelRatio,2)),G.setSize(D,O,!1),q.aspect=D/O,q.updateProjectionMatrix()};return R(),addEventListener("resize",R),{dark:N,renderer:G,scene:E,camera:q,key:F,fit:R,render:()=>G.render(E,q)}}globalThis.THREE=_W;globalThis.PTZ={create:h5,stage:x5};})();
