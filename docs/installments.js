/* Valores monetários em centavos inteiros. Sem dependências ou acesso à rede. */
(function(root){
 'use strict';
 const categories={pecas:'Peças para computador',manutencao:'Manutenção do computador',montagem:'Montagem do computador',outros:'Outras compras',classificar:'A classificar'};
 function cents(value){
  let s=String(value).trim();
  if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');
  if(!/^\d+(\.\d{1,2})?$/.test(s))throw Error('Informe um valor positivo com até duas casas decimais.');
  const [a,b='']=s.split('.'),n=Number(a)*100+Number(b.padEnd(2,'0'));
  if(!Number.isSafeInteger(n)||n<1||n>10000000000)throw Error('Valor fora do limite permitido.');
  return n;
 }
 function validDate(s){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||s<'2000-01-01'||s>'2199-12-31')return false;
  const d=new Date(s+'T12:00:00Z');return !Number.isNaN(d.valueOf())&&d.toISOString().slice(0,10)===s;
 }
 function monthDate(first,offset){
  if(!validDate(first))throw Error('Informe uma data válida para o primeiro vencimento.');
  const [y,m,d]=first.split('-').map(Number),last=new Date(Date.UTC(y,m+offset,0)).getUTCDate();
  return new Date(Date.UTC(y,m-1+offset,Math.min(d,last))).toISOString().slice(0,10);
 }
 function shares(amount,offset=0){
  if(!Number.isSafeInteger(amount)||amount<0)throw Error('Valor inválido para rateio.');
  const result=Array(3).fill(Math.floor(amount/3));
  for(let i=0;i<amount%3;i++)result[(offset+i)%3]++;
  return result;
 }
 function schedule(total,count,first){
  if(!Number.isSafeInteger(total)||total<1||!Number.isInteger(count)||count<1||count>120||total<count)throw Error('Use de 1 a 120 parcelas, com pelo menos R$ 0,01 em cada.');
  return Array.from({length:count},(_,i)=>({due:monthDate(first,i),amount:Math.floor(total/count)+(i<total%count?1:0),paid:false,estimated:false}));
 }
 function validate(record){
  if(record.kind!=='installment'||typeof record.name!=='string'||!record.name.trim()||record.name.length>160)throw Error('Informe o nome da compra (até 160 caracteres).');
  if(!Object.hasOwn(categories,record.category))throw Error('Selecione uma categoria válida.');
  for(const key of ['account','payment','note'])if(typeof record[key]!=='string'||record[key].length>2000)throw Error('Campo de texto inválido.');
  if(!Array.isArray(record.people)||record.people.length!==3||record.people.some(x=>typeof x!=='string'||!x.trim()||x.length>80))throw Error('Informe três nomes (até 80 caracteres cada).');
  if(!Array.isArray(record.schedule)||record.schedule.length<1||record.schedule.length>120)throw Error('Informe de 1 a 120 parcelas.');
  let previous='';
  for(const row of record.schedule){
   if(!validDate(row.due)||row.due<previous||!Number.isSafeInteger(row.amount)||row.amount<1||row.amount>10000000000||typeof row.paid!=='boolean'||typeof row.estimated!=='boolean')throw Error('Confira os valores e vencimentos em ordem cronológica.');
   previous=row.due;
  }
  if(record.schedule.reduce((n,r)=>n+r.amount,0)>10000000000)throw Error('Total acima do limite permitido.');
  return record;
 }
 function totals(record){
  let offset=0;const byPerson=[0,0,0],openByPerson=[0,0,0];
  const rows=record.schedule.map(row=>{
   const split=shares(row.amount,offset);offset=(offset+row.amount%3)%3;
   split.forEach((n,i)=>{byPerson[i]+=n;if(!row.paid)openByPerson[i]+=n;});
   return {...row,shares:split};
  });
  return {rows,byPerson,openByPerson,total:rows.reduce((n,r)=>n+r.amount,0),open:rows.reduce((n,r)=>n+(r.paid?0:r.amount),0)};
 }
 const api={categories,cents,validDate,monthDate,shares,schedule,validate,totals};
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.MandakaruInstallments=api;
})(globalThis);
