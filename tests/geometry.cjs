const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),out=path.join(root,'work/core-test-build');
const ts=require(path.join(root,'node_modules/typescript'));process.env.NODE_PATH=path.join(root,'node_modules');require('module').Module._initPaths();
for(const name of ['room','vessel']){fs.mkdirSync(path.join(out,'rendering'),{recursive:true});fs.writeFileSync(path.join(out,'rendering',name+'.js'),ts.transpileModule(fs.readFileSync(path.join(root,'rendering',name+'.ts'),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText);}
const T=require('three'),{LabWorld}=require(path.join(out,'simulation/world')),{VesselView}=require(path.join(out,'rendering/vessel'));
const w=new LabWorld(),o=w.get('beaker100');o.graduation=0;o.mixture.volume=40;const v=new VesselView(o,new T.Texture());let geometry=v.surfaceGeometry;
for(const angle of [0,.4,.9,1.4,-.7,-1.5]){o.angle=angle;v.sync('ru',false,false);const p=v.surfaceGeometry.getAttribute('position'),ys=[];for(let i=0;i<v.surfaceGeometry.drawRange.count;i++){const point=new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(v.root.matrixWorld);ys.push(point.y);}assert.ok(ys.length>3);assert.ok(Math.max(...ys)-Math.min(...ys)<1e-5,'surface must remain horizontal at angle '+angle);assert.equal(v.surfaceGeometry,geometry);}
v.dispose();console.log('PASS tilted liquid surface remains horizontal; geometry buffer reused');
