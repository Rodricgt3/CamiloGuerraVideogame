(async function(){
stage(12,'DESCARGANDO EL MODELO Y EL CIELO');async function get(url){if(url.split("?")[0].endsWith(".glb"))return flota.get(url);const res=await fetch(url);if(!res.ok)throw Error(url);return res.arrayBuffer()}
let active='porsche',audi=false;
try{const saved=localStorage.getItem('cgVehicle');if(Object.hasOwn(lineup,saved))active=saved}catch{}
let spec=lineup[active];
let [glb,h]=await Promise.all([get(spec.file).catch(e=>{if(active==='porsche')throw e;active='porsche';spec=lineup[active];return get(spec.file)}),get('./sky.hdr')]);
stage(46,'PREPARANDO EL CIRCUITO');await new Promise(r=>setTimeout(r,30));let hdr=new Uint8Array(h);h=null;
const GLTFLoader=(()=>{const {
	AnimationClip,
	Bone,
	Box3,
	BufferAttribute,
	BufferGeometry,
	ClampToEdgeWrapping,
	Color,
	ColorManagement,
	DirectionalLight,
	DoubleSide,
	FileLoader,
	FrontSide,
	Group,
	ImageBitmapLoader,
	InstancedMesh,
	InterleavedBuffer,
	InterleavedBufferAttribute,
	Interpolant,
	InterpolateDiscrete,
	InterpolateLinear,
	Line,
	LineBasicMaterial,
	LineLoop,
	LineSegments,
	LinearFilter,
	LinearMipmapLinearFilter,
	LinearMipmapNearestFilter,
	LinearSRGBColorSpace,
	Loader,
	LoaderUtils,
	Material,
	MathUtils,
	Matrix4,
	Mesh,
	MeshBasicMaterial,
	MeshPhysicalMaterial,
	MeshStandardMaterial,
	MirroredRepeatWrapping,
	NearestFilter,
	NearestMipmapLinearFilter,
	NearestMipmapNearestFilter,
	NumberKeyframeTrack,
	Object3D,
	OrthographicCamera,
	PerspectiveCamera,
	PointLight,
	Points,
	PointsMaterial,
	PropertyBinding,
	Quaternion,
	QuaternionKeyframeTrack,
	RepeatWrapping,
	Skeleton,
	SkinnedMesh,
	Sphere,
	SpotLight,
	Texture,
	TextureLoader,
	TriangleFanDrawMode,
	TriangleStripDrawMode,
	Vector2,
	Vector3,
	VectorKeyframeTrack,
	SRGBColorSpace,
	InstancedBufferAttribute
}=THREE;


class GLTFLoader extends Loader {

	constructor( manager ) {

		super( manager );

		this.dracoLoader = null;
		this.ktx2Loader = null;
		this.meshoptDecoder = null;

		this.pluginCallbacks = [];

		this.register( function ( parser ) {

			return new GLTFMaterialsClearcoatExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFTextureBasisUExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFTextureWebPExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFTextureAVIFExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsSheenExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsTransmissionExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsVolumeExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsIorExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsEmissiveStrengthExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsSpecularExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsIridescenceExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsAnisotropyExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsBumpExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFLightsExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMeshoptCompression( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMeshGpuInstancing( parser );

		} );

	}

	load( url, onLoad, onProgress, onError ) {

		const scope = this;

		let resourcePath;

		if ( this.resourcePath !== '' ) {

			resourcePath = this.resourcePath;

		} else if ( this.path !== '' ) {

			// If a base path is set, resources will be relative paths from that plus the relative path of the gltf file
			// Example  path = 'https://my-cnd-server.com/', url = 'assets/models/model.gltf'
			// resourcePath = 'https://my-cnd-server.com/assets/models/'
			// referenced resource 'model.bin' will be loaded from 'https://my-cnd-server.com/assets/models/model.bin'
			// referenced resource '../textures/texture.png' will be loaded from 'https://my-cnd-server.com/assets/textures/texture.png'
			const relativeUrl = LoaderUtils.extractUrlBase( url );
			resourcePath = LoaderUtils.resolveURL( relativeUrl, this.path );

		} else {

			resourcePath = LoaderUtils.extractUrlBase( url );

		}

		// Tells the LoadingManager to track an extra item, which resolves after
		// the model is fully loaded. This means the count of items loaded will
		// be incorrect, but ensures manager.onLoad() does not fire early.
		this.manager.itemStart( url );

		const _onError = function ( e ) {

			if ( onError ) {

				onError( e );

			} else {

				console.error( e );

			}

			scope.manager.itemError( url );
			scope.manager.itemEnd( url );

		};

		const loader = new FileLoader( this.manager );

		loader.setPath( this.path );
		loader.setResponseType( 'arraybuffer' );
		loader.setRequestHeader( this.requestHeader );
		loader.setWithCredentials( this.withCredentials );

		loader.load( url, function ( data ) {

			try {

				scope.parse( data, resourcePath, function ( gltf ) {

					onLoad( gltf );

					scope.manager.itemEnd( url );

				}, _onError );

			} catch ( e ) {

				_onError( e );

			}

		}, onProgress, _onError );

	}

	setDRACOLoader( dracoLoader ) {

		this.dracoLoader = dracoLoader;
		return this;

	}

	setDDSLoader() {

		throw new Error(

			'THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".'

		);

	}

	setKTX2Loader( ktx2Loader ) {

		this.ktx2Loader = ktx2Loader;
		return this;

	}

	setMeshoptDecoder( meshoptDecoder ) {

		this.meshoptDecoder = meshoptDecoder;
		return this;

	}

	register( callback ) {

		if ( this.pluginCallbacks.indexOf( callback ) === - 1 ) {

			this.pluginCallbacks.push( callback );

		}

		return this;

	}

	unregister( callback ) {

		if ( this.pluginCallbacks.indexOf( callback ) !== - 1 ) {

			this.pluginCallbacks.splice( this.pluginCallbacks.indexOf( callback ), 1 );

		}

		return this;

	}

	parse( data, path, onLoad, onError ) {

		let json;
		const extensions = {};
		const plugins = {};
		const textDecoder = new TextDecoder();

		if ( typeof data === 'string' ) {

			json = JSON.parse( data );

		} else if ( data instanceof ArrayBuffer ) {

			const magic = textDecoder.decode( new Uint8Array( data, 0, 4 ) );

			if ( magic === BINARY_EXTENSION_HEADER_MAGIC ) {

				try {

					extensions[ EXTENSIONS.KHR_BINARY_GLTF ] = new GLTFBinaryExtension( data );

				} catch ( error ) {

					if ( onError ) onError( error );
					return;

				}

				json = JSON.parse( extensions[ EXTENSIONS.KHR_BINARY_GLTF ].content );

			} else {

				json = JSON.parse( textDecoder.decode( data ) );

			}

		} else {

			json = data;

		}

		if ( json.asset === undefined || json.asset.version[ 0 ] < 2 ) {

			if ( onError ) onError( new Error( 'THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.' ) );
			return;

		}

		const parser = new GLTFParser( json, {

			path: path || this.resourcePath || '',
			crossOrigin: this.crossOrigin,
			requestHeader: this.requestHeader,
			manager: this.manager,
			ktx2Loader: this.ktx2Loader,
			meshoptDecoder: this.meshoptDecoder

		} );

		parser.fileLoader.setRequestHeader( this.requestHeader );

		for ( let i = 0; i < this.pluginCallbacks.length; i ++ ) {

			const plugin = this.pluginCallbacks[ i ]( parser );

			if ( ! plugin.name ) console.error( 'THREE.GLTFLoader: Invalid plugin found: missing name' );

			plugins[ plugin.name ] = plugin;

			// Workaround to avoid determining as unknown extension
			// in addUnknownExtensionsToUserData().
			// Remove this workaround if we move all the existing
			// extension handlers to plugin system
			extensions[ plugin.name ] = true;

		}

		if ( json.extensionsUsed ) {

			for ( let i = 0; i < json.extensionsUsed.length; ++ i ) {

				const extensionName = json.extensionsUsed[ i ];
				const extensionsRequired = json.extensionsRequired || [];

				switch ( extensionName ) {

					case EXTENSIONS.KHR_MATERIALS_UNLIT:
						extensions[ extensionName ] = new GLTFMaterialsUnlitExtension();
						break;

					case EXTENSIONS.KHR_DRACO_MESH_COMPRESSION:
						extensions[ extensionName ] = new GLTFDracoMeshCompressionExtension( json, this.dracoLoader );
						break;

					case EXTENSIONS.KHR_TEXTURE_TRANSFORM:
						extensions[ extensionName ] = new GLTFTextureTransformExtension();
						break;

					case EXTENSIONS.KHR_MESH_QUANTIZATION:
						extensions[ extensionName ] = new GLTFMeshQuantizationExtension();
						break;

					default:

						if ( extensionsRequired.indexOf( extensionName ) >= 0 && plugins[ extensionName ] === undefined ) {

							console.warn( 'THREE.GLTFLoader: Unknown extension "' + extensionName + '".' );

						}

				}

			}

		}

		parser.setExtensions( extensions );
		parser.setPlugins( plugins );
		parser.parse( onLoad, onError );

	}

	parseAsync( data, path ) {

		const scope = this;

		return new Promise( function ( resolve, reject ) {

			scope.parse( data, path, resolve, reject );

		} );

	}

}

/* GLTFREGISTRY */

function GLTFRegistry() {

	let objects = {};

	return	{

		get: function ( key ) {

			return objects[ key ];

		},

		add: function ( key, object ) {

			objects[ key ] = object;

		},

		remove: function ( key ) {

			delete objects[ key ];

		},

		removeAll: function () {

			objects = {};

		}

	};

}

/*********************************/
/********** EXTENSIONS ***********/
/*********************************/

const EXTENSIONS = {
	KHR_BINARY_GLTF: 'KHR_binary_glTF',
	KHR_DRACO_MESH_COMPRESSION: 'KHR_draco_mesh_compression',
	KHR_LIGHTS_PUNCTUAL: 'KHR_lights_punctual',
	KHR_MATERIALS_CLEARCOAT: 'KHR_materials_clearcoat',
	KHR_MATERIALS_IOR: 'KHR_materials_ior',
	KHR_MATERIALS_SHEEN: 'KHR_materials_sheen',
	KHR_MATERIALS_SPECULAR: 'KHR_materials_specular',
	KHR_MATERIALS_TRANSMISSION: 'KHR_materials_transmission',
	KHR_MATERIALS_IRIDESCENCE: 'KHR_materials_iridescence',
	KHR_MATERIALS_ANISOTROPY: 'KHR_materials_anisotropy',
	KHR_MATERIALS_UNLIT: 'KHR_materials_unlit',
	KHR_MATERIALS_VOLUME: 'KHR_materials_volume',
	KHR_TEXTURE_BASISU: 'KHR_texture_basisu',
	KHR_TEXTURE_TRANSFORM: 'KHR_texture_transform',
	KHR_MESH_QUANTIZATION: 'KHR_mesh_quantization',
	KHR_MATERIALS_EMISSIVE_STRENGTH: 'KHR_materials_emissive_strength',
	EXT_MATERIALS_BUMP: 'EXT_materials_bump',
	EXT_TEXTURE_WEBP: 'EXT_texture_webp',
	EXT_TEXTURE_AVIF: 'EXT_texture_avif',
	EXT_MESHOPT_COMPRESSION: 'EXT_meshopt_compression',
	EXT_MESH_GPU_INSTANCING: 'EXT_mesh_gpu_instancing'
};

/**
 * Punctual Lights Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_lights_punctual
 */
class GLTFLightsExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_LIGHTS_PUNCTUAL;

		// Object3D instance caches
		this.cache = { refs: {}, uses: {} };

	}

	_markDefs() {

		const parser = this.parser;
		const nodeDefs = this.parser.json.nodes || [];

		for ( let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex ++ ) {

			const nodeDef = nodeDefs[ nodeIndex ];

			if ( nodeDef.extensions
					&& nodeDef.extensions[ this.name ]
					&& nodeDef.extensions[ this.name ].light !== undefined ) {

				parser._addNodeRef( this.cache, nodeDef.extensions[ this.name ].light );

			}

		}

	}

	_loadLight( lightIndex ) {

		const parser = this.parser;
		const cacheKey = 'light:' + lightIndex;
		let dependency = parser.cache.get( cacheKey );

		if ( dependency ) return dependency;

		const json = parser.json;
		const extensions = ( json.extensions && json.extensions[ this.name ] ) || {};
		const lightDefs = extensions.lights || [];
		const lightDef = lightDefs[ lightIndex ];
		let lightNode;

		const color = new Color( 0xffffff );

		if ( lightDef.color !== undefined ) color.setRGB( lightDef.color[ 0 ], lightDef.color[ 1 ], lightDef.color[ 2 ], LinearSRGBColorSpace );

		const range = lightDef.range !== undefined ? lightDef.range : 0;

		switch ( lightDef.type ) {

			case 'directional':
				lightNode = new DirectionalLight( color );
				lightNode.target.position.set( 0, 0, - 1 );
				lightNode.add( lightNode.target );
				break;

			case 'point':
				lightNode = new PointLight( color );
				lightNode.distance = range;
				break;

			case 'spot':
				lightNode = new SpotLight( color );
				lightNode.distance = range;
				// Handle spotlight properties.
				lightDef.spot = lightDef.spot || {};
				lightDef.spot.innerConeAngle = lightDef.spot.innerConeAngle !== undefined ? lightDef.spot.innerConeAngle : 0;
				lightDef.spot.outerConeAngle = lightDef.spot.outerConeAngle !== undefined ? lightDef.spot.outerConeAngle : Math.PI / 4.0;
				lightNode.angle = lightDef.spot.outerConeAngle;
				lightNode.penumbra = 1.0 - lightDef.spot.innerConeAngle / lightDef.spot.outerConeAngle;
				lightNode.target.position.set( 0, 0, - 1 );
				lightNode.add( lightNode.target );
				break;

			default:
				throw new Error( 'THREE.GLTFLoader: Unexpected light type: ' + lightDef.type );

		}

		// Some lights (e.g. spot) default to a position other than the origin. Reset the position
		// here, because node-level parsing will only override position if explicitly specified.
		lightNode.position.set( 0, 0, 0 );

		lightNode.decay = 2;

		assignExtrasToUserData( lightNode, lightDef );

		if ( lightDef.intensity !== undefined ) lightNode.intensity = lightDef.intensity;

		lightNode.name = parser.createUniqueName( lightDef.name || ( 'light_' + lightIndex ) );

		dependency = Promise.resolve( lightNode );

		parser.cache.add( cacheKey, dependency );

		return dependency;

	}

	getDependency( type, index ) {

		if ( type !== 'light' ) return;

		return this._loadLight( index );

	}

	createNodeAttachment( nodeIndex ) {

		const self = this;
		const parser = this.parser;
		const json = parser.json;
		const nodeDef = json.nodes[ nodeIndex ];
		const lightDef = ( nodeDef.extensions && nodeDef.extensions[ this.name ] ) || {};
		const lightIndex = lightDef.light;

		if ( lightIndex === undefined ) return null;

		return this._loadLight( lightIndex ).then( function ( light ) {

			return parser._getNodeRef( self.cache, lightIndex, light );

		} );

	}

}

/**
 * Unlit Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_unlit
 */
class GLTFMaterialsUnlitExtension {

	constructor() {

		this.name = EXTENSIONS.KHR_MATERIALS_UNLIT;

	}

	getMaterialType() {

		return MeshBasicMaterial;

	}

	extendParams( materialParams, materialDef, parser ) {

		const pending = [];

		materialParams.color = new Color( 1.0, 1.0, 1.0 );
		materialParams.opacity = 1.0;

		const metallicRoughness = materialDef.pbrMetallicRoughness;

		if ( metallicRoughness ) {

			if ( Array.isArray( metallicRoughness.baseColorFactor ) ) {

				const array = metallicRoughness.baseColorFactor;

				materialParams.color.setRGB( array[ 0 ], array[ 1 ], array[ 2 ], LinearSRGBColorSpace );
				materialParams.opacity = array[ 3 ];

			}

			if ( metallicRoughness.baseColorTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'map', metallicRoughness.baseColorTexture, SRGBColorSpace ) );

			}

		}

		return Promise.all( pending );

	}

}

/**
 * Materials Emissive Strength Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/blob/5768b3ce0ef32bc39cdf1bef10b948586635ead3/extensions/2.0/Khronos/KHR_materials_emissive_strength/README.md
 */
class GLTFMaterialsEmissiveStrengthExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_EMISSIVE_STRENGTH;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const emissiveStrength = materialDef.extensions[ this.name ].emissiveStrength;

		if ( emissiveStrength !== undefined ) {

			materialParams.emissiveIntensity = emissiveStrength;

		}

		return Promise.resolve();

	}

}

/**
 * Clearcoat Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_clearcoat
 */
class GLTFMaterialsClearcoatExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_CLEARCOAT;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		if ( extension.clearcoatFactor !== undefined ) {

			materialParams.clearcoat = extension.clearcoatFactor;

		}

		if ( extension.clearcoatTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'clearcoatMap', extension.clearcoatTexture ) );

		}

		if ( extension.clearcoatRoughnessFactor !== undefined ) {

			materialParams.clearcoatRoughness = extension.clearcoatRoughnessFactor;

		}

		if ( extension.clearcoatRoughnessTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'clearcoatRoughnessMap', extension.clearcoatRoughnessTexture ) );

		}

		if ( extension.clearcoatNormalTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'clearcoatNormalMap', extension.clearcoatNormalTexture ) );

			if ( extension.clearcoatNormalTexture.scale !== undefined ) {

				const scale = extension.clearcoatNormalTexture.scale;

				materialParams.clearcoatNormalScale = new Vector2( scale, scale );

			}

		}

		return Promise.all( pending );

	}

}

/**
 * Iridescence Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_iridescence
 */
class GLTFMaterialsIridescenceExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_IRIDESCENCE;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		if ( extension.iridescenceFactor !== undefined ) {

			materialParams.iridescence = extension.iridescenceFactor;

		}

		if ( extension.iridescenceTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'iridescenceMap', extension.iridescenceTexture ) );

		}

		if ( extension.iridescenceIor !== undefined ) {

			materialParams.iridescenceIOR = extension.iridescenceIor;

		}

		if ( materialParams.iridescenceThicknessRange === undefined ) {

			materialParams.iridescenceThicknessRange = [ 100, 400 ];

		}

		if ( extension.iridescenceThicknessMinimum !== undefined ) {

			materialParams.iridescenceThicknessRange[ 0 ] = extension.iridescenceThicknessMinimum;

		}

		if ( extension.iridescenceThicknessMaximum !== undefined ) {

			materialParams.iridescenceThicknessRange[ 1 ] = extension.iridescenceThicknessMaximum;

		}

		if ( extension.iridescenceThicknessTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'iridescenceThicknessMap', extension.iridescenceThicknessTexture ) );

		}

		return Promise.all( pending );

	}

}

/**
 * Sheen Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_materials_sheen
 */
class GLTFMaterialsSheenExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_SHEEN;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		materialParams.sheenColor = new Color( 0, 0, 0 );
		materialParams.sheenRoughness = 0;
		materialParams.sheen = 1;

		const extension = materialDef.extensions[ this.name ];

		if ( extension.sheenColorFactor !== undefined ) {

			const colorFactor = extension.sheenColorFactor;
			materialParams.sheenColor.setRGB( colorFactor[ 0 ], colorFactor[ 1 ], colorFactor[ 2 ], LinearSRGBColorSpace );

		}

		if ( extension.sheenRoughnessFactor !== undefined ) {

			materialParams.sheenRoughness = extension.sheenRoughnessFactor;

		}

		if ( extension.sheenColorTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'sheenColorMap', extension.sheenColorTexture, SRGBColorSpace ) );

		}

		if ( extension.sheenRoughnessTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'sheenRoughnessMap', extension.sheenRoughnessTexture ) );

		}

		return Promise.all( pending );

	}

}

/**
 * Transmission Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_transmission
 * Draft: https://github.com/KhronosGroup/glTF/pull/1698
 */
class GLTFMaterialsTransmissionExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_TRANSMISSION;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		if ( extension.transmissionFactor !== undefined ) {

			materialParams.transmission = extension.transmissionFactor;

		}

		if ( extension.transmissionTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'transmissionMap', extension.transmissionTexture ) );

		}

		return Promise.all( pending );

	}

}

/**
 * Materials Volume Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_volume
 */
class GLTFMaterialsVolumeExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_VOLUME;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		materialParams.thickness = extension.thicknessFactor !== undefined ? extension.thicknessFactor : 0;

		if ( extension.thicknessTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'thicknessMap', extension.thicknessTexture ) );

		}

		materialParams.attenuationDistance = extension.attenuationDistance || Infinity;

		const colorArray = extension.attenuationColor || [ 1, 1, 1 ];
		materialParams.attenuationColor = new Color().setRGB( colorArray[ 0 ], colorArray[ 1 ], colorArray[ 2 ], LinearSRGBColorSpace );

		return Promise.all( pending );

	}

}

/**
 * Materials ior Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_ior
 */
class GLTFMaterialsIorExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_IOR;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const extension = materialDef.extensions[ this.name ];

		materialParams.ior = extension.ior !== undefined ? extension.ior : 1.5;

		return Promise.resolve();

	}

}

/**
 * Materials specular Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_specular
 */
class GLTFMaterialsSpecularExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_SPECULAR;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		materialParams.specularIntensity = extension.specularFactor !== undefined ? extension.specularFactor : 1.0;

		if ( extension.specularTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'specularIntensityMap', extension.specularTexture ) );

		}

		const colorArray = extension.specularColorFactor || [ 1, 1, 1 ];
		materialParams.specularColor = new Color().setRGB( colorArray[ 0 ], colorArray[ 1 ], colorArray[ 2 ], LinearSRGBColorSpace );

		if ( extension.specularColorTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'specularColorMap', extension.specularColorTexture, SRGBColorSpace ) );

		}

		return Promise.all( pending );

	}

}


/**
 * Materials bump Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/EXT_materials_bump
 */
class GLTFMaterialsBumpExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.EXT_MATERIALS_BUMP;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		materialParams.bumpScale = extension.bumpFactor !== undefined ? extension.bumpFactor : 1.0;

		if ( extension.bumpTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'bumpMap', extension.bumpTexture ) );

		}

		return Promise.all( pending );

	}

}

/**
 * Materials anisotropy Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_anisotropy
 */
class GLTFMaterialsAnisotropyExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_ANISOTROPY;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		if ( extension.anisotropyStrength !== undefined ) {

			materialParams.anisotropy = extension.anisotropyStrength;

		}

		if ( extension.anisotropyRotation !== undefined ) {

			materialParams.anisotropyRotation = extension.anisotropyRotation;

		}

		if ( extension.anisotropyTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'anisotropyMap', extension.anisotropyTexture ) );

		}

		return Promise.all( pending );

	}

}

/**
 * BasisU Texture Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_texture_basisu
 */
class GLTFTextureBasisUExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_TEXTURE_BASISU;

	}

	loadTexture( textureIndex ) {

		const parser = this.parser;
		const json = parser.json;

		const textureDef = json.textures[ textureIndex ];

		if ( ! textureDef.extensions || ! textureDef.extensions[ this.name ] ) {

			return null;

		}

		const extension = textureDef.extensions[ this.name ];
		const loader = parser.options.ktx2Loader;

		if ( ! loader ) {

			if ( json.extensionsRequired && json.extensionsRequired.indexOf( this.name ) >= 0 ) {

				throw new Error( 'THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures' );

			} else {

				// Assumes that the extension is optional and that a fallback texture is present
				return null;

			}

		}

		return parser.loadTextureImage( textureIndex, extension.source, loader );

	}

}

/**
 * WebP Texture Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_texture_webp
 */
class GLTFTextureWebPExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.EXT_TEXTURE_WEBP;
		this.isSupported = null;

	}

	loadTexture( textureIndex ) {

		const name = this.name;
		const parser = this.parser;
		const json = parser.json;

		const textureDef = json.textures[ textureIndex ];

		if ( ! textureDef.extensions || ! textureDef.extensions[ name ] ) {

			return null;

		}

		const extension = textureDef.extensions[ name ];
		const source = json.images[ extension.source ];

		let loader = parser.textureLoader;
		if ( source.uri ) {

			const handler = parser.options.manager.getHandler( source.uri );
			if ( handler !== null ) loader = handler;

		}

		return this.detectSupport().then( function ( isSupported ) {

			if ( isSupported ) return parser.loadTextureImage( textureIndex, extension.source, loader );

			if ( json.extensionsRequired && json.extensionsRequired.indexOf( name ) >= 0 ) {

				throw new Error( 'THREE.GLTFLoader: WebP required by asset but unsupported.' );

			}

			// Fall back to PNG or JPEG.
			return parser.loadTexture( textureIndex );

		} );

	}

	detectSupport() {

		if ( ! this.isSupported ) {

			this.isSupported = new Promise( function ( resolve ) {

				const image = new Image();

				// Lossy test image. Support for lossy images doesn't guarantee support for all
				// WebP images, unfortunately.
				image.src = 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA';

				image.onload = image.onerror = function () {

					resolve( image.height === 1 );

				};

			} );

		}

		return this.isSupported;

	}

}

/**
 * AVIF Texture Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_texture_avif
 */
class GLTFTextureAVIFExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.EXT_TEXTURE_AVIF;
		this.isSupported = null;

	}

	loadTexture( textureIndex ) {

		const name = this.name;
		const parser = this.parser;
		const json = parser.json;

		const textureDef = json.textures[ textureIndex ];

		if ( ! textureDef.extensions || ! textureDef.extensions[ name ] ) {

			return null;

		}

		const extension = textureDef.extensions[ name ];
		const source = json.images[ extension.source ];

		let loader = parser.textureLoader;
		if ( source.uri ) {

			const handler = parser.options.manager.getHandler( source.uri );
			if ( handler !== null ) loader = handler;

		}

		return this.detectSupport().then( function ( isSupported ) {

			if ( isSupported ) return parser.loadTextureImage( textureIndex, extension.source, loader );

			if ( json.extensionsRequired && json.extensionsRequired.indexOf( name ) >= 0 ) {

				throw new Error( 'THREE.GLTFLoader: AVIF required by asset but unsupported.' );

			}

			// Fall back to PNG or JPEG.
			return parser.loadTexture( textureIndex );

		} );

	}

	detectSupport() {

		if ( ! this.isSupported ) {

			this.isSupported = new Promise( function ( resolve ) {

				const image = new Image();

				// Lossy test image.
				image.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=';
				image.onload = image.onerror = function () {

					resolve( image.height === 1 );

				};

			} );

		}

		return this.isSupported;

	}

}

/**
 * meshopt BufferView Compression Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_meshopt_compression
 */
class GLTFMeshoptCompression {

	constructor( parser ) {

		this.name = EXTENSIONS.EXT_MESHOPT_COMPRESSION;
		this.parser = parser;

	}

	loadBufferView( index ) {

		const json = this.parser.json;
		const bufferView = json.bufferViews[ index ];

		if ( bufferView.extensions && bufferView.extensions[ this.name ] ) {

			const extensionDef = bufferView.extensions[ this.name ];

			const buffer = this.parser.getDependency( 'buffer', extensionDef.buffer );
			const decoder = this.parser.options.meshoptDecoder;

			if ( ! decoder || ! decoder.supported ) {

				if ( json.extensionsRequired && json.extensionsRequired.indexOf( this.name ) >= 0 ) {

					throw new Error( 'THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files' );

				} else {

					// Assumes that the extension is optional and that fallback buffer data is present
					return null;

				}

			}

			return buffer.then( function ( res ) {

				const byteOffset = extensionDef.byteOffset || 0;
				const byteLength = extensionDef.byteLength || 0;

				const count = extensionDef.count;
				const stride = extensionDef.byteStride;

				const source = new Uint8Array( res, byteOffset, byteLength );

				if ( decoder.decodeGltfBufferAsync ) {

					return decoder.decodeGltfBufferAsync( count, stride, source, extensionDef.mode, extensionDef.filter ).then( function ( res ) {

						return res.buffer;

					} );

				} else {

					// Support for MeshoptDecoder 0.18 or earlier, without decodeGltfBufferAsync
					return decoder.ready.then( function () {

						const result = new ArrayBuffer( count * stride );
						decoder.decodeGltfBuffer( new Uint8Array( result ), count, stride, source, extensionDef.mode, extensionDef.filter );
						return result;

					} );

				}

			} );

		} else {

			return null;

		}

	}

}

/**
 * GPU Instancing Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_mesh_gpu_instancing
 *
 */
class GLTFMeshGpuInstancing {

	constructor( parser ) {

		this.name = EXTENSIONS.EXT_MESH_GPU_INSTANCING;
		this.parser = parser;

	}

	createNodeMesh( nodeIndex ) {

		const json = this.parser.json;
		const nodeDef = json.nodes[ nodeIndex ];

		if ( ! nodeDef.extensions || ! nodeDef.extensions[ this.name ] ||
			nodeDef.mesh === undefined ) {

			return null;

		}

		const meshDef = json.meshes[ nodeDef.mesh ];

		// No Points or Lines + Instancing support yet

		for ( const primitive of meshDef.primitives ) {

			if ( primitive.mode !== WEBGL_CONSTANTS.TRIANGLES &&
				 primitive.mode !== WEBGL_CONSTANTS.TRIANGLE_STRIP &&
				 primitive.mode !== WEBGL_CONSTANTS.TRIANGLE_FAN &&
				 primitive.mode !== undefined ) {

				return null;

			}

		}

		const extensionDef = nodeDef.extensions[ this.name ];
		const attributesDef = extensionDef.attributes;

		// @TODO: Can we support InstancedMesh + SkinnedMesh?

		const pending = [];
		const attributes = {};

		for ( const key in attributesDef ) {

			pending.push( this.parser.getDependency( 'accessor', attributesDef[ key ] ).then( accessor => {

				attributes[ key ] = accessor;
				return attributes[ key ];

			} ) );

		}

		if ( pending.length < 1 ) {

			return null;

		}

		pending.push( this.parser.createNodeMesh( nodeIndex ) );

		return Promise.all( pending ).then( results => {

			const nodeObject = results.pop();
			const meshes = nodeObject.isGroup ? nodeObject.children : [ nodeObject ];
			const count = results[ 0 ].count; // All attribute counts should be same
			const instancedMeshes = [];

			for ( const mesh of meshes ) {

				// Temporal variables
				const m = new Matrix4();
				const p = new Vector3();
				const q = new Quaternion();
				const s = new Vector3( 1, 1, 1 );

				const instancedMesh = new InstancedMesh( mesh.geometry, mesh.material, count );

				for ( let i = 0; i < count; i ++ ) {

					if ( attributes.TRANSLATION ) {

						p.fromBufferAttribute( attributes.TRANSLATION, i );

					}

					if ( attributes.ROTATION ) {

						q.fromBufferAttribute( attributes.ROTATION, i );

					}

					if ( attributes.SCALE ) {

						s.fromBufferAttribute( attributes.SCALE, i );

					}

					instancedMesh.setMatrixAt( i, m.compose( p, q, s ) );

				}

				// Add instance attributes to the geometry, excluding TRS.
				for ( const attributeName in attributes ) {

					if ( attributeName === '_COLOR_0' ) {

						const attr = attributes[ attributeName ];
						instancedMesh.instanceColor = new InstancedBufferAttribute( attr.array, attr.itemSize, attr.normalized );

					} else if ( attributeName !== 'TRANSLATION' &&
						 attributeName !== 'ROTATION' &&
						 attributeName !== 'SCALE' ) {

						mesh.geometry.setAttribute( attributeName, attributes[ attributeName ] );

					}

				}

				// Just in case
				Object3D.prototype.copy.call( instancedMesh, mesh );

				this.parser.assignFinalMaterial( instancedMesh );

				instancedMeshes.push( instancedMesh );

			}

			if ( nodeObject.isGroup ) {

				nodeObject.clear();

				nodeObject.add( ... instancedMeshes );

				return nodeObject;

			}

			return instancedMeshes[ 0 ];

		} );

	}

}

/* BINARY EXTENSION */
const BINARY_EXTENSION_HEADER_MAGIC = 'glTF';
const BINARY_EXTENSION_HEADER_LENGTH = 12;
const BINARY_EXTENSION_CHUNK_TYPES = { JSON: 0x4E4F534A, BIN: 0x004E4942 };

class GLTFBinaryExtension {

	constructor( data ) {

		this.name = EXTENSIONS.KHR_BINARY_GLTF;
		this.content = null;
		this.body = null;

		const headerView = new DataView( data, 0, BINARY_EXTENSION_HEADER_LENGTH );
		const textDecoder = new TextDecoder();

		this.header = {
			magic: textDecoder.decode( new Uint8Array( data.slice( 0, 4 ) ) ),
			version: headerView.getUint32( 4, true ),
			length: headerView.getUint32( 8, true )
		};

		if ( this.header.magic !== BINARY_EXTENSION_HEADER_MAGIC ) {

			throw new Error( 'THREE.GLTFLoader: Unsupported glTF-Binary header.' );

		} else if ( this.header.version < 2.0 ) {

			throw new Error( 'THREE.GLTFLoader: Legacy binary file detected.' );

		}

		const chunkContentsLength = this.header.length - BINARY_EXTENSION_HEADER_LENGTH;
		const chunkView = new DataView( data, BINARY_EXTENSION_HEADER_LENGTH );
		let chunkIndex = 0;

		while ( chunkIndex < chunkContentsLength ) {

			const chunkLength = chunkView.getUint32( chunkIndex, true );
			chunkIndex += 4;

			const chunkType = chunkView.getUint32( chunkIndex, true );
			chunkIndex += 4;

			if ( chunkType === BINARY_EXTENSION_CHUNK_TYPES.JSON ) {

				const contentArray = new Uint8Array( data, BINARY_EXTENSION_HEADER_LENGTH + chunkIndex, chunkLength );
				this.content = textDecoder.decode( contentArray );

			} else if ( chunkType === BINARY_EXTENSION_CHUNK_TYPES.BIN ) {

				const byteOffset = BINARY_EXTENSION_HEADER_LENGTH + chunkIndex;
				this.body = data.slice( byteOffset, byteOffset + chunkLength );

			}

			// Clients must ignore chunks with unknown types.

			chunkIndex += chunkLength;

		}

		if ( this.content === null ) {

			throw new Error( 'THREE.GLTFLoader: JSON content not found.' );

		}

	}

}

