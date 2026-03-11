//
//let str="string"; //double qoutes
//console.log(str(2));
//templte string
let specStr=`this is a template  string`;
console.log(typeof specStr);
let strMeth="string methods"
strMeth=strMeth.toUpperCase();//create string to upper case
strMeth=strMeth.toLowerCase();
console.log(strMeth);
//strMeth.charAt
//strMeth.slice
//strMeth.replace
let strName= prompt("enter your name")
strName=strName.toLowerCase();
let username="@"+strName+strName.length;
alert(username);