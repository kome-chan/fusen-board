// Copies the board (../index.html) into www/ for the iOS app and adds Capacitor's script.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const www = path.join(__dirname, 'www');
fs.mkdirSync(www, {recursive: true});
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
if (!html.includes('src="capacitor.js"')) html = html.replace('<script>', '<script src="capacitor.js"></script>\n<script>');
fs.writeFileSync(path.join(www, 'index.html'), html);
fs.copyFileSync(path.join(root, 'icon.png'), path.join(www, 'icon.png'));
fs.copyFileSync(require.resolve('@capacitor/core/dist/capacitor.js'), path.join(www, 'capacitor.js'));
console.log('www ready');