/**
 * DRACO Mesh Compression Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_draco_mesh_compression
 */
class GLTFDracoMeshCompressionExtension {

	constructor( json, dracoLoader ) {

		if ( ! dracoLoader ) {

			throw new Error( 'THREE.GLTFLoader: No DRACOLoader instance provided.' );

		}

		this.name = EXTENSIONS.KHR_DRACO_MESH_COMPRESSION;
		this.json = json;
		this.dracoLoader = dracoLoader;
		this.dracoLoader.preload();

	}

	decodePrimitive( primitive, parser ) {

		const json = this.json;
		const dracoLoader = this.dracoLoader;
		const bufferViewIndex = primitive.extensions[ this.name ].bufferView;
		const gltfAttributeMap = primitive.extensions[ this.name ].attributes;
		const threeAttributeMap = {};
		const attributeNormalizedMap = {};
		const attributeTypeMap = {};

		for ( const attributeName in gltfAttributeMap ) {

			const threeAttributeName = ATTRIBUTES[ attributeName ] || attributeName.toLowerCase();

			threeAttributeMap[ threeAttributeName ] = gltfAttributeMap[ attributeName ];

		}

		for ( const attributeName in primitive.attributes ) {

			const threeAttributeName = ATTRIBUTES[ attributeName ] || attributeName.toLowerCase();

			if ( gltfAttributeMap[ attributeName ] !== undefined ) {

				const accessorDef = json.accessors[ primitive.attributes[ attributeName ] ];
				const componentType = WEBGL_COMPONENT_TYPES[ accessorDef.componentType ];

				attributeTypeMap[ threeAttributeName ] = componentType.name;
				attributeNormalizedMap[ threeAttributeName ] = accessorDef.normalized === true;

			}

		}

		return parser.getDependency( 'bufferView', bufferViewIndex ).then( function ( bufferView ) {

			return new Promise( function ( resolve, reject ) {

				dracoLoader.decodeDracoFile( bufferView, function ( geometry ) {

					for ( const attributeName in geometry.attributes ) {

						const attribute = geometry.attributes[ attributeName ];
						const normalized = attributeNormalizedMap[ attributeName ];

						if ( normalized !== undefined ) attribute.normalized = normalized;

					}

					resolve( geometry );

				}, threeAttributeMap, attributeTypeMap, LinearSRGBColorSpace, reject );

			} );

		} );

	}

}

/**
 * Texture Transform Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_texture_transform
 */
class GLTFTextureTransformExtension {

	constructor() {

		this.name = EXTENSIONS.KHR_TEXTURE_TRANSFORM;

	}

	extendTexture( texture, transform ) {

		if ( ( transform.texCoord === undefined || transform.texCoord === texture.channel )
			&& transform.offset === undefined
			&& transform.rotation === undefined
			&& transform.scale === undefined ) {

			// See https://github.com/mrdoob/three.js/issues/21819.
			return texture;

		}

		texture = texture.clone();

		if ( transform.texCoord !== undefined ) {

			texture.channel = transform.texCoord;

		}

		if ( transform.offset !== undefined ) {

			texture.offset.fromArray( transform.offset );

		}

		if ( transform.rotation !== undefined ) {

			texture.rotation = transform.rotation;

		}

		if ( transform.scale !== undefined ) {

			texture.repeat.fromArray( transform.scale );

		}

		texture.needsUpdate = true;

		return texture;

	}

}

/**
 * Mesh Quantization Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_mesh_quantization
 */
class GLTFMeshQuantizationExtension {

	constructor() {

		this.name = EXTENSIONS.KHR_MESH_QUANTIZATION;

	}

}

/*********************************/
/********** INTERPOLATION ********/
/*********************************/

// Spline Interpolation
// Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#appendix-c-spline-interpolation
class GLTFCubicSplineInterpolant extends Interpolant {

	constructor( parameterPositions, sampleValues, sampleSize, resultBuffer ) {

		super( parameterPositions, sampleValues, sampleSize, resultBuffer );

	}

	copySampleValue_( index ) {

		// Copies a sample value to the result buffer. See description of glTF
		// CUBICSPLINE values layout in interpolate_() function below.

		const result = this.resultBuffer,
			values = this.sampleValues,
			valueSize = this.valueSize,
			offset = index * valueSize * 3 + valueSize;

		for ( let i = 0; i !== valueSize; i ++ ) {

			result[ i ] = values[ offset + i ];

		}

		return result;

	}

	interpolate_( i1, t0, t, t1 ) {

		const result = this.resultBuffer;
		const values = this.sampleValues;
		const stride = this.valueSize;

		const stride2 = stride * 2;
		const stride3 = stride * 3;

		const td = t1 - t0;

		const p = ( t - t0 ) / td;
		const pp = p * p;
		const ppp = pp * p;

		const offset1 = i1 * stride3;
		const offset0 = offset1 - stride3;

		const s2 = - 2 * ppp + 3 * pp;
		const s3 = ppp - pp;
		const s0 = 1 - s2;
		const s1 = s3 - pp + p;

		// Layout of keyframe output values for CUBICSPLINE animations:
		//   [ inTangent_1, splineVertex_1, outTangent_1, inTangent_2, splineVertex_2, ... ]
		for ( let i = 0; i !== stride; i ++ ) {

			const p0 = values[ offset0 + i + stride ]; // splineVertex_k
			const m0 = values[ offset0 + i + stride2 ] * td; // outTangent_k * (t_k+1 - t_k)
			const p1 = values[ offset1 + i + stride ]; // splineVertex_k+1
			const m1 = values[ offset1 + i ] * td; // inTangent_k+1 * (t_k+1 - t_k)

			result[ i ] = s0 * p0 + s1 * m0 + s2 * p1 + s3 * m1;

		}

		return result;

	}

}

const _q = new Quaternion();

class GLTFCubicSplineQuaternionInterpolant extends GLTFCubicSplineInterpolant {

	interpolate_( i1, t0, t, t1 ) {

		const result = super.interpolate_( i1, t0, t, t1 );

		_q.fromArray( result ).normalize().toArray( result );

		return result;

	}

}


/*********************************/
/********** INTERNALS ************/
/*********************************/

/* CONSTANTS */

const WEBGL_CONSTANTS = {
	FLOAT: 5126,
	//FLOAT_MAT2: 35674,
	FLOAT_MAT3: 35675,
	FLOAT_MAT4: 35676,
	FLOAT_VEC2: 35664,
	FLOAT_VEC3: 35665,
	FLOAT_VEC4: 35666,
	LINEAR: 9729,
	REPEAT: 10497,
	SAMPLER_2D: 35678,
	POINTS: 0,
	LINES: 1,
	LINE_LOOP: 2,
	LINE_STRIP: 3,
	TRIANGLES: 4,
	TRIANGLE_STRIP: 5,
	TRIANGLE_FAN: 6,
	UNSIGNED_BYTE: 5121,
	UNSIGNED_SHORT: 5123
};

const WEBGL_COMPONENT_TYPES = {
	5120: Int8Array,
	5121: Uint8Array,
	5122: Int16Array,
	5123: Uint16Array,
	5125: Uint32Array,
	5126: Float32Array
};

const WEBGL_FILTERS = {
	9728: NearestFilter,
	9729: LinearFilter,
	9984: NearestMipmapNearestFilter,
	9985: LinearMipmapNearestFilter,
	9986: NearestMipmapLinearFilter,
	9987: LinearMipmapLinearFilter
};

const WEBGL_WRAPPINGS = {
	33071: ClampToEdgeWrapping,
	33648: MirroredRepeatWrapping,
	10497: RepeatWrapping
};

const WEBGL_TYPE_SIZES = {
	'SCALAR': 1,
	'VEC2': 2,
	'VEC3': 3,
	'VEC4': 4,
	'MAT2': 4,
	'MAT3': 9,
	'MAT4': 16
};

const ATTRIBUTES = {
	POSITION: 'position',
	NORMAL: 'normal',
	TANGENT: 'tangent',
	TEXCOORD_0: 'uv',
	TEXCOORD_1: 'uv1',
	TEXCOORD_2: 'uv2',
	TEXCOORD_3: 'uv3',
	COLOR_0: 'color',
	WEIGHTS_0: 'skinWeight',
	JOINTS_0: 'skinIndex',
};

const PATH_PROPERTIES = {
	scale: 'scale',
	translation: 'position',
	rotation: 'quaternion',
	weights: 'morphTargetInfluences'
};

const INTERPOLATION = {
	CUBICSPLINE: undefined, // We use a custom interpolant (GLTFCubicSplineInterpolation) for CUBICSPLINE tracks. Each
		                        // keyframe track will be initialized with a default interpolation type, then modified.
	LINEAR: InterpolateLinear,
	STEP: InterpolateDiscrete
};

const ALPHA_MODES = {
	OPAQUE: 'OPAQUE',
	MASK: 'MASK',
	BLEND: 'BLEND'
};

/**
 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#default-material
 */
function createDefaultMaterial( cache ) {

	if ( cache[ 'DefaultMaterial' ] === undefined ) {

		cache[ 'DefaultMaterial' ] = new MeshStandardMaterial( {
			color: 0xFFFFFF,
			emissive: 0x000000,
			metalness: 1,
			roughness: 1,
			transparent: false,
			depthTest: true,
			side: FrontSide
		} );

	}

	return cache[ 'DefaultMaterial' ];

}

function addUnknownExtensionsToUserData( knownExtensions, object, objectDef ) {

	// Add unknown glTF extensions to an object's userData.

	for ( const name in objectDef.extensions ) {

		if ( knownExtensions[ name ] === undefined ) {

			object.userData.gltfExtensions = object.userData.gltfExtensions || {};
			object.userData.gltfExtensions[ name ] = objectDef.extensions[ name ];

		}

	}

}

/**
 * @param {Object3D|Material|BufferGeometry} object
 * @param {GLTF.definition} gltfDef
 */
function assignExtrasToUserData( object, gltfDef ) {

	if ( gltfDef.extras !== undefined ) {

		if ( typeof gltfDef.extras === 'object' ) {

			Object.assign( object.userData, gltfDef.extras );

		} else {

			console.warn( 'THREE.GLTFLoader: Ignoring primitive type .extras, ' + gltfDef.extras );

		}

	}

}

/**
 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#morph-targets
 *
 * @param {BufferGeometry} geometry
 * @param {Array<GLTF.Target>} targets
 * @param {GLTFParser} parser
 * @return {Promise<BufferGeometry>}
 */
function addMorphTargets( geometry, targets, parser ) {

	let hasMorphPosition = false;
	let hasMorphNormal = false;
	let hasMorphColor = false;

	for ( let i = 0, il = targets.length; i < il; i ++ ) {

		const target = targets[ i ];

		if ( target.POSITION !== undefined ) hasMorphPosition = true;
		if ( target.NORMAL !== undefined ) hasMorphNormal = true;
		if ( target.COLOR_0 !== undefined ) hasMorphColor = true;

		if ( hasMorphPosition && hasMorphNormal && hasMorphColor ) break;

	}

	if ( ! hasMorphPosition && ! hasMorphNormal && ! hasMorphColor ) return Promise.resolve( geometry );

	const pendingPositionAccessors = [];
	const pendingNormalAccessors = [];
	const pendingColorAccessors = [];

	for ( let i = 0, il = targets.length; i < il; i ++ ) {

		const target = targets[ i ];

		if ( hasMorphPosition ) {

			const pendingAccessor = target.POSITION !== undefined
				? parser.getDependency( 'accessor', target.POSITION )
				: geometry.attributes.position;

			pendingPositionAccessors.push( pendingAccessor );

		}

		if ( hasMorphNormal ) {

			const pendingAccessor = target.NORMAL !== undefined
				? parser.getDependency( 'accessor', target.NORMAL )
				: geometry.attributes.normal;

			pendingNormalAccessors.push( pendingAccessor );

		}

		if ( hasMorphColor ) {

			const pendingAccessor = target.COLOR_0 !== undefined
				? parser.getDependency( 'accessor', target.COLOR_0 )
				: geometry.attributes.color;

			pendingColorAccessors.push( pendingAccessor );

		}

	}

	return Promise.all( [
		Promise.all( pendingPositionAccessors ),
		Promise.all( pendingNormalAccessors ),
		Promise.all( pendingColorAccessors )
	] ).then( function ( accessors ) {

		const morphPositions = accessors[ 0 ];
		const morphNormals = accessors[ 1 ];
		const morphColors = accessors[ 2 ];

		if ( hasMorphPosition ) geometry.morphAttributes.position = morphPositions;
		if ( hasMorphNormal ) geometry.morphAttributes.normal = morphNormals;
		if ( hasMorphColor ) geometry.morphAttributes.color = morphColors;
		geometry.morphTargetsRelative = true;

		return geometry;

	} );

}

/**
 * @param {Mesh} mesh
 * @param {GLTF.Mesh} meshDef
 */
function updateMorphTargets( mesh, meshDef ) {

	mesh.updateMorphTargets();

	if ( meshDef.weights !== undefined ) {

		for ( let i = 0, il = meshDef.weights.length; i < il; i ++ ) {

			mesh.morphTargetInfluences[ i ] = meshDef.weights[ i ];

		}

	}

	// .extras has user-defined data, so check that .extras.targetNames is an array.
	if ( meshDef.extras && Array.isArray( meshDef.extras.targetNames ) ) {

		const targetNames = meshDef.extras.targetNames;

		if ( mesh.morphTargetInfluences.length === targetNames.length ) {

			mesh.morphTargetDictionary = {};

			for ( let i = 0, il = targetNames.length; i < il; i ++ ) {

				mesh.morphTargetDictionary[ targetNames[ i ] ] = i;

			}

		} else {

			console.warn( 'THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.' );

		}

	}

}

function createPrimitiveKey( primitiveDef ) {

	let geometryKey;

	const dracoExtension = primitiveDef.extensions && primitiveDef.extensions[ EXTENSIONS.KHR_DRACO_MESH_COMPRESSION ];

	if ( dracoExtension ) {

		geometryKey = 'draco:' + dracoExtension.bufferView
				+ ':' + dracoExtension.indices
				+ ':' + createAttributesKey( dracoExtension.attributes );

	} else {

		geometryKey = primitiveDef.indices + ':' + createAttributesKey( primitiveDef.attributes ) + ':' + primitiveDef.mode;

	}

	if ( primitiveDef.targets !== undefined ) {

		for ( let i = 0, il = primitiveDef.targets.length; i < il; i ++ ) {

			geometryKey += ':' + createAttributesKey( primitiveDef.targets[ i ] );

		}

	}

	return geometryKey;

}

function createAttributesKey( attributes ) {

	let attributesKey = '';

	const keys = Object.keys( attributes ).sort();

	for ( let i = 0, il = keys.length; i < il; i ++ ) {

		attributesKey += keys[ i ] + ':' + attributes[ keys[ i ] ] + ';';

	}

	return attributesKey;

}

function getNormalizedComponentScale( constructor ) {

	// Reference:
	// https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_mesh_quantization#encoding-quantized-data

	switch ( constructor ) {

		case Int8Array:
			return 1 / 127;

		case Uint8Array:
			return 1 / 255;

		case Int16Array:
			return 1 / 32767;

		case Uint16Array:
			return 1 / 65535;

		default:
			throw new Error( 'THREE.GLTFLoader: Unsupported normalized accessor component type.' );

	}

}

function getImageURIMimeType( uri ) {

	if ( uri.search( /\.jpe?g($|\?)/i ) > 0 || uri.search( /^data\:image\/jpeg/ ) === 0 ) return 'image/jpeg';
	if ( uri.search( /\.webp($|\?)/i ) > 0 || uri.search( /^data\:image\/webp/ ) === 0 ) return 'image/webp';

	return 'image/png';

}

const _identityMatrix = new Matrix4();

/* GLTF PARSER */

class GLTFParser {

	constructor( json = {}, options = {} ) {

		this.json = json;
		this.extensions = {};
		this.plugins = {};
		this.options = options;

		// loader object cache
		this.cache = new GLTFRegistry();

		// associations between Three.js objects and glTF elements
		this.associations = new Map();

		// BufferGeometry caching
		this.primitiveCache = {};

		// Node cache
		this.nodeCache = {};

		// Object3D instance caches
		this.meshCache = { refs: {}, uses: {} };
		this.cameraCache = { refs: {}, uses: {} };
		this.lightCache = { refs: {}, uses: {} };

		this.sourceCache = {};
		this.textureCache = {};

		// Track node names, to ensure no duplicates
		this.nodeNamesUsed = {};

		// Use an ImageBitmapLoader if imageBitmaps are supported. Moves much of the
		// expensive work of uploading a texture to the GPU off the main thread.

		let isSafari = false;
		let isFirefox = false;
		let firefoxVersion = - 1;

		if ( typeof navigator !== 'undefined' ) {

			isSafari = /^((?!chrome|android).)*safari/i.test( navigator.userAgent ) === true;
			isFirefox = navigator.userAgent.indexOf( 'Firefox' ) > - 1;
			firefoxVersion = isFirefox ? navigator.userAgent.match( /Firefox\/([0-9]+)\./ )[ 1 ] : - 1;

		}

		if ( typeof createImageBitmap === 'undefined' || isSafari || ( isFirefox && firefoxVersion < 98 ) ) {

			this.textureLoader = new TextureLoader( this.options.manager );

		} else {

			this.textureLoader = new ImageBitmapLoader( this.options.manager );

		}

		this.textureLoader.setCrossOrigin( this.options.crossOrigin );
		this.textureLoader.setRequestHeader( this.options.requestHeader );

		this.fileLoader = new FileLoader( this.options.manager );
		this.fileLoader.setResponseType( 'arraybuffer' );

		if ( this.options.crossOrigin === 'use-credentials' ) {

			this.fileLoader.setWithCredentials( true );

		}

	}

	setExtensions( extensions ) {

		this.extensions = extensions;

	}

	setPlugins( plugins ) {

		this.plugins = plugins;

	}

	parse( onLoad, onError ) {

		const parser = this;
		const json = this.json;
		const extensions = this.extensions;

		// Clear the loader cache
		this.cache.removeAll();
		this.nodeCache = {};

		// Mark the special nodes/meshes in json for efficient parse
		this._invokeAll( function ( ext ) {

			return ext._markDefs && ext._markDefs();

		} );

		Promise.all( this._invokeAll( function ( ext ) {

			return ext.beforeRoot && ext.beforeRoot();

		} ) ).then( function () {

			return Promise.all( [

				parser.getDependencies( 'scene' ),
				parser.getDependencies( 'animation' ),
				parser.getDependencies( 'camera' ),

			] );

		} ).then( function ( dependencies ) {

			const result = {
				scene: dependencies[ 0 ][ json.scene || 0 ],
				scenes: dependencies[ 0 ],
				animations: dependencies[ 1 ],
				cameras: dependencies[ 2 ],
				asset: json.asset,
				parser: parser,
				userData: {}
			};

			addUnknownExtensionsToUserData( extensions, result, json );

			assignExtrasToUserData( result, json );

			return Promise.all( parser._invokeAll( function ( ext ) {

				return ext.afterRoot && ext.afterRoot( result );

			} ) ).then( function () {

				onLoad( result );

			} );

		} ).catch( onError );

	}

	/**
	 * Marks the special nodes/meshes in json for efficient parse.
	 */
	_markDefs() {

		const nodeDefs = this.json.nodes || [];
		const skinDefs = this.json.skins || [];
		const meshDefs = this.json.meshes || [];

		// Nothing in the node definition indicates whether it is a Bone or an
		// Object3D. Use the skins' joint references to mark bones.
		for ( let skinIndex = 0, skinLength = skinDefs.length; skinIndex < skinLength; skinIndex ++ ) {

			const joints = skinDefs[ skinIndex ].joints;

			for ( let i = 0, il = joints.length; i < il; i ++ ) {

				nodeDefs[ joints[ i ] ].isBone = true;

			}

		}

		// Iterate over all nodes, marking references to shared resources,
		// as well as skeleton joints.
		for ( let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex ++ ) {

			const nodeDef = nodeDefs[ nodeIndex ];

			if ( nodeDef.mesh !== undefined ) {

				this._addNodeRef( this.meshCache, nodeDef.mesh );

				// Nothing in the mesh definition indicates whether it is
				// a SkinnedMesh or Mesh. Use the node's mesh reference
				// to mark SkinnedMesh if node has skin.
				if ( nodeDef.skin !== undefined ) {

					meshDefs[ nodeDef.mesh ].isSkinnedMesh = true;

				}

			}

			if ( nodeDef.camera !== undefined ) {

				this._addNodeRef( this.cameraCache, nodeDef.camera );

			}

		}

	}

	/**
	 * Counts references to shared node / Object3D resources. These resources
	 * can be reused, or "instantiated", at multiple nodes in the scene
	 * hierarchy. Mesh, Camera, and Light instances are instantiated and must
	 * be marked. Non-scenegraph resources (like Materials, Geometries, and
	 * Textures) can be reused directly and are not marked here.
	 *
	 * Example: CesiumMilkTruck sample model reuses "Wheel" meshes.
	 */
	_addNodeRef( cache, index ) {

		if ( index === undefined ) return;

		if ( cache.refs[ index ] === undefined ) {

			cache.refs[ index ] = cache.uses[ index ] = 0;

		}

		cache.refs[ index ] ++;

	}

	/** Returns a reference to a shared resource, cloning it if necessary. */
	_getNodeRef( cache, index, object ) {

		if ( cache.refs[ index ] <= 1 ) return object;

		const ref = object.clone();

		// Propagates mappings to the cloned object, prevents mappings on the
		// original object from being lost.
		const updateMappings = ( original, clone ) => {

			const mappings = this.associations.get( original );
			if ( mappings != null ) {

				this.associations.set( clone, mappings );

			}

			for ( const [ i, child ] of original.children.entries() ) {

				updateMappings( child, clone.children[ i ] );

			}

		};

		updateMappings( object, ref );

		ref.name += '_instance_' + ( cache.uses[ index ] ++ );

		return ref;

	}

	_invokeOne( func ) {

		const extensions = Object.values( this.plugins );
		extensions.push( this );

		for ( let i = 0; i < extensions.length; i ++ ) {

			const result = func( extensions[ i ] );

			if ( result ) return result;

		}

		return null;

	}

	_invokeAll( func ) {

		const extensions = Object.values( this.plugins );
		extensions.unshift( this );

		const pending = [];

		for ( let i = 0; i < extensions.length; i ++ ) {

			const result = func( extensions[ i ] );

			if ( result ) pending.push( result );

		}

		return pending;

	}

