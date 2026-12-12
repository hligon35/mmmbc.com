// Each read belongs to a view generation. Mutations are never cancelled by navigation.
export function trainingRequests(api,timeout=15000) {
 let generation=0,read;
 return {
  invalidate(){generation++;read?.abort();},
  async run(path,options={}) {
   const owner=generation,mutation=Boolean(options.method && options.method!=='GET');
   const controller=new AbortController();
   if(!mutation){read?.abort();read=controller;}
   let timer;
   try {
    const result=await Promise.race([
     api(path,{...options,...(!mutation?{signal:controller.signal}:{})}),
     new Promise((_,reject)=>{timer=setTimeout(()=>{if(!mutation)controller.abort();reject(Error(mutation?'The save result is uncertain. Reload saved progress and inspect your records before saving again.':'Training timed out. Retry loading training.'));},timeout);})
    ]);
    return {result,current:owner===generation};
   }catch(error){error.current=owner===generation;throw error;}finally{clearTimeout(timer);if(read===controller)read=null;}
  }
 };
}
