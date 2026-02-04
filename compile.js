const { inline } = require("@css-inline/css-inline");
const fs = require(`node:fs`);

console.log(`Compiling...`);
let input = fs.readdirSync(`./input/`,{recursive:true});
input = input.filter((i) => i.includes('.html'));
console.log(input);

for (const i in input) {
    let html = fs.readFileSync('./input/'+input[i],'utf-8');

    try {
        const out = inline(html);
        fs.writeFileSync('./output/'+input[i],out,'utf-8');
        console.log(`Email ${input[i]} inlined.`)
    } catch (err) {
        console.log(err);
    }
      
}