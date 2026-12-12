// Stable control-family contracts used by training coverage and browser regression checks.
// No curriculum is loaded here, and tagging does not execute a control's action.
window.MMAdminControl=(id,control)=>{
 if(typeof control==='string')return control.replace(/<(button|input|select|textarea|a|summary)\b/,match=>match+' data-training-control="'+id+'"');
 control.setAttribute('data-training-control',id);
 return control;
};
