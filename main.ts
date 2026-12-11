let{readdirSync:r,readFileSync:s,writeFileSync:w}=require('fs'),d='/input/',f=r(d)[0];w('/output/'+f.replace('in','out'),s(d+f,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