	/**
	 * Requests the specified dependency asynchronously, with caching.
	 * @param {string} type
	 * @param {number} index
	 * @return {Promise<Object3D|Material|THREE.Texture|AnimationClip|ArrayBuffer|Object>}
	 */
	getDependency( type, index ) {

		const cacheKey = type + ':' + index;
		let dependency = this.cache.get( cacheKey );

		if ( ! dependency ) {

			switch ( type ) {

				case 'scene':
					dependency = this.loadScene( index );
					break;

				case 'node':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadNode && ext.loadNode( index );

					} );
					break;

				case 'mesh':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadMesh && ext.loadMesh( index );

					} );
					break;

				case 'accessor':
					dependency = this.loadAccessor( index );
					break;

				case 'bufferView':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadBufferView && ext.loadBufferView( index );

					} );
					break;

				case 'buffer':
					dependency = this.loadBuffer( index );
					break;

				case 'material':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadMaterial && ext.loadMaterial( index );

					} );
					break;

				case 'texture':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadTexture && ext.loadTexture( index );

					} );
					break;

				case 'skin':
					dependency = this.loadSkin( index );
					break;

				case 'animation':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadAnimation && ext.loadAnimation( index );

					} );
					break;

				case 'camera':
					dependency = this.loadCamera( index );
					break;

				default:
					dependency = this._invokeOne( function ( ext ) {

						return ext != this && ext.getDependency && ext.getDependency( type, index );

					} );

					if ( ! dependency ) {

						throw new Error( 'Unknown type: ' + type );

					}

					break;

			}

			this.cache.add( cacheKey, dependency );

		}

		return dependency;

	}

	/**
	 * Requests all dependencies of the specified type asynchronously, with caching.
	 * @param {string} type
	 * @return {Promise<Array<Object>>}
	 */
	getDependencies( type ) {

		let dependencies = this.cache.get( type );

		if ( ! dependencies ) {

			const parser = this;
			const defs = this.json[ type + ( type === 'mesh' ? 'es' : 's' ) ] || [];

			dependencies = Promise.all( defs.map( function ( def, index ) {

				return parser.getDependency( type, index );

			} ) );

			this.cache.add( type, dependencies );

		}

		return dependencies;

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
	 * @param {number} bufferIndex
	 * @return {Promise<ArrayBuffer>}
	 */
	loadBuffer( bufferIndex ) {

		const bufferDef = this.json.buffers[ bufferIndex ];
		const loader = this.fileLoader;

		if ( bufferDef.type && bufferDef.type !== 'arraybuffer' ) {

			throw new Error( 'THREE.GLTFLoader: ' + bufferDef.type + ' buffer type is not supported.' );

		}

		// If present, GLB container is required to be the first buffer.
		if ( bufferDef.uri === undefined && bufferIndex === 0 ) {

			return Promise.resolve( this.extensions[ EXTENSIONS.KHR_BINARY_GLTF ].body );

		}

		const options = this.options;

		return new Promise( function ( resolve, reject ) {

			loader.load( LoaderUtils.resolveURL( bufferDef.uri, options.path ), resolve, undefined, function () {

				reject( new Error( 'THREE.GLTFLoader: Failed to load buffer "' + bufferDef.uri + '".' ) );

			} );

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
	 * @param {number} bufferViewIndex
	 * @return {Promise<ArrayBuffer>}
	 */
	loadBufferView( bufferViewIndex ) {

		const bufferViewDef = this.json.bufferViews[ bufferViewIndex ];

		return this.getDependency( 'buffer', bufferViewDef.buffer ).then( function ( buffer ) {

			const byteLength = bufferViewDef.byteLength || 0;
			const byteOffset = bufferViewDef.byteOffset || 0;
			return buffer.slice( byteOffset, byteOffset + byteLength );

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#accessors
	 * @param {number} accessorIndex
	 * @return {Promise<BufferAttribute|InterleavedBufferAttribute>}
	 */
	loadAccessor( accessorIndex ) {

		const parser = this;
		const json = this.json;

		const accessorDef = this.json.accessors[ accessorIndex ];

		if ( accessorDef.bufferView === undefined && accessorDef.sparse === undefined ) {

			const itemSize = WEBGL_TYPE_SIZES[ accessorDef.type ];
			const TypedArray = WEBGL_COMPONENT_TYPES[ accessorDef.componentType ];
			const normalized = accessorDef.normalized === true;

			const array = new TypedArray( accessorDef.count * itemSize );
			return Promise.resolve( new BufferAttribute( array, itemSize, normalized ) );

		}

		const pendingBufferViews = [];

		if ( accessorDef.bufferView !== undefined ) {

			pendingBufferViews.push( this.getDependency( 'bufferView', accessorDef.bufferView ) );

		} else {

			pendingBufferViews.push( null );

		}

		if ( accessorDef.sparse !== undefined ) {

			pendingBufferViews.push( this.getDependency( 'bufferView', accessorDef.sparse.indices.bufferView ) );
			pendingBufferViews.push( this.getDependency( 'bufferView', accessorDef.sparse.values.bufferView ) );

		}

		return Promise.all( pendingBufferViews ).then( function ( bufferViews ) {

			const bufferView = bufferViews[ 0 ];

			const itemSize = WEBGL_TYPE_SIZES[ accessorDef.type ];
			const TypedArray = WEBGL_COMPONENT_TYPES[ accessorDef.componentType ];

			// For VEC3: itemSize is 3, elementBytes is 4, itemBytes is 12.
			const elementBytes = TypedArray.BYTES_PER_ELEMENT;
			const itemBytes = elementBytes * itemSize;
			const byteOffset = accessorDef.byteOffset || 0;
			const byteStride = accessorDef.bufferView !== undefined ? json.bufferViews[ accessorDef.bufferView ].byteStride : undefined;
			const normalized = accessorDef.normalized === true;
			let array, bufferAttribute;

			// The buffer is not interleaved if the stride is the item size in bytes.
			if ( byteStride && byteStride !== itemBytes ) {

				// Each "slice" of the buffer, as defined by 'count' elements of 'byteStride' bytes, gets its own InterleavedBuffer
				// This makes sure that IBA.count reflects accessor.count properly
				const ibSlice = Math.floor( byteOffset / byteStride );
				const ibCacheKey = 'InterleavedBuffer:' + accessorDef.bufferView + ':' + accessorDef.componentType + ':' + ibSlice + ':' + accessorDef.count;
				let ib = parser.cache.get( ibCacheKey );

				if ( ! ib ) {

					array = new TypedArray( bufferView, ibSlice * byteStride, accessorDef.count * byteStride / elementBytes );

					// Integer parameters to IB/IBA are in array elements, not bytes.
					ib = new InterleavedBuffer( array, byteStride / elementBytes );

					parser.cache.add( ibCacheKey, ib );

				}

				bufferAttribute = new InterleavedBufferAttribute( ib, itemSize, ( byteOffset % byteStride ) / elementBytes, normalized );

			} else {

				if ( bufferView === null ) {

					array = new TypedArray( accessorDef.count * itemSize );

				} else {

					array = new TypedArray( bufferView, byteOffset, accessorDef.count * itemSize );

				}

				bufferAttribute = new BufferAttribute( array, itemSize, normalized );

			}

			// https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#sparse-accessors
			if ( accessorDef.sparse !== undefined ) {

				const itemSizeIndices = WEBGL_TYPE_SIZES.SCALAR;
				const TypedArrayIndices = WEBGL_COMPONENT_TYPES[ accessorDef.sparse.indices.componentType ];

				const byteOffsetIndices = accessorDef.sparse.indices.byteOffset || 0;
				const byteOffsetValues = accessorDef.sparse.values.byteOffset || 0;

				const sparseIndices = new TypedArrayIndices( bufferViews[ 1 ], byteOffsetIndices, accessorDef.sparse.count * itemSizeIndices );
				const sparseValues = new TypedArray( bufferViews[ 2 ], byteOffsetValues, accessorDef.sparse.count * itemSize );

				if ( bufferView !== null ) {

					// Avoid modifying the original ArrayBuffer, if the bufferView wasn't initialized with zeroes.
					bufferAttribute = new BufferAttribute( bufferAttribute.array.slice(), bufferAttribute.itemSize, bufferAttribute.normalized );

				}

				for ( let i = 0, il = sparseIndices.length; i < il; i ++ ) {

					const index = sparseIndices[ i ];

					bufferAttribute.setX( index, sparseValues[ i * itemSize ] );
					if ( itemSize >= 2 ) bufferAttribute.setY( index, sparseValues[ i * itemSize + 1 ] );
					if ( itemSize >= 3 ) bufferAttribute.setZ( index, sparseValues[ i * itemSize + 2 ] );
					if ( itemSize >= 4 ) bufferAttribute.setW( index, sparseValues[ i * itemSize + 3 ] );
					if ( itemSize >= 5 ) throw new Error( 'THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.' );

				}

			}

			return bufferAttribute;

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#textures
	 * @param {number} textureIndex
	 * @return {Promise<THREE.Texture|null>}
	 */
	loadTexture( textureIndex ) {

		const json = this.json;
		const options = this.options;
		const textureDef = json.textures[ textureIndex ];
		const sourceIndex = textureDef.source;
		const sourceDef = json.images[ sourceIndex ];

		let loader = this.textureLoader;

		if ( sourceDef.uri ) {

			const handler = options.manager.getHandler( sourceDef.uri );
			if ( handler !== null ) loader = handler;

		}

		return this.loadTextureImage( textureIndex, sourceIndex, loader );

	}

	loadTextureImage( textureIndex, sourceIndex, loader ) {

		const parser = this;
		const json = this.json;

		const textureDef = json.textures[ textureIndex ];
		const sourceDef = json.images[ sourceIndex ];

		const cacheKey = ( sourceDef.uri || sourceDef.bufferView ) + ':' + textureDef.sampler;

		if ( this.textureCache[ cacheKey ] ) {

			// See https://github.com/mrdoob/three.js/issues/21559.
			return this.textureCache[ cacheKey ];

		}

		const promise = this.loadImageSource( sourceIndex, loader ).then( function ( texture ) {

			texture.flipY = false;

			texture.name = textureDef.name || sourceDef.name || '';

			if ( texture.name === '' && typeof sourceDef.uri === 'string' && sourceDef.uri.startsWith( 'data:image/' ) === false ) {

				texture.name = sourceDef.uri;

			}

			const samplers = json.samplers || {};
			const sampler = samplers[ textureDef.sampler ] || {};

			texture.magFilter = WEBGL_FILTERS[ sampler.magFilter ] || LinearFilter;
			texture.minFilter = WEBGL_FILTERS[ sampler.minFilter ] || LinearMipmapLinearFilter;
			texture.wrapS = WEBGL_WRAPPINGS[ sampler.wrapS ] || RepeatWrapping;
			texture.wrapT = WEBGL_WRAPPINGS[ sampler.wrapT ] || RepeatWrapping;

			parser.associations.set( texture, { textures: textureIndex } );

			return texture;

		} ).catch( function () {

			return null;

		} );

		this.textureCache[ cacheKey ] = promise;

		return promise;

	}

	loadImageSource( sourceIndex, loader ) {

		const parser = this;
		const json = this.json;
		const options = this.options;

		if ( this.sourceCache[ sourceIndex ] !== undefined ) {

			return this.sourceCache[ sourceIndex ].then( ( texture ) => texture.clone() );

		}

		const sourceDef = json.images[ sourceIndex ];

		const URL = self.URL || self.webkitURL;

		let sourceURI = sourceDef.uri || '';
		let isObjectURL = false;

		if ( sourceDef.bufferView !== undefined ) {

			// Load binary image data from bufferView, if provided.

			sourceURI = parser.getDependency( 'bufferView', sourceDef.bufferView ).then( function ( bufferView ) {

				isObjectURL = true;
				const blob = new Blob( [ bufferView ], { type: sourceDef.mimeType } );
				sourceURI = URL.createObjectURL( blob );
				return sourceURI;

			} );

		} else if ( sourceDef.uri === undefined ) {

			throw new Error( 'THREE.GLTFLoader: Image ' + sourceIndex + ' is missing URI and bufferView' );

		}

		const promise = Promise.resolve( sourceURI ).then( function ( sourceURI ) {

			return new Promise( function ( resolve, reject ) {

				let onLoad = resolve;

				if ( loader.isImageBitmapLoader === true ) {

					onLoad = function ( imageBitmap ) {

						const texture = new Texture( imageBitmap );
						texture.needsUpdate = true;

						resolve( texture );

					};

				}

				loader.load( LoaderUtils.resolveURL( sourceURI, options.path ), onLoad, undefined, reject );

			} );

		} ).then( function ( texture ) {

			// Clean up resources and configure Texture.

			if ( isObjectURL === true ) {

				URL.revokeObjectURL( sourceURI );

			}

			texture.userData.mimeType = sourceDef.mimeType || getImageURIMimeType( sourceDef.uri );

			return texture;

		} ).catch( function ( error ) {

			console.error( 'THREE.GLTFLoader: Couldn\'t load texture', sourceURI );
			throw error;

		} );

		this.sourceCache[ sourceIndex ] = promise;
		return promise;

	}

	/**
	 * Asynchronously assigns a texture to the given material parameters.
	 * @param {Object} materialParams
	 * @param {string} mapName
	 * @param {Object} mapDef
	 * @return {Promise<Texture>}
	 */
	assignTexture( materialParams, mapName, mapDef, colorSpace ) {

		const parser = this;

		return this.getDependency( 'texture', mapDef.index ).then( function ( texture ) {

			if ( ! texture ) return null;

			if ( mapDef.texCoord !== undefined && mapDef.texCoord > 0 ) {

				texture = texture.clone();
				texture.channel = mapDef.texCoord;

			}

			if ( parser.extensions[ EXTENSIONS.KHR_TEXTURE_TRANSFORM ] ) {

				const transform = mapDef.extensions !== undefined ? mapDef.extensions[ EXTENSIONS.KHR_TEXTURE_TRANSFORM ] : undefined;

				if ( transform ) {

					const gltfReference = parser.associations.get( texture );
					texture = parser.extensions[ EXTENSIONS.KHR_TEXTURE_TRANSFORM ].extendTexture( texture, transform );
					parser.associations.set( texture, gltfReference );

				}

			}

			if ( colorSpace !== undefined ) {

				texture.colorSpace = colorSpace;

			}

			materialParams[ mapName ] = texture;

			return texture;

		} );

	}

	/**
	 * Assigns final material to a Mesh, Line, or Points instance. The instance
	 * already has a material (generated from the glTF material options alone)
	 * but reuse of the same glTF material may require multiple threejs materials
	 * to accommodate different primitive types, defines, etc. New materials will
	 * be created if necessary, and reused from a cache.
	 * @param  {Object3D} mesh Mesh, Line, or Points instance.
	 */
	assignFinalMaterial( mesh ) {

		const geometry = mesh.geometry;
		let material = mesh.material;

		const useDerivativeTangents = geometry.attributes.tangent === undefined;
		const useVertexColors = geometry.attributes.color !== undefined;
		const useFlatShading = geometry.attributes.normal === undefined;

		if ( mesh.isPoints ) {

			const cacheKey = 'PointsMaterial:' + material.uuid;

			let pointsMaterial = this.cache.get( cacheKey );

			if ( ! pointsMaterial ) {

				pointsMaterial = new PointsMaterial();
				Material.prototype.copy.call( pointsMaterial, material );
				pointsMaterial.color.copy( material.color );
				pointsMaterial.map = material.map;
				pointsMaterial.sizeAttenuation = false; // glTF spec says points should be 1px

				this.cache.add( cacheKey, pointsMaterial );

			}

			material = pointsMaterial;

		} else if ( mesh.isLine ) {

			const cacheKey = 'LineBasicMaterial:' + material.uuid;

			let lineMaterial = this.cache.get( cacheKey );

			if ( ! lineMaterial ) {

				lineMaterial = new LineBasicMaterial();
				Material.prototype.copy.call( lineMaterial, material );
				lineMaterial.color.copy( material.color );
				lineMaterial.map = material.map;

				this.cache.add( cacheKey, lineMaterial );

			}

			material = lineMaterial;

		}

		// Clone the material if it will be modified
		if ( useDerivativeTangents || useVertexColors || useFlatShading ) {

			let cacheKey = 'ClonedMaterial:' + material.uuid + ':';

			if ( useDerivativeTangents ) cacheKey += 'derivative-tangents:';
			if ( useVertexColors ) cacheKey += 'vertex-colors:';
			if ( useFlatShading ) cacheKey += 'flat-shading:';

			let cachedMaterial = this.cache.get( cacheKey );

			if ( ! cachedMaterial ) {

				cachedMaterial = material.clone();

				if ( useVertexColors ) cachedMaterial.vertexColors = true;
				if ( useFlatShading ) cachedMaterial.flatShading = true;

				if ( useDerivativeTangents ) {

					// https://github.com/mrdoob/three.js/issues/11438#issuecomment-507003995
					if ( cachedMaterial.normalScale ) cachedMaterial.normalScale.y *= - 1;
					if ( cachedMaterial.clearcoatNormalScale ) cachedMaterial.clearcoatNormalScale.y *= - 1;

				}

				this.cache.add( cacheKey, cachedMaterial );

				this.associations.set( cachedMaterial, this.associations.get( material ) );

			}

			material = cachedMaterial;

		}

		mesh.material = material;

	}

	getMaterialType( /* materialIndex */ ) {

		return MeshStandardMaterial;

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#materials
	 * @param {number} materialIndex
	 * @return {Promise<Material>}
	 */
	loadMaterial( materialIndex ) {

		const parser = this;
		const json = this.json;
		const extensions = this.extensions;
		const materialDef = json.materials[ materialIndex ];

		let materialType;
		const materialParams = {};
		const materialExtensions = materialDef.extensions || {};

		const pending = [];

		if ( materialExtensions[ EXTENSIONS.KHR_MATERIALS_UNLIT ] ) {

			const kmuExtension = extensions[ EXTENSIONS.KHR_MATERIALS_UNLIT ];
			materialType = kmuExtension.getMaterialType();
			pending.push( kmuExtension.extendParams( materialParams, materialDef, parser ) );

		} else {

			// Specification:
			// https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#metallic-roughness-material

			const metallicRoughness = materialDef.pbrMetallicRoughness || {};

			materialParams.color = new Color( 1.0, 1.0, 1.0 );
			materialParams.opacity = 1.0;

			if ( Array.isArray( metallicRoughness.baseColorFactor ) ) {

				const array = metallicRoughness.baseColorFactor;

				materialParams.color.setRGB( array[ 0 ], array[ 1 ], array[ 2 ], LinearSRGBColorSpace );
				materialParams.opacity = array[ 3 ];

			}

			if ( metallicRoughness.baseColorTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'map', metallicRoughness.baseColorTexture, SRGBColorSpace ) );

			}

			materialParams.metalness = metallicRoughness.metallicFactor !== undefined ? metallicRoughness.metallicFactor : 1.0;
			materialParams.roughness = metallicRoughness.roughnessFactor !== undefined ? metallicRoughness.roughnessFactor : 1.0;

			if ( metallicRoughness.metallicRoughnessTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'metalnessMap', metallicRoughness.metallicRoughnessTexture ) );
				pending.push( parser.assignTexture( materialParams, 'roughnessMap', metallicRoughness.metallicRoughnessTexture ) );

			}

			materialType = this._invokeOne( function ( ext ) {

				return ext.getMaterialType && ext.getMaterialType( materialIndex );

			} );

			pending.push( Promise.all( this._invokeAll( function ( ext ) {

				return ext.extendMaterialParams && ext.extendMaterialParams( materialIndex, materialParams );

			} ) ) );

		}

		if ( materialDef.doubleSided === true ) {

			materialParams.side = DoubleSide;

		}

		const alphaMode = materialDef.alphaMode || ALPHA_MODES.OPAQUE;

		if ( alphaMode === ALPHA_MODES.BLEND ) {

			materialParams.transparent = true;

			// See: https://github.com/mrdoob/three.js/issues/17706
			materialParams.depthWrite = false;

		} else {

			materialParams.transparent = false;

			if ( alphaMode === ALPHA_MODES.MASK ) {

				materialParams.alphaTest = materialDef.alphaCutoff !== undefined ? materialDef.alphaCutoff : 0.5;

			}

		}

		if ( materialDef.normalTexture !== undefined && materialType !== MeshBasicMaterial ) {

			pending.push( parser.assignTexture( materialParams, 'normalMap', materialDef.normalTexture ) );

			materialParams.normalScale = new Vector2( 1, 1 );

			if ( materialDef.normalTexture.scale !== undefined ) {

				const scale = materialDef.normalTexture.scale;

				materialParams.normalScale.set( scale, scale );

			}

		}

		if ( materialDef.occlusionTexture !== undefined && materialType !== MeshBasicMaterial ) {

			pending.push( parser.assignTexture( materialParams, 'aoMap', materialDef.occlusionTexture ) );

			if ( materialDef.occlusionTexture.strength !== undefined ) {

				materialParams.aoMapIntensity = materialDef.occlusionTexture.strength;

			}

		}

		if ( materialDef.emissiveFactor !== undefined && materialType !== MeshBasicMaterial ) {

			const emissiveFactor = materialDef.emissiveFactor;
			materialParams.emissive = new Color().setRGB( emissiveFactor[ 0 ], emissiveFactor[ 1 ], emissiveFactor[ 2 ], LinearSRGBColorSpace );

		}

		if ( materialDef.emissiveTexture !== undefined && materialType !== MeshBasicMaterial ) {

			pending.push( parser.assignTexture( materialParams, 'emissiveMap', materialDef.emissiveTexture, SRGBColorSpace ) );

		}

		return Promise.all( pending ).then( function () {

			const material = new materialType( materialParams );

			if ( materialDef.name ) material.name = materialDef.name;

			assignExtrasToUserData( material, materialDef );

			parser.associations.set( material, { materials: materialIndex } );

			if ( materialDef.extensions ) addUnknownExtensionsToUserData( extensions, material, materialDef );

			return material;

		} );

	}

	/** When Object3D instances are targeted by animation, they need unique names. */
	createUniqueName( originalName ) {

		const sanitizedName = PropertyBinding.sanitizeNodeName( originalName || '' );

		if ( sanitizedName in this.nodeNamesUsed ) {

			return sanitizedName + '_' + ( ++ this.nodeNamesUsed[ sanitizedName ] );

		} else {

			this.nodeNamesUsed[ sanitizedName ] = 0;

			return sanitizedName;

		}

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#geometry
	 *
	 * Creates BufferGeometries from primitives.
	 *
	 * @param {Array<GLTF.Primitive>} primitives
	 * @return {Promise<Array<BufferGeometry>>}
	 */
	loadGeometries( primitives ) {

		const parser = this;
		const extensions = this.extensions;
		const cache = this.primitiveCache;

		function createDracoPrimitive( primitive ) {

			return extensions[ EXTENSIONS.KHR_DRACO_MESH_COMPRESSION ]
				.decodePrimitive( primitive, parser )
				.then( function ( geometry ) {

					return addPrimitiveAttributes( geometry, primitive, parser );

				} );

		}

		const pending = [];

		for ( let i = 0, il = primitives.length; i < il; i ++ ) {

			const primitive = primitives[ i ];
			const cacheKey = createPrimitiveKey( primitive );

			// See if we've already created this geometry
			const cached = cache[ cacheKey ];

			if ( cached ) {

				// Use the cached geometry if it exists
				pending.push( cached.promise );

			} else {

				let geometryPromise;

				if ( primitive.extensions && primitive.extensions[ EXTENSIONS.KHR_DRACO_MESH_COMPRESSION ] ) {

					// Use DRACO geometry if available
					geometryPromise = createDracoPrimitive( primitive );

				} else {

					// Otherwise create a new geometry
					geometryPromise = addPrimitiveAttributes( new BufferGeometry(), primitive, parser );

				}

				// Cache this geometry
				cache[ cacheKey ] = { primitive: primitive, promise: geometryPromise };

				pending.push( geometryPromise );

			}

		}

		return Promise.all( pending );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#meshes
	 * @param {number} meshIndex
	 * @return {Promise<Group|Mesh|SkinnedMesh>}
	 */
	loadMesh( meshIndex ) {

		const parser = this;
		const json = this.json;
		const extensions = this.extensions;

		const meshDef = json.meshes[ meshIndex ];
		const primitives = meshDef.primitives;

		const pending = [];

		for ( let i = 0, il = primitives.length; i < il; i ++ ) {

			const material = primitives[ i ].material === undefined
				? createDefaultMaterial( this.cache )
				: this.getDependency( 'material', primitives[ i ].material );

			pending.push( material );

		}

		pending.push( parser.loadGeometries( primitives ) );

		return Promise.all( pending ).then( function ( results ) {

			const materials = results.slice( 0, results.length - 1 );
			const geometries = results[ results.length - 1 ];

			const meshes = [];

			for ( let i = 0, il = geometries.length; i < il; i ++ ) {

				const geometry = geometries[ i ];
				const primitive = primitives[ i ];

				// 1. create Mesh

				let mesh;

				const material = materials[ i ];

				if ( primitive.mode === WEBGL_CONSTANTS.TRIANGLES ||
						primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP ||
						primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN ||
						primitive.mode === undefined ) {

					// .isSkinnedMesh isn't in glTF spec. See ._markDefs()
					mesh = meshDef.isSkinnedMesh === true
						? new SkinnedMesh( geometry, material )
						: new Mesh( geometry, material );

					if ( mesh.isSkinnedMesh === true ) {

						// normalize skin weights to fix malformed assets (see #15319)
						mesh.normalizeSkinWeights();

					}

					if ( primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP ) {

						mesh.geometry = toTrianglesDrawMode( mesh.geometry, TriangleStripDrawMode );

					} else if ( primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN ) {

						mesh.geometry = toTrianglesDrawMode( mesh.geometry, TriangleFanDrawMode );

					}

				} else if ( primitive.mode === WEBGL_CONSTANTS.LINES ) {

					mesh = new LineSegments( geometry, material );

				} else if ( primitive.mode === WEBGL_CONSTANTS.LINE_STRIP ) {

					mesh = new Line( geometry, material );

				} else if ( primitive.mode === WEBGL_CONSTANTS.LINE_LOOP ) {

					mesh = new LineLoop( geometry, material );

				} else if ( primitive.mode === WEBGL_CONSTANTS.POINTS ) {

					mesh = new Points( geometry, material );

				} else {

					throw new Error( 'THREE.GLTFLoader: Primitive mode unsupported: ' + primitive.mode );

				}

				if ( Object.keys( mesh.geometry.morphAttributes ).length > 0 ) {

					updateMorphTargets( mesh, meshDef );

				}

				mesh.name = parser.createUniqueName( meshDef.name || ( 'mesh_' + meshIndex ) );

				assignExtrasToUserData( mesh, meshDef );

				if ( primitive.extensions ) addUnknownExtensionsToUserData( extensions, mesh, primitive );

				parser.assignFinalMaterial( mesh );

				meshes.push( mesh );

			}

			for ( let i = 0, il = meshes.length; i < il; i ++ ) {

				parser.associations.set( meshes[ i ], {
					meshes: meshIndex,
					primitives: i
				} );

			}

			if ( meshes.length === 1 ) {

				if ( meshDef.extensions ) addUnknownExtensionsToUserData( extensions, meshes[ 0 ], meshDef );

				return meshes[ 0 ];

			}

			const group = new Group();

			if ( meshDef.extensions ) addUnknownExtensionsToUserData( extensions, group, meshDef );

			parser.associations.set( group, { meshes: meshIndex } );

			for ( let i = 0, il = meshes.length; i < il; i ++ ) {

				group.add( meshes[ i ] );

			}

			return group;

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#cameras
	 * @param {number} cameraIndex
	 * @return {Promise<THREE.Camera>}
	 */
	loadCamera( cameraIndex ) {

		let camera;
		const cameraDef = this.json.cameras[ cameraIndex ];
		const params = cameraDef[ cameraDef.type ];

		if ( ! params ) {

			console.warn( 'THREE.GLTFLoader: Missing camera parameters.' );
			return;

		}

		if ( cameraDef.type === 'perspective' ) {

			camera = new PerspectiveCamera( MathUtils.radToDeg( params.yfov ), params.aspectRatio || 1, params.znear || 1, params.zfar || 2e6 );

		} else if ( cameraDef.type === 'orthographic' ) {

			camera = new OrthographicCamera( - params.xmag, params.xmag, params.ymag, - params.ymag, params.znear, params.zfar );

		}

		if ( cameraDef.name ) camera.name = this.createUniqueName( cameraDef.name );

		assignExtrasToUserData( camera, cameraDef );

		return Promise.resolve( camera );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#skins
	 * @param {number} skinIndex
	 * @return {Promise<Skeleton>}
	 */
	loadSkin( skinIndex ) {

		const skinDef = this.json.skins[ skinIndex ];

		const pending = [];

		for ( let i = 0, il = skinDef.joints.length; i < il; i ++ ) {

			pending.push( this._loadNodeShallow( skinDef.joints[ i ] ) );

		}

		if ( skinDef.inverseBindMatrices !== undefined ) {

			pending.push( this.getDependency( 'accessor', skinDef.inverseBindMatrices ) );

		} else {

			pending.push( null );

		}

		return Promise.all( pending ).then( function ( results ) {

			const inverseBindMatrices = results.pop();
			const jointNodes = results;

			// Note that bones (joint nodes) may or may not be in the
			// scene graph at this time.

			const bones = [];
			const boneInverses = [];

			for ( let i = 0, il = jointNodes.length; i < il; i ++ ) {

				const jointNode = jointNodes[ i ];

				if ( jointNode ) {

					bones.push( jointNode );

					const mat = new Matrix4();

					if ( inverseBindMatrices !== null ) {

						mat.fromArray( inverseBindMatrices.array, i * 16 );

					}

					boneInverses.push( mat );

				} else {

					console.warn( 'THREE.GLTFLoader: Joint "%s" could not be found.', skinDef.joints[ i ] );

				}

			}

			return new Skeleton( bones, boneInverses );

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#animations
	 * @param {number} animationIndex
	 * @return {Promise<AnimationClip>}
	 */
	loadAnimation( animationIndex ) {

		const json = this.json;
		const parser = this;

		const animationDef = json.animations[ animationIndex ];
		const animationName = animationDef.name ? animationDef.name : 'animation_' + animationIndex;

		const pendingNodes = [];
		const pendingInputAccessors = [];
		const pendingOutputAccessors = [];
		const pendingSamplers = [];
		const pendingTargets = [];

		for ( let i = 0, il = animationDef.channels.length; i < il; i ++ ) {

			const channel = animationDef.channels[ i ];
			const sampler = animationDef.samplers[ channel.sampler ];
			const target = channel.target;
			const name = target.node;
			const input = animationDef.parameters !== undefined ? animationDef.parameters[ sampler.input ] : sampler.input;
			const output = animationDef.parameters !== undefined ? animationDef.parameters[ sampler.output ] : sampler.output;

			if ( target.node === undefined ) continue;

			pendingNodes.push( this.getDependency( 'node', name ) );
			pendingInputAccessors.push( this.getDependency( 'accessor', input ) );
			pendingOutputAccessors.push( this.getDependency( 'accessor', output ) );
			pendingSamplers.push( sampler );
			pendingTargets.push( target );

		}

		return Promise.all( [

			Promise.all( pendingNodes ),
			Promise.all( pendingInputAccessors ),
			Promise.all( pendingOutputAccessors ),
			Promise.all( pendingSamplers ),
			Promise.all( pendingTargets )

		] ).then( function ( dependencies ) {

			const nodes = dependencies[ 0 ];
			const inputAccessors = dependencies[ 1 ];
			const outputAccessors = dependencies[ 2 ];
			const samplers = dependencies[ 3 ];
			const targets = dependencies[ 4 ];

			const tracks = [];

			for ( let i = 0, il = nodes.length; i < il; i ++ ) {

				const node = nodes[ i ];
				const inputAccessor = inputAccessors[ i ];
				const outputAccessor = outputAccessors[ i ];
				const sampler = samplers[ i ];
				const target = targets[ i ];

				if ( node === undefined ) continue;

				if ( node.updateMatrix ) {

					node.updateMatrix();

				}

				const createdTracks = parser._createAnimationTracks( node, inputAccessor, outputAccessor, sampler, target );

				if ( createdTracks ) {

					for ( let k = 0; k < createdTracks.length; k ++ ) {

						tracks.push( createdTracks[ k ] );

					}

				}

			}

			return new AnimationClip( animationName, undefined, tracks );

		} );

	}

	createNodeMesh( nodeIndex ) {

		const json = this.json;
		const parser = this;
		const nodeDef = json.nodes[ nodeIndex ];

		if ( nodeDef.mesh === undefined ) return null;

		return parser.getDependency( 'mesh', nodeDef.mesh ).then( function ( mesh ) {

			const node = parser._getNodeRef( parser.meshCache, nodeDef.mesh, mesh );

			// if weights are provided on the node, override weights on the mesh.
			if ( nodeDef.weights !== undefined ) {

				node.traverse( function ( o ) {

					if ( ! o.isMesh ) return;

					for ( let i = 0, il = nodeDef.weights.length; i < il; i ++ ) {

						o.morphTargetInfluences[ i ] = nodeDef.weights[ i ];

					}

				} );

			}

			return node;

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#nodes-and-hierarchy
	 * @param {number} nodeIndex
	 * @return {Promise<Object3D>}
	 */
	loadNode( nodeIndex ) {

		const json = this.json;
		const parser = this;

		const nodeDef = json.nodes[ nodeIndex ];

		const nodePending = parser._loadNodeShallow( nodeIndex );

		const childPending = [];
		const childrenDef = nodeDef.children || [];

		for ( let i = 0, il = childrenDef.length; i < il; i ++ ) {

			childPending.push( parser.getDependency( 'node', childrenDef[ i ] ) );

		}

		const skeletonPending = nodeDef.skin === undefined
			? Promise.resolve( null )
			: parser.getDependency( 'skin', nodeDef.skin );

		return Promise.all( [
			nodePending,
			Promise.all( childPending ),
			skeletonPending
		] ).then( function ( results ) {

			const node = results[ 0 ];
			const children = results[ 1 ];
			const skeleton = results[ 2 ];

			if ( skeleton !== null ) {

				// This full traverse should be fine because
				// child glTF nodes have not been added to this node yet.
				node.traverse( function ( mesh ) {

					if ( ! mesh.isSkinnedMesh ) return;

					mesh.bind( skeleton, _identityMatrix );

				} );

			}

			for ( let i = 0, il = children.length; i < il; i ++ ) {

				node.add( children[ i ] );

			}

			return node;

		} );

	}

	// ._loadNodeShallow() parses a single node.
	// skin and child nodes are created and added in .loadNode() (no '_' prefix).
	_loadNodeShallow( nodeIndex ) {

		const json = this.json;
		const extensions = this.extensions;
		const parser = this;

		// This method is called from .loadNode() and .loadSkin().
		// Cache a node to avoid duplication.

		if ( this.nodeCache[ nodeIndex ] !== undefined ) {

			return this.nodeCache[ nodeIndex ];

		}

		const nodeDef = json.nodes[ nodeIndex ];

		// reserve node's name before its dependencies, so the root has the intended name.
		const nodeName = nodeDef.name ? parser.createUniqueName( nodeDef.name ) : '';

		const pending = [];

		const meshPromise = parser._invokeOne( function ( ext ) {

			return ext.createNodeMesh && ext.createNodeMesh( nodeIndex );

		} );

		if ( meshPromise ) {

			pending.push( meshPromise );

		}

		if ( nodeDef.camera !== undefined ) {

			pending.push( parser.getDependency( 'camera', nodeDef.camera ).then( function ( camera ) {

				return parser._getNodeRef( parser.cameraCache, nodeDef.camera, camera );

			} ) );

		}

		parser._invokeAll( function ( ext ) {

			return ext.createNodeAttachment && ext.createNodeAttachment( nodeIndex );

		} ).forEach( function ( promise ) {

			pending.push( promise );

		} );

		this.nodeCache[ nodeIndex ] = Promise.all( pending ).then( function ( objects ) {

			let node;

			// .isBone isn't in glTF spec. See ._markDefs
			if ( nodeDef.isBone === true ) {

				node = new Bone();

			} else if ( objects.length > 1 ) {

				node = new Group();

			} else if ( objects.length === 1 ) {

				node = objects[ 0 ];

			} else {

				node = new Object3D();

			}

			if ( node !== objects[ 0 ] ) {

				for ( let i = 0, il = objects.length; i < il; i ++ ) {

					node.add( objects[ i ] );

				}

			}

			if ( nodeDef.name ) {

				node.userData.name = nodeDef.name;
				node.name = nodeName;

			}

			assignExtrasToUserData( node, nodeDef );

			if ( nodeDef.extensions ) addUnknownExtensionsToUserData( extensions, node, nodeDef );

			if ( nodeDef.matrix !== undefined ) {

				const matrix = new Matrix4();
				matrix.fromArray( nodeDef.matrix );
				node.applyMatrix4( matrix );

			} else {

				if ( nodeDef.translation !== undefined ) {

					node.position.fromArray( nodeDef.translation );

				}

				if ( nodeDef.rotation !== undefined ) {

					node.quaternion.fromArray( nodeDef.rotation );

				}

				if ( nodeDef.scale !== undefined ) {

					node.scale.fromArray( nodeDef.scale );

				}

			}

			if ( ! parser.associations.has( node ) ) {

				parser.associations.set( node, {} );

			}

			parser.associations.get( node ).nodes = nodeIndex;

			return node;

		} );

		return this.nodeCache[ nodeIndex ];

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#scenes
	 * @param {number} sceneIndex
	 * @return {Promise<Group>}
	 */
	loadScene( sceneIndex ) {

		const extensions = this.extensions;
		const sceneDef = this.json.scenes[ sceneIndex ];
		const parser = this;

		// Loader returns Group, not Scene.
		// See: https://github.com/mrdoob/three.js/issues/18342#issuecomment-578981172
		const scene = new Group();
		if ( sceneDef.name ) scene.name = parser.createUniqueName( sceneDef.name );

		assignExtrasToUserData( scene, sceneDef );

		if ( sceneDef.extensions ) addUnknownExtensionsToUserData( extensions, scene, sceneDef );

		const nodeIds = sceneDef.nodes || [];

		const pending = [];

		for ( let i = 0, il = nodeIds.length; i < il; i ++ ) {

			pending.push( parser.getDependency( 'node', nodeIds[ i ] ) );

		}

		return Promise.all( pending ).then( function ( nodes ) {

			for ( let i = 0, il = nodes.length; i < il; i ++ ) {

				scene.add( nodes[ i ] );

			}

			// Removes dangling associations, associations that reference a node that
			// didn't make it into the scene.
			const reduceAssociations = ( node ) => {

				const reducedAssociations = new Map();

				for ( const [ key, value ] of parser.associations ) {

					if ( key instanceof Material || key instanceof Texture ) {

						reducedAssociations.set( key, value );

					}

				}

				node.traverse( ( node ) => {

					const mappings = parser.associations.get( node );

					if ( mappings != null ) {

						reducedAssociations.set( node, mappings );

					}

				} );

				return reducedAssociations;

			};

			parser.associations = reduceAssociations( scene );

			return scene;

		} );

	}

	_createAnimationTracks( node, inputAccessor, outputAccessor, sampler, target ) {

		const tracks = [];

		const targetName = node.name ? node.name : node.uuid;
		const targetNames = [];

		if ( PATH_PROPERTIES[ target.path ] === PATH_PROPERTIES.weights ) {

			node.traverse( function ( object ) {

				if ( object.morphTargetInfluences ) {

					targetNames.push( object.name ? object.name : object.uuid );

				}

			} );

		} else {

			targetNames.push( targetName );

		}

		let TypedKeyframeTrack;

		switch ( PATH_PROPERTIES[ target.path ] ) {

			case PATH_PROPERTIES.weights:

				TypedKeyframeTrack = NumberKeyframeTrack;
				break;

			case PATH_PROPERTIES.rotation:

				TypedKeyframeTrack = QuaternionKeyframeTrack;
				break;

			case PATH_PROPERTIES.position:
			case PATH_PROPERTIES.scale:

				TypedKeyframeTrack = VectorKeyframeTrack;
				break;

			default:

				switch ( outputAccessor.itemSize ) {

					case 1:
						TypedKeyframeTrack = NumberKeyframeTrack;
						break;
					case 2:
					case 3:
					default:
						TypedKeyframeTrack = VectorKeyframeTrack;
						break;

				}

				break;

		}

		const interpolation = sampler.interpolation !== undefined ? INTERPOLATION[ sampler.interpolation ] : InterpolateLinear;


		const outputArray = this._getArrayFromAccessor( outputAccessor );

		for ( let j = 0, jl = targetNames.length; j < jl; j ++ ) {

			const track = new TypedKeyframeTrack(
				targetNames[ j ] + '.' + PATH_PROPERTIES[ target.path ],
				inputAccessor.array,
				outputArray,
				interpolation
			);

			// Override interpolation with custom factory method.
			if ( sampler.interpolation === 'CUBICSPLINE' ) {

				this._createCubicSplineTrackInterpolant( track );

			}

			tracks.push( track );

		}

		return tracks;

	}

	_getArrayFromAccessor( accessor ) {

		let outputArray = accessor.array;

		if ( accessor.normalized ) {

			const scale = getNormalizedComponentScale( outputArray.constructor );
			const scaled = new Float32Array( outputArray.length );

			for ( let j = 0, jl = outputArray.length; j < jl; j ++ ) {

				scaled[ j ] = outputArray[ j ] * scale;

			}

			outputArray = scaled;

		}

		return outputArray;

	}

	_createCubicSplineTrackInterpolant( track ) {

		track.createInterpolant = function InterpolantFactoryMethodGLTFCubicSpline( result ) {

			// A CUBICSPLINE keyframe in glTF has three output values for each input value,
			// representing inTangent, splineVertex, and outTangent. As a result, track.getValueSize()
			// must be divided by three to get the interpolant's sampleSize argument.

			const interpolantType = ( this instanceof QuaternionKeyframeTrack ) ? GLTFCubicSplineQuaternionInterpolant : GLTFCubicSplineInterpolant;

			return new interpolantType( this.times, this.values, this.getValueSize() / 3, result );

		};

		// Mark as CUBICSPLINE. `track.getInterpolation()` doesn't support custom interpolants.
		track.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = true;

	}

}

/**
 * @param {BufferGeometry} geometry
 * @param {GLTF.Primitive} primitiveDef
 * @param {GLTFParser} parser
 */
function computeBounds( geometry, primitiveDef, parser ) {

	const attributes = primitiveDef.attributes;

	const box = new Box3();

	if ( attributes.POSITION !== undefined ) {

		const accessor = parser.json.accessors[ attributes.POSITION ];

		const min = accessor.min;
		const max = accessor.max;

		// glTF requires 'min' and 'max', but VRM (which extends glTF) currently ignores that requirement.

		if ( min !== undefined && max !== undefined ) {

			box.set(
				new Vector3( min[ 0 ], min[ 1 ], min[ 2 ] ),
				new Vector3( max[ 0 ], max[ 1 ], max[ 2 ] )
			);

			if ( accessor.normalized ) {

				const boxScale = getNormalizedComponentScale( WEBGL_COMPONENT_TYPES[ accessor.componentType ] );
				box.min.multiplyScalar( boxScale );
				box.max.multiplyScalar( boxScale );

			}

		} else {

			console.warn( 'THREE.GLTFLoader: Missing min/max properties for accessor POSITION.' );

			return;

		}

	} else {

		return;

	}

	const targets = primitiveDef.targets;

	if ( targets !== undefined ) {

		const maxDisplacement = new Vector3();
		const vector = new Vector3();

		for ( let i = 0, il = targets.length; i < il; i ++ ) {

			const target = targets[ i ];

			if ( target.POSITION !== undefined ) {

				const accessor = parser.json.accessors[ target.POSITION ];
				const min = accessor.min;
				const max = accessor.max;

				// glTF requires 'min' and 'max', but VRM (which extends glTF) currently ignores that requirement.

				if ( min !== undefined && max !== undefined ) {

					// we need to get max of absolute components because target weight is [-1,1]
					vector.setX( Math.max( Math.abs( min[ 0 ] ), Math.abs( max[ 0 ] ) ) );
					vector.setY( Math.max( Math.abs( min[ 1 ] ), Math.abs( max[ 1 ] ) ) );
					vector.setZ( Math.max( Math.abs( min[ 2 ] ), Math.abs( max[ 2 ] ) ) );


					if ( accessor.normalized ) {

						const boxScale = getNormalizedComponentScale( WEBGL_COMPONENT_TYPES[ accessor.componentType ] );
						vector.multiplyScalar( boxScale );

					}

					// Note: this assumes that the sum of all weights is at most 1. This isn't quite correct - it's more conservative
					// to assume that each target can have a max weight of 1. However, for some use cases - notably, when morph targets
					// are used to implement key-frame animations and as such only two are active at a time - this results in very large
					// boxes. So for now we make a box that's sometimes a touch too small but is hopefully mostly of reasonable size.
					maxDisplacement.max( vector );

				} else {

					console.warn( 'THREE.GLTFLoader: Missing min/max properties for accessor POSITION.' );

				}

			}

		}

		// As per comment above this box isn't conservative, but has a reasonable size for a very large number of morph targets.
		box.expandByVector( maxDisplacement );

	}

	geometry.boundingBox = box;

	const sphere = new Sphere();

	box.getCenter( sphere.center );
	sphere.radius = box.min.distanceTo( box.max ) / 2;

	geometry.boundingSphere = sphere;

}

/**
 * @param {BufferGeometry} geometry
 * @param {GLTF.Primitive} primitiveDef
 * @param {GLTFParser} parser
 * @return {Promise<BufferGeometry>}
 */
function addPrimitiveAttributes( geometry, primitiveDef, parser ) {

	const attributes = primitiveDef.attributes;

	const pending = [];

	function assignAttributeAccessor( accessorIndex, attributeName ) {

		return parser.getDependency( 'accessor', accessorIndex )
			.then( function ( accessor ) {

				geometry.setAttribute( attributeName, accessor );

			} );

	}

	for ( const gltfAttributeName in attributes ) {

		const threeAttributeName = ATTRIBUTES[ gltfAttributeName ] || gltfAttributeName.toLowerCase();

		// Skip attributes already provided by e.g. Draco extension.
		if ( threeAttributeName in geometry.attributes ) continue;

		pending.push( assignAttributeAccessor( attributes[ gltfAttributeName ], threeAttributeName ) );

	}

	if ( primitiveDef.indices !== undefined && ! geometry.index ) {

		const accessor = parser.getDependency( 'accessor', primitiveDef.indices ).then( function ( accessor ) {

			geometry.setIndex( accessor );

		} );

		pending.push( accessor );

	}

	if ( ColorManagement.workingColorSpace !== LinearSRGBColorSpace && 'COLOR_0' in attributes ) {

		console.warn( `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ColorManagement.workingColorSpace}" not supported.` );

	}

	assignExtrasToUserData( geometry, primitiveDef );

	computeBounds( geometry, primitiveDef, parser );

	return Promise.all( pending ).then( function () {

		return primitiveDef.targets !== undefined
			? addMorphTargets( geometry, primitiveDef.targets, parser )
			: geometry;

	} );

}



return GLTFLoader})();
'use strict';
const T=THREE, V=(...a)=>new T.Vector3(...a), $=id=>document.getElementById(id), pi=Math.PI,
clamp=(a,b,c)=>Math.max(b,Math.min(a,c)), mix=T.MathUtils.lerp;
let seed=517,rand=()=> (seed=seed*16807%2147483647)/2147483647;
const scene=new T.Scene(), camera=new T.PerspectiveCamera(63,1,.18,1500),
renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
document.body.append(renderer.domElement);
renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFSoftShadowMap;
scene.fog=new T.FogExp2(0xbacddd,.00235);
// La raíz es fija. Evitar que fuerce actualizar incluso los rivales ocultos.
scene.matrixAutoUpdate=false;
function group(parent=scene){let a=new T.Group();parent.add(a);return a}
function mat(color,metalness=0,roughness=.72){return new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})}
function mesh(parent,g,m,x=0,y=0,z=0,cast=false){
 let a=new T.Mesh(g,m);a.position.set(x,y,z);a.castShadow=cast;a.receiveShadow=true;parent.add(a);return a}
const cube=new T.BoxGeometry();
function box(p,m,x,y,z,w,h,d,cast=false){let a=mesh(p,cube,m,x,y,z,cast);a.scale.set(w,h,d);return a}
function texture(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
// Poly Haven CC0 • Kloofendal 48d Partly Cloudy PureSky, Asphalt 02, Grass Path 2
function radiance(data){
 const raw=data,out=new Uint16Array(2048*1024*4),row=new Uint8Array(8192);
 let i=new TextDecoder().decode(raw.subarray(0,512)).indexOf('+X 2048\n')+8;
 const byte=()=>raw[i++];
 for(let y=0;y<1024;y++){
 i+=4;
 for(let c=0;c<4;c++){
 let j=c*2048,end=j+2048;
 while(j<end){let n=byte();if(!n)throw Error('HDR');if(n>128){let v=byte();row.fill(v,j,j+n-128);j+=n-128}else while(n--)row[j++]=byte()}}
 for(let x=0;x<2048;x++){
 let f=2**(row[6144+x]-136),j=4*((1023-y)*2048+x);
 for(let c=0;c<3;c++)out[j+c]=T.DataUtils.toHalfFloat(Math.min(32,row[c*2048+x]*f));
 out[j+3]=15360}}
 let t=new T.DataTexture(out,2048,1024,T.RGBAFormat,T.HalfFloatType);
 t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;t.mapping=T.EquirectangularReflectionMapping;return t}
const sky=radiance(hdr);hdr=null;scene.background=scene.environment=sky;scene.backgroundIntensity=.78;
function photo(src,n,linear=false){
 let t=new T.TextureLoader().load(src);
 if(!linear)t.colorSpace=T.SRGBColorSpace;
 t.anisotropy=12;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(n,n);return t}
const hemi=new T.HemisphereLight(0xf4faff,0xbda88d,.62);scene.add(hemi);
const sun=new T.DirectionalLight(0xffefda,3.3);scene.add(sun,sun.target);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:160});sun.shadow.mapSize.setScalar(matchMedia("(pointer:coarse)").matches?1024:2048);sun.shadow.normalBias=.018;
const dark=mat(0x101217),steel=mat(0x929da6,.58),white=mat(0xf4f4ec),red=mat(0xd72023),lime=mat(0xbfff19);
const asphalt=mat(0x99999d,0,.86),grass=mat(0xb6ac81);
asphalt.map=photo("./asphalt_02_diff.jpg",2);asphalt.normalMap=photo("./normal.jpg",2,true);asphalt.normalScale.setScalar(.35);
grass.map=photo("./grass_path_2_diff.jpg",180);
const trackParam=new URLSearchParams(location.search).get('pista')||'pegaso';
const sierra=trackParam==='sierra',tokyo=trackParam==='tokyo',trackId=tokyo?'tokyo':sierra?'sierra':'pegaso';
const trackName=tokyo?'Tokyo Neon':sierra?'Sierra':'MDR Pegaso';
if(tokyo){grass.map=texture(512,512,(c,w,h)=>{c.fillStyle='#080c15';c.fillRect(0,0,w,h);c.strokeStyle='#152136';c.lineWidth=3;for(let k=0;k<512;k+=64){c.beginPath();c.moveTo(k,0);c.lineTo(k,h);c.moveTo(0,k);c.lineTo(w,k);c.stroke()}});grass.map.repeat.set(90,90)}
mesh(scene,new T.PlaneGeometry(1400,1400),grass,0,-.035).rotation.x=-pi/2;
function makeRoute(id){return new T.CatmullRomCurve3((id==="tokyo"?[[0,70],[0,15],[0,-55],[12,-108],[52,-128],[102,-112],[132,-68],[172,-52],[185,-8],[165,42],[118,52],[88,22],[58,48],[76,98],[40,128],[4,108]]:id==="sierra"?[[0,70],[0,30],[0,-38],[10,-78],[45,-86],[65,-57],[94,-55],[130,-88],[161,-66],[152,-24],[107,2],[67,-16],[41,10],[70,40],[132,44],[152,79],[120,113],[69,92],[26,118],[2,99]]:[[0,70],[0,20],[0,-40],[0,-70],[5,-122],[38,-142],[68,-116],[58,-70],[93,-48],[144,-82],[177,-61],[175,18],[148,49],[101,27],[75,49],[88,105],[51,137],[10,122],[0,93]]).map(([x,z])=>V(x*1.26,0,z*1.26)),true)}
const curve=makeRoute(trackId);
for(const card of document.querySelectorAll('[data-track]')){
 const path=makeRoute(card.dataset.track),points=path.getSpacedPoints(160);
 const outline=points.map(p=>p.x.toFixed(1)+','+p.z.toFixed(1)).join(' ');
 card.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="-55 -200 350 400"><polyline points="'+outline+'" fill="none" stroke="currentColor" stroke-width="11" stroke-linejoin="round"/><circle cx="0" cy="88" r="16" fill="#ffca42" stroke="#142433" stroke-width="5"/></svg>');
 card.insertAdjacentHTML('beforeend','<span>'+Math.round(path.getLength()).toLocaleString('es-MX')+' m</span>')
}
const N=Math.ceil(curve.getLength()/2)*2, pts=curve.getSpacedPoints(N);
const tang=pts.map((p,i)=>pts[(i+1)%N].clone().sub(pts[(i+N-1)%N]).setY(0).normalize()),side=tang.map(t=>V(-t.z,0,t.x));
function strip(l,r,h,k,m,period=1,offset=0){
 let a=[],uv=[],idx=[];
 for(let i=0;i<=N;i++){
 let p=pts[i],s=side[i];a.push(p.x+l*s.x,h,p.z+l*s.z,p.x+r*s.x,k,p.z+r*s.z);
 uv.push(0,i/6,1,i/6);let j=i*2;if(i<N&&i%period===offset)idx.push(j,j+1,j+2,j+2,j+1,j+3)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();mesh(scene,g,m)}
{
const curbA=tokyo?new T.MeshBasicMaterial({color:new T.Color(.1,2.2,2.8)}):red;
const curbB=tokyo?new T.MeshBasicMaterial({color:new T.Color(2.5,.25,1.6)}):white;
const railNeon=tokyo?new T.MeshBasicMaterial({color:new T.Color(.15,2.4,3.1)}):white;
strip(-8.5,8.5,0,0,asphalt);
for(let s of [-1,1]){
 strip(s*8.2,s*8.35,.009,.009,tokyo?railNeon:white);
 [curbA,curbB].forEach((m,i)=>strip(s*8.5,s*9.45,.02,.105,m,2,i));
 strip(s*13,s*13,0,.76,tokyo?dark:steel);for(let h of [.18,.44,.7])strip(s*13,s*12.91,h,h+.07,tokyo&&h===.7?railNeon:white);
 for(let i=0;i<N;i+=4){let p=pts[i].clone().addScaledVector(side[i],s*13);box(scene,dark,p.x,.45,p.z,.13,.9,.13)}
}
}
const polePos=[],lampHead=new T.MeshBasicMaterial({color:0x333c48});
for(let i=6;i<N;i+=26){
 const p=pts[i],s=side[i],base=p.clone().addScaledVector(s,11);
 const arm=p.clone().addScaledVector(s,9.95);
 box(scene,steel,base.x,3.1,base.z,.16,6.2,.16,true);
 const bar=box(scene,steel,(base.x+arm.x)/2,6.12,(base.z+arm.z)/2,1.5,.11,.11);
 bar.lookAt(arm.x,6.12,arm.z);bar.rotateY(pi/2);
 const head=box(scene,lampHead,arm.x,6.04,arm.z,.65,.09,.38);
 head.lookAt(p.x,6.04,p.z);
 polePos.push({x:arm.x,z:arm.z});
}
const trackLamps=Array.from({length:5},()=>{const l=new T.PointLight(0xffe7bd,0,46,1.6);l.position.y=5.7;scene.add(l);return l});
function nearest(x,z){let best=Infinity,id=0;for(let i=0;i<N;i++){let d=(x-pts[i].x)**2+(z-pts[i].z)**2;if(d<best){best=d;id=i}}return id}
// Marcas de frenada y caucho en la línea de carrera
let rubber=mat(0xffffff);rubber.transparent=true;rubber.depthWrite=false;
{
rubber.map=texture(1024,1024,(c,w,h)=>{
 for(let i=0;i<700;i++){let a=rand()*6,d=(rand()-.5)*134+(rand()>.5?76:-76);c.fillStyle='rgba(16,13,12,'+rand()*.027+')';c.fillRect(512+d,0,rand()*16,h)}
 for(let i=0;i<7;i++){let x=310+rand()*330,y=rand()*760;for(let j=0;j<2;j++)for(let k=0;k<16;k++){c.fillStyle='#120e0b10';c.fillRect(x+j*148+rand()*16,y+rand()*34,2,160+rand()*55)}}});
rubber.map.repeat.y=.29;strip(-6,6,.005,.005,rubber);
if(!tokyo)for(let h=0;h<3;h++){
 let geo=new T.PlaneGeometry(1,1,440,1),pos=geo.attributes.position;
 for(let i=0;i<882;i++){let a=(i%441)*pi/220,r=290+h*115;
 let ht=18+17*h+11*Math.sin(5*a+h)+6*Math.sin(12*a)+3*Math.sin(25*a+h)+rand()*4;
 pos.setXYZ(i,80+r*Math.cos(a),i>440?-4:ht,r*Math.sin(a))}
 geo.computeVertexNormals();mesh(scene,geo,new T.MeshBasicMaterial({color:[0x596b65,0x788798,0x8594aa][h],side:T.DoubleSide}))}
}
function treeTexture(fall=false){
 return texture(512,768,(c,w,h)=>{
 function branch(x,y,l,a,d){
 let X=x+Math.sin(a)*l,Y=y-Math.cos(a)*l;
 c.strokeStyle='#40372c';c.lineWidth=d*d*.49;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
 if(d>1)for(let k=-1;k<2;k++)branch(X,Y,l*(.57+rand()*.23),a+k*.61+rand()*.46-.23,d-1);
 if(d<=2)for(let i=0;i<135;i++){
 let dx=(rand()+rand()-1)*53,dy=(rand()+rand()-1)*57;
 c.fillStyle='hsl('+(fall?10+rand()*34:66+rand()*33)+(fall?',87%,':',32%,')+((fall?34:19)+rand()*20-dy*.27+dx*.12)+'%)';
 c.beginPath();c.ellipse(X+dx,Y+dy,2+rand()*5,2+rand()*3,rand()*3,0,7);c.fill()}}
 c.translate(256,768);c.scale(.64,.83);c.translate(-256,-768);branch(256,775,199,0,6)})}
let trees=tokyo?[]:Array.from({length:5},()=>new T.MeshBasicMaterial({map:treeTexture(),side:T.DoubleSide,alphaTest:.46,color:0xbac2ad}));
const plane=new T.PlaneGeometry(1,1);
{
if(!tokyo){
for(let i=0;i<920;i++){
 let x=rand()*540-190,z=rand()*520-260,p=pts[nearest(x,z)],h=6+rand()*18;if(Math.hypot(x-p.x,z-p.z)<16||x<0&&x>-40&&Math.abs(z)<80)continue;
 for(let j=0;j<2;j++){let a=mesh(scene,plane,trees[i%5],x,h*.49,z,true);a.scale.set(h*.78,h,1);a.rotation.y=i+j*pi/2}}
for(let i=0;i<340;i++){
 let k=Math.floor(rand()*N),p=pts[k].clone().addScaledVector(side[k],12.7+rand()*7);
 if(p.x<0&&p.x>-40&&Math.abs(p.z)<78||p.distanceTo(pts[nearest(p.x,p.z)])<12)continue;
 let h=rand()<.36?3+rand()*4:11+rand()*16;
 for(let j=0;j<2;j++){let o=mesh(scene,plane,trees[i%5],p.x,h*.49,p.z,true);o.scale.set(h,h,1);o.rotation.y=j*pi/2+i}}
}else{
 const neons=[
  new T.MeshBasicMaterial({color:new T.Color(.1,2.8,3.6)}),
  new T.MeshBasicMaterial({color:new T.Color(3.4,.25,1.9)}),
  new T.MeshBasicMaterial({color:new T.Color(3.2,1.65,.15)}),
  new T.MeshBasicMaterial({color:new T.Color(1.4,3.1,.25)}),
  new T.MeshBasicMaterial({color:new T.Color(1.6,.45,3.5)})
 ];
 const towers=[0x0c111d,0x101726,0x090d16].map(col=>{
  const m=mat(col,.35,.55);
  m.map=texture(256,512,(c,w,h)=>{
   c.fillStyle='#'+col.toString(16).padStart(6,'0');c.fillRect(0,0,w,h);
   for(let y=12;y<h-10;y+=16)for(let x=10;x<w-10;x+=18){
    if(rand()<.55){c.fillStyle=rand()<.25?'#55e8ff':rand()<.2?'#ff6ad5':'#ffd89b';c.fillRect(x,y,8,9)}
   }
  });
  m.emissiveMap=m.map;m.emissive=new T.Color(0x90a8c8);m.emissiveIntensity=.42;return m
 });
 for(let i=20;i<N;i+=36){
  const p=pts[i],s=side[i],ang=Math.atan2(tang[i].x,tang[i].z);
  if(Math.abs(p.x)<10&&Math.abs(p.z-43)<24)continue;
  const neonMat=neons[(i/36)%2|0];
  for(const k of [-1,1]){
   const base=p.clone().addScaledVector(s,k*13.4);
   const pil=box(scene,dark,base.x,3.3,base.z,.42,6.6,.42,true);pil.rotation.y=ang;
   const bar=p.clone().addScaledVector(s,k*13.1);
   const stripPil=box(scene,neonMat,bar.x,3.2,bar.z,.12,5.6,.18);stripPil.rotation.y=ang;
  }
  const topBeam=box(scene,dark,p.x,6.55,p.z,27.4,.42,.52,true);topBeam.rotation.y=ang;
  const topNeon=box(scene,neonMat,p.x,6.22,p.z,26.2,.18,.6);topNeon.rotation.y=ang;
 }
 const words=['TOKYO NIGHT','WANGAN EXPRESS','渋谷 SHIBUYA','RODRICGT3','夜明け TURBO','東京 GT3','CAPITAL LOOP','MIDNIGHT'];
 let bi=0;
 for(let i=0;i<115;i++){
  const bx=i<24?(i%2?-28-rand()*26:22+rand()*26):rand()*440-120;
  const bz=i<24?rand()*210-105:rand()*400-200;
  const bw=10+rand()*12,bd=10+rand()*12,bh=24+rand()*56;
  const p=pts[nearest(bx,bz)];
  if(Math.hypot(bx-p.x,bz-p.z)<19+Math.max(bw,bd)*.62)continue;
  if(bx<8&&bx>-46&&Math.abs(bz)<80)continue;
  const tw=towers[i%towers.length],nm=neons[i%neons.length],nm2=neons[(i+2)%neons.length];
  box(scene,tw,bx,bh*.5,bz,bw,bh,bd,true);
  box(scene,nm,bx,bh-.6,bz,bw+.35,.55,bd+.35);
  if(i%2===0)box(scene,nm2,bx,bh*.55,bz,bw+.25,.35,bd+.25);
  if(i%3===0){
   const dir=Math.atan2(p.x-bx,p.z-bz),signH=5+rand()*6,signW=bw*.78;
   const bm=new T.MeshBasicMaterial({color:new T.Color(1.6,1.6,1.6)});
   const colA=['#00f0ff','#ff2a9d','#ffb800','#a6ff1e'][i%4],label=words[bi++%words.length];
   bm.map=texture(512,192,(c,w,h)=>{c.fillStyle='#080d18';c.fillRect(0,0,w,h);c.strokeStyle=colA;c.lineWidth=10;c.strokeRect(8,8,w-16,h-16);c.fillStyle=colA;c.font='italic 900 54px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(label,w/2,h/2)});
   const b=mesh(scene,plane,bm,bx+Math.sin(dir)*(bd*.5+.4),bh*.42,bz+Math.cos(dir)*(bw*.5+.4));
   b.scale.set(signW,signH,1);b.rotation.y=dir;
  }
 }
}
function surface(w,h,draw){let m=mat(0xffffff,.08,.58);m.map=texture(w,h,draw);return m}
let garage=surface(512,320,(c,w,h)=>{
 c.fillStyle='#222733';c.fillRect(0,0,w,h);
 for(let i=0;i<32;i++){c.fillStyle=i%2?'#7e8790':'#858d96';c.fillRect(17,i*10,478,8);c.fillStyle='#596167';c.fillRect(17,i*10+8,478,2)}
 for(let i=0;i<5;i++){c.fillStyle='#1b232d';c.fillRect(46+i*88,90,72,37);c.fillStyle='#45535d';c.fillRect(49+i*88,94,66,13)}
 c.fillStyle='#ba3727';c.fillRect(0,246,w,14)});
let windows=surface(512,256,(c,w,h)=>{
 for(let j=0;j<4;j++){let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#97afc5');g.addColorStop(.57,'#cbd3d6');g.addColorStop(.58,'#414e4f');g.addColorStop(1,'#273138');c.fillStyle=g;c.fillRect(j*128+3,5,121,h-10)}
 c.fillStyle='#151e24';for(let i=0;i<5;i++)c.fillRect(i*128,0,5,h);c.fillRect(0,68,w,6)});
let concrete=surface(512,256,(c,w,h)=>{
 c.fillStyle='#b6b4ae';c.fillRect(0,0,w,h);for(let i=0;i<20000;i++){c.fillStyle=rand()<.5?'#30333420':'#fff2';c.fillRect(rand()*w,rand()*h,2,2)}
 for(let i=0;i<4;i++){c.fillStyle='#1e19183f';c.fillRect(i*128,0,2,h);c.fillRect(0,i*64,w,1)}});
box(scene,concrete,-21,3,0,14,6,126,true);
box(scene,carbonPit(),-20,6.24,0,18,.29,130,true);
function carbonPit(){return mat(0x33404a)}
box(scene,white,-19,6.45,0,16,.135,130,true);
box(scene,steel,-12.4,3.47,0,3.52,.178,127,true);
box(scene,red,-10.64,3.5,0,.098,.18,127);
for(let i=-60;i<=60;i+=6){
 box(scene,garage,-13.9,1.6,i,.35,3.2,5.2);box(scene,windows,-13.88,4.78,i,.3,2.35,5.88);
 box(scene,steel,-13.45,1.7,i-2.86,.33,3.42,.22,true);
 let n=surface(160,120,(c,w,h)=>{c.fillStyle='#131924';c.fillRect(0,0,w,h);c.fillStyle='white';c.font='bold 88px Arial';c.textAlign='center';c.fillText(('0'+(11+i/6)).slice(-2),80,92)});
 box(scene,n,-10.65,3.28,i,.12,.63,.83);
 for(let h of [3.85,4.43])box(scene,steel,-10.89,h,i,.051,.052,6);
 box(scene,steel,-10.89,3.99,i,.07,.93,.07)}
box(scene,windows,-21,4.71,63.04,13.6,2.38,.14);
box(scene,garage,-18,1.62,63.05,5.3,3.22,.16);
for(let i=0;i<N;i+=32){
 let p=pts[i].clone().addScaledVector(side[i],12.2);
 box(scene,steel,p.x,4,p.z,.108,8,.108,true);
 box(scene,dark,p.x,8,p.z,1.37,.52,.26,true);
 for(let j=-1;j<=1;j++)box(scene,white,p.x+j*.424,8,p.z+.144,.373,.42,.05)}
for(let x of [-8,8])box(scene,dark,x,3,43,.45,6,.45,true);
let sign=mat(0xffffff);sign.map=texture(2048,256,(c,w,h)=>{c.fillStyle=tokyo?'#070b14':'#101925';c.fillRect(0,0,w,h);if(tokyo){c.strokeStyle='#28e8ff';c.lineWidth=10;c.strokeRect(10,10,w-20,h-20)}c.fillStyle=tokyo?'#28e8ff':'#ccff32';c.font='italic 900 158px Arial';c.textAlign='center';c.fillText(tokyo?'///  TOKYO  •  WANGAN':sierra?'///  SIERRA    •    MX':'///  PEGASO    •    MDR',1024,185)});
if(tokyo){sign.emissiveMap=sign.map;sign.emissive=new T.Color(0xffffff);sign.emissiveIntensity=1.65}
box(scene,sign,0,6,43,17,2,.55,true);
for(let j=0;j<2;j++)for(let i=0;i<24;i++)box(scene,(i+j)%2?white:dark,i*.5-5.75,.012,70+j*.5,.5,.018,.5);
for(let i=0;i<12;i++)box(scene,white,i%2?3:-3,.01,61-i*9,2,.01,.12);
}
if(sierra){
 const seats=mat(0xffffff),stairs=mat(0xffffff);
 seats.map=photo('models/grada644.png',1);stairs.map=photo('models/grada405.png',1);
 for(let i=-4;i<=4;i++){
 const z=i*9;
 for(let row=0;row<8;row++)box(scene,i%3?seats:stairs,17+row,.32*row,z,1,.65*row+.65,9);
 box(scene,steel,25,4,z,.22,8,.22,true);
 box(scene,steel,20,8,z,12,.22,9,true).rotation.z=-.12;
 }
}
// Carrocería por secciones transversales
let car,body,wheels,finishes,tail,ready=false,paint;
const accents=Object.fromEntries(['paint','rim','trim'].map(k=>[k,{value:new T.Vector3(-1,-1,-1)}]));
// Conservar los píxeles de la estampa y las sombras del mapa base.
function customize(m,id,info,accentsForCar=accents){
 if(info.locked)return;
 const part=id===info.paint?'paint':info.rims.includes(id)?'rim':info.trim.includes(id)?'trim':null;
 if(!part)return;
 const cabin=info.key==="sf90"&&part==="trim";
 const treatment=info.key==='porsche'?(part==='paint'?'body':'green'):['tesla','sf90','mclaren','mustang','sto'].includes(info.key)&&part==='rim'?'truck':'finish';
 const factor=['sf90','jesko','apollo','carreragt','p918','mclaren','mustang','sterrato','sto'].includes(info.key)||info.key==='turbo'||info.key==='c8'||info.key==='revuelto';
 m.customProgramCacheKey=()=>info.key+part+treatment+id;
 m.onBeforeCompile=shader=>{
 shader.uniforms.accent=accentsForCar[part];
 const hasRimSticker=info.key==='porsche'&&part==='paint';
 if(hasRimSticker)shader.uniforms.rimAccent=accentsForCar.rim;
 if(cabin||treatment==='truck')shader.vertexShader='varying vec3 tirePos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntirePos=position;');
 shader.fragmentShader=(cabin||treatment==='truck'?'varying vec3 tirePos;\n':'')+'uniform vec3 accent;'+(hasRimSticker?'uniform vec3 rimAccent;':'')+'\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 ${treatment==='body'?`if(accent.r>=0.||rimAccent.r>=0.){
 vec3 base=diffuseColor.rgb;
 float hi=max(base.r,max(base.g,base.b));
 float mask=smoothstep(.09,.43,(base.g-max(base.r,base.b))/max(base.g,.006));
 float neutral=1.-smoothstep(.03,.24,(hi-min(base.r,min(base.g,base.b)))/max(.001,hi));
 if(accent.r>=0.)diffuseColor.rgb=mix(diffuseColor.rgb,accent*base*1.52,neutral);
 if(rimAccent.r>=0.)diffuseColor.rgb=mix(diffuseColor.rgb,rimAccent*clamp(.18+base.g*1.6,.18,1.4),mask);
 }`:`if(accent.r>=0.){
 vec3 base=diffuseColor.rgb;
 float hi=max(base.r,max(base.g,base.b));
 float mask=smoothstep(.09,.43,(base.g-max(base.r,base.b))/max(base.g,.006));
 ${treatment==='green'?'diffuseColor.rgb=mix(base,accent*clamp(.18+base.g*1.6,.18,1.4),mask);':
 treatment==='truck'?'if(length(tirePos.yz)<'+(info.key==='tesla'?'.302':info.key==='mclaren'?'.265':info.key==='mustang'||info.key==='sto'?'.260':'.277')+')diffuseColor.rgb=accent*(.84+.35*hi);':
 cabin?'if(abs(tirePos.x)<.65 && tirePos.z>-.78 && tirePos.z<.77 && tirePos.y<1.08)diffuseColor.rgb=accent*(.38+.62*hi);':
 (info.key==='mustang'||info.key==='sto')&&part==='paint'?'diffuseColor.rgb=accent*(.62+.38*hi);':
 factor?'diffuseColor.rgb=accent*(.25+.75*hi);':
 'diffuseColor.rgb=accent*clamp(hi*1.3+'+(part==='trim'?'.09':'.0')+',0.,1.);'}
 }`}`)}
}
function releaseVehicle(root){
 if(!root)return;
 root.removeFromParent();
 const materials=new Set(),textures=new Set();
 root.traverse(o=>{if(o.isMesh){o.geometry.dispose();materials.add(o.material)}});
 for(const m of materials){
 if(m===shade)continue;
 for(const [key,t] of Object.entries(m))if(key!=='envMap'&&t?.isTexture)textures.add(t);
 m.dispose()}
 for(const t of textures){t.dispose();t.image?.close?.()}}
// Al separar ruedas se conservan atributos de otras piezas. Retirar solo índices sin uso.
function compactPart(g){
 const src=g.index.array,n=g.attributes.position.count;
 const map=new Uint32Array(n);
 let used=0;
 for(let i=0;i<src.length;i++)if(!map[src[i]])map[src[i]]=++used;
 if(used===n)return;
 for(const a of Object.values(g.attributes)){
  const width=a.itemSize,buf=new Float32Array(used*width);
  for(let i=0;i<n;i++)if(map[i]){
   const dest=(map[i]-1)*width;
   for(let j=0;j<width;j++)buf[dest+j]=a.array[i*width+j]
  }
  a.array=buf;a.count=used
 }
 const idx=used<65535?new Uint16Array(src.length):new Uint32Array(src.length);
 for(let i=0;i<src.length;i++)idx[i]=map[src[i]]-1;
 g.setIndex(new T.BufferAttribute(idx,1));g.computeBoundingBox();g.computeBoundingSphere()
}
async function buildCar(buffer,keyName,npc=false){
 const info=lineup[keyName],audi=keyName==='audi';
 if(!npc)stage(72,'MONTANDO '+info.name.toUpperCase());
 const gltf=await new GLTFLoader().parseAsync(buffer,'');
 const root=gltf.scene;root.scale.multiplyScalar(info.scale||1);root.rotateOnWorldAxis(V(0,1,0),info.angle??pi);root.updateMatrixWorld(true);
 let bounds=new T.Box3().setFromObject(root,true),center=bounds.getCenter(V());
 root.position.add(V(-center.x,.007-bounds.min.y,-center.z));root.updateMatrixWorld(true);
 const car=new T.Group(),body=group(car),wheels=[],finishes=new Set(),sets=new Map(),hubs=new Map();
 let paint,tail;
 root.traverse(o=>{
 if(!o.isMesh)return;
 const g=o.geometry.clone().applyMatrix4(o.matrixWorld),m=o.material;
 let id=gltf.parser.associations.get(m)?.materials;
 if(id==null)id=gltf.parser.json.materials.findIndex(a=>a.name===m.name);
 if(info.skip?.includes(id))return;
 if(keyName==='rexy'&&[2,3,4].includes(id)){m.transparent=false;m.depthWrite=true;m.opacity=1;m.alphaTest=0}
 if(o.matrixWorld.determinant()<0){
 if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));
 const idx=g.index.array;
 for(let i=0;i<idx.length;i+=3){const a=idx[i];idx[i]=idx[i+2];idx[i+2]=a}
 }
 const rolling=info.roll.includes(id)||info.fixed?.includes(id);
 function add(piece,corner,altId=id,altMat=m){
 let k=altId+':'+corner;if(!sets.has(k))sets.set(k,{m:altMat,id:altId,parts:[],corner});sets.get(k).parts.push(piece)}
 if(keyName==='mclaren'&&id===10||keyName==='sto'&&id===15){
  const a=g.attributes.position,front=[],rear=[];
  for(let k=0;k<(g.index?.count??a.count);k+=3){
   const i0=g.index?g.index.getX(k):k,i1=g.index?g.index.getX(k+1):k+1,i2=g.index?g.index.getX(k+2):k+2;
   const cz=(a.getZ(i0)+a.getZ(i1)+a.getZ(i2))/3;
   (cz>0?rear:front).push(i0,i1,i2)
  }
  if(front.length){const p=g.clone();p.setIndex(front);add(p,'',id,m)}
  if(rear.length){const p=g.clone();p.setIndex(rear);add(p,'',1001,m.clone())}
  return
 }
 if(!rolling){add(g,'');return}
 g.computeBoundingBox();let c=g.boundingBox.getCenter(V());
 if(keyName==='apollo'||keyName==='carreragt'){
 for(const sx of [-1,1])for(const sz of [-1,1]){
 const a=g.attributes.position,ids=[];
 for(let k=0;k<(g.index?.count??a.count);k+=3){
 const i=g.index?g.index.getX(k):k;
 if(a.getX(i)*sx>0&&a.getZ(i)*sz>0)ids.push(i,g.index?g.index.getX(k+1):k+1,g.index?g.index.getX(k+2):k+2)
 }
 if(ids.length){const piece=g.clone();piece.setIndex(ids);add(piece,sx+'/'+sz)}
 }
 }else if(keyName==='turbo'&&id===20){
  const a=g.attributes.position,bodyIds=[],wheelIds=[];
  for(let k=0;k<(g.index?.count??a.count);k+=3){
   const i0=g.index?g.index.getX(k):k,i1=g.index?g.index.getX(k+1):k+1,i2=g.index?g.index.getX(k+2):k+2;
   const cx=(a.getX(i0)+a.getX(i1)+a.getX(i2))/3,cy=(a.getY(i0)+a.getY(i1)+a.getY(i2))/3,cz=(a.getZ(i0)+a.getZ(i1)+a.getZ(i2))/3;
   const isWheel=Math.abs(cx)>.6&&cy<.68&&(cz<-.88||cz>.8&&cz<1.62);
   (isWheel?wheelIds:bodyIds).push(i0,i1,i2)
  }
  if(bodyIds.length){const piece=g.clone();piece.setIndex(bodyIds);add(piece,'')}
  if(wheelIds.length){const piece=g.clone();piece.setIndex(wheelIds);add(piece,Math.sign(c.x)+'/'+Math.sign(c.z))}
 }else if(keyName==='tesla'){
 for(let sign of [-1,1]){
 let piece=g.clone(),indices=[],a=piece.attributes.position;
 for(let k=0;k<g.index.count;k+=3)if(Math.sign(a.getX(g.index.getX(k)))===sign)indices.push(g.index.getX(k),g.index.getX(k+1),g.index.getX(k+2));
 if(indices.length){piece.setIndex(indices);add(piece,sign+'/'+Math.sign(c.z))}}
 }else add(g,(keyName==='sterrato'&&id===0&&/caliper/i.test(o.name+(o.parent?.name||''))?'fix:':'')+Math.sign(c.x)+'/'+Math.sign(c.z))
 });
 root.traverse(o=>{if(o.isMesh)o.geometry.dispose()});
 // Solo se copia cada atributo una vez al búfer definitivo.
 for(let {m,id,parts,corner} of sets.values()){
 let geo=new T.BufferGeometry(),count=parts.reduce((a,g)=>a+g.attributes.position.count,0);
 for(let name of ['position','normal','uv','uv1','color']){
 if(!parts.some(g=>g.attributes[name]))continue;
 let size=name==='uv'||name==='uv1'?2:3,buf=new Float32Array(count*size),p=0;
 for(let g of parts){let attr=g.attributes[name],end=p+g.attributes.position.count*size;
 if(!attr){buf.fill(1,p,end);p=end;continue}
 if(!attr.isInterleavedBufferAttribute&&attr.itemSize===size&&!attr.normalized){buf.set(attr.array,p);p=end;continue}
 for(let i=0;i<attr.count;i++){buf[p++]=attr.getX(i);buf[p++]=attr.getY(i);if(size===3)buf[p++]=attr.getZ(i)}}
 geo.setAttribute(name,new T.BufferAttribute(buf,size))}
 let indices=new (count>65535?Uint32Array:Uint16Array)(parts.reduce((a,g)=>a+(g.index?.count??g.attributes.position.count),0)),base=0,pos=0;
 for(let g of parts){let n=g.attributes.position.count;for(let i=0;i<(g.index?.count??n);i++)indices[pos++]=base+(g.index?g.index.getX(i):i);base+=n}
 for(const g of parts)g.dispose();
 parts.length=0;geo.setIndex(new T.BufferAttribute(indices,1));geo.computeBoundingBox();
 if(npc&&mobileGPU){for(const k of ['normalMap','roughnessMap','metalnessMap','aoMap']){m[k]?.dispose?.();m[k]=null}}
 if((!npc||!mobileGPU)&&!info.locked&&id===info.paint&&!m.isMeshPhysicalMaterial){let upgraded=new T.MeshPhysicalMaterial();T.MeshStandardMaterial.prototype.copy.call(upgraded,m);m=upgraded}
 if(keyName==='gt3r'&&!m.map){
 if(id===info.paint){m.color.setHex(0x0965b4);m.metalness=.48;m.roughness=.23;
 m.customProgramCacheKey=()=>'gt3r-club';
 m.onBeforeCompile=shader=>{
 const varying='varying vec3 panel;\n';
 shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npanel=position;');
 shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float lane=abs(panel.x-.32);
 if(lane<.075 || abs(lane-.1)<.009)diffuseColor.rgb=vec3(.88,.95,1.);
 if(panel.y<.18)diffuseColor.rgb=vec3(.013,.018,.025);
 if(abs(panel.x)>.82 && panel.y>.21 && panel.y<.25)diffuseColor.rgb=vec3(.95,.5,.015);`)
 }}
 else if(/CALIPER/.test(m.name))m.color.setHex(0xffb800);
 else if(/EXT_RIM|EXT_RADIATOR|EXT_Mechanics|EXT_EXALTS|INT_|CHASSIS|STEER|SPARCO/.test(m.name)){m.color.setHex(0x444950);m.metalness=.72}
 }
 customize(m,id,info,npc?npc.colors:accents);if(keyName==="tesla"&&m.transmission){m.transmission=0;m.transparent=true;m.opacity=.4;m.depthWrite=false}
 if(id===info.paint)paint=m;if(!info.locked&&id===info.paint){m.clearcoat=1;m.clearcoatRoughness=.065;m.metalness=.35;m.roughness=.17;m.specularIntensity=1}
 if(keyName==='turbo'){
 if(id===21){
  m.transparent=true;m.opacity=.16;m.depthWrite=false;m.side=T.FrontSide;
  m.color.setHex(0x8caabc);m.roughness=.085;m.metalness=.16;finishes.add(m)
 }
 if([8,29,30].includes(id)){m.color.setHex(0x26303a);m.roughness=.29;m.metalness=.62;finishes.add(m)}
 if(id===17){m.roughness=.17;m.metalness=.88;finishes.add(m)}
 if(id===27){m.polygonOffset=true;m.polygonOffsetFactor=-3;m.polygonOffsetUnits=-3}
 }
 if(id===info.glass||keyName==='carreragt'&&[6,77,78].includes(id)){m.transmission=0;m.transparent=true;m.opacity=.36;m.depthWrite=false;m.color.setHex(0x264051);m.side=T.FrontSide}
 if(id===info.tail&&keyName!=='mclaren'&&keyName!=='sto'||(keyName==='mclaren'||keyName==='sto')&&id===1001)tail=m;
 if(id===info.tail&&(audi||keyName==="porsche")){m.transmission=0;m.opacity=.86;m.color.setHex(0x730302)}
 if(id===info.paint)wearShader(m,npc?npc.marks:scars);
 const exterior=id===info.paint||id===info.glass||id===info.tail;
 let obj=mesh(body,geo,m,0,0,0,(!npc||!mobileGPU)&&id===info.paint);
 obj.receiveShadow=!m.transparent;
 if(!exterior)obj.layers.set(1)
 if(npc&&id===info.paint){m.envMapIntensity=1.15;m.roughness=.24}
 if(npc&&id===info.tail&&m.emissive)m.emissive.setHex(0x9c0711);
 if(keyName==='turbo'&&id===21){
 // Ajusta cada módulo al cristal curvo del faro.
 const led=new T.MeshBasicMaterial({color:new T.Color(3.2,3.8,4.4)}),lens=new T.SphereGeometry(1,12,8);
 const normal=V(0,.78,-.63).normalize();
 for(const sign of [-1,1])for(const dx of [-.063,.063])for(const h of [-.068,.068]){
 const origin=V(sign*(.699+dx),.721+h*.63,-1.739+h*.78+dx*.34).addScaledVector(normal,.45);
 const hit=new T.Raycaster(origin,normal.clone().negate(),0,.7).intersectObject(obj,false)[0];
 if(!hit)continue;
 const bulb=mesh(body,lens,led);
 bulb.position.copy(hit.point).addScaledVector(normal,-.008);
 bulb.quaternion.setFromUnitVectors(V(0,0,1),normal);
 bulb.scale.set(.026,.014,.012)
 }
 }
 if(corner){
 let fix=corner.startsWith('fix:'),hubKey=fix?corner.slice(4):corner,assembly=hubs.get(hubKey);
 if(!assembly){let hub=group(car),wheel=group(hub);assembly={hub,wheel};hubs.set(hubKey,assembly)}
 if(info.tires.includes(id)){if(keyName==="tesla"||keyName==="apollo"||keyName==="carreragt"){geo.boundingBox.makeEmpty();for(let i of indices)geo.boundingBox.expandByPoint(V().fromBufferAttribute(geo.attributes.position,i))}const center=geo.boundingBox.getCenter(V());if(keyName==='tesla'){center.x=parseInt(hubKey)*.91;center.y=geo.boundingBox.min.y+.007+(center.z<0?.49:.48)}assembly.hub.position.copy(center);assembly.z=center.z;assembly.y=center.y;wheels.push(assembly)}
 const fixed=fix||info.fixed?.includes(id);
 (fixed?assembly.hub:assembly.wheel).add(obj)}
 if(!info.locked&&[info.paint,info.glass,...info.rims,info.key==="porsche"?12:2].includes(id))finishes.add(m)}
 if(!paint||wheels.length!==4)throw Error('Modelo incompleto');
 for(const {hub,wheel} of wheels)for(const piece of [...wheel.children,...hub.children])if(piece.isMesh)piece.geometry.translate(-hub.position.x,-hub.position.y,-hub.position.z);
 info.length=bounds.max.z-bounds.min.z;info.height=bounds.max.y-bounds.min.y;
 info.axle=Math.max(...wheels.map(w=>w.z))-Math.min(...wheels.map(w=>w.z));
 info.hitbox=outline.map(([a,b])=>[a*info.length/4.68,b*(keyName==='tesla'?1.07:1)]);
 if(!npc)for(let s of [-1,1]){
  let ly=audi?.74:.58,lz=-info.length*.48;
  let lamp=new T.SpotLight(0xeef6ff,0,92,.56,.88,1.15);lamp.position.set(.69*s,ly,lz);lamp.target.position.set(s*.9,-.2,lz-18);lamp.userData.headlamp=true;
  body.add(lamp,lamp.target)
 }
 mesh(car,new T.PlaneGeometry(3.5,info.length*1.47),shade,0,.041).rotation.x=-pi/2;
 if(npc)car.traverse(o=>{
  if(!o.isMesh)return;
  if(o.material!==shade&&o.geometry.index&&['apollo','carreragt','turbo','tesla','mclaren','sto'].includes(keyName))compactPart(o.geometry);
  o.updateMatrix();o.matrixAutoUpdate=false
 });
 return {car,body,wheels,finishes,paint,tail}}
function installVehicle(model,next){
 releaseVehicle(car);
 ({car,body,wheels,finishes,paint,tail}=model);
 if(audio){motor.dispose();motor=crearMotor(audio,next)}
 active=next;spec=lineup[active];audi=active==='audi';ready=true;part='paint';
 tint=readPref('pegasoPaint');tonesByPart={paint:tint,rim:readPref('cg-rim'),trim:readPref('cg-trim')};
 fixedBest=+readPref('pegasoLap')||Infinity;best=Infinity;
 const name=spec.name;
 $('garage').disabled=!!spec.locked;
 $('garage').lastChild.nodeValue=spec.locked?'Edición fija':'Garaje';
 document.querySelector('#tag b').textContent=name;
 document.querySelector('#tag small').textContent=spec.brand.toUpperCase();
 $('shopName').lastChild.nodeValue='Taller '+spec.name;
 document.querySelector('#options h3').textContent=trackName+'　/　'+name;
 document.querySelector('aside section small').textContent=(tokyo?'TOKYO · JP':sierra?'SIERRA · MX':'TOLUCA · MX')+'　/　'+name;
 for(const m of finishes)m.envMapIntensity=1.26;
 $('play').disabled=false;reset();home();recolor();applyCarLights(timeMode);stage(93,'ILUMINANDO EL GARAJE');
}
const uiTick=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
async function switchCar(next){
 if(!ready||!lobby||paused||active===next)return;
 if(started&&!confirm('Cambiar de coche reinicia la vuelta actual. ¿Continuar?'))return;
 ready=false;
 window.showLoading?showLoading('DESCARGANDO '+lineup[next].name.toUpperCase(),12):(($('loading').classList.remove('fade')),stage(12,'CARGANDO '+lineup[next].name.toUpperCase()));
 await uiTick();
 try{
 const buf=await get(lineup[next].file);
 stage(52,'CONSTRUYENDO '+lineup[next].name.toUpperCase());await uiTick();
 const model=await buildCar(buf,next);
 stage(78,'PREPARANDO LUCES Y AUDIO');await uiTick();
 installVehicle(model,next);storeSetting('cgVehicle',active);
 stage(92,'OPTIMIZANDO PISTA');await uiTick();
 prewarmRace();showroom(performance.now());stage(100,'LISTO');await uiTick();
 }catch(e){console.error(e);ready=true;stage(0,'No se pudo cargar el vehículo. Conservas el anterior.');await new Promise(resolve=>setTimeout(resolve,2200))}
 window.hideLoading?hideLoading():$('loading').classList.add('fade')}

document.title='RODRICGT3 Videogame | '+trackName;document.querySelector('aside section b').textContent=trackName;
montarCatalogo(()=>active,switchCar);
let shade=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:texture(128,128,(c)=>{let g=c.createRadialGradient(64,64,18,64,64,64);g.addColorStop(0,'#000c');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,128,128)})});
// Composición HDR, halo y viñeta
const mobileGPU=matchMedia("(pointer:coarse)").matches;
let rt=new T.WebGLRenderTarget(1,1,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,samples:mobileGPU?0:2});
let post=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
const fx=new T.ShaderMaterial({uniforms:{src:{value:rt.texture},velocity:{value:0},before:{value:null},wind:{value:1}},
vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`varying vec2 v;uniform sampler2D src;uniform float velocity,wind;uniform sampler2D before;
void main(){
vec2 d=v-.5; float r=dot(d,d);vec3 c=texture2D(src,v).rgb;
vec3 center=c;for(int i=1;i<=4;i++){float f=float(i);c+=velocity==0.?center:texture2D(src,v-d*r*f*.012*velocity).rgb;
c+=max(texture2D(src,v+vec2(cos(f*1.57),sin(f*1.57))*.003).rgb-1.2,0.)*.12;}
if(wind<1.){
 float p=wind*wind*(3.-2.*wind);
 float edge=p*1.8-.4+sin(v.y*11.+p*8.)*.045+sin(v.y*31.-p*9.)*.016;
 float h=v.x-edge;
 float weight=1.-smoothstep(.0,.34,abs(h));
 float streak=pow(max(0.,sin(237.*v.y+sin(v.x*4.-wind*18.)*2.)),18.);
 vec2 drift=vec2(.052,.003*sin(v.x*13.+wind*10.))*weight;
 vec3 old=texture2D(before,clamp(v-drift,0.,1.)).rgb;
 c=mix(c,old*5.,smoothstep(-.29,.29,h));
 c+=weight*(.33+streak*.49)*vec3(.87,.95,1.);
}
vec3 bloom=vec3(0.);
for(int j=0;j<4;j++){
 float a=float(j)*2.39996;
 vec2 dir=vec2(cos(a)*.58,sin(a));
 bloom+=max(texture2D(src,v+dir*(.005+.002*float(j))).rgb-1.45,vec3(0.));}
c+=bloom*.067*(wind>=1.?1.:0.);
c*=.184*(1.-r*.46);c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),1.);}`});
mesh(post,new T.PlaneGeometry(2,2),fx);
const touchMedia=matchMedia('(pointer:coarse),(max-height:560px),(max-width:850px)'),touchUI=()=>touchMedia.matches;
onresize=()=>{let w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;renderer.setSize(w,h);let scale=Math.min(devicePixelRatio,touchUI()?1.5:1.85,Math.sqrt((touchUI()?1050000:2400000)/(w*h)));renderer.setPixelRatio(scale);camera.aspect=w/h;camera.updateProjectionMatrix();rt.setSize(Math.floor(w*scale),Math.floor(h*scale))};onresize();
try{screen.orientation?.lock?.('landscape')?.catch(()=>{})}catch{}
// Modelo bicicleta con fuerzas laterales limitadas por la carga de cada eje
let x,z,yaw,u,v,spin,steer,ax,ay,idx,time,best=Infinity,count,checkpoint,started,camYaw,rpm,gear,bump,brake;
const hint=()=>touchUI()?'PISA GAS A LA DERECHA · DESLIZA EL VOLANTE':'PULSA W O ↑ PARA SALIR';
let analog=0,stickID=null,held={},tint='',sensitivity=1,paused=false;
const laps=[];let steeringOrigin=0;
try{tint=localStorage.getItem('pegasoPaint')||'';$('sens').value=localStorage.getItem('pegasoSteer')||100}catch{}
function prefKey(k){if(k==='pegasoLap')k=tokyo?'tokyoLap':sierra?'sierraLap':k;if(k==='pegasoSteer'||k==='cgVehicle')return k;return (active==='porsche'?'':audi?'rs6-':active+'-')+k}
function readPref(k){try{return localStorage.getItem(prefKey(k))||''}catch{return ''}}
function storeSetting(k,v){try{localStorage.setItem(prefKey(k),v)}catch{}}
let part='paint',tonesByPart={paint:tint,rim:'',trim:''};
try{for(const k of ['rim','trim'])tonesByPart[k]=localStorage.getItem('cg-'+k)||''}catch{}
function recolor(){
 if(!paint)return;invalidateView();
 accents.paint.value.set(...(tint?new T.Color(tint).toArray():[-1,-1,-1]));
 for(let k of ['rim','trim']){
 const color=tonesByPart[k];
 accents[k].value.set(...(color?new T.Color(color).toArray():[-1,-1,-1]))}
 const selected=tonesByPart[part];let match=false;
 for(let b of document.querySelectorAll('[data-color]')){
 let active=b.dataset.color===selected;match||=active;b.classList.toggle('selected',active)}
 for(let b of document.querySelectorAll('[data-part]'))b.classList.toggle('active',b.dataset.part===part);
 $('custom').classList.toggle('selected',!match);
 $('custom').value=selected||'#46a5ed';
 $('paintTitle').textContent={paint:'Acabado exterior',rim:'Pintura de los rines',trim:'Acentos del habitáculo'}[part]}
for(let b of document.querySelectorAll('[data-part]'))b.onclick=()=>{part=b.dataset.part;recolor()};
const workshop=garageUI({get:()=>tonesByPart,focus:()=>part,
 set:value=>{tonesByPart=value;tint=value.paint;recolor()},
 apply:()=>{storeSetting('pegasoPaint',tint);for(let k of ['rim','trim'])storeSetting('cg-'+k,tonesByPart[k])},
 close:()=>options(false)});
$('sens').oninput=()=>{sensitivity=+$('sens').value/100;$('pct').value=$('sens').value+'%';storeSetting('pegasoSteer',$('sens').value)};
$('sens').oninput();
function enableAudio(){try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}if(!audio&&window.AudioContext)sound();audio?.resume()}
function center(){stick.classList.remove('steering');stickID=null;analog=0;$('knob').style.transform=''}
const rear=$('rear');
let rearPointer=null;
rear.onpointerdown=e=>{
 if(editingControls){beginCtrlDrag(rear,e);return}
 if(paused||lobby||rearPointer!==null)return;
 e.preventDefault();rear.setPointerCapture(e.pointerId);rearPointer=e.pointerId
};
rear.onpointerup=rear.onpointercancel=rear.onlostpointercapture=e=>{if(e.pointerId===rearPointer)rearPointer=null};
rear.oncontextmenu=e=>e.preventDefault();
function releaseAll(){rearPointer=null;center();drag=false;held={};keys={};if(launchHold){if(phase==='running')launchNotice('');launchHold=false;launchPID=null;$('drift')?.classList.remove('holding')}document.querySelectorAll('#drive button').forEach(b=>b.classList.remove('down'))}
const stick=$('stick');
function moveStick(e){
 if(e.pointerId!==stickID)return;
 let b=stick.getBoundingClientRect(),span=b.width/2-21,t=clamp((e.clientX-steeringOrigin)/Math.max(span,34),-1,1);
 stick.classList.add('steering');
 analog=Math.sign(t)*Math.pow(Math.max(0,(Math.abs(t)-.035)/.965),1.12);
 $('knob').style.transform='translateX('+span*t+'px)'}
function releasePointer(pid){
 if(pid===stickID)center();
 for(let id of ['throttle','stop','drift']){
  if(held[id]===pid){delete held[id];$(id).classList.remove('down')}
 }
}
let editingControls=false,dragCtrl=null,dragCtrlPID=null,dragOffX=0,dragOffY=0,editorWasLobby=false;
const touchCtrlIds=['stick','throttle','stop','drift','rear'];
function applyTouchLayout(){
 let saved=null;
 try{saved=JSON.parse(localStorage.getItem('cgTouchLayout')||'null')}catch{}
 for(const id of touchCtrlIds){
  const el=$(id);if(!el)continue;
  const pos=saved?.[id];
  if(pos&&typeof pos.x==='number'&&typeof pos.y==='number'){
   el.classList.add('placed');
   el.style.left=clamp(pos.x,0,id==='rear'?100:90)+'%';
   el.style.top=clamp(pos.y,0,id==='rear'?100:90)+'%';
   el.style.right='auto';el.style.bottom='auto';
  }else{
   el.classList.remove('placed');
   el.style.left=el.style.top=el.style.right=el.style.bottom='';
  }
 }
}
applyTouchLayout();
function beginCtrlDrag(el,e){
 if(dragCtrl)return;
 e.preventDefault();el.setPointerCapture(e.pointerId);
 const r=el.getBoundingClientRect();
 dragCtrl=el;dragCtrlPID=e.pointerId;dragOffX=e.clientX-r.left;dragOffY=e.clientY-r.top;
 el.classList.add('dragging');
}
function moveCtrlDrag(e){
 if(!dragCtrl||e.pointerId!==dragCtrlPID)return;
 const r=dragCtrl.getBoundingClientRect();
 const nx=clamp(e.clientX-dragOffX,8,Math.max(8,innerWidth-r.width-8));
 const ny=clamp(e.clientY-dragOffY,8,Math.max(8,innerHeight-r.height-8));
 dragCtrl.classList.add('placed');
 dragCtrl.style.left=(nx/Math.max(1,innerWidth)*100).toFixed(2)+'%';
 dragCtrl.style.top=(ny/Math.max(1,innerHeight)*100).toFixed(2)+'%';
 dragCtrl.style.right='auto';dragCtrl.style.bottom='auto';
}
function endCtrlDrag(e){
 if(!dragCtrl||(e&&e.pointerId!==dragCtrlPID))return;
 dragCtrl.classList.remove('dragging');dragCtrl=null;dragCtrlPID=null;
}
function enterCtrlEditor(){
 editorWasLobby=lobby;editingControls=true;releaseAll();paused=true;
 $('options').hidden=true;$('ctrlEditorBar').hidden=false;
 document.body.classList.add('editing-controls');
}
function exitCtrlEditor(save){
 endCtrlDrag();
 if(save){
  const out={};
  for(const id of touchCtrlIds){
   const el=$(id);
   if(el&&el.style.left&&el.style.top)out[id]={x:parseFloat(el.style.left),y:parseFloat(el.style.top)};
  }
  try{if(Object.keys(out).length)localStorage.setItem('cgTouchLayout',JSON.stringify(out));else localStorage.removeItem('cgTouchLayout')}catch{}
 }else applyTouchLayout();
 editingControls=false;
 document.body.classList.remove('editing-controls');
 $('ctrlEditorBar').hidden=true;
 if(editorWasLobby){options(true);$('options').dataset.panel='prefs'}else options(false);
}
if($('editCtrlBtn'))$('editCtrlBtn').onclick=enterCtrlEditor;
if($('editCtrlBtnDrive'))$('editCtrlBtnDrive').onclick=enterCtrlEditor;
if($('ctrlSave'))$('ctrlSave').onclick=()=>exitCtrlEditor(true);
if($('ctrlReset'))$('ctrlReset').onclick=()=>{try{localStorage.removeItem('cgTouchLayout')}catch{}applyTouchLayout()};
stick.onpointerdown=e=>{if(editingControls){beginCtrlDrag(stick,e);return}if(!ready||paused)return;let rect=stick.getBoundingClientRect();steeringOrigin=rect.left+rect.width/2;stickID=e.pointerId;moveStick(e)};
let gameMode='free',driftScore=0,driftCombo=0,driftShowT=0,driftBest=0,dragBest=Infinity,dragDone=false;
try{driftBest=+localStorage.getItem('cgDriftBest_'+trackId)||0;dragBest=+localStorage.getItem('cgDragBest_'+trackId)||Infinity}catch{}
let ghostData=null,ghostRec=[],ghostLastT=-1,ghostIndex=0,ghostTime=Infinity,ghostKey='',driftFraction=0,dragTime=0;
const ghostTag=$('ghostTag'),ghostPoint=V();
function locateGhost(){
 if(!ghostMesh.visible){ghostTag.hidden=true;return}
 const point=ghostMesh.position;
 const distance=point.distanceTo(car.position);
 ghostPaint.opacity=clamp(distance*.11,.05,.54);
 ghostPoint.copy(point);ghostPoint.y+=spec.height+.55;
 ghostPoint.project(camera);
 const behind=ghostPoint.z>1||ghostPoint.z< -1;
 const tag=ghostData?'FANTASMA':'GUÍA';
 ghostTag.hidden=false;
 ghostTag.textContent=(behind?'↓ ':ghostPoint.x<-.78?'← ':ghostPoint.x>.78?'→ ':'')+tag+' · '+Math.round(distance)+' m';
 ghostTag.style.left=(behind?50:clamp(50+50*ghostPoint.x,19,81))+'%';
 ghostTag.style.top=(behind?73:clamp(50-50*ghostPoint.y,24,58))+'%'
}
const ghostMesh=group(),ghostPaint=new T.MeshBasicMaterial({color:0x22ddff,transparent:true,opacity:.42,depthWrite:false});
ghostMesh.visible=false;
function prepareGhost(){
 ghostTag.hidden=true;ghostMesh.visible=false;ghostMesh.clear();ghostIndex=0;
 if(gameMode!=='race')return;
 // Reusar geometría sin duplicar texturas, luces ni sombras.
 car.updateMatrixWorld(true);
 const inv=car.matrixWorld.clone().invert();
 car.traverse(o=>{
  if(!o.isMesh||o.material===shade)return;
  if(o.material!==paint&&!o.material.transparent&&!wheels.some(w=>o.parent===w.wheel))return;
  const copy=new T.Mesh(o.geometry,ghostPaint);
  copy.matrix.multiplyMatrices(inv,o.matrixWorld);copy.matrixAutoUpdate=false;
  ghostMesh.add(copy)
 });
 ghostKey='cgGhost2_'+trackId+'_'+active;
 ghostData=null;ghostTime=Infinity;
 try{
  const rec=JSON.parse(localStorage.getItem(ghostKey)||'null');
  if(rec?.points?.length>2&&rec.time>0){ghostTime=rec.time;ghostData=rec.points}
 }catch{}
}
function ghostFrame(){
 ghostMesh.visible=gameMode==='race'&&(!ghostData||time<ghostTime);
 if(!ghostMesh.visible)return;
 if(!ghostData){
  const q=(8+time*16)%N,i=Math.floor(q);
  ghostMesh.position.lerpVectors(pts[i],pts[i+1],q-i);
  ghostMesh.rotation.y=-Math.atan2(tang[i].x,-tang[i].z);
  return
 }
 while(ghostIndex<ghostData.length-2&&ghostData[ghostIndex+1][0]<time)ghostIndex++;
 const a=ghostData[ghostIndex],b=ghostData[ghostIndex+1],k=clamp((time-a[0])/Math.max(.001,b[0]-a[0]),0,1);
 ghostMesh.position.set(mix(a[1],b[1],k),.015,mix(a[2],b[2],k));
 ghostMesh.rotation.y=-mix(a[3],b[3],k)
}
function saveDrift(){
 if(driftScore<=driftBest)return;
 driftBest=driftScore;
 try{localStorage.setItem('cgDriftBest_'+trackId,driftBest)}catch{}
}
function soloScore(){
 if(gameMode==='npc')return;
 let value='',help='';
 if(gameMode==='drift'){
  value=driftScore+' PTS';
  help=driftShowT>0?'+'+driftCombo+' · Récord '+Math.max(driftScore,driftBest):'Gira a más de 20 km/h y toca '+(touchUI()?'DRIFT':'ESPACIO')
 }else if(gameMode==='drag'){
  value=stamp(dragDone?dragTime:time);
  help=dragDone?'META · Récord '+stamp(dragBest):Math.ceil(clamp(120-pts[0].z+z,0,120))+' m para la meta'
 }else if(gameMode==='race'){
  value=stamp(time);
  help=ghostData?'Fantasma · '+stamp(ghostTime):'Guía azul · Completa una vuelta para grabar la tuya'
 }else{value=trackName;help='Práctica sin rivales'}
 setText('modeName',modeLabels[gameMode].toUpperCase());
 setText('modeValue',value);setText('modeHelp',help)
}
let carLaps={};
try{carLaps=JSON.parse(localStorage.getItem('cgCarLaps')||'{}')}catch{}
const buzz=ms=>{if(touchUI()&&navigator.vibrate)try{navigator.vibrate(ms)}catch{}};
const allRivals=Array.from({length:8},()=>({mesh:group(),real:null,key:'',wheels:[],marks:Array.from({length:6},()=>new T.Vector4()),wx:0,wz:0,wyaw:0,rank:0,prevRank:0}));
let npcCount=3;
try{npcCount=clamp(Number(localStorage.getItem('cgNpcCount'))||3,1,8)}catch{}
let rivals=allRivals.slice(0,npcCount);
const difficulty=$('nivelGP');
try{difficulty.value=localStorage.getItem('nivelGP')||'1'}catch{}
let gridLevel=1;
const me={player:true,rank:0,prevRank:0},gp=$('gp');
let grid=[...rivals,me];
function setNpcCount(n){
 npcCount=clamp(n,1,8);
 try{localStorage.setItem('cgNpcCount',npcCount)}catch{}
 allRivals.slice(npcCount).forEach(r=>{r.mesh.visible=r.mesh.matrixWorldAutoUpdate=false});
 rivals=allRivals.slice(0,npcCount);grid=[...rivals,me];
 const bNpc=document.querySelector('#modeGrid [data-pick="npc"]');
 if(bNpc)bNpc.lastChild.textContent='Compite '+(totalLaps===1?'1 vuelta':totalLaps+' vueltas')+' frente a '+(npcCount===1?'1 rival':npcCount+' rivales')+'.';
}
// Perfil por metro. Se calcula al formar la parrilla, nunca según la posición en carrera.
const curvature=pts.slice(0,N).map((_,i)=>tang[(i+N-4)%N].angleTo(tang[(i+4)%N])/8);
function matchPace(r,level,slot){
 const margin=1-slot*.006;
 r.power=spec.accel*[.76,.87,.96][level]*margin;
 const grip=spec.grip*[.48,.64,.80][level]*margin;
 const limit=spec.limit*[.78,.87,.95][level];
 const speeds=r.pace??=new Float32Array(N);
 for(let i=0;i<N;i++)speeds[i]=Math.min(limit,Math.sqrt(grip/Math.max(.001,curvature[i])));
 // Dos recorridos para propagar frenadas y aceleraciones a través de la meta.
 for(let j=2*N-1;j>=0;j--){
  const i=j%N;
  speeds[i]=Math.min(speeds[i],Math.sqrt(speeds[(i+1)%N]**2+2*[7,8.5,10][level]))
 }
 for(let j=0;j<2*N;j++){
  const i=j%N,v=speeds[(i+N-1)%N];
  speeds[i]=Math.min(speeds[i],Math.sqrt(v*v+2*Math.max(0,npcAccel(r,v))))
 }
 const best=Number(carLaps[trackId+':'+active]);
 let seconds=0;
 for(const speed of speeds)seconds+=1/speed;
 const goal=best*[1.17,1.085,1.03][level]/margin+(1.2+.1*npcCount)/totalLaps;
 r.factor=Number.isFinite(best)&&best>0?clamp(seconds/goal,.35,1):1;
 r.reaction=[.5,.35,.22][level]+slot*.02
}
function npcAccel(r,speed,mult=1){
 return r.power*mult*Math.min(1,26/(speed+.1))-speed*(.013+.00073*speed)
}
let phase='',gridClock=0,raceClock=0,orderKey='',gridLoad=Promise.resolve();
function showPhase(value){
 flota.racing(mobileGPU&&npcCount>4&&!!value&&value!=='end');
 if(value!=='running')resetMeter();
 phase=value;
 const preview=value==='intro';
 document.body.classList.toggle('competicion',!!value);
 document.body.classList.toggle('previa',preview);
 document.body.classList.toggle('finalGP',value==='end');
 gp.hidden=!value;
 $('gpTitle').hidden=$('salto').hidden=!preview;
 $('finishGP').hidden=value!=='end';
 $('orden').hidden=value==='end';
 $('signal').textContent='';
}
function compareRace(a,b){return (a.finish??Infinity)-(b.finish??Infinity)||b.distance-a.distance}
function standings(){
 return grid.slice().sort(compareRace)
}
let lastLapShown=0;
function board(sorted=standings()){
 if(orderKey&&lastLapShown===count&&sorted.every((r,i)=>r===orderKey[i]))return;
 orderKey=sorted.slice();lastLapShown=count;
 $('orden').innerHTML='<div>P'+(sorted.indexOf(me)+1)+' / '+grid.length+'<span>VUELTA '+Math.min(count,totalLaps)+'/'+totalLaps+'</span></div>'+sorted.map((r,i)=>
 '<div style="--team:'+(r.team||'#fff')+'" class="'+(r.player?'yo':'')+'"><i>'+(i+1)+'</i><img alt="" src="autos/'+r.key+'.jpg"><label>'+(r.player?'TÚ':r.name)+'</label></div>').join('')
}
function startGrid(){
 if(phase==='film'){filmStart-=6000;if(claps){claps.stop();claps=null}return}
 if(phase!=='intro'||rivals.some(r=>!r.real))return;
 gridClock=0;orbit=0;introT=1;showPhase('lights');$('signal').textContent='3'
}
$('salto').onclick=startGrid;
$('gpTitle').querySelector('strong').textContent=trackName;
let totalLaps=3;
try{totalLaps=clamp(Number(localStorage.getItem('cgRaceLaps'))||3,1,7)}catch{}
function setTotalLaps(n){
 totalLaps=clamp(n,1,7);
 try{localStorage.setItem('cgRaceLaps',totalLaps)}catch{}
 if($('nombreVueltas'))$('nombreVueltas').textContent=totalLaps+(totalLaps===1?' vuelta':' vueltas');
 document.querySelectorAll('#lapCounts button').forEach(b=>b.classList.toggle('active',+b.dataset.laps===totalLaps));
 setNpcCount(npcCount);
}
setTotalLaps(totalLaps);
if($('vueltasBtn'))$('vueltasBtn').onclick=()=>setTotalLaps(totalLaps>=7?1:totalLaps+1);
document.querySelectorAll('#lapCounts button').forEach(b=>b.onclick=()=>{setTotalLaps(+b.dataset.laps);if(phase)restartSession();options(false)});
function advanceNPC(r,dt,clock){
 const i=Math.floor(r.s)%N;
 if(clock<r.reaction)return;
 const boosting=r.boost>0;
 if(boosting)r.boost=Math.max(0,r.boost-dt);
 let target=r.pace[i]*r.factor;
 if(boosting)target=Math.min(spec.limit*1.22,target*1.08);
 // Rebase inteligente y choques físicos reales entre NPCs
 for(const other of rivals){
  if(other===r||other.finish)continue;
  const gap=other.distance-r.distance,lat=other.lane-r.lane;
  if(gap>0&&gap<12&&Math.abs(lat)<2.2){
   r.targetLane=other.lane>=0?clamp(other.lane-3.6,-6.8,6.8):clamp(other.lane+3.6,-6.8,6.8);
   if(gap<4&&Math.abs(lat)<1.6)target=Math.min(target,Math.max(0,other.speed-1.5));
  }
  if(Math.abs(gap)<3.6&&Math.abs(lat)<1.85){
   const push=lat>=0?-1:1;
   r.lane=clamp(r.lane+push*1.2,-8,8);other.lane=clamp(other.lane-push*1.2,-8,8);
   if(gap>0){other.speed=Math.min(spec.limit*1.1,other.speed+Math.max(0,r.speed-other.speed)*.45);r.speed*=.88}
   if(!me.finish&&(x-r.wx)**2+(z-r.wz)**2<3600)for(let k=0;k<4;k++)debris.push({p:V(r.wx,.45,r.wz),v:V((rand()-.5)*6,2+rand()*3,(rand()-.5)*6),life:.25});
  }
 }
 const maxUp=Math.max(0,npcAccel(r,r.speed,boosting?gpBoost:1))*dt;
 r.speed+=clamp(target-r.speed,-13*dt,maxUp);
 r.lane=mix(r.lane,r.targetLane,1-Math.exp(-dt*1.75));
 r.distance+=r.speed*dt;
 r.s=(r.distance+N)%N;
 if(r.distance>=N*totalLaps)r.finish=clock-(r.distance-N*totalLaps)/Math.max(.01,r.speed)
}
// Ceremonia. Se reutilizan los coches de la carrera, incluidas las marcas.
const ceremony=new T.Scene(),lensGP=new T.PerspectiveCamera(37,1,.1,100);
ceremony.background=new T.Color(0x08152c);ceremony.environment=sky;
ceremony.add(new T.HemisphereLight(0xfaffff,0xb9cbed,1.36));
const keyGP=new T.DirectionalLight(0xffecd1,2.2);keyGP.position.set(3,8,6);ceremony.add(keyGP);
const rearGP=new T.DirectionalLight(0x72bcff,3);rearGP.position.set(-5,5,-6);ceremony.add(rearGP);
const slateGP=mat(0x162337,.48,.29);
box(ceremony,slateGP,0,-.11,0,75,.2,65);
for(let i=-9;i<=9;i++){
 const l=box(ceremony,new T.MeshBasicMaterial({color:i%3?0x216998:0x81eaff}),i*1.65,3,-6,.075,20,.08);
 l.rotation.z=-.38
}
const blocks=[0xffca3c,0xa1d7ef,0xe78143].map((color,i)=>{
 const g=group(ceremony),edge=new T.MeshBasicMaterial({color});
 box(g,slateGP,0,-1,0,5,2,5.6);
 box(g,edge,0,-.065,0,5.02,.13,5.62);
 g.position.x=[0,-5.15,5.15][i];return g
});
let filmStart=0,claps,stageCars=[];
function applause(){
 if(!audio||mute)return;
 const hz=audio.sampleRate,buf=audio.createBuffer(2,Math.floor(hz*5),hz);
 for(let c=0;c<2;c++){
  const d=buf.getChannelData(c);
  for(let k=0;k<880;k++){
   const at=Math.floor((.5+Math.random()*4.3)*hz),amp=.044*Math.min(1,(5-at/hz)*.65),freq=900+Math.random()*1900;
   let noise=0;
   for(let j=0;j<hz*.065;j++){
    noise=.52*noise+Math.random()-.5;
    d[at+j]+=amp*Math.exp(-j/(hz*.012))*(noise+Math.sin(j*2*pi*freq/hz)*.45)
   }
  }
 }
 claps=audio.createBufferSource();claps.buffer=buf;claps.connect(audio.destination);claps.start()
}
function endFilm(){
 if(claps){claps.stop();claps.disconnect();claps=null}
 for(const o of stageCars){scene.add(o);o.visible=true}
 stageCars=[];document.body.classList.remove('filmGP')
}
function drawFilm(now){
 const t=matchMedia('(prefers-reduced-motion: reduce)').matches?6:Math.max(0,(now-filmStart)/1000);
 const wide=camera.aspect;
 lensGP.aspect=wide;lensGP.updateProjectionMatrix();
 const hero=t<2.55;
 if(hero){
  const a=yaw-1.15+t*.76,d=spec.length*(.93+.19*t)*Math.max(1,1.6/wide);
  lensGP.position.set(x+Math.sin(a)*d,.65+t*.42,z-Math.cos(a)*d);
  lensGP.lookAt(x,spec.height*.49,z)
 }else{
  if(!stageCars.length){
   stageCars=standings().slice(0,3).map(r=>r.player?car:r.mesh);
   stageCars.forEach((o,i)=>{blocks[i].add(o);o.visible=true;o.position.set(0,0,0);o.rotation.set(0,pi+[.58,-.55,.55][i],0)})
  }
  blocks.forEach((b,i)=>b.position.y=[1.65,1.08,.56][i]*(1-(1-clamp((t-2.55-(2-i)*.27)/1.15,0,1))**3));
  const d=Math.max(14,26/wide);
  lensGP.position.set(Math.max(0,5.4-t)*1.55,5.4,d+Math.max(0,5-t)*1.4);
  lensGP.lookAt(0,1.3,0)
 }
 renderer.setRenderTarget(rt);renderer.render(hero?scene:ceremony,lensGP);
 renderer.setRenderTarget(null);renderer.render(post,ortho);
 if(t>=5.6){phase='end';document.body.classList.remove('filmGP');$('otra').focus()}
}

function podium(){
 for(const r of rivals){r.mesh.matrixWorldAutoUpdate=true;setDetail(r,false)}
 if(me.finish==null)me.finish=raceClock;
 board();
 // Completar la simulación de quienes siguen en pista sin hacer esperar al jugador.
 for(let t=raceClock;t<raceClock+180&&rivals.some(r=>!r.finish);){
  t+=1/60;for(const r of rivals)if(!r.finish)advanceNPC(r,1/60,t)
 }
 const sorted=standings(),place=sorted.indexOf(me)+1;
 showPhase('end');releaseAll();motor?.update(950,0,false,1,false,true);
 phase='film';filmStart=performance.now();document.body.classList.add('filmGP');
 $('gpTitle').firstChild.nodeValue='META · P'+place;$('gpTitle').querySelector('strong').textContent=me.name;
 $('gpTitle').hidden=$('salto').hidden=false;applause();
 $('finishGP').querySelector('h2').textContent=place===1?'¡VICTORIA!':'RESULTADO · P'+place;
 const title=r=>(r.player?'TÚ · ':'')+r.name;
 const result=r=>r.finish?stamp(r.finish):'Sin terminar';
 $('stepsGP').innerHTML=[1,0,2].filter(i=>sorted[i]).map(i=>{
  const r=sorted[i];
  return '<div class="'+(r.player?'yo':'')+'"><img alt="" src="autos/'+r.key+'.jpg"><b>'+(i+1)+'º</b>'+title(r)+'<small>'+result(r)+'</small></div>'
 }).join('');
 if(sorted[3]){
  $('cuarto').hidden=false;
  const shown=(place>4)?me:sorted[3],shownPos=(place>4)?place:4;
  $('cuarto').className=shown.player?'yo':'';
  $('cuarto').textContent=shownPos+'º　'+title(shown)+'　'+result(shown);
 }else $('cuarto').hidden=true;

}
$('otra').onclick=restartSession;
$('volverGP').onclick=exitRace;
function gridFrame(dt){
 if(phase==='intro'&&rivals.some(r=>!r.real)){
  $('signal').textContent='…';return
 }
 if(phase==='intro'||phase==='lights'){
  gridClock+=dt;
  if(phase==='intro'&&(gridClock>=2.8||matchMedia('(prefers-reduced-motion: reduce)').matches))startGrid();
  if(phase==='lights'){
   if(gridClock>=3){showPhase('running');started=true;time=0;$('signal').textContent='¡YA!'}
   else $('signal').textContent=String(3-Math.floor(gridClock))
  }
 }
 if(phase==='running'&&!npcCharging&&!launchHold&&raceClock>1&&$('signal').textContent)$('signal').textContent='';

}
let upcomingGrid=null;
function drawGrid(){
 const pool=Object.keys(lineup).filter(k=>k!==active);
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 let prior=rivals.map(r=>r.key);
 try{prior=JSON.parse(sessionStorage.lastGrid||'null')||prior}catch{}
 if(pool.length>3&&pool.slice(0,3).every(k=>prior.includes(k))) [pool[2],pool[3]]=[pool[3],pool[2]];
 // Conservar las instancias ya montadas sin alterar los tres modelos sorteados.
 const chosen=pool.slice(0,npcCount);
 for(const [i,r] of rivals.entries()){
  const j=chosen.indexOf(r.key);
  if(j>=0&&r.real)[chosen[i],chosen[j]]=[chosen[j],chosen[i]]
 }
 return chosen
}
// Un trabajo en vuelo limita las copias de geometría en móviles.
const lodQueue=[];
let lodWorker,lodJob;
function pumpLod(){
 if(lodJob||lodWorker===false)return;
 while(lodQueue.length){
  const job=lodQueue.shift();
  if(job.r.real!==job.root)continue;
  try{
   if(!lodWorker){
    lodWorker=new Worker('./npc-lod.js?v=2');
    lodWorker.onerror=()=>{lodWorker.terminate();lodWorker=false;lodJob=null;lodQueue.length=0};
    lodWorker.onmessage=({data})=>{
     const {root,r,geo,full}=lodJob;
     if(data?.full&&r.real===root){
      full.array.set(data.full);full.needsUpdate=true
     }
     if(data?.low&&r.real===root){
      const low=full.array instanceof Uint16Array?new Uint16Array(data.low):data.low;
      const entry={geo,full,low:new T.BufferAttribute(low,1)};
      r.details.push(entry);
      if(r.far)geo.setIndex(entry.low)
     }
     lodJob=null;pumpLod()
    }
   }
   const index=new Uint32Array(job.full.array),position=job.geo.attributes.position.array.slice();
   lodJob=job;lodWorker.postMessage({index,position,opaque:job.opaque},[index.buffer,position.buffer]);return
  }catch{lodJob=null;lodWorker=false;lodQueue.length=0;return}
 }
}
function queueDetails(r){
 if(r.details||!r.real||npcCount<=4||lodWorker===false)return;
 r.details=[];r.far=false;
 r.real.traverse(o=>{
  if(!o.isMesh||!o.geometry.index||o.geometry.index.count<4500)return;
  lodQueue.push({r,root:r.real,geo:o.geometry,full:o.geometry.index,opaque:mobileGPU&&!o.material.transparent&&!o.material.transmission})
 });
 lodQueue.sort((a,b)=>b.full.count-a.full.count);pumpLod()
}
function setDetail(r,far){
 if(!r.details||r.far===far)return;
 r.far=far;
 for(const d of r.details)d.geo.setIndex(far?d.low:d.full)
}
function disposeRival(r){
 if(!r.real)return;
 // Liberar ambos índices GPU al retirar el vehículo.
 for(const d of r.details||[]){d.geo.setIndex(d.low);d.geo.dispose();d.geo.setIndex(d.full)}
 r.details=null;releaseVehicle(r.real);r.real=null;r.wheels=[]
}
function prepareModels(pool){
 const pending=[];
 rivals.forEach((r,i)=>{
  const key=pool[i];
  if(!r.colors)r.colors={paint:{value:V()},rim:{value:V()},trim:{value:V()}};
  if(r.key===key&&r.real){queueDetails(r);return}
  if(r.real)disposeRival(r);
  r.real=null;r.key=key;r.name=lineup[key].name;r.wheels=[];r.mesh.visible=false;
  pending.push({r,key})
 });
 // Si se pulsa Correr durante la precarga, terminar el mismo lote antes de completar faltantes.
 gridLoad=gridLoad.then(()=>loadGrid(pending.filter(({r,key})=>r.key===key&&!r.real)))
}
function anticipateGrid(){
 if(mobileGPU||!lobby||!ready||entering||navigator.connection?.saveData)return;
 if(upcomingGrid&&upcomingGrid.length===npcCount&&!upcomingGrid.includes(active))return;
 if(upcomingGrid&&upcomingGrid.length===npcCount){
  const spare=Object.keys(lineup).filter(k=>!upcomingGrid.includes(k));
  upcomingGrid[upcomingGrid.indexOf(active)]=spare[Math.floor(Math.random()*spare.length)]
 }else upcomingGrid=drawGrid();
 prepareModels(upcomingGrid)
}
function gridNeeded(r,key){
 return rivals.includes(r)&&r.key===key&&!r.real&&(gameMode==='npc'||(lobby&&upcomingGrid?.includes(key)))
}
async function loadGrid(pending){
 // Dos lecturas como máximo. El montaje se serializa para limitar la memoria móvil.
 let assembly=Promise.resolve();
 const report=(label)=>{if(entering&&gameMode==="npc")stage(38+Math.round(rivals.filter(r=>r.real).length/Math.max(1,rivals.length)*52),label)};
 async function worker(){
  while(pending.length){
   const {r,key}=pending.shift();
   for(let attempt=0;attempt<2;attempt++){
    try{
     if(!gridNeeded(r,key))break;
     report((attempt?'REINTENTANDO · ':'CARGANDO · ')+r.name);
     const buf=await flota.get(lineup[key].file,(n,total)=>report(r.name+' · '+(n/1048576).toFixed(1)+(total?' / '+(total/1048576).toFixed(1):'')+' MB'));
     const task=assembly.then(async()=>{
      if(!gridNeeded(r,key))return;
      report('MONTANDO '+(rivals.filter(v=>v.real).length+1)+'/'+rivals.length+' · '+r.name);
      if(lobby&&!entering&&window.requestIdleCallback)await new Promise(resolve=>requestIdleCallback(()=>resolve(),{timeout:350}));
      else await uiTick();
      if(!gridNeeded(r,key))return;
      const model=await buildCar(buf,key,r);
      if(!gridNeeded(r,key)){releaseVehicle(model.car);return}
      for(const mat of model.finishes)mat.envMap=probe.texture;
      r.real=model.car;r.wheels=model.wheels;r.mesh.add(r.real);r.mesh.visible=gameMode==="npc";queueDetails(r)
     });
     assembly=task.catch(()=>{});
     await task;break
    }catch(err){console.warn('Parrilla',key,err)}
   }
  }
 }
 await (mobileGPU?worker():Promise.all([worker(),worker()]))
}
function spawnRivals(){
 endFilm();gridLevel=Number(difficulty.value)||0;
 $('skillGP').hidden=gameMode!=='npc';
 $('gpTitle').firstChild.nodeValue='PARRILLA · '+difficulty.selectedOptions[0].textContent;
 $('gpTitle').querySelector('strong').textContent=trackName;
 const enabled=gameMode==='npc';
 for(const r of allRivals)r.mesh.visible=r.mesh.matrixWorldAutoUpdate=enabled&&rivals.includes(r);
 if(!enabled){showPhase('');return}
 showPhase('intro');gridClock=raceClock=0;orderKey='';
 const pool=upcomingGrid&&upcomingGrid.length===npcCount&&!upcomingGrid.includes(active)?upcomingGrid:drawGrid();
 upcomingGrid=null;
 prepareModels(pool);
 try{sessionStorage.lastGrid=JSON.stringify(pool.slice(0,npcCount))}catch{}
 const hue=Math.random();
 for(let i=grid.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[grid[i],grid[j]]=[grid[j],grid[i]]}
 grid.forEach((r,i)=>{
  r.distance=-(3+i*3);r.finish=null;r.s=N+r.distance;r.lane=r.targetLane=i%2?2.8:-2.8;
  r.rank=r.prevRank=i+1;
  if(r.player){
   r.completed=0;r.lapStart=0;r.key=active;r.name=lineup[active].name;idx=Math.floor(r.s)%N;
   x=pts[idx].x+side[idx].x*r.lane;z=pts[idx].z+side[idx].z*r.lane;
   yaw=camYaw=Math.atan2(tang[idx].x,-tang[idx].z);return
  }
  r.roll=0;r.speed=0;matchPace(r,gridLevel,i);
  r.errAt=0;r.errEnd=0;r.launchAt=4+Math.random()*Math.max(16,totalLaps*22);r.boost=0;
  const tint=(h,s,l)=>'#'+new T.Color().setHSL(h,s,l,T.SRGBColorSpace).getHexString();
  const scheme=[tint(hue+i/3,.68+Math.random()*.32,.36+Math.random()*.26),tint(Math.random(),Math.random()*.6,.16+Math.random()*.65),tint(Math.random(),.8,.42)];
  r.team=scheme[0];
  if(!r.colors)r.colors={paint:{value:V()},rim:{value:V()},trim:{value:V()}};
  ['paint','rim','trim'].forEach((k,j)=>r.colors[k].value.fromArray(new T.Color(scheme[j]).toArray()));
  for(const m of r.marks)m.w=0;
 });
 updateRivals(0);board()
}
const tmpP=V(),tmpS=V(),tmpT=V();
// Las colisiones se calculan a 120 Hz. Las matrices solo cambian al dibujar.
const npcFrustum=new T.Frustum(),npcMatrix=new T.Matrix4(),npcBounds=new T.Sphere(V(),3.6);
function drawRivals(){
 if(gameMode!=='npc')return;
 camera.updateMatrixWorld();
 npcFrustum.setFromProjectionMatrix(npcMatrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 for(const r of rivals){
  const d2=(x-r.wx)**2+(z-r.wz)**2;
  npcBounds.center.set(r.wx,1,r.wz);
  r.mesh.visible=!!r.real&&!r.finish&&d2<(npcCount>4?72:85)**2&&npcFrustum.intersectsSphere(npcBounds);
  r.mesh.matrixWorldAutoUpdate=r.mesh.visible;
  if(!r.mesh.visible)continue;
  setDetail(r,npcCount>4&&d2>(r.far?100:144));
  r.mesh.position.set(r.wx,0,r.wz);r.mesh.rotation.y=-r.wyaw;
  for(const w of r.wheels)w.wheel.rotation.x=-r.roll/w.y
 }
}
function updateRivals(dt){
 if(gameMode!=='npc')return;
 for(const r of rivals){
  if(!r.real||r.finish)continue;
  if(started){
   advanceNPC(r,dt,raceClock);
   r.roll=(r.roll||0)+r.speed*dt
  }
  const i0=Math.floor(r.s)%N,i1=(i0+1)%N,f=r.s-Math.floor(r.s);
  const p=tmpP.lerpVectors(pts[i0],pts[i1],f),sd=tmpS.lerpVectors(side[i0],side[i1],f).normalize(),tg=tmpT.lerpVectors(tang[i0],tang[i1],f).normalize();
  const rx=p.x+sd.x*r.lane,rz=p.z+sd.z*r.lane,ryaw=Math.atan2(tg.x,-tg.z);
  r.wx=rx;r.wz=rz;r.wyaw=ryaw;
  if((x-rx)**2+(z-rz)**2>49)continue;
  if(started&&!me.finish){
   // Buscar el punto de contacto más profundo entre los perfiles de ambos autos.
   const sn=Math.sin(yaw),cs=Math.cos(yaw);
   let depth=0,nx=0,nz=0,px=0,pz=0;
   for(const [a,ra] of (audi?wagon:spec.hitbox)){
    const cx=x-a*sn,cz=z+a*cs;
    for(const [b,rb] of lineup[r.key].hitbox){
     const dx=cx-rx+b*tg.x,dz=cz-rz+b*tg.z,dsq=dx*dx+dz*dz;
     if(dsq>=(ra+rb)**2||dsq<.000001)continue;
     const d=Math.sqrt(dsq),overlap=ra+rb-d;
     if(overlap<=depth)continue;
     depth=overlap;nx=dx/d;nz=dz/d;px=cx-nx*ra;pz=cz-nz*ra
    }
   }
   if(depth<=0)continue;
   const forward=nx*sn-nz*cs,lateral=nx*cs+nz*sn;
   const heading=nx*tg.x+nz*tg.z,sideHit=nx*sd.x+nz*sd.z;
   const impact=Math.max(0,r.speed*heading-u*forward-v*lateral);
   x+=nx*depth*.7;z+=nz*depth*.7;
   r.lane=clamp(r.lane-sideHit*depth*.3,-6,6);
   if(impact<.1)continue;
   u+=forward*impact*.63;v+=lateral*impact*.63;
   r.speed=Math.max(0,r.speed-heading*impact*.52);
   r.targetLane=clamp(r.lane-sideHit*1.6,-5,5);
   if(wearEnabled&&cool<=0&&impact>=1.9){
    const dx=px-rx,dz=pz-rz;
    r.marks[scarId%6].set(dx*sd.x+dz*sd.z,.56,-dx*tg.x-dz*tg.z,clamp(.9+impact*.04,1,1.55))
   }
   crash(px,pz,nx,nz,impact);
   if(impact>=3.5)showCallout('IMPACTO','+'+Math.round(impact*25)+' PTS','gold',2700)
  }
 }
}
let launchLeft=1,launchHold=false,launchPID=null,launchTimer=0,launchSmooth=0,flameT=0;
const gpBoost=1.65,boostSeconds=2.5;
let npcCharging=null,chargeRemaining=0,nextLaunch=0;
const boostNotice=$('boostNotice'),boostBar=boostNotice.querySelector('i');
let chargeDuration=0,boostHide;
const calloutEl=$('callout');let calloutHide=null;
function showCallout(title,accent='',tone='gold',ms=2700){
 if(!calloutEl)return;
 clearTimeout(calloutHide);
 calloutEl.dataset.tone=tone;
 calloutEl.firstChild.textContent=title;
 calloutEl.lastChild.textContent=accent;
 calloutEl.hidden=false;
 if(ms>0)calloutHide=setTimeout(()=>{calloutEl.hidden=true},ms);
}
const holoPool=Array.from({length:6},()=>{
 const c=document.createElement('canvas');c.width=256;c.height=128;
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;
 const m=new T.Mesh(new T.PlaneGeometry(2.1,1.05),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,opacity:0}));
 m.visible=false;scene.add(m);
 return {mesh:m,canvas:c,ctx:c.getContext('2d'),tex:tx,target:null,oldR:0,newR:0,t:0,frame:0};
});
function spawnHoloOvertake(target,oldR,newR){
 if(!target||oldR===newR||oldR<1)return;
 let slot=holoPool.find(h=>h.target===target)||holoPool.find(h=>!h.mesh.visible)||holoPool[0];
 slot.target=target;slot.oldR=oldR;slot.newR=newR;slot.t=1.45;slot.frame=-1;slot.mesh.visible=true;
}
function drawHoloCanvas(h,p){
 const c=h.ctx,w=256,hh=128,up=h.newR<h.oldR,col=up?'#3cf2ff':'#ff4b7d',acc=up?'#cbff39':'#ff9944';
 c.clearRect(0,0,w,hh);
 c.strokeStyle=col;c.lineWidth=4;c.strokeRect(10,12,w-20,hh-24);
 c.fillStyle='rgba(6,22,42,0.58)';c.fillRect(12,14,w-24,hh-28);
 const slide=1-(1-p)**3;
 c.font='italic 900 44px Arial';c.textAlign='center';c.textBaseline='middle';
 if(slide<.98){
  c.save();c.globalAlpha=Math.max(0,1-slide*1.25);c.fillStyle='#9bb6d0';
  c.fillText(h.oldR+'º',68,hh/2+slide*38);c.restore();
 }
 c.fillStyle=acc;c.font='900 32px Arial';c.fillText(up?'▲':'▼',128,hh/2);
 c.save();c.globalAlpha=Math.min(1,slide*1.4);c.fillStyle='#ffffff';c.shadowColor=col;c.shadowBlur=18;
 c.font='italic 900 54px Arial';c.fillText(h.newR+'º',184,hh/2-(1-slide)*36);c.restore();
 h.tex.needsUpdate=true;
}
const arrowPool=Array.from({length:3},()=>{
 const g=group(),hm=new T.MeshBasicMaterial({color:new T.Color(.15,3.2,4.2),transparent:true,opacity:.92,depthWrite:false,blending:T.AdditiveBlending});
 const tip=new T.Mesh(new T.ConeGeometry(.58,.95,4),hm);tip.rotation.x=pi;tip.position.y=.48;
 const shaft=new T.Mesh(new T.BoxGeometry(.22,.85,.22),hm);shaft.position.y=1.28;
 const ring=new T.Mesh(new T.RingGeometry(.52,.7,18),hm);ring.rotation.x=-pi/2;ring.position.y=.04;
 g.add(tip,shaft,ring);g.visible=false;return g;
});
const liveOrder=[],launchers=[];
function updateHoloFX(dt,now){
 if(phase==='running'&&started){
  liveOrder.length=grid.length;
  for(let i=0;i<grid.length;i++)liveOrder[i]=grid[i];
  liveOrder.sort(compareRace);
  board(liveOrder);
  liveOrder.forEach((r,i)=>{
   const nr=i+1;
   if(r.rank&&r.rank!==nr){
    spawnHoloOvertake(r,r.rank,nr);
    if(r.player)showCallout(nr<r.rank?'REBASE':'PERDISTE PUESTO',(nr<r.rank?'▲ P':'▼ P')+nr,nr<r.rank?'cyan':'red',2700);
   }
   r.rank=nr;
  });
 }
 for(const h of holoPool){
  if(!h.mesh.visible)continue;
  h.t-=dt;
  if(h.t<=0){h.mesh.visible=false;h.target=null;continue}
  const age=1.45-h.t,p=clamp(age/.5,0,1),step=Math.floor(p*12);
  if(!h.target.player&&!h.target.mesh.visible){h.mesh.material.opacity=0;continue}
  if(step!==h.frame){h.frame=step;drawHoloCanvas(h,p)}
  const tx=h.target.player?x:h.target.wx,tz=h.target.player?z:h.target.wz;
  h.mesh.position.set(tx,2.25+age*.55,tz);
  h.mesh.quaternion.copy(camera.quaternion);
  h.mesh.material.opacity=h.t<.35?h.t/.35:1;
 }
 launchers.length=0;
 if(gameMode==='npc')for(const r of rivals)if(!r.finish&&(r===npcCharging||r.boost>0))launchers.push(r);
 arrowPool.forEach((a,idx)=>{
  const r=launchers[idx];
  if(!r){a.visible=false;return}
  a.visible=true;
  a.position.set(r.wx,2.9+.32*Math.sin(now*.013),r.wz);
  a.rotation.y=now*.0035;
 });
}
function npcLaunchSound(r,mode){
 if(!audio||mute||!r)return;
 const dist=Math.hypot((r.wx??x)-x,(r.wz??z)-z),vol=clamp(1-dist/95,.12,.9);
 if(vol<=.12)return;
 try{
  const t=audio.currentTime,g=audio.createGain();g.connect(audio.destination);
  if(mode==='rev'){
   const o=audio.createOscillator(),f=audio.createBiquadFilter();
   o.type='sawtooth';o.frequency.setValueAtTime(165,t);
   o.frequency.linearRampToValueAtTime(245,t+.14);
   o.frequency.setValueAtTime(215,t+.19);
   o.frequency.linearRampToValueAtTime(255,t+.32);
   f.type='lowpass';f.frequency.setValueAtTime(1350,t);
   g.gain.setValueAtTime(.01,t);g.gain.linearRampToValueAtTime(.14*vol,t+.06);g.gain.exponentialRampToValueAtTime(.002,t+.38);
   o.connect(f);f.connect(g);o.start(t);o.stop(t+.4);
  }else{
   const len=Math.floor(audio.sampleRate*.36),b=audio.createBuffer(1,len,audio.sampleRate),d=b.getChannelData(0);
   for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(audio.sampleRate*.09));
   const s=audio.createBufferSource(),f=audio.createBiquadFilter();
   f.type='bandpass';f.frequency.setValueAtTime(280,t);f.frequency.exponentialRampToValueAtTime(1600,t+.28);
   g.gain.setValueAtTime(.32*vol,t);g.gain.exponentialRampToValueAtTime(.002,t+.35);
   s.buffer=b;s.connect(f);f.connect(g);s.start(t);
  }
 }catch{}
}
function hideBoost(){
 clearTimeout(boostHide);boostNotice.hidden=true
}
function showBoost(r){
 hideBoost();
 chargeDuration=chargeRemaining;
 boostNotice.style.setProperty('--team',r.team);
 boostNotice.querySelector('img').src='autos/'+r.key+'.jpg';
 boostNotice.querySelector('b').textContent=r.name;
 boostNotice.classList.remove('released');
 boostBar.style.transform='scaleX(0)';
 boostNotice.hidden=false
}
function launchNotice(name){
 const label=$('signal');
 label.textContent=name?'LAUNCH · '+name:'';
 label.style.fontSize=name?'clamp(14px,3.8vh,28px)':'';
 label.style.whiteSpace=name?'nowrap':''
}
function holdGrid(dt){
 if(launchHold)rpm=mix(rpm,8250+620*Math.sin(performance.now()*.055),dt*24);
 if(!npcCharging&&!launchHold&&launchTimer<=0&&raceClock>=nextLaunch){
  const r=rivals.find(r=>!r.finish&&raceClock>=r.launchAt&&r.speed>6&&
   r.pace[(Math.floor(r.s)+8)%N]>18);
  if(!r){nextLaunch=raceClock+.35;return}
  npcCharging=r;r.launchAt=Infinity;chargeRemaining=.25+Math.random()*.20;r.revNext=0;
  showBoost(r);npcLaunchSound(r,'rev')
 }
 if(npcCharging){
  chargeRemaining-=dt;
  boostBar.style.transform='scaleX('+clamp(1-chargeRemaining/Math.max(.01,chargeDuration),0,1).toFixed(3)+')';
  if(chargeRemaining>0&&raceClock>=npcCharging.revNext){
   npcCharging.revNext=raceClock+.1;npcLaunchSound(npcCharging,'rev');
  }
  if(chargeRemaining<=0){
   npcLaunchSound(npcCharging,'pop');
   npcCharging.boost=boostSeconds;npcCharging=null;nextLaunch=raceClock+3.5+Math.random()*4;
   boostBar.style.transform='scaleX(1)';
   boostNotice.classList.add('released');
   boostHide=setTimeout(hideBoost,900)
  }
 }
}
function startLaunchHold(pid){
 if(gameMode==='drift'||npcCharging)return;
 if(phase&&phase!=='running')return;
 if(!ready||paused||lobby||editingControls||launchLeft<=0||launchTimer>0||launchHold)return;
 if(phase==='running'){hideBoost();launchNotice('TÚ')}
 launchHold=true;launchPID=pid;started=true;$('msg').textContent='';
 $('drift')?.classList.add('holding');
 enableAudio();
}
function releaseLaunchHold(){
 if(!launchHold)return;
 launchHold=false;launchPID=null;launchLeft=0;launchTimer=boostSeconds;
 if(phase==='running'){launchNotice('');nextLaunch=raceClock+3}
 $('drift')?.classList.remove('holding');$('drift')?.classList.add('boosting');
 flameT=boostSeconds;buzz(35);showCallout('⚡ LAUNCH CONTROL','TURBO 2.5S','gold',2700);
 if(audio&&!mute){
  try{
   const b=audio.createBuffer(1,Math.floor(audio.sampleRate*.45),audio.sampleRate),d=b.getChannelData(0);
   for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*.32*Math.exp(-i/(audio.sampleRate*.16));
   const s=audio.createBufferSource(),f=audio.createBiquadFilter();
   f.type='bandpass';f.frequency.setValueAtTime(420,audio.currentTime);f.frequency.exponentialRampToValueAtTime(2200,audio.currentTime+.35);
   s.buffer=b;s.connect(f);f.connect(audio.destination);s.start();
  }catch{}
 }
}
for(let id of ['throttle','stop','drift']){
 let b=$(id);b.onpointerdown=e=>{if(editingControls){beginCtrlDrag(b,e);return}if(!ready||paused)return;if(id==='drift'&&gameMode!=='drift'){startLaunchHold(e.pointerId);return}if(id==='stop'&&stickID===null){steeringOrigin=e.clientX;stickID=e.pointerId}enableAudio();held[id]=e.pointerId;b.classList.add('down')};
}
addEventListener('pointermove',e=>{
 if(editingControls){moveCtrlDrag(e);return}
 if(e.pointerId===stickID)moveStick(e);
 if(drag===e.pointerId){orbit-=(e.clientX-dragX)*.007;dragX=e.clientX}
});
addEventListener('pointerup',e=>{if(editingControls){endCtrlDrag(e);return}if(e.pointerId===launchPID)releaseLaunchHold();if(drag===e.pointerId)drag=false;releasePointer(e.pointerId)});
addEventListener('pointercancel',e=>{if(editingControls){endCtrlDrag(e);return}if(e.pointerId===launchPID)releaseLaunchHold();if(drag===e.pointerId)drag=false;releasePointer(e.pointerId)});
addEventListener('touchend',e=>{if(e.touches.length===0&&!editingControls)releaseAll()},{passive:true});
addEventListener('touchcancel',e=>{if(e.touches.length===0&&!editingControls)releaseAll()},{passive:true});
function options(open){if(editingControls)return;resetMeter();
 if(open)document.querySelector(lobby?'[data-tab=drive]':'[data-tab=env]').click();
 $('done').textContent=lobby?'Volver':'Continuar';$("options").dataset.panel="prefs";releaseAll();paused=open;$('options').hidden=!open;if(open||lobby)audio?.suspend();else{last=performance.now();audio?.resume()}wake();window.cgTutorial?.onPause(open)}
$('setup').onclick=()=>options(!paused);$('done').onclick=()=>workshop.editing()?workshop.finish(true):options(false);
$('cam').onclick=()=>hood=!hood;$('restart').onclick=restartSession;
if($('restartRace'))$('restartRace').onclick=restartSession;
$('audioBtn').onclick=()=>{enableAudio();mute=!mute;$('audioBtn').firstChild.nodeValue=mute?'Silencio':'Audio';$('audioBtn').classList.toggle('muted',mute)};
// Una sola solicitud de dibujo, incluso después de volver de segundo plano.
let pendingFrame=0,booted=false,nextDraw=0,limitFPS=60;
try{if(localStorage.getItem('cgFPS')==='30')limitFPS=30}catch{}
const fpsToggle=$('showFPS'),fpsMeter=$('fpsMeter');
let fpsStart=0,fpsFrames=0;
function resetMeter(){
 fpsStart=fpsFrames=0;fpsMeter.hidden=true;fpsMeter.textContent='– FPS'
}
try{fpsToggle.checked=localStorage.cgShowFPS==='1'}catch{}
fpsToggle.onchange=()=>{
 try{localStorage.cgShowFPS=fpsToggle.checked?'1':'0'}catch{}
 resetMeter()
};
function sampleFPS(now){
 if(!fpsToggle.checked)return;
 if(!fpsStart){fpsStart=now;fpsMeter.hidden=false;return}
 fpsFrames++;
 const elapsed=now-fpsStart;
 if(elapsed>=1000){
  fpsMeter.textContent=Math.round(fpsFrames*1000/elapsed)+' FPS';
  fpsStart=now;fpsFrames=0
 }
}
document.addEventListener('visibilitychange',resetMeter);
function schedule(){
 if(!booted||pendingFrame||document.hidden)return;
 pendingFrame=requestAnimationFrame(now=>{pendingFrame=0;frame(now)})
}
function wake(){
 nextDraw=0;schedule()
}
function rateChoice(n){
 limitFPS=n;
 for(const b of document.querySelectorAll('[data-fps]'))b.setAttribute('aria-pressed',String(+b.dataset.fps===n));
 try{localStorage.setItem('cgFPS',String(n))}catch{}
 wake()
}
for(const b of document.querySelectorAll('[data-fps]'))b.onclick=()=>rateChoice(+b.dataset.fps);
rateChoice(limitFPS);
for(const event of ['click','keydown','pointerdown','input','close'])document.addEventListener(event,schedule,true);

function resumeApp(){
 releaseAll();onresize();invalidateView();lastDraw=0;last=performance.now();
 if(!document.hidden&&!paused&&!lobby)audio?.resume();
 wake();
}
addEventListener('blur',releaseAll);addEventListener('resize',()=>{releaseAll();onresize();invalidateView()});
addEventListener('focus',resumeApp);
addEventListener('pageshow',resumeApp);
addEventListener('orientationchange',()=>{releaseAll();setTimeout(resumeApp,120)});
document.addEventListener('visibilitychange',()=>{releaseAll();lastDraw=0;last=performance.now();if(document.hidden){cancelAnimationFrame(pendingFrame);pendingFrame=0;audio?.suspend()}else resumeApp()});
document.oncontextmenu=e=>e.preventDefault();
// Envolvente longitudinal de discos solapados, en metros
const wagon=[[-1.76,.79],[-1.48,.98],[-.79,.98],[0,.98],[.84,.98],[1.44,.985],[1.76,.79]];
const outline=[[-1.61,.72],[-1.26,.945],[-.72,.976],[0,.96],[.72,.98],[1.31,1.015],[1.67,.726]];
let shock=0,cool=0;
const sparks=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:new T.Color(6,2,.22)}),84),dummy=new T.Object3D();
sparks.frustumCulled=false;sparks.count=0;scene.add(sparks);
const flames=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:new T.Color(4.5,1.8,.25),transparent:true,opacity:.85,depthWrite:false}),16);
flames.frustumCulled=false;flames.count=0;scene.add(flames);
const smoke=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:0xcad4e0,transparent:true,opacity:.22,depthWrite:false}),40);
smoke.frustumCulled=false;smoke.count=0;scene.add(smoke);
let debris=[],smokeP=[];
function crash(px,pz,nx,nz,hit){
 if(hit<1.9||cool>0)return;
 if(wearEnabled)markHit(px,pz,hit);
 cool=.18;shock=clamp(hit/13,.2,1);buzz([24,18,38]);if(gameMode==='drift'){driftScore=Math.floor(driftScore*.5);driftCombo=0;driftShowT=1.2;$('msg').textContent='¡CHOQUE! -50% DRIFT'}
 for(let i=0;i<12+shock*48;i++){
 let sp=rand()*7,lat=rand()*14-7;
 debris.push({p:V(px,.22+rand()*.35,pz),v:V(nx*sp+nz*lat,rand()*4,-nx*lat+nz*sp),life:.12+rand()*.44})}
 if(audio&&!mute){let buf=audio.createBuffer(1,Math.floor(audio.sampleRate*.29),audio.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*shock*.4*(1-i/d.length)**5;
 let source=audio.createBufferSource();source.buffer=buf;source.connect(audio.destination);source.start()}}
function effects(dt){
 if(shock||debris.length||sparks.count||cool>0){
  cool-=dt;shock*=Math.exp(-dt*7);if(shock<.0001)shock=0;$('damage').style.opacity=shock*.8;
  camera.position.y+=shock*.14*Math.sin(performance.now()*.1);camera.rotateZ(shock*.032*Math.cos(performance.now()*.071));
  debris=debris.filter(d=>(d.life-=dt)>0).slice(-84);
  sparks.count=debris.length;
  debris.forEach(({p,v,life},i)=>{v.y-=dt*12;p.addScaledVector(v,dt);if(p.y<.04){p.y=.04;v.y=Math.abs(v.y)*.38}
  dummy.position.copy(p);dummy.lookAt(p.clone().add(v));dummy.scale.set(.014,.014,Math.min(.22,life)*.9);dummy.updateMatrix();sparks.setMatrixAt(i,dummy.matrix)});sparks.instanceMatrix.needsUpdate=true;
 }
 if(flameT>0||launchHold||launchTimer>0||(gameMode==='npc'&&rivals.some(r=>r.boost>0&&r.mesh.visible))){
  flameT=Math.max(0,flameT-dt);
  const myOn=flameT>0||launchHold||launchTimer>0,sn=Math.sin(yaw),cs=Math.cos(yaw),rz=spec.length*.48;
  let fi=0;
  if(myOn){
   const nF=launchTimer>0?6:4;
   for(let i=0;i<nF&&fi<16;i++,fi++){
    const sideX=(i%2?1:-1)*.42,len=(launchTimer>0?.55:.28)+rand()*(launchTimer>0?.85:.45),brz=spec.length*.50+len*.4;
    dummy.position.set(x-sn*brz+cs*sideX,.34+rand()*.06,z+cs*brz+sn*sideX);
    dummy.rotation.set(0,-yaw,0);dummy.scale.set(.15,.14,len);dummy.updateMatrix();flames.setMatrixAt(fi,dummy.matrix);
   }
  }
  if(gameMode==='npc'){
   for(const r of rivals){
    if(r.boost<=0||!r.mesh.visible||fi>=15)continue;
    const rsn=Math.sin(r.wyaw),rcs=Math.cos(r.wyaw),rrz=(lineup[r.key]?.length||4.5)*.48;
    for(const sX of [-.42,.42]){
     if(fi>=16)break;
     const len=.55+rand()*.75,brz=rrz+len*.4;
     dummy.position.set(r.wx-rsn*brz+rcs*sX,.34,r.wz+rcs*brz+rsn*sX);
     dummy.rotation.set(0,-r.wyaw,0);dummy.scale.set(.14,.13,len);dummy.updateMatrix();flames.setMatrixAt(fi++,dummy.matrix);
    }
   }
  }
  flames.count=fi;flames.instanceMatrix.needsUpdate=true;
 }else flames.count=0;
 if((Math.abs(v)>2.2&&Math.abs(u)>6)||launchHold){
  const sn=Math.sin(yaw),cs=Math.cos(yaw),rz=spec.length*.36;
  for(const s of [-1,1])smokeP.push({p:V(x-sn*rz+cs*s*.78,.14,z+cs*rz+sn*s*.78),v:V((rand()-.5)*1.4,.7+rand()*.9,(rand()-.5)*1.4),life:.55});
 }
 smokeP=smokeP.filter(d=>(d.life-=dt)>0).slice(-40);smoke.count=smokeP.length;
 smokeP.forEach(({p,v,life},i)=>{p.addScaledVector(v,dt);const sc=.22+(1-life/.55)*.65;dummy.position.copy(p);dummy.rotation.set(0,0,0);dummy.scale.set(sc,sc*.7,sc);dummy.updateMatrix();smoke.setMatrixAt(i,dummy.matrix)});
 smoke.instanceMatrix.needsUpdate=true;}
const rails=[];
for(let i=0;i<N;i++)for(let sign of [-1,1]){
 let a=pts[i].clone().addScaledVector(side[i],sign*13),b=pts[i+1].clone().addScaledVector(side[i+1],sign*13);
 rails.push({a,b,i})}
for(let X of [-8,8])for(let s of [-1,1]){
 rails.push({a:V(X+s*.225,0,42.775),b:V(X+s*.225,0,43.225),i:27});
 rails.push({a:V(X-.225,0,43+s*.225),b:V(X+.225,0,43+s*.225),i:27})}
const localRails=pts.map((_,i)=>sierra?Array.from({length:42},(_,k)=>rails[(2*(i+N-10)+k)%(2*N)]):rails.filter(r=>{const gap=Math.abs(i-r.i);return Math.min(gap,N-gap)<=18}));
function collide(next){
 const sn=Math.sin(yaw),cs=Math.cos(yaw);
 for(let {a,b} of localRails[next]){
 if(Math.abs(x-a.x)>5||Math.abs(z-a.z)>5)continue;
 let dx=b.x-a.x,dz=b.z-a.z;
 for(let [offset,r] of (audi?wagon:spec.hitbox)){
 let cx=x-offset*sn,cz=z+offset*cs,t=clamp(((cx-a.x)*dx+(cz-a.z)*dz)/(dx*dx+dz*dz),0,1);
 let px=a.x+t*dx,pz=a.z+t*dz,nx=cx-px,nz=cz-pz,d=Math.hypot(nx,nz);
 if(d>=r+.045||d<1e-6)continue;
 nx/=d;nz/=d;let push=r+.046-d;x+=nx*push;z+=nz*push;
 let forward=sn*nx-cs*nz,right=cs*nx+sn*nz,arm=-offset*right;
 let hit=-(forward*u+right*v+arm*spin);
 if(hit>0){let impulse=hit*1.19/(1+arm*arm/1.65);
 u+=impulse*forward;v+=impulse*right;spin=clamp(spin+impulse*arm/1.65,-1.65,1.65);
 crash(px,pz,nx,nz,hit)}
 }}}
let wearEnabled=true;
try{wearEnabled=localStorage.getItem('cgWear')!=='0'}catch{}
const scars=Array.from({length:6},()=>new T.Vector4(0,0,0,0));
let scarId=0;
function resetWear(){for(const s of scars)s.w=0;for(const r of rivals)for(const m of r.marks)m.w=0;scarId=0}
function markHit(px,pz,hit){
 const dx=px-x,dz=pz-z,c=Math.cos(yaw),s=Math.sin(yaw);
 scars[scarId++%scars.length].set(clamp(dx*c+dz*s,-.94,.94),.56,clamp(-dx*s+dz*c,-spec.length*.46,spec.length*.46),clamp(.88+hit*.04,1,1.55))
}
$('wear').checked=wearEnabled;
$('wear').onchange=e=>{
 wearEnabled=e.target.checked;if(!wearEnabled)resetWear();
 try{localStorage.setItem('cgWear',wearEnabled?'1':'0')}catch{}
};
function wearShader(m,marks){
 const before=m.onBeforeCompile,code=m.customProgramCacheKey();
 m.customProgramCacheKey=()=>code+'-wear';
 m.onBeforeCompile=function(shader,renderer){
  before.call(this,shader,renderer);
  shader.uniforms.scars={value:marks};
  const shared='uniform vec4 scars[6]; varying vec3 bodyPt;\n';
  shader.vertexShader=shared+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    bodyPt=position;
    for(int j=0;j<6;j++){
     if(scars[j].w<=0.)continue;
     float crush=1.-smoothstep(.08,scars[j].w*.75,length((position-scars[j].xyz)*vec3(1.,1.25,1.)));
     transformed.xz-=normalize(scars[j].xz+vec2(.001))*.074*crush;
    }`);
  shader.fragmentShader=shared+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    float abrasion=0.;
    for(int j=0;j<6;j++){
     if(scars[j].w<=0.)continue;
     vec3 delta=(bodyPt-scars[j].xyz)*vec3(1.,1.65,1.);
     abrasion=max(abrasion,1.-smoothstep(.08,scars[j].w,length(delta)));
    }
    if(abrasion>.01){
     float h=bodyPt.y+.09*bodyPt.z+.055*bodyPt.x;
     float grain=fract(sin(dot(floor(bodyPt*145.),vec3(12.71,57.3,31.5)))*4375.);
     float line=smoothstep(.48,.92,sin(h*157.+sin(h*52.)+grain*1.2));
     vec3 bare=mix(vec3(.009),vec3(.72,.71,.65),line);
     diffuseColor.rgb=mix(diffuseColor.rgb,bare,min(1.,abrasion*1.6)*(.58+grain*.42));
     roughnessFactor=mix(roughnessFactor,.93,abrasion);

    }`);
 }
}
let hood=false,keys={},audio,motor,mute=false;
function reset(){
 invalidateView();acc=0;releaseAll();resetWear();saveDrift();driftFraction=dragTime=0;
 document.body.classList.toggle('soloGP',gameMode!=='npc');
 document.body.classList.toggle('sliding',gameMode==='drift');
 $('modeScore').hidden=gameMode==='npc';
 $('drift').setAttribute('aria-label',gameMode==='drift'?'Derrapar con el freno de mano':'Launch Control');
 prepareGhost();
 x=pts[0].x;z=pts[0].z;yaw=camYaw=0;u=v=spin=steer=ax=ay=idx=time=checkpoint=bump=0;rpm=950;gear=count=1;started=false;
 npcCharging=null;chargeRemaining=nextLaunch=0;hideBoost();launchNotice('');
 launchLeft=1;launchHold=false;launchPID=null;launchTimer=0;launchSmooth=0;$('drift')?.classList.remove('used','boosting','holding');
  driftScore=0;driftCombo=0;driftShowT=0;dragDone=false;ghostRec=[];ghostLastT=-1;holoPool.forEach(h=>{h.mesh.visible=false;h.target=null});arrowPool.forEach(a=>a.visible=false);spawnRivals();
 laps.length=0;$('lapList').replaceChildren();shock=cool=0;debris=[];sparks.count=0;$('msg').textContent=hint();window.cgTutorial?.onReset()}
function sound(){
 try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}
 audio=new AudioContext();motor=crearMotor(audio,active)
}
onkeydown=e=>{
 if(!lobby&&!paused&&(phase==='intro'||phase==='film')&&['Enter','Space'].includes(e.code)){e.preventDefault();startGrid();return}
 if(!lobby&&(phase==='end'||phase==='film'))return;
 if(lobby&&e.key==="Enter"&&!paused&&e.target===document.body)openSetup();if(entering||lobby||!ready||paused||e.repeat)return;keys[e.code]=true;
 if(e.code==='KeyC')hood=!hood;if(e.code==='KeyR')restartSession();if(e.code==='KeyM')mute=!mute;if(e.code==='KeyL'||e.code==='ShiftLeft'||e.code==='ShiftRight')startLaunchHold('key');
 if(!audio&&window.AudioContext)sound();if(audio)audio.resume()};
onkeyup=e=>{keys[e.code]=false;if((e.code==='KeyL'||e.code==='ShiftLeft'||e.code==='ShiftRight')&&launchPID==='key')releaseLaunchHold()};onblur=()=>{releaseAll();if(audio)audio.suspend()};
const stamp=t=>new Date(t*1000).toISOString().slice(14,23);
// La muestra más cercana puede pasar a cero antes de cruzar la línea real.
function raceProgress(q,dt){
 const prev=me.distance;
 const distance=q+N*Math.round((prev-q)/N);
 me.distance=distance;
 const line=(me.completed+1)*N;
 if(prev>=line||distance<line||me.finish!=null)return false;
 const crossing=raceClock-dt*(distance-line)/(distance-prev);
 me.completed++;
 count=Math.min(totalLaps,me.completed+1);
 const lapTime=crossing-me.lapStart;
 me.lapStart=crossing;
 laps.unshift({count:me.completed,time:lapTime});laps.length=Math.min(6,laps.length);
 if(me.completed===totalLaps){
  me.finish=crossing;me.distance=line;
  return true
 }
 return false
}
function physics(dt){
 if(phase&&phase!=='running')return;
 if(phase){
  holdGrid(dt);
  if(launchHold||npcCharging)return
 }
 if(phase){raceClock+=dt;time=raceClock}
 let gas=!!(held.throttle!=null||keys.KeyW||keys.ArrowUp),back=!!(held.stop!=null||keys.KeyS||keys.ArrowDown),hand=!!keys.Space||held.drift!=null,
 turn=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);
 if(launchTimer>0){launchTimer=Math.max(0,launchTimer-dt);if(launchTimer===0){$('drift')?.classList.remove('boosting');$('drift')?.classList.add('used')}}
 launchSmooth=mix(launchSmooth,launchTimer>0?1:0,1-Math.exp(-dt*(launchTimer>0?18:6)));
 if(stickID!==null)turn=analog;if((gas||back)&&!started){started=true;$('msg').textContent=''}
 if(!started)return;
 if(launchHold){
  u=mix(u,0,1-Math.exp(-dt*18));v=0;spin=0;brake=true;
  rpm=mix(rpm,8250+620*Math.sin(performance.now()*.055),dt*24);
  bump=.008*Math.sin(performance.now()*.09);
  return;
 }
 let s=side[idx],p=pts[idx],off=(x-p.x)*s.x+(z-p.z)*s.z,edge=Math.abs(off),speed=Math.abs(u);
 bump=edge>8.5&&edge<9.45?.045*Math.sin(time*speed*3):edge>=9.45?.014*Math.sin(time*68):0;
 let target=clamp(turn*sensitivity,-1.22,1.22)*.59/(1+.0041*speed*speed);
 steer=mix(steer,target,1-Math.exp(-dt*(target*steer<=0?15:13)*Math.sqrt(sensitivity)));
 brake=back&&u>.2||gas&&u<-.2||hand;
 const ratios=[.96,.69,.52,.416,.342,.29,.25];
 if(speed*ratios[gear-1]>21.8&&gear<7){gear++;if(rpm>6800)flameT=.12}
 if(speed*ratios[gear-1]<13&&gear>1)gear--;
 rpm=mix(rpm,clamp(900+speed*ratios[gear-1]*367+(gas||launchTimer>0?420:0)+(launchSmooth*650),920,9000),dt*15);
 let force=(gas||launchTimer>0)?spec.accel*Math.min(1,26/(speed+.1))*(launchTimer>0?gpBoost:1):back?-4:0;
 if(brake)force=-Math.sign(u)*Math.min(speed/dt,hand?6:13);
 else if(!gas&&!back&&launchTimer<=0)force=-Math.sign(u)*Math.min(speed/dt,1.4);
 force-=u*(.013+.00073*speed+(edge>9.44?.66:0));
 let grip=edge>9.44?6:spec.grip,load=clamp(.466-ax*.006,.39,.54),den=Math.max(4,speed),
 front=grip*load*Math.tanh(12*(steer*u-v-spin*(audi?1.54:1.43))/den),
 rear=grip*(1-load)*(hand?.24:gameMode==='drift'&&Math.abs(turn)>.4&&gas&&speed>5?.66:1)*Math.tanh(12*(spin*(audi?1.395:1.2)-v)/den);
 spin+=dt*(((audi?1.54:1.43)*front-(audi?1.395:1.2)*rear)/(audi?1.91:1.48)-spin*(.49+Math.max(0,4-speed)));
 spin=clamp(spin,-1.75,1.75);
 // Asistencia de guiñada limitada por adherencia. El freno de mano permite deslizar.
 if(!hand&&speed>3){
 let goal=clamp(u*Math.tan(steer)/spec.axle,-grip/den,grip/den);
 spin=mix(spin,goal,1-Math.exp(-dt*(Math.abs(turn)<.05?3.5:2.25)))}
 v+=dt*(front+rear-u*spin-v*(.65+Math.max(0,5-speed)));
 u=clamp(u+dt*(force+v*spin),-10,spec.limit*(launchTimer>0?1.22:1));
 ax=mix(ax,force,dt*8);ay=mix(ay,front+rear,dt*8);yaw+=spin*dt;
 x+=(u*Math.sin(yaw)+v*Math.cos(yaw))*dt;z+=(-u*Math.cos(yaw)+v*Math.sin(yaw))*dt;
 let next=idx,dist=Infinity;
 for(let k=-4;k<=4;k++){const n=(idx+k+N)%N,q=pts[n],d=(x-q.x)**2+(z-q.z)**2;if(d<dist){next=n;dist=d}}
 if(dist>144)next=nearest(x,z);
 let finished=false;
 if(phase){
  const along=(x-pts[next].x)*tang[next].x+(z-pts[next].z)*tang[next].z;
  const q=next+along;
  finished=raceProgress(q,dt);
 }
 updateRivals(dt);
 if(finished){time=me.finish;podium();return}
 collide(next);if(!phase&&next>=N*(checkpoint+1)/4&&next<N*(checkpoint+1)/4+4)checkpoint++;
 if(gameMode==='drift'){
  const slip=Math.atan2(Math.abs(v),Math.max(1,u));
  if(u>5.55&&slip>.072&&Math.abs(spin)>.16&&edge<10&&cool<=0){
   driftFraction+=dt*speed*Math.min(slip,1)*42;
   const points=Math.floor(driftFraction);driftFraction-=points;
   driftScore+=points;driftCombo+=points;driftShowT=1.2;
   showCallout('DRIFT','+'+driftCombo+' PTS','cyan',2700);
  }else if(driftShowT>0){
   driftShowT=Math.max(0,driftShowT-dt);
   if(!driftShowT){saveDrift();driftCombo=0}
  }
 }
 if(gameMode==='drag'&&!dragDone){
  const dist=pts[0].z-z;
  if(dist>=120){
   dragDone=true;dragTime=time;
   if(time<dragBest){dragBest=time;try{localStorage.setItem('cgDragBest_'+trackId,dragBest)}catch{}}
   showCallout('120M · '+stamp(time),Math.round(speed*3.6)+' KM/H'+(time<=dragBest?' ★':''),'gold',2700);
  }
 }
 if(gameMode==='race'&&time-ghostLastT>=.10&&ghostRec.length<7200){
  ghostLastT=time;ghostRec.push([+time.toFixed(2),+x.toFixed(2),+z.toFixed(2),+yaw.toFixed(3)]);
 }
 if(gameMode==='race'&&idx>N-5&&next<4&&checkpoint===3){
  if(gameMode==='race'){laps.unshift({count,time});laps.length=Math.min(6,laps.length);
  $('lapList').innerHTML=laps.map(l=>'<li class="'+(l.time===Math.min(...laps.map(a=>a.time))?'fast':'')+'">'+l.count+'　'+stamp(l.time)+'</li>').join('')}
  if(gameMode==='race'&&time<ghostTime&&ghostRec.length>10){
   ghostData=ghostRec.concat([[time,x,z,yaw]]);ghostTime=time;
   try{localStorage.setItem(ghostKey,JSON.stringify({points:ghostData,time}))}catch{}
  }
  ghostIndex=0;
  const ck=trackId+':'+active;if(!carLaps[ck]||time<carLaps[ck]){carLaps[ck]=time;try{localStorage.setItem('cgCarLaps',JSON.stringify(carLaps))}catch{}}
  best=Math.min(best,time);fixedBest=Math.min(fixedBest,time);storeSetting("pegasoLap",fixedBest);if(gameMode==='race'){showCallout('VUELTA '+String(count).padStart(2,'0'),time<=fixedBest?'★ RÉCORD':stamp(time),'cyan',2700);count++;time=0}checkpoint=0;ghostRec=[];ghostLastT=-1}
 idx=next;
 for(let w of wheels)w.wheel.rotation.x-=dt*u/w.y
}
let map=$('map').getContext('2d');
const trackPath=new Path2D();for(let p of pts)trackPath.lineTo(p.x*.76+80,p.z*.76+160);
const lapNumber=document.createTextNode(''),timer=document.createElement('strong'),fastest=document.createElement('small');
$('lap').replaceChildren(lapNumber,timer,fastest);
const hudCache={};let mapX=1e9,mapZ=1e9;
function setText(id,val){if(hudCache[id]!==val){hudCache[id]=val;$(id).textContent=val}}
function hud(){
 soloScore();
 const kph=String(Math.round(Math.abs(u)*3.6)),gStr=String(u<-.1?'R':gear),rVal=Math.round(rpm),wPct=rpm/90+'%',barCol=rpm>7800?'#ff4422':'#cbff39';
 setText('speed',kph);setText('gear',gStr);setText('rpm',String(rVal));
 if(hudCache.w!==wPct){hudCache.w=wPct;$('fill').style.width=wPct}
 if(hudCache.bc!==barCol){hudCache.bc=barCol;$('fill').style.background=barCol}
 if(!touchUI()){
  const ln=gameMode==='drift'?'MODO DRIFT':(gameMode==='race'||gameMode==='npc')?'VUELTA '+String(Math.min(count,totalLaps)).padStart(2,'0')+'/'+String(totalLaps).padStart(2,'0'):'VUELTA '+String(count).padStart(2,'0');
  const tm=gameMode==='drift'?driftScore+' PTS':stamp(time);
  const fb=gameMode==='drift'?'RÉCORD　'+driftBest+' PTS':'MEJOR　'+(isFinite(best)?stamp(best):'--:--.---');
  if(hudCache.ln!==ln){hudCache.ln=ln;lapNumber.nodeValue=ln}
  if(hudCache.tm!==tm){hudCache.tm=tm;timer.textContent=tm}
  if(hudCache.fb!==fb){hudCache.fb=fb;fastest.textContent=fb}
 }
 if(touchUI()){
  setText('kph',kph);setText('shift',gStr);setText('engine',rVal+' RPM');
  if(hudCache.lw!==wPct){hudCache.lw=wPct;$('leds').firstChild.style.width=wPct}
  const pr=brake?'100%':'0%',pw=!brake&&(held.throttle!=null||keys.KeyW||keys.ArrowUp)?'100%':'0%';
  if(hudCache.pr!==pr){hudCache.pr=pr;$('pressure').style.height=pr}
  if(hudCache.pw!==pw){hudCache.pw=pw;$('power').style.height=pw}
  setText('lapNo',(gameMode==='race'||gameMode==='npc')?String(Math.min(count,totalLaps)).padStart(2,'0')+'/'+totalLaps:String(count).padStart(2,'0'));
  setText('currentLap',stamp(time));setText('lastLap',laps.length?stamp(laps[0].time):'--:--.---');
  setText('bestLap',isFinite(fixedBest)?stamp(fixedBest):'--:--.---');
 }
 if(gameMode==='npc'||ghostMesh.visible||Math.abs(x-mapX)>.25||Math.abs(z-mapZ)>.25){
  mapX=x;mapZ=z;
  map.clearRect(0,0,360,320);map.strokeStyle='#ffffffc9';map.lineWidth=7;map.stroke(trackPath);if(ghostMesh.visible){map.beginPath();map.arc(ghostMesh.position.x*.76+80,ghostMesh.position.z*.76+160,13,0,7);map.fillStyle="#24ceff";map.fill()}for(const r of rivals){if(!r.finish&&typeof r.wx==='number'){map.beginPath();map.arc(r.wx*.76+80,r.wz*.76+160,8.5,0,7);map.fillStyle='#ffffff';map.fill()}}map.beginPath();map.arc(x*.76+80,z*.76+160,10.5,0,7);map.fillStyle='#ff2e4c';map.fill();
 }
 const shiftOn=rpm>7800;
 if(hudCache.sl!==shiftOn){hudCache.sl=shiftOn;$('shiftLed')?.classList.toggle('on',shiftOn)}
 if(gameMode==='drift'){setText('currentLap',driftScore+' PTS');setText('bestLap',driftBest+' PTS')}
 if(gameMode==='drag'&&dragDone)setText('lastLap',stamp(dragBest));
 window.cgTutorial?.update({speedKph:+kph,gas:!!(held.throttle!=null||keys.KeyW||keys.ArrowUp),back:!!(held.stop!=null||keys.KeyS||keys.ArrowDown),turn:stickID!==null?analog:(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),hand:!!keys.Space,hood,lobby,paused});
}
// Agrupar elementos fijos. El reflejo local se captura una vez al cargar.
const batches=new Map();
for(const obj of scene.children){
 if(!obj.isMesh||![cube,plane].includes(obj.geometry))continue;
 let key=obj.material.uuid+obj.castShadow+obj.geometry.uuid;if(obj.geometry===plane)key+=':'+Math.floor(obj.position.x/125)+':'+Math.floor(obj.position.z/125);
 if(!batches.has(key))batches.set(key,[]);batches.get(key).push(obj)}
for(const list of batches.values()){
 if(list.length<2)continue;
 let first=list[0],batch=new T.InstancedMesh(first.geometry,first.material,list.length);
 batch.castShadow=first.castShadow;batch.receiveShadow=true;
 list.forEach((o,i)=>{o.updateMatrix();batch.setMatrixAt(i,o.matrix);scene.remove(o)});scene.add(batch)}
// Las instancias fijas de la pista no necesitan matrices nuevas por cámara.
for(const obj of scene.children){
 if(!obj.isInstancedMesh||obj===sparks||obj===flames||obj===smoke)continue;
 obj.updateMatrixWorld(true);obj.matrixAutoUpdate=obj.matrixWorldAutoUpdate=false
}
batches.clear();
const probe=new T.WebGLCubeRenderTarget(256,{type:rt.texture.type,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
const reflection=new T.CubeCamera(.25,800,probe);reflection.position.copy(pts[0]).y+=1.2;
function reflect(){
 car.visible=false;reflection.update(renderer,scene);car.visible=true;
 for(let m of finishes){m.envMap=probe.texture;m.envMapIntensity=1.26;m.needsUpdate=true}}
let mirrorTick=0;
const mirror=new T.WebGLRenderTarget(1,1,{type:rt.texture.type}),refCam=new T.PerspectiveCamera(),wet={value:1};
const pool=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{tex:{value:mirror.texture},noise:{value:asphalt.normalMap},wet},vertexShader:`
varying vec4 proj;varying vec3 pos;
void main(){pos=position;gl_Position=proj=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`uniform sampler2D tex,noise;uniform float wet;varying vec4 proj;varying vec3 pos;
void main(){
vec2 uv=proj.xy/proj.w*.5+.5;
vec2 p=pos.xz;
vec2 n=texture2D(noise,p*.14).rg-.5;
float t=sin(p.x*1.8+p.y*.31+sin(p.y*.52))+cos(p.y*1.1+p.x*.4)+sin(p.x*4.+p.y*.8)*.36;
float pond=smoothstep(.03,.69,t+n.r*3.);
float fres=pow(1.-abs(normalize(cameraPosition-pos).y),3.);
vec3 col=texture2D(tex,vec2(uv.x,1.-uv.y)+n*mix(.12,.009,pond)).rgb;
gl_FragColor=vec4(col,wet*(.025+pond*.51+fres*.105)*smoothstep(0.,.06,uv.y));}`});
strip(-8.2,8.2,.013,.013,pool);
// En GPU por mosaicos no hace falta escribir la profundidad a memoria tras cada pasada.
const gpu=renderer.getContext(),depthOnly=[gpu.DEPTH_ATTACHMENT];
function discardDepth(){
 if(mobileGPU&&gpu.invalidateFramebuffer)gpu.invalidateFramebuffer(gpu.FRAMEBUFFER,depthOnly)
}
let shadowView='';
function renderTrack(){
 const reflected=puddles();
 // El reflejo acaba de actualizar todas las matrices de la escena.
 if(reflected)scene.matrixWorldAutoUpdate=false;
 if(mobileGPU&&phase){
  const key=(phase==='intro'||phase==='lights'||(phase==='running'&&!u&&!v&&!spin&&!steer&&!bump&&!ax&&!ay&&!launchSmooth))
   ?[active,x,z,yaw,mode,timeMode,phase].join('/'):'';
  renderer.shadowMap.autoUpdate=!key||key!==shadowView;
  shadowView=key
 }else shadowView='';
 renderer.setRenderTarget(rt);renderer.render(scene,camera);discardDepth();
 scene.matrixWorldAutoUpdate=true;renderer.shadowMap.autoUpdate=true;
 renderer.setRenderTarget(null);renderer.render(post,ortho)
}
function puddles(){
 if(!wet.value||!pool.visible)return;
 if(phase==='running'&&touchUI()&&Math.abs(u)<18&&mirrorTick++%2)return;
 const factor=touchUI()?.46:.6;
 mirror.setSize(Math.ceil(rt.width*factor),Math.ceil(rt.height*factor));
 refCam.copy(camera);refCam.layers.set(0);refCam.far=360;refCam.updateProjectionMatrix();refCam.position.y*=-1;
 const dir=camera.getWorldDirection(V());dir.y*=-1;refCam.lookAt(dir.add(refCam.position));
 pool.visible=grass.visible=asphalt.visible=rubber.visible=false;
 renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(mirror);renderer.render(scene,refCam);discardDepth();renderer.shadowMap.autoUpdate=true;
 pool.visible=grass.visible=asphalt.visible=rubber.visible=true;return true}
const fiesta=group();
for(let i=0;i<19;i++){
 let a=i*2.4,g=group(fiesta);g.position.set(80+Math.sin(a)*220,26+rand()*69,Math.cos(a)*225);if(i<6)g.position.set([-94,-46,27,58,96,-15][i], [44,31,37,52,29,46][i],-105-i*15);
 let tex=texture(256,256,(c,w,h)=>{for(let j=0;j<16;j++){c.fillStyle=['#ff4061','#ffd131','#0c9fce','#ebf4ff'][(j+i)%4];c.fillRect(j*16,0,16,256)}c.fillStyle='#fff';c.fillRect(0,126,256,25)});
 let m=mat(0xffffff);m.map=tex;
 mesh(g,new T.LatheGeometry([[.9,-7],[2,-5],[4.6,-2],[5,1],[4.4,3.5],[3,5],[0,5.8]].map(p=>new T.Vector2(...p)),32),m);
 box(g,dark,0,-8,0,1.6,1.5,1.6)}
let mode=0,timeMode=0,lightDir=V(),autumn=trees.map(()=>treeTexture(true)),green=trees.map(t=>t.map);
const precipCount=750,precipPos=new Float32Array(precipCount*3),precipGeo=new T.BufferGeometry();
for(let i=0;i<precipCount;i++){precipPos[i*3]=(rand()-.5)*44;precipPos[i*3+1]=rand()*16;precipPos[i*3+2]=(rand()-.5)*44}
precipGeo.setAttribute('position',new T.BufferAttribute(precipPos,3));
const precipMat=new T.PointsMaterial({color:0xd8ecff,size:.14,transparent:true,opacity:.68,depthWrite:false});
const precip=new T.Points(precipGeo,precipMat);precip.frustumCulled=false;precip.visible=false;scene.add(precip);
let lampX=Infinity,lampZ=Infinity;
const nearLamps=polePos.map(p=>({p,d:0}));
function weatherFX(dt){
 if(timeMode>=2&&((lampX-x)**2+(lampZ-z)**2>.25)){
  lampX=x;lampZ=z;
  const power=timeMode===2?34:timeMode===3?22:18;
  for(const l of nearLamps)l.d=(l.p.x-x)**2+(l.p.z-z)**2;
  const near=nearLamps.sort((a,b)=>a.d-b.d);
  for(let k=0;k<trackLamps.length;k++){
   const target=near[k]?.p;
   if(target){trackLamps[k].position.set(target.x,5.7,target.z);trackLamps[k].intensity=power}
   else trackLamps[k].intensity=0
  }
 }
 if(timeMode!==3&&timeMode!==4){precip.visible=false;return}
 precip.visible=true;
 const snow=timeMode===4,fall=snow?3.4:24,cx=camera.position.x,cz=camera.position.z;
 const tNow=performance.now()*.002;
 for(let i=0;i<precipCount;i++){
  let ix=i*3,px=precipPos[ix],py=precipPos[ix+1],pz=precipPos[ix+2];
  py-=fall*dt;
  if(snow){px+=Math.sin(tNow+i)*.9*dt;pz+=Math.cos(tNow*.8+i)*.7*dt}
  if(py<0)py=15.5+rand()*1.5;
  if(px-cx>22)px-=44;else if(px-cx<-22)px+=44;
  if(pz-cz>22)pz-=44;else if(pz-cz<-22)pz+=44;
  precipPos[ix]=px;precipPos[ix+1]=py;precipPos[ix+2]=pz;
 }
 precipGeo.attributes.position.needsUpdate=true;
}
function applyCarLights(t){
 if(!car)return;
 car.traverse(o=>{
  if(o.isSpotLight&&o.userData.headlamp){o.visible=t>=2;o.intensity=t===2?250:t>=3?(tokyo?195:120):0;o.distance=t===2?92:t>=3?(tokyo?92:55):0}
 });
}
function weather(i,t=timeMode){
 if(tokyo&&t<2)t=2;
 mode=i;timeMode=t;
 // Ambiente (mode): 0 Bosque, 1 Festival, 2 Otoño, 3 Circuito
 const env=[
  [0xd3e2ed,.0068,0xffedd6,1.86,1.22,1,[-36,29,-50]],
  [0xbde2ff,.002,0xfff5e6,3.5,1.48,0,[-49,62,32]],
  [0xffd2a4,.0048,0xffbd6f,4.4,1.05,0,[52,21,-30]],
  [0xccdcf1,.0027,0xfff6eb,3.1,.95,0,[-52,48,22]]][i];
 // Horario/clima (timeMode): 0 Soleado, 1 Nublado, 2 Noche, 3 Lluvioso, 4 Nevado
 const skyCfg=[
  [env[0],env[1],env[2],env[3],env[4],.62,env[5],env[6]],
  [0x9fb0c2,.0045,0xdce6f2,1.35,.72,.52,0,[-40,48,20]],
  tokyo?[0x040712,.0038,0x7090ff,.48,.08,.22,.48,[28,38,-42]]:[0x070d1a,.0055,0x6b8cff,.42,.10,.16,.18,[32,38,-40]],
  tokyo?[0x03060f,.0056,0x6488ee,.44,.06,.20,1,[24,34,-40]]:[0x7c8e9e,.0072,0xcad8e8,1.15,.55,.42,1,[-36,29,-50]],
  tokyo?[0x0a1120,.0048,0x9bb8ff,.62,.11,.28,.35,[28,38,-42]]:[0xd7e4f0,.0062,0xeef6ff,1.85,.92,.58,.25,[-52,48,22]]][t];
 const [fog,density,light,power,skyPower,hemiPow,w,dir]=skyCfg;
 scene.fog.color.setHex(fog);scene.fog.density=density;sun.color.setHex(light);sun.intensity=power;
 hemi.intensity=hemiPow;lightDir.set(...dir);scene.backgroundIntensity=skyPower;
 wet.value=w;pool.visible=tokyo||w===1;
 asphalt.color.setHex(tokyo?0x454d58:t===3||w===1?0x555c63:t===2?0x666d76:t===4?0x77808a:0xa6a6aa);
 asphalt.roughness=tokyo?.34:t===3||w===1?.32:t===2?.52:t===4?.68:.84;
 trees.forEach((m,k)=>{m.map=i===2?autumn[k]:green[k];m.color.setHex(t===2?0x506078:t===4?0xe6f0fa:i===1?0xd4ffad:0xffffff)});
 grass.color.setHex(tokyo?0xffffff:t===4?0xdde8f2:t===2?0x313d46:[0x89937a,0xa6d871,0xd19b57,0xb9b684][i]);
 fiesta.visible=!tokyo&&i===1;
 const lightsOn=t>=2;lampX=Infinity;for(const lamp of trackLamps)lamp.visible=lightsOn;
 lampHead.color.setRGB(lightsOn?5.5:.22,lightsOn?5.1:.25,lightsOn?4.2:.3);
 trackLamps.forEach((l,k)=>l.color.setHex(tokyo?[0x4be8ff,0xff52b8,0xffe4b5,0x57f2c8,0xff9b52][k]:t===2?0xffe4b5:t===3?0xd6ebff:0xfff1dc));
 precipMat.size=t===4?.22:.11;precipMat.opacity=t===4?.82:.55;precipMat.color.setHex(t===4?0xffffff:0xc8e0f8);
 applyCarLights(t);
 document.querySelectorAll('#choices button').forEach((b,k)=>b.classList.toggle('active',k===i));
 document.querySelectorAll('#horarios button').forEach((b,k)=>{b.classList.toggle('active',k===t);b.disabled=tokyo&&k<2});
 const hl=document.querySelector('#horarios')?.previousElementSibling;if(hl)hl.textContent=tokyo?'Clima nocturno (Tokyo)':'Horario y clima';
 if(ready){recolor();reflect();if(lobby&&car.parent===room)finishMap(studioProbe.texture)}}
let previous=new T.WebGLRenderTarget(1,1,{type:rt.texture.type,samples:mobileGPU?0:2}),progress=1;
function changeTime(t){if(tokyo&&t<2)return;try{localStorage.setItem('cgHorario',t)}catch{}
 if(!ready||workshop.editing()||timeMode===t)return;
 if(paused)options(false);
 if(!lobby&&rt.width&&renderer.info.render.calls){
 const old=rt;rt=previous;previous=old;rt.setSize(old.width,old.height);
 fx.uniforms.src.value=rt.texture;fx.uniforms.before.value=old.texture;progress=0}
 weather(mode,t)}
function gust(dt){
 progress=Math.min(1,progress+dt/1.32);
 fx.uniforms.wind.value=progress;
 if(progress===1&&previous.width>1){previous.setSize(1,1);fx.uniforms.before.value=null}}
const modeLabels={npc:'Contra NPC',race:'Contrarreloj',free:'Modo Libre',drift:'Drift',drag:'Aceleración · 120 m'};
const modePanel=$('modePanel'),forecast=$('forecast');
forecast.innerHTML=$('horarios').innerHTML;
let draft;
function syncSetup(){
 if(draft.game==='npc')anticipateGrid();
 for(const b of modePanel.querySelectorAll('[data-track]'))b.setAttribute('aria-pressed',b.dataset.track===draft.track);
 for(const b of modePanel.querySelectorAll('[data-pick]')){
  const on=b.dataset.pick===draft.game;
  b.setAttribute('aria-pressed',on);
  if(on)$('modeHint').textContent=b.lastChild.textContent;
 }
 $('npcLevel').hidden=draft.game!=='npc';
 if($('quickNpcs'))$('quickNpcs').value=String(draft.npcs);
 if($('quickLaps'))$('quickLaps').value=String(draft.laps);
 if($('quickWear'))$('quickWear').checked=draft.wear;
 for(const [id,key] of [['choices','env'],['forecast','sky']]){
  [...$(id).children].forEach((b,i)=>{
   b.disabled=key==='sky'&&draft.track==='tokyo'&&i<2;
   b.setAttribute('aria-pressed',i===draft[key]);
   b.onclick=()=>{draft[key]=i;syncSetup()}
  })
 }
}
function openSetup(){
 if(!ready||entering||!lobby||modePanel.open)return;
 const game=readMode();
 draft={track:trackId,game,env:mode,sky:timeMode,npcs:npcCount,laps:totalLaps,wear:wearEnabled};
 $('quickLevel').value=difficulty.value;
 if($('quickNpcs'))$('quickNpcs').value=String(npcCount);
 if($('quickLaps'))$('quickLaps').value=String(totalLaps);
 if($('quickWear'))$('quickWear').checked=wearEnabled;
 syncSetup();modePanel.showModal();modePanel.scrollTop=0
}
function readMode(){
 try{const m=localStorage.cgRaceMode;if(Object.hasOwn(modeLabels,m))return m}catch{}
 return 'npc'
}
for(const b of modePanel.querySelectorAll('[data-track]'))b.onclick=()=>{
 draft.track=b.dataset.track;if(draft.track==='tokyo')draft.sky=Math.max(2,draft.sky);syncSetup()
};
for(const b of modePanel.querySelectorAll('[data-pick]'))b.onclick=()=>{draft.game=b.dataset.pick;syncSetup()};
if($('quickNpcs'))$('quickNpcs').onchange=e=>{draft.npcs=clamp(+e.target.value||3,1,8);setNpcCount(draft.npcs);upcomingGrid=null;syncSetup()};
if($('quickLaps'))$('quickLaps').onchange=e=>{draft.laps=clamp(+e.target.value||3,1,7);setTotalLaps(draft.laps);syncSetup()};
if($('quickWear'))$('quickWear').onchange=e=>{draft.wear=e.target.checked};
modePanel.onkeydown=e=>e.stopPropagation();
$('closeModes').onclick=()=>modePanel.close();

$('launchRace').onclick=()=>{
 modePanel.close();
 difficulty.value=$('quickLevel').value;
 if($('quickNpcs'))setNpcCount(+$('quickNpcs').value||3);
 if($('quickLaps'))setTotalLaps(+$('quickLaps').value||3);
 if($('quickWear')){wearEnabled=$('quickWear').checked;$('wear').checked=wearEnabled;if(!wearEnabled)resetWear();try{localStorage.setItem('cgWear',wearEnabled?'1':'0')}catch{}}
 try{localStorage.nivelGP=difficulty.value;localStorage.cgRaceMode=draft.game;localStorage.cgWeather=draft.env;localStorage.cgHorario=draft.sky}catch{}
 if(draft.track!==trackId){
  entering=true;window.showLoading?.('CARGANDO CIRCUITO',20);
  const url=new URL(location.href);url.searchParams.set('pista',draft.track);
  url.searchParams.set('salida',[draft.game,draft.env,draft.sky,difficulty.value,totalLaps,npcCount].join('-'));
  if(draft.game==='npc'&&upcomingGrid)url.searchParams.set('rivales',upcomingGrid.join(','));
  location.replace(url);return
 }
 if(mode!==draft.env||timeMode!==draft.sky)weather(draft.env,draft.sky);
 if(draft.game!=='npc')upcomingGrid=null;
 gameMode=draft.game;restartSession()
};
function exitRace(){
 if(entering)return;
 gameMode='free';reset();home()
}
function restartSession(){
 if(entering)return;
 reset();orbit=.43;
 if(!lobby&&gameMode!=='npc'){options(false);return}
 if(!lobby)options(true);
 go()
}
document.querySelectorAll('#horarios button').forEach((b,t)=>b.onclick=()=>{changeTime(t);options(false)});
addEventListener('keydown',e=>{if(phase==='end'||phase==='film')return;if(entering||document.querySelector('dialog[open]'))return;if(!lobby&&!paused&&/^[1-5]$/.test(e.key))changeTime(+e.key-1);if(ready&&e.key==='Escape'){if(editingControls)exitCtrlEditor(false);else if(workshop.editing())workshop.finish(false);else options(!paused)}});
let orbit=.43,drag=false,dragX;
let surfaceView=renderer.domElement;
surfaceView.onpointerdown=e=>{if(lobby||paused||editingControls)return;drag=e.pointerId;dragX=e.clientX};
let lobby=true;document.body.classList.add('lobby');
const room=new T.Scene(),eye=new T.PerspectiveCamera(35,1,.05,50);
room.background=new T.Color(0x0c111b);room.environment=sky;
let tiles=mat(0x424d59,.42,.21);tiles.map=asphalt.map;tiles.normalMap=asphalt.normalMap;tiles.normalScale.setScalar(.075);
box(room,tiles,0,-.06,0,29,.1,23);
let wall=mat(0x544343);wall.map=texture(1024,512,(c,w,h)=>{
 c.fillStyle='#4f4e50';c.fillRect(0,0,w,h);
 for(let i=0;i<22;i++)for(let j=-1;j<16;j++){c.fillStyle='hsl(13,22%,'+(34+rand()*22)+'%)';c.fillRect(j*70+(i%2)*35,i*24,68,22)}
 for(let i=0;i<60000;i++){c.fillStyle=rand()>.5?'#15172033':'#aaa2';c.fillRect(rand()*w,rand()*h,2,2)}});wall.map.repeat.set(2,1);
box(room,wall,0,3,-4,23,7,.3);
let tube=new T.MeshBasicMaterial({color:new T.Color(4,5,6)});
for(let i=-3;i<=3;i++){
 box(room,dark,i*3,2,-3.67,.17,5,.25);
 box(room,tube,i*3+1.5,3.19,-3.51,2.5,.055,.1);
 box(room,steel,i*3+1.5,.09,-3.51,2.9,.18,.1)}
for(let x of [-3.7,4.7]){
 for(let i=0;i<5;i++)box(room,dark,x,i*.62,-3,2,.07,1.06);
 for(let j of [-1,1])box(room,steel,x+j,1.25,-2.47,.06,2.65,.06);
 for(let i=0;i<10;i++)box(room,i%4?dark:steel,x+(i%3-1)*.56,.24+Math.floor(i/3)*.62,-3,.49,.36,.66)}
for(let [x,y,z,color,power] of [[-2,3,2,0xffcd89,42],[3,3,-2,0x81bdff,60],[4,2,3,0xfffaf2,19]]){
 let l=new T.PointLight(color,power,12);l.position.set(x,y,z);room.add(l)}
// Puerta enrollable, armarios de herramientas y neumáticos del box.
const shutter=mat(0xb4baca,.28,.42);
shutter.map=texture(1536,768,(c,w,h)=>{
 c.fillStyle='#3e4a59';c.fillRect(0,0,w,h);
 for(let i=0;i<h;i+=21){
  c.fillStyle='#121a24';c.fillRect(0,i,w,4);
  c.fillStyle='#708191';c.fillRect(0,i+4,w,2)
 }
 c.fillStyle='#101825';c.fillRect(0,0,w,162);
 c.fillStyle='#ffb52a';c.fillRect(0,151,w,10);
 c.font='italic 900 104px Arial';c.textAlign='center';c.fillText('GARAGE   /   01',w/2,112);
 for(let i=0;i<2;i++)for(let j=0;j<6;j++)for(const x of [35,1260]){
  c.fillStyle=(i+j)%2?'#f8fafc':'#181e2a';c.fillRect(x+j*39,36+i*39,39,39)
 }
});
box(room,shutter,0,1.43,-3.42,5.73,2.86,.09);
const cabinet=mat(0xc91d24,.24,.36),rubberGP=mat(0x18191c,.04,.86);
for(let side of [-1,1]){
 const x=side*3.56;
 box(room,cabinet,x,.67,-1.97,1.24,1.24,.65);
 box(room,dark,x,1.325,-1.97,1.3,.085,.7);
 for(let h=0;h<6;h++)box(room,steel,x,.25+h*.18,-1.635,1.1,.036,.042);
 for(let i=0;i<3;i++)mesh(room,new T.TorusGeometry(.268,.098,12,32),rubberGP,x,1.48+i*.207,-1.97).rotation.x=pi/2;
 box(room,mat(0xffb425),side*1.89,.001,0,.052,.003,6.9)
}
eye.position.set(0,1.24,7.3);const studio=new T.DirectionalLight(0xfffaff,1.1);studio.position.set(3,6,2);studio.castShadow=true;studio.shadow.mapSize.set(1024,1024);room.add(studio);
for(let side of [-1,1]){
 box(room,tube,3.15*side,3.6,0,.12,.045,7);
 box(room,tube,4.1*side,1.48,-2.31,.04,2.62,.04);
 let line=new T.PointLight(0xc6e8ff,13,6);line.position.set(side*3,2.85,1.1);room.add(line)}
room.add(new T.HemisphereLight(0xc5dfff,0x442d2b,.45));
let fixedBest=Infinity,studioProbe=new T.WebGLCubeRenderTarget(256,{type:rt.texture.type,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
let booth=new T.CubeCamera(.1,40,studioProbe);booth.position.y=1;booth.update(renderer,room);
function finishMap(tex){for(let m of finishes){if(!m.envMap)m.needsUpdate=true;m.envMap=tex}}
try{fixedBest=+localStorage.getItem(tokyo?'tokyoLap':sierra?'sierraLap':'pegasoLap')||Infinity}catch{}
function records(){
 let t=isFinite(fixedBest)?stamp(fixedBest):'--:--.---';$('record').textContent=t;
 const myCar=carLaps[trackId+':'+active];
 const entries=Object.entries(carLaps).filter(([k])=>k.startsWith(trackId+':')).sort((a,b)=>a[1]-b[1]).slice(0,4)
  .map(([k,v])=>'<div><span>'+(lineup[k.split(':')[1]]?.name||k.split(':')[1])+'</span><b>'+stamp(v)+'</b></div>').join('');
 $('stats').innerHTML='<h3>MEJOR VUELTA</h3><strong>'+t+'</strong><p>Con '+spec.name+': '+(myCar?stamp(myCar):'--:--.---')+' · Sesión: '+(isFinite(best)?stamp(best):'--:--.---')+'</p>'+(entries?'<div class="car-records">'+entries+'</div>':'')}
records();
function home(){
 if(!new URLSearchParams(location.search).has('salida'))setTimeout(anticipateGrid,100);
 invalidateView();saveDrift();
 options(false);lobby=true;audio?.suspend();$('home').hidden=false;document.body.classList.add('lobby');records();$('play').innerHTML='<span>▶</span>'+'Correr';progress=1;window.cgTutorial?.onLobby()}
let tipTimer;
function fullscreenTip(){
 const tip=$('fullNote');
 tip.textContent=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
 ?'En Safari, toca Compartir → Agregar a Inicio → Abrir como app web. Juega desde el ícono de inicio.'
 :'Para ocultar las barras, abre el menú del navegador y añade el juego a la pantalla de inicio.';
 tip.hidden=false;clearTimeout(tipTimer);tipTimer=setTimeout(()=>tip.hidden=true,6500)}
$('fullNote').onclick=()=>$('fullNote').hidden=true;
async function expand(manual){
 let root=document.documentElement;
 if(document.fullscreenElement||document.webkitFullscreenElement){
 if(manual)await (document.exitFullscreen||document.webkitExitFullscreen)?.call(document);
 return}
 if(navigator.standalone||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches)return;
 try{
 const open=root.requestFullscreen||root.webkitRequestFullscreen;
 if(!open){if(manual)fullscreenTip();return}
 await open.call(root,{navigationUI:'hide'});
 try{await screen.orientation.lock('landscape')}catch{}
 }catch{if(manual)fullscreenTip()}}
$('full').onclick=()=>expand(true);
document.addEventListener('fullscreenchange',()=>requestAnimationFrame(onresize));
window.visualViewport?.addEventListener('resize',()=>requestAnimationFrame(()=>{onresize();invalidateView()}));
let introT=1;
for(const cam of [camera,eye,lensGP])cam.layers.enable(1);
function prewarmRace(){
 if(!car)return;
 const prev=car.parent;
 scene.add(car);finishMap(probe.texture);
 car.position.set(pts[0].x,0,pts[0].z);car.rotation.set(0,0,0);
 sun.target.position.copy(car.position);sun.position.copy(car.position).add(lightDir);
 camera.position.set(pts[0].x,spec.height+.3,pts[0].z+spec.length*1.275);
 camera.lookAt(pts[0].x,0,pts[0].z-12);
 drawRivals();renderer.compile(scene,camera);
 renderer.setRenderTarget(rt);renderer.render(scene,camera);renderer.setRenderTarget(null);
 if(prev)prev.add(car);
}
let entering=false;
async function go(){if(entering||workshop.editing())return;if(ready&&touchUI())expand(false);if(!started)$("msg").textContent=hint();
 if(!ready)return;
 if(!started){
  entering=true;introT=0;
  if(window.showLoading){showLoading('PREPARANDO '+trackName.toUpperCase(),35);await uiTick();if(gameMode!=='npc')stage(75,'CALIBRANDO REFLEJOS');await uiTick()}
 }
 if(!started&&gameMode==='npc'){
  await gridLoad;
  if(rivals.some(r=>!r.real)){
   stage(0,'No se pudo cargar la parrilla. Revisa la conexión.');
   await new Promise(resolve=>setTimeout(resolve,2000));window.hideLoading?.();entering=false;exitRace();return
  }
  stage(94,'ILUMINANDO PARRILLA');await uiTick();
  updateRivals(0);prewarmRace();await uiTick()
 }
 entering=false;options(false);enableAudio();lobby=false;$('home').hidden=true;document.body.classList.remove('lobby');scene.add(car);finishMap(probe.texture);
 if(!started&&window.hideLoading){stage(100,'¡EN PISTA!');await uiTick();hideLoading()}
 last=performance.now();acc=0;wake();if(gameMode==='free')window.cgTutorial?.onStart()}
$('play').onclick=openSetup;$('menuReturn').onclick=()=>{if(!started||confirm('¿Salir al menú y terminar la sesión?'))exitRace()};
for(let id of ['garage','prefs','records'])$(id).onclick=async()=>{if(!ready||id==="garage"&&spec.locked)return;if(id==='garage'&&window.showLoading){showLoading('ABRIENDO TALLER '+spec.name.toUpperCase(),40);await uiTick()}records();options(true);$('options').dataset.panel=id;if(id==='garage'){workshop.open();showroom(performance.now());if(window.hideLoading){stage(100,'TALLER LISTO');await uiTick();hideLoading()}}};
const gallery=new T.Scene();gallery.background=new T.Color(0xbfcbd7);gallery.environment=sky;
gallery.fog=new T.Fog(0xd4dce3,7,19);
let deck=mat(0x7d8996,.38,.23);
box(gallery,deck,0,-.074,0,40,.12,40);
box(gallery,mat(0xbac6ce),0,5,-6,30,10,.1);
for(let i=-8;i<=8;i++){
 box(gallery,mat(0x6d7781),i*2,-.012,0,.014,.002,27);
 box(gallery,mat(0x6d7781),0,-.012,i*2,30,.002,.014);
 box(gallery,tube,i*2,2,-5.9,.068,8,.07).rotation.z=-.34}
let keyLight=studio.clone();keyLight.position.set(-4,7,3);keyLight.intensity=2.4;
gallery.add(keyLight,new T.HemisphereLight(0xffffff,0x9aa5b3,1.05));
let galleryMap=new T.WebGLCubeRenderTarget(256,{type:rt.texture.type,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
let gCam=new T.CubeCamera(.1,50,galleryMap);gCam.position.y=1;gCam.update(renderer,gallery);
function showroom(now){
 const edit=workshop.editing(),place=edit?gallery:room;if(car.parent!==place){place.add(car);finishMap(edit?galleryMap.texture:studioProbe.texture)}
 car.rotation.set(0,car.rotation.y,0);car.position.set(0,0,0);let focus=paused&&$('options').dataset.panel==='garage'?part:'paint';
 let angle=focus==='trim'?1.58:focus==='rim'?1.88:2.32;
 car.rotation.y=angle+Math.atan2(Math.sin(car.rotation.y-angle),Math.cos(car.rotation.y-angle))*(stillFrames>=24?0:.77);body.rotation.set(0,0,0);
 for(let w of wheels)w.hub.rotation.y=0;
 eye.aspect=camera.aspect;eye.fov=2*Math.atan(5.1/Math.min(2.26,eye.aspect)/9.8)*180/pi;eye.updateProjectionMatrix();
 let close=focus==='trim',wheel=focus==='rim';
 eye.position.lerp(V(0,close?spec.height*.9:wheel?.76:1.24,close?2.74:wheel?4.75:edit?spec.length*1.73:spec.length*1.82),stillFrames>=24?1:.23);
 eye.lookAt(close?.023:wheel?(audi?-2:-1.68):edit?-.87:0,close?spec.height*.72:wheel?.33:edit?.56:spec.height*.6,0);
 fx.uniforms.wind.value=1;fx.uniforms.velocity.value=0;
 renderer.setRenderTarget(rt);renderer.render(place,eye);renderer.setRenderTarget(null);renderer.render(post,ortho)}
weather(0);let last=performance.now(),acc=0;
let restingView='',detailView='',stillFrames=0;
const mustRotate=matchMedia('(orientation:portrait) and (pointer:coarse),(orientation:portrait) and (max-width:850px)');
mustRotate.addEventListener?.('change',resumeApp);
function invalidateView(){shadowView='';restingView=detailView='';stillFrames=0;wake()}
renderer.domElement.addEventListener('webglcontextlost',e=>e.preventDefault());
renderer.domElement.addEventListener('webglcontextrestored',()=>{invalidateView();onresize();prewarmRace()});
let lastDraw=0,nextHud=0;
function frame(now){
 if(document.hidden||mustRotate.matches||!ready||(!lobby&&paused)||phase==='end'){last=now;return}
 const period=1000/(lobby?30:limitFPS);
 if(now+.8<nextDraw){schedule();return}
 nextDraw=nextDraw&&now-nextDraw<period?nextDraw+period:now+period;
 if(lobby){
  last=now;
  const detail=active+'/'+(workshop.editing()?part:'home')+'/'+rt.width+'x'+rt.height;
  if(detail!==detailView){detailView=detail;stillFrames=0}
  if(stillFrames<24){
   lastDraw=now;stillFrames++;showroom(now);
   if(stillFrames<24)schedule()
  }
  return
 }
 lastDraw=now;
 if(phase==='film'){drawFilm(now);last=now;schedule();return}
 if(started&&!phase)time+=(now-last)/1000;let dt=Math.min(.1,(now-last)/1000);gridFrame(Math.min(.5,(now-last)/1000));last=now;acc+=dt;while(acc>=1/120){physics(1/120);acc-=1/120}
 if(npcCharging)boostBar.style.transform='scaleX('+(1-chargeRemaining/chargeDuration)+')';
 if(phase==="film"){schedule();return}
 if(motor)motor.update(rpm,Math.abs(u),!!(held.throttle!=null||keys.KeyW||keys.ArrowUp)||launchHold||launchTimer>0,gear,hood,mute);
 // Al esperar la salida, conserva el fotograma hasta que cambie la vista.
 if((!phase||phase==='lights')&&!started&&progress===1&&!shock&&!debris.length&&timeMode<3&&introT>=1&&!drag){
 const view=[audi,orbit,hood,mode,timeMode,rt.width,rt.height,touchUI()].join('/');
 if(restingView===view){if(!fpsMeter.hidden)resetMeter();if(phase==='lights')schedule();return}
 restingView=view
 }else restingView='';
 car.position.set(x,0,z);car.rotation.set(0,-yaw,0);
 ghostFrame();
 body.rotation.x=-ax*.004-launchSmooth*.026;body.rotation.z=ay*.005;body.position.y=bump*.55;
 if(tail)tail.emissive.setHex(0xff0011).multiplyScalar(brake?8:timeMode>=2?2.5:.42);
 for(let w of wheels){w.hub.rotation.y=w.z<0?-steer:0;w.hub.position.y=w.y+Math.max(0,bump)}
 sun.target.position.copy(car.position);sun.position.copy(car.position).add(lightDir);
 camYaw=mix(camYaw,yaw,1-Math.exp(-dt*8));
 const f=Math.abs(u)/80,a=hood?yaw:camYaw+(phase==='intro'||phase==='lights'?0:orbit);
 if(started&&!drag)orbit*=Math.exp(-dt*4);
 const launchKick=launchSmooth*(.38+.35*Math.sin(Math.min(1,(2.5-launchTimer)*4)*pi));
 camera.position.set(x,hood?(spec.height*.96)+bump:spec.height+(gameMode==="race"?.87:.3)+f*1.17,z).addScaledVector(V(Math.sin(a),0,-Math.cos(a)),hood?(audi?.85:.68):-spec.length*1.275-f-launchKick);
 camera.lookAt(x+Math.sin(a)*12,(hood?.47:mix(-.75,.55,Math.min(1,Math.abs(u)/14))),z-Math.cos(a)*12);
 if(phase==='intro'){
  const t=gridClock/2.8,e=t*t*(3-2*t);
  // Dolly detrás de la parrilla: termina exactamente en la cámara de carrera.
  const base=pts[0],from=V(base.x-4.2,6.2,base.z+21);
  camera.position.lerpVectors(from,camera.position.clone(),e);
  camera.lookAt(mix(base.x,x+Math.sin(a)*12,e),mix(.45,hood?.47:-.75,e),mix(base.z+7,z-Math.cos(a)*12,e));
 }else if(!phase&&introT<1){
  if(started||drag)introT=1;
  else{
   introT=Math.min(1,introT+dt/2.2);
   const e=1-(1-introT)**3,k=Math.min(N-1,Math.floor((1-e)*36));
   const p=pts[k],s=side[k];
   const flyPos=V(p.x+s.x*(1-e)*8.5,mix(7.8,camera.position.y,e),p.z+s.z*(1-e)*8.5);
   const flyTarget=V(mix(pts[Math.min(N-1,k+8)].x,x+Math.sin(a)*12,e),mix(1.2,hood?.47:-.75,e),mix(pts[Math.min(N-1,k+8)].z,z-Math.cos(a)*12,e));
   camera.position.lerpVectors(flyPos,camera.position,e*e);
   camera.lookAt(flyTarget);
  }
 }
 const lookingBack=(rearPointer!==null||keys.KeyV)&&(!phase||phase==='running');
 if(lookingBack){
  const dx=Math.sin(yaw),dz=-Math.cos(yaw);
  camera.position.set(x-dx*spec.length*.54,spec.height*.92+bump,z-dz*spec.length*.54);
  camera.lookAt(x-dx*18,.6,z-dz*18)
 }
 camera.fov=lookingBack?83:(hood?73:48)+f*22+launchSmooth*11;camera.updateProjectionMatrix();fx.uniforms.velocity.value=Math.min(1.45,f+launchSmooth*.68);
 if(gameMode==="race"){camera.updateMatrixWorld();locateGhost()}
 const simDt=(phase&&(launchHold||npcCharging))?0:dt;
 drawRivals();effects(simDt);weatherFX(simDt);gust(dt);updateHoloFX(dt,now);if(now>=nextHud||!started){hud();nextHud=now+1000/30-.8}renderTrack();sampleFPS(now);schedule()}
installVehicle(await buildCar(glb,active),active);glb=null;

try{mode=Number(localStorage.getItem('cgWeather'))&3;const ht=clamp(Number(localStorage.getItem('cgHorario'))||0,0,4);timeMode=tokyo?(ht>=2?ht:2):ht}catch{}
weather(mode,timeMode);
prewarmRace();
showroom(performance.now());
setTimeout(flota.start,1200);
stage(100,'LISTO');
const arrival=new URL(location.href),start=arrival.searchParams.get('salida');
if(start){
 const picks=arrival.searchParams.get('rivales')?.split(',');
 const [m,i,t,d,l,n]=start.split('-');
 if(/^[1-7]$/.test(l))setTotalLaps(+l);
 if(/^[1-8]$/.test(n))setNpcCount(+n);
 if(start.startsWith('npc-')&&picks?.length===npcCount&&new Set(picks).size===npcCount&&picks.every(k=>k!==active&&Object.hasOwn(lineup,k))){
  upcomingGrid=picks;prepareModels(picks)
 }
 arrival.searchParams.delete('rivales');
 arrival.searchParams.delete('salida');history.replaceState(null,'',arrival);
 if(Object.hasOwn(modeLabels,m)&&/^[0-3]$/.test(i)&&/^[0-4]$/.test(t)&&/^[0-2]$/.test(d)){
  const resume=setInterval(()=>{
   if(!$('loading').classList.contains('fade'))return;
   clearInterval(resume);difficulty.value=d;
   if(mode!==+i||timeMode!==+t)weather(+i,+t);
   gameMode=m;restartSession()
  },60)
 }
}
booted=true;schedule();requestAnimationFrame(()=>{requestAnimationFrame(()=>window.finishLoading?window.finishLoading():$('loading').classList.add('fade'))});
})().catch(e=>{loadingError();console.error(e)})