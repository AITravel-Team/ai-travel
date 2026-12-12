import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
const root=resolve(import.meta.dirname,'../android');
const gradle=readFileSync(resolve(root,'app/build.gradle'),'utf8');
if(!/applicationId ['"]com\.aitravel\.qa\.standalone['"]/.test(gradle))throw Error('QA_PACKAGE_REQUIRED: refuses to alter a production project');
const manifest=resolve(root,'app/src/main/AndroidManifest.xml');
let text=readFileSync(manifest,'utf8');
if(!text.includes('android:networkSecurityConfig='))text=text.replace('<application ','<application android:networkSecurityConfig="@xml/qa_network_security_config" ');
else if(!text.includes('android:networkSecurityConfig="@xml/qa_network_security_config"'))throw Error('EXISTING_NETWORK_POLICY_REQUIRES_REVIEW');
writeFileSync(manifest,text);
const xml=resolve(root,'app/src/main/res/xml/qa_network_security_config.xml');mkdirSync(dirname(xml),{recursive:true});
writeFileSync(xml,`<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
 <base-config cleartextTrafficPermitted="false" />
 <domain-config cleartextTrafficPermitted="true">
  <domain includeSubdomains="false">localhost</domain>
  <domain includeSubdomains="false">127.0.0.1</domain>
 </domain-config>
</network-security-config>
`);
console.log('QA loopback-only policy prepared; HTTPS remains required elsewhere.');
