var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=new URL("./glue-Dlydm7r2.wasm",import.meta.url).href,u=Object.fromEntries(await Promise.all(["cli", "colors", "config", "highlightlua", "logger", "presets", "zerolua", "zerolua.ast", "zerolua.build_entropy", "zerolua.compiler.aead", "zerolua.compiler.anti_dynamic_armor", "zerolua.compiler.block_encoder", "zerolua.compiler.buffer_encoder", "zerolua.compiler.bytecode_compiler", "zerolua.compiler.compiler_crypto", "zerolua.compiler.constant_fragmenter", "zerolua.compiler.constant_runtime", "zerolua.compiler.constant_synthesizer", "zerolua.compiler.container_seal", "zerolua.compiler.dispatch_generator", "zerolua.compiler.dispatch_layout", "zerolua.compiler.effect_model", "zerolua.compiler.error_opaquer", "zerolua.compiler.fast_vm_runtime", "zerolua.compiler.graph_integrity", "zerolua.compiler.graph_lowerer", "zerolua.compiler.graph_synthesizer", "zerolua.compiler.graph_templates", "zerolua.compiler.instruction_schema_vnext", "zerolua.compiler.ir_verifier", "zerolua.compiler.isa", "zerolua.compiler.key_schedule", "zerolua.compiler.layout_plan", "zerolua.compiler.micro_isa", "zerolua.compiler.micro_ops", "zerolua.compiler.micro_vm", "zerolua.compiler.native_graphs", "zerolua.compiler.operand_codec", "zerolua.compiler.outer_vm", "zerolua.compiler.protection_policy", "zerolua.compiler.recipe_catalog", "zerolua.compiler.recipe_generator", "zerolua.compiler.region_auth", "zerolua.compiler.region_decoder", "zerolua.compiler.region_encoder", "zerolua.compiler.region_format", "zerolua.compiler.region_layout", "zerolua.compiler.register_mapper", "zerolua.compiler.runtime_fingerprint", "zerolua.compiler.semantic_ir", "zerolua.compiler.semantic_lowerer", "zerolua.compiler.semantic_profiles", "zerolua.compiler.sha256", "zerolua.compiler.stream_encoder", "zerolua.compiler.string_crypto", "zerolua.compiler.string_fragmenter", "zerolua.compiler.superinstruction_optimizer", "zerolua.compiler.vm_profiles", "zerolua.compiler.vm_runtime", "zerolua.enums", "zerolua.namegenerators", "zerolua.namegenerators.Il", "zerolua.namegenerators.confuse", "zerolua.namegenerators.mangled", "zerolua.namegenerators.mangled_shuffled", "zerolua.namegenerators.number", "zerolua.namegenerators.radix", "zerolua.namegenerators.zero_lua", "zerolua.parser", "zerolua.pipeline", "zerolua.randomLiterals", "zerolua.randomStrings", "zerolua.random_domains", "zerolua.scope", "zerolua.std_api_names", "zerolua.step", "zerolua.steps", "zerolua.steps.AddVararg", "zerolua.steps.Anti25msTrace", "zerolua.steps.AntiHook", "zerolua.steps.AntiOfflineSimulation", "zerolua.steps.AntiProxyProbe", "zerolua.steps.AntiTamper", "zerolua.steps.AntiTiming", "zerolua.steps.ApiHashing", "zerolua.steps.Base85Encoder", "zerolua.steps.ClosureIntegrity", "zerolua.steps.ConstantArray", "zerolua.steps.ControlFlowFlattening", "zerolua.steps.EncryptStrings", "zerolua.steps.HookCompatibility", "zerolua.steps.JunkCode", "zerolua.steps.MBAExpressions", "zerolua.steps.MacroProcessor", "zerolua.steps.MathStringEscape", "zerolua.steps.NumbersToExpressions", "zerolua.steps.OpaquePredicates", "zerolua.steps.PolymorphicStringEscape", "zerolua.steps.ProxifyLocals", "zerolua.steps.SplitStrings", "zerolua.steps.TrollHoneypots", "zerolua.steps.Vmify", "zerolua.steps.Watermark", "zerolua.steps.WatermarkCheck", "zerolua.steps.WrapInFunction", "zerolua.syntax_inject", "zerolua.tokenizer", "zerolua.unparser", "zerolua.util", "zerolua.visitast"].map(async name=>{const url=new URL("../src/"+name.replaceAll(".","/")+".lua",import.meta.url);const response=await fetch(url);if(!response.ok)throw new Error("Module load failed: "+name+" ("+response.status+")");return [name,await response.text()]}))),d={buildId:`9fc0fe88b5aac09a06a64dd23c933dbfd66eca2f8270f5a8dbf211a7dcd711b6`,modules:{cli:`7b763e90416cce73655e75b2d460367885f4921b19923c26b1ee67babbb8b66d`,colors:`360d3385fcb920d73ffa32e2313eb0ec2c655c151fe592b97e683a876764de44`,config:`38b9e2b080bd627fb9a2b4e97cb05e433faf4bbcbae6a64b8de9093eb42dd6c8`,highlightlua:`59ee6168fbaf5dfe1917f607a8c6c8229d3e22d1db6d24543a9e36592e0440a3`,logger:`ac90f69f1095a890ce44e285584f6bdb752467e962d814adedf6778885250f0a`,presets:`62890dd14ef17fb0db0f9be3716d445e245de863e1c8bbb8656222c34c0f7466`,zerolua:`d98eaf5d48e13226fd47f3209b5c14d477c72a20b8dd73d42dc4c650ef5631b8`,"zerolua.ast":`ae41ca73adb53729173ea7c8b75722a6d8e4e073b883dcd43750216673517299`,"zerolua.build_entropy":`3e490fc6908627b2cc306325649285dd345572f442333a445994ef727af22709`,"zerolua.compiler.aead":`e96c50f2decedc4344237d5e2676cd0f352454f11d56411e1232194e3b42dc90`,"zerolua.compiler.anti_dynamic_armor":`1b27028567ea72b95f35c9f13f9111cc40f5794853e22459d0087f9a69339ae4`,"zerolua.compiler.block_encoder":`48684f14a78a95ac8852eb6b34d9251495833f1e6b803eefc10ef6581dda542b`,"zerolua.compiler.buffer_encoder":`3eae3fda896a1720bb74e990e132ccdb2f45e017990d6d8127a70cc99b8aee4c`,"zerolua.compiler.bytecode_compiler":`5f110055e81354136e1e5fd5795bd3fdfb4d18f1e2d30d7bfe950f96b60b9b1a`,"zerolua.compiler.compiler_crypto":`92703b5b9f44ed0bd87a38869881fefc4a6a614a9fadd3622efdeab1163e9325`,"zerolua.compiler.constant_fragmenter":`680a4ca79c284078360bd67185ac1c50562e4162a5cdc57973f0a0ce3ce5507e`,"zerolua.compiler.constant_runtime":`62a9f3289263fcf036d14c8fda5c91f2427fdde036a054dcea122bbe5b846237`,"zerolua.compiler.constant_synthesizer":`4b50fed214ed73ff49cfd9a1d97af849f344e574c1a59ecbfa8bc9ad737f61bc`,"zerolua.compiler.container_seal":`397a9caeac608e6bb231c4e0e8b901b1dafab88dc23a4d8ccee0dfdcd018c675`,"zerolua.compiler.dispatch_generator":`e5849a7054453e3e2deaa8c09fec2f2c7b6e92a8c5723e8e39b97fb2498cb7a7`,"zerolua.compiler.dispatch_layout":`63f6f0b102b47e8613d06d7f74a64250916f920dfcdf765b3855daab2b0615f7`,"zerolua.compiler.effect_model":`9eb85dc74a534ab2ec1cace1043563a28520502c35029f9500e78507e29ba94b`,"zerolua.compiler.error_opaquer":`a0375f18728e84c8bb23d2114ea5cbe808359a56e2663bf7a8276d0f3b5eaab5`,"zerolua.compiler.fast_vm_runtime":`437caaafe68b9f2bda7c66d366584fa3c84676c9e3f77d53e45603f137433724`,"zerolua.compiler.graph_integrity":`137e135620d047a73fe0d3f14add938ca96dbe483d6ca06e222b6078d57eea29`,"zerolua.compiler.graph_lowerer":`90e5d0faefd4c255045bb8449da852d28892db3aebac7d6a17e6d4932ccbd0ca`,"zerolua.compiler.graph_synthesizer":`c63eed6d2708243117732613907629300e94ce9110dd3b6850ed3705ad8809c3`,"zerolua.compiler.graph_templates":`37224f1220ad6856797f7e91d6322cc4ef3b6ad56a8ea243bc85006b24fb206b`,"zerolua.compiler.instruction_schema_vnext":`7311030081af35fb82048c5b582c46cbafb672663d188fdf1806e3144c9b8665`,"zerolua.compiler.ir_verifier":`1f290a81c766177507706329732dc953dbabafba1b50de805c898725c0c9fc45`,"zerolua.compiler.isa":`1061171d43effa1f117e41999c8502caaf8bf7ed6d7a632aea5ef83540e3b6a5`,"zerolua.compiler.key_schedule":`2f0a249b053009575a25c82c4dd886a2310d8ca992a5fd5e0112bb4541b470a8`,"zerolua.compiler.layout_plan":`f726051eec553ab5332a39238881c36879249a2853f43abbe06c348735a9d0e0`,"zerolua.compiler.micro_isa":`ab795333bc5778db62c82f29c47dfaeb6e1d37719239ab1e1a3aeeea915f40cd`,"zerolua.compiler.micro_ops":`2e91317a98b3f9737cb32b7e04b27b2c5a27e7513853c988eab3348486a11df0`,"zerolua.compiler.micro_vm":`111364be19ef5c99f49038e8e37552f4b36dd74487b7eee75922541ed328edd0`,"zerolua.compiler.native_graphs":`b77036e6229a8a4fc7041d5febbe0fc124f05d4203a8ec5fa5f115f1ae0f79f7`,"zerolua.compiler.operand_codec":`733a8bb6dcd172d0374b512b9a1eb1b6e6bfefe0eee1a3a6b5ce7d3d86c56ab9`,"zerolua.compiler.outer_vm":`1e625f77e104531a24514f0fbe926f3c1455a36ddda8b1d838bb230310c8ebe9`,"zerolua.compiler.protection_policy":`2426fe56fbeba2323be131fe175a9c8497355e5801831340cafcea3641924fed`,"zerolua.compiler.recipe_catalog":`92d9e90858e05d5ec9b6a2e88a8c2046f510be29b51b1b9a7db1826136c356df`,"zerolua.compiler.recipe_generator":`fa98b83b0fe4b2280153ed53d876742f3ad3af7e0f07dcd834737df880606a4a`,"zerolua.compiler.region_auth":`5979ec0e9418b6e88f2d30968e534ac3882be4f0330a4c5fa5dc27bc2073184d`,"zerolua.compiler.region_decoder":`106484a08f1a61954f436c2eb8e303c3f5df2e714ee1db5b85b2b3bab5f8d9e1`,"zerolua.compiler.region_encoder":`3d6a88f12bf5a0109d2abe5e2045024e47fb7bfd53594100b7c9b5aec53748c7`,"zerolua.compiler.region_format":`ec26c669ee71a016630336cdf7f843e0258a539d73ccc6be8aab29d97cce6355`,"zerolua.compiler.region_layout":`5a806a9d2b5137d1aa7878dc2e142ab8bc729367128fd5515cdba7ea1e0d7dcc`,"zerolua.compiler.register_mapper":`b9e059f98ec220bc5a4db1a9a0fa1275873440847d6908adfa16b6b419cb3c33`,"zerolua.compiler.runtime_fingerprint":`2f6ff38ca7344e5237454b04f5567a23c133b1bfba1351e58fc5b9feabfa152d`,"zerolua.compiler.semantic_ir":`665f1a66473c95c7936e2c92b4f79b3fdc83c7717197f1b0894b3d90cac416ee`,"zerolua.compiler.semantic_lowerer":`b7d37e41c8beca346cb74d0b928a235831f0728648a4fab4ea93580c81ef2aa5`,"zerolua.compiler.semantic_profiles":`dd49adc7b4f45a4a83cfbe2a1a4bd9c6b557138345b346383b95370d3653b929`,"zerolua.compiler.sha256":`bac6756881ff3de2af7daec0d0ab9bd2cd22dc45b4365a26039ebf595dbedfe7`,"zerolua.compiler.stream_encoder":`bc5b732bd19719db2b91e97741c710abf23c35a75a9fb55d3660b60f1c62726b`,"zerolua.compiler.string_crypto":`829a9701fa7e271d4c6005ae3d8d758c0bbad636ec1599cfeef93d4a8eda50d0`,"zerolua.compiler.string_fragmenter":`c8f40f4cdefea9d8ae41b79b3e2844de502336a3f708c2c7d5daae8500ca7b47`,"zerolua.compiler.superinstruction_optimizer":`7cc37c187793ee51d10c2a76785914550997ad191ab8e977f516c6b51d87d14c`,"zerolua.compiler.vm_profiles":`436859a90ab2e60f7593ca8fd3c32f2389a106d60fa373bbf0d61eaa3ad1b590`,"zerolua.compiler.vm_runtime":`f26545e853295a951b20c8a380b648de7f2bdb5ada38669fde0f5323b73c6ccf`,"zerolua.enums":`f125896135ec10d9fa021cf012cb807134e30e291b6120cb0154a1e8f52a190e`,"zerolua.namegenerators":`f3db0a5d7ad47287b88a64a06fda5b961d30ccc21162e5e93637874d8d7858fc`,"zerolua.namegenerators.Il":`8f85c983f6ef6f20bb50daae18c6251c47e011052ba808cd68c42537ada4ebb4`,"zerolua.namegenerators.confuse":`84ce8597fb1fd914c20025639a766b36135dfa6659cba47c90b83f1a76d8e3f9`,"zerolua.namegenerators.mangled":`0fea4398bf0d34ec2f73353dbd014f42be6010210deb6d3b04e0af3cee2b6bb9`,"zerolua.namegenerators.mangled_shuffled":`7004e648df75e167d1f962ef6bd9ac861ea3dce3fe8dc77d36b0e793c9d48e9e`,"zerolua.namegenerators.number":`64c95f36537e1f4c25c356579ba8eb5110660d7c231f0aff5e90bf70b94fbf44`,"zerolua.namegenerators.radix":`95452036aeaba1a361e0ce5f79139544e663fc197cdc599abeb0e1a855e74e81`,"zerolua.namegenerators.zero_lua":`4a8359570eea459c4b47697e83a16304d63d4a02cb0a35ab0f905b8a99308b07`,"zerolua.parser":`5108dd938230d4246a08bf4b10a4a379184e758b7b9c6349bf523d9861333733`,"zerolua.pipeline":`8604f209420b8d60ee81e47bd00b2ddabac1adf9d64ca3ac04ad05275d22158f`,"zerolua.randomLiterals":`b2306bf4a7666aa7111178eb4c868aff2cce84b07bda856eeb6ec16867926041`,"zerolua.randomStrings":`a273186242a5cd1a93fd726f5dc698acfbd7a2764f791927d70067d2356ab66d`,"zerolua.random_domains":`e2cb77d147550a7a102c3a3d37bd49e72ac2f757a67bc8d49a2f656854bb4de7`,"zerolua.scope":`31536f198529277bd1bd5563d83142e4918926d079a0c988df4d391387b735ea`,"zerolua.std_api_names":`060676c27bea6a1427824e870e9bc070c1f7d8a259eb6083f02bbcc9066d9d31`,"zerolua.step":`1c414fdad89a6ccfa1ba7623738124fd5a0f39482614c9bffc78b6a575b7d5c7`,"zerolua.steps":`4f5662f542ec8278ef787a4cefd4cc5b672cd0fd16bb8023bfc9c0b82c64d9c3`,"zerolua.steps.AddVararg":`4ac4ea502f44e8fbefd46ca21d8489071cce2cf8692e1275ab79c134b2357d7f`,"zerolua.steps.Anti25msTrace":`326f7e012d71a4d9d6f88342569f84574c7c0d56f6c024cb20e3a59847cf43e3`,"zerolua.steps.AntiHook":`0acbf75ecee416258398e02735ea67cbb48cd977574a228202ce38a04112c1c9`,"zerolua.steps.AntiOfflineSimulation":`7407e3e02a2df82fccb18fc6892be10a6d39e18135234d03755851b74de509b0`,"zerolua.steps.AntiProxyProbe":`af38774fdb2ff689c0b7a9ca1d918d7c7ed0cbb29ca1b88d71d3e929caa93f50`,"zerolua.steps.AntiTamper":`c5eb40635ab1e9de70ad1713c5dc7a359640e0c2e0311b95b9e00d14f9b12e89`,"zerolua.steps.AntiTiming":`2cc73cfb475cf7798c1258c460d52871e033677e910073135fb7a4d4259beb86`,"zerolua.steps.ApiHashing":`3e9f0a40bab266ff42fe03630e07c5b9dabab6f806be4a8bac71bdb94689a21c`,"zerolua.steps.Base85Encoder":`e8aa0ea9462ec6799df9fe2e9605865aff6c9c1fc4b285a1227963993532623f`,"zerolua.steps.ClosureIntegrity":`2c09ee729cf1115bf6c1416bf1e966c0da34e1bb31a3905ba80ea200bcdf454c`,"zerolua.steps.ConstantArray":`390cc23c9dd77b06797c21c91ad768959f221471f0184a4e773ab7e74c013329`,"zerolua.steps.ControlFlowFlattening":`acdc577191b5879ef6817611644685b15846ddf4f58a4b432abce1079aae4f0b`,"zerolua.steps.EncryptStrings":`1a1c3b02a8d4d51b2bee529bb6d60df30229f32a7d4638d68ef2405aa3d467dc`,"zerolua.steps.HookCompatibility":`91f7d94d1d92ac2bba35847174b6c800b7b92528c0a1512e5d8a5d7fc89c80f3`,"zerolua.steps.JunkCode":`b44804f5919ba175f91cf9b1dbd56fdcda1418157a714b06dc2ceb4fc121f379`,"zerolua.steps.MBAExpressions":`ea909d15a188f55450343422f99617dd9189d45646a1858971a36a69fbd134b7`,"zerolua.steps.MacroProcessor":`77bda1ad452a11c21927828cba6a24a49115ce3e1d0431003f0754a356ddf697`,"zerolua.steps.MathStringEscape":`98c1ec59dc969f0004641dbafaec5d8f215f24579d8a3c92c58208e4c8b31024`,"zerolua.steps.NumbersToExpressions":`d35f575688cdaff173915c3ae006eebb6e527a684ae4d7b803489dd24981c8f6`,"zerolua.steps.OpaquePredicates":`0dca554eae32caf7c79c5383727212a63a9cec105ce1982335600e3e9cd9b7b5`,"zerolua.steps.PolymorphicStringEscape":`8f7330dfc6450d7f6c9259a8ce3d745a2bfbafe9e4c66ca1ec834e7d39aae8bb`,"zerolua.steps.ProxifyLocals":`6c9e0df52445ffae3c4040504df7af0cf872bc25f705a11fad34ccd82b136121`,"zerolua.steps.SplitStrings":`cc6fc1c967c3f278fc81b8d4c8ccb1e2be6c55129c8327a6a60f23dc86970377`,"zerolua.steps.TrollHoneypots":`c0cb01c2fd304fef9459ed54a2bf0ce3e4dfc446c66588071cfcdc6c83f56ffb`,"zerolua.steps.Vmify":`80bb3060e38edd5e631235207ade0a029a3285680c5a846a5885747e45459d2d`,"zerolua.steps.Watermark":`8f3228a7377a2abc1484dc45784c44174609acd23dcc5a4ec284a04709d58123`,"zerolua.steps.WatermarkCheck":`92679213b2b863a26e63b81ea44cdda3ea780a245f2c5ed9d1bf599fd8d1f447`,"zerolua.steps.WrapInFunction":`01021f995a09bbb8730f67693bf84216be6e11a9f67781a2212a2e67f03a6a9c`,"zerolua.syntax_inject":`f443ed6153b28444a99d1536d4d1a6db8aea3e3505ae8c35f36be5f7074c9729`,"zerolua.tokenizer":`3114c0b6df41f49659a862468cfb81c926c146c9b29fd14ddd63193b2e5a8f62`,"zerolua.unparser":`24b86f9b036c0b89fd338d3700b75359b9a36189b855fe6b32d2a9e720c75465`,"zerolua.util":`a67c8c951572305258050d589f94c35b384e8e8dd16a640377b539ee70725c4b`,"zerolua.visitast":`41867712adb8900610f7c7f804992ad3c38e06e34654cd660dab06e0e874f2e9`}};function f(e){let t=``;for(;e.includes(`]${t}]`);)t+=`=`;return`[${t}[${e}]${t}]`}function p(e,t=new Set){if(e===null)return`nil`;if(typeof e==`boolean`)return String(e);if(typeof e==`number`&&Number.isFinite(e))return Object.is(e,-0)?`-0.0`:String(e);if(typeof e==`string`)return`"`+Array.from(new TextEncoder().encode(e),e=>`\\${String(e).padStart(3,`0`)}`).join(``)+`"`;if(typeof e!=`object`||!e)throw TypeError(`Unsupported Lua configuration value`);if(t.has(e))throw TypeError(`Cyclic Lua configuration value`);if(!Array.isArray(e)&&Object.getPrototypeOf(e)!==Object.prototype&&Object.getPrototypeOf(e)!==null)throw TypeError(`Lua configuration requires plain objects or arrays`);t.add(e);try{return`{`+Object.entries(e).map(([n,r])=>`[${Array.isArray(e)?String(Number(n)+1):p(n)}]=${p(r,t)}`).join(`,`)+`}`}finally{t.delete(e)}}function m(e){if(e!==void 0&&e!==0&&e!==``){if(typeof e==`number`){if(!Number.isSafeInteger(e)||e<1||e>2147483646)throw RangeError(`Numeric seed must be an integer in [1, 2147483646]`);return String(e)}if(typeof e==`string`)return e;throw TypeError(`Seed must be a string or an integer`)}let t=typeof globalThis<`u`&&globalThis.crypto||void 0;if(!t||typeof t.getRandomValues!=`function`)throw Error(`Secure randomness unavailable: crypto.getRandomValues is required for automatic seeds`);let n=new Uint8Array(32);return t.getRandomValues(n),Array.from(n).map(e=>e.toString(16).padStart(2,`0`)).join(``)}globalThis.__filename===void 0&&(globalThis.__filename=`zeroLuaRunner.ts`),globalThis.__dirname===void 0&&(globalThis.__dirname=`.`),globalThis.pathToFileURL===void 0&&(globalThis.pathToFileURL=e=>({href:e}));const h=d.buildId,g=`--[[
 ________  _______   ________  ________     ___       ___  ___  ________    
|\\_____  \\|\\  ___ \\ |\\   __  \\|\\   __  \\   |\\  \\     |\\  \\|\\  \\|\\   __  \\   
 \\|___/  /\\ \\   __/|\\ \\  |\\  \\ \\  |\\  \\  \\ \\  \\    \\ \\  \\\\\\  \\ \\  |\\  \\  
     /  / /\\ \\  \\_|/_\\ \\   _  _\\ \\  \\\\\\  \\  \\ \\  \\    \\ \\  \\\\\\  \\ \\   __  \\ 
    /  /_/__\\ \\  \\_|\\ \\ \\  \\\\  \\\\ \\  \\\\\\  \\  \\ \\  \\____\\ \\  \\\\\\  \\ \\  \\ \\  \\ 
   |\\________\\ \\_______\\ \\__\\\\ _\\\\ \\_______\\  \\ \\_______\\ \\_______\\ \\__\\ \\__\\
    \\|_______|\\|_______|\\|__|\\|__|\\|_______|   \\|_______|\\|_______|\\|__|\\|__|

${` `.repeat(15)}[ ZERO LUA v10.1 ]  â€”  https://zerolua.pages.dev
--]]

`;let _=null;function v(e){if(typeof process<`u`&&process.versions?.node){let t=e.startsWith(`/@fs/`)?e.slice(4):e;if(t.startsWith(`file://`))try{return new URL(t).pathname.replace(/^\/([A-Za-z]:)/,`$1`)}catch{}return t.startsWith(`/node_modules/`)?(process.cwd()+t).replace(/\\/g,`/`):(t=t.replace(/^\/([A-Za-z]:)/,`$1`),t)}return e}async function y(){return _||(_=import(`./dist-aEfT0wn-.js`).then(e=>c(e.default,1)).then(e=>{let t=e.LuaFactory||e.default?.LuaFactory;if(typeof t!=`function`)throw Error(`Unable to resolve LuaFactory export from wasmoon. [zerolua build ${h}]`);return t}),_)}const b=Object.entries(u).map(([e,t])=>{let n=`@/src/${e.split(`.`).join(`/`)}.lua`;return`
package.preload[ ${f(e)} ] = function(...)
  local chunk, err = load(${f(t)}, ${f(n)}, "t")
  if not chunk then
    error(err)
  end
  return chunk(...)
end`}).join(`
`);function x(e){let t=e.seed!==void 0&&e.seed!==0&&e.seed!==``,n=m(e.seed),r=t?e.seed:n,i={source:e.source??``,filename:e.filename??`input.lua`,preset:e.preset??`Zero Lua`,luaVersion:e.luaVersion??`LuaU`,prettyPrint:e.prettyPrint??!1,seed:n,customSteps:e.customSteps,profile:e.profile};return`
_G.arg = _G.arg or {}
${b}

local logs = {}
local unpackFn = table.unpack or unpack
local function pushLog(level, ...)
  local parts = {}
  for i = 1, select("#", ...) do
    parts[#parts + 1] = tostring(select(i, ...))
  end
  if type(_G.__zeroLuaPushLog) == "function" then
    _G.__zeroLuaPushLog(level, unpackFn(parts))
  end
  logs[#logs + 1] = { level = level, message = table.concat(parts, " ") }
end

if not math.log10 then
  math.log10 = function(value)
    return math.log(value, 10)
  end
end

local ZeroLua = require("zerolua")
ZeroLua.Logger.logLevel = ZeroLua.Logger.LogLevel.Info
ZeroLua.colors.enabled = false
ZeroLua.Logger.debugCallback = function(...) pushLog("debug", ...) end
ZeroLua.Logger.logCallback = function(...) pushLog("info", ...) end
ZeroLua.Logger.warnCallback = function(...) pushLog("warn", ...) end
ZeroLua.Logger.errorCallback = function(...)
  pushLog("error", ...)
  error(table.concat((function(...)
    local parts = {}
    for i = 1, select("#", ...) do
      parts[#parts + 1] = tostring(select(i, ...))
    end
    return parts
  end)(...), " "))
end

local ok, outputOrError = xpcall(function()
  local filename = ${f(i.filename)}
  local source = ${f(i.source)}
  local presetName = ${f(i.preset)}
  local presetTbl = ZeroLua.Presets[presetName]
  if not presetTbl then
    error("Preset not found: " .. tostring(presetName))
  end
  local config = {}
  for key, value in pairs(presetTbl) do
    config[key] = value
  end

  ${i.customSteps?`config.Steps = ${p(i.customSteps.map(e=>({Name:e.name,Settings:e.settings??{}})))}`:``}

  config.LuaVersion = ${f(i.luaVersion)}
  config.PrettyPrint = ${i.prettyPrint?`true`:`false`}
  config.Seed = ${f(i.seed.toString())}
  config.rawSeed = ${p(r)}
  
  if ${i.profile?`true`:`false`} then
    config.Steps = config.Steps or {}
    local hasVmify = false
    for _, s in ipairs(config.Steps) do
      if s.Name == "Vmify" then
        hasVmify = true
        for k, v in pairs(${i.profile?p(i.profile):`{}`}) do
          s.Settings[k] = v
        end
        s.Settings.rawSeed = ${p(r)}
        if ${i.seed?`true`:`false`} then
          s.Settings.seed = s.Settings.seed or ${p(i.seed)}
        end
      end
    end
    if not hasVmify then
      local vSettings = ${i.profile?p(i.profile):`{}`}
      vSettings.rawSeed = ${p(r)}
      if ${i.seed?`true`:`false`} then
        vSettings.seed = vSettings.seed or ${p(i.seed)}
      end
      table.insert(config.Steps, { Name = "Vmify", Settings = vSettings })
    end
  end

  return ZeroLua.Pipeline:fromConfig(config):apply(source, filename)
end, debug.traceback)

local exportRegions = nil
if ${i.profile?`true`:`false`} then
  exportRegions = _G.__ZERO_REGIONS
end

return { ok = ok, output = ok and outputOrError or "", error = ok and "" or outputOrError, logs = logs, regions = exportRegions }
`}function S(e){return`
if not _G.newproxy then
  _G.newproxy = function(arg)
    if arg then
      return setmetatable({}, {})
    end
    return {}
  end
end
if not _G.getfenv then
  _G.getfenv = function()
    return _ENV or _G
  end
end
if not _G.setfenv then
  _G.setfenv = function(fn, env)
    return fn
  end
end

local logs = {}
local unpackFn = table.unpack or unpack
local function pushLog(level, ...)
  local parts = {}
  for i = 1, select("#", ...) do
    parts[#parts + 1] = tostring(select(i, ...))
  end
  if type(_G.__zeroLuaPushLog) == "function" then
    _G.__zeroLuaPushLog(level, unpackFn(parts))
  end
  logs[#logs + 1] = { level = level, message = table.concat(parts, " ") }
end

print = function(...)
  pushLog("info", ...)
end

local ok, err = xpcall(function()
  local loadFn = loadstring or load
  local chunk, loadErr = loadFn(${f(e.source)})
  if not chunk and load then
    chunk, loadErr = load(${f(e.source)}, ${f(e.filename)}, "t")
  end
  if not chunk then
    error(loadErr)
  end
  chunk()
end, debug.traceback)

if not ok then
  pushLog("error", err)
end

return { ok = ok, output = "", error = ok and "" or err, logs = logs }
`}function C(e){return Array.isArray(e)?e.map(e=>{let t=e;return{level:t.level===`warn`||t.level===`error`||t.level===`debug`?t.level:`info`,message:String(t.message??``)}}):[]}async function w(e){let t=[],n=null;try{n=await new(await(y()))(v(l)).createEngine();let t=await n.doString(x(e));if(t.ok===!1)return{ok:!1,error:String(t.error??`ZeroLua failed`),logs:C(t.logs)};let r=String(t.output??``);return{ok:!0,output:r&&g+r,logs:C(t.logs),regions:t.regions}}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e),logs:t}}finally{n?.global.close()}}async function T(e,t){let n=null;try{n=await new(await(y()))(v(l)).createEngine(),t&&n.global.set?.(`__zeroLuaPushLog`,(e,...n)=>{t({level:e===`warn`||e===`error`||e===`debug`?e:`info`,message:n.map(e=>String(e)).join(` `)})});let r=await n.doString(S(e));return r.ok===!1?{ok:!1,error:String(r.error??`Script execution failed`),logs:C(r.logs)}:{ok:!0,output:``,logs:C(r.logs)}}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e),logs:[]}}finally{n?.global.close()}}export{c as n,T as runLuaScript,w as runZeroLua,o as t};