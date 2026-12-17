/* Fabrique les pages de redirection de presid27.fr vers laprez27.fr.
   Chaque ancienne adresse renvoie vers la même adresse sur le nouveau domaine (chemin, paramètres et #rubrique conservés). */
const fs=require('fs'),path=require('path');
const NEW='https://laprez27.fr';
const ids=process.argv.slice(2);
const page=p=>`<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8">
<title>La Prez 27 (anciennement Présid'27)</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="canonical" href="${NEW}${p}">
<meta http-equiv="refresh" content="0; url=${NEW}${p}">
<script>location.replace('${NEW}'+location.pathname+location.search+location.hash)</script>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#090b26;color:#fff;font:16px/1.5 system-ui,sans-serif;text-align:center;padding:24px}a{color:#9fa6ff}</style>
</head><body><p>Présid'27 s'appelle maintenant <b>La Prez 27</b>.<br><a href="${NEW}${p}">Continuer vers laprez27.fr</a></p></body></html>
`;
const out=(f,s)=>{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s)};
out('index.html',page('/'));
out('404.html',page('/'));
out('candidats/index.html',page('/candidats/'));
for(const id of ids)out(`candidats/${id}/index.html`,page(`/candidats/${id}/`));
console.log((ids.length+3)+' pages de redirection');
