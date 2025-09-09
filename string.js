str1='Aditi'
str2="Anil"
str3=`Nehe`

str4 = str1+ " " +str2+ " "+str3

console.log(str4);

str5= str1.concat(' ',str2,' ',str3);

console.log(str5);


name1="Aditi"
console.log(`Hello ${name1}`)

console.log(str5.length);

console.log(str5[4]);

console.log(str5.charAt(5));

strCapital= str5.toUpperCase()
strLower= str5.toLowerCase()

console.log("capitalCase" , strCapital, "lowerCase ", strLower);
console.log(`Captal case ${strCapital}*****Lower case ${strLower}`);

// .indexOf(), .lastIndexOf(), .includes(), .startsWith(), .endsWith()

console.log(str5)
console.log(str5.indexOf("Nehe"))

str6 = "Every day is a new chance to do something new !!!"
console.log(str6.indexOf('new'))
console.log(str6.lastIndexOf('new'))

console.log(str6.includes('new'))

console.log(str6.startsWith('Every'))
console.log(str6.endsWith('!'))

// .slice(), .substring(), .substr()

console.log(str6.slice(0 , 5))
console.log(str6.substring(10))


// .trim(), .trimStart(), trimEnd()

str7 = '          HELLO         '
console.log(str7.length)
console.log(str7.trim().length)
console.log(str7.trimStart().length)
console.log(str7.trimEnd().length)


// .replace(), .replaceAll()
console.log(str6.replace('new', 'Good'))
console.log(str6.replaceAll('new', 'Good'))


// .split()



