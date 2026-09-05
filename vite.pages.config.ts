import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {fileURLToPath} from 'node:url';
const project=fileURLToPath(new URL('.',import.meta.url));
export default defineConfig({root:project+'pages',base:'/chem-lab/',plugins:[react()],resolve:{alias:{'@':project}},define:{'process.env.NODE_ENV':JSON.stringify('production')},build:{outDir:project+'dist-pages',emptyOutDir:true}});
