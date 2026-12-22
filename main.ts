import{readdirSync as a,readFileSync as b,writeFileSync as c}from"node:fs"
let d=process.env.MAKEFUN_INPUT_DIR||"/input",e=process.env.MAKEFUN_OUTPUT_DIR||"/output",f=a(d)[0],g=b(d+"/"+f,"utf8").split("\n");g.pop()
let h=x=>x.split("\t")[1].replace(/\d+/g,y=>y.padStart(999,0))
c(e+"/"+f.slice(0,-3)+".out",g.map(r=>[h(r),r]).sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0).map(x=>x[1]).join("\n")+"\n")
