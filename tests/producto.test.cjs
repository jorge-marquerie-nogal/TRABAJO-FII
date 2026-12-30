const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const script = fs.readFileSync(__dirname + '/../js/producto.js', 'utf8');
let change;
const selector = {value: '', addEventListener(event, callback) {assert.equal(event, 'change'); change = callback;}};
const result = {textContent: ''};
const panel = {hidden: true};
const context = {document: {getElementById(id) {return {'alcance-plan': selector, 'resultado-plan': result, 'selector-plan': panel}[id];}}};
vm.runInNewContext(script, context);
assert.equal(panel.hidden, false);
assert.match(result.textContent, /Selecciona/);
for (const [value, expected] of [['esencial','1.490'],['profesional','3.900'],['medida','7.500'],['desconocido','Selecciona'],['toString','Selecciona'],['','Selecciona']]) {
  selector.value=value; change(); assert.ok(result.textContent.includes(expected), value);
}
vm.runInNewContext(script, {document:{getElementById(){return null;}}});
const html=fs.readFileSync(__dirname + '/../public/product.html','utf8');
for (const id of ['clientes-heading','entregables-heading','selector-heading','selector-plan','alcance-plan','resultado-plan']) {
  assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
}
assert.ok(html.includes('src="../js/producto.js"'));
assert.ok(html.includes('href="../css/styles.css"'));
assert.ok(html.includes('href="contact.html"'));
console.log('Selector: 7 estados comprobados, sin elementos DOM no falla, IDs y rutas comprobados.');
