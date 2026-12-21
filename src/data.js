'use strict';
const read=k=>require('../data/'+k+'.json');
module.exports={
  roleCases:require('./roles')(read('patterns')),
  recipes:read('recipes'),families:read('families'),patterns:read('patterns'),principles:read('principles'),operations:read('operations'),
  cases:read('cases').concat(read('furniture')),
  mapping:{...read('mapping'),'pilote-meubles':read('furniture-map')},rules:read('rules')
};
