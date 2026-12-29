let f=require("fs"),n=f.readdirSync("/input")[0],b=f.readFileSync("/input/"+n)
f.writeFileSync("/output/"+n.slice(0,-2)+"out",b.map(c=>(c|32)>96&(c|32)<123?c^32:c))
