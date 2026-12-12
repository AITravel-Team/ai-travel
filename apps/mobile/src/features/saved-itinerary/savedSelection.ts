/** Apply navigation preference only when the records/preference refresh, not on every manual selection. */
export function savedSelectionId(ids:readonly string[],current:string,preferred?:string):string{
 return preferred&&ids.includes(preferred)?preferred:ids.includes(current)?current:ids[0]??'';
}
